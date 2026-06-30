import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InventoryItem {
  _id?: string;
  name: string;
  quantity: number;
  description: string;
  category: string;
}

@Injectable({
  providedIn: 'root',
})
export class InventoryService {




  private readonly apiUrl = 'http://localhost:3001/inventory';

  constructor(private http: HttpClient) { }

  getInventory(search: string = ''): Observable<InventoryItem[]> {
    return this.http.get<InventoryItem[]>(`${this.apiUrl}?search=${search}`);
  }

  addInventory(data: InventoryItem): Observable<InventoryItem> {
    return this.http.post<InventoryItem>(
      this.apiUrl,
      data
    );
  }

  updateInventory(
    id: string,
    data: InventoryItem
  ): Observable<InventoryItem> {

    return this.http.patch<InventoryItem>(
      `${this.apiUrl}/${id}`,
      data
    );

  }

  deleteInventory(id: string): Observable<InventoryItem> {

    return this.http.delete<InventoryItem>(
      `${this.apiUrl}/${id}`
    );

  }
}

