/**
 * Fonte única de verdade da navegação interna do painel.
 *
 * A partir desta lista são gerados:
 *  - as rotas globais em app.router.js;
 *  - a barra inferior de navegação;
 *  - o menu lateral (MenuComponent);
 *  - a resolução da página ativa feita pelo AppControlPage.
 *
 * Para adicionar uma tela: crie a classe em pages/app/ e inclua um item aqui.
 */

import { DashboardPage } from '../../pages/app/dashboard.page.js';
import { ListProductsPage } from '../../pages/app/list-products.page.js';
import { RegisterProductsPage } from '../../pages/app/register-products.page.js';
import { NewSalesPage } from '../../pages/app/new-sales.page.js';
import { GoodsReceiptPage } from '../../pages/app/goods-receipt.page.js';
import { PlaceholderPage } from '../../pages/app/placeholder.page.js';

export const APP_SHELL_ID = 'app';

export const appNavigation = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        icon: 'ph ph-house-line',
        path: '/app',
        exact: true,
        title: 'Dashboard — StockUp',
        heading: 'Olá, Usuário!',
        subtitle: 'Confira o resumo do seu negócio hoje.',
        component: () => new DashboardPage(),
        bottomNav: true,
        menu: true,
    },
    {
        id: 'products',
        label: 'Produtos',
        icon: 'ph ph-package',
        path: '/app/products',
        title: 'Produtos — StockUp',
        heading: 'Produtos',
        subtitle: 'Organize seu catálogo e acompanhe o estoque.',
        component: () => new ListProductsPage(),
        bottomNav: true,
        menu: true,
    },
    {
        id: 'register-product',
        label: 'Cadastrar',
        icon: 'ph ph-plus-circle',
        path: '/app/products/new',
        title: 'Cadastrar produto — StockUp',
        heading: 'Cadastrar produto',
        subtitle: 'Adicione um novo item ao seu catálogo.',
        component: () => new RegisterProductsPage(),
        bottomNav: true,
        menu: true,
    },
    {
        id: 'new-sale',
        label: 'Nova venda',
        icon: 'ph ph-plus',
        path: '/app/sales/new',
        title: 'Nova venda — StockUp',
        heading: 'Nova venda',
        subtitle: 'Registre uma venda e atualize o estoque.',
        component: () => new NewSalesPage(),
        bottomNav: true,
        menu: true,
    },
    {
        id: 'goods-receipt',
        label: 'Entrada',
        icon: 'ph ph-arrow-square-in',
        path: '/app/stock/entry',
        title: 'Entrada de mercadorias — StockUp',
        heading: 'Entrada de mercadorias',
        subtitle: 'Registre a entrada de itens no estoque.',
        component: () => new GoodsReceiptPage(),
        bottomNav: true,
        menu: true,
    },
    {
        id: 'settings',
        label: 'Configurações',
        icon: 'ph ph-gear',
        path: '/app/settings',
        title: 'Configurações — StockUp',
        heading: 'Configurações',
        subtitle: 'Ajuste as preferências da sua conta.',
        component: () => new PlaceholderPage({
            title: 'Configurações',
            description: 'As preferências da conta serão exibidas aqui.',
            icon: 'ph ph-gear',
        }),
        menu: true,
    },
    {
        id: 'plan',
        label: 'Meu plano atual',
        icon: 'ph ph-currency-dollar',
        path: '/app/plan',
        title: 'Meu plano — StockUp',
        heading: 'Meu plano atual',
        subtitle: 'Acompanhe os recursos disponíveis para a sua conta.',
        component: () => new PlaceholderPage({
            title: 'Meu plano atual',
            description: 'Os detalhes do plano serão exibidos aqui.',
            icon: 'ph ph-currency-dollar',
        }),
        menu: true,
    },
    {
        id: 'help',
        label: 'Tirar dúvidas',
        icon: 'ph ph-headset',
        path: '/app/help',
        title: 'Ajuda — StockUp',
        heading: 'Tirar dúvidas',
        subtitle: 'Encontre respostas para usar o StockUp melhor.',
        component: () => new PlaceholderPage({
            title: 'Central de ajuda',
            description: 'A documentação de apoio será exibida aqui.',
            icon: 'ph ph-headset',
        }),
        menu: true,
    },
    {
        id: 'lgpd',
        label: 'LGPD',
        icon: 'ph ph-lock-key',
        path: '/app/lgpd',
        title: 'LGPD — StockUp',
        heading: 'LGPD',
        subtitle: 'Informações sobre privacidade e seus dados.',
        component: () => new PlaceholderPage({
            title: 'Privacidade e LGPD',
            description: 'As informações sobre tratamento de dados serão exibidas aqui.',
            icon: 'ph ph-lock-key',
        }),
        menu: true,
    },
    {
        id: 'logout',
        label: 'Sair',
        icon: 'ph ph-sign-out',
        action: 'logout',
        menu: true,
    },
];

/** Itens que viram rotas (exclui ações como logout). */
export function getRoutableItems() {
    return appNavigation.filter((item) => Boolean(item.component));
}

export function getBottomNavItems() {
    return appNavigation.filter((item) => item.bottomNav);
}

export function getMenuItems() {
    return appNavigation.filter((item) => item.menu);
}

export function getAppItemById(id) {
    return appNavigation.find((item) => item.id === id) ?? null;
}

/** Retorna o item de navegação correspondente ao path informado. */
export function resolveAppView(pathname = window.location.pathname) {
    return getRoutableItems().find((item) => item.path === pathname)
        ?? getRoutableItems()[0];
}

/** Considera rotas filhas como ativas no item pai (ex.: /app/products/new). */
export function isAppItemActive(item, pathname = window.location.pathname) {
    if (item.exact) return pathname === item.path;
    return pathname === item.path || pathname.startsWith(`${item.path}/`);
}
