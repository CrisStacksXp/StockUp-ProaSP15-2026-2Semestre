import {
    createCharts,
    mountCharts,
    destroyCharts,
} from '../../components/chart.component.js';

const DIAS_SEMANA = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export class DashboardPage {
    constructor() {
        this.charts = createCharts([
            {
                type: 'area',
                height: 260,
                categories: DIAS_SEMANA,
                series: [{
                    name: 'Vendas (R$)',
                    data: [320, 480, 410, 620, 590, 810, 740],
                }],
                options: {
                    chart: { toolbar: { show: false }, background: 'transparent' },
                    colors: ['#10b981'],
                    stroke: { curve: 'smooth', width: 2 },
                    dataLabels: { enabled: false },
                    grid: { borderColor: 'rgba(148, 163, 184, 0.5)' },
                },
            },
            {
                type: 'donut',
                height: 300,
                series: [44, 25, 19, 12],
                options: {
                    chart: { background: 'transparent' },
                    labels: ['Eletrônicos', 'Casa', 'Vestuário', 'Outros'],
                    colors: ['#10b981', '#38bdf8', '#a78bfa', '#fbbf24'],
                    legend: { position: 'bottom' },
                    dataLabels: { enabled: true },
                },
            },
        ]);

        this.estoqueChart = this.charts[1];
    }

    render() {
        const card = [
            {
                icon: 'ph ph-coins',
                title: 'Vendas de hoje',
                content: 'R$5.291,47',
                porcent: 7,
            },
            {
                icon: 'ph ph-shopping-cart',
                title: 'Total de produtos vendidos',
                content: '342',
                porcent: 15,
            },
        ].map(card => /*html*/`
            <section class="card-3d flex justify-center items-start flex-col gap-4 p-4">
                <h2 class="font-display flex justify-start items-center gap-4 w-fit text-3xl p-4 line-gradient-after ">
                    <i class="${card.icon}" aria-hidden="true"></i>
                    ${card.title}
                </h2>
                <p class="font-display text-5xl text-gray-500 text-center dark:text-white/75">${card.content}</p>
                <div class="p-4">
                    <span class="text-2xl text-emerald-500">
                        + %${card.porcent}
                    </span>
                </div>
            </section>
        `).join('');

        return /*html*/`
            <main class="space-y-4">
                <section class="card-3d p-4">
                    <h2 class="font-display flex justify-center items-center gap-4 w-fit text-2xl p-4 line-gradient-after">
                        <i class="ph ph-chart-line-up"></i>
                        Vendas dos últimos 7 dias
                    </h2>
                    ${this.charts[0].render()}
                </section>

                <section class="card-3d p-4">
                    <h2 class="font-display flex justify-center items-center gap-4 w-fit text-3xl p-4 line-gradient-after">
                        <i class="ph ph-package"></i>
                        Visão geral do estoque
                    </h2>
                </section>

                <div class="grid gap-4 md:grid-cols-2">${card}</div>

                <section class="card-3d p-4">
                    <h2 class="font-display line-gradient-after flex justify-center items-center gap-4 w-fit text-3xl p-4">
                        <i class="ph ph-chart-pie-slice"></i>
                        Categorias mais vendidas
                    </h2>
                    ${this.charts[1].render()}
                </section>
            </main>
        `;
    }

    mount(root = document) {
        mountCharts(this.charts, root);
    }

    destroy() {
        destroyCharts(this.charts);
    }

    updateStock(patch) {
        this.estoqueChart.update(patch);
    }
}
