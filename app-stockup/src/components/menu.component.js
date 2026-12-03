import { LinkComponent } from './link.component.js';

export class MenuComponent {
    constructor({
        items = [],
        activePath = '/app',
        greeting = 'Olá',
        subtitle = 'O que você deseja?',
    } = {}) {
        this.items = items;
        this.activePath = activePath;
        this.greeting = greeting;
        this.subtitle = subtitle;
    }

    render() {
        const links = this.items
            .map((item) => this.renderItem(item))
            .join('');

        return /*html*/ `
            <aside
                id="app-menu"
                data-menu-panel
                role="dialog"
                aria-modal="true"
                aria-labelledby="app-menu-title"
                aria-hidden="true"
                tabindex="-1"
                inert
                class="card-3d fixed right-0 top-0 z-50 flex h-screen w-80 max-w-[88vw] translate-x-full flex-col items-center justify-center gap-6 rounded-none p-8 opacity-0 pointer-events-none transition-[transform,opacity] duration-300"
            >
                <div class="flex items-center justify-center gap-4">
                    <div>
                        <h2 id="app-menu-title" class="font-display text-6xl font-semibold text-gray-900 dark:text-white">
                            ${this.greeting}
                        </h2>
                        <p class="font-ui text-base text-gray-500 dark:text-white/60">
                            ${this.subtitle}
                        </p>
                    </div>

                    <button
                        type="button"
                        data-menu-close
                        aria-label="Fechar menu"
                        class="control-3d control-3d-hover grid h-10 w-10 shrink-0 place-items-center"
                    >
                        <i class="ph ph-x text-xl" aria-hidden="true"></i>
                    </button>
                </div>

                <nav aria-label="Navegação do painel">
                    <ul class="flex flex-col gap-3">
                        ${links}
                    </ul>
                </nav>
            </aside>
        `;
    }

    renderItem(item) {
        const baseClasses = [
            'control-3d-inset',
            'control-3d-hover',
            'w-full',
            'justify-between',
            'p-5',
            'text-base',
        ]
            .filter(Boolean)
            .join(' ');

        const iconClas = [
 
        ]
            .filter(Boolean)
            .join(' ');

        if (item.action === 'logout') {
            return /*html*/ `
                <li>
                    <button
                        type="button"
                        data-action="logout"
                        data-nav-id="${item.id}"
                        class="${baseClasses}"
                    >
                        <span>${item.label}</span>
                        <i class="${item.icon} ${iconClas} bg-obsidian-300 rounded-full p-2 text-mist-300" aria-hidden="true"></i>
                    </button>
                </li>
            `;
        }

        return /*html*/ `
            <li>
                ${new LinkComponent({
                    href: item.path,
                    label: item.label,
                    iconRight: `${item.icon} ${iconClas} bg-obsidian-300 rounded-full p-2 text-mist-300`,
                    ariaLabel: item.label,
                    data: { link: '', navId: item.id },
                    className: baseClasses,
                }).render()}
            </li>
        `;
    }

    isActive(item) {
        if (!item.path) return false;
        if (item.exact) return this.activePath === item.path;
        return this.activePath === item.path || this.activePath.startsWith(`${item.path}/`);
    }
}
