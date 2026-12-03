import './about-stockUp.css';

const navLinks = [
  { label: 'Manifesto', href: '#sobre' },
  { label: 'Nichos', href: '#nichos' },
  { label: 'Impacto', href: '#impacto' },
  { label: 'Simulação', href: '#simulacao' },
];

const niches = [
  {
    icon: 'ph-storefront',
    title: 'Mercearia',
    copy: 'Controle validade, giro e reposição dos itens que saem todos os dias.',
  },
  {
    icon: 'ph-t-shirt',
    title: 'Moda e vestuário',
    copy: 'Organize tamanhos, cores e coleções sem perder o rastro das peças.',
  },
  {
    icon: 'ph-paw-print',
    title: 'Pet shop',
    copy: 'Acompanhe rações, medicamentos e itens de higiene com alertas de estoque.',
  },
  {
    icon: 'ph-book-open',
    title: 'Papelaria',
    copy: 'Saiba o que falta antes da volta às aulas e evite rupturas de produtos.',
  },
  {
    icon: 'ph-coffee',
    title: 'Cafeterias',
    copy: 'Tenha clareza sobre insumos, bebidas e produtos de revenda.',
  },
  {
    icon: 'ph-devices',
    title: 'Eletrônicos',
    copy: 'Controle acessórios, garantias e produtos de maior valor agregado.',
  },
];

const benefits = [
  {
    icon: 'ph-bell-ringing',
    title: 'Alertas no momento certo',
    copy: 'Defina o estoque mínimo e receba um sinal antes que um item importante falte.',
  },
  {
    icon: 'ph-clock-counter-clockwise',
    title: 'Histórico sempre à mão',
    copy: 'Consulte entradas, saídas e vendas sem depender de anotações espalhadas.',
  },
  {
    icon: 'ph-chart-line-up',
    title: 'Decisões com mais clareza',
    copy: 'Indicadores objetivos mostram o que está funcionando e o que precisa de atenção.',
  },
];

const stats = [
  { prefix: '−', value: 70, suffix: '%', label: 'menos tempo em tarefas manuais' },
  { value: 3, suffix: 'x', label: 'mais clareza na consulta' },
  { value: 100, suffix: '%', label: 'do estoque em um só lugar' },
  { value: 1, suffix: '', label: 'plataforma para toda a rotina' },
];

const steps = [
  {
    n: '01',
    title: 'Cadastre seus produtos',
    copy: 'Nome, preço, quantidade e estoque mínimo. Sem campos desnecessários.',
  },
  {
    n: '02',
    title: 'Registre entradas e vendas',
    copy: 'O estoque é atualizado e o valor da venda é calculado automaticamente.',
  },
  {
    n: '03',
    title: 'Acompanhe o essencial',
    copy: 'Veja alertas, indicadores e o que precisa de reposição em um só painel.',
  },
];

const stockItems = [
  { name: 'Café tradicional', qty: '24 un.', width: 'w-3/4', bar: 'bg-mint', text: 'text-mint' },
  { name: 'Leite integral', qty: '6 un.', width: 'w-1/4', bar: 'bg-amber-300', text: 'text-amber-300' },
  { name: 'Biscoito de polvilho', qty: '2 un.', width: 'w-[8%]', bar: 'bg-rose-300', text: 'text-rose-300' },
];

const marqueeItems = [
  'Controle de estoque',
  'Registro de vendas',
  'Alertas de reposição',
  'Visão em tempo real',
  'Feito para pequenos negócios',
];

export class AboutStockUp {
  constructor() {
    this.ctx = null;
    this.controller = null;
  }

