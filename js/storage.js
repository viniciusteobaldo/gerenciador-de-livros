const STORAGE_KEY = "bibliotecaLivros";

// Buscar todos os livros
export function getLivros() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Salvar lista completa
export function saveLivros(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

// Adicionar novo livro
export function addLivro(livro) {
  const lista = getLivros();
  lista.push(livro);
  saveLivros(lista);
}

// Atualizar livro
export function updateLivro(id, dadosAtualizados) {
  const lista = getLivros();
  const index = lista.findIndex(l => l.id === id);
  if (index !== -1) {
    lista[index] = { ...lista[index], ...dadosAtualizados };
    saveLivros(lista);
  }
}

// Remover livro
export function deleteLivro(id) {
  const lista = getLivros().filter(l => l.id !== id);
  saveLivros(lista);
}
