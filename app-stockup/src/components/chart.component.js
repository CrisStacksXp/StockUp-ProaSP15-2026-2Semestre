/**
 * ChartComponent — wrapper reutilizável para ApexCharts.
 *
 * Responsabilidades:
 *  - gerar o próprio container (id único), evitando collids entre gráficos;
 *  - carregar o ApexCharts sob demanda (code splitting) e uma única vez;
 *  - separar render() / mount() / update() / destroy(), seguindo o ciclo de vida
 *    do roteador SPA (que troca o DOM via innerHTML);
 *  - atualizar dados com updateSeries/updateOptions em vez de recriar o gráfico;
 *  - ser idempotente e seguro mesmo se a rota mudar durante o carregamento.
 *
 * Uso:
 *   const chart = createChart({ type: 'bar', height: 350, categories, series });
 *   html  += chart.render();          // dentro do template da página
 *   chart.mount(root);                // no mount() da página (root = #content)
 *   chart.update({ series, categories }); // em atualizações de dados
 *   chart.destroy();                  // no destroy() da página
 */

let instanceCount = 0;
let apexChartsLoader = null;

function loadApexCharts() {
    apexChartsLoader ??= import('apexcharts').then(
        ({ default: ApexCharts }) => ApexCharts
    );

    return apexChartsLoader;
}

function safeDestroy(instance) {
    try {
        instance.destroy();
    } catch (error) {
        console.warn('[ChartComponent] Falha ao destruir instância do gráfico:', error);
    }
}

function mergeOptions(current, patch) {
    return {
        ...current,
        ...patch,
        chart: { ...current.chart, ...patch.chart },
        xaxis: { ...current.xaxis, ...patch.xaxis },
    };
}

export class ChartComponent {
    constructor(config = {}) {
        const {
            id,
            className = '',
            ariaLabel = '',
            type = 'bar',
            height = 300,
            series = [],
            categories,
            options = {},
            ...rest
        } = config;

        this.id = id ?? `stockup-chart-${++instanceCount}`;
        this.className = className;
        this.ariaLabel = ariaLabel || `Gráfico de ${type}`;

        this.options = {
            ...rest,
            ...options,
            chart: { type, height, ...options.chart },
            series,
            xaxis: { ...options.xaxis, ...(categories ? { categories } : {}) },
        };

        this.chartInstance = null;
        this.element = null;
        this.pendingRender = false;
        this.disposed = false;
        this.token = 0;
        this.onRenderSettled = null;
        this.queuedUpdate = null;
    }

    /** Retorna o HTML do container. Deve ser chamado no render() da página. */
    render() {
        if (this.disposed) return '';

        const height = Number(this.options.chart.height) || 300;
        const classes = ['w-full', this.className].filter(Boolean).join(' ');

        return /*html*/ `
            <div
                id="${this.id}"
                data-chart-id="${this.id}"
                class="${classes}"
                style="min-height: ${height}px;"
                role="img"
                aria-label="${this.ariaLabel}"
            ></div>
        `;
    }

    /**
     * Monta o gráfico no container já inserido no DOM.
     * @param {ParentNode} root Escopo da busca (de preferência o #content do roteador).
     */
    async mount(root = document) {
        const element = root.querySelector(`[data-chart-id="${this.id}"]`);

        if (!element || this.disposed || this.chartInstance || this.pendingRender) {
            return this;
        }

        this.element = element;
        this.pendingRender = true;
        const token = ++this.token;

        try {
            const ApexCharts = await loadApexCharts();

            // A rota pode ter mudado enquanto o chunk do ApexCharts era baixado.
            if (this.disposed || token !== this.token || !element.isConnected) {
                return this;
            }

            const instance = new ApexCharts(element, this.options);
            this.chartInstance = instance;

            await instance.render();
        } catch (error) {
            console.error(`[ChartComponent] Falha ao renderizar "${this.id}":`, error);
        } finally {
            this.pendingRender = false;

            // Se destroy() foi chamado durante o render, destrói apenas agora.
            const afterRender = this.onRenderSettled;
            this.onRenderSettled = null;
            afterRender?.();

            // Se update() foi chamado durante o carregamento, aplica ao final.
            const queued = this.queuedUpdate;
            this.queuedUpdate = null;
            if (queued && !this.disposed && this.chartInstance) {
                this.update(queued);
            }
        }

        return this;
    }

    /**
     * Atualiza dados sem recriar o gráfico.
     * @param {{series?: Array, categories?: Array, options?: object}} patch
     */
    update({ series, categories, options } = {}) {
        if (series) this.options.series = series;

        if (categories || options) {
            this.options = mergeOptions(this.options, {
                ...options,
                ...(categories ? { xaxis: { ...this.options.xaxis, categories } } : {}),
            });
        }

        if (this.pendingRender) {
            this.queuedUpdate = { series, categories, options };
            return this;
        }

        const instance = this.chartInstance;
        if (!instance || this.disposed) return this;

        if (categories || options) {
            const { series: _seriesIgnored, ...patch } = {
                ...options,
                xaxis: this.options.xaxis,
            };
            instance.updateOptions(patch, false, false);
        }

        if (series) instance.updateSeries(series, false);

        return this;
    }

    /** Libera SVG, listeners de resize e referências do ApexCharts. */
    destroy() {
        if (this.disposed) return;

        this.disposed = true;
        this.token += 1;

        const instance = this.chartInstance;
        this.chartInstance = null;
        this.element = null;
        this.queuedUpdate = null;

        if (!instance) return;

        if (this.pendingRender) {
            this.onRenderSettled = () => safeDestroy(instance);
            return;
        }

        safeDestroy(instance);
    }
}

/* ---------- Helpers para uso em páginas com vários gráficos ---------- */

export function createChart(config) {
    return new ChartComponent(config);
}

export function createCharts(configs) {
    return configs.map(createChart);
}

export function mountCharts(charts, root = document) {
    charts.forEach((chart) => chart.mount(root));
    return charts;
}

export function destroyCharts(charts) {
    charts.forEach((chart) => chart.destroy());
}
