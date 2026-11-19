export class Dashboard {
    constructor() {

    }

    render() {
    return /*html*/`
        <main class="bg-mist-100 p-6">
            <h1 class="text-3xl font-bold">
                Dashboard
            </h1>

            <p>
                Bem-vindo ao StockUp!
            </p>

            <button class="control-3d cursor-pointer">
                Click-me
            </button>

            <input type="text" name="" id="" class="control-3d" placeholder="Digite algo..." />
              <a class="control-3d text-gray-400">
              <i class="ph ph-house-line text-2xl"></i>

              Tag ancora
              
              </a>

        </main>
    `;
    }
}