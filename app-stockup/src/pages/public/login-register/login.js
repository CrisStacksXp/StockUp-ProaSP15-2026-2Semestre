import { TextBoxComponent } from '../../../components/text-box.component.js';
import { ButtonComponent } from '../../../components/button.component.js';
import { LoginRegisterContainer } from './login-register-container.js';
import { authservice } from '../../../services/auth.services.js';
import { mountAuthForm } from '../../../util/auth-form.util.js';
export class Login {
    render() {
        const fields = [
            new TextBoxComponent({
                type: 'email',
                name: 'email',
                label: 'E-mail',
                placeholder: 'Digite seu e-mail',
                required: true,
                className: 'control-3d ',
                iconRight: 'ph ph-paper-plane-tilt p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render(),
            new TextBoxComponent({
                type: 'password',
                name: 'password',
                label: 'Senha',
                placeholder: 'Digite sua senha',
                required: true,
                className: 'control-3d ',
                iconRight: 'ph ph-keyhole p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render(),
        ].join('');

        const submit = new ButtonComponent({
            type: 'submit',
            label: 'Entrar',
            fullWidth: true,
            className: 'mt-2 flex justify-center gap-2',
            iconRight: 'ph ph-arrow-right',
        }).render();

        return new LoginRegisterContainer({
            title: 'Entrar no StockUp',
            subtitle: 'Acesse seu painel para acompanhar estoque e vendas.',
            content: /*html*/ `
                <form data-auth="login" class="flex flex-col gap-4">
                    <p data-auth-error class="hidden rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500" role="alert"></p>
                    ${fields}
                    ${submit}
                </form>
            `,
            footer: /*html*/ `
                Ainda não tem conta?
                <a href="/register" data-link class="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
                    Criar conta
                </a>
            `,
        }).render();
        }
        //literalmente copiei e coleikkkk
        mount(root = document) {
        return mountAuthForm(root, 'form[data-auth="login"]', 
            async(values) => { 
                const email = (values.email ?? '').trim()
                const password = values.password ?? ''
                const { error } = await authservice.login(email, password,);
                if (error) return error;
                return null
            });
        }
    
    }

