export class Router {

    constructor(routes) {
        this.routes = routes;

        this.app = document.querySelector('#content');
        this.currentComponent = null;
    }

    navigate(path) {
        history.pushState({}, '', path);

        this.render();
    }

    render() {

        const currentPath = window.location.pathname;

        const route = this.routes.find(
            ({ path }) => path === currentPath
        );

        // Limpa animações e listeners da página anterior, quando existirem
        this.currentComponent?.destroy?.();
        this.currentComponent = null;

        if (!route) {
            document.body.classList.remove('route-fullscreen');
            document.title = 'Página não encontrada — StockUp';
            this.app.innerHTML = `
                <h1>Página não encontrada!</h1>
            `;
            return;
        }

        // Rotas "fullscreen" escondem a navegação global do app
        document.body.classList.toggle(
            'route-fullscreen',
            Boolean(route.hideChrome)
        );

        document.title = route.title ?? 'StockUp';

        const component = route.component();
        const html = typeof component === 'string'
            ? component
            : component.render();

        this.app.innerHTML = html;

        if (typeof component !== 'string') {
            this.currentComponent = component;
            component.mount?.();
        }

        window.scrollTo(0, 0);
    }

    init() {

        document.addEventListener('click', (event) => {

            const link = event.target.closest('[data-link]');

            if (!link) return;

            event.preventDefault();

            const path = link.getAttribute('href');

            this.navigate(path);
        });

        window.addEventListener('popstate', () => {
            this.render();
        });

        this.render();
    }

}
