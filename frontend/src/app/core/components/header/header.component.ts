import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <header class="bg-white shadow-sm">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <div class="flex items-center space-x-2">
          <h1 class="text-2xl font-heading font-bold text-primary-700">ERP+</h1>
        </div>
        
        <nav class="hidden md:flex space-x-6">
          <a 
            *ngFor="let item of navItems" 
            [routerLink]="item.path" 
            routerLinkActive="text-accent-gold"
            class="text-gray-700 hover:text-accent-gold transition-colors"
          >
            {{ item.label }}
          </a>
        </nav>
        
        <div class="flex items-center space-x-4">
          <button class="text-gray-600 hover:text-accent-gold">
            <i class="fas fa-search"></i>
          </button>
          <button class="text-gray-600 hover:text-accent-gold relative">
            <i class="fas fa-shopping-cart"></i>
            <span class="absolute -top-2 -right-2 bg-accent-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
          </button>
          <div class="relative group">
            <button class="flex items-center space-x-2">
              <div class="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                <i class="fas fa-user text-gray-600"></i>
              </div>
              <span class="hidden md:inline text-gray-700">Account</span>
              <i class="fas fa-chevron-down text-xs text-gray-500"></i>
            </button>
            <div class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
              <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</a>
              <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Orders</a>
              <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</a>
              <div class="border-t border-gray-100"></div>
              <a href="#" class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Sign out</a>
            </div>
          </div>
          <button class="md:hidden text-gray-600">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .router-link-active {
      @apply text-accent-gold font-medium;
    }
  `]
})
export class HeaderComponent {
  navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Products', path: '/products' },
    { label: 'Orders', path: '/orders' },
    { label: 'Inventory', path: '/inventory' },
    { label: 'Customers', path: '/customers' },
    { label: 'Reports', path: '/reports' },
  ];
}
