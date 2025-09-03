import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  public constructor(private _httpClient: HttpClient) { };

  private baseUrl: string = environment.API_URL;

  public getTodoPeloId(id: number): Observable<Object> {
    return this._httpClient.get(
      `${this.baseUrl}todos/${id}`
    );
  };

  public getAllTodos(): Observable<Object> {
    return this._httpClient.get(
      `${this.baseUrl}todos`
    ).pipe(
      map((response) => {
        return response;
      })
    );
  };
}
