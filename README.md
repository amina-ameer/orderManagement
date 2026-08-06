# orderManagement

This project is a small Angular customer management application for viewing and managing customer records. It uses Angular Material for the UI and the Angular in-memory web API for mock backend data during local development.

## Setup instructions

### Prerequisites

- Node.js 18+ or 20+
- npm
- Angular CLI version 21

### Install dependencies

From the project root:

```bash
cd eKart
npm install
```
If its throwing dependency error while installing node modules use 
```
npm install --legacy-peer-deps
```

If you are working in the same setup as this project and need the mock backend package, install it as well:

```bash
npm install angular-in-memory-web-api@0.22.0 --save-dev --legacy-peer-deps
```

## How to run the application

Start the Angular development server:

```bash
ng serve
```

Or use the package script:

```bash
npm start
```

Then open the app in the browser:

```text
http://localhost:4200/
```

The app uses the Angular router, so pages such as the dashboard,customer,products and order details are accessible through routes like:

- /dashboard -  it will show dashboard
- /customers - its for showing customer list
- /customers/:id - its for showing specific selected customer details
- /customer/new - its for add new customer
- /ustomers/:id/edit - its for edit selected customer details
- /products - it will show the list of products
- /products/:id - its for showing specific selected product details
- /products/new - its for add new product
- /products/:id/edit - its for edit selected product details
- /orders - it will show order details
- /order/:id - its for showing specific selected order details
- /customer/new - its for add new order for customer

## Assumptions and design decisions

- This is a frontend-only demo application; no real backend or database is connected yet.
- Customer data is mocked through the Angular in-memory web API to simulate API responses.
- The app uses standalone Angular components and Angular Material components for a simpler, modular layout.
- The customer detail page is route-driven and fetches a single customer by ID from the mock API.
- The project assumes products/customers/orders are managed from a single-page app without authentication or multi-user persistence.
- If a real backend is added later, the mock-data service can be replaced with real HTTP endpoints while keeping the same service contract.

## Project structure

- src/app/core/services - API and mock-data services
- src/app/core/models - TypeScript models
- src/app/features/customers - list and detail screens of customers
- src/app/features/products - list and detail screens of products
- src/app/features/orders - list and detail screens of orders
- src/app/layout - navigation layout
- src/app/shared - reusable UI pieces

## Useful commands

```bash
ng build
ng serve --open
```
