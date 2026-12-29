/** engines.test.js — Les moteurs contre les règles et les valeurs du cours. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { DD } = require('./load.js');
const { notation: N, tirage: T, exercices: E } = DD;

test('une question à plusieurs réponses exige toutes les bonnes cases, et elles seules', () => {
  const q = { c: ['a', 'b', 'c'], ok: 2 };
  assert.deepEqual([[1, 0], [0], [0, 1, 2], []].map((x) => N.judge(q, x)), ['juste', 'faux', 'faux', 'vide']);
  assert.equal(N.judge({ c: ['a', 'b'] }, [0]), 'juste');
});

test('un enjeu est matériel dès qu\'un seul axe atteint le seuil', () => {
  assert.equal(N.material(5, 1, 3), true);
  assert.equal(N.material(1, 3, 3), true);
  assert.equal(N.material(2, 2, 3), false);
});

test('ce qui reste à apprendre donne une note de 1 à 4', () => {
  assert.deepEqual([0, 0.1, 1 / 3, 0.5, 2 / 3, 0.9, 1].map(N.level), [1, 2, 2, 3, 3, 4, 4]);
});

test('chaque format de sujet vaut 20 points, et la note va de 0 à 20', () => {
  N.FORMATS.forEach((f) => {
    assert.equal(f.pts.qcm + f.cours * f.pts.cours + f.cas * f.pts.cas, 20, f.id);
    const w = [...Array(f.cours).fill('cours'), ...Array(f.cas).fill('cas')];
    assert.equal(N.total(f, Array(f.qcm).fill('juste'), w.map((kind) => ({ kind, ratio: 1 }))).note, 20);
    assert.equal(N.total(f, Array(f.qcm).fill('vide'), w.map((kind) => ({ kind, ratio: 0 }))).note, 0);
  });
});

test('le tirage est reproductible, sans doublon, et préfère ce qui a le moins servi', () => {
  const qs = Array.from({ length: 30 }, (_, i) => ({ id: 'x' + i, ch: 'c' + (i % 3) }));
  const ids = (seed, used) => T.draw(qs, 9, T.rng(seed), used).map((q) => q.id);
  assert.deepEqual(ids(4), ids(4));
  assert.equal(new Set(ids(4)).size, 9);
  const seen = new Set(ids(4));
  assert.ok(ids(5, (id) => (seen.has(id) ? 1 : 0)).every((id) => !seen.has(id)));
});

test('intensité : la correction refait le calcul du cours', () => {
  const r = T.rng(1);
  for (let i = 0; i < 300; i++) {
    const ex = E.intensite(r);
    const [down, up] = [...ex.q.matchAll(/\*\*(\d+) %/g)].map((m) => Number(m[1]));
    assert.ok(Math.abs((1 - down / 100) * (1 + up / 100) * 100 - 100 - ex.number) < 0.051, ex.q);
  }
  assert.ok(E.sameNumber('+12,5 %', 12.5) && E.sameNumber('−7', -7) && E.sameNumber('-7.0', -7));
  assert.ok(!E.sameNumber('', 0) && !E.sameNumber('abc', 0) && !E.sameNumber('-12,5', 12.5));
});

test('matrice : au moins un enjeu l\'est par un seul axe, et tous ne le sont pas', () => {
  const r = T.rng(2);
  for (let i = 0; i < 300; i++) {
    const ex = E.matrice(r);
    const want = ex.matrix.map(([, a, b], k) => (a >= ex.seuil || b >= ex.seuil ? k : -1)).filter((k) => k >= 0);
    assert.deepEqual(ex.right, want);
    assert.ok(want.length && want.length < ex.matrix.length);
    assert.ok(want.some((k) => Math.min(ex.matrix[k][1], ex.matrix[k][2]) < ex.seuil));
  }
});

test('chaque série propose des choix distincts et une bonne réponse valable', () => {
  const r = T.rng(3);
  E.list().forEach((g) => {
    for (let i = 0; i < 20; i++) {
      const s = g.serie(r);
      assert.ok(s.length >= 5, g.id);
      s.filter((x) => x.choices).forEach((x) => {
        assert.equal(new Set(x.choices).size, x.choices.length, g.id);
        [].concat(x.right).forEach((k) => assert.ok(k >= 0 && k < x.choices.length, g.id));
        assert.ok(x.why, g.id);
      });
    }
  });
});
