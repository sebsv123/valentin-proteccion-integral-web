# Runtime de acciones de GitHub

Verificado el 11 de diciembre de 2026 mediante releases oficiales y `action.yml` de las etiquetas: checkout v7.0.1 (20 julio 2026), setup-node v7.2.0 (2 diciembre 2026). Ambas usan `runs.using: node24`; se fijan sus commits completos, sin modificar pasos ni parámetros del workflow. La aplicación ya se ejecutaba con `node-version: 24`, que se conserva.

Fuentes: https://github.com/actions/checkout/releases/tag/v7.0.1 ; https://github.com/actions/setup-node/releases/tag/v7.2.0 ; `action.yml` y README de cada etiqueta. Requisito mínimo de runtime: runner 2.327.1; checkout documenta 2.329.0 para Git autenticado desde una acción Docker. Este workflow usa ubuntu-latest hospedado, no acciones Docker ni runners autogestionados. Se conservan instalación, caché npm, PDF y todas las validaciones. No se habilita allow-unsafe-pr-checkout; los eventos continúan siendo push/pull_request.

La rama de mantenimiento queda excluida del despliegue automático, conservando las demás exclusiones. No hay merge ni despliegue autorizado. Reversión: restaurar únicamente los dos usos anteriores del workflow si VPI decide revertir; no altera aplicación, publicaciones ni manifiestos. Las otras dos PR añaden exclusiones propias en vercel.json: al integrarlas, conservar la unión.
