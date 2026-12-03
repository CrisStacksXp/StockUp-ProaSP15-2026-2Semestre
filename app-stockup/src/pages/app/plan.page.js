/**
 * Plano atual do usuário (AGENTS.MD — MenuComponent).
 * Conteúdo fictício, identificado claramente como demonstração.
 */
export class PlanPage {
  render() {
    const features = [
      { label: 'Produtos cadastrados', value: 'Até 500 (demo)', ok: true },
      { label: 'Vendas e entradas', value: 'Ilimitadas (demo)', ok: true },
      { label: 'Dashboard e indicadores', value: 'Incluso', ok: true },
      { label: 'Exportação de relatórios', value: 'Não incluso neste plano demo', ok: false },
    ];

    return /*html*/ `
      <main class="flex flex-col gap-4">
        <section class="card-3d flex flex-col gap-4">
          <p class="font-ui text-sm text-amber-600 dark:text-amber-400">
            <i class="ph ph-info" aria-hidden="true"></i>
            Informações fictícias para demonstração do projeto.
          </p>

          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 class="font-display text-2xl font-semibold text-gray-900 dark:text-white md:text-3xl">
                Plano Start
              </h2>
              <p class="text-gray-500 dark:text-white/60">Ideal para pequenos negócios em fase inicial.</p>
            </div>

            <div class="card-3d-inset text-center">
              <p class="font-display text-3xl font-semibold text-gray-900 dark:text-white">R$ 0</p>
              <p class="text-sm text-gray-500 dark:text-white/60">/mês (demo)</p>
            </div>
          </div>
        </section>

        <section class="card-3d">
          <h3 class="font-display mb-4 text-xl font-semibold text-gray-900 dark:text-white">
            Recursos incluídos
          </h3>

          <ul class="flex flex-col gap-2">
            ${features.map((feature) => /*html*/ `
              <li class="card-3d-inset flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <i
                    class="ph ${feature.ok ? 'ph-check-circle' : 'ph-minus-circle'} text-lg"
                    style="color: ${feature.ok ? 'var(--color-stock-safe)' : 'var(--color-stock-attention)'};"
                    aria-hidden="true"
                  ></i>
                  <span class="font-display text-gray-900 dark:text-white">${feature.label}</span>
                </div>
                <span class="text-sm text-gray-500 dark:text-white/60">${feature.value}</span>
              </li>
            `).join('')}
          </ul>
        </section>
      </main>
    `;
  }
}
