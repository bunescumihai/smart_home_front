import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LegacyDeviceRequest, LegacyDeviceResponse, LegacyDeviceTestResponse } from '../models/legacy-device.model';
import { SmartDevice } from '../models/device.model';

@Injectable({
  providedIn: 'root'
})
export class LegacyDeviceRepository {
  private readonly API_URL = '/api/legacy-devices';

  constructor(private http: HttpClient) {}

  adaptLegacyDevice(request: LegacyDeviceRequest): Observable<LegacyDeviceResponse> {
    return this.http.post<LegacyDeviceResponse>(`${this.API_URL}/adapt`, request);
  }

  getAllAdaptedDevices(): Observable<SmartDevice[]> {
    return this.http.get<SmartDevice[]>(this.API_URL);
  }

  testLegacyDevice(deviceId: number): Observable<LegacyDeviceTestResponse> {
    return this.http.post<LegacyDeviceTestResponse>(`${this.API_URL}/${deviceId}/test`, {});
  }
}

