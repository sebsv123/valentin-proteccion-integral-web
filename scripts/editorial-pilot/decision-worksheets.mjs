/** Topic-specific page two; the shared generator owns fonts, G2, A4 and PDF output. */
export function decisionWorksheet(id, post, locale, esc) {
  const en = locale === 'en';
  const rows =
    id === 'copays'
      ? en
        ? [
            'Annual premium and comparison period',
            'Expected eligible charges',
            'Applicable individual cap',
            'Costs outside the cap',
            'Comparable total',
          ]
        : [
            'Prima anual y periodo comparable',
            'Copagos elegibles previstos',
            'Tope individual aplicable',
            'Gastos fuera del tope',
            'Total comparable',
          ]
      : id === 'life'
        ? en
          ? [
              'Monthly shortfall / years',
              'Debts / education / adaptation',
              'Assigned liquid savings',
              'Unrestricted / loan-linked cover',
              'Gross need / resources / gap',
            ]
          : [
              'Déficit mensual / años',
              'Deuda / educación / adaptación',
              'Ahorros líquidos asignados',
              'Capital libre / vinculado al préstamo',
              'Necesidad bruta / recursos / brecha',
            ]
        : en
          ? [
              'Authorisation and procedure',
              'Authorisation expiry',
              'Insurance period ends',
              'Certificate: people and period',
              'Next confirmed action',
            ]
          : [
              'Autorización y procedimiento',
              'Vencimiento de autorización',
              'Final del periodo de seguro',
              'Certificado: personas y periodo',
              'Próxima acción confirmada',
            ];
  const reminder =
    id === 'copays'
      ? en
        ? 'Per person: premium + minimum of eligible charges and cap (if any) + outside costs. Caps are individual. Compare equivalent cover. Hypothetical costs are not a quote.'
        : 'Por persona: prima + mínimo de copagos elegibles y tope (si existe) + gastos externos. Los topes son individuales. Compara coberturas equivalentes. Los ejemplos no son ofertas.'
      : id === 'life'
        ? en
          ? 'Remove repayments from the shortfall if their debt will be cleared. Loan-linked cover offsets only included debt, up to its balance. No investment returns assumed; death cover is not incapacity cover.'
          : 'Retira del déficit las cuotas de deuda que cancelarás. El capital vinculado compensa solo deuda incluida, hasta su saldo. Sin rendimientos supuestos; fallecimiento no equivale a incapacidad.'
        : en
          ? '90/60-day preparation reminders are recommendations, not legal duties. Verify calendar-month notice and the competent administrative route. Confirm replacement cover before cancellation.'
          : 'Los recordatorios de preparación de 90/60 días no son obligaciones legales. Verifica el aviso por meses civiles y el trámite competente. Confirma la cobertura alternativa antes de cancelar.';
  return `<h2>${en ? 'A worksheet for your own figures' : 'Una hoja para tus propios datos'}</h2><table><tr><th>${en ? 'Check' : 'Comprobación'}</th><th>${en ? 'Your notes' : 'Tus notas'}</th></tr>${rows.map((row) => `<tr><td>${esc(row)}</td><td style="width:45%"></td></tr>`).join('')}</table><p>${esc(reminder)}</p><h2>${en ? 'Questions to ask' : 'Preguntas para consultar'}</h2><ul>${post.copyQuestions.map((q) => `<li>${esc(q)}</li>`).join('')}</ul><h2>${en ? 'Next step to confirm in writing' : 'Próximo paso que debo confirmar por escrito'}</h2><div class="writing"></div>`;
}
