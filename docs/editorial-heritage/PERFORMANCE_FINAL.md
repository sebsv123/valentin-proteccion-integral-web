# Rendimiento final y atribución por petición

Medición14-12-2026, antes de cualquier publicación autorizada. Código final de contenido y fuentes de B, con A/C preparados; huellas de código del experimento en la evidencia privada. No se instala ninguna plataforma ni dependencia. No se modifica la caché global o de producción.

## Comparación repetida

Mismas muestras que la primera medición: /blog y /blog/donde-consultar-que-incluye-mi-poliza. Main a2b7a9a reconstruido en checkout separado. Índice candidato C+A y artículo candidato B; se añade composición C+A+B para verificar el resultado conjunto. Las mediciones primarias se repiten con idéntico método: Chromium153,390×844/DPR1,CPU×4,sin limitación de red,caché del navegador desactivada,consentimiento rechazado,terceros y escrituras bloqueados. Un calentamiento y tres pasadas por variante; mediana. Se ejecuta sin otras pruebas de navegador ni builds concurrentes. Node26.14.0 es el runtime local de ambas partes, como en la primera medición; CI conserva Node24.

| Muestra | Variante | LCP ms | CLS inicial | TTFB ms | HTML bytes | JS bytes transferidos |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| index | baseline | 304 | 0.000 | 15.4 | 105101 | 521106 |
| index | candidate | 284 | 0.000 | 18.8 | 60936 | 526364 |
| article | baseline | 420 | 0.000 | 8.5 | 28262 | 534667 |
| article | candidate | 444 | 0.000 | 30.1 | 37373 | 472675 |
| combined-index | baseline | 348 | 0.000 | 12.2 | 105101 | 521106 |
| combined-index | candidate | 284 | 0.000 | 26.9 | 59313 | 465021 |
| combined-article | baseline | 236 | 0.000 | 6.9 | 28262 | 534667 |
| combined-article | candidate | 276 | 0.000 | 20.8 | 37363 | 475608 |


El índice C+A transmite menos HTML y añade algo de JS por filtros; la composición con B reduce también el JS observado. El artículo final transmite menos JS, pero más HTML al incluir fuentes y recursos. No se demuestra una mejora uniforme de velocidad: TTFB del artículo es mayor y LCP varía entre pasadas. Las dos muestras repetidas de main también varían, por lo que no se convierten diferencias pequeñas en conclusiones causales.

El contenido del artículo se corrige en esta entrega: cambia tamaño y texto, además del sistema de relacionados. Esta es una comparación de candidatas completas, no una prueba aislada de SSR. CLS inicial0en la muestra no acredita todas las interacciones; no se mide INP de usuarios. Las cifras no son CrUX/RUM ni un despliegue de producción.

## Experimento aislado: force-static frente a force-dynamic

Se reconstruye una copia privada con el mismo código final de artículo, datos, componentes y fuentes, cambiando únicamente force-dynamic a force-static en la ruta ES. Se comprueba GET ordinario y ?partner=blueprint sin ejecutar JavaScript. No se publica esa copia ni se incorpora el cambio a las PR.

- Estático: Cache-Control s-maxage=31536000;19 enlaces internos,0con atribución, incluso en la visita Blueprint; mensaje WhatsApp sin origen.
- Por petición: Cache-Control private,no-cache,no-store,max-age=0,must-revalidate; visitante ordinario sin atribución y referido con19de19enlaces y WhatsApp correctos.
- Por tanto, sustituir la directiva no es una optimización válida: rompe el recorrido real antes de hidratación y sin JavaScript. No se adopta.

Se aíslan tiempos de respuesta con el mismo artículo final, tres pares de calentamiento y30pares en orden alternado, sin navegador concurrente. Son tiempos de loopback hasta cabeceras, con cuerpo consumido, no latencia de CDN.

Mediana TTFB estático: 6.61ms; por petición: 15.30ms. Mediana total: 8.35ms y 23.59ms. La diferencia no predice la penalización real de producción.


## Alternativas evaluadas y decisión

1. **HTML estático y lectura de query solo en cliente:** ahorra renderizado normal, pero inicialmente sirve enlaces sin atribución y falla sin JS o antes de hidratación. No satisface el recorrido.
2. **Caché pública del HTML actual:** no se ha acreditado aislamiento de variantes en la infraestructura. Puede mezclar CTA referido y normal; no se introduce una regla s-maxage/Vary por suposición.
3. **Reescritura a una variante interna estática/dinámica o caché de componentes:** es técnicamente estudiable, pero exige diseñar y verificar claves de caché, rutas, RSC, canonical y navegaciones. No hay una alternativa pequeña ya acreditada en esta arquitectura que preserve primer HTML, ausencia de JS y los101destinos. No se afirma que sea imposible; se pospone un rediseño hasta disponer de necesidad y pruebas en producción.
4. **Trabajo innecesario por petición:** la metadata ES ya reutiliza la imagen local sin buscar en Pexels. Relacionados se preparan en servidor con campos limitados; no se serializa todo el fondo editorial ni se envía al cliente. Los datos públicos permanecen como módulos sin estado personal. Añadir una caché ad hoc de53registros no elimina el renderizado y no se justifica sin perfilado que la sitúe como cuello de botella.

Se conserva el renderizado por petición para resolver el código público de colaborador sin cookies/almacenamiento y mantener todos los enlaces en el HTML correcto. Ningún contenido referido se cachea como general. No se sacrifica seguridad, privacidad o atribución por una cifra local.

## Después de una publicación expresamente autorizada

Registrar ID de despliegue/commit estable, fecha y punto de medición. Repetir las mismas rutas, viewport,CPU,consentimiento,calentamiento y tres pasadas; guardar cabeceras, caché y región de medición. Añadir muestra ordinaria y Blueprint para confirmar aislamiento, sin enviar contactos. Comparar con el baseline de producción tomado antes de la activación, no con loopback como si fueran equivalentes. Consultar datos reales de usuarios solo si existe acceso autorizado y muestra suficiente; mantener separados laboratorio y campo.

No se ejecuta todavía esta comparación sobre una candidata pública porque no hay autorización de publicación. Si TTFB de producción muestra un problema material, proponer un ensayo de variante/caché acotado con contratos de atribución completos antes de adoptar cambios.