  render() {
    const nav = navLinks
      .map(
        ({ label, href }) => /*html*/ `
          <li>
            <a href="${href}" class="nav-link">${label}</a>
          </li>
        `,
      )
      .join('');

    const mobileNav = navLinks
      .map(
        ({ label, href }) => /*html*/ `
          <li>
            <a
              href="${href}"
              class="flex items-center justify-between border-b border-white/10 py-4 font-display text-xl font-medium text-paper"
            >
              ${label}
              <i class="ph ph-arrow-down-right text-base text-white/55" aria-hidden="true"></i>
            </a>
          </li>
        `,
      )
      .join('');

    const marqueeGroup = marqueeItems
      .map(
        (item) => /*html*/ `
          <span class="flex shrink-0 items-center gap-8">
            <span>${item}</span>
            <span class="text-ink/25" aria-hidden="true">✦</span>
          </span>
        `,
      )
      .join('');

    // Várias cópias idênticas garantem que o trilho nunca termine antes da viewport.
    // A animação desloca exatamente a largura de um grupo, mantendo o loop contínuo.
    const marqueeGroups = Array.from(
      { length: 8 },
      () => /*html*/ `
        <div class="flex shrink-0 items-center gap-8 pr-8" data-marquee-group>${marqueeGroup}</div>
      `,
    ).join('');

    const nicheCards = niches
      .map(
        ({ icon, title, copy }, index) => /*html*/ `
          <li data-reveal-item>
            <article
              class="niche-card group relative flex h-full min-h-[15rem] flex-col justify-between bg-ink p-7 hover:bg-paper hover:text-ink sm:p-8"
            >
              <div class="flex items-start justify-between gap-4">
                <span
                  class="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-xl text-paper transition-colors duration-300 group-hover:border-ink/15 group-hover:text-ink"
                >
                  <i class="ph ${icon}" aria-hidden="true"></i>
                </span>
                <span class="flex items-center gap-3">
                  <span class="font-display text-[11px] font-medium tracking-[.18em] text-white/60 transition-colors group-hover:text-ink/65">
                    0${index + 1}
                  </span>
                  <span
                    class="niche-arrow grid h-8 w-8 place-items-center rounded-full border border-white/10 text-xs text-white/55 transition-colors group-hover:border-ink/10 group-hover:text-ink/60"
                    aria-hidden="true"
                  >
                    <i class="ph ph-arrow-up-right"></i>
                  </span>
                </span>
              </div>

              <div class="mt-10">
                <h3 class="font-display text-2xl font-semibold tracking-tight">${title}</h3>
                <p class="mt-3 max-w-xs text-sm leading-6 text-white/65 transition-colors group-hover:text-ink/60">
                  ${copy}
                </p>
              </div>
            </article>
          </li>
        `,
      )
      .join('');

    const benefitCards = benefits
      .map(
        ({ icon, title, copy }) => /*html*/ `
          <li data-reveal-item>
            <article class="border-t border-ink/15 pt-6">
              <i class="ph ${icon} text-2xl text-ink/70" aria-hidden="true"></i>
              <h3 class="mt-5 font-display text-xl font-semibold tracking-tight">${title}</h3>
              <p class="mt-2 max-w-sm text-sm leading-6 text-ink/65">${copy}</p>
            </article>
          </li>
        `,
      )
      .join('');

    const statCards = stats
      .map(
        ({ prefix = '', value, suffix = '', label }) => /*html*/ `
          <div class="flex flex-col-reverse bg-paper p-5 sm:p-6" data-reveal-item>
            <dt class="mt-3 text-xs leading-5 text-ink/60 sm:text-sm">${label}</dt>
            <dd class="stat-number font-display text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              ${prefix}<span data-count="${value}">${value}</span>${suffix}
            </dd>
          </div>
        `,
      )
      .join('');

    const stepItems = steps
      .map(
        ({ n, title, copy }) => /*html*/ `
          <li class="flex gap-5 border-b border-white/10 pb-6 last:border-0 last:pb-0" data-reveal-item>
            <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 font-display text-xs font-semibold text-white/60">
              ${n}
            </span>
            <div>
              <h3 class="font-display text-lg font-medium tracking-tight text-paper">${title}</h3>
              <p class="mt-1.5 max-w-md text-sm leading-6 text-white/60">${copy}</p>
            </div>
          </li>
        `,
      )
      .join('');

    const stockRows = stockItems
      .map(
        ({ name, qty, width, bar, text }) => /*html*/ `
          <li>
            <div class="mb-2 flex items-center justify-between gap-4 text-sm">
              <span class="text-white/70">${name}</span>
              <span class="font-medium ${text}">${qty}</span>
            </div>
            <div class="h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              <div class="stock-bar h-full rounded-full ${width} ${bar}" data-bar></div>
            </div>
          </li>
        `,
      )
      .join('');

    return /*html*/ `
      <div class="about-page" id="topo">
        <a
          href="#conteudo"
          class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Pular para o conteúdo
        </a>

        <!-- ============================ HEADER ============================ -->
        <header class="site-header fixed inset-x-0 top-0 z-50" data-header>
          <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
            <a href="#inicio" class="flex items-center" aria-label="StockUp — início">
              <img
                src="/logo-stockup.svg"
                alt=""
                width="617"
                height="166"
                class="h-8 w-auto sm:h-9"
              />
            </a>

            <nav class="hidden lg:flex" aria-label="Navegação principal">
              <ul class="flex items-center gap-8">
                ${nav}
              </ul>
            </nav>

            <div class="hidden items-center gap-5 lg:flex">
              <a
                href="/login"
                data-link
                class="text-sm font-medium text-white/60 transition-colors hover:text-paper"
              >
                Entrar
              </a>
              <a
                href="/register"
                data-link
                class="group inline-flex items-center gap-2 rounded-full bg-paper py-2.5 pl-5 pr-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                Começar agora
                <span class="grid h-7 w-7 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                  <i class="ph ph-arrow-up-right text-xs" aria-hidden="true"></i>
                </span>
              </a>
            </div>

            <button
              type="button"
              class="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-paper lg:hidden"
              data-menu-toggle
              aria-expanded="false"
              aria-controls="mobile-menu"
            >
              <span class="sr-only">Abrir menu</span>
              <i class="ph ph-list text-xl" data-menu-icon aria-hidden="true"></i>
            </button>
          </div>

          <div
            id="mobile-menu"
            class="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-ink px-5 pb-8 pt-2 lg:hidden"
            data-menu
            hidden
          >
            <nav aria-label="Navegação móvel">
              <ul class="flex flex-col">
                ${mobileNav}
              </ul>
            </nav>
            <div class="mt-6 grid grid-cols-2 gap-3">
              <a
                href="/login"
                data-link
                class="inline-flex items-center justify-center rounded-full border border-white/15 px-4 py-3 text-sm font-semibold text-paper"
              >
                Entrar
              </a>
              <a
                href="/register"
                data-link
                class="inline-flex items-center justify-center rounded-full bg-paper px-4 py-3 text-sm font-semibold text-ink"
              >
                Criar conta
              </a>
            </div>
          </div>
        </header>

        <main id="conteudo" tabindex="-1">
          <!-- ============================ HERO ============================ -->
          <section
            id="inicio"
            aria-labelledby="inicio-title"
            class="relative isolate overflow-hidden bg-ink px-5 pb-14 pt-32 sm:pt-36 lg:px-8 lg:pb-20 lg:pt-40"
          >
            <div class="grid-lines absolute inset-0 -z-10 opacity-70" aria-hidden="true"></div>
            <div
              class="pointer-events-none absolute -left-48 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-400/10 blur-[130px]"
              aria-hidden="true"
            ></div>

            <div class="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-10">
              <div>
                <p
                  class="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-[11px] font-medium uppercase tracking-[.18em] text-white/70 mb-2"
                  data-hero="eyebrow"
                >
                  <span class="relative flex h-1.5 w-1.5">
                    <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60"></span>
                    <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint"></span>
                  </span>
                  Gestão de estoque para pequenos negócios
                </p>

                <p
                  class="inline-flex items-center gap-2.5 rounded-full border text-amber-400 border-amber-300/15 bg-amber-500/[.04] px-4 py-2 text-[11px] font-medium uppercase tracking-[.18em] text-white/70"
                  data-hero="eyebrow"
                >
                  <i class="ph ph-warning text-amber-400 text-2xl" aria-hidden="true"></i>
                  Projeto em desenvolvimento — versão de demonstração
                </p>

                <h1
                  id="inicio-title"
                  class="mt-7 font-display text-[clamp(2.2rem,6.2vw,5rem)] font-semibold leading-[.94] tracking-[-.055em] text-paper"
                >
                  <span class="hero-line-mask"><span class="block" data-hero="line">O controle do</span></span>
                  <span class="hero-line-mask"><span class="block" data-hero="line">seu negócio,</span></span>
                  <span class="hero-line-mask"><span class="block text-outline" data-hero="line">sem complicação.</span></span>
                </h1>

                <p class="mt-7 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8" data-hero="copy">
                  O StockUp organiza seu estoque, registra suas vendas e transforma números soltos em
                  decisões claras — sem planilhas intermináveis.
                </p>

                <div class="mt-9 flex flex-col gap-3 sm:flex-row" data-hero="actions">
                  <a
                    href="/register"
                    data-link
                    class="group inline-flex items-center justify-center gap-3 rounded-full bg-paper py-2.5 pl-6 pr-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white sm:text-base"
                  >
                    Experimentar simulador
                    <span class="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                      <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
                    </span>
                  </a>
                  <a
                    href="#simulacao"
                    class="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-paper transition-colors hover:border-white/40 hover:bg-white/5 sm:text-base"
                  >
                    Conhecer os recursos
                    <i class="ph ph-arrow-down text-sm" aria-hidden="true"></i>
                  </a>
                </div>

                <dl class="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6" data-hero="stats">
                  <div>
                    <dt class="text-[10px] uppercase tracking-[.18em] text-white/55">Tempo</dt>
                    <dd class="mt-1 font-display text-2xl font-semibold tracking-tight text-paper">−70%</dd>
                  </div>
                  <div>
                    <dt class="text-[10px] uppercase tracking-[.18em] text-white/55">Clareza</dt>
                    <dd class="mt-1 font-display text-2xl font-semibold tracking-tight text-paper">3x</dd>
                  </div>
                  <div>
                    <dt class="text-[10px] uppercase tracking-[.18em] text-white/55">Controle</dt>
                    <dd class="mt-1 font-display text-2xl font-semibold tracking-tight text-paper">100%</dd>
                  </div>
                </dl>
              </div>

              <div class="relative mx-auto w-full max-w-lg lg:max-w-none" data-hero="media">
                <div class="relative aspect-square" data-hero-parallax>
                  <div class="hero-glow absolute inset-0 rounded-full" aria-hidden="true"></div>
                  <div class="hero-orbit absolute inset-[5%] rounded-full border border-white/10" aria-hidden="true">
                    <span class="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/80"></span>
                  </div>
                  <div class="absolute inset-[17%] rounded-full border border-white/[.07]" aria-hidden="true"></div>

                  <div class="relative flex h-full items-center justify-center" data-float>
                    <div class="flex w-[78%] flex-col items-center justify-center">
                      <img
                        src="/logo-StockUp.svg"
                        alt="Logo StockUp"
                        width="300"
                        height="160"
                        class="h-auto w-full max-w-[10rem]"
                        fetchpriority="high"
                      />
                      <p class="mt-5 text-center font-ui text-xs uppercase tracking-[0.2em] text-white/55">
                        Gestão de estoque
                      </p>
                    </div>
                  </div>

                  <div
                    class="absolute -right-1 top-[14%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur-md sm:flex"
                    data-hero="badge"
                  >
                    <span class="grid h-9 w-9 place-items-center rounded-full bg-amber-300/15 text-amber-300">
                      <i class="ph ph-bell-ringing text-sm" aria-hidden="true"></i>
                    </span>
                    <div>
                      <p class="text-xs font-medium text-paper">3 alertas</p>
                      <p class="text-[10px] text-white/55">de reposição</p>
                    </div>
                  </div>

                  <div
                    class="absolute -left-2 bottom-[12%] hidden items-center gap-3 rounded-2xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur-md sm:flex"
                    data-hero="badge"
                  >
                    <span class="grid h-9 w-9 place-items-center rounded-full bg-mint/15 text-mint">
                      <i class="ph ph-check text-sm" aria-hidden="true"></i>
                    </span>
                    <div>
                      <p class="text-xs font-medium text-paper">Estoque atualizado</p>
                      <p class="text-[10px] text-white/55">em tempo real</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mx-auto mt-14 flex max-w-7xl items-center justify-between border-t border-white/10 pt-6 lg:mt-20">
              <span class="text-[10px] uppercase tracking-[.2em] text-white/60">Role para explorar</span>
              <span class="flex items-center gap-3 text-[10px] uppercase tracking-[.2em] text-white/60">
                <span class="h-px w-10 bg-white/20"></span>
                01 — 05
              </span>
            </div>
          </section>

          <!-- ============================ MARQUEE ============================ -->
          <div class="marquee-mask overflow-hidden border-y border-ink/10 bg-paper py-4 text-ink" aria-hidden="true">
            <div
              class="marquee-track flex w-max items-center whitespace-nowrap font-display text-xs font-semibold uppercase tracking-[.2em] sm:text-sm"
              data-marquee
            >
              ${marqueeGroups}
            </div>
          </div>

          <!-- ============================ MANIFESTO ============================ -->
          <section
            id="sobre"
            aria-labelledby="sobre-title"
            class="is-light relative scroll-mt-24 overflow-hidden bg-paper px-5 py-20 text-ink lg:px-8 lg:py-28"
          >
            <div class="grid-lines-dark absolute inset-0 opacity-60" aria-hidden="true"></div>

            <div class="relative mx-auto max-w-7xl">
              <div class="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
                <div data-reveal>
                  <p class="eyebrow text-ink/60">01 — Manifesto</p>
                  <h2
                    id="sobre-title"
                    class="mt-5 max-w-md font-display text-4xl font-semibold leading-[1.02] tracking-[-.045em] sm:text-5xl lg:text-6xl"
                  >
                    Menos planilhas.<br />
                    <span class="text-outline-dark">Mais decisões.</span>
                  </h2>
                </div>

                <div>
                  <p
                    class="max-w-2xl font-display text-2xl leading-[1.25] tracking-[-.025em] text-ink/75 sm:text-3xl lg:text-[2.6rem]"
                    data-reveal
                  >
                    Seu negócio não precisa de mais uma ferramenta complicada.
                    <span class="text-ink">Precisa de clareza para crescer.</span>
                  </p>

                  <p class="mt-7 max-w-xl text-base leading-7 text-ink/65" data-reveal>
                    O StockUp reúne produtos, estoque e vendas em uma experiência direta.
                    A proposta é simples: mostrar o que você tem, o que saiu e o que precisa
                    de atenção — sem obrigar você a virar especialista em sistemas.
                  </p>

                  <ul class="mt-12 grid gap-8 sm:grid-cols-3" role="list" data-reveal-group>
                    <li class="border-t border-ink/15 pt-5" data-reveal-item>
                      <span class="font-display text-xs font-semibold text-ink/60" aria-hidden="true">01</span>
                      <h3 class="mt-3 font-display text-lg font-semibold tracking-tight">Centralize</h3>
                      <p class="mt-2 text-sm leading-6 text-ink/60">Produtos e vendas no mesmo lugar.</p>
                    </li>
                    <li class="border-t border-ink/15 pt-5" data-reveal-item>
                      <span class="font-display text-xs font-semibold text-ink/60" aria-hidden="true">02</span>
                      <h3 class="mt-3 font-display text-lg font-semibold tracking-tight">Automatize</h3>
                      <p class="mt-2 text-sm leading-6 text-ink/60">Estoque e totais atualizados sozinhos.</p>
                    </li>
                    <li class="border-t border-ink/15 pt-5" data-reveal-item>
                      <span class="font-display text-xs font-semibold text-ink/60" aria-hidden="true">03</span>
                      <h3 class="mt-3 font-display text-lg font-semibold tracking-tight">Visualize</h3>
                      <p class="mt-2 text-sm leading-6 text-ink/60">Indicadores claros para decidir melhor.</p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <!-- ============================ NICHOS ============================ -->
          <section
            id="nichos"
            aria-labelledby="nichos-title"
            class="relative scroll-mt-24 overflow-hidden bg-ink px-5 py-20 lg:px-8 lg:py-28"
          >
            <div
              class="pointer-events-none absolute -right-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-mint/[.06] blur-[120px]"
              aria-hidden="true"
            ></div>

            <div class="relative mx-auto max-w-7xl">
              <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div data-reveal>
                  <p class="eyebrow text-white/55">02 — Nichos de mercado</p>
                  <h2
                    id="nichos-title"
                    class="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-[-.045em] text-paper sm:text-6xl"
                  >
                    Adaptável ao<br />
                    <span class="text-outline">seu segmento.</span>
                  </h2>
                </div>
                <p class="max-w-sm text-sm leading-7 text-white/60 md:text-right" data-reveal>
                  O StockUp não engessa o seu catálogo. A estrutura se adapta ao que o seu
                  negócio vende e ao jeito que você trabalha.
                </p>
              </div>

              <ul
                class="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3"
                role="list"
                data-reveal-group
              >
                ${nicheCards}
              </ul>

              <p class="mt-5 text-xs leading-6 text-white/60">
                * Segmentos ilustrativos. O sistema pode ser configurado para diferentes tipos de negócio.
              </p>
            </div>
          </section>

          <!-- ============================ IMPACTO ============================ -->
          <section
            id="impacto"
            aria-labelledby="impacto-title"
            class="is-light relative scroll-mt-24 overflow-hidden bg-paper px-5 py-20 text-ink lg:px-8 lg:py-28"
          >
            <div class="mx-auto max-w-7xl">
              <div class="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-end lg:gap-20">
                <div data-reveal>
                  <p class="eyebrow text-ink/60">03 — Impacto</p>
                  <h2
                    id="impacto-title"
                    class="mt-5 max-w-md font-display text-4xl font-semibold leading-[1.02] tracking-[-.045em] sm:text-5xl lg:text-6xl"
                  >
                    O resultado aparece na rotina.
                  </h2>
                  <p class="mt-6 max-w-md text-sm leading-7 text-ink/65">
                    Indicadores ilustrativos das metas do projeto: menos tempo procurando
                    informação e mais tempo cuidando do negócio.
                  </p>
                </div>

                <dl
                  class="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-4"
                  data-reveal-group
                >
                  ${statCards}
                </dl>
              </div>

              <ul class="mt-16 grid gap-8 md:grid-cols-3" role="list" data-reveal-group>
                ${benefitCards}
              </ul>
            </div>
          </section>

          <!-- ============================ SIMULAÇÃO ============================ -->
          <section
            id="simulacao"
            aria-labelledby="simulacao-title"
            class="relative scroll-mt-24 overflow-hidden bg-ink px-5 py-20 lg:px-8 lg:py-28"
          >
            <div class="grid-lines absolute inset-0 opacity-40" aria-hidden="true"></div>
            <div
              class="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-emerald-400/[.07] blur-[130px]"
              aria-hidden="true"
            ></div>

            <div class="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-20">
              <div>
                <p class="eyebrow text-white/55" data-reveal>04 — Simulação</p>
                <h2
                  id="simulacao-title"
                  class="mt-5 font-display text-4xl font-semibold leading-[1.02] tracking-[-.045em] text-paper sm:text-5xl"
                  data-reveal
                >
                  Da entrada à venda,
                  <span class="text-white/55">tudo conectado.</span>
                </h2>
                <p class="mt-6 max-w-lg text-base leading-7 text-white/65" data-reveal>
                  Experimente o fluxo principal do StockUp: cadastre um produto, registre
                  uma venda e veja o estoque se atualizar na mesma hora.
                </p>

                <ol class="mt-10 space-y-6" data-reveal-group>
                  ${stepItems}
                </ol>

                <a
                  href="/register"
                  data-link
                  class="group mt-10 inline-flex items-center gap-3 rounded-full bg-paper py-2.5 pl-6 pr-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white sm:text-base"
                  data-reveal
                >
                  Experimentar agora
                  <span class="grid h-9 w-9 place-items-center rounded-full bg-ink text-paper transition-transform duration-300 group-hover:rotate-45">
                    <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
                  </span>
                </a>
              </div>

              <figure class="relative" data-reveal>
                <div class="absolute -inset-5 rounded-[3rem] bg-mint/[.07] blur-3xl" aria-hidden="true"></div>

                <div
                  class="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0c0c0c] p-5 shadow-[0_30px_90px_rgba(0,0,0,.55)] sm:p-7"
                  data-panel
                >
                  <div class="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p class="text-[10px] uppercase tracking-[.18em] text-white/55">Visão geral</p>
                      <h3 class="mt-1 font-display text-xl font-semibold text-paper">Painel do negócio</h3>
                    </div>
                    <div class="flex gap-1.5" aria-hidden="true">
                      <span class="h-2.5 w-2.5 rounded-full bg-rose-400/80"></span>
                      <span class="h-2.5 w-2.5 rounded-full bg-amber-300/80"></span>
                      <span class="h-2.5 w-2.5 rounded-full bg-mint/80"></span>
                    </div>
                  </div>

                  <dl class="grid grid-cols-1 gap-3 py-5 min-[420px]:grid-cols-2">
                    <div class="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                      <dt class="flex items-center justify-between text-[10px] uppercase tracking-[.12em] text-white/55">
                        <span>Total vendido</span>
                        <i class="ph ph-trend-up text-mint" aria-hidden="true"></i>
                      </dt>
                      <dd class="mt-3 font-display text-xl font-semibold tracking-tight text-paper min-[420px]:text-2xl">
                        R$ 2.480<span class="text-sm text-white/55">,00</span>
                      </dd>
                      <dd class="mt-1 text-[11px] text-mint/80">Resumo de vendas</dd>
                    </div>
                    <div class="rounded-2xl border border-white/10 bg-white/[.04] p-4">
                      <dt class="flex items-center justify-between text-[10px] uppercase tracking-[.12em] text-white/55">
                        <span>Produtos</span>
                        <i class="ph ph-package text-white/65" aria-hidden="true"></i>
                      </dt>
                      <dd class="mt-3 font-display text-xl font-semibold tracking-tight text-paper min-[420px]:text-2xl">128</dd>
                      <dd class="mt-1 text-[11px] text-white/55">Itens cadastrados</dd>
                    </div>
                  </dl>

                  <div class="rounded-2xl border border-white/10 bg-white/[.03] p-4 sm:p-5">
                    <div class="mb-5 flex items-center justify-between gap-3">
                      <div>
                        <p class="text-sm font-medium text-paper">Estoque de produtos</p>
                        <p class="mt-1 text-[11px] text-white/55">Exemplo ilustrativo de acompanhamento</p>
                      </div>
                      <span class="shrink-0 rounded-full bg-amber-300/10 px-3 py-1.5 text-[10px] font-medium text-amber-300">
                        3 alertas
                      </span>
                    </div>

                    <ul class="space-y-4" role="list">
                      ${stockRows}
                    </ul>
                  </div>
                </div>

                <figcaption class="mt-4 text-center text-[10px] text-white/55">
                  Prévia conceitual — números e produtos fictícios
                </figcaption>
              </figure>
            </div>
          </section>
          <!-- ============================ CTA FINAL ============================ -->
          <section
            id="comecar"
            aria-labelledby="cta-title"
            class="is-light relative overflow-hidden bg-paper px-5 py-20 text-ink lg:px-8 lg:py-28"
          >
            <div class="grid-lines-dark absolute inset-0 opacity-50" aria-hidden="true"></div>

            <div class="relative mx-auto max-w-7xl">
              <p class="eyebrow text-ink/60" data-reveal>05 — Vamos começar</p>

              <div class="mt-6 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
                <h2
                  id="cta-title"
                  class="max-w-4xl font-display text-[clamp(2.6rem,6.2vw,5.6rem)] font-semibold leading-[.98] tracking-[-.05em]"
                  data-reveal
                >
                  Organize sua empresa
                  <span class="text-outline-dark">com clareza.</span>
                </h2>

                <div class="shrink-0" data-reveal>
                  <a
                    href="/register"
                    data-link
                    class="group inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-7 pr-3 text-sm font-semibold text-paper transition-colors hover:bg-black sm:text-base"
                  >
                    Criar minha conta
                    <span class="grid h-10 w-10 place-items-center rounded-full bg-paper text-ink transition-transform duration-300 group-hover:rotate-45">
                      <i class="ph ph-arrow-up-right" aria-hidden="true"></i>
                    </span>
                  </a>
                  <p class="mt-3 text-xs text-ink/65">Leva menos de dois minutos para começar.</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <!-- ============================ FOOTER ============================ -->
        <footer class="is-light relative overflow-hidden bg-paper text-ink">
          <div class="mx-auto grid max-w-7xl gap-10 border-t border-ink/10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
            <div class="sm:col-span-2 lg:col-span-2">
              <img
                src="/logo-stockup.svg"
                alt="StockUp"
                width="617"
                height="166"
                class="h-8 w-auto brightness-0"
              />
              <p class="mt-5 max-w-sm text-sm leading-7 text-ink/60">
                Controle de estoque, vendas e indicadores para pequenos negócios.
                Uma solução leve, intuitiva e feita para a rotina real.
              </p>
            </div>

            <div>
              <h2 class="eyebrow text-ink/65">Projeto</h2>
              <nav aria-label="Links do projeto">
                <ul class="mt-5 flex flex-col items-start gap-3 text-sm text-ink/60" role="list">
                  <li>
                    <a
                      href="https://github.com/CrisStacksXp/StockUp-ProaSP15-2026-2Semestre"
                      target="_blank"
                      rel="noreferrer"
                      class="inline-flex items-center gap-2 transition-colors hover:text-ink"
                    >
                      Repositório GitHub <i class="ph ph-arrow-up-right text-xs" aria-hidden="true"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.figma.com/design/NxjxRFNNGmrascRsjAgbH3/Untitled?node-id=1-5&p=f&t=0b31aMWiyL9FBQ1M-0"
                      target="_blank"
                      rel="noreferrer"
                      class="inline-flex items-center gap-2 transition-colors hover:text-ink"
                    >
                      Protótipo no Figma <i class="ph ph-arrow-up-right text-xs" aria-hidden="true"></i>
                    </a>
                  </li>
                  <li>
                    <a href="#sobre" class="transition-colors hover:text-ink">Sobre o projeto</a>
                  </li>
                </ul>
              </nav>
            </div>

            <div>
              <h2 class="eyebrow text-ink/65">Desenvolvedores</h2>
              <ul class="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-ink/60" role="list">
                <li>Cristiano</li>
                <li>Paulo</li>
                <li>Menezes</li>
                <li>Vitória</li>
                <li>Laura</li>
                <li>Lívia</li>
              </ul>
            </div>
          </div>

          <div class="border-t border-ink/10">
            <div class="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-ink/65 sm:flex-row sm:items-center sm:justify-between lg:px-8">
              <p>© 2026 StockUp. Projeto acadêmico — Proa SP.</p>
              <p class="flex items-center gap-2">
                Feito com
                <span class="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-2.5 py-1 text-[10px] font-medium text-ink/60">
                  <i class="ph ph-code text-xs" aria-hidden="true"></i>
                  Vite + Tailwind + GSAP
                </span>
              </p>
            </div>

            <div class="relative h-[13vw] min-h-14 overflow-hidden" aria-hidden="true">
              <p
                class="pointer-events-none absolute inset-x-0 bottom-0 select-none text-center font-display text-[21vw] font-semibold leading-[.7] tracking-[-.07em] text-ink/[.06]"
              >
                STOCKUP
              </p>
            </div>
          </div>
        </footer>
      </div>
    `;
  }

