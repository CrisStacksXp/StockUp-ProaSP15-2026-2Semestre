export class LinkComponent {
  constructor({
    label = '',
    href = '#',
    target = '_self',
    rel = '',
    iconLeft = '',
    iconRight = '',
    id = '',
    className = '',
    ariaLabel = '',
    data = {},
  } = {}) {
    this.label = label;
    this.href = href;
    this.target = target;
    this.rel = target === '_blank' && !rel ? 'noopener noreferrer' : rel;
    this.iconLeft = iconLeft;
    this.iconRight = iconRight;
    this.id = id;
    this.className = className;
    this.ariaLabel = ariaLabel;
    this.data = data;
  }

  render() {
    const classes = [
      'control-3d',
      'no-underline',
      this.className,
    ]
      .filter(Boolean)
      .join(' ');

    const dataAttributes = Object.entries(this.data)
      .map(([key, value]) => `data-${key}="${value}"`)
      .join(' ');

    const idAttr = this.id ? `id="${this.id}"` : '';
    const ariaAttr = this.ariaLabel ? `aria-label="${this.ariaLabel}"` : '';
    const targetAttr = this.target ? `target="${this.target}"` : '';
    const relAttr = this.rel ? `rel="${this.rel}"` : '';

    return /* html */ `
      <a 
        href="${this.href}"
        class="${classes}"
        ${targetAttr}
        ${relAttr}
        ${idAttr}
        ${ariaAttr}
        ${dataAttributes}
      >
        ${this.iconLeft ? `<i class="${this.iconLeft}" aria-hidden="true"></i>` : ''}
        ${this.label ? `<span>${this.label}</span>` : ''}
        ${this.iconRight ? `<i class="${this.iconRight}" aria-hidden="true"></i>` : ''}
      </a>
    `;
  }
}