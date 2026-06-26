import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InventoryItem {
  _id: string;
  name: string;
  quantity: number;
  description: string;
  category: string;
}

@Injectable({
  providedIn: 'root',
})
export class InventoryService {

  private readonly apiUrl = 'http://localhost:3000/inventory';

  constructor(private http: HttpClient) { }

  getInventory(): Observable<InventoryItem[]> {
    return this.http.get<InventoryItem[]>(this.apiUrl);
  }
}