import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SmartDevice, CreateDeviceRequest, CreateDeviceFromEcosystemRequest } from '../models/device.model';

@Injectable({
  providedIn: 'root'
})
export class DeviceRepository {
  private readonly API_URL = '/api/devices';

  constructor(private http: HttpClient) {}

  createDevice(request: CreateDeviceRequest): Observable<SmartDevice> {
    return this.http.post<SmartDevice>(this.API_URL, request);
  }

  createDeviceFromEcosystem(request: CreateDeviceFromEcosystemRequest): Observable<SmartDevice> {
    return this.http.post<SmartDevice>(`${this.API_URL}/ecosystem`, request);
  }

  getAllDevices(): Observable<SmartDevice[]> {
    return this.http.get<SmartDevice[]>(this.API_URL);
  }

  getDeviceById(id: number): Observable<SmartDevice> {
    return this.http.get<SmartDevice>(`${this.API_URL}/${id}`);
  }

  getDevicesByType(deviceType: string): Observable<SmartDevice[]> {
    return this.http.get<SmartDevice[]>(`${this.API_URL}/type/${deviceType}`);
  }

  getDevicesByBrand(brand: string): Observable<SmartDevice[]> {
    return this.http.get<SmartDevice[]>(`${this.API_URL}/brand/${brand}`);
  }

  getDevicesByLocation(location: string): Observable<SmartDevice[]> {
    return this.http.get<SmartDevice[]>(`${this.API_URL}/location/${location}`);
  }

  toggleDevicePower(id: number): Observable<SmartDevice> {
    return this.http.post<SmartDevice>(`${this.API_URL}/${id}/toggle`, {});
  }
}

