export enum CommandType {
  TURN_ON = 'TURN_ON',
  TURN_OFF = 'TURN_OFF',
  SET_BRIGHTNESS = 'SET_BRIGHTNESS',
  SET_TEMPERATURE = 'SET_TEMPERATURE'
}

export interface ExecuteCommandRequest {
  deviceId: number;
  commandType: CommandType;
  parameter?: number;
}

export interface CommandResponse {
  message: string;
  command: {
    commandType: CommandType;
    deviceId: number;
    parameter?: number;
    previousValue?: number;
    executedAt: string;
  };
  commandHistory: {
    position: number;
    totalCommands: number;
  };
}

export interface QueueCommandResponse {
  message: string;
  queueSize: number;
  queuePosition: number;
}

export interface ExecuteQueueResponse {
  message: string;
  executedCommands: Array<{
    commandType: CommandType;
    deviceId: number;
    parameter?: number;
    result: string;
  }>;
  totalExecuted: number;
  executionTime: string;
}

export interface UndoRedoResponse {
  message: string;
  undoneCommand?: {
    commandType: CommandType;
    deviceId: number;
    restoredValue?: number;
    previousValue?: number;
  };
  redoneCommand?: {
    commandType: CommandType;
    deviceId: number;
    appliedValue?: number;
    previousValue?: number;
  };
  canUndo: boolean;
  canRedo: boolean;
}

export interface CommandHistoryItem {
  id: number;
  description: string;
  executedAt: string;
  undoable: boolean;
}

export interface CommandHistoryResponse {
  commandHistory: CommandHistoryItem[];
  currentPosition: number;
  totalCommands: number;
}

export interface QueueSizeResponse {
  queueSize: number;
  isEmpty: boolean;
}

