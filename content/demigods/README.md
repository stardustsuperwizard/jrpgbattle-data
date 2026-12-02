# Demigods

The heroes a player makes: a mortal child of one of the gods, built from a **class**, a damage type (**Physical** or **Magica**) and a **starting profile**, with a name and a heritage (the divine parent) that are the player's. The design is jrpgbattle-client-premium's `docs/client/PVE-HERO.md` (private), settled with the owner on 2026-12-01.

**Not in the world yet.** The engine can't field a player's own hero until its decision on hero instances lands; until then nothing here is built into `dist/` or published by the API. `npm run demigods` checks it against a jrpg-battle checkout.

| File | What it is |
|---|---|
| `classes.json` | The four classes (Guardian, Striker, Controller, Support), each with its `reach` and its kit: two abilities of each kind (`basic`, `skill`, `ultimate`), of which a player takes one of each. |
| `abilities/<id>.json` | The 24 abilities, in the shape of an entry of the world's `abilities.json`, ids prefixed with their class. They name no damage type, so each lands as its user's (Physical or Magica), and their descriptions say "DMG", not "Physical DMG". |
| `profiles.json` | The five starting profiles (Balanced, Stalwart, Fierce, Swift, Warded): HP, the main and off attack and resistance, speed, crit, energy and their growth a level. "Main" is the demigod's damage type: a Physical demigod's main attack is its PHYS ATK, a Magica one's its MAG ATK, as every god's is. |

## The templates

`scripts/demigods.mjs` makes one ordinary hero for each class, damage type and profile, `demigod_<class>_<physical|magic>_<profile>` (40 in all), with the class's first ability of each kind; which of the two a player took belongs to their hero, not the template. The engine plays them as it plays a god.

## The profiles

Each is at the median god's strength by one measure: the main attack (with crit) times speed times effective HP through the ruleset's resistance (`resistScale` 200), averaged over both resistances. The gods run 17.5 to 40.4 on it, median 23.3; each profile is within 1% of that. The measure can't see a kit, so `npm run demigods -- <runs>` plays them: each template and kit in its class's god's place in a party of Hera, Zeus, Poseidon and Apollo, against that party, with no gear on either side (as a campaign starts), where 50% is the god's strength. A full run of 100 matches a cell takes about an hour. The real measurement is jrpgbattle-balance's, once demigods ship.
