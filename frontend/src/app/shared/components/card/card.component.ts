import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div [class]="cardClasses">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .card {
      @apply bg-white rounded-none shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md;
    }
    
    .card-hover:hover {
      @apply transform -translate-y-1;
    }
  `]
})
export class CardComponent {
  @Input() hoverEffect = true;
  @Input() className = '';

  get cardClasses(): string {
    return [
      'card',
      this.hoverEffect ? 'card-hover' : '',
      this.className
    ].filter(Boolean).join(' ');
  }
}
