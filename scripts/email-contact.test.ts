import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEmailHref,
  corporateEmail,
  emailContextForPath,
} from '../lib/email-contact.ts';
for (const locale of ['es', 'en'] as const)
  for (const context of [
    'general',
    'insurance',
    'education',
    'business',
    'home',
  ] as const)
    for (const partner of [
      undefined,
      'blueprint',
      'arbitrary-person@example.org',
    ])
      test(`${locale}/${context}/${partner ?? 'normal'}`, () => {
        const u = new URL(buildEmailHref(locale, context, partner));
        assert.equal(u.protocol, 'mailto:');
        assert.equal(u.pathname, corporateEmail);
        assert(u.searchParams.get('subject')?.startsWith('VPI · '));
        assert.equal(u.searchParams.has('body'), partner === 'blueprint');
        if (partner === 'blueprint')
          assert(u.searchParams.get('body')?.includes('Blueprint Spain'));
        assert(!u.href.includes('arbitrary-person'));
        assert(!u.href.includes('bcc='));
        assert(!u.href.includes('cc='));
      });
for (const [path, want] of [
  ['/empresas/salud', 'business'],
  ['/en/insurance/home', 'home'],
  ['/blog/que-estudiar-en-espana-extranjeros', 'education'],
  ['/en/foreigners', 'insurance'],
  ['/contacto', 'general'],
  ['/en/contact', 'general'],
] as const)
  test(`context ${path}`, () => assert.equal(emailContextForPath(path), want));
