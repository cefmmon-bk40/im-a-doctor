import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PAGE_TITLE,
  generateMetadata,
  injectHtmlMetadata,
} from './metadata';

test('generateMetadata returns dynamic clinic title and og:title when searchParams.clinic is provided', () => {
  const meta = generateMetadata({
    searchParams: { clinic: 'Cabinet Azur' },
  });
  assert.equal(meta.title, 'Cabinet Azur — Prise de Rendez-vous en Ligne');
  assert.equal(
    meta.openGraph.title,
    'Cabinet Azur — Prise de Rendez-vous en Ligne'
  );
});

test('generateMetadata falls back cleanly when clinic param is absent or blank', () => {
  const emptyMeta = generateMetadata({ searchParams: {} });
  assert.equal(emptyMeta.title, DEFAULT_PAGE_TITLE);
  assert.equal(
    emptyMeta.openGraph.title,
    'Prise de Rendez-vous en Ligne — Espace Cabinet Médical'
  );

  const blankMeta = generateMetadata({ searchParams: { clinic: '   ' } });
  assert.equal(
    blankMeta.title,
    'Prise de Rendez-vous en Ligne — Espace Cabinet Médical'
  );

  const arrayMeta = generateMetadata({
    searchParams: { clinic: ['Clinique Atlas', 'Autre'] },
  });
  assert.equal(
    arrayMeta.title,
    'Clinique Atlas — Prise de Rendez-vous en Ligne'
  );
});

test('injectHtmlMetadata replaces title and og:title safely with HTML escaping', () => {
  const baseHtml = `<!doctype html><html><head>
    <title>Prise de Rendez-vous en Ligne — Espace Cabinet Médical</title>
    <meta property="og:title" content="Prise de Rendez-vous en Ligne — Espace Cabinet Médical" />
  </head><body></body></html>`;

  const meta = generateMetadata({
    searchParams: { clinic: 'Dr. "Bensaïd" <Santé>' },
  });
  const injected = injectHtmlMetadata(baseHtml, meta);

  assert.ok(
    injected.includes(
      '<title>Dr. &quot;Bensaïd&quot; &lt;Santé&gt; — Prise de Rendez-vous en Ligne</title>'
    )
  );
  assert.ok(
    injected.includes(
      '<meta property="og:title" content="Dr. &quot;Bensaïd&quot; &lt;Santé&gt; — Prise de Rendez-vous en Ligne" />'
    )
  );
  assert.ok(!injected.includes('<Santé>'));
});
