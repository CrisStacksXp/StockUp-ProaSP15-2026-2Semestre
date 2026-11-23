import {TextBoxComponent} from '../../components/text-box.js'
import {ButtonComponent} from '../../components/button.js'
export class Login {
   constructor() {

   }

   render() {
      return /*html*/`
      <main class="px-2 py-1">
      
         <section>
            ${new TextBoxComponent({
               type: 'email',
               placeholder: 'Digite seu e-mail',
               className: 'control-3d outline-none',
               iconRight: 'ph ph-paper-plane-tilt p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render()}
            ${new TextBoxComponent({
               type: 'password',
               placeholder: 'Digite sua senha',
               className: 'control-3d outline-none',
               iconRight: 'ph ph-keyhole  p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render()}
            ${new ButtonComponent({
               type: 'submit',
               label: 'Entrar',
               className: 'control-3d flex gap-2',
               iconRight: 'ph ph-keyhole  p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render()}
         </section>
      </main>
      `;
   }
}