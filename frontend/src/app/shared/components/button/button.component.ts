import { Component, Input, Output, EventEmitter } from '@angular/core';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'link';
type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  template: `
    <button
      [type]="type"
      [class]="buttonClasses"
      [disabled]="disabled"
      (click)="onClick.emit($event)"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
    
    button {
      @apply px-4 py-2 rounded-none font-medium tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-gold;
    }
    
    button:disabled {
      @apply opacity-50 cursor-not-allowed;
    }
    
    .btn-primary {
      @apply bg-primary-700 text-white hover:bg-opacity-90 focus:ring-primary-700;
    }
    
    .btn-outline {
      @apply border-2 border-primary-700 text-primary-700 hover:bg-primary-700 hover:text-white;
    }
    
    .btn-ghost {
      @apply hover:bg-gray-100 text-gray-700;
    }
    
    .btn-link {
      @apply text-accent-gold hover:text-primary-700 p-0 underline bg-transparent border-0 hover:bg-transparent;
    }
    
    .btn-sm {
      @apply px-3 py-1 text-sm;
    }
    
    .btn-lg {
      @apply px-6 py-3 text-lg;
    }
  `]
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Output() onClick = new EventEmitter<Event>();

  get buttonClasses(): string {
    const base = 'btn';
    const variantClass = `btn-${this.variant}`;
    const sizeClass = this.size !== 'md' ? `btn-${this.size}` : '';
    
    return [base, variantClass, sizeClass].filter(Boolean).join(' ');
  }
}
