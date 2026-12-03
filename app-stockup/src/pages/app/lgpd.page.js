/**
 * LGPD e privacidade (AGENTS.MD — MenuComponent).
 * Conteúdo informativo fictício/demonstrativo, claramente identificado.
 */
export class LgpdPage {
  render() {
    const sections = [
      {
        title: 'Dados coletados',
        text: 'Em uma operação real, seriam coletados apenas dados necessários para autenticação, cadastro de produtos e movimentações. Nesta demonstração, os dados são usados para fins educacionais.',
      },
      {
        title: 'Finalidade do tratamento',
        text: 'Os dados servem para permitir o controle de estoque, registro de vendas e visualização de indicadores. Não há comercialização de dados nesta demonstração.',
      },
      {
        title: 'Direitos do titular',
        text: 'Você pode solicitar acesso, correção, exclusão ou informações sobre o tratamento de dados. Como este é um projeto educacional, o canal abaixo é fictício.',
      },
      {
        title: 'Segurança',
        text: 'A aplicação usa Firebase Authentication e Cloud Firestore. Em produção, regras de segurança e validações no backend devem complementar as validações da interface.',
      },
    ];

    return /*html*/ `
      <main class="flex flex-col gap-4">
        <section class="card-3d flex flex-col gap-3">
          <p class="font-ui text-sm text-amber-600 dark:text-amber-400">
            <i class="ph ph-info" aria-hidden="true"></i>
            Conteúdo informativo demonstrativo para o projeto educacional.
          </p>

          <h2 class="font-display text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Privacidade e LGPD
          </h2>
          <p class="text-gray-600 dark:text-white/70">
            O StockUp trata dados com responsabilidade. Esta página descreve, de forma simplificada, como o tema seria aplicado no contexto do projeto.
          </p>
        </section>

        <section class="grid gap-4 md:grid-cols-2">
          ${sections.map((section) => /*html*/ `
            <article class="card-3d-inset flex flex-col gap-2">
              <h3 class="font-display text-lg font-semibold text-gray-900 dark:text-white">
                ${section.title}
              </h3>
              <p class="text-sm text-gray-600 dark:text-white/70">${section.text}</p>
            </article>
          `).join('')}
        </section>

        <section class="card-3d-inset">
          <p class="font-display font-semibold text-gray-900 dark:text-white">Canal do titular (fictício)</p>
          <p class="text-sm text-gray-500 dark:text-white/60">privacidade@stockup.demo</p>
        </section>
      </main>
    `;
  }
}
