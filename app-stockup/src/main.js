import './style.css';

import { Navigation } from './components/navigation.js';

import { Router } from './util/router.util.js';
import { routes } from './util/router/public.routes.js';

// Inicializa a estrutura principal
document.querySelector('#app').innerHTML = /*html*/ `
    <div id="center">

        <div id="content"></div>

    </div>
`;

// Inicializa o roteador
const router = new Router(routes);

router.init();