const { createApp } = Vue;

const componentBotao = {
    template: '<button @click=alerta()> {{mensagem}} </button>',
    methods: {
        alerta(){
            alert('O botão foi clicado')
        }
    },
    props: {
        mensagem:{
            type: String,
            default: 'Olá, Mundo!'
        }
    }
}
const app = createApp({
    components:{
        'botao-clique': componentBotao,
    },
    data() {
        return{
            numero: 0,
            resultadoSoma: 0,
            itens: [
                {nome: 'item 1', preco: 10},
                {nome: 'item 2', preco: 20},
                {nome: 'item 3', preco: 30},
                {nome: 'item 4', preco: 30},
                {nome: 'item 5', preco: 30},
                {nome: 'item 6', preco: 30},
                {nome: 'item 7', preco: 30},
                {nome: 'item 8', preco: 30},
                {nome: 'item 9', preco: 30},
                {nome: 'item 10', preco: 30},
                {nome: 'item 11', preco: 30},
                {nome: 'item 12', preco: 30},
                {nome: 'item 13', preco: 30},
                {nome: 'item 14', preco: 30},
                {nome: 'item 15', preco: 30},
                {nome: 'item 16', preco: 30},
                {nome: 'item 17', preco: 30},
                {nome: 'item 18', preco: 30},
                {nome: 'item 19', preco: 30},
                {nome: 'item 20', preco: 30}
                
            ]
        }
    },
    methods: {
        somar(){
            this.resultadoSoma += this.numero;
            this.numero = 0
        }
    }
}).mount('#app');
