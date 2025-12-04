import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="bg-primary-700 text-white py-12">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-xl font-heading font-bold mb-4">ERP+</h3>
            <p class="text-accent-gold/80 mb-4">Streamlining your business operations with modern technology.</p>
            <div class="flex space-x-4">
              <a href="#" class="text-white hover:text-accent-gold transition-colors"><i class="fab fa-facebook-f"></i></a>
              <a href="#" class="text-white hover:text-accent-gold transition-colors"><i class="fab fa-twitter"></i></a>
              <a href="#" class="text-white hover:text-accent-gold transition-colors"><i class="fab fa-linkedin-in"></i></a>
              <a href="#" class="text-white hover:text-accent-gold transition-colors"><i class="fab fa-instagram"></i></a>
            </div>
          </div>
          
          <div>
            <h4 class="font-heading font-semibold mb-4">Quick Links</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">Services</a></li>
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-heading font-semibold mb-4">Support</h4>
            <ul class="space-y-2">
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" class="text-accent-gold/80 hover:text-white transition-colors">Documentation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 class="font-heading font-semibold mb-4">Newsletter</h4>
            <p class="text-accent-gold/80 mb-4">Subscribe to our newsletter for the latest updates.</p>
            <div class="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                class="px-4 py-2 w-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-gold"
              >
              <button class="bg-accent-gold text-white px-4 hover:bg-opacity-90 transition-colors">
                <i class="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
        
        <div class="border-t border-accent-gold/20 mt-12 pt-8 text-center text-accent-gold/80 text-sm">
          <p>&copy; {{ currentYear }} ERP+. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  get currentYear(): number {
    return new Date().getFullYear();
  }
}
