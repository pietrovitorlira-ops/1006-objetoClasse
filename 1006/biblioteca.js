const Livro = require("./livro")

class Biblioteca{
constructor(nome){
    this.nome = nome
    this.livros = []
}
AdicionarLivro(Livro){
    this.livros.push(Livro)
    console.log(`livo adicionado`)
}
ListarLivros(){
    console.log(Livro)
}
}
const Biblioteca1 = new Biblioteca("Biblioteca Central")
Biblioteca1.AdicionarLivro("livro01")
Biblioteca1.AdicionarLivro("livro01")
Biblioteca1.ListarLivros()

module.exports = Biblioteca