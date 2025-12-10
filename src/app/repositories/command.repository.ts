import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  ExecuteCommandRequest,
  CommandResponse,
  QueueCommandResponse,
  ExecuteQueueResponse,
  UndoRedoResponse,
  CommandHistoryResponse,
  QueueSizeResponse
} from '../models/command.model';

@Injectable({
  providedIn: 'root'
})
export class CommandRepository {
  private readonly API_URL = '/api/commands';

  constructor(private http: HttpClient) {}

  executeCommand(request: ExecuteCommandRequest): Observable<CommandResponse> {
    return this.http.post<CommandResponse>(`${this.API_URL}/execute`, request);
  }

  queueCommand(request: ExecuteCommandRequest): Observable<QueueCommandResponse> {
    return this.http.post<QueueCommandResponse>(`${this.API_URL}/queue`, request);
  }

  executeQueue(): Observable<ExecuteQueueResponse> {
    return this.http.post<ExecuteQueueResponse>(`${this.API_URL}/execute-queue`, {});
  }

  undo(): Observable<UndoRedoResponse> {
    return this.http.post<UndoRedoResponse>(`${this.API_URL}/undo`, {});
  }

  redo(): Observable<UndoRedoResponse> {
    return this.http.post<UndoRedoResponse>(`${this.API_URL}/redo`, {});
  }

  getHistory(): Observable<CommandHistoryResponse> {
    return this.http.get<CommandHistoryResponse>(`${this.API_URL}/history`);
  }

  clearQueue(): Observable<{ message: string; clearedCommands: number }> {
    return this.http.delete<{ message: string; clearedCommands: number }>(`${this.API_URL}/queue`);
  }

  getQueueSize(): Observable<QueueSizeResponse> {
    return this.http.get<QueueSizeResponse>(`${this.API_URL}/queue/size`);
  }
}

