# Archivos de la integración

Base: `c0a1f7d48046224a17d863cd978ea375930f8300` (`origin/main` y producción antes de la intervención).

- `.github/workflows/ci.yml`
- `app/[locale]/contact/page.tsx`
- `app/contacto/page.tsx`
- `app/extranjeros/page.tsx`
- `app/gracias/GraciasClientPage.tsx`
- `app/gracias/page.tsx`
- `components/adeslas-agent-link.tsx`
- `components/blog-article.tsx`
- `components/blog-index.tsx`
- `components/editorial-pilot/fifth-contact.tsx`
- `components/editorial-pilot/practical-tool.tsx`
- `components/editorial-pilot/sixth-contact.tsx`
- `components/email-contact.tsx`
- `components/faq-accordion.tsx`
- `components/footer.tsx`
- `components/lead-form.tsx`
- `components/reviewed-legacy-article.tsx`
- `components/sticky-whatsapp.tsx`
- `components/visa-health-knowledge-page.tsx`
- `components/vpi-navigation.tsx`
- `lib/blueprint-referral.ts`
- `lib/editorial-pilot/fourth-contact.ts`
- `lib/editorial-pilot/page.tsx`
- `lib/email-contact.ts`
- `lib/foreigners-intake.ts`
- `lib/server/lead-email-schemas.ts`
- `lib/tools-centre/page.tsx`
- `package.json`
- `public/partners/Gottalovespain_logo_pack-05.svg`
- `scripts/gottalovespain-mail-harness.ts`
- `scripts/gottalovespain-mail.test.ts`
- `scripts/gottalovespain-referral.test.ts`
- `scripts/review-gottalovespain.mjs`
- `scripts/validate-gottalovespain-forms.mjs`
- `scripts/validate-gottalovespain-rendered.mjs`

Además, `docs/gottalovespain/` contiene este listado, informe, resultados JSON y capturas de la integración. Sin CSS nuevo ni modificado; sin dependencias, variables de entorno ni configuración SMTP nuevas.

- `.gitattributes`: reconoce CRLF únicamente en el SVG oficial para conservar el original y superar la comprobación de whitespace.

- `scripts/editorial-pilot/sixth-preservation.json`: actualiza únicamente el hash de `lib/blueprint-referral.ts`, ampliado por esta integración autorizada; conserva todos los demás hashes.
