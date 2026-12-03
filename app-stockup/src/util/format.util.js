/**
 * Formatações e regras de status compartilhadas pelas telas do App.
 *
 * As cores vêm dos tokens definidos em style.css, conforme AGENTS.MD.
 */

const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const date = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

/** Validação compartilhada entre cadastro e edição de produtos. */
export function validateProductValues(values = {}) {
  const errors = {};
  const quantity = Number(values.quantity);
  const price = Number(String(values.price ?? '').replace(',', '.'));

  if (!String(values.name ?? '').trim()) {
    errors.name = 'Informe o nome do produto.';
  }

  if (!String(values.category ?? '').trim()) {
    errors.category = 'Informe a categoria.';
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    errors.quantity = 'Use um número inteiro maior ou igual a zero.';
  }

  if (!Number.isFinite(price) || price < 0) {
    errors.price = 'Informe um valor unitário válido.';
  }

  return errors;
}

/** Evita interpretar dados do Firestore como HTML ao montar templates. */
export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatCurrency(value) {
  const amount = Number(value);

  return Number.isFinite(amount)
    ? currency.format(amount)
    : currency.format(0);
}

export function formatDate(value) {
  if (!value) return '—';

  // Datas salvas como YYYY-MM-DD são tratadas como meio-dia local para não
  // sofrerem deslocamento de fuso horário.
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00`)
    : new Date(value);

  return Number.isNaN(parsed.getTime()) ? '—' : date.format(parsed);
}

/** Valor pronto para o campo <input type="date">, usando a data local. */
export function todayInputValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * Faixas de disponibilidade usadas na classificação visual do estoque.
 * Limites simples e legíveis: até 2 crítico, até 5 baixo, até 10 atenção.
 */
export function stockStatus(quantity) {
  const amount = Number(quantity) || 0;

  if (amount <= 2) {
    return {
      key: 'critical',
      label: 'Muito baixo',
      color: 'var(--color-stock-critical)',
    };
  }

  if (amount <= 5) {
    return {
      key: 'low',
      label: 'Baixo',
      color: 'var(--color-stock-low)',
    };
  }

  if (amount <= 10) {
    return {
      key: 'attention',
      label: 'Atenção',
      color: 'var(--color-stock-attention)',
    };
  }

  return {
    key: 'safe',
    label: 'Zona segura',
    color: 'var(--color-stock-safe)',
  };
}

/** Ordena do estado mais crítico ao mais seguro, como pedido no AGENTS.MD. */
export function sortByAvailability(products = []) {
  const weight = { critical: 0, low: 1, attention: 2, safe: 3 };

  return [...products].sort((a, b) =>
    (weight[stockStatus(a.quantity).key] - weight[stockStatus(b.quantity).key])
    || (Number(a.quantity) - Number(b.quantity))
    || String(a.name ?? '').localeCompare(String(b.name ?? ''), 'pt-BR'),
  );
}
