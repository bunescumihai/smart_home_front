export interface LegacyDeviceRequest {
  deviceId: string;
  deviceName: string;
  location: string;
}

export interface LegacyDeviceResponse {
  id: number;
  name: string;
  deviceType: string;
  brand: string;
  location: string;
  powerOn: boolean;
  legacyDeviceId: string;
  adapted: boolean;
  createdAt: string;
}

export interface LegacyDeviceTestResponse {
  message: string;
  testSteps: string[];
  testResult: 'PASSED' | 'FAILED';
}

