// ============================================
// grafico.js — responsável pelo GRÁFICO
// Usa Chart.js para exibir distribuição
// ============================================

import { pedidos } from "./pedidos.js";

let grafico = null;

export function atualizarGrafico() {
  const ctx = document.getElementById("graficoPedidos");

  if (!ctx) return; // sai se o canvas não existir

  if (grafico) grafico.destroy(); // evita duplicar o gráfico

  grafico = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: ["Pendentes", "Enviados", "Cancelados"],
      datasets: [
        {
          data: [
            pedidos.filter((p) => p.statusPedido === "pendente").length,
            pedidos.filter((p) => p.statusPedido === "enviado").length,
            pedidos.filter((p) => p.statusPedido === "cancelado").length,
          ],
          backgroundColor: ["#fef3c7", "#d1fae5", "#fee2e2"],
          borderColor: ["#92400e", "#065f46", "#991b1b"],
          borderWidth: 1,
        },
      ],
    },
    options: {
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  });
}