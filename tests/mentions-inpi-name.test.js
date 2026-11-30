const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const OFFICIAL = 'Demonchaux--Acker Enzo, Romain, Marcel';

describe('Mentions légales — nom INPI', () => {
  it('affiche le nom officiel à double tiret (aligné TikTok / INPI)', () => {
    const html = fs.readFileSync(path.join(__dirname, '../public/mentions/index.html'), 'utf8');
    assert.match(html, new RegExp(OFFICIAL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.equal((html.match(/Demonchaux--Acker/g) || []).length >= 2, true);
    assert.doesNotMatch(html, />Enzo Demonchaux-Acker</);
  });
});
