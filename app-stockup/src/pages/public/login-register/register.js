import { TextBoxComponent } from '../../../components/text-box.component.js';
import { ButtonComponent } from '../../../components/button.component.js';
import { LoginRegisterContainer } from './login-register-container.js';
import { authservice, AuthService } from '../../services/auth.services.js';
import { mountAuthForm } from '../../util/auth-form.util.js';
export class Register {
    render() {
        const fields = [
            new TextBoxComponent({
                type: 'text',
                name: 'name',
                label: 'Nome',
                placeholder: 'Como devemos te chamar?',
                required: true,
                className: 'control-3d outline-none',
                iconRight: 'ph ph-user p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render(),
            new TextBoxComponent({
                type: 'email',
                name: 'email',
                label: 'E-mail',
                placeholder: 'Digite seu e-mail',
                required: true,
                className: 'control-3d outline-none',
                iconRight: 'ph ph-paper-plane-tilt p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render(),
            new TextBoxComponent({
                type: 'password',
                name: 'password',
                label: 'Senha',
                placeholder: 'Crie uma senha',
                required: true,
                className: 'control-3d outline-none',
                iconRight: 'ph ph-keyhole p-2 bg-obsidian-300 text-mist-100 rounded-full',
            }).render(),
        ].join('');

        const submit = new ButtonComponent({
            type: 'submit',
            label: 'Criar conta e entrar',
            fullWidth: true,
            className: 'mt-2 flex justify-center gap-2',
            iconRight: 'ph ph-arrow-right',
        }).render();

        return new LoginRegisterContainer({
            title: 'Criar sua conta',
            subtitle: 'Comece a organizar seu estoque em poucos minutos.',
            content: /*html*/ `
                <form data-auth="register" class="flex flex-col gap-4">
                    ${fields}
                    ${submit}
                </form>
            `,
            footer: /*html*/ `
                Já tem conta?
                <a href="/login" data-link class="font-semibold text-emerald-600 hover:underline dark:text-emerald-400">
                    Entrar
                </a>
            `,
        }).render();
    }

    //seguindo a logica do to-do-list
    // entao ficaria assim 
    // eu n lembro se era dashboard n(spoiler n era dashboard)
    mount(root = document){
        return mountAuthForm(root, 'form[data-auth="register"]', 
            async(values) => { 
                const name = (values.name ?? '').trim()
                const email = (values.email ?? '').trim()
                const password = values.password ?? ''
                const { error } = await authservice.registro(email, password, name);
                if (error) return error;
                //esse this podemos tirar em updates futuras, já la na router.util deixa sincronizado
                this.navigate('/app');
                return null
            });
        }
}