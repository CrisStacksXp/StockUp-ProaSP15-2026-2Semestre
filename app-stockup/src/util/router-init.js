import { Dashboard } from '../pages/dashboard.js';
import { Products } from '../pages/products.js';
import { LoginRegister } from '../pages/login-register.js';
import { AboutStockUp } from '../pages/about-stockUp/about-stockUp.js';

export const routes = [
   {
       path: '/about-stockUp',
       label: 'StockUp',
       title: 'StockUp — Gestão de estoque sem complicação',
       component: () => new AboutStockUp(),
       protected: false,
       hideChrome: true
   },
    {
        path: '/',
        label: 'Dashboard',
        title: 'Dashboard — StockUp',
        component: () => new Dashboard().render(),
        protected: true
    },
    {
        path: '/produtos',
        label: 'Produtos',
        title: 'Produtos — StockUp',
        component: () => new Products().render(),
        protected: true
    },
    {
        path: '/login-register',
        label: 'Login / Cadastro',
        title: 'Login / Cadastro — StockUp',
        component: () => new LoginRegister().render(),
        protected: false
    },
];
