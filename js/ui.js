// ============================================
// ui.js — responsável pela INTERFACE
// Renderiza tabela, métricas e notificações
// ============================================

import { pedidos } from "./pedidos.js";

export function renderizarTabela(lista = pedidos) {
  const tabela = document.getElementById("listaPedidos");
  let html = "";

  lista.forEach((pedido) => {
    html += `
      <tr>
        <td>${pedido.cliente}</td>
        <td>${pedido.produto}</td>
        <td>${pedido.valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
        <td><span class="status-${pedido.statusPedido}">${pedido.statusPedido}</span></td>
        <td>
          <button class="btn-editar" data-id="${pedido.id}">Editar</button>
          <button class="btn-excluir" data-id="${pedido.id}">Excluir</button>
        </td>
      </tr>
    `;
  });

  tabela.innerHTML = html;
}

export function atualizarMetricas() {
  const total = pedidos.length;
  const pendentes = pedidos.filter((p) => p.statusPedido === "pendente").length;
  const enviados = pedidos.filter((p) => p.statusPedido === "enviado").length;
  const cancelados = pedidos.filter((p) => p.statusPedido === "cancelado").length;

  document.getElementById("totalPedidos").innerText = total;
  document.getElementById("pendentes").innerText = pendentes;
  document.getElementById("enviados").innerText = enviados;
  document.getElementById("cancelados").innerText = cancelados;
}

export function mostrarNotificacao(mensagem, tipo) {
  const notificacao = document.getElementById("notificacao");
  notificacao.textContent = mensagem;
  notificacao.className = tipo;

  setTimeout(function () {
    notificacao.className = "hidden";
  }, 3000);
}