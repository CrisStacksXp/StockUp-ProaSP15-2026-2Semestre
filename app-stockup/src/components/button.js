export class ButtonComponent {
  constructor({
    label = '',
    type = 'button',     // 'button' | 'submit' | 'reset'
    iconLeft = '',       // ex: 'ph ph-plus'
    iconRight = '',      // ex: 'ph ph-arrow-right'
    disabled = false,
    fullWidth = false,
    id = '',
    className = '',
    ariaLabel = '',
    data = {},
  } = {}) {
    this.label = label;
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
    // Usamos a nossa classe coringa .control-3d e adicionamos suporte a full-width e classes customizadas
    const classes = [
      'control-3d',
      this.fullWidth ? 'w-full' : '',
      this.disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : '',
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
        ${this.label ? `<span>${this.label}</span>` : ''}
        ${this.iconRight ? `<i class="${this.iconRight}" aria-hidden="true"></i>` : ''}
      </button>
    `;
  }
}