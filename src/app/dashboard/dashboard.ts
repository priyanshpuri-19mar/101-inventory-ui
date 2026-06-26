import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { InventoryItem, InventoryService } from '../inventory/inventory.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  readonly months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  private readonly palette = ['#6C5CE7', '#4B6BFB', '#34C38F', '#F7B84B', '#F1556C'];

  readonly items = signal<InventoryItem[]>([]);

  readonly totalStock = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly totalProducts = computed(() => this.items().length);
  readonly outOfStock = computed(() => this.items().filter((item) => item.quantity === 0).length);
  readonly maxQuantity = computed(() => Math.max(1, ...this.items().map((item) => item.quantity)));

  readonly categoryBreakdown = computed(() => {
    const counts = new Map<string, number>();
    for (const item of this.items()) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    const total = this.items().length || 1;
    return Array.from(counts.entries()).map(([category, count], index) => ({
      category,
      count,
      fraction: count / total,
      percent: Math.round((count / total) * 100),
      color: this.palette[index % this.palette.length],
    }));
  });

  readonly pieGradient = computed(() => {
    const slices = this.categoryBreakdown();
    if (!slices.length) {
      return 'conic-gradient(var(--border) 0deg 360deg)';
    }
    let start = 0;
    const stops: string[] = [];
    for (const slice of slices) {
      const end = start + slice.fraction * 360;
      stops.push(`${slice.color} ${start}deg ${end}deg`);
      start = end;
    }
    return `conic-gradient(${stops.join(', ')})`;
  });

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.inventoryService.getInventory().subscribe((res) => this.items.set(res));
  }
}
