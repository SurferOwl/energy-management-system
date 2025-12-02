import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {GENERATOR_URL} from "../../app/config/config";
import {Auth} from "../../app/entities/auth";

@Injectable({
  providedIn: 'root'
})
export class GeneratorService {

  constructor(private http: HttpClient) { }

  simulate(id: number): Observable<Auth> {
    return this.http.get<Auth>(`${GENERATOR_URL}/generator/simulate/${id}`,{withCredentials:true});
  }

}
