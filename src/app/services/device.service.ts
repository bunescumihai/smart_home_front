import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { DeviceRepository } from '../repositories/device.repository';
import { SmartDevice, CreateDeviceRequest, CreateDeviceFromEcosystemRequest, DeviceType, Brand } from '../models/device.model';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  private devicesSubject = new BehaviorSubject<SmartDevice[]>([]);
  public devices$ = this.devicesSubject.asObservable();

  constructor(private deviceRepository: DeviceRepository) {}

  createDevice(request: CreateDeviceRequest): Observable<SmartDevice> {
    return this.deviceRepository.createDevice(request).pipe(
      tap(device => {
        const currentDevices = this.devicesSubject.value;
        this.devicesSubject.next([...currentDevices, device]);
      })
    );
  }

  createDeviceFromEcosystem(request: CreateDeviceFromEcosystemRequest): Observable<SmartDevice> {
    return this.deviceRepository.createDeviceFromEcosystem(request).pipe(
      tap(device => {
        const currentDevices = this.devicesSubject.value;
        this.devicesSubject.next([...currentDevices, device]);
      })
    );
  }

  loadAllDevices(): Observable<SmartDevice[]> {
    return this.deviceRepository.getAllDevices().pipe(
      tap(devices => this.devicesSubject.next(devices))
    );
  }

  getDeviceById(id: number): Observable<SmartDevice> {
    return this.deviceRepository.getDeviceById(id);
  }

  getDevicesByType(deviceType: DeviceType): Observable<SmartDevice[]> {
    return this.deviceRepository.getDevicesByType(deviceType);
  }

  getDevicesByBrand(brand: Brand): Observable<SmartDevice[]> {
    return this.deviceRepository.getDevicesByBrand(brand);
  }

  getDevicesByLocation(location: string): Observable<SmartDevice[]> {
    return this.deviceRepository.getDevicesByLocation(location);
  }

  toggleDevicePower(id: number): Observable<SmartDevice> {
    return this.deviceRepository.toggleDevicePower(id).pipe(
      tap(updatedDevice => {
        const currentDevices = this.devicesSubject.value;
        const index = currentDevices.findIndex(d => d.id === id);
        if (index !== -1) {
          currentDevices[index] = updatedDevice;
          this.devicesSubject.next([...currentDevices]);
        }
      })
    );
  }

  getCurrentDevices(): SmartDevice[] {
    return this.devicesSubject.value;
  }
}

