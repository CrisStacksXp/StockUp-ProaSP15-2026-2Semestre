import { ButtonComponent } from '../../components/button.component.js';
import { LinkComponent } from '../../components/link.component.js';
import { TextBoxComponent } from '../../components/text-box.component.js';
import { updateProduct, subscribeProducts } from '../../services/stock.service.js';
import {
  escapeHtml,
  formatCurrency,
  sortByAvailability,
  stockStatus,
  validateProductValues,
} from '../../util/format.util.js';

const PAGE_SIZE = 6;

/**
 * Consulta e administração de produtos (AGENTS.MD — ListProductsPage).
 * A inscrição no Firestore mantém a listagem atualizada após vendas e entradas.
 */
export class ListProductsPage {
  constructor() {
    this.products = [];
    this.loading = true;
    this.loadError = '';
    this.query = '';
    this.page = 1;
    this.editingId = null;
    this.editValues = {};
    this.editErrors = {};
    this.feedback = '';
    this.controller = null;
    this.unsubscribe = null;
  }

  render() {
    return /*html*/ `
      <main data-products-root class="flex flex-col gap-4">
        <section class="card-3d flex flex-col gap-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="font-display flex items-center gap-3 text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
              <i class="ph ph-package text-emerald-500" aria-hidden="true"></i>
              Catálogo
            </h2>

            ${new LinkComponent({
              href: '/app/products/new',
              label: 'Cadastrar produto',
              iconLeft: 'ph ph-plus-circle',
              data: { link: '' },
              className: 'control-3d control-3d-hover gap-2 font-ui',
            }).render()}
          </div>

          ${new TextBoxComponent({
            type: 'search',
            name: 'product-search',
            id: 'product-search',
            ariaLabel: 'Buscar produto por nome ou categoria',
            placeholder: 'Buscar por nome ou categoria...',
            className: 'control-3d-inset px-4 py-3',
            iconRight: 'ph ph-magnifying-glass bg-obsidian-300 text-mist-100 rounded-full p-1.5',
            data: { productSearch: '' },
          }).render()}

          <p data-products-feedback class="font-ui text-sm text-gray-600 dark:text-white/70" aria-live="polite">
            ${escapeHtml(this.feedback)}
          </p>

          <div data-products-body aria-live="polite">
            ${this.renderBody()}
          </div>

          <div data-products-pagination></div>
        </section>
      </main>
    `;
  }

  mount(root = document) {
    this.controller = new AbortController();
    const { signal } = this.controller;

    const scope = root.querySelector('[data-products-root]');
    if (!scope) return;

    scope.addEventListener('input', (event) => {
      if (!event.target.matches('[data-product-search]')) return;

      this.query = event.target.value;
      this.page = 1;
      this.refresh(scope);
    }, { signal });

    scope.addEventListener('click', (event) => this.handleClick(event, scope), { signal });
    scope.addEventListener('submit', (event) => this.handleSubmit(event, scope), { signal });

    this.unsubscribe = subscribeProducts((products, error) => {
      if (error) {
        this.loading = false;
        this.loadError = 'Não foi possível carregar os produtos. Verifique sua conexão.';
      } else {
        this.loading = false;
        this.loadError = '';
        this.products = sortByAvailability(products);
      }

      this.refresh(scope);
    });
  }

  filteredProducts() {
    const term = this.query.trim().toLocaleLowerCase('pt-BR');

    if (!term) return this.products;

    return this.products.filter((product) => [
      product.name,
      product.category,
    ].some((value) => String(value ?? '').toLocaleLowerCase('pt-BR').includes(term)));
  }

  refresh(scope) {
    const body = scope.querySelector('[data-products-body]');
    const pagination = scope.querySelector('[data-products-pagination]');
    const feedback = scope.querySelector('[data-products-feedback]');

    if (body) body.innerHTML = this.renderBody();
    if (pagination) pagination.innerHTML = this.renderPagination();
    if (feedback) feedback.textContent = this.feedback;
  }

