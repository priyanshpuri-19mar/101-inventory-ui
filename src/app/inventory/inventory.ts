import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  InventoryItem,
  InventoryService,
} from './inventory.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory implements OnInit {

  readonly items = signal<InventoryItem[]>([]);
  readonly maxQuantity = computed(() => Math.max(1, ...this.items().map((item) => item.quantity)));

  readonly isModalOpen = signal(false);

  constructor(
    private inventoryService: InventoryService
  ) { }

  ngOnInit(): void {
    this.inventoryService
      .getInventory()
      .subscribe((res) => {
        this.items.set(res);
      });
  }

  openModal(): void {
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }
}