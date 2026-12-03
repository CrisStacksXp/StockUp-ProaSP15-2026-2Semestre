import { ButtonComponent } from '../../components/button.component.js';
import { TextBoxComponent } from '../../components/text-box.component.js';
import { addProduct } from '../../services/stock.service.js';
import { navigateTo } from '../../util/router.util.js';
import { escapeHtml, validateProductValues } from '../../util/format.util.js';

/**
 * Cadastro de novos produtos (AGENTS.MD — RegisterProductsPage).
 * Os dados são validados no cliente e novamente no serviço antes de ir ao Firestore.
 */
export class RegisterProductsPage {
  constructor() {
    this.values = { name: '', category: '', quantity: '0', price: '' };
    this.errors = {};
    this.feedback = '';
    this.controller = null;
  }

  render() {
    return /*html*/ `
      <main class="card-3d">
        <div data-product-form-root>
          ${this.renderForm()}
        </div>
      </main>
    `;
  }

  renderForm() {
    const field = (config) => new TextBoxComponent({
      className: 'control-3d-inset px-4 py-3',
      ...config,
    }).render();

    return /*html*/ `
      <form data-product-form novalidate class="flex flex-col gap-6">
        <p class="font-sans text-base text-gray-600 dark:text-white/70">
          Preencha os dados abaixo para adicionar um item ao seu catálogo.
        </p>

        <div class="grid gap-5 md:grid-cols-2">
          ${field({
            label: 'Nome do produto',
            name: 'name',
            id: 'product-name',
            placeholder: 'Ex.: Ração premium 10 kg',
            value: this.values.name,
            required: true,
            error: this.errors.name,
          })}

          ${field({
            label: 'Categoria',
            name: 'category',
            id: 'product-category',
            placeholder: 'Ex.: Pets',
            value: this.values.category,
            required: true,
            error: this.errors.category,
          })}

          ${field({
            label: 'Quantidade inicial',
            name: 'quantity',
            id: 'product-quantity',
            type: 'number',
            placeholder: '0',
            value: this.values.quantity,
            required: true,
            error: this.errors.quantity,
          })}

          ${field({
            label: 'Valor unitário (R$)',
            name: 'price',
            id: 'product-price',
            type: 'number',
            placeholder: '0,00',
            value: this.values.price,
            required: true,
            error: this.errors.price,
          })}
        </div>

        ${
          this.feedback
            ? `<p class="font-ui text-sm text-red-500" role="alert">${escapeHtml(this.feedback)}</p>`
            : ''
        }

        <div class="flex flex-wrap items-center gap-3">
          ${new ButtonComponent({
            label: 'Cadastrar produto',
            type: 'submit',
            iconLeft: 'ph ph-plus-circle',
            data: { productSubmit: '' },
            className: 'gap-2 font-ui',
          }).render()}

          ${new ButtonComponent({
            label: 'Cancelar',
            iconLeft: 'ph ph-arrow-left',
            data: { productCancel: '' },
            className: 'gap-2 font-ui',
          }).render()}
        </div>
      </form>
    `;
  }

  mount(root = document) {
    this.controller = new AbortController();
    const { signal } = this.controller;

    root.querySelector('[data-product-form-root]')?.addEventListener(
      'submit',
      (event) => this.handleSubmit(event, root),
      { signal },
    );

    root.querySelector('[data-product-form-root]')?.addEventListener(
      'click',
      (event) => {
        if (event.target.closest('[data-product-cancel]')) {
          navigateTo('/app/products');
        }
      },
      { signal },
    );
  }

  async handleSubmit(event, root) {
    event.preventDefault();

    const form = event.target;
    const data = new FormData(form);

    this.values = {
      name: String(data.get('name') ?? ''),
      category: String(data.get('category') ?? ''),
      quantity: String(data.get('quantity') ?? ''),
      price: String(data.get('price') ?? ''),
    };
    this.errors = validateProductValues(this.values);
    this.feedback = '';

    if (Object.keys(this.errors).length > 0) {
      this.refreshForm(root);
      root.querySelector('[data-product-form] input[aria-invalid="true"]')?.focus();
      return;
    }

    const submit = root.querySelector('[data-product-submit]');
    if (submit) {
      submit.disabled = true;
      const label = submit.querySelector('span');
      if (label) label.textContent = 'Salvando...';
    }

    try {
      await addProduct(this.values);
      navigateTo('/app/products');
    } catch (error) {
      this.feedback = error.message ?? 'Não foi possível cadastrar o produto.';
      this.refreshForm(root);
    }
  }

  refreshForm(root) {
    const container = root.querySelector('[data-product-form-root]');
    if (!container) return;

    const hadFocus = container.contains(document.activeElement);
    container.innerHTML = this.renderForm();

    if (hadFocus) {
      container.querySelector('input')?.focus();
    }
  }

  destroy() {
    this.controller?.abort();
    this.controller = null;
  }
}
