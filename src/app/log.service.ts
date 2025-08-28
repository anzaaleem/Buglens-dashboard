import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class LogService {
    private apiUrl = 'http://localhost:3000/logs'; // API URL for fetching logs

    constructor(private http: HttpClient) { }

    // Fetch logs method
    getLogs(page: number = 1, limit: number = 10, sortBy: string = 'server_received_at', order: string = 'desc', filters: any = {}): Observable<any> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('limit', limit.toString())
            .set('sortBy', sortBy)
            .set('order', order);

        // Add filters to the params
        for (const key in filters) {
            if (filters[key]) {
                params = params.set(key, filters[key]);
            }
        }

        console.log('Request Params:', params.toString());  // Log request params

        return this.http.get<any>(this.apiUrl, { params });
    }
}
