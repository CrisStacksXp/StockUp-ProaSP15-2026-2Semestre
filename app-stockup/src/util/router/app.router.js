import { AppControlPage } from '../../pages/app/app-control.page.js';
import { APP_SHELL_ID, getRoutableItems } from './app-navigation.js';

/**
 * Todas as rotas do painel usam o mesmo shell (AppControlPage).
 * O Router detecta o shellId e troca apenas a view interna, preservando
 * header, menu e navegação inferior.
 */
export const appRoutes = getRoutableItems().map(({ path, label, title }) => ({
    path,
    label,
    title,
    component: () => new AppControlPage(),
    protected: true,
    hideChrome: false,
    shellId: APP_SHELL_ID,
}));
