import { ButtonComponent } from '../../components/button.component.js';
import { TextBoxComponent } from '../../components/text-box.component.js';
import { registerEntry, subscribeMovements, subscribeProducts } from '../../services/stock.service.js';
import {
  escapeHtml,
  formatCurrency,
  formatDate,
  stockStatus,
  todayInputValue,
} from '../../util/format.util.js';

/**
 * Entrada de mercadorias (AGENTS.MD — GoodsReceiptPage).
 * A confirmação incrementa o estoque em transação e registra a movimentação.
 */
export class GoodsReceiptPage {
  constructor() {
    this.products = [];
    this.movements = [];
    this.loading = true;
    this.loadError = '';
    this.feedback = '';
    this.saving = false;
    this.controller = null;
    this.unsubscribeProducts = null;
    this.unsubscribeMovements = null;
  }

  render() {
    return /*html*/ `
      <main data-entry-root class="grid gap-4 xl:grid-cols-2">
        <section class="card-3d flex flex-col gap-5">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Registrar entrada
          </h2>

          <form data-entry-form novalidate class="flex flex-col gap-5">
            <div class="flex flex-col gap-1.5">
              <label for="entry-product" class="font-ui text-sm font-medium text-gray-700 dark:text-gray-300">
                Produto <span class="text-red-500">*</span>
              </label>
              <select
                id="entry-product"
                name="productId"
                data-entry-product
                class="control-3d-inset w-full px-4 py-3"
                aria-label="Produto que recebeu a entrada"
              >
                <option value="">Selecione um produto</option>
              </select>
            </div>

            ${new TextBoxComponent({
              label: 'Data',
              name: 'date',
              id: 'entry-date',
              type: 'date',
              value: todayInputValue(),
              className: 'control-3d-inset px-4 py-3',
            }).render()}

            ${new TextBoxComponent({
              label: 'Quantidade recebida',
              name: 'quantity',
              id: 'entry-quantity',
              type: 'number',
              placeholder: 'Ex.: 10',
              className: 'control-3d-inset px-4 py-3',
            }).render()}

            ${new TextBoxComponent({
              label: 'Observação (opcional)',
              name: 'note',
              id: 'entry-note',
              placeholder: 'Ex.: Nota fiscal 12345',
              className: 'control-3d-inset px-4 py-3',
            }).render()}

            <p data-entry-feedback class="font-ui text-sm text-gray-600 dark:text-white/70" aria-live="polite">
              ${escapeHtml(this.feedback)}
            </p>

            ${new ButtonComponent({
              label: 'Confirmar entrada',
              type: 'submit',
              iconLeft: 'ph ph-arrow-square-in',
              data: { entrySubmit: '' },
              className: 'gap-2 font-ui',
            }).render()}
          </form>
        </section>

        <section class="card-3d flex flex-col gap-5">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Produtos e movimentações
          </h2>

          <div data-entry-products aria-live="polite">${this.renderProducts()}</div>

          <h3 class="font-display text-lg font-semibold text-gray-900 dark:text-white">
            Últimas movimentações
          </h3>

          <div data-entry-movements aria-live="polite">${this.renderMovements()}</div>
        </section>
      </main>
    `;
  }

  mount(root = document) {
    this.controller = new AbortController();
    const { signal } = this.controller;
    const scope = root.querySelector('[data-entry-root]');
    if (!scope) return;

    scope.addEventListener('submit', (event) => this.handleSubmit(event, scope), { signal });

    this.unsubscribeProducts = subscribeProducts((products, error) => {
      this.loading = false;

      if (error) {
        this.loadError = 'Não foi possível carregar os produtos.';
        this.products = [];
      } else {
        this.loadError = '';
        this.products = products;
      }

      this.renderProductOptions(scope);
      this.renderProductList(scope);
    });

    this.unsubscribeMovements = subscribeMovements((movements, error) => {
      this.movements = error ? [] : movements;
      this.renderMovementList(scope);
    });
  }

  renderProductOptions(scope) {
    const select = scope.querySelector('[data-entry-product]');
    if (!select) return;

    const selected = select.value;
    select.innerHTML = [
      '<option value="">Selecione um produto</option>',
      ...this.products.map((product) => /*html*/ `
        <option value="${escapeHtml(product.id)}">
          ${escapeHtml(product.name)} — ${Number(product.quantity) || 0} em estoque
        </option>
      `),
    ].join('');

    if (this.products.some((product) => product.id === selected)) {
      select.value = selected;
    }
  }

  renderProductList(scope) {
    const target = scope.querySelector('[data-entry-products]');
    if (!target) return;

    if (this.loadError) {
      target.innerHTML = `<p class="text-sm text-red-500" role="alert">${escapeHtml(this.loadError)}</p>`;
      return;
    }

    if (this.loading && this.products.length === 0) {
      target.innerHTML = `<p class="text-sm text-gray-500 dark:text-white/60">Carregando produtos...</p>`;
      return;
    }

    if (this.products.length === 0) {
      target.innerHTML = `<p class="text-sm text-gray-500 dark:text-white/60">Nenhum produto cadastrado.</p>`;
      return;
    }

    this.loading = false;

    target.innerHTML = /*html*/ `
      <ul class="flex max-h-60 flex-col gap-2 overflow-y-auto pr-1">
        ${this.products.slice(0, 6).map((product) => {
          const status = stockStatus(product.quantity);

          return /*html*/ `
            <li class="card-3d-inset flex items-center justify-between gap-3">
              <span class="min-w-0 truncate font-display text-gray-900 dark:text-white">${escapeHtml(product.name)}</span>
              <span class="shrink-0 font-ui text-sm" style="color: ${status.color};">
                ${Number(product.quantity) || 0} · ${status.label}
              </span>
            </li>
          `;
        }).join('')}
      </ul>
    `;
  }

  renderMovementList(scope) {
    const target = scope.querySelector('[data-entry-movements]');
    if (!target) return;

    if (this.movements.length === 0) {
      target.innerHTML = `<p class="text-sm text-gray-500 dark:text-white/60">Nenhuma movimentação registrada.</p>`;
      return;
    }

    target.innerHTML = /*html*/ `
      <ul class="flex max-h-72 flex-col gap-2 overflow-y-auto pr-1">
        ${this.movements.slice(0, 10).map((movement) => {
          const isEntry = movement.type === 'entry';
          const description = isEntry
            ? (movement.productName ?? 'Produto')
            : String(movement.items?.map((item) => item.productName).join(', ') ?? 'Venda');

          return /*html*/ `
            <li class="card-3d-inset flex flex-wrap items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="truncate font-display text-gray-900 dark:text-white">${escapeHtml(description)}</p>
                <p class="text-xs text-gray-500 dark:text-white/60">
                  ${formatDate(movement.date)} · ${isEntry ? 'Entrada' : 'Venda'}
                  ${movement.note ? `· ${escapeHtml(movement.note)}` : ''}
                </p>
              </div>
              <p class="font-ui text-sm" style="color: ${isEntry ? 'var(--color-stock-safe)' : 'inherit'};">
                ${isEntry ? `+${Number(movement.quantity) || 0}` : formatCurrency(movement.total)}
              </p>
            </li>
          `;
        }).join('')}
      </ul>
    `;
  }

  async handleSubmit(event, scope) {
    event.preventDefault();

    const form = event.target;
    const data = new FormData(form);
    const productId = String(data.get('productId') ?? '');
    const quantity = Number(data.get('quantity'));

    if (!productId) {
      this.feedback = 'Selecione um produto.';
      this.refreshFeedback(scope);
      scope.querySelector('[data-entry-product]')?.focus();
      return;
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      this.feedback = 'Informe uma quantidade inteira maior que zero.';
      this.refreshFeedback(scope);
      scope.querySelector('#entry-quantity')?.focus();
      return;
    }

    this.saving = true;
    this.feedback = '';

    const button = scope.querySelector('[data-entry-submit]');
    if (button) {
      button.disabled = true;
      const label = button.querySelector('span');
      if (label) label.textContent = 'Registrando...';
    }

    try {
      await registerEntry({
        productId,
        quantity,
        date: String(data.get('date') ?? '') || todayInputValue(),
        note: String(data.get('note') ?? ''),
      });

      form.reset();
      const dateInput = scope.querySelector('#entry-date');
      if (dateInput) dateInput.value = todayInputValue();
      this.feedback = 'Entrada registrada e estoque atualizado.';
    } catch (error) {
      this.feedback = error.message ?? 'Não foi possível registrar a entrada.';
    } finally {
      this.saving = false;
      if (button) {
        button.disabled = false;
        const label = button.querySelector('span');
        if (label) label.textContent = 'Confirmar entrada';
      }
      this.refreshFeedback(scope);
    }
  }

  refreshFeedback(scope) {
    const target = scope.querySelector('[data-entry-feedback]');
    if (target) target.textContent = this.feedback;
  }

  destroy() {
    this.unsubscribeProducts?.();
    this.unsubscribeProducts = null;
    this.unsubscribeMovements?.();
    this.unsubscribeMovements = null;
    this.controller?.abort();
    this.controller = null;
  }
}
