class Livro{
    constructor(titulo, autor, ano){
       this.titulo = titulo
       this.autor = autor
       this.ano = ano
    }
    exibirDetalhes(){
        return `👀 ${this.titulo} por ${this.autor} ${this.ano}`
    }
}
const Livro1 =  new Livro("titulo01", "autor01", 2000)
console.log(Livro1.exibirDetalhes())


module.exports = Livro