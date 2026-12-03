import { auth } from '../../services/firebase.service.js';
import { initThemeToggle } from '../../util/theme.util.js';
import { escapeHtml } from '../../util/format.util.js';

const STORAGE_KEY = 'stockup:preferences';

function loadPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function savePreferences(preferences) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

/**
 * Configurações da conta (AGENTS.MD — MenuComponent).
 * Tema e preferências locais são reais; dados de perfil vêm da sessão autenticada.
 */

export class SettingsPage {
  constructor() {
    this.controller = null;
    this.preferences = {
      stockAlerts: true,
      weeklySummary: false,
      compactList: false,
      ...loadPreferences(),
    };
  }

  render() {
    const user = auth.currentUser;
    const email = escapeHtml(user?.email ?? 'Não informado');
    const name = escapeHtml(user?.displayName || 'Usuário StockUp');

    return /*html*/ `
      <main data-settings-root class="grid gap-4 xl:grid-cols-2">
        <section class="card-3d flex flex-col gap-4">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Aparência
          </h2>

          <div class="card-3d-inset flex items-center justify-between gap-4">
            <div>
              <p class="font-display font-semibold text-gray-900 dark:text-white">Tema</p>
              <p class="text-sm text-gray-500 dark:text-white/60">Alterne entre modo claro e escuro.</p>
            </div>

            <button
              type="button"
              onclick="toggleTheme(event)"
              class="control-3d control-3d-hover flex items-center gap-2 font-ui"
              aria-label="Alternar tema"
            >
              <i class="ph ph-sun dark:hidden" aria-hidden="true"></i>
              <i class="ph ph-moon hidden dark:block" aria-hidden="true"></i>
              <span class="dark:hidden">Escuro</span>
              <span class="hidden dark:inline">Claro</span>
            </button>
          </div>

          <label class="card-3d-inset flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p class="font-display font-semibold text-gray-900 dark:text-white">Lista compacta</p>
              <p class="text-sm text-gray-500 dark:text-white/60">Preferência de exibição salva neste navegador.</p>
            </div>
            <input
              type="checkbox"
              name="compactList"
              data-pref="compactList"
              class="h-5 w-5 accent-emerald-500"
              ${this.preferences.compactList ? 'checked' : ''}
            >
          </label>
        </section>

        <section class="card-3d flex flex-col gap-4">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Dados de perfil
          </h2>

          <dl class="flex flex-col gap-3">
            <div class="card-3d-inset">
              <dt class="text-sm text-gray-500 dark:text-white/60">Nome</dt>
              <dd class="font-display text-lg text-gray-900 dark:text-white">${name}</dd>
            </div>
            <div class="card-3d-inset">
              <dt class="text-sm text-gray-500 dark:text-white/60">E-mail</dt>
              <dd class="font-display text-lg text-gray-900 dark:text-white">${email}</dd>
            </div>
          </dl>

          <p class="text-sm text-gray-500 dark:text-white/60">
            Os dados de perfil são os da sua conta autenticada.
          </p>
        </section>

        <section class="card-3d flex flex-col gap-4 xl:col-span-2">
          <h2 class="font-display line-gradient-after w-fit text-xl font-semibold text-gray-900 dark:text-white md:text-2xl">
            Notificações
          </h2>

          <p class="text-sm text-gray-500 dark:text-white/60">
            Preferências salvas localmente neste navegador (sem integração externa).
          </p>

          <div class="grid gap-4 md:grid-cols-2">
            <label class="card-3d-inset flex cursor-pointer items-center justify-between gap-4">
              <div>
                <p class="font-display font-semibold text-gray-900 dark:text-white">Alertas de estoque baixo</p>
                <p class="text-sm text-gray-500 dark:text-white/60">Receber destaque visual para itens críticos.</p>
              </div>
              <input
                type="checkbox"
                name="stockAlerts"
                data-pref="stockAlerts"
                class="h-5 w-5 accent-emerald-500"
                ${this.preferences.stockAlerts ? 'checked' : ''}
              >
            </label>

            <label class="card-3d-inset flex cursor-pointer items-center justify-between gap-4">
              <div>
                <p class="font-display font-semibold text-gray-900 dark:text-white">Resumo semanal</p>
                <p class="text-sm text-gray-500 dark:text-white/60">Preferência local para comunicações futuras.</p>
              </div>
              <input
                type="checkbox"
                name="weeklySummary"
                data-pref="weeklySummary"
                class="h-5 w-5 accent-emerald-500"
                ${this.preferences.weeklySummary ? 'checked' : ''}
              >
            </label>
          </div>

          <p data-settings-feedback class="font-ui text-sm text-emerald-600 dark:text-emerald-400" aria-live="polite"></p>
        </section>
      </main>
    `;
  }

  mount(root = document) {
    initThemeToggle();

    this.controller = new AbortController();
    const { signal } = this.controller;
    const scope = root.querySelector('[data-settings-root]');
    if (!scope) return;

    scope.addEventListener('change', (event) => {
      const input = event.target.closest('[data-pref]');
      if (!input) return;

      this.preferences[input.dataset.pref] = input.checked;
      savePreferences(this.preferences);

      const feedback = scope.querySelector('[data-settings-feedback]');
      if (feedback) feedback.textContent = 'Preferências salvas neste navegador.';
    }, { signal });
  }

  destroy() {
    this.controller?.abort();
    this.controller = null;
  }
}
