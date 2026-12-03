export function initThemeToggle() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    window.toggleTheme = (event) => {
        const isDark = document.documentElement.classList.contains('dark');
        const willBeDark = !isDark;
        
        const button = event.currentTarget;
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        const endRadius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        if (!document.startViewTransition || prefersReducedMotion) {
            applyThemeToggle(willBeDark);
            return;
        }

        const transition = document.startViewTransition(() => {
            applyThemeToggle(willBeDark);
        });

        transition.ready.then(() => {
            const clipPath = [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`
            ];

            document.documentElement.animate(
                {
                    clipPath: willBeDark ? clipPath : [...clipPath].reverse(),
                    filter: willBeDark 
                        ? ['blur(12px)', 'blur(0px)'] 
                        : ['blur(0px)', 'blur(12px)']
                },
                {
                    duration: 500,
                    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
                    pseudoElement: willBeDark 
                        ? '::view-transition-new(root)' 
                        : '::view-transition-old(root)'
                }
            );
        });
    };
}

function applyThemeToggle(makeDark) {
    if (makeDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }

    // Permite que componentes (ex.: gráficos) reajam à troca de tema.
    window.dispatchEvent(new CustomEvent('stockup:themechange', {
        detail: { theme: makeDark ? 'dark' : 'light' },
    }));
}