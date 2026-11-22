import { ButtonComponent } from '../components/button.js';
import { TextBoxComponent } from '../components/text-box.js';

export class DashboardPage {
    constructor() {

    }

    render() {


    const card = [
        {
            icon: 'ph ph-coins',
            title: 'Vendas de hoje',
            content: '5.291,47',
            porcent: 0,
        },
        {
            icon: 'ph ph-shopping-cart',
            title: 'Total de produtos vendidos',
            content: '',
            porcent: 0,
        },
    ].map(card => /*html*/`
        <section class="card-3d p-4">
            <h2 class="flex justify-center items-center w-fit text-2xl p-4 line-gradient-after ">
                <i class="${card.icon}"></i>
                ${card.title}
            </h2>

            <div class="p-4">

            </div>
        </section>
    `).join('');
    
    return /*html*/`
        <main class="bg-mist-100">
            <section class="card-3d p-4">
                <h2 class="flex justify-center items-center w-fit text-2xl p-4 line-gradient-after">
                    <i class="ph ph-chart-pie-slice"></i>
                    Vendas dos ultimos 7 dias
                </h2>

                <div class="p-4">

                </div>
            </section>

            <section class="card-3d p-4">
                <h2 class="flex justify-center items-center w-fit text-2xl p-4 line-gradient-after">
                    <i class="ph ph-package"></i>

                    Visão geral do estoque
                </h2>
            </section>
            ${card}

            <section class="card-3d p-4">
                <h2 class="line-gradient-after flex justify-center items-center w-fit text-2xl p-4">
                    <i class="ph ph-chart-line-up"></i>
                    Categorias mais vendidas
                </h2>

                <div class="p-4">
                </div>
            </section>

        </main>
    `;
    }
}