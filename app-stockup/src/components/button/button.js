import './button.css';

export class ButtonComponent {
  constructor({
    label = '',
    variant = 'primary', 
    type = 'button',
    iconLeft = '',
    iconRight = '',
    disabled = false,
    fullWidth = false,
    id = '',
    className = '',
    ariaLabel = '',
    data = {},
  } = {}) {
    this.label = label;
    this.variant = variant;
    this.type = type;
    this.iconLeft = iconLeft;
    this.iconRight = iconRight;
    this.disabled = disabled;
    this.fullWidth = fullWidth;
    this.id = id;
    this.className = className;
    this.ariaLabel = ariaLabel;
    this.data = data;
  }

  render() {
    const classes = [
      'btn__default',
      `btn__${this.variant}`,
      this.fullWidth ? 'btn__full' : '',
      this.className,
    ]
      .filter(Boolean)
      .join(' ');

    const dataAttributes = Object.entries(this.data)
      .map(([key, value]) => `data-${key}="${value}"`)
      .join(' ');

    const idAttr = this.id ? `id="${this.id}"` : '';
    const ariaAttr = this.ariaLabel ? `aria-label="${this.ariaLabel}"` : '';
    const disabledAttr = this.disabled ? 'disabled' : '';

    return /* html */ `
      <button 
        type="${this.type}" 
        class="${classes}" 
        ${idAttr} 
        ${ariaAttr} 
        ${disabledAttr} 
        ${dataAttributes}
      >
        ${this.iconLeft ? `<i class="${this.iconLeft}" aria-hidden="true"></i>` : ''}
        ${this.label ? `<span class="btn__label">${this.label}</span>` : ''}
        ${this.iconRight ? `<i class="${this.iconRight}" aria-hidden="true"></i>` : ''}
      </button>
    `;
  }
}