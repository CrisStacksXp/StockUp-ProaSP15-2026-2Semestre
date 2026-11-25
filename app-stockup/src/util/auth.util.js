/**
 * Sessão de demonstração do StockUp.
 * Não há backend neste projeto acadêmico: o "login" apenas registra uma sessão
 * local para que o roteador possa proteger as rotas do painel.
 */

const SESSION_KEY = 'stockup:session';

export function getSession() {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function isAuthenticated() {
    return Boolean(getSession());
}

export function signIn(user = {}) {
    const session = {
        user,
        signedInAt: new Date().toISOString(),
    };

    try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
        // Modo privado / storage bloqueado: a sessão dura apenas nesta página.
    }

    return session;
}

export function signOut() {
    try {
        localStorage.removeItem(SESSION_KEY);
    } catch {
        // Nada a fazer se o storage estiver indisponível.
    }
}
