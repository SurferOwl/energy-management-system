import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {map, Observable} from "rxjs";
import {MONITORING_URL} from "../../app/config/config";
import {Auth} from "../../app/entities/auth";
import { HourlyTotal } from 'src/app/entities/hourlyTotal';

@Injectable({
  providedIn: 'root'
})
export class MonitoringService {

  constructor(private http: HttpClient) { }

  getById(id: number): Observable<Auth> {
    return this.http.get<Auth>(`${MONITORING_URL}/hourlyTotals/getById/${id}`,{withCredentials:true});
  }

  getAll(): Observable<Auth[]> {
    return this.http.get<Auth[]>(`${MONITORING_URL}/hourlyTotals/getAll`,{withCredentials:true});
  }

  create(payload: any): Observable<Auth> {
    return this.http.post<Auth>(`${MONITORING_URL}/hourlyTotals/create`, payload, {withCredentials:true});
  }

  update(payload: any, authId: number): Observable<Auth> {
    return this.http.put<Auth>(
      `${MONITORING_URL}/hourlyTotals/patch/${authId}`,
      payload,
      { withCredentials: true }
    );
  }

   getByDeviceAndDate(deviceId: number, isoDate: string): Observable<number[]> {
    const params = new HttpParams()
      .set('deviceId', deviceId)
      .set('date', isoDate);

    return this.http
      .get<HourlyTotal[]>(`${MONITORING_URL}/hourlyTotals/byDevice`, { params, withCredentials: true })
      .pipe(
        map(rows => {
          const hours = new Array<number>(24).fill(0);
          for (const r of rows) {
            const h = new Date(r.hourStart).getHours();
            const kwh = (r.totalW ?? 0) / 1000;
            hours[h] = kwh;
          }
          return hours;
        })
      );
  }

}
