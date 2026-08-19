import axios from "axios";

const api = axios.create({
    baseURL: 'https://blogpessoal-9z3f.onrender.com'
})

// Criar funções para enviar requisições ao backend
// 1. Função Cadastrar usuário:
export const cadastrarUsuario = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}
// A função setDados vai atualizar o meu estado com os dados recebidos da api (ou seja, o ID - que vem da api e não é o usuário que escreve)
// .data é o corpo da resposta

// 2. Função Autenticar usuário:
export const login = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}