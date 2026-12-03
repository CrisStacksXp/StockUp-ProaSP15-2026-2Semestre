import { isAuthenticated, signIn, signOut } from './auth.util.js';
import { authservice } from '../services/auth.services.js';
export class Router {

    constructor(routes) {
        this.routes = routes;

        this.app = document.querySelector('#content');

        // Recupera a casca do app se algum módulo terceirizado/recente tiver
        // sobrescrito o body durante a importação das rotas.
        if (!this.app) {
            const root = document.querySelector('#app') ?? document.body;
            root.innerHTML = '<div id="center"><div id="content"></div></div>';
            this.app = document.querySelector('#content');
        }

        this.currentComponent = null;
        this.currentUser = null;
        this.currentReady = false;
    }

    navigate(path) {
        history.pushState({}, '', path);

        this.render();
    }

    replace(path) {
        history.replaceState({}, '', path);

        this.render();
    }

    /**
     * Para onde o usuário deve ir depois de entrar.
     * Respeita o parâmetro `next` criado quando uma rota protegida bloqueia o acesso.
     */
    getPostLoginPath() {
        const next = new URLSearchParams(window.location.search).get('next');

        if (!next || !next.startsWith('/') || next.startsWith('//')) {
            return '/app';
        }

        const pathname = next.split('?')[0];
        if (pathname === '/login' || pathname === '/register') {
            return '/app';
        }

        return next;
    }

    render() {
        const currentPath = window.location.pathname;
        const route = this.routes.find(
            ({ path }) => path === currentPath
        );

        // Rotas que compartilham o mesmo shell (ex.: /app/*) apenas trocam a
        // view interna, sem desmontar header/menu/navegação.
        const canReuseShell = Boolean(
            route?.shellId
            && this.currentComponent?.shellId === route.shellId
            && typeof this.currentComponent.setRoute === 'function'
        );

        if (!canReuseShell) {
            // Limpa animações, listeners e instâncias de gráficos da página anterior
            try {
                this.currentComponent?.destroy?.();
            } catch (error) {
                console.error('[Router] Falha ao desmontar a página anterior:', error);
            }
            this.currentComponent = null;
        }

        if (!route) {
            document.body.classList.remove('route-fullscreen');
            document.title = 'Página não encontrada — StockUp';
            this.app.innerHTML = `
                <h1>Página não encontrada!</h1>
            `;
            return;
        }
        //  entendi essa instrucao masss pode ser somente um boolean aqui  
        //const authenticated = isAuthenticated();
        const authenticated = Boolean(this.currentUser);
        // Rota do painel sem sessão: guarda o destino original e abre o login.
        if (route.protected && !authenticated) {
            const next = currentPath + window.location.search;
            this.replace(`/login?next=${encodeURIComponent(next)}`);
            return;
        }

        // Já autenticado não deve ficar preso em login/cadastro.
        if (route.guestOnly && authenticated) {
            this.replace(this.getPostLoginPath());
            return;
        }

        // Rotas "fullscreen" escondem a navegação global do app
        document.body.classList.toggle(
            'route-fullscreen',
            Boolean(route.hideChrome)
        );

        document.title = route.title ?? 'StockUp';

        if (canReuseShell) {
            this.currentComponent.setRoute(route, this.app);
            window.scrollTo(0, 0);
            return;
        }

        const component = route.component();
        const html = typeof component === 'string'
            ? component
            : component.render();

        this.app.innerHTML = html;

        if (typeof component !== 'string') {
            this.currentComponent = component;
            // Repassa o container como escopo: evita buscas globais e garante
            // que os gráficos sejam montados depois que o HTML está no DOM.
            component.mount?.(this.app);
        }

        window.scrollTo(0, 0);
    }

    init() {
        document.addEventListener('click', async (event) => {

            const action = event.target.closest('[data-action="logout"]');
            if (action) {
                event.preventDefault();
                await authservice.logout();
                this.navigate('/');
                return;
            }

            const link = event.target.closest('[data-link]');
            if (!link) return;

            event.preventDefault();

            const path = link.getAttribute('href');

            this.navigate(path);
        });

        // Login e cadastro são formulários declarativos: o roteador cuida da
        // sessão e do redirecionamento, sem acoplar as páginas à instância dele.
        //document.addEventListener('submit', (event) => {
        //    const form = event.target.closest('form[data-auth]');

        //    if (!form) return;

        //    event.preventDefault();

        //    const kind = form.getAttribute('data-auth');
        //    if (kind !== 'login' && kind !== 'register') return;

        //    const email = form.elements.namedItem('email')?.value?.trim() || '';
        //    const name = form.elements.namedItem('name')?.value?.trim() || '';
        //    
        //    signIn({ email, name });
        //    this.navigate(this.getPostLoginPath());
        //});
        //menezes: boa mocking, mock (sei la como se chama) mas já que a gnt vai usar o firebase, nos teremos um back de verdade agr
        window.addEventListener('popstate', () => {
            this.render();
        });

        // Navegação programática usada por páginas após operações bem-sucedidas.
        window.addEventListener('stockup:navigate', (event) => {
            if (typeof event.detail === 'string') this.navigate(event.detail);
        });

        
        authservice.callback((user) => {
        this.currentUser = user;
        this.currentReady = true;    
        this.render();
    });

    }
}

/** Solicita navegação ao roteador sem acoplar a página à instância dele. */
export function navigateTo(path) {
    window.dispatchEvent(new CustomEvent('stockup:navigate', { detail: path }));
}