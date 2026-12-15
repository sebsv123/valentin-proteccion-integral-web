/** Localized paper companion; no prices, personal identifiers or official benefit calculation. */
export function sixthWorksheet(id, post, locale, esc) {
  const en = locale === "en";
  const rows =
    id === "income"
      ? en
        ? [
            "Normal monthly net contribution (context only)",
            "Monthly household essentials",
            "Continuing monthly business costs",
            "Other monthly income that continues",
            "Public/private benefit: own estimate",
            "Accrual start / first receipt / cycle",
            "Interruption days / earmarked reserve",
          ]
        : [
            "Aportación neta mensual habitual (solo contexto)",
            "Gastos mensuales esenciales del hogar",
            "Gastos mensuales del negocio que continúan",
            "Otros ingresos mensuales que permanecen",
            "Prestación pública/privada: estimación propia",
            "Inicio de devengo / primer cobro / frecuencia",
            "Días de interrupción / reserva destinada",
          ]
      : post.checklist.map((item) => item.title);
  return `<h2>${en ? "Your working record" : "Tu hoja de trabajo"}</h2><table><tr><th>${en ? "Item to check" : "Comprobación"}</th><th>${en ? "Confirmed / amount" : "Confirmado / importe"}</th><th>${en ? "Outstanding" : "Pendiente"}</th></tr>${rows.map((r) => `<tr><td>${esc(r)}</td><td>&nbsp;</td><td></td></tr>`).join("")}</table>${id === "income" ? `<p>${en ? "Using a stated 30-day-month convention: essential expenses = (household + continuing business costs) × days / 30. Subtract other receipts and benefits actually received; then apply only the reserve earmarked for this scenario. Check the peak cash shortfall before receipts, not only the final balance. Do not add lost net income to those expenses." : "Con una convención explícita de mes de 30 días: gastos esenciales = (hogar + negocio que continúa) × días / 30. Resta otros ingresos y prestaciones efectivamente cobrados; después aplica solo la reserva destinada al escenario. Comprueba el máximo déficit antes de los cobros, no solo el saldo final. No sumes el ingreso neto perdido a esos gastos."}</p>` : ""}<h2>${en ? "Questions for your adviser" : "Preguntas para el asesor"}</h2><ul>${post.copyQuestions
    .slice(0, 4)
    .map((q) => `<li>${esc(q)}</li>`)
    .join("")}</ul><p>${esc(post.note)}</p>`;
}
