//Quero que o javascript no lado do cliente
//rode apenas quando a página carregar totalmente
document.addEventListener("DOMContentLoaded", () => {
  async function fetchLivros() {
    try {
      //Pegando o elemento html que possui o id books-container
      //dentro deste container que irão aparecer os livros
      const livros_container = document.getElementById("books-container");
      const resposta_API = await fetch("/api/livros");
      const livros = await resposta_API.json();

      livros.forEach((livro) => {
        //criando um elemento div no html
        //e adicionando uma classe nesse elemento
        const card = document.createElement("div");
        card.className = "book-card";

        card.innerHTML = `
                <img src="${livro.imagem}" alt="capa do livro ${livro.titulo}">
                <h3> ${livro.titulo} </h3>
                <p> Autor: ${livro.autor} </p>
            `;

        //adicionando esse elemento na minha página html
        livros_container.appendChild(card);
      });
    } catch (error) {
      console.error("Erro ao buscar pokémon: ", error);
      livros_container.innerHTML = `<p> Não foi possível carregar os livros. </p>`;
    }
  }
  fetchLivros();
});
