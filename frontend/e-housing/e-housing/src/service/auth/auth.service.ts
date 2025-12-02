import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {AUTH_URL} from "../../app/config/config";
import {Auth} from "../../app/entities/auth";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  getAuthById(id: number): Observable<Auth> {
    return this.http.get<Auth>(`${AUTH_URL}/auth/getById/${id}`,{withCredentials:true});
  }

  getAll(): Observable<Auth[]> {
    return this.http.get<Auth[]>(`${AUTH_URL}/auth/getAll`,{withCredentials:true});
  }

  createAuth(payload: any): Observable<Auth> {
    return this.http.post<Auth>(`${AUTH_URL}/auth/create`, payload, {withCredentials:true});
  }

  login(username: string, password: string): Observable<Auth> {
    return this.http.post<Auth>(
      `${AUTH_URL}/auth/login`,
      { username, password },
      { withCredentials: true }
    );
  }

  updateAuth(payload: any, authId: number): Observable<Auth> {
    return this.http.put<Auth>(
      `${AUTH_URL}/auth/patch/${authId}`,
      payload,
      { withCredentials: true }
    );
  }

  deleteAuth(authId: number): Observable<void> {
    return this.http.delete<void>(
      `${AUTH_URL}/auth/delete/${authId}`,
      { withCredentials: true }
    );
  }

}
