import { LinkComponent } from "./link.js";

export class MenuComponent {
  constructor() {

  }

  render() {

    const testlinks = [
      {
        label: 'Configurações',
        icon: 'ph ph-gear'
      },
      {
        label: 'Meu plano atual',
        icon: 'ph ph-currency-dollar'
      },
      {
        label: 'Tirar dúvidas',
        icon: 'ph ph-headset'
      },
      {
        label: 'LGPD',
        icon: 'ph ph-lock-key'
      },
      { label: 'Sair', 
        icon: 'ph ph-sign-out' 
      }
    ];

    return /*html*/`
        <aside class="z-10 bg-mist-100 flex justify-center items-center flex-col gap-4 w-80 h-screen p-8 border-r border-gray-300 fixed top-0 right-0">

          <h2 class="font-jura text-7xl px-2 py-1">
            Olá
          </h2>
          <span class="font-poppins text-1xl text-gray-400 px-2 py-1"> 
            O que você deseja?
          </span>
          <div class="w-full flex flex-col gap-4 text-sm text-gray-400 ">
            ${testlinks.map(link => new LinkComponent({
              label: link.label,
              href: '#',
              iconRight: link.icon,
              className: 'w-full rounded-full text-base justify-between p-2 [&>i]:bg-obsidian-200 [&>i]:text-white [&>i]:rounded-4xl [&>i]:text-2xl [&>i]:p-2 ',
            }).render()).join('')}
          </div>

        </aside>
      `;
  }
}