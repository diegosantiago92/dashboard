// ============================================
// pedidos.js — responsável pelos DADOS
// Não sabe nada sobre interface ou HTML
// ============================================

export let pedidos = [];

// Carrega pedidos salvos no localStorage ao iniciar
const dados = localStorage.getItem("pedidos");
if (dados) {
  pedidos = JSON.parse(dados);
}

export function adicionarPedido(pedido) {
  pedidos.push(pedido);
  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

export function excluirPedido(id) {
  if (confirm("Tem certeza que deseja excluir o pedido?")) {
    pedidos = pedidos.filter((p) => p.id !== id);
    localStorage.setItem("pedidos", JSON.stringify(pedidos));
    return true; // avisa que excluiu com sucesso
  }
  return false; // usuário cancelou
}

export function atualizarPedido(id, dados) {
  pedidos = pedidos.map((p) => (p.id === id ? { ...p, ...dados } : p));
  localStorage.setItem("pedidos", JSON.stringify(pedidos));
}

export function buscarPedido(id) {
  return pedidos.find((p) => p.id === id);
}