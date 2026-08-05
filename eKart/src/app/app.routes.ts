import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
    },
    {
        path: 'customers',
        loadComponent: () =>
            import('./features/customers/customer-table/customer-table').then((m) => m.CustomerTable),
    },
    {
        path: 'customers/new',
        loadComponent: () =>
            import('./features/customers/cutomer-form/cutomer-form').then((m) => m.CutomerForm),
    },
    {
        path: 'customers/:id',
        loadComponent: () =>
            import('./features/customers/view-customer-details/view-customer-details').then(
                (m) => m.ViewCustomerDetails
            ),
    },
    {
        path: 'customers/:id/edit',
        loadComponent: () =>
            import('./features/customers/cutomer-form/cutomer-form').then((m) => m.CutomerForm),
    },
    {
        path: 'products',
        loadComponent: () =>
            import('./features/products/products-table/products-table').then((m) => m.ProductsTable),
    },
    {
        path: 'products/new',
        loadComponent: () =>
            import('./features/products/product-form/product-form').then((m) => m.ProductForm),
    },
    {
        path: 'products/:id/edit',
        loadComponent: () =>
            import('./features/products/product-form/product-form').then((m) => m.ProductForm),
    },
    {
        path: 'products/:id',
        loadComponent: () =>
            import('./features/products/view-product-details/view-product-details').then(
                (m) => m.ViewProductDetails
            ),
    },
    {
        path: 'orders',
        loadComponent: () =>
            import('./features/orders/order-table/order-table').then((m) => m.OrderTable),
    },
    {
        path: 'orders/new',
        loadComponent: () =>
            import('./features/orders/order-form/order-form').then((m) => m.OrderForm),
    },
    {
        path: 'orders/:id',
        loadComponent: () =>
            import('./features/orders/view-order-details/view-order-details').then(
                (m) => m.ViewOrderDetails
            ),
    },
    { path: '**', redirectTo: 'dashboard' }
];
