import { TextBoxComponent } from '../../components/text-box.component.js';
import { LinkComponent } from '../../components/link.component.js';
import { MenuComponent } from '../../components/menu.component.js';
import { initThemeToggle } from '../../util/theme.util.js';
import {
    APP_SHELL_ID,
    getAppItemById,
    getBottomNavItems,
    getMenuItems,
    isAppItemActive,
    resolveAppView,
} from '../../util/router/app-navigation.js';

const ACTIVE_CLASSES = ['text-emerald-600', 'dark:text-emerald-400'];

/**
 * Shell da área autenticada.
 *
 * O Router reconhece `shellId` e, ao navegar entre rotas /app/*, chama
 * `setRoute()` em vez de desmontar este componente. Assim o header, o menu
 * e a navegação inferior permanecem intactos e apenas a view interna troca.
 */
export class AppControlPage {
    constructor() {
        this.shellId = APP_SHELL_ID;
        this.activeRoute = resolveAppView();
        this.view = this.activeRoute.component();
        this.menuController = null;
    }

    render() {
        const bottomNav = getBottomNavItems()
            .map((item) => this.renderBottomLink(item))
            .join('');

        const menu = new MenuComponent({
            items: getMenuItems(),
            activePath: this.activeRoute.path,
        }).render();

        return /*html*/ `
            <div class="relative bg-mist-100 dark:bg-obsidian-300 w-screen min-h-screen py-4 px-16 transition-colors duration-300">
                ${menu}

                <header class="flex justify-between items-center text-3xl font-bold mb-4">
                    <a href="/app" data-link class="text-3xl font-bold text-gray-800 hover:text-emerald-400 transition-colors">
                        <img src="/Logo_StockUp.svg" alt="StockUp" class="w-9 h-9"/>
                    </a>

                    ${new TextBoxComponent({
                        type: 'text',
                        placeholder: 'Busque uma funcionalidade...',
                        name: 'nome',
                        className: 'control-3d-inset outline-none p-4',
                        iconRight: 'ph ph-user p-4 bg-obsidian-300 text-mist-100 rounded-full',
                        error: '',
                    }).render()}

                    <div class="z-20 flex gap-4 text-2xl [&>button]:cursor-pointer">
                        <button onclick="toggleTheme(event)" class="control-3d control-3d-hover p-2 flex items-center justify-center cursor-pointer" aria-label="Alternar tema">
                            <i class="ph ph-sun dark:hidden"></i>
                            <i class="ph ph-moon hidden dark:block"></i>
                        </button>

                        <button
                            type="button"
                            data-menu-toggle
                            aria-controls="app-menu"
                            aria-expanded="false"
                            aria-label="Abrir menu"
                            class="control-3d control-3d-hover p-2 flex items-center justify-center"
                        >
                            <i class="ph ph-list"></i>
                        </button>

                        <button
                            type="button"
                            data-action="logout"
                            aria-label="Sair da conta"
                            class="control-3d control-3d-hover p-2 flex items-center justify-center"
                        >
                            <i class="ph ph-sign-out"></i>
                        </button>
                    </div>
                </header>

                <section class="w-full max-w-7xl mx-auto flex-1 pb-24">
                    <h1 data-view-heading class="font-display text-4xl md:text-6xl font-semibold text-gray-900 dark:text-white">
                        ${this.activeRoute.heading}
                    </h1>

                    <p data-view-subtitle class="font-sans text-xl md:text-2xl mt-2 text-gray-600 dark:text-white/70">
                        ${this.activeRoute.subtitle}
                    </p>

                    <div data-app-view class="mt-4">
                        ${this.view.render()}
                    </div>
                </section>

                <nav class="flex justify-center items-center fixed bottom-4 left-0 w-full">
                    <div class="card-3d flex justify-center items-center gap-6 md:gap-9 py-3 px-6 bottom-4 left-1/2 z-30 max-w-xl w-[90%] rounded-full shadow-2xl">
                        ${bottomNav}
                    </div>
                </nav>
            </div>
        `;
    }

    renderBottomLink(item) {
        const active = isAppItemActive(item, this.activeRoute.path);

        return new LinkComponent({
            href: item.path,
            iconLeft: item.icon,
            ariaLabel: item.label,
            data: { link: '', navId: item.id },
            className: [
                'control-3d-inset p-3 text-xl transition-transform active:scale-95',
                ...(active ? ACTIVE_CLASSES : []),
            ].join(' '),
        }).render();
    }

    mount(root = document) {
        initThemeToggle();
        this.setupMenu(root);
        this.updateActiveStates(root);
        this.view.mount?.(root);
    }

    setupMenu(root) {
        this.menuController = new AbortController();
        const { signal } = this.menuController;

        root.querySelector('[data-menu-toggle]')?.addEventListener(
            'click',
            () => this.setMenu(true, root),
            { signal },
        );

        root.querySelector('[data-menu-close]')?.addEventListener(
            'click',
            () => this.setMenu(false, root),
            { signal },
        );

        document.addEventListener(
            'keydown',
            (event) => {
                if (event.key === 'Escape') this.setMenu(false, root);
            },
            { signal },
        );
    }

    setMenu(open, root = document) {
        const panel = root.querySelector('[data-menu-panel]');
        const toggle = root.querySelector('[data-menu-toggle]');

        if (!panel) return;

        panel.hidden = !open;
        toggle?.setAttribute('aria-expanded', String(open));
        toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    /**
     * Chamado pelo Router quando a rota muda, mas o shell é o mesmo.
     */
    setRoute(route, root = document) {
        this.setMenu(false, root);

        const nextRoute = resolveAppView(route.path);
        if (nextRoute.path === this.activeRoute.path) return;

        this.view?.destroy?.();
        this.activeRoute = nextRoute;
        this.view = nextRoute.component();

        const container = root.querySelector('[data-app-view]');
        if (container) container.innerHTML = this.view.render();

        this.updateHeading(root);
        this.updateActiveStates(root);
        this.view.mount?.(root);
    }

    updateHeading(root) {
        const heading = root.querySelector('[data-view-heading]');
        const subtitle = root.querySelector('[data-view-subtitle]');

        if (heading) heading.textContent = this.activeRoute.heading;
        if (subtitle) subtitle.textContent = this.activeRoute.subtitle;
    }

    updateActiveStates(root) {
        root.querySelectorAll('[data-nav-id]').forEach((element) => {
            const item = getAppItemById(element.dataset.navId);
            if (!item) return;

            const active = isAppItemActive(item, this.activeRoute.path);

            ACTIVE_CLASSES.forEach((className) => {
                element.classList.toggle(className, active);
            });

            if (active) {
                element.setAttribute('aria-current', 'page');
            } else {
                element.removeAttribute('aria-current');
            }
        });
    }

    destroy() {
        this.menuController?.abort();
        this.menuController = null;
        document.body.style.overflow = '';
        this.view?.destroy?.();
    }
}