  renderBody() {
    if (this.loading) {
      return `<p class="py-8 text-center text-gray-500 dark:text-white/60">Carregando produtos...</p>`;
    }

    if (this.loadError) {
      return `<p class="py-8 text-center text-red-500" role="alert">${escapeHtml(this.loadError)}</p>`;
    }

    const filtered = this.filteredProducts();

    if (filtered.length === 0) {
      return /*html*/ `
        <div class="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-black/10 p-8 text-center dark:border-white/15">
          <i class="ph ph-package text-3xl text-emerald-500" aria-hidden="true"></i>
          <p class="text-gray-600 dark:text-white/70">
            ${this.products.length === 0
              ? 'Nenhum produto cadastrado ainda.'
              : 'Nenhum produto encontrado para essa busca.'}
          </p>
          ${this.products.length === 0
            ? new LinkComponent({
              href: '/app/products/new',
              label: 'Cadastrar primeiro produto',
              data: { link: '' },
              className: 'control-3d control-3d-hover font-ui',
            }).render()
            : ''}
        </div>
      `;
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    this.page = Math.min(Math.max(this.page, 1), totalPages);
    const start = (this.page - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(start, start + PAGE_SIZE);

    return /*html*/ `
      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        ${pageItems.map((product) => this.renderProduct(product)).join('')}
      </div>
    `;
  }

  renderProduct(product) {
    if (this.editingId === product.id) {
      return this.renderEditForm(product);
    }

    const status = stockStatus(product.quantity);

    return /*html*/ `
      <article class="card-3d-inset flex flex-col gap-2">
        <div class="flex items-start justify-between gap-3">
          <h3 class="font-display text-lg font-semibold text-gray-900 dark:text-white">
            ${escapeHtml(product.name)}
          </h3>
          <span
            class="shrink-0 rounded-full border px-2 py-1 font-ui text-xs"
            style="color: ${status.color}; border-color: ${status.color};"
          >
            ${status.label}
          </span>
        </div>

        <p class="text-sm text-gray-500 dark:text-white/60">${escapeHtml(product.category)}</p>

        <dl class="mt-2 grid grid-cols-2 gap-2 text-sm">
          <div>
            <dt class="text-gray-500 dark:text-white/60">Quantidade</dt>
            <dd class="font-display text-xl font-semibold text-gray-900 dark:text-white">${Number(product.quantity) || 0}</dd>
          </div>
          <div>
            <dt class="text-gray-500 dark:text-white/60">Valor unitário</dt>
            <dd class="font-display text-xl font-semibold text-gray-900 dark:text-white">${formatCurrency(product.price)}</dd>
          </div>
        </dl>

        <div class="mt-2">
          ${new ButtonComponent({
            label: 'Editar',
            iconLeft: 'ph ph-pencil-simple',
            data: { editProduct: product.id },
            className: 'gap-2 font-ui',
          }).render()}
        </div>
      </article>
    `;
  }

  renderEditForm(product) {
    const values = this.editValues;
    const errors = this.editErrors;
    const field = (config) => new TextBoxComponent({
      className: 'control-3d px-3 py-2 text-base',
      ...config,
    }).render();

    return /*html*/ `
      <form data-edit-form data-id="${escapeHtml(product.id)}" class="card-3d-inset flex flex-col gap-3" novalidate>
        <h3 class="font-display text-lg font-semibold text-gray-900 dark:text-white">Editar produto</h3>

        ${field({
          label: 'Nome',
          name: 'name',
          id: `edit-name-${product.id}`,
          value: values.name,
          required: true,
          error: errors.name,
        })}

        ${field({
          label: 'Categoria',
          name: 'category',
          id: `edit-category-${product.id}`,
          value: values.category,
          required: true,
          error: errors.category,
        })}

        <div class="grid grid-cols-2 gap-3">
          ${field({
            label: 'Quantidade',
            name: 'quantity',
            id: `edit-quantity-${product.id}`,
            type: 'number',
            value: values.quantity,
            required: true,
            error: errors.quantity,
          })}

          ${field({
            label: 'Valor (R$)',
            name: 'price',
            id: `edit-price-${product.id}`,
            type: 'number',
            value: values.price,
            required: true,
            error: errors.price,
          })}
        </div>

        <div class="flex flex-wrap gap-2">
          ${new ButtonComponent({
            label: 'Salvar',
            type: 'submit',
            iconLeft: 'ph ph-check',
            data: { saveEdit: '' },
            className: 'gap-2 font-ui',
          }).render()}

          ${new ButtonComponent({
            label: 'Cancelar',
            data: { cancelEdit: '' },
            className: 'font-ui',
          }).render()}
        </div>
      </form>
    `;
  }

  renderPagination() {
    const total = this.filteredProducts().length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    if (this.loading || this.loadError || total === 0) return '';

    const pageButton = (label, page, options = {}) => /*html*/ `
      <button
        type="button"
        data-page="${page}"
        class="control-3d control-3d-hover min-w-10 font-ui text-sm"
        ${options.current ? 'aria-current="page"' : ''}
        ${options.disabled ? 'disabled' : ''}
      >${label}</button>
    `;

    const numbers = Array.from({ length: totalPages }, (_, index) => {
      const page = index + 1;

      return pageButton(String(page), page, { current: page === this.page });
    }).join('');

    return /*html*/ `
      <nav aria-label="Paginação de produtos" class="mt-2 flex flex-wrap items-center justify-center gap-2">
        ${pageButton('Anterior', this.page - 1, { disabled: this.page === 1 })}
        ${numbers}
        ${pageButton('Próxima', this.page + 1, { disabled: this.page === totalPages })}
      </nav>
    `;
  }

  handleClick(event, scope) {
    if (event.target.closest('[data-cancel-edit]')) {
      this.editingId = null;
      this.editErrors = {};
      this.refresh(scope);
      return;
    }

    const pageButton = event.target.closest('[data-page]');
    if (pageButton && !pageButton.disabled) {
      this.page = Number(pageButton.dataset.page);
      this.refresh(scope);
      return;
    }

    const editButton = event.target.closest('[data-edit-product]');
    if (editButton) {
      const product = this.products.find((item) => item.id === editButton.dataset.editProduct);
      if (!product) return;

      this.editingId = product.id;
      this.editErrors = {};
      this.feedback = '';
      this.editValues = {
        name: product.name ?? '',
        category: product.category ?? '',
        quantity: String(product.quantity ?? 0),
        price: String(product.price ?? 0).replace('.', ','),
      };
      this.refresh(scope);
      scope.querySelector(`#edit-name-${CSS.escape(product.id)}`)?.focus();
    }
  }

  async handleSubmit(event, scope) {
    const form = event.target.closest('[data-edit-form]');
    if (!form) return;

    event.preventDefault();

    const data = new FormData(form);

    this.editValues = {
      name: String(data.get('name') ?? ''),
      category: String(data.get('category') ?? ''),
      quantity: String(data.get('quantity') ?? ''),
      price: String(data.get('price') ?? ''),
    };
    this.editErrors = validateProductValues(this.editValues);

    if (Object.keys(this.editErrors).length > 0) {
      this.refresh(scope);
      return;
    }

    try {
      await updateProduct(form.dataset.id, this.editValues);
      this.editingId = null;
      this.editErrors = {};
      this.feedback = 'Produto atualizado.';
      this.refresh(scope);
    } catch (error) {
      this.feedback = error.message ?? 'Não foi possível atualizar o produto.';
      this.refresh(scope);
    }
  }

  destroy() {
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.controller?.abort();
    this.controller = null;
  }
}
