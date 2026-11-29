/**
 * Layout compartilhado pelas telas de login e cadastro.
 * Mantém o mesmo "chrome" (voltar para a landing + logo) nas duas rotas.
 */
export class LoginRegisterContainer {
    constructor({ title = '', subtitle = '', content = '', footer = '' } = {}) {
        this.title = title;
        this.subtitle = subtitle;
        this.content = content;
        this.footer = footer;
    }

    render() {
        return /*html*/ `
            <main class="min-h-screen bg-mist-100 dark:bg-obsidian-300 px-5 py-10 transition-colors duration-300">
                <div class="mx-auto flex max-w-md flex-col gap-6">
                    <header class="flex items-center justify-between gap-4">
                        <a
                            href="/"
                            data-link
                            class="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-emerald-500 dark:text-gray-300"
                        >
                            <i class="ph ph-arrow-left text-lg" aria-hidden="true"></i>
                            Voltar ao início
                        </a>

                        <img
                            src="/logo-stockUp.png"
                            alt="StockUp"
                            class="h-8 w-auto"
                        />
                    </header>

                    <section class="card-3d p-7 sm:p-9">
                        <h1 class="text-3xl font-bold text-gray-900 dark:text-white">
                            ${this.title}
                        </h1>
                        <p class="mt-2 text-base text-gray-600 dark:text-gray-300">
                            ${this.subtitle}
                        </p>

                        <div class="mt-7">
                            ${this.content}
                        </div>

                        ${
                            this.footer
                                ? `<div class="mt-7 border-t border-gray-200 pt-5 text-sm text-gray-600 dark:border-white/10 dark:text-gray-300">${this.footer}</div>`
                                : ''
                        }
                    </section>
                </div>
            </main>
        `;
    }
}
