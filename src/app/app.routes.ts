import { Routes } from '@angular/router';
import { CreateDeviceComponent } from './components/create-device/create-device.component';
import { DeviceListComponent } from './components/device-list/device-list.component';
import { CommandControlComponent } from './components/command-control/command-control.component';
import { LegacyDevicesComponent } from './components/legacy-devices/legacy-devices.component';

export const routes: Routes = [
  { path: '', redirectTo: '/devices', pathMatch: 'full' },
  { path: 'devices', component: DeviceListComponent },
  { path: 'devices/create', component: CreateDeviceComponent },
  { path: 'commands', component: CommandControlComponent },
  { path: 'legacy-devices', component: LegacyDevicesComponent },
];
