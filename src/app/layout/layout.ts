import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { filter } from 'rxjs';

interface NavItem {
  label: string;
  path: string;
  icon: 'dashboard' | 'inventory' | 'reports' | 'analysis';
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit {
  pageTitle = 'Dashboard';
  pageSubtitle = 'All in one inventory stock analyzer';
  readonly today = new Date();

  readonly navItems: NavItem[] = [
    { label: 'Dashboard', path: '/', icon: 'dashboard' },
    { label: 'Inventory', path: '/inventory', icon: 'inventory' },
    { label: 'Reports', path: '/reports', icon: 'reports' },
    { label: 'Analysis', path: '/analysis', icon: 'analysis' },
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.updateTitle();
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.updateTitle());
  }

  private updateTitle(): void {
    let child = this.route.firstChild;
    while (child?.firstChild) {
      child = child.firstChild;
    }
    const data = child?.snapshot.data;
    if (data) {
      this.pageTitle = data['title'] ?? this.pageTitle;
      this.pageSubtitle = data['subtitle'] ?? this.pageSubtitle;
    }
  }
}
