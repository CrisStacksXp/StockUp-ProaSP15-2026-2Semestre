import { appRoutes } from "../util/router/app.router.js";
import { ButtonComponent } from "../components/button.js";
import { TextBoxComponent } from "../components/text-box.js";
import { Navigation } from "../components/navigation.js";
import { LinkComponent } from "../components/link.js";
import { MenuComponent } from "../components/menu.js";
import { DashboardPage } from "./dashboard.js";
import { initThemeToggle } from "../util/theme.util.js";

export class AppControlPage {
    constructor() {
        this.dashboardPage = new DashboardPage();
    }

    render() {
        const links = [
            { icon: 'ph ph-house-line', label: 'Dashboard', href: '#' },
            { icon: 'ph ph-package', label: 'Produtos', href: '#' },
            { icon: 'ph ph-plus', label: 'Nova venda', href: '#' },
            { icon: 'ph ph-arrow-square-in', label: 'Entrada', href: '#' },
            { icon: 'ph ph-gear-six', label: 'Configurações', href: '#' }
        ].map(link => new LinkComponent({
            href: link.href,
            iconLeft: link.icon,
            className: 'control-3d-inset p-3 text-xl transition-transform active:scale-95',
        }).render()).join('');

        return /*html*/`
        <div class="bg-mist-100 dark:bg-obsidian-300 w-screen min-h-screen py-4 px-16 transition-colors duration-300">
            <header class="flex justify-between items-center text-3xl font-bold mb-4">
                <a href="/app" data-link class="text-3xl font-bold text-gray-800 hover:text-emerald-400 transition-colors">
                    <img src="Logo_StockUp.svg" alt="" class="w-9 h-9"/>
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
                    <button onclick="toggleTheme(event)" class="control-3d control-3d-hover p-2 flex items-center justify-center cursor-pointer">
                        <i class="ph ph-sun dark:hidden"></i>
                        <i class="ph ph-moon hidden dark:block"></i>
                    </button>
                    <button class="control-3d control-3d-hover p-2 flex items-center justify-center">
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
                <h1 class="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">
                    Olá, Usuário!
                </h1>

                <p class="text-xl md:text-2xl mt-2 text-gray-600 dark:text-gray-300">
                    Confira o resumo do seu negócio hoje.
                </p>

                <div class="mt-4">
                    ${this.dashboardPage.render()}
                </div> 
            </section>

            <nav class="flex justify-center items-center fixed bottom-4 left-0 w-full">
                <div class="card-3d flex justify-center enter items-center gap-6 md:gap-9 py-3 px-6 bottom-4 left-1/2 z-30 max-w-xl w-[90%] rounded-full shadow-2xl">
                    ${links}
                </div>
            </nav> 
        </div>
    `;
    }

    mount(root = document) {
        initThemeToggle();

        this.dashboardPage?.mount?.(root);
    }

    destroy() {
        if (this.dashboardPage && typeof this.dashboardPage.destroy === 'function') {
            this.dashboardPage.destroy();
        }
    }
}