import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DeviceService } from '../../services/device.service';
import { DeviceType, Brand, CreateDeviceRequest } from '../../models/device.model';

@Component({
  selector: 'app-create-device',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-device.component.html',
  styleUrl: './create-device.component.css'
})
export class CreateDeviceComponent {
  deviceForm: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  deviceTypes = Object.values(DeviceType);
  brands = Object.values(Brand);

  constructor(
    private fb: FormBuilder,
    private deviceService: DeviceService,
    private router: Router
  ) {
    this.deviceForm = this.fb.group({
      deviceType: ['', Validators.required],
      name: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(255)]],
      brand: ['', Validators.required],
      location: ['', Validators.maxLength(255)]
    });
  }

  onSubmit(): void {
    if (this.deviceForm.invalid) {
      this.markFormGroupTouched(this.deviceForm);
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.deviceForm.value;
    const request: CreateDeviceRequest = {
      deviceType: formValue.deviceType,
      name: formValue.name,
      brand: formValue.brand,
      location: formValue.location || ''
    };

    this.deviceService.createDevice(request).subscribe({
      next: (device) => {
        this.successMessage = `Device "${device.name}" created successfully!`;
        this.isSubmitting = false;
        setTimeout(() => {
          this.router.navigate(['/devices']);
        }, 1500);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Failed to create device';
        this.isSubmitting = false;
      }
    });
  }

  resetForm(): void {
    this.deviceForm.reset();
    this.successMessage = '';
    this.errorMessage = '';
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getDeviceTypeLabel(type: DeviceType): string {
    const labels: Record<DeviceType, string> = {
      [DeviceType.LIGHT]: '💡 Light',
      [DeviceType.THERMOSTAT]: '🌡️ Thermostat',
      [DeviceType.SECURITY_CAMERA]: '📹 Security Camera',
      [DeviceType.SMART_PLUG]: '🔌 Smart Plug'
    };
    return labels[type];
  }

  getBrandLabel(brand: Brand): string {
    const labels: Record<Brand, string> = {
      [Brand.GOOGLE_HOME]: 'Google Home',
      [Brand.AMAZON_ALEXA]: 'Amazon Alexa',
      [Brand.APPLE_HOMEKIT]: 'Apple HomeKit'
    };
    return labels[brand];
  }

  hasError(fieldName: string, errorType: string): boolean {
    const field = this.deviceForm.get(fieldName);
    return !!(field && field.hasError(errorType) && (field.dirty || field.touched));
  }
}
