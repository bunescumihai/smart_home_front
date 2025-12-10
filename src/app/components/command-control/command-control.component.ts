import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommandService } from '../../services/command.service';
import { DeviceService } from '../../services/device.service';
import { CommandType, ExecuteCommandRequest, CommandHistoryItem } from '../../models/command.model';
import { SmartDevice } from '../../models/device.model';

@Component({
  selector: 'app-command-control',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './command-control.component.html',
  styleUrl: './command-control.component.css'
})
export class CommandControlComponent implements OnInit {
  commandForm: FormGroup;
  devices: SmartDevice[] = [];
  commandHistory: CommandHistoryItem[] = [];
  queueSize: number = 0;
  canUndo: boolean = false;
  canRedo: boolean = false;
  isExecuting: boolean = false;
  successMessage: string = '';
  errorMessage: string = '';

  commandTypes: CommandType[] = Object.values(CommandType);

  constructor(
    private fb: FormBuilder,
    private commandService: CommandService,
    private deviceService: DeviceService
  ) {
    this.commandHistory = [];
    this.devices = [];

    this.commandForm = this.fb.group({
      deviceId: ['', Validators.required],
      commandType: ['', Validators.required],
      parameter: ['']
    });
  }

  ngOnInit(): void {
    this.loadDevices();
    this.loadHistory();
    this.loadQueueSize();
    this.subscribeToCommandState();
  }

  loadDevices(): void {
    this.deviceService.loadAllDevices().subscribe({
      next: (devices) => {
        this.devices = devices || [];
      },
      error: (error) => {
        console.error('Failed to load devices:', error);
        this.devices = [];
      }
    });
  }

  loadHistory(): void {
    this.commandService.loadHistory().subscribe({
      next: (response) => {
        this.commandHistory = response.commandHistory || [];
      },
      error: (error) => {
        console.error('Failed to load command history:', error);
        this.commandHistory = [];
      }
    });
  }

  loadQueueSize(): void {
    this.commandService.loadQueueSize().subscribe({
      next: (response) => {
        this.queueSize = response.queueSize || 0;
      },
      error: (error) => {
        console.error('Failed to load queue size:', error);
        this.queueSize = 0;
      }
    });
  }

  subscribeToCommandState(): void {
    this.commandService.canUndo$.subscribe(canUndo => this.canUndo = canUndo);
    this.commandService.canRedo$.subscribe(canRedo => this.canRedo = canRedo);
    this.commandService.queueSize$.subscribe(size => this.queueSize = size);
    this.commandService.history$.subscribe(history => this.commandHistory = history);
  }

  executeCommand(): void {
    if (this.commandForm.invalid) {
      return;
    }

    this.isExecuting = true;
    this.clearMessages();

    const request: ExecuteCommandRequest = this.getCommandRequest();

    this.commandService.executeCommand(request).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.isExecuting = false;
        this.commandForm.reset();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to execute command';
        this.isExecuting = false;
      }
    });
  }

  queueCommand(): void {
    if (this.commandForm.invalid) {
      return;
    }

    this.clearMessages();
    const request: ExecuteCommandRequest = this.getCommandRequest();

    this.commandService.queueCommand(request).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.commandForm.reset();
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to queue command';
      }
    });
  }

  executeQueue(): void {
    this.clearMessages();
    this.commandService.executeQueue().subscribe({
      next: (response) => {
        this.successMessage = response.message;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to execute queue';
      }
    });
  }

  undo(): void {
    this.clearMessages();
    this.commandService.undo().subscribe({
      next: (response) => {
        this.successMessage = response.message;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Cannot undo';
      }
    });
  }

  redo(): void {
    this.clearMessages();
    this.commandService.redo().subscribe({
      next: (response) => {
        this.successMessage = response.message;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Cannot redo';
      }
    });
  }

  clearQueue(): void {
    this.clearMessages();
    this.commandService.clearQueue().subscribe({
      next: (response) => {
        this.successMessage = response.message;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to clear queue';
      }
    });
  }

  private getCommandRequest(): ExecuteCommandRequest {
    const formValue = this.commandForm.value;
    const request: ExecuteCommandRequest = {
      deviceId: Number(formValue.deviceId),
      commandType: formValue.commandType
    };

    if (formValue.parameter !== null && formValue.parameter !== '') {
      request.parameter = Number(formValue.parameter);
    }

    return request;
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  getCommandTypeLabel(type: CommandType): string {
    const labels: Record<CommandType, string> = {
      [CommandType.TURN_ON]: 'Turn On',
      [CommandType.TURN_OFF]: 'Turn Off',
      [CommandType.SET_BRIGHTNESS]: 'Set Brightness',
      [CommandType.SET_TEMPERATURE]: 'Set Temperature'
    };
    return labels[type];
  }

  needsParameter(type: CommandType): boolean {
    return type === CommandType.SET_BRIGHTNESS || type === CommandType.SET_TEMPERATURE;
  }

  getParameterPlaceholder(type: CommandType): string {
    if (type === CommandType.SET_BRIGHTNESS) {
      return 'Brightness (0-100)';
    } else if (type === CommandType.SET_TEMPERATURE) {
      return 'Temperature (°C)';
    }
    return '';
  }
}
