import { Dashboard } from '../../pages/dashboard.js';
import { Products } from '../../pages/products.js';
import { Login } from '../../pages/login/login.js';
import { Register } from '../../pages/register/register.js';

import { AboutStockUp } from '../../pages/about-stockUp/about-stockUp.js';

export const routes = [
   {
       path: '/',
       label: 'StockUp',
       title: 'StockUp — Gestão de estoque sem complicação',
       component: () => new AboutStockUp(),
       protected: false,
       hideChrome: true
   },
    {
        path: '/login',
        label: 'Login',
        title: 'Login — StockUp',
        component: () => new Login().render(),
        protected: false
    },
    {
        path: '/register',
        label: 'Cadastro',
        title: 'Cadastro — StockUp',
        component: () => new Register().render(),
        protected: false
    },
];
