import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LegacyDeviceService } from '../../services/legacy-device.service';
import { LegacyDeviceRequest, LegacyDeviceTestResponse } from '../../models/legacy-device.model';
import { SmartDevice } from '../../models/device.model';

@Component({
  selector: 'app-legacy-devices',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './legacy-devices.component.html',
  styleUrl: './legacy-devices.component.css'
})
export class LegacyDevicesComponent implements OnInit {
  adaptForm: FormGroup;
  adaptedDevices: SmartDevice[] = [];
  isAdapting = false;
  isTesting: { [key: number]: boolean } = {};
  testResults: { [key: number]: LegacyDeviceTestResponse | null } = {};
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private legacyDeviceService: LegacyDeviceService
  ) {
    this.adaptForm = this.fb.group({
      deviceId: ['', [Validators.required, Validators.pattern(/^[A-Z0-9-]+$/)]],
      deviceName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(255)]],
      location: ['', Validators.maxLength(255)]
    });
  }

  ngOnInit(): void {
    this.loadAdaptedDevices();
    this.subscribeToAdaptedDevices();
  }

  loadAdaptedDevices(): void {
    this.legacyDeviceService.loadAdaptedDevices().subscribe({
      next: (devices) => {
        this.adaptedDevices = devices || [];
      },
      error: (error) => {
        console.error('Failed to load adapted devices:', error);
        this.adaptedDevices = [];
      }
    });
  }

  subscribeToAdaptedDevices(): void {
    this.legacyDeviceService.adaptedDevices$.subscribe(
      devices => this.adaptedDevices = devices
    );
  }

  adaptDevice(): void {
    if (this.adaptForm.invalid) {
      this.markFormGroupTouched(this.adaptForm);
      return;
    }

    this.isAdapting = true;
    this.clearMessages();

    const request: LegacyDeviceRequest = {
      deviceId: this.adaptForm.value.deviceId.toUpperCase(),
      deviceName: this.adaptForm.value.deviceName,
      location: this.adaptForm.value.location || ''
    };

    this.legacyDeviceService.adaptLegacyDevice(request).subscribe({
      next: (response) => {
        this.successMessage = `${response.name} has been added successfully!`;
        this.adaptForm.reset();
        this.isAdapting = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to add device';
        this.isAdapting = false;
      }
    });
  }

  testDevice(device: SmartDevice): void {
    this.isTesting[device.id] = true;
    this.testResults[device.id] = null;
    this.clearMessages();

    this.legacyDeviceService.testLegacyDevice(device.id).subscribe({
      next: (response) => {
        this.testResults[device.id] = response;
        this.isTesting[device.id] = false;
        this.successMessage = `Test completed for "${device.name}": ${response.testResult}`;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || `Failed to test device "${device.name}"`;
        this.isTesting[device.id] = false;
      }
    });
  }

  resetForm(): void {
    this.adaptForm.reset();
    this.clearMessages();
  }

  private clearMessages(): void {
    this.successMessage = '';
    this.errorMessage = '';
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  hasError(fieldName: string, errorType: string): boolean {
    const field = this.adaptForm.get(fieldName);
    return !!(field && field.hasError(errorType) && (field.dirty || field.touched));
  }

  getDeviceIcon(device: SmartDevice): string {
    return '🔌'; // Legacy devices are typically adapted as smart plugs
  }

  getTestResultClass(result: string): string {
    return result === 'PASSED' ? 'text-green-600' : 'text-red-600';
  }

  getTestResultIcon(result: string): string {
    return result === 'PASSED' ? '✅' : '❌';
  }
}

