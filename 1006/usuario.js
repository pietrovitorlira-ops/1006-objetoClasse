class Usuario {


    constructor(nome, idade,tipo){
         this.nome= nome
         this.nome = idade
         this.tipo = tipo
    }
    exibirInfo(){
         return `usuario: ${this.nome} ${this.idade}`
    }
    exibirLivro(){
         return `${this.nome} pegou um livro emprestado`
}
//const Livro1 =  new Livro("titulo01", "autor01", 2000)
//console.log(Livro1.exibirDetalhes())
}
module.exports = Usuario;