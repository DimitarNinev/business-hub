import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Listing } from '../models/listing';

@Injectable({
  providedIn: 'root'
})
export class ListingService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/listings';

  getListings(): Observable<Listing[]> {
    return this.http.get<Listing[]>(this.apiUrl);
  }

  getListing(id: string): Observable<Listing> {
    return this.http.get<Listing>(`${this.apiUrl}/${id}`);
  }
}