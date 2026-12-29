/** load.js — Charge les données puis les moteurs du site dans Node (globalThis.DD01). */
'use strict';
const path = require('node:path');
const ROOT = path.join(__dirname, '..');
['comprendre', 'decider', 'agir', 'depasser', 'ecrits', 'reperes', 'classer', 'campagne', 'defis', 'voix'].forEach((f) => require(path.join(ROOT, 'js/data', f + '.js')));
['tirage', 'notation', 'exercices', 'partie', 'defis'].forEach((f) => require(path.join(ROOT, 'js/engines', f + '.js')));
module.exports = { DD: globalThis.DD01, ROOT };
