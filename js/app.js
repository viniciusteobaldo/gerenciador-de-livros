import { getLivros, addLivro, updateLivro, deleteLivro } from "./storage.js";

// Elementos da interface
const booksGrid = document.querySelector(".books-grid");
const notBooksMsg = document.querySelector(".notBooks");
const btnAddBook = document.getElementById("btnAddBook");
const modal = document.getElementById("addLivro");
const formAddLivro = document.getElementById("formAddLivro");

// Titulo Modal
const tituloModal = document.getElementById("tituloModal")

// Campos Modal
const inputTitulo = document.getElementById("titulo");
const inputAutor = document.getElementById("autor");
const inputImagem = document.getElementById("imagem");
const inputStatus = document.getElementById("status");
const inputAvaliacao = document.getElementById("avaliacao");
const inputComentario = document.getElementById("comentario");

const ratingWrapper = document.getElementById("ratingWrapper");
const btnClearRating = document.getElementById("btnClearRating");
const ratingRadios = document.querySelectorAll('input[name="avaliacao"]');


// Estatísticas
const statTotal = document.querySelectorAll(".stat-number")[0];
const statQueroLer = document.querySelectorAll(".stat-number")[1];
const statLendo = document.querySelectorAll(".stat-number")[2];
const statLidos = document.querySelectorAll(".stat-number")[3];

// Estado interno para saber se é edição
let editandoId = null;


// RENDERIZAR LIVROS
function renderBooks() {
  const livros = getLivros();
  booksGrid.innerHTML = "";

  if (livros.length === 0) {
    notBooksMsg.style.display = "block";
    updateStats();
    return;
  }

  notBooksMsg.style.display = "none";

  livros.forEach(livro => {
    const card = document.createElement("article");
    card.classList.add("book-card");
    card.dataset.id = livro.id;

    card.innerHTML = `
      <div class="book-image">
        <img src="${livro.imagem || 'assets/img/icons/book.svg'}" alt="Capa do livro"  onerror="this.onerror=null; this.src='assets/img/icons/book.svg';">
      </div>

      <div class="book-info">
        <h3 class="book-title">${livro.titulo}</h3>
        <p class="book-author">${livro.autor}</p>

        <div class="description">
          <span class="book-status status-${livro.status}">${livro.status.replace("-", " ")}</span>
          <div class="book-rating">${"★".repeat(livro.avaliacao)}</div>
          <p class="book-description">${livro.comentario || ""}</p>
        </div>
      </div>

      <div class="book-actions">
        <button class="btn-edit" type="button">
        <img src="${'assets/img/icons/pen.svg'}" width='16' alt="">Editar</button>
        <button class="btn-delete" type="button"><img src="${'assets/img/icons/trash.svg'}" width='16' alt="">Excluir</button>
      </div>
    `;

    // Botão editar
    card.querySelector(".btn-edit").addEventListener("click", () => abrirModalEdicao(livro));

    // Botão excluir
    card.querySelector(".btn-delete").addEventListener("click", () => {
      deleteLivro(livro.id);
      renderBooks();
    });

    booksGrid.appendChild(card);
  });

  updateStats();
}

// ATUALIZAR ESTATÍSTICAS
function updateStats() {
  const livros = getLivros();

  statTotal.textContent = livros.length;
  statQueroLer.textContent = livros.filter(l => l.status === "quero-ler").length;
  statLendo.textContent = livros.filter(l => l.status === "lendo").length;
  statLidos.textContent = livros.filter(l => l.status === "lido").length;
}

// MODAL — ADICIONAR LIVRO
btnAddBook.addEventListener("click", () => {
  editandoId = null;
  formAddLivro.reset();
  modal.classList.add("show");
  tituloModal.textContent = 'Adicionar Livro';
});

document.querySelector(".btn-cancelar").addEventListener("click", () => {
  modal.classList.remove("show");
});

// SUBMIT — ADD OU EDITAR
formAddLivro.addEventListener("submit", (e) => {
  e.preventDefault();

  const avaliacaoSelecionada = document.querySelector('input[name="avaliacao"]:checked');

  const livro = {
    id: editandoId ?? Date.now(),
    titulo: inputTitulo.value,
    autor: inputAutor.value,
    imagem: inputImagem.value,
    status: inputStatus.value,
    avaliacao: inputStatus.value === "lido" && avaliacaoSelecionada
      ? Number(avaliacaoSelecionada.value)
      : 0,
    comentario: inputComentario.value.trim()
  };

  if (editandoId) {
    updateLivro(editandoId, livro);
  } else {
    addLivro(livro);
  }

  modal.classList.remove("show");
  renderBooks();
});



// ABRIR MODAL PARA EDIÇÃO
function abrirModalEdicao(livro) {
  tituloModal.textContent = 'Editar Livro';
  editandoId = livro.id;

  inputTitulo.value = livro.titulo;
  inputAutor.value = livro.autor;
  inputImagem.value = livro.imagem;
  inputStatus.value = livro.status;
  inputComentario.value = livro.comentario || "";

  // Marcar estrela
  toggleAvaliacao(livro.status);

  const star = document.querySelector(
    `input[name="avaliacao"][value="${livro.avaliacao}"]`
  );
  if (star) star.checked = true;

  modal.classList.add("show");
}


function toggleAvaliacao(status) {
  if (status === "lido") {
    ratingWrapper.style.display = "flex";
  } else {
    ratingWrapper.style.display = "none";
    limparAvaliacao();
  }
}

function limparAvaliacao() {
  ratingRadios.forEach(radio => radio.checked = false);
}

inputStatus.addEventListener("change", (e) => {
  toggleAvaliacao(e.target.value);
});


btnClearRating.addEventListener("click", () => {
  limparAvaliacao();
});


renderBooks();
