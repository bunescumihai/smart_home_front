import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { CommandRepository } from '../repositories/command.repository';
import {
  ExecuteCommandRequest,
  CommandResponse,
  QueueCommandResponse,
  ExecuteQueueResponse,
  UndoRedoResponse,
  CommandHistoryResponse,
  CommandHistoryItem,
  QueueSizeResponse
} from '../models/command.model';

@Injectable({
  providedIn: 'root'
})
export class CommandService {
  private historySubject = new BehaviorSubject<CommandHistoryItem[]>([]);
  public history$ = this.historySubject.asObservable();

  private canUndoSubject = new BehaviorSubject<boolean>(false);
  public canUndo$ = this.canUndoSubject.asObservable();

  private canRedoSubject = new BehaviorSubject<boolean>(false);
  public canRedo$ = this.canRedoSubject.asObservable();

  private queueSizeSubject = new BehaviorSubject<number>(0);
  public queueSize$ = this.queueSizeSubject.asObservable();

  constructor(private commandRepository: CommandRepository) {}

  executeCommand(request: ExecuteCommandRequest): Observable<CommandResponse> {
    return this.commandRepository.executeCommand(request).pipe(
      tap(() => this.refreshHistory())
    );
  }

  queueCommand(request: ExecuteCommandRequest): Observable<QueueCommandResponse> {
    return this.commandRepository.queueCommand(request).pipe(
      tap(response => {
        this.queueSizeSubject.next(response.queueSize);
      })
    );
  }

  executeQueue(): Observable<ExecuteQueueResponse> {
    return this.commandRepository.executeQueue().pipe(
      tap(() => {
        this.queueSizeSubject.next(0);
        this.refreshHistory();
      })
    );
  }

  undo(): Observable<UndoRedoResponse> {
    return this.commandRepository.undo().pipe(
      tap(response => {
        this.canUndoSubject.next(response.canUndo);
        this.canRedoSubject.next(response.canRedo);
        this.refreshHistory();
      })
    );
  }

  redo(): Observable<UndoRedoResponse> {
    return this.commandRepository.redo().pipe(
      tap(response => {
        this.canUndoSubject.next(response.canUndo);
        this.canRedoSubject.next(response.canRedo);
        this.refreshHistory();
      })
    );
  }

  loadHistory(): Observable<CommandHistoryResponse> {
    return this.commandRepository.getHistory().pipe(
      tap(response => {
        this.historySubject.next(response.commandHistory || []);
        this.canUndoSubject.next(response.currentPosition > 0);
        this.canRedoSubject.next(response.currentPosition < response.totalCommands);
      })
    );
  }

  clearQueue(): Observable<{ message: string; clearedCommands: number }> {
    return this.commandRepository.clearQueue().pipe(
      tap(() => this.queueSizeSubject.next(0))
    );
  }

  loadQueueSize(): Observable<QueueSizeResponse> {
    return this.commandRepository.getQueueSize().pipe(
      tap(response => this.queueSizeSubject.next(response.queueSize))
    );
  }

  private refreshHistory(): void {
    this.loadHistory().subscribe();
  }
}

