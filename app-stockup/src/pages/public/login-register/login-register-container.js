/**
 * Layout compartilhado pelas telas de login e cadastro.
 * Split layout: painel de marca com imagem da empresa + formulário.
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
            <main class="min-h-screen bg-mist-200 px-4 py-6 transition-colors duration-300 dark:bg-obsidian-300 sm:px-6 lg:px-8">
                <div class="mx-auto grid min-h-[calc(100vh-3rem)] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/60 bg-mist-100 shadow-[0_20px_60px_rgba(0,0,0,0.12)] dark:border-white/10 dark:bg-obsidian-200 lg:grid-cols-[1.05fr_.95fr]">

                    <section class="relative flex flex-col justify-between overflow-hidden bg-obsidian-300 p-8 text-mist-100 sm:p-10 lg:p-12">
                        <div class="absolute inset-0 opacity-40" aria-hidden="true"
                             style="background-image: linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px); background-size: 40px 40px;">
                        </div>
                        <div class="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden="true"></div>
                        <div class="absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-mint/10 blur-3xl" aria-hidden="true"></div>

                        <header class="relative flex items-center justify-between gap-4">
                            <a href="/" data-link class="inline-flex items-center" aria-label="Voltar ao início">
                                <img src="/logo-StockUp.svg" alt="StockUp" class="h-9 w-auto sm:h-10" />
                            </a>

                            <a
                                href="/"
                                data-link
                                class="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
                            >
                                <i class="ph ph-arrow-left text-lg" aria-hidden="true"></i>
                                Início
                            </a>
                        </header>

                        <div class="relative py-10 lg:py-0">
                            <p class="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
                                Gestão inteligente
                            </p>
                            <h2 class="mt-4 max-w-lg font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
                                Controle seu estoque com clareza.
                            </h2>
                            <p class="mt-4 max-w-md text-base leading-7 text-white/65">
                                Cadastre produtos, registre vendas e acompanhe indicadores em uma plataforma feita para pequenos negócios.
                            </p>

                            <div class="mt-8 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-6">
                                <img
                                    src="/logo-StockUp.svg"
                                    alt="Identidade visual da StockUp"
                                    class="mx-auto h-20 w-auto object-contain opacity-95 sm:h-24 lg:h-28"
                                />
                                <p class="mt-4 text-center font-ui text-sm text-white/55">
                                    StockUp — organização, profissionalismo e confiabilidade.
                                </p>
                            </div>
                        </div>

                        <p class="relative text-xs text-white/45">
                            Projeto acadêmico Proa SP · 2026
                        </p>
                    </section>

                    <section class="flex items-center justify-center p-6 sm:p-10 lg:p-12">
                        <div class="w-full max-w-md">
                            <p class="font-ui text-xs font-semibold uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400">
                                Acesso
                            </p>
                            <h1 class="mt-3 font-display text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl">
                                ${this.title}
                            </h1>
                            <p class="mt-2 text-base leading-7 text-gray-600 dark:text-white/70">
                                ${this.subtitle}
                            </p>

                            <div class="mt-8">
                                ${this.content}
                            </div>

                            ${
                                this.footer
                                    ? `<div class="mt-8 border-t border-black/10 pt-5 text-sm text-gray-600 dark:border-white/10 dark:text-white/70">${this.footer}</div>`
                                    : ''
                            }
                        </div>
                    </section>
                </div>
            </main>
        `;
    }
}
