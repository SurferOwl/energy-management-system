import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {DEVICE_URL} from "../../app/config/config";
import {Device} from "../../app/entities/device";
import {User} from "../../app/entities/user";

@Injectable({
  providedIn: 'root'
})
export class DeviceService {

  constructor(private http: HttpClient) { }

  getDeviceById(id: number): Observable<Device> {
    return this.http.get<Device>(`${DEVICE_URL}/device/getById/${id}`,{withCredentials:true});
  }

  createDevice(payload: any): Observable<Device> {
    return this.http.post<Device>(`${DEVICE_URL}/device/create`, payload, {withCredentials:true});
  }

  getAll(): Observable<Device[]> {
    return this.http.get<Device[]>(`${DEVICE_URL}/device/getAll`,{withCredentials:true});
  }

  updateDevice(payload: any, deviceId: number): Observable<Device> {
    return this.http.put<Device>(
      `${DEVICE_URL}/device/patch/${deviceId}`,
      payload,
      { withCredentials: true }
    );
  }

  deleteDevice(deviceId: number): Observable<void> {
    return this.http.delete<void>(
      `${DEVICE_URL}/device/delete/${deviceId}`,
      { withCredentials: true }
    );
  }
}
