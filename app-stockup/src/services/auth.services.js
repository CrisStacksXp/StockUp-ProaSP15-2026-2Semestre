import{
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    
}from "firebase/auth";
import {auth} from "./firebase.service.js";


//auto-explicado, sao os erros que o firebase retorna, so que traduzidos
function brErros(tipo){
    const Erros = {
        "auth/invalid-email": "E-mail invalido",
        "auth/user-not-found": "Usuario nao encontrado",
        "auth/wrong-password": "Senha incorreta",
        "auth/email-already-in-use": "E-mail ja cadastrado",
        "auth/weak-password": "Senha fraca, precisa do minimo 6 letras"
    };
    return Erros[tipo] || "Ocorreu um erro desconhecido";
}


// Ja que era para fazer por classe, mas da para fazer com funcao(beeem mais simples)
// o codigo abaixo foi uma tentativa XD, Só que o await nao funciona sem a funcao ser async
//export class AuthService{
//    async function registro(email, password){
//        try{await createUserWithEmailandPassword(auth, email, password)}
//    }catch (error){return brErros(error.code)};
//}

export class AuthService{
    async registro(email, password, name = "") {
        try{
            const { user } = await createUserWithEmailAndPassword(auth, email, password);
            if (name){ 
                await updateProfile(user, { displayName : name})
            }
            return { user, error: null };
        }catch (error) {
        return {user: null, error: brErros(error.code)};
    }
    } 
    async login(email, password){
        try{
            const { user } = await signInWithEmailAndPassword(auth, email, password);
            return {user: null, error: brErros(error.code)};
        }catch (error){
        return {user: null, error: brErros(error.code)}
    }
    }
    async logout(){
        try{
            await signOut(auth);
            return {error: null};
        }catch(error){
            return {error: "Erro ao sair da conta"}
        }
    }    


    callback(fn) { 
        return onAuthStateChanged (auth, fn);
    }
}

export const authservice = new AuthService();