/**
 * Página genérica para os itens informativos do menu (Configurações, Plano,
 * Ajuda, LGPD). Evita links mortos sem criar um arquivo para cada um.
 */
export class PlaceholderPage {
    constructor({
        title = 'Em construção',
        description = 'Esta área estará disponível em breve.',
        icon = 'ph ph-info',
    } = {}) {
        this.title = title;
        this.description = description;
        this.icon = icon;
    }

    render() {
        return /*html*/ `
            <main class="card-3d flex flex-col items-start gap-5 p-8">
                <h2 class="font-display flex items-center gap-3 text-3xl font-semibold text-gray-900 dark:text-white">
                    <i class="${this.icon} text-emerald-500" aria-hidden="true"></i>
                    ${this.title}
                </h2>

                <p class="font-sans max-w-2xl text-lg text-gray-600 dark:text-white/70">
                    ${this.description}
                </p>

                <a
                    href="/app"
                    data-link
                    class="control-3d control-3d-hover inline-flex items-center gap-2 font-ui"
                >
                    <i class="ph ph-arrow-left" aria-hidden="true"></i>
                    Voltar ao dashboard
                </a>
            </main>
        `;
    }
}
