import './text-box.css';

export class TextBoxComponent {
  constructor({
    type = 'text',
    value = '',
    placeholder = 'Digite aqui...',
    label = '',
    name = '',
    id = '',
    iconLeft = '',
    iconRight = '',
    disabled = false,
    required = false,
    error = '',
    className = '',
    data = {},
  } = {}) {
    this.type = type;
    this.value = value;
    this.placeholder = placeholder;
    this.label = label;
    this.name = name;
    this.id = id || (name ? `input-${name}` : '');
    this.iconLeft = iconLeft;
    this.iconRight = iconRight;
    this.disabled = disabled;
    this.required = required;
    this.error = error;
    this.className = className;
    this.data = data;
  }

  render() {
    const wrapperClasses = [
      'text-box',
      this.error ? 'text-box--error' : '',
      this.disabled ? 'text-box--disabled' : '',
      this.className,
    ]
      .filter(Boolean)
      .join(' ');

    const dataAttributes = Object.entries(this.data)
      .map(([key, value]) => `data-${key}="${value}"`)
      .join(' ');

    const idAttr = this.id ? `id="${this.id}"` : '';
    const nameAttr = this.name ? `name="${this.name}"` : '';
    const valueAttr = this.value ? `value="${this.value}"` : '';
    const disabledAttr = this.disabled ? 'disabled' : '';
    const requiredAttr = this.required ? 'required' : '';

    return /* html */ `
      <div class="${wrapperClasses}">
        ${this.label ? `<label class="text-box__label" ${this.id ? `for="${this.id}"` : ''}>${this.label}${this.required ? ' <span class="text-box__required">*</span>' : ''}</label>` : ''}
        
        <div class="text-box__container">
          ${this.iconLeft ? `<i class="${this.iconLeft} text-box__icon text-box__icon--left" aria-hidden="true"></i>` : ''}
          
          <input 
            type="${this.type}"
            class="text-box__input"
            placeholder="${this.placeholder}"
            ${idAttr}
            ${nameAttr}
            ${valueAttr}
            ${disabledAttr}
            ${requiredAttr}
            ${dataAttributes}
          />

          ${this.iconRight ? `<i class="${this.iconRight} text-box__icon text-box__icon--right" aria-hidden="true"></i>` : ''}
        </div>

        ${this.error ? `<span class="text-box__error-message" role="alert">${this.error}</span>` : ''}
      </div>
    `;
  }
}