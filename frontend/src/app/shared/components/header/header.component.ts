import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    RouterLinkActive,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
            <a routerLink="/" class="text-2xl font-bold text-gray-800">
              <span class="text-primary-700">E</span>-Shop
            </a>
          </div>

          <!-- Navigation -->
          <nav class="hidden md:flex items-center space-x-8">
            <a routerLink="/" routerLinkActive="text-primary-700 font-medium" class="text-gray-700 hover:text-primary-700 transition-colors">
              Home
            </a>
            <a routerLink="/products" routerLinkActive="text-primary-700 font-medium" class="text-gray-700 hover:text-primary-700 transition-colors">
              Shop
            </a>
            <a routerLink="/categories" routerLinkActive="text-primary-700 font-medium" class="text-gray-700 hover:text-primary-700 transition-colors">
              Categories
            </a>
            <a routerLink="/about" routerLinkActive="text-primary-700 font-medium" class="text-gray-700 hover:text-primary-700 transition-colors">
              About
            </a>
            <a routerLink="/contact" routerLinkActive="text-primary-700 font-medium" class="text-gray-700 hover:text-primary-700 transition-colors">
              Contact
            </a>
          </nav>

          <!-- Icons -->
          <div class="flex items-center space-x-4">
            <button class="p-2 text-gray-600 hover:text-primary-700 transition-colors relative">
              <mat-icon>search</mat-icon>
            </button>
            <button class="p-2 text-gray-600 hover:text-primary-700 transition-colors relative">
              <mat-icon>favorite_border</mat-icon>
              <span class="absolute -top-1 -right-1 bg-primary-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </button>
            <button class="p-2 text-gray-600 hover:text-primary-700 transition-colors relative">
              <mat-icon>shopping_cart</mat-icon>
              <span class="absolute -top-1 -right-1 bg-primary-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </button>
            <button class="ml-2 p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
              <mat-icon>account_circle</mat-icon>
            </button>
            
            <!-- Mobile menu button -->
            <button class="md:hidden p-2 text-gray-600 hover:text-primary-700">
              <mat-icon>menu</mat-icon>
            </button>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: []
})
export class HeaderComponent {
  // Add component logic here
}
