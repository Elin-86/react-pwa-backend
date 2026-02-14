import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'https://react-pwa-backend.onrender.com/api/products';

  constructor(private http: HttpClient) {}

  getData(): Observable<any> {
    return this.http.get(this.baseUrl).pipe(
      retry(2),
      catchError((err) => {
        console.error('Fel vid hämtning av data:', err);
        return of([]);
      }),
    );
  }
}
