// The demigods (jrpgbattle-client-premium's docs/client/PVE-HERO.md): the
// heroes a player makes, from a class, a damage type and a starting profile.
// Their sources are content/demigods/ (the classes and their kits, the
// profiles, the abilities); this script turns them into ordinary
// partytimeline heroes, one template for each class, type and profile, so
// the engine plays them with no stat maths of its own.
//
// They are not in the world yet: the engine can't field a player's own hero
// until its decision on hero instances lands. Until then:
//   node scripts/demigods.mjs [runs] [--class <id>]
// checks the templates and abilities against a jrpg-battle checkout (its
// schemas and validateConfig, with them laid over this world), then, given
// runs, plays each template and kit in PvP in its class's god's place
// against the party with the god.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));

export const DAMAGE_TYPES = ['physical', 'magic'];
export const SLOTS = ['basic', 'skill', 'ultimate'];
const OTHER = { physical: 'magic', magic: 'physical' };
const STAT = { physical: { atk: 'physAtk', res: 'physRes' }, magic: { atk: 'magAtk', res: 'magRes' } };

/** content/demigods/ as read: the classes by id, the profiles in order, the abilities by id. */
export function readDemigods(root = ROOT) {
  const dir = join(root, 'content', 'demigods');
  const abilities = Object.fromEntries(readdirSync(join(dir, 'abilities')).filter((f) => f.endsWith('.json')).sort()
    .map((f) => [f.slice(0, -5), read(join(dir, 'abilities', f))]));
  return { classes: read(join(dir, 'classes.json')), profiles: read(join(dir, 'profiles.json')), abilities };
}

/** A template's id: one for each class, damage type and profile. */
export const templateId = (classId, type, profileId) => `demigod_${classId}_${type}_${profileId}`;

/**
 * One template hero: the profile's main attack and resistance in the damage
 * type's stats and its off ones in the other's, as every god has them, and
 * the class's first ability of each kind (a player's own choice of the two
 * is the hero instance's, not the template's).
 */
export function template({ classes, profiles }, classId, type, profileId) {
  const cls = classes[classId];
  const p = profiles.find((x) => x.id === profileId);
  const main = STAT[type];
  const off = STAT[OTHER[type]];
  const g = p.growth;
  return {
    id: templateId(classId, type, profileId),
    name: `${p.name} ${cls.name}`,
    role: 'Demigod',
    class: cls.name,
    characterGroup: 'Demigods',
    sprite: '✨',
    reach: cls.reach,
    damageType: type,
    maxHp: p.maxHp,
    [main.atk]: p.mainAtk,
    [off.atk]: p.offAtk,
    [main.res]: p.mainRes,
    [off.res]: p.offRes,
    spd: p.spd,
    critRate: p.critRate,
    maxEnergy: p.maxEnergy,
    growth: { maxHp: g.maxHp, [main.atk]: g.mainAtk, [off.atk]: g.offAtk, [main.res]: g.mainRes, [off.res]: g.offRes, spd: g.spd },
    abilities: SLOTS.map((slot) => cls.abilities[slot][0]),
  };
}

/** Every template, by id: classes × damage types × profiles. */
export function templates(sources) {
  const out = {};
  for (const classId of Object.keys(sources.classes)) {
    for (const type of DAMAGE_TYPES) for (const p of sources.profiles) out[templateId(classId, type, p.id)] = template(sources, classId, type, p.id);
  }
  return out;
}

/** Every choice of abilities a class offers: one of each kind. */
export function kits(cls) {
  return cls.abilities.basic.flatMap((basic) => cls.abilities.skill.flatMap((skill) => cls.abilities.ultimate.map((ultimate) => [basic, skill, ultimate])));
}

/**
 * What doesn't fit together, by name: each class offers two abilities of
 * each kind, each an ability of that kind, used by one class only; every
 * ability is offered; ids are file names; each profile has the stats a
 * template reads.
 */
export function demigodProblems({ classes, profiles, abilities }) {
  const problems = [];
  const offered = new Map();
  for (const [id, cls] of Object.entries(classes)) {
    if (!cls.name || !['melee', 'ranged'].includes(cls.reach)) problems.push(`Class ${id} needs a name and a reach.`);
    for (const slot of SLOTS) {
      const ids = cls.abilities?.[slot] ?? [];
      if (ids.length !== 2) problems.push(`Class ${id} offers ${ids.length} ${slot} abilities; it needs 2.`);
      for (const a of ids) {
        if (!abilities[a]) problems.push(`Class ${id}'s ${slot} ${a} has no file.`);
        else if (abilities[a].type !== slot) problems.push(`Class ${id}'s ${slot} ${a} is a ${abilities[a].type}.`);
        if (offered.has(a)) problems.push(`${a} is offered by ${offered.get(a)} and ${id}.`);
        offered.set(a, id);
      }
    }
  }
  for (const [id, a] of Object.entries(abilities)) {
    if (a.id !== id) problems.push(`abilities/${id}.json says its id is ${a.id}.`);
    if (!offered.has(id)) problems.push(`No class offers ${id}.`);
  }
  const fields = ['maxHp', 'mainAtk', 'offAtk', 'mainRes', 'offRes', 'spd', 'critRate', 'maxEnergy'];
  const ids = new Set();
  for (const p of profiles) {
    if (ids.has(p.id)) problems.push(`Two profiles are ${p.id}.`);
    ids.add(p.id);
    for (const f of fields) if (typeof p[f] !== 'number') problems.push(`Profile ${p.id} needs ${f}.`);
    for (const f of ['maxHp', 'mainAtk', 'offAtk', 'mainRes', 'offRes', 'spd']) if (typeof p.growth?.[f] !== 'number') problems.push(`Profile ${p.id} needs growth.${f}.`);
  }
  return problems;
}

