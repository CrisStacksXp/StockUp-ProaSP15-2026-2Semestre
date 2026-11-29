export function mountAuthForm(root, selector, onSubmit) {
  const form = root.querySelector(selector);

  //se ele n achar o form, ele vai retorna uma funcao vazia
  if (!form) return () => {};


  //isso aqui vai pegar as mensagens de erro e o botao de enviar
  const errorBox = form.querySelector('[data-auth-error]');
  const submitBtn = form.querySelector('button[type="submit"]');

    // isso aqui foi 
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (errorBox) {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }
    if (submitBtn) submitBtn.disabled = true;

    //essa const vai pegar todos os inputs que tenham o atributo "name" email e etc
    //e transforma em um objeto 
    const values = Object.fromEntries(new FormData(form).entries());

    try {
        //Isso vai chamar a funcao e passa os valores e vai esperar o firebase 
      const errorMessage = await onSubmit(values);
        //Se o authService desenvolveu um erro ele vai aparecer na tela
      if (errorMessage && errorBox) {
        errorBox.textContent = errorMessage;
        errorBox.classList.remove('hidden');
      }
    } catch (error) {
        //Se acontecer um erro na Rede, vai mostrar na tela
      if (errorBox) {
        errorBox.textContent =
          error instanceof Error
            ? error.message
            : 'Ocorreu um erro inesperado. Tente novamente.';
        errorBox.classList.remove('hidden');
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  };

  form.addEventListener('submit', handleSubmit);

  return () => form.removeEventListener('submit', handleSubmit);
}