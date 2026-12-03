import { ButtonComponent } from '../../components/button.component.js';
import { TextBoxComponent } from '../../components/text-box.component.js';
import { registerSale, subscribeProducts } from '../../services/stock.service.js';
import { escapeHtml, formatCurrency } from '../../util/format.util.js';

/**
 * Registro de vendas (AGENTS.MD — NewSalesPage).
 * O carrinho valida a disponibilidade localmente e o serviço confirma em transação.
 */
export class NewSalesPage {
  constructor() {
    this.products = [];
    this.loading = true;
    this.loadError = '';
    this.query = '';
    this.cart = {};
    this.feedback = '';
    this.saving = false;
    this.controller = null;
    this.unsubscribe = null;
  }

  render() {
    return /*html*/ `
      <main data-sales-root class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section class="card-3d flex flex-col gap-4">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Produtos cadastrados
          </h2>

          ${new TextBoxComponent({
            type: 'search',
            name: 'sale-search',
            id: 'sale-search',
            ariaLabel: 'Buscar produto para vender',
            placeholder: 'Digite o nome do produto',
            className: 'control-3d-inset px-4 py-3',
            iconRight: 'ph ph-magnifying-glass bg-obsidian-300 text-mist-100 rounded-full p-1.5',
            data: { saleSearch: '' },
          }).render()}

          <div data-sale-products aria-live="polite">${this.renderProducts()}</div>
        </section>

        <section class="card-3d flex flex-col gap-4">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            No carrinho
          </h2>

          <div data-sale-cart aria-live="polite">${this.renderCart()}</div>

          <div data-sale-total>${this.renderTotal()}</div>

          <p data-sale-feedback class="font-ui text-sm text-gray-600 dark:text-white/70" aria-live="polite">
            ${escapeHtml(this.feedback)}
          </p>

          ${new ButtonComponent({
            label: 'Confirmar venda',
            iconLeft: 'ph ph-check-circle',
            data: { confirmSale: '' },
            className: 'gap-2 font-ui',
          }).render()}
        </section>
      </main>
    `;
  }

  mount(root = document) {
    this.controller = new AbortController();
    const { signal } = this.controller;
    const scope = root.querySelector('[data-sales-root]');
    if (!scope) return;

    scope.addEventListener('input', (event) => {
      if (!event.target.matches('[data-sale-search]')) return;

      this.query = event.target.value;
      this.refreshProducts(scope);
    }, { signal });

    scope.addEventListener('click', (event) => this.handleClick(event, scope), { signal });

    this.unsubscribe = subscribeProducts((products, error) => {
      if (error) {
        this.loading = false;
        this.loadError = 'Não foi possível carregar os produtos.';
      } else {
        this.loading = false;
        this.loadError = '';
        this.products = products;
        // Remove itens que não existem mais ou que foram esgotados.
        Object.keys(this.cart).forEach((id) => {
          const product = products.find((item) => item.id === id);
          if (!product || Number(product.quantity) <= 0) delete this.cart[id];
        });
      }

      this.refreshAll(scope);
    });
  }

  findProduct(id) {
    return this.products.find((product) => product.id === id) ?? null;
  }

  filteredProducts() {
    const term = this.query.trim().toLocaleLowerCase('pt-BR');
    if (!term) return this.products;

    return this.products.filter((product) => [
      product.name,
      product.category,
    ].some((value) => String(value ?? '').toLocaleLowerCase('pt-BR').includes(term)));
  }

  cartItems() {
    return Object.entries(this.cart)
      .map(([id, quantity]) => ({ product: this.findProduct(id), quantity }))
      .filter((item) => item.product);
  }

  refreshAll(scope) {
    this.refreshProducts(scope);
    this.refreshCart(scope);
  }

  refreshProducts(scope) {
    const target = scope.querySelector('[data-sale-products]');
    if (target) target.innerHTML = this.renderProducts();
  }

  refreshCart(scope) {
    const cart = scope.querySelector('[data-sale-cart]');
    const total = scope.querySelector('[data-sale-total]');
    const feedback = scope.querySelector('[data-sale-feedback]');

    if (cart) cart.innerHTML = this.renderCart();
    if (total) total.innerHTML = this.renderTotal();
    if (feedback) feedback.textContent = this.feedback;
  }

  renderProducts() {
    if (this.loading) {
      return `<p class="py-6 text-center text-gray-500 dark:text-white/60">Carregando produtos...</p>`;
    }

    if (this.loadError) {
      return `<p class="py-6 text-center text-red-500" role="alert">${escapeHtml(this.loadError)}</p>`;
    }

    const products = this.filteredProducts();

    if (products.length === 0) {
      return `<p class="py-6 text-center text-gray-500 dark:text-white/60">Nenhum produto encontrado.</p>`;
    }

    return /*html*/ `
      <ul class="flex max-h-[26rem] flex-col gap-2 overflow-y-auto pr-1">
        ${products.map((product) => {
          const available = Number(product.quantity) || 0;
          const inCart = this.cart[product.id] ?? 0;
          const soldOut = available <= 0 || inCart >= available;

          return /*html*/ `
            <li class="card-3d-inset flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="font-display font-semibold text-gray-900 dark:text-white">${escapeHtml(product.name)}</p>
                <p class="text-sm text-gray-500 dark:text-white/60">
                  ${escapeHtml(product.category)} · ${available} disponível(is) · ${formatCurrency(product.price)}
                </p>
              </div>

              ${new ButtonComponent({
                label: soldOut ? 'Indisponível' : 'Adicionar',
                iconLeft: 'ph ph-plus',
                disabled: soldOut,
                data: { addProduct: product.id },
                className: 'gap-2 font-ui',
              }).render()}
            </li>
          `;
        }).join('')}
      </ul>
    `;
  }

