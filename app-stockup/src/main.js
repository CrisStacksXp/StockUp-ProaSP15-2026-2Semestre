import './style.css';

import { Navigation } from './components/navigation.js';

import { Router } from './util/router/router.js';
import { routes } from './util/router/router-init.js';

// Inicializa a estrutura principal
document.querySelector('#app').innerHTML = `
    <section id="center">

        ${new Navigation(routes).render()}

        <div id="content"></div>

    </section>
`;

// Inicializa o roteador
const router = new Router(routes);

router.init();