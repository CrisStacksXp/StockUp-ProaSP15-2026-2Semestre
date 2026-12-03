import {
    createCharts,
    mountCharts,
    destroyCharts,
} from '../../components/chart.component.js';
import { LinkComponent } from '../../components/link.component.js';
import { subscribeMovements, subscribeProducts } from '../../services/stock.service.js';
import {
    escapeHtml,
    formatCurrency,
    sortByAvailability,
    stockStatus,
} from '../../util/format.util.js';

function chartTheme() {
    const isDark = document.documentElement.classList.contains('dark');

    return {
        mode: isDark ? 'dark' : 'light',
        foreColor: isDark ? '#e2e6e6' : '#26292e',
    };
}

function movementLast7Days(movements = []) {
    const days = [];
    const today = new Date();

    for (let offset = 6; offset >= 0; offset -= 1) {
        const date = new Date(today);
        date.setDate(today.getDate() - offset);
        const iso = date.toISOString().slice(0, 10);
        const label = date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');

        const total = movements
            .filter((movement) => movement.type === 'sale' && movement.date === iso)
            .reduce((sum, movement) => sum + Number(movement.total || 0), 0);

        days.push({ iso, label, total });
    }

    return days;
}

/**
 * Visão geral do negócio (AGENTS.MD — DashboardPage).
 * Os dados vêm do Firestore e são atualizados em tempo real.
 */
export class DashboardPage {
    constructor() {
        const theme = chartTheme();

        this.products = [];
        this.movements = [];
        this.loading = true;
        this.loadError = '';
        this.themeController = null;
        this.unsubscribeProducts = null;
        this.unsubscribeMovements = null;

        this.charts = createCharts([
            {
                type: 'area',
                height: 260,
                ariaLabel: 'Gráfico de movimentações dos últimos 7 dias em reais',
                categories: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
                series: [{ name: 'Vendas (R$)', data: [0, 0, 0, 0, 0, 0, 0] }],
                options: {
                    chart: {
                        toolbar: { show: false },
                        background: 'transparent',
                        foreColor: theme.foreColor,
                    },
                    theme: { mode: theme.mode },
                    colors: ['#10b981'],
                    stroke: { curve: 'smooth', width: 2 },
                    dataLabels: { enabled: false },
                    grid: { borderColor: 'rgba(148, 163, 184, 0.35)' },
                    xaxis: { labels: { style: { colors: theme.foreColor } } },
                    yaxis: { labels: { style: { colors: theme.foreColor } } },
                },
            },
        ]);

        this.movementChart = this.charts[0];
    }

    render() {
        return /*html*/ `
            <main data-dashboard-root class="space-y-4">
                <section class="card-3d">
                    <h2 class="font-display line-gradient-after mb-4 flex w-fit items-center gap-3 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
                        <i class="ph ph-chart-line-up" aria-hidden="true"></i>
                        Movimentações dos últimos 7 dias
                    </h2>
                    ${this.movementChart.render()}
                </section>

                <section class="card-3d">
                    <h2 class="font-display line-gradient-after mb-4 flex w-fit items-center gap-3 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
                        <i class="ph ph-package" aria-hidden="true"></i>
                        Visão geral do estoque
                    </h2>

                    <div data-dashboard-stock aria-live="polite">
                        ${this.renderStock()}
                    </div>
                </section>

                <div data-dashboard-kpis class="grid gap-4 md:grid-cols-2" aria-live="polite">
                    ${this.renderKpis()}
                </div>
            </main>
        `;
    }

    mount(root = document) {
        mountCharts(this.charts, root);
        this.bindThemeUpdates();
        this.applyChartTheme();

        const scope = root.querySelector('[data-dashboard-root]');
        if (!scope) return;

        this.unsubscribeProducts = subscribeProducts((products, error) => {
            if (error) {
                this.loadError = 'Não foi possível carregar os dados do estoque.';
            } else {
                this.products = products;
            }

            this.loading = false;
            this.refresh(scope);
        });

        this.unsubscribeMovements = subscribeMovements((movements, error) => {
            if (error) {
                this.loadError = 'Não foi possível carregar as movimentações.';
            } else {
                this.movements = movements;
            }

            this.loading = false;
            this.refresh(scope);
        });
    }

    refresh(scope) {
        const stock = scope.querySelector('[data-dashboard-stock]');
        const kpis = scope.querySelector('[data-dashboard-kpis]');

        if (stock) stock.innerHTML = this.renderStock();
        if (kpis) kpis.innerHTML = this.renderKpis();

        const days = movementLast7Days(this.movements);
        this.movementChart.update({
            series: [{ name: 'Vendas (R$)', data: days.map((day) => day.total) }],
            categories: days.map((day) => day.label),
        });
    }

    renderKpis() {
        const today = new Date().toISOString().slice(0, 10);
        const salesToday = this.movements.filter(
            (movement) => movement.type === 'sale' && movement.date === today,
        );
        const totalToday = salesToday.reduce((sum, movement) => sum + Number(movement.total || 0), 0);
        const soldItems = this.movements
            .filter((movement) => movement.type === 'sale')
            .reduce((sum, movement) => sum + Number(movement.quantity || 0), 0);

        const cards = [
            {
                icon: 'ph ph-coins',
                title: 'Vendas de hoje',
                content: formatCurrency(totalToday),
                helper: `${salesToday.length} venda(s) registrada(s) hoje`,
            },
            {
                icon: 'ph ph-shopping-cart',
                title: 'Produtos vendidos',
                content: String(soldItems),
                helper: 'Total acumulado de itens vendidos',
            },
        ];

        return cards.map((card) => /*html*/ `
            <section class="card-3d flex flex-col gap-3">
                <div class="flex items-center gap-3 text-gray-600 dark:text-white/70">
                    <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                        <i class="${card.icon} text-lg" aria-hidden="true"></i>
                    </span>
                    <h2 class="font-display text-lg font-semibold text-gray-900 dark:text-white md:text-xl">
                        ${card.title}
                    </h2>
                </div>

                <p class="font-display text-4xl font-semibold text-gray-900 dark:text-white md:text-5xl">
                    ${card.content}
                </p>

                <p class="text-sm text-gray-500 dark:text-white/50">${card.helper}</p>
            </section>
        `).join('');
    }

    renderStock() {
        if (this.loading) {
            return `<p class="text-gray-500 dark:text-white/60">Carregando estoque...</p>`;
        }

        if (this.loadError) {
            return `<p class="text-red-500" role="alert">${escapeHtml(this.loadError)}</p>`;
        }

        if (this.products.length === 0) {
            return /*html*/ `
                <div class="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-black/10 p-6 dark:border-white/15">
                    <i class="ph ph-package text-3xl text-emerald-500" aria-hidden="true"></i>
                    <p class="max-w-2xl text-base text-gray-600 dark:text-white/70">
                        Nenhum produto cadastrado ainda. Cadastre um item para acompanhar a disponibilidade do estoque.
                    </p>
                    ${new LinkComponent({
                        href: '/app/products/new',
                        label: 'Cadastrar produto',
                        iconRight: 'ph ph-arrow-right',
                        data: { link: '' },
                        className: 'control-3d control-3d-hover font-ui gap-2',
                    }).render()}
                </div>
            `;
        }

        const critical = sortByAvailability(this.products).slice(0, 5);

        return /*html*/ `
            <p class="mb-3 text-sm text-gray-500 dark:text-white/60">
                Produtos mais críticos aparecem primeiro.
            </p>
            <ul class="flex flex-col gap-2">
                ${critical.map((product) => {
                    const status = stockStatus(product.quantity);

                    return /*html*/ `
                        <li class="card-3d-inset flex flex-wrap items-center justify-between gap-3">
                            <div class="min-w-0">
                                <p class="truncate font-display font-semibold text-gray-900 dark:text-white">
                                    ${escapeHtml(product.name)}
                                </p>
                                <p class="text-sm text-gray-500 dark:text-white/60">
                                    ${escapeHtml(product.category ?? 'Sem categoria')}
                                </p>
                            </div>

                            <div class="flex items-center gap-3">
                                <span class="font-display text-xl font-semibold text-gray-900 dark:text-white">
                                    ${Number(product.quantity) || 0}
                                </span>
                                <span
                                    class="rounded-full border px-2 py-1 font-ui text-xs"
                                    style="color: ${status.color}; border-color: ${status.color};"
                                >
                                    ${status.label}
                                </span>
                            </div>
                        </li>
                    `;
                }).join('')}
            </ul>
        `;
    }

    bindThemeUpdates() {
        this.themeController?.abort();
        this.themeController = new AbortController();

        window.addEventListener(
            'stockup:themechange',
            () => this.applyChartTheme(),
            { signal: this.themeController.signal },
        );
    }

    applyChartTheme() {
        const { mode, foreColor } = chartTheme();

        this.movementChart.update({
            options: {
                chart: { foreColor },
                theme: { mode },
                xaxis: { labels: { style: { colors: foreColor } } },
                yaxis: { labels: { style: { colors: foreColor } } },
            },
        });
    }

    destroy() {
        destroyCharts(this.charts);
        this.themeController?.abort();
        this.themeController = null;
        this.unsubscribeProducts?.();
        this.unsubscribeProducts = null;
        this.unsubscribeMovements?.();
        this.unsubscribeMovements = null;
    }
}