  renderCart() {
    const items = this.cartItems();

    if (items.length === 0) {
      return /*html*/ `
        <div class="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-black/10 p-8 text-center dark:border-white/15">
          <i class="ph ph-shopping-cart-simple text-3xl text-emerald-500" aria-hidden="true"></i>
          <p class="text-gray-600 dark:text-white/70">Seu carrinho está vazio.</p>
        </div>
      `;
    }

    return /*html*/ `
      <ul class="flex max-h-[26rem] flex-col gap-2 overflow-y-auto pr-1">
        ${items.map(({ product, quantity }) => /*html*/ `
          <li class="card-3d-inset flex flex-wrap items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="font-display font-semibold text-gray-900 dark:text-white">${escapeHtml(product.name)}</p>
              <p class="text-sm text-gray-500 dark:text-white/60">
                ${formatCurrency(product.price)} cada · ${formatCurrency(Number(product.price) * quantity)}
              </p>
            </div>

            <div class="flex items-center gap-2">
              <button
                type="button"
                aria-label="Diminuir quantidade de ${escapeHtml(product.name)}"
                data-cart-decrease="${escapeHtml(product.id)}"
                class="control-3d control-3d-hover grid h-9 w-9 place-items-center"
              >
                <i class="ph ph-minus" aria-hidden="true"></i>
              </button>

              <span class="min-w-6 text-center font-display text-lg text-gray-900 dark:text-white">${quantity}</span>

              <button
                type="button"
                aria-label="Aumentar quantidade de ${escapeHtml(product.name)}"
                data-cart-increase="${escapeHtml(product.id)}"
                class="control-3d control-3d-hover grid h-9 w-9 place-items-center"
                ${quantity >= (Number(product.quantity) || 0) ? 'disabled' : ''}
              >
                <i class="ph ph-plus" aria-hidden="true"></i>
              </button>

              <button
                type="button"
                aria-label="Remover ${escapeHtml(product.name)} do carrinho"
                data-cart-remove="${escapeHtml(product.id)}"
                class="control-3d control-3d-hover grid h-9 w-9 place-items-center"
              >
                <i class="ph ph-trash" aria-hidden="true"></i>
              </button>
            </div>
          </li>
        `).join('')}
      </ul>
    `;
  }

  renderTotal() {
    const items = this.cartItems();
    const total = items.reduce(
      (sum, item) => sum + Number(item.product.price || 0) * item.quantity,
      0,
    );
    const quantity = items.reduce((sum, item) => sum + item.quantity, 0);

    return /*html*/ `
      <div class="card-3d-inset flex items-center justify-between gap-3">
        <div>
          <p class="text-sm text-gray-500 dark:text-white/60">Subtotal (${quantity} item(ns))</p>
          <p class="font-display text-2xl font-semibold text-gray-900 dark:text-white">${formatCurrency(total)}</p>
        </div>
        <span class="text-emerald-600 dark:text-emerald-400">
          <i class="ph ph-coins text-2xl" aria-hidden="true"></i>
        </span>
      </div>
    `;
  }

  handleClick(event, scope) {
    const add = event.target.closest('[data-add-product]');
    if (add) {
      this.changeQuantity(add.dataset.addProduct, 1, scope);
      return;
    }

    const increase = event.target.closest('[data-cart-increase]');
    if (increase && !increase.disabled) {
      this.changeQuantity(increase.dataset.cartIncrease, 1, scope);
      return;
    }

    const decrease = event.target.closest('[data-cart-decrease]');
    if (decrease) {
      this.changeQuantity(decrease.dataset.cartDecrease, -1, scope);
      return;
    }

    const remove = event.target.closest('[data-cart-remove]');
    if (remove) {
      delete this.cart[remove.dataset.cartRemove];
      this.feedback = '';
      this.refreshAll(scope);
      return;
    }

    if (event.target.closest('[data-confirm-sale]')) {
      this.confirmSale(scope);
    }
  }

  changeQuantity(id, delta, scope) {
    const product = this.findProduct(id);
    if (!product) return;

    const current = this.cart[id] ?? 0;
    const next = current + delta;
    const available = Number(product.quantity) || 0;

    if (next > available) {
      this.feedback = `Estoque insuficiente para ${product.name}.`;
      this.refreshCart(scope);
      return;
    }

    if (next <= 0) {
      delete this.cart[id];
    } else {
      this.cart[id] = next;
    }

    this.feedback = '';
    this.refreshAll(scope);
  }

  async confirmSale(scope) {
    if (this.saving) return;

    const items = this.cartItems();
    if (items.length === 0) {
      this.feedback = 'Adicione produtos ao carrinho antes de confirmar.';
      this.refreshCart(scope);
      return;
    }

    this.saving = true;
    this.feedback = '';

    const button = scope.querySelector('[data-confirm-sale]');
    if (button) {
      button.disabled = true;
      const label = button.querySelector('span');
      if (label) label.textContent = 'Registrando...';
    }

    try {
      await registerSale({
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
      });

      this.cart = {};
      this.feedback = 'Venda registrada e estoque atualizado.';
    } catch (error) {
      this.feedback = error.message ?? 'Não foi possível registrar a venda.';
    } finally {
      this.saving = false;
      if (button) {
        button.disabled = false;
        const label = button.querySelector('span');
        if (label) label.textContent = 'Confirmar venda';
      }
      this.refreshAll(scope);
    }
  }

  destroy() {
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.controller?.abort();
    this.controller = null;
  }
}
