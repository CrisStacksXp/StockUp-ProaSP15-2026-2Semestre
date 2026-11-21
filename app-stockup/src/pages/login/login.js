import {MenuComponent} from '../../components/menu.js';

export class Login {
   constructor() {

   }

   render() {
      return /*html*/`
      <h1 class="px-2 py-1">
         Login Page work!
         ${new MenuComponent().render()}
      </h1>
      `;
   }
}