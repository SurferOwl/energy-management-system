import { Component, OnInit } from '@angular/core';
import { DeviceService } from '../../../service/device/device.service';
import { UserService } from '../../../service/user/user.service';
import { Device } from '../../entities/device';
import { User } from '../../entities/user';
import { ChartDataset, ChartOptions } from 'chart.js';
import { MonitoringService } from 'src/service/monitoring/monitoring-service.service';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.scss']
})
export class ClientComponent implements OnInit {
  username = '';
  devices: Device[] = [];
  selectedDateISO = new Date().toDateString();
  deviceSeries = new Map<number, number[]>();
  chartType: Record<number, 'line' | 'bar'> = {};

  chartOptions: ChartOptions<'line' | 'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { title: { display: true, text: 'Hour of Day' } },
      y: { title: { display: true, text: 'Energy [kWh]' }, beginAtZero: true }
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true }
    }
  };

  constructor(
    private userService: UserService,
    private deviceService: DeviceService,
    private hourlySvc: MonitoringService
  ) {}

  ngOnInit(): void {
    const currentUser = this.userService.getCurrentUser();
    if (!currentUser) {
      alert('User not found — please log in again.');
      return;
    }

    this.username =
      this.capitalize(currentUser.firstName) +
      ' ' +
      this.capitalize(currentUser.lastName);

    this.loadDevices(currentUser.id);
  }

  private loadDevices(userId: number): void {
    this.deviceService.getAll().subscribe({
      next: (devices: Device[]) => {
        this.devices = devices.filter(
          (d: any) => d.userId === userId
        );
         for (const d of this.devices) {
          this.chartType[d.id!] = 'bar';
          this.loadHourlyForDevice(d.id!, this.selectedDateISO);
        }
      },
      error: (err) => {
        console.error('Failed to load devices', err);
      },
    });
  }

  onDateChange(ev: Event) {
    const input = ev.target as HTMLInputElement;
    this.selectedDateISO = input.value;

    for (const d of this.devices) {
      this.loadHourlyForDevice(d.id!, this.selectedDateISO);
    }
  }

  toggleChartType(deviceId: number) {
    this.chartType[deviceId] = this.chartType[deviceId] === 'bar' ? 'line' : 'bar';
  }

  private loadHourlyForDevice(deviceId: number, isoDate: string) {
    this.hourlySvc.getByDeviceAndDate(deviceId, isoDate).subscribe({
      next: (hours24) => this.deviceSeries.set(deviceId, hours24),
      error: (err) => console.error(`Hourly totals failed for device ${deviceId}`, err),
    });
  }

  getChartLabels(): string[] {
    return Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
  }

  getChartData(deviceId: number): ChartDataset<'line' | 'bar'>[] {
    const data = this.deviceSeries.get(deviceId) ?? Array(24).fill(0);
    return [
      {
        data,
        label: 'Energy [kWh]',
      }
    ];
  }

  private capitalize(str: string): string {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
  }

}
