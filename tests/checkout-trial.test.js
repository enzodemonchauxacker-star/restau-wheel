const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

describe('Offre 1 mois gratuit + QR offerts', () => {
  it('passe trial_period_days au Checkout Stripe', () => {
    const server = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
    assert.match(server, /stripeTrialDays/);
    assert.match(server, /trial_period_days/);
    assert.match(server, /STRIPE_TRIAL_DAYS/);
    assert.match(server, /payment_method_collection:\s*'always'/);
  });

  it('expose l’essai dans /api/checkout/config', () => {
    const server = fs.readFileSync(path.join(__dirname, '../server.js'), 'utf8');
    assert.match(server, /trial_days:\s*trialDays/);
    assert.match(server, /qr_included:\s*true/);
  });

  it('affiche mois gratuit et QR illimités sur le site', () => {
    const i18n = fs.readFileSync(path.join(__dirname, '../public/js/i18n.js'), 'utf8');
    assert.match(i18n, /1 mois gratuit/);
    assert.match(i18n, /autant que nécessaire \(5, 100/);
    assert.match(i18n, /1 month free/);
    assert.match(i18n, /as many as you need \(5, 100/);

    const home = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
    assert.match(home, /1 mois gratuit/);
    assert.match(home, /5 tables ou 100/);

    const checkout = fs.readFileSync(path.join(__dirname, '../public/checkout/index.html'), 'utf8');
    assert.match(checkout, /Commencer 1 mois gratuit/);
    assert.match(checkout, /autant que nécessaire/);
  });
});
