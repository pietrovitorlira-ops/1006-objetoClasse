//IMPORTS
const Usuario = require('./usuario')
const Livro = require('./livro')
const Biblioteca = require('./biblioteca')

//Usuario
const usuario1 = new Usuario("Pietro", 44, "Aluno")

//livro
const livro1 = new Livro("titulo01", "autor01", 2000)

//BIBLIOTECA
const Biblioteca1 = new Biblioteca("Biblioteca Central")

//ADD LIVRO
Biblioteca.AdicionarLivro(livro1)

//INFO USUARIO
console.log(usuario1.exibirInfo())

Biblioteca.listarLivro()