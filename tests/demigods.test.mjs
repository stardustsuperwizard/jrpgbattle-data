// The demigods (scripts/demigods.mjs): the sources fit together, and a
// template takes its profile's stats in its damage type's. Small made-up
// sources where the numbers matter, so these don't move when the real ones do.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { demigodProblems, kits, readDemigods, template, templates } from '../scripts/demigods.mjs';

const profile = { id: 'even', name: 'Even', maxHp: 1000, mainAtk: 100, offAtk: 75, mainRes: 80, offRes: 60, spd: 100, critRate: 0.05, maxEnergy: 120, growth: { maxHp: 80, mainAtk: 9, offAtk: 7, mainRes: 6, offRes: 5, spd: 1 } };
const ability = (id, type) => ({ id, name: id, type, target: 'enemy', effects: [] });
const small = () => ({
  classes: { brute: { name: 'Brute', reach: 'melee', abilities: { basic: ['b1', 'b2'], skill: ['s1', 's2'], ultimate: ['u1', 'u2'] } } },
  profiles: [profile],
  abilities: Object.fromEntries([['b1', 'basic'], ['b2', 'basic'], ['s1', 'skill'], ['s2', 'skill'], ['u1', 'ultimate'], ['u2', 'ultimate']].map(([id, type]) => [id, ability(id, type)])),
});

test('the shipped sources fit together: four classes, two abilities of each kind, five profiles, forty templates', () => {
  const sources = readDemigods();
  assert.deepEqual(demigodProblems(sources), []);
  assert.deepEqual(Object.keys(sources.classes), ['guardian', 'striker', 'controller', 'support']);
  assert.equal(Object.keys(sources.abilities).length, 24);
  assert.deepEqual(sources.profiles.map((p) => p.id), ['balanced', 'stalwart', 'fierce', 'swift', 'warded']);
  assert.equal(Object.keys(templates(sources)).length, 40);
});

test('a template puts its main stats in its damage type and its off ones in the other', () => {
  const physical = template(small(), 'brute', 'physical', 'even');
  assert.equal(physical.id, 'demigod_brute_physical_even');
  assert.deepEqual([physical.physAtk, physical.magAtk, physical.physRes, physical.magRes], [100, 75, 80, 60]);
  assert.deepEqual(physical.growth, { maxHp: 80, physAtk: 9, magAtk: 7, physRes: 6, magRes: 5, spd: 1 });
  const magic = template(small(), 'brute', 'magic', 'even');
  assert.deepEqual([magic.physAtk, magic.magAtk, magic.physRes, magic.magRes], [75, 100, 60, 80]);
  assert.deepEqual(magic.growth, { maxHp: 80, magAtk: 9, physAtk: 7, magRes: 6, physRes: 5, spd: 1 });
  assert.deepEqual(magic.abilities, ['b1', 's1', 'u1'], 'the first of each kind; a player chooses on the instance');
  assert.equal(magic.class, 'Brute');
  assert.equal(magic.characterGroup, 'Demigods');
});

test('a class offers every choice of one ability of each kind', () => {
  assert.equal(kits(small().classes.brute).length, 8);
});

test('the problems name what does not fit', () => {
  const s = small();
  s.classes.brute.abilities.skill = ['s1', 'b1'];
  s.abilities.extra = ability('other', 'basic');
  s.profiles = [{ ...profile, spd: undefined }];
  assert.deepEqual(demigodProblems(s), [
    "Class brute's skill b1 is a basic.",
    'b1 is offered by brute and brute.',
    'No class offers s2.',
    'abilities/extra.json says its id is other.',
    'No class offers extra.',
    'Profile even needs spd.',
  ]);
});
