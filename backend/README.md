# ERP + E-commerce Platform (Frontend)

A modern, responsive ERP and E-commerce platform built with Angular and Tailwind CSS.

## Features

- 🛍️ E-commerce functionality
- 📦 Inventory management
- 📊 Analytics dashboard
- 👥 User management
- 🏷️ Product catalog
- 🛒 Shopping cart
- 📦 Order processing

## Prerequisites

- Node.js (v18 or later)
- npm (v9 or later) or yarn
- Angular CLI (v17 or later)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd erp-ecommerce/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment**
   Create a `.env` file in the root directory with the necessary environment variables.

4. **Start the development server**
   ```bash
   ng serve
   ```
   The application will be available at `http://localhost:4200/`

## Project Structure

```
src/
├── app/              # Application components and modules
├── assets/           # Static assets (images, fonts, etc.)
├── environments/     # Environment configurations
├── styles/           # Global styles and Tailwind configuration
└── index.html        # Main HTML entry point
```

## Development

- **Linting**: `ng lint`
- **Testing**: `ng test`
- **Build**: `ng build --configuration production`

## Tech Stack

- **Frontend Framework**: Angular 17+
- **Styling**: Tailwind CSS 3
- **State Management**: NgRx (to be implemented)
- **UI Components**: Angular Material (to be implemented)
- **Testing**: Jest, Cypress (to be implemented)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
