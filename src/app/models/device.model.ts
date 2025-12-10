export enum DeviceType {
  LIGHT = 'LIGHT',
  THERMOSTAT = 'THERMOSTAT',
  SECURITY_CAMERA = 'SECURITY_CAMERA',
  SMART_PLUG = 'SMART_PLUG'
}

export enum Brand {
  GOOGLE_HOME = 'GOOGLE_HOME',
  AMAZON_ALEXA = 'AMAZON_ALEXA',
  APPLE_HOMEKIT = 'APPLE_HOMEKIT'
}

export interface SmartDevice {
  id: number;
  name: string;
  deviceType: DeviceType;
  brand: Brand;
  location: string;
  powerOn: boolean;
  createdAt: string;
  updatedAt: string;
  brightness?: number;
  color?: string;
  targetTemperature?: number;
  currentTemperature?: number;
  mode?: string;
  recording?: boolean;
  motionDetection?: boolean;
  currentPower?: number;
  energyConsumption?: number;
}

export interface CreateDeviceRequest {
  deviceType: DeviceType;
  name: string;
  brand: Brand;
  location: string;
}

export interface CreateDeviceFromEcosystemRequest {
  ecosystem: Brand;
  deviceType: DeviceType;
  name: string;
  location: string;
}

