import { AppControlPage } from "../../pages/app-control.page.js";
import { Products } from "../../pages/products.js";

export const appRoutes = [
    {
        path: '/app',
        label: 'Dashboard',
        title: 'Dashboard — StockUp',
        component: () => new AppControlPage(),
        protected: true,
        hideChrome: false 
    },
    {
        path: '/app/products',
        label: 'Produtos',
        title: 'Produtos — StockUp',
        component: () => new Products(),
        protected: true,
        hideChrome: false
    }
];