import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DeviceService } from '../../services/device.service';
import { SmartDevice, DeviceType } from '../../models/device.model';

@Component({
  selector: 'app-device-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './device-list.component.html',
  styleUrl: './device-list.component.css'
})
export class DeviceListComponent implements OnInit {
  devices: SmartDevice[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private deviceService: DeviceService) {}

  ngOnInit(): void {
    this.loadDevices();
  }

  loadDevices(): void {
    this.isLoading = true;
    this.deviceService.loadAllDevices().subscribe({
      next: (devices) => {
        this.devices = devices;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load devices';
        this.isLoading = false;
      }
    });
  }

  toggleDevice(device: SmartDevice): void {
    this.deviceService.toggleDevicePower(device.id).subscribe({
      next: (updatedDevice) => {
        const index = this.devices.findIndex(d => d.id === device.id);
        if (index !== -1) {
          this.devices[index] = updatedDevice;
        }
      },
      error: (error) => {
        this.errorMessage = `Failed to toggle device ${device.name}`;
      }
    });
  }

  getDeviceIcon(deviceType: DeviceType): string {
    const icons: Record<DeviceType, string> = {
      [DeviceType.LIGHT]: '💡',
      [DeviceType.THERMOSTAT]: '🌡️',
      [DeviceType.SECURITY_CAMERA]: '📹',
      [DeviceType.SMART_PLUG]: '🔌'
    };
    return icons[deviceType];
  }

  getDeviceStatus(device: SmartDevice): string {
    if (!device.powerOn) {
      return 'Off';
    }

    switch (device.deviceType) {
      case DeviceType.LIGHT:
        return `On - ${device.brightness}% brightness`;
      case DeviceType.THERMOSTAT:
        return `On - ${device.targetTemperature}°C (Current: ${device.currentTemperature}°C)`;
      case DeviceType.SECURITY_CAMERA:
        return device.recording ? 'Recording' : 'On - Standby';
      case DeviceType.SMART_PLUG:
        return `On - ${device.currentPower}W`;
      default:
        return 'On';
    }
  }
}

