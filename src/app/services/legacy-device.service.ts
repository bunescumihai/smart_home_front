import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { LegacyDeviceRepository } from '../repositories/legacy-device.repository';
import { LegacyDeviceRequest, LegacyDeviceResponse, LegacyDeviceTestResponse } from '../models/legacy-device.model';
import { SmartDevice } from '../models/device.model';

@Injectable({
  providedIn: 'root'
})
export class LegacyDeviceService {
  private adaptedDevicesSubject = new BehaviorSubject<SmartDevice[]>([]);
  public adaptedDevices$ = this.adaptedDevicesSubject.asObservable();

  constructor(private legacyDeviceRepository: LegacyDeviceRepository) {}

  adaptLegacyDevice(request: LegacyDeviceRequest): Observable<LegacyDeviceResponse> {
    return this.legacyDeviceRepository.adaptLegacyDevice(request).pipe(
      tap(() => this.refreshAdaptedDevices())
    );
  }

  loadAdaptedDevices(): Observable<SmartDevice[]> {
    return this.legacyDeviceRepository.getAllAdaptedDevices().pipe(
      tap(devices => this.adaptedDevicesSubject.next(devices))
    );
  }

  testLegacyDevice(deviceId: number): Observable<LegacyDeviceTestResponse> {
    return this.legacyDeviceRepository.testLegacyDevice(deviceId);
  }

  private refreshAdaptedDevices(): void {
    this.loadAdaptedDevices().subscribe();
  }
}

