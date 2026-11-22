import { AboutStockUp } from '../../pages/about-stockUp/about-stockUp.js';
import { Login } from '../../pages/login/login.js';
import { Register } from '../../pages/register/register.js';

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

// As rotas da área autenticada devem retornar a INSTÂNCIA do componente
// (não .render()), para que o Router chame mount()/destroy() corretamente.
export const routes = [...publicRoutes, ...appRoutes];
