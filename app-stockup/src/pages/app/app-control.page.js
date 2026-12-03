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

const ACTIVE_CLASSES = [
    'text-emerald-600',
    'dark:text-emerald-400',
    'dark:bg-emerald-400/10',
    'bg-none',
];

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
        this.menuReturnFocus = null;
        this.searchController = null;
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
            <div class="relative min-h-screen w-full overflow-x-clip bg-mist-200 px-4 py-4 transition-colors duration-300 dark:bg-obsidian-300 sm:px-6 lg:px-10">
                <div
                    data-menu-scrim
                    hidden
                    class="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm dark:bg-black/60"
                ></div>

                ${menu}

                <header class="mx-auto mb-4 flex w-full max-w-7xl flex-wrap items-center justify-between gap-3">
                    <a
                        href="/app"
                        data-link
                        aria-label="Ir para o dashboard"
                        class="block shrink-0 transition-transform hover:scale-105 active:scale-95"
                    >
                        <img src="logo-StockUp.svg" alt="StockUp" class="h-10 w-10 object-contain" />
                    </a>

                    <div
                        data-app-search-root
                        class="relative order-3 w-full min-w-0 md:order-2 md:mx-auto md:max-w-xl md:flex-1"
                    >
                        ${new TextBoxComponent({
                            type: 'text',
                            placeholder: 'Buscar páginas...',
                            name: 'app-search',
                            id: 'app-search',
                            ariaLabel: 'Buscar páginas do StockUp',
                            className: 'control-3d-inset px-4 py-2.5 text-base',
                            iconRight: 'ph ph-magnifying-glass bg-obsidian-300 text-mist-100 rounded-full p-1.5',
                        }).render()}

                        <div
                            id="app-search-results"
                            data-app-search-results
                            aria-live="polite"
                            hidden
                            class="card-3d absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-y-auto p-2"
                        ></div>
                    </div>

                    <div class="order-2 z-20 flex shrink-0 items-center gap-2 text-2xl md:order-3 [&>button]:cursor-pointer">
                        <button
                            type="button"
                            onclick="toggleTheme(event)"
                            class="control-3d control-3d-hover grid h-10 w-10 place-items-center"
                            aria-label="Alternar tema"
                        >
                            <i class="ph ph-sun dark:hidden" aria-hidden="true"></i>
                            <i class="ph ph-moon hidden dark:block" aria-hidden="true"></i>
                        </button>

                        <button
                            type="button"
                            data-menu-toggle
                            aria-controls="app-menu"
                            aria-expanded="false"
                            aria-label="Abrir menu"
                            class="control-3d control-3d-hover grid h-10 w-10 place-items-center"
                        >
                            <i class="ph ph-list" aria-hidden="true"></i>
                        </button>

                        <button
                            type="button"
                            data-action="logout"
                            aria-label="Sair da conta"
                            class="control-3d control-3d-hover grid h-10 w-10 place-items-center"
                        >
                            <i class="ph ph-sign-out" aria-hidden="true"></i>
                        </button>
                    </div>
                </header>

                <section class="mx-auto w-full max-w-7xl pb-28">
                    <h1 data-view-heading class="font-display text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
                        ${this.activeRoute.heading}
                    </h1>

                    <p data-view-subtitle class="mt-2 font-sans text-base text-gray-600 dark:text-white/70 sm:text-lg md:text-xl">
                        ${this.activeRoute.subtitle}
                    </p>

                    <div data-app-view class="mt-4">
                        ${this.view.render()}
                    </div>
                </section>

                <nav aria-label="Navegação principal" class="fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
                    <div class="card-3d flex w-full max-w-lg items-center justify-center gap-4 rounded-full px-2 py-2 shadow-2xl sm:gap-2 sm:px-4 md:max-w-xl md:gap-4 md:px-6">
                        ${bottomNav}
                    </div>
                </nav>
            </div>
        `;
    }

    renderBottomLink(item) {
        return /*html*/ `
            <div class="group relative flex justify-center">
                ${new LinkComponent({
                    href: item.path,
                    iconLeft: item.icon,
                    ariaLabel: item.label,
                    data: { link: '', navId: item.id },
                    className: 'control-3d-inset flex h-11 w-11 items-center justify-center text-xl transition-transform active:scale-95',
                }).render()}

                <span
                    aria-hidden="true"
                    class="control-3d pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap px-3 py-1 text-sm opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                >${item.label}</span>
            </div>
        `;
    }

    mount(root = document) {
        initThemeToggle();
        this.setupMenu(root);
        this.setupSearch(root);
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

        root.querySelector('[data-menu-scrim]')?.addEventListener(
            'click',
            () => this.setMenu(false, root),
            { signal },
        );

        document.addEventListener(
            'keydown',
            (event) => {
                const panel = root.querySelector('[data-menu-panel]');
                if (!panel || panel.getAttribute('aria-hidden') === 'true') return;

                if (event.key === 'Escape') {
                    this.setMenu(false, root);
                    return;
                }

                if (event.key === 'Tab') {
                    this.trapMenuFocus(event, panel);
                }
            },
            { signal },
        );
    }

    trapMenuFocus(event, panel) {
        const focusable = panel.querySelectorAll('a[href], button:not([disabled])');
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (active === panel) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
            return;
        }

        if (event.shiftKey && active === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
        }
    }

    setMenu(open, root = document) {
        const panel = root.querySelector('[data-menu-panel]');
        const scrim = root.querySelector('[data-menu-scrim]');
        const toggle = root.querySelector('[data-menu-toggle]');

        if (!panel) return;

        if (open) {
            this.menuReturnFocus = document.activeElement;
        }

        panel.classList.toggle('translate-x-full', !open);
        panel.classList.toggle('opacity-0', !open);
        panel.classList.toggle('pointer-events-none', !open);
        panel.toggleAttribute('inert', !open);
        panel.setAttribute('aria-hidden', String(!open));

        toggle?.setAttribute('aria-expanded', String(open));
        toggle?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');

        if (scrim) scrim.hidden = !open;

        document.body.style.overflow = open ? 'hidden' : '';

        if (open) {
            panel.focus();
        } else if (this.menuReturnFocus instanceof HTMLElement) {
            this.menuReturnFocus.focus();
            this.menuReturnFocus = null;
        }
    }

    setupSearch(root) {
        this.searchController?.abort();
        this.searchController = new AbortController();
        const { signal } = this.searchController;

        const searchRoot = root.querySelector('[data-app-search-root]');
        const input = root.querySelector('[data-app-search]');
        const results = root.querySelector('[data-app-search-results]');

        if (!searchRoot || !input || !results) return;

        const update = () => {
            results.innerHTML = this.renderSearchResults(
                this.getSearchResults(input.value),
            );
            results.hidden = false;
        };

        const close = () => {
            results.hidden = true;
        };

        input.addEventListener('focus', update, { signal });
        input.addEventListener('input', update, { signal });
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                close();
                input.blur();
            }

            if (event.key === 'Enter') {
                const first = results.querySelector('[data-app-search-result]');
                if (first) {
                    event.preventDefault();
                    first.click();
                }
            }
        }, { signal });

        results.addEventListener('click', (event) => {
            if (event.target.closest('[data-app-search-result]')) close();
        }, { signal });

        document.addEventListener('click', (event) => {
            if (!searchRoot.contains(event.target)) close();
        }, { signal });
    }

    getSearchResults(query = '') {
        const items = getMenuItems().filter((item) => Boolean(item.path));
        const normalized = query.trim().toLocaleLowerCase('pt-BR');

        if (!normalized) return items.slice(0, 6);

        return items
            .filter((item) => `${item.label} ${item.heading ?? ''}`
                .toLocaleLowerCase('pt-BR')
                .includes(normalized))
            .slice(0, 6);
    }

    renderSearchResults(items) {
        if (items.length === 0) {
            return /*html*/ `
                <p class="px-4 py-3 text-sm text-gray-500 dark:text-white/60">
                    Nenhuma página encontrada.
                </p>
            `;
        }

        const links = items.map((item) => `
            <li>
                ${new LinkComponent({
                    href: item.path,
                    label: item.label,
                    iconLeft: item.icon,
                    ariaLabel: item.label,
                    data: { link: '', appSearchResult: item.id },
                    className: 'control-3d-inset control-3d-hover w-full justify-start gap-3 px-4 py-3 text-base',
                }).render()}
            </li>
        `).join('');

        return `<ul class="flex flex-col gap-1">${links}</ul>`;
    }

    closeSearch(root = document) {
        const input = root.querySelector('[data-app-search]');
        const results = root.querySelector('[data-app-search-results]');

        if (input) input.value = '';
        if (results) {
            results.hidden = true;
            results.innerHTML = '';
        }
    }

    /**
     * Chamado pelo Router quando a rota muda, mas o shell é o mesmo.
     */
    setRoute(route, root = document) {
        this.setMenu(false, root);
        this.closeSearch(root);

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
        this.searchController?.abort();
        this.searchController = null;
        this.menuReturnFocus = null;
        document.body.style.overflow = '';
        this.view?.destroy?.();
    }
}