// The god each class's template stands in for in the check's party: one of
// each class, each near its class's middle.
const PARTY = { guardian: 'hera', striker: 'zeus', controller: 'poseidon', support: 'apollo' };

async function check(runs, only) {
  const ENGINE = resolve(process.env.JRPG_BATTLE ?? join(ROOT, '..', 'jrpg-battle'));
  const load = (path) => import(pathToFileURL(join(ENGINE, path)).href);
  const { assembleContent, buildConfig, validateConfig, createMatch } = await load('src/engine/content.js');
  const { playMatches } = await load('src/engine/simulate.js');
  const { readContent, ruleset } = await load('scripts/content.js');
  const { loadSchemas, validate } = await load('tests/helpers/schema.js');
  const { buildContent } = await import('./build.mjs');

  const sources = readDemigods();
  const problems = demigodProblems(sources);
  if (problems.length) throw new Error(problems.join('\n'));
  const heroes = templates(sources);
  const { content: world } = buildContent(ROOT);
  const clash = [...Object.keys(heroes).filter((id) => world.heroes.some?.((h) => h.id === id) || world.heroes[id]),
    ...Object.keys(sources.abilities).filter((id) => world.abilities.some?.((a) => a.id === id) || world.abilities[id])];
  if (clash.length) throw new Error(`The demigods reuse the world's ids ${clash.join(', ')}.`);

  // Laid over the world as a deployment would lay them once they ship: heroes and abilities beside the gods'.
  const listed = (table, extra) => (Array.isArray(table) ? [...table, ...Object.values(extra)] : { ...table, ...extra });
  const schemas = loadSchemas(join(ENGINE, 'src/rulesets/partytimeline/schemas') + '/');
  const withDemigods = (abilitiesOf) => {
    const hs = Object.fromEntries(Object.entries(heroes).map(([id, h]) => [id, { ...h, abilities: abilitiesOf(h) }]));
    return { ...world, heroes: listed(world.heroes, hs), abilities: listed(world.abilities, sources.abilities) };
  };
  const both = withDemigods((h) => h.abilities);
  const misfits = ['heroes', 'abilities'].flatMap((name) => validate(schemas, `${name}.schema.json`, both[name]).map((p) => `${name}.json ${p}`));
  if (misfits.length) throw new Error(misfits.join('\n'));
  const engine = readContent();
  const configOf = (w) => validateConfig(buildConfig(assembleContent({ world: w, deployment: engine.deployment }, ruleset), ruleset));
  const config = configOf(both);
  console.log(`${Object.keys(heroes).length} templates and ${Object.keys(sources.abilities).length} abilities fit the partytimeline world format and load beside the gods.`);
  if (!runs) return;

  // PvP against the same party with the god, gear off on both sides (as a
  // campaign starts), the demigod's side alternating by seed: 50% is the god's
  // strength. Practice is too easy for the gods' party to tell profiles apart.
  const pct = (n) => `${(n * 100).toFixed(1)}%`;
  const [a, b] = config.modes.pvp.teams.map((t) => t.id);
  const controllers = { [a]: 'bot:default', [b]: 'bot:default' };
  const base = Object.values(PARTY);
  const bare = { [a]: base.map(() => ({})), [b]: base.map(() => ({})) };
  const rate = (cfg, lineup) => {
    const records = playMatches((seed) => {
      const [mine, theirs] = seed % 2 ? [a, b] : [b, a];
      return createMatch(cfg, { mode: 'pvp', seed, controllers, picks: { [mine]: lineup, [theirs]: base }, loadouts: bare });
    }, runs, 1);
    const won = records.filter((r, i) => r.winner === ((i + 1) % 2 ? a : b)).length;
    const drawn = records.filter((r) => r.winner === null).length;
    return (won + drawn / 2) / records.length;
  };
  console.log(`\nPvP, ${runs} seeded matches a cell: the demigod in its class's god's place in ${base.join(', ')}, against that party, no gear. 50% is the god's strength.`);
  for (const [classId, god] of Object.entries(PARTY).filter(([id]) => !only || id === only)) {
    const cls = sources.classes[classId];
    const lineup = (id) => base.map((x) => (x === god ? id : x));
    console.log(`\n${cls.name}, in ${god}'s place`);
    console.log(`  ${'kit'.padEnd(72)}${DAMAGE_TYPES.flatMap((t) => sources.profiles.map((p) => `${t === 'magic' ? 'mag' : 'phys'} ${p.id}`.padStart(15))).join('')}`);
    for (const kit of kits(cls)) {
      const cfg = configOf(withDemigods((h) => (h.class === cls.name ? kit : h.abilities)));
      const row = DAMAGE_TYPES.flatMap((t) => sources.profiles.map((p) => pct(rate(cfg, lineup(templateId(classId, t, p.id)))).padStart(15)));
      console.log(`  ${kit.join(' + ').padEnd(72)}${row.join('')}`);
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--class');
  const only = at >= 0 ? args.splice(at, 2)[1] : null;
  await check(Number(args[0] ?? 0), only);
}