  mount() {
    const root = document.querySelector('#content');
    if (!root) return;

    this.controller = new AbortController();
    const { signal } = this.controller;

    this.setupMenu(root, signal);
    this.setupHeader(root, signal);
    this.setupAnimations(root);
  }

  destroy() {
    this.controller?.abort();
    this.controller = null;

    this.ctx?.revert();
    this.ctx = null;

    document.body.style.overflow = '';
  }

  setupMenu(root, signal) {
    const toggle = root.querySelector('[data-menu-toggle]');
    const panel = root.querySelector('[data-menu]');
    if (!toggle || !panel) return;

    const icon = toggle.querySelector('[data-menu-icon]');

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
      panel.hidden = !open;
      document.body.style.overflow = open ? 'hidden' : '';

      if (icon) {
        icon.className = open ? 'ph ph-x text-xl' : 'ph ph-list text-xl';
        icon.setAttribute('data-menu-icon', '');
      }

      if (open && window.gsap) {
        window.gsap.fromTo(
          panel,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
        );
      }
    };

    toggle.addEventListener(
      'click',
      () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'),
      { signal },
    );

    panel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false), { signal });
    });

    window.addEventListener(
      'keydown',
      (event) => {
        if (event.key === 'Escape') setOpen(false);
      },
      { signal },
    );

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth >= 1024) setOpen(false);
      },
      { signal },
    );
  }

  setupHeader(root, signal) {
    const header = root.querySelector('[data-header]');
    if (!header) return;

    const update = () => {
      header.dataset.scrolled = String(window.scrollY > 24);
    };

    update();
    window.addEventListener('scroll', update, { passive: true, signal });
  }

  setupAnimations(root) {
    const gsap = window.gsap;
    if (!gsap) return;

    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    this.ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({
        defaults: { ease: 'power4.out' },
      });

      heroTimeline
        .from('[data-hero="eyebrow"]', { y: 22, opacity: 0, duration: 0.7 })
        .from(
          '[data-hero="line"]',
          { yPercent: 120, duration: 1.05, stagger: 0.09 },
          '-=.35',
        )
        .from('[data-hero="copy"]', { y: 22, opacity: 0, duration: 0.75 }, '-=.65')
        .from('[data-hero="actions"]', { y: 20, opacity: 0, duration: 0.75 }, '-=.58')
        .from('[data-hero="stats"]', { y: 20, opacity: 0, duration: 0.75 }, '-=.58')
        .from('[data-hero="media"]', { opacity: 0, scale: 0.94, duration: 1.1 }, '-=.9')
        .from('[data-hero="badge"]', { opacity: 0, y: 16, duration: 0.65, stagger: 0.12 }, '-=.55');

      gsap.to('[data-float]', {
        y: -16,
        duration: 3.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });

      if (ScrollTrigger) {
        gsap.to('[data-hero-parallax]', {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: '#inicio',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      const marquee = root.querySelector('[data-marquee]');
      const marqueeGroups = root.querySelectorAll('[data-marquee-group]');
      if (marquee && marqueeGroups.length > 1) {
        // Desloca exatamente uma cópia do grupo: o fim do trilho encontra o início
        // da cópia seguinte, sem lacuna visível em nenhuma largura de tela.
        gsap.to(marquee, {
          xPercent: -100 / marqueeGroups.length,
          duration: 30,
          ease: 'none',
          repeat: -1,
        });
      }

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 42,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: ScrollTrigger
            ? { trigger: element, start: 'top 88%', once: true }
            : undefined,
        });
      });

      gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;

        gsap.from(items, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: ScrollTrigger
            ? { trigger: group, start: 'top 86%', once: true }
            : undefined,
        });
      });

      gsap.utils.toArray('[data-count]').forEach((element) => {
        const target = Number(element.dataset.count);
        if (!Number.isFinite(target)) return;

        if (!ScrollTrigger) {
          element.textContent = String(target);
          return;
        }

        // O valor final já está no HTML (fallback acessível).
        // Zeramos apenas quando a animação está disponível.
        element.textContent = '0';
        const state = { value: 0 };

        ScrollTrigger.create({
          trigger: element,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(state, {
              value: target,
              duration: 1.6,
              ease: 'power2.out',
              onUpdate: () => {
                element.textContent = String(Math.round(state.value));
              },
            });
          },
        });
      });

      if (ScrollTrigger) {
        gsap.from('[data-bar]', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '[data-panel]',
            start: 'top 82%',
            once: true,
          },
        });

        // Recalcula posições depois que as fontes terminam de carregar
        document.fonts?.ready
          .then(() => ScrollTrigger.refresh())
          .catch(() => {});
      }
    }, root);
  }
}
