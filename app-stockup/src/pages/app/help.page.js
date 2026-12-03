/**
 * Central de dúvidas (AGENTS.MD — MenuComponent).
 * Conteúdo fictício, identificado claramente como demonstração.
 */
export class HelpPage {
  render() {
    const faqs = [
      {
        question: 'Como cadastrar um produto?',
        answer: 'Acesse "Cadastrar" no menu inferior, preencha nome, categoria, quantidade inicial e valor unitário, depois clique em "Cadastrar produto".',
      },
      {
        question: 'Como registrar uma venda?',
        answer: 'Em "Nova venda", busque o produto, adicione ao carrinho, ajuste a quantidade e confirme. O estoque é atualizado automaticamente.',
      },
      {
        question: 'Como dar entrada em mercadorias?',
        answer: 'Em "Entrada", selecione o produto, informe data e quantidade recebida e confirme. A quantidade é somada ao estoque atual.',
      },
      {
        question: 'O que significam as cores do estoque?',
        answer: 'Vermelho indica estoque muito baixo, laranja baixo, amarelo atenção e verde zona segura. A classificação ajuda a priorizar reposições.',
      },
    ];

    return /*html*/ `
      <main class="flex flex-col gap-4">
        <section class="card-3d flex flex-col gap-3">
          <p class="font-ui text-sm text-amber-600 dark:text-amber-400">
            <i class="ph ph-info" aria-hidden="true"></i>
            Central de ajuda demonstrativa do projeto.
          </p>

          <h2 class="font-display text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Perguntas frequentes
          </h2>
        </section>

        <section class="flex flex-col gap-3">
          ${faqs.map((faq) => /*html*/ `
            <details class="card-3d group">
              <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-gray-900 dark:text-white">
                <span>${faq.question}</span>
                <i class="ph ph-caret-down shrink-0 transition-transform group-open:rotate-180" aria-hidden="true"></i>
              </summary>
              <p class="mt-3 text-gray-600 dark:text-white/70">${faq.answer}</p>
            </details>
          `).join('')}
        </section>

        <section class="card-3d-inset flex flex-wrap items-center justify-between gap-3">
          <div>
            <p class="font-display font-semibold text-gray-900 dark:text-white">Ainda precisa de ajuda?</p>
            <p class="text-sm text-gray-500 dark:text-white/60">Contato fictício: suporte@stockup.demo</p>
          </div>
          <span class="control-3d font-ui text-sm">Canal demonstrativo</span>
        </section>
      </main>
    `;
  }
}
