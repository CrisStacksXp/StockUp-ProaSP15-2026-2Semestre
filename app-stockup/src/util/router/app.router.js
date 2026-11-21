import { DashboardPage } from "../../pages/dashboard.js";
import { Products } from "../../pages/products.js";

export const appRoutes = [
    {
        path: '/dashboard',
        label: 'Dashboard',
        title: 'Dashboard — StockUp',
        component: () => new Dashboard().render(),
        protected: true,
        hideChrome: false // Mostra a navegação global do app
    },
    {
        path: '/products',
        label: 'Produtos',
        title: 'Produtos — StockUp',
        component: () => new Products().render(),
        protected: true,
        hideChrome: false
    }
];