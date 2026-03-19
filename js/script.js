// ============================================
// script.js — arquivo PRINCIPAL
// Coordena tudo: eventos, fluxo da aplicação
// ============================================

import { pedidos, adicionarPedido, excluirPedido, atualizarPedido, buscarPedido } from "./pedidos.js";
import { renderizarTabela, atualizarMetricas, mostrarNotificacao } from "./ui.js";
import { atualizarGrafico } from "./grafico.js";

const form = document.getElementById("formPedido");
let pedidoEditandoId = null;

// ============================================
// RENDER — atualiza tudo na tela
// ============================================
function render() {
  renderizarTabela();
  atualizarMetricas();
  atualizarGrafico();
}

// ============================================
// SUBMIT DO FORMULÁRIO
// ============================================
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const cliente = document.getElementById("cliente").value;
  const produto = document.getElementById("produto").value;
  const valor = parseFloat(document.getElementById("valor").value);
  const statusPedido = document.getElementById("statusPedido").value;

  if (!cliente || !produto || !valor) {
    mostrarNotificacao("Preencha todos os campos!", "erro");
    return;
  }

  if (pedidoEditandoId !== null) {
    // modo edição — atualiza pedido existente
    atualizarPedido(pedidoEditandoId, { cliente, produto, valor, statusPedido });
    pedidoEditandoId = null;
    mostrarNotificacao("Pedido atualizado!", "sucesso");
  } else {
    // modo criação — cria pedido novo
    const pedido = { id: Date.now(), cliente, produto, valor, statusPedido };
    adicionarPedido(pedido);
    mostrarNotificacao("Pedido salvo com sucesso!", "sucesso");
  }

  form.classList.add("hidden");
  form.reset();
  render();
});

// ============================================
// DELEGAÇÃO DE EVENTOS DA TABELA
// Resolve o problema do onclick com modules!
// ============================================
document.getElementById("listaPedidos").addEventListener("click", function (e) {
  // clicou no botão Excluir
  if (e.target.classList.contains("btn-excluir")) {
    const id = Number(e.target.dataset.id);
    if (excluirPedido(id)) render();
  }

  // clicou no botão Editar
  if (e.target.classList.contains("btn-editar")) {
    const id = Number(e.target.dataset.id);
    const pedido = buscarPedido(id);

    document.getElementById("cliente").value = pedido.cliente;
    document.getElementById("produto").value = pedido.produto;
    document.getElementById("valor").value = pedido.valor;
    document.getElementById("statusPedido").value = pedido.statusPedido;

    pedidoEditandoId = id;
    form.classList.remove("hidden");
  }
});

// ============================================
// FILTRO POR STATUS
// ============================================
document.querySelectorAll(".filtros button").forEach((btn) => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".filtros button").forEach((b) => b.classList.remove("ativo"));
    this.classList.add("ativo");

    const status = this.dataset.status;
    const filtrados = status === "todos"
      ? pedidos
      : pedidos.filter((p) => p.statusPedido === status);

    renderizarTabela(filtrados);
  });
});

// ============================================
// INIT — inicializa a aplicação
// ============================================
function init() {
  const hamburger = document.getElementById("menuHamburger");
  hamburger.addEventListener("click", function () {
    document.querySelector("aside").classList.toggle("aberto");
  });

  const botao = document.getElementById("novoPedido");
  botao.addEventListener("click", function () {
    pedidoEditandoId = null; // garante modo criação ao abrir
    form.classList.toggle("hidden");
    form.reset();
  });

  render();
}

init();