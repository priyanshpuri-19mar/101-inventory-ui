import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  InventoryItem,
  InventoryService,
} from './inventory.service';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory implements OnInit {

  readonly items = signal<InventoryItem[]>([]);
  readonly maxQuantity = computed(() =>
    Math.max(1, ...this.items().map(item => item.quantity))
  );

  readonly isModalOpen = signal(false);

  // 👉 Form Data
  inventory: InventoryItem = {
    name: '',
    quantity: 0,
    description: '',
    category: ''
  };

  isEditMode = false;
  selectedId = '';
  searchTerm = '';

  constructor(private inventoryService: InventoryService) { }

  ngOnInit(): void {
    this.loadInventory();
  }

  loadInventory() {
    this.inventoryService.getInventory(this.searchTerm).subscribe((res) => {
      this.items.set(res);
    });
  }

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  editInventory(item: InventoryItem) {

    this.inventory = {
      _id: item._id,
      name: item.name,
      quantity: item.quantity,
      description: item.description,
      category: item.category
    };
    this.selectedId = item._id!;
    this.isEditMode = true;
    this.openModal();
  }


  saveInventory() {
    const request = this.isEditMode
      ? this.inventoryService.updateInventory(this.selectedId, this.inventory)
      : this.inventoryService.addInventory(this.inventory);

    (request as any)?.subscribe({
      next: () => {
        this.loadInventory();
        this.closeModal();
        if (this.isEditMode) {
          this.isEditMode = false;
        }
      }
    });
  }

  deleteInventory(id: string) {
    console.log('Deleting inventory with ID:', id);
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    this.inventoryService
      .deleteInventory(id)
      .subscribe({
        next: () => {
          alert('Product Deleted Successfully');
          this.loadInventory();
        },
        error: (err) => {
          console.log(err);
        }
      });

  }

  searchInventory() {
    this.loadInventory();
  }

}