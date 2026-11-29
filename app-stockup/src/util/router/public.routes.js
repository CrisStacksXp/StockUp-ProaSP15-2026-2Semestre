import { AboutStockUp } from '../../pages/public/about-stockUp/about-stockUp.js';
import { Login } from '../../pages/public/login-register/login.js';
import { Register } from '../../pages/public/login-register/register.js';

import { appRoutes } from './app.router.js';

const publicRoutes = [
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
        component: () => new Login(),
        protected: false,
        guestOnly: true
    },
    {
        path: '/register',
        label: 'Cadastro',
        title: 'Cadastro — StockUp',
        component: () => new Register(),
        protected: false,
        guestOnly: true
    },
];

// As rotas da área autenticada devem retornar a INSTÂNCIA do componente
// (não .render()), para que o Router chame mount()/destroy() corretamente.
export const routes = [...publicRoutes, ...appRoutes];
