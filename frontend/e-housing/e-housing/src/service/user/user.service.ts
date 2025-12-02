import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {USER_URL} from "../../app/config/config";
import {User} from "../../app/entities/user";

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private currentUser: User | undefined;
  private role: string | undefined;

  constructor(private http: HttpClient) { }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${USER_URL}/user/getById/${id}`,{withCredentials:true});
  }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(`${USER_URL}/user/getAll`,{withCredentials:true});
  }

  createUser(payload: any): Observable<User> {
    return this.http.post<User>(`${USER_URL}/user/create`, payload, {withCredentials:true});
  }

  login(username: string, password: string): Observable<User> {
    return this.http.post<User>(
      `${USER_URL}/user/login`,
      { username, password },
      { withCredentials: true }
    );
  }

  updateUser(payload: any, userId: number): Observable<User> {
    return this.http.put<User>(
      `${USER_URL}/user/patch/${userId}`,
      payload,
      { withCredentials: true }
    );
  }

  deleteUser(userId: number): Observable<void> {
    return this.http.delete<void>(
      `${USER_URL}/user/delete/${userId}`,
      { withCredentials: true }
    );
  }

  setCurrentUser(user: any): void {
    this.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  setRole(role: any): void {
    localStorage.setItem('role', JSON.stringify(role));
    this.role = role;
  }

  getCurrentUser(): any | undefined {
    if (this.currentUser) return this.currentUser;

    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        this.currentUser = JSON.parse(storedUser);
        return this.currentUser;
      } catch (e) {
        console.error('Failed to parse stored user:', e);
        return undefined;
      }
    }
    return undefined;
  }

  getRole(): any | undefined {
  if (this.role) return this.role;

  const storedRole = localStorage.getItem('role');
  if (storedRole) {
    try {
      this.role = JSON.parse(storedRole);
      return this.role;
    } catch (e) {
      console.error('Failed to parse stored role:', e);
      return undefined;
    }
  }
  return undefined;
}

}
