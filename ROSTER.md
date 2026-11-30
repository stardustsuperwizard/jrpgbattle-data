# Roster: the Olympians

Sixteen Greek gods built only from jrpg-battle's building blocks:
- **Effects:** damage, heal, shield, status, cleanse, revive and form.
- **Statuses:** the partytimeline ruleset's, which are its own and not this repository's (jrpg-battle decisions 0029, 0086). Burn, Shock and Bleed; Freeze and Confuse; ATK Up, RES Down, Taunt, Retaliate and Shield; and, from jrpg-battle 0.58.0 (its decision 0099), Sunder (PHYS RES −50%), Curse (MAG RES −50%), Weaken (both ATK −25%), Haste and Slow (SPD ±25%), Guard (damage taken −30%) and Exposed (damage taken +25%).
- **Damage types:** physical and magic, each with its own attack and resistance (decisions 0055 and 0056).
- **Penetration:** a hit may ignore flat points (`pen`) or a share (`pierce`) of its target's resistance (decision 0095).

Every champion has its own speed, different from each other and from the core heroes (Aria 96, Seren 99, Pyra 102, Vex 120), so mixed teams tie on speed far less than the mirror match does.

| Champion | Class | Role | Damage type | Spd | HP | PHYS ATK | MAG ATK | PHYS RES | MAG RES |
|---|---|---|---|---|---|---|---|---|---|
| 🪽 Hermes | Support | Messenger | Physical | 124 | 980 | 135 | 101 | 75 | 55 |
| 🏆 Nike | Support | Winged Victory | Physical | 122 | 1000 | 125 | 94 | 71 | 53 |
| 🏹 Artemis | Striker | Huntress | Physical | 116 | 1100 | 155 | 116 | 75 | 55 |
| 🍇 Dionysus | Controller | Reveller | Physical | 112 | 1150 | 150 | 113 | 81 | 60 |
| ☀️ Apollo | Support | Sun Healer | Magic | 110 | 1100 | 83 | 110 | 68 | 92 |
| 🗡️ Ares | Striker | War God | Physical | 108 | 1600 | 155 | 116 | 109 | 81 |
| 🌹 Aphrodite | Controller | Enchantress | Magic | 106 | 1100 | 105 | 140 | 64 | 86 |
| ⚡ Zeus | Striker | Sky King | Magic | 104 | 1000 | 120 | 160 | 55 | 75 |
| 🌾 Demeter | Support | Harvest Mother | Magic | 101 | 1150 | 79 | 105 | 68 | 92 |
| 👑 Hera | Guardian | Queen of Heaven | Physical | 100 | 1500 | 120 | 90 | 129 | 95 |
| 🦉 Athena | Guardian | Strategist | Physical | 98 | 1450 | 115 | 86 | 138 | 102 |
| 🔱 Poseidon | Controller | Sea King | Magic | 97 | 1150 | 109 | 145 | 68 | 92 |
| 💀 Hades | Striker | Underworld King | Magic | 94 | 1150 | 109 | 145 | 64 | 86 |
| 🌸 Persephone | Controller | Queen of Two Realms | Magic | 92 | 1100 | 113 | 150 | 61 | 83 |
| 🔥 Hestia | Guardian | Hearth Keeper | Magic | 90 | 1500 | 90 | 120 | 98 | 132 |
| 🔨 Hephaestus | Guardian | Smith | Physical | 88 | 1550 | 130 | 98 | 126 | 94 |

The sixteen share the character group **Gods of Olympus** (every hero has a `characterGroup`, the title of its set).

## Formations

Roster 0.29.0 gives a team of four two Squares (jrpg-battle decision 0103), chosen in the loadout stage of a match that has one. A team that chooses none, as in PvE, a campaign's floors and any match with no loadout stage, stands in the **Square**, the default. Each line is line-up slots, front to back, each line's slots top to bottom; a unit behind a line has the line's cover, the chance a single-target attack aimed at it lands on whoever stands directly in front of it, while the allies ahead of it stand. The slots are the pick's recommended roles: 0 Guardian, 1 Striker, 2 Controller, 3 Support.

As your side stands in the arena, the front on the right:

```
Square (default)          Guarded Square
Controller | Striker      Striker | Controller
Support    | Guardian     Support | Guardian
```

| Formation | Front line (slots) | Back line, 25% cover (slots) | Who covers whom |
|---|---|---|---|
| Square (default) | Striker, Guardian (1 0) | Controller, Support (2 3) | the Striker the Controller, the Guardian the Support |
| Guarded Square | Controller, Guardian (2 0) | Striker, Support (1 3) | the Controller the Striker, the Guardian the Support |

The Guarded Square is for a glass-cannon Striker (Artemis): it stands behind, and a bruiser Controller takes its hits in front. The roster has no bruiser Controller yet. The Wing and the Power-I (roster 0.28.0) are gone. The cover values are the engine sketch's, to be tuned on real matches in jrpgbattle-balance.

## Four classes

Roster 0.24.0 settles the roles on four classes, after the four roles of 4th-edition D&D: one of each makes a team of four. Each god has one, a label for now (jrpg-battle decision 0054; whether a class should carry rules is jrpg-battle#363).

| Class | D&D's role | Its job | Gods |
|---|---|---|---|
| Guardian | Defender | Takes the hits: Taunt, shields, Guard | Hera, Athena (bruiser), Hestia, Hephaestus |
| Striker | Striker | Damage, most of it on one target | Artemis, Ares (bruiser), Zeus, Hades |
| Support | Leader | Heals, buffs and SP | Hermes, Nike, Apollo, Demeter |
| Controller | Controller | Shapes the fight: Freeze, Slow, Confuse, Sunder | Dionysus, Aphrodite, Poseidon, Persephone |

**Picks:** the bot's pick takes one god of each class before a second of any (jrpg-battle's `botPick`). With four classes and teams of four, every bot team is one god from each.

**Tags:** a god that sits between classes has a tag beside its class, its `tags` (roster 0.25.0, on jrpg-battle 0.59.0 and its decision 0100). Like a class, a tag is a label: no rule reads it, and the bot's pick spreads on class alone. The one tag so far is **bruiser,** partly tank and partly damage: Ares (Striker) and Athena (Guardian).

## The kits (roster 0.24.0)

Roster 0.24.0 reworks 15 gods' three abilities so that each does a job of its own, with the new statuses and penetration, instead of the same few statuses at bigger sizes. Hermes stays a Support, with a support kit of his own: tempo for his team. Roster 0.26.0 reworked the sixteenth, Hades, into a Controller who summoned Shades (jrpg-battle 0.60.0, its decision 0101). Roster 0.30.0 takes summoning out of the roster: summons crowd a small screen. Hades returns to Striker, the dead's king who finishes what his burns start, so he and Persephone can share a team without sharing a class; Aphrodite moves from Support to Controller, the enchantress who confuses and slows; and Nike from Striker to Support, victory for her whole team. Roster 0.30.1 gives Aphrodite a little back, having fallen below the band in loadouts: Charm's Confuse chance 25% → 35%, Born of the Foam's heal 15% → 25%. Roster 0.31.0 lifts the four gods still below the band in loadouts (jrpgbattle-balance's numbers on 0.30.1: Poseidon 27%, Artemis 35%, Persephone 36%, Dionysus 37%): Poseidon's Tidal Wave hits harder and Slows 60%, his Earthshaker hits harder and always Sunders; Artemis has 1,100 HP and a heavier Silver Arrow; Persephone's Winter's Descent hits harder and Freezes 45%, her Spring's Return 40%; Dionysus's Thyrsus Strike Bleeds 50%, and his Maenad Frenzy and Bacchic Revel hit harder. The sixteen still divide four to a class. Moving class moves the main attack to that class's level: Aphrodite's MAG ATK from 110 to 140 (a Controller's, beside Poseidon's 145), Nike's PHYS ATK from 150 to 125 (a Support's, beside Hermes's 135), each off attack three quarters of it, and Nike's critical chance goes. Roster 0.33.0, after the legendary pool (0.32.0) pushed seven gods out of the band in loadouts, brings them back: Ares has 1,600 HP and 155 PHYS ATK (116 MAG ATK), a heavier Bloodlust (×3.0, ignoring 30 PHYS RES) and Rout (×4.0); Zeus's Thunderbolt and King of Olympus hit harder (×2.3, ×2.9); Hephaestus's Forge Armor shields more (180, 2× his resistances) and his Molten Hammer hits harder (×4.0); Hestia's Sacred Flame shields more (90); Poseidon's Tidal Wave and Earthshaker hit harder (×1.45, ×2.5); and Demeter's Barren Earth heals all 15%, not 20%.

| God | Its job | Basic | Skill | Ultimate |
|---|---|---|---|---|
| 🪽 Hermes | Tempo: SP, speed, and a way past the Guardians | Caduceus Tap: single, 2 SP | Winged Sandals: heavy single, Haste all 2 turns | Psychopomp: all, strip Shield and Taunt |
| 🏆 Nike | SP battery and the team's attack | Winged Javelin: single, 2 SP | Swift Victory: single, ATK Up all 2 turns | Laurel of Victory: heal all 15%, Haste all 2 turns |
| 🏹 Artemis | The hunter | Moonlit Shot: single, ignores 30% PHYS RES | Silver Arrow: heavy single, Exposed 2 turns | The Hunt: massive single, ignores 50% PHYS RES |
| 🍇 Dionysus | Madness | Thyrsus Strike: single, 50% Bleed | Maenad Frenzy: heavy single, 60% Confuse 2 turns | Bacchic Revel: all + Bleed, Weaken 2 turns |
| ☀️ Apollo | The cleanser | Sunbeam: single, 30% Burn | Healing Light: heal one 30% + 120, cleanse | Chariot of the Sun: all + Burn, heal all 20%, cleanse all |
| 🗡️ Ares | The bruiser who punches through | Spear Thrust: single, ignores 10 PHYS RES | Bloodlust: heavy single, ignores 30 PHYS RES, Taunt 2 turns | Rout: heavy blast, Exposed 2 turns |
| 🌹 Aphrodite | Enchantment: foes who strike their own and linger | Charm: single, 35% Confuse 1 turn | Girdle of Desire: blast, Slow 2 turns | Born of the Foam: all, 50% Confuse 2 turns, heal all 25% |
| ⚡ Zeus | The storm | Static Touch: single, 30% Shock | Thunderbolt: blast, ignores 15% MAG RES, 60% Shock | King of Olympus: heavy all, ignores 30% MAG RES, Shock |
| 🌾 Demeter | Sustain | Golden Sickle: single, heal all 3% | Bountiful Harvest: heal one 30% + 100, Guard it 2 turns | Barren Earth: all, Weaken 2 turns, heal all 15% |
| 👑 Hera | Raise and ward | Royal Sceptre: single, Taunt 1 turn | Queen’s Ward: shield all, heal all 5% | Peacock’s Gaze: all + RES Down, revive the fallen at 20% |
| 🦉 Athena | Damage reduction, and a strategist's strike | Spear of Wisdom: single, ignores 30% PHYS RES | Aegis: Guard all 2 turns, a light shield, Taunt | Owl’s Gambit: heavy single, high Toughness damage, RES Down 2 turns |
| 💀 Hades | The magic finisher | Soul Lash: single, 30% Curse 2 turns | Grasp of the Dead: heavy single, ignores 20% MAG RES, Burn 2 turns | Realm of the Dead: all + 3-turn Burn, Curse 2 turns |
| 🔱 Poseidon | The tides | Trident Jab: single, ignores 15% MAG RES | Tidal Wave: all, 60% Slow 2 turns | Earthshaker: heavy all, Sunder 2 turns |
| 🌸 Persephone | The seasons | Frost Bloom: single · in spring, Blossom | Winter’s Descent: blast, 45% Freeze · in spring, First Flowers: heal one 20% + 60, all 8% | Spring’s Return: all, 40% Freeze, heal all 15%, to spring · in spring, Pomegranate Seed: all + RES Down, back below |
| 🔥 Hestia | The hearth | Hearth Ember: single, heal self 3% | Sacred Flame: shield all, cleanse all, Taunt 1 turn, Retaliate 1 turn | Eternal Flame: all + Burn, heal all 10% |
| 🔨 Hephaestus | The armour breaker | Hammer Blow: single, 30% Sunder | Forge Armor: heavy shield all | Molten Hammer: massive single, ignores 40 PHYS RES, Sunder, Burn |

**Owners:** each status has one or two, so it says whose kit it is.
- ATK Up: Nike's team.
- Haste: Hermes's team and Nike's.
- Exposed: Artemis's prey and Ares's rout.
- Weaken: Dionysus's revel and Demeter's famine.
- Guard: Athena's whole team and Demeter's one ally.
- Slow: Poseidon's tide and Aphrodite's girdle.
- Sunder: Poseidon's earthquake and Hephaestus's hammer.
- Confuse: Dionysus and Aphrodite.
- Curse: Hades's lash and his realm.
- Taunt: the Guardians, and Ares; Hermes's Psychopomp strips it, and every Shield.

Persephone's kit is unchanged: her forms already give her a job of her own.

**SP batteries:** Hermes and Nike's basic attacks gain 2 SP instead of 1, so they pay for their teammates' skills.

**Two layers on an attack** (jrpg-battle decisions 0055 to 0057). The **damage type**, physical or magic, is what an attack is: each type has its own attack stat and resistance (below). The **element**, set on a skill, is the kind of force it is: fire, water, earth, wind, lightning, ice, dark or metal. An element only chooses a client's animation and sound for now, so a skill with none plays its damage type's default; Zeus's lightning is a magic hit of lightning, Hephaestus's Molten Hammer a physical hit of fire. Later an element can become its own lever for builds. What follows is the damage types. Every god and monster has a PHYS ATK and a MAG ATK instead of ATK, and a PHYS RES and a MAG RES instead of DEF. A hit is driven by the attack of its element and lowered by the resistance of the same: `physical` is PHYS ATK against PHYS RES, `magic` is MAG ATK against MAG RES. Each god has a **main attack**, of its own damage type, and an **off attack**, of the other (roster 0.21.0): the main attack is its old ATK, and the off attack three quarters of it, rounded, in its base stats and its growth alike, so Zeus has 160 MAG ATK and 120 PHYS ATK. No god has a skill of the other damage type, so the off attack drives only what reads it: a damage-over-time status of the other type (Burn and Shock are magic, Bleed physical), and later a hybrid skill or one that scales from both attacks (jrpg-battle#365). One god applies one: Hephaestus, whose Molten Hammer Burns. It carries its own `dotRatio`, 0.66 over the core's 0.5, which keeps its ticks where they were at the lower attack. (Until roster 0.24.0, Hermes's Shocks did the same, at 0.8.) A monster's two attacks still equal its old ATK. There are no weaknesses. A god fights with body and weapon (Physical: Hermes, Nike, Artemis, Dionysus, Ares, Hera, Athena, Hephaestus) or with divine power (Magic: Apollo, Aphrodite, Zeus, Demeter, Poseidon, Hades, Persephone, Hestia); the water, dark, light and wind the myths ask for are no longer approximated with ice or fire. Each god's resistances are the old DEF, 15% higher against their own damage type and 15% lower against the other, so a physical bruiser is harder to hit physically than magically. A world may still add elements, each resisted by one of the two stats.



## PvP gear

In PvP each god wears a **loadout**: one item in each slot, chosen from that slot's **pool** after the team pick, blind, with its own timer (jrpg-battle decisions 0058 and 0059). From roster 0.32.0 the pool is the **legendary tier**, as in League of Legends: named items from the myths, four a slot on one budget (five for the weapon), which the campaign shop sells from the Marsh down (DUNGEON.md). The basic and advanced tiers below are what a campaign builds through; the special tier above (the Olympian Laurel, a tournament victor's wreath) is no pool's yet, waiting for modes that choose their own tiers and for items an account owns. Legendaries have no passives yet (jrpg-battle#481), so each is told apart by its stats:

| Slot | Legendaries |
|---|---|
| Weapon | 🔱 Pelian Spear: +40 PHYS and MAG ATK · 🏹 Bow of Heracles: +26% PHYS ATK, +6 SPD · 🌙 Harpe of Perseus: +26% PHYS ATK, 30 PHYS pierce · 🪄 Staff of Circe: +34% MAG ATK · 🔥 Torch of Hecate: +21% MAG ATK, 30 MAG pierce |
| Armour | 🦁 Hide of the Nemean Lion: +48 PHYS, +24 MAG RES · 👘 Robe of Medea: +24 PHYS, +48 MAG RES · 🛡️ Armour of Achilles: +48% both RES · 🐏 Golden Fleece: +25% both RES, +120 HP |
| Boots | 🪽 Talaria: +16 SPD · 🩴 Sandals of Hermes' Herald: +10 SPD, +240 HP · 🥾 Greaves of Achilles: +15% HP, +12% both RES, +6 SPD · 👢 Winged Boots of Daedalus: +10% both ATK, +6 SPD |
| Charm | 🍎 Golden Apple: +480 HP · 🎗️ Girdle of Hippolyta: +15% PHYS ATK, +240 HP · 📿 Necklace of Harmonia: +15% MAG ATK, +240 HP · 🌱 Sprig of Moly: +36% both RES, +240 HP |

Flat bonuses favour a god with low stats, percentages one with high stats, and pierce is the counter-pick against a team in heavy armour; the pierce stacks with a skill's own penetration (jrpg-battle decision 0095), so Artemis's The Hunt (50%) and the Harpe go through 80% of a target's PHYS RES.

**Each god's default loadout** leans into its kit, so a god is ready to play without anyone opening the loadout screen (`defaultLoadout`; the bot wears it too). Roster 0.32.0 gives each god the legendary its old advanced default builds into, a magic god's War Charm becoming the Necklace of Harmonia and a physical god's the Girdle of Hippolyta. Roster 0.33.0 moves seven gods' defaults (Artemis, Dionysus, Ares, Athena, Hades, Persephone and Hestia) to what the gear sweep and the roster report measured best for each, kept only where the god's number moved toward the middle of the band (jrpgbattle-balance's report on 0.33.0):

| God | Weapon | Armour | Boots | Charm | Why |
|---|---|---|---|---|---|
| ⚡ Zeus | Staff of Circe | Robe of Medea | Winged Boots of Daedalus | Necklace of Harmonia | A magic striker: all-in on magic damage |
| 🔱 Poseidon | Staff of Circe | Robe of Medea | Winged Boots of Daedalus | Necklace of Harmonia | A controller: magic, and attack for the tide |
| 💀 Hades | Staff of Circe | Golden Fleece | Talaria | Golden Apple | A magic striker who outlasts: the Staff's damage on a body that stays up for Realm of the Dead's burns |
| 🏹 Artemis | Harpe of Perseus | Robe of Medea | Greaves of Achilles | Golden Apple | A hunter: the Harpe's pierce stacks with her own, on a body that survives the reply |
| 🗡️ Ares | Harpe of Perseus | Hide of the Nemean Lion | Greaves of Achilles | Golden Apple | A bruiser: the Harpe's pierce on a body that takes the taunt |
| 🦉 Athena | Harpe of Perseus | Armour of Achilles | Greaves of Achilles | Golden Apple | A tank who strikes: pierce for Owl's Gambit, percentages for her high resistances |
| 🔨 Hephaestus | Bow of Heracles | Armour of Achilles | Greaves of Achilles | Sprig of Moly | The armour tank: resistance on resistance |
| ☀️ Apollo | Pelian Spear | Robe of Medea | Winged Boots of Daedalus | Necklace of Harmonia | A healer who hits: flat on his low attack, magic armour |
| 🌹 Aphrodite | Staff of Circe | Robe of Medea | Talaria | Necklace of Harmonia | A controller who wants to confuse and slow them before they act |
| 🪽 Hermes | Bow of Heracles | Hide of the Nemean Lion | Talaria | Girdle of Hippolyta | The fastest god, made faster, with damage to spend his SP on |
| 👑 Hera | Bow of Heracles | Armour of Achilles | Greaves of Achilles | Sprig of Moly | A tank who raises the fallen: resistance on resistance |
| 🔥 Hestia | Staff of Circe | Armour of Achilles | Greaves of Achilles | Sprig of Moly | The magic tank: resistance on resistance, and staying power |
| 🍇 Dionysus | Harpe of Perseus | Golden Fleece | Sandals of Hermes' Herald | Girdle of Hippolyta | A controller who bleeds and confuses, with the HP to see it through |
| 🏆 Nike | Pelian Spear | Hide of the Nemean Lion | Talaria | Golden Apple | A battery: speed to buff first, staying power to keep the SP flowing |
| 🌾 Demeter | Pelian Spear | Robe of Medea | Talaria | Necklace of Harmonia | A healer who acts early and hits back: flat on her low attack |
| 🌸 Persephone | Staff of Circe | Golden Fleece | Greaves of Achilles | Golden Apple | A controller: magic damage on a body that lasts to her Spring's Return |

**Its numbers are in jrpgbattle-balance** (from 2026-11-26): the budget check of this pool (every option the best for some god, none for all), each god's win rates, speed and turn order, and the history of each balance pass, in its ROSTER.md. This file says who the gods are; that one what they score. The legendary pool is new in roster 0.32.0 and not yet measured there.

## Monsters

The dungeon's monsters (`content/enemies/`), by the stretch of the Descent they first appear in; [DUNGEON.md](DUNGEON.md) has the whole map. The first five are jrpg-battle's own; roster 0.5.0 added ten from Greek myth, two of them stronger recolours of others (the Drakon of the Dracaena, the Myrmidon of the Hoplite), and the Minotaur; roster 0.6.0 adds a boss for each of the last three stretches.

Roster 0.23.0 sorts them by what they resist. **Physical damage bounces off** the armoured and the bodiless: the Boar, Spartoi, Hoplite, Myrmidon, Shade, Golem and Minotaur. **Magic washes off** the Shaman, Phoenix, Drakon, Necromancer and Cerberus. The Slime, Goblin, Dire Wolf, Harpy, Dracaena, Hydra and Typhon resist both alike. Each stretch from the Labyrinth on mixes the two, so a party needs both damage types and does best aiming each god at the right monster.

| Monster | From floor | Damage type | Elements | PHYS / MAG RES | Role |
|---|---|---|---|---|---|
| 🦠 Slime | 1 | Physical | – | 34 / 24 | Corrode: lowers a hero's PHYS and MAG RES |
| 👺 Goblin | 1 | Physical | – | 40 / 40 | Hits hard, sometimes harder |
| 🐺 Dire Wolf | 1 | Physical | – | 46 / 32 | Fast; Howl raises its ATK |
| 🧌 Goblin Shaman | 3 | Magic | Lightning | 0 / 100 | Healer; shocks |
| 🐗 Erymanthian Boar | 3 | Physical | – | 123 / 2 | Stampede: a heavy gore that may bleed |
| 🦅 Harpy | 6 | Magic | Wind | 28 / 28 | Fastest monster; Storm Shriek hits the whole party, may shock |
| 💀 Spartoi | 6 | Physical | – | 154 / 21 | The sown men: Phalanx shields itself and taunts |
| 🐍 Dracaena | 6 | Physical | – | 57 / 40 | Venom Fang may cause bleeding; Constrict lowers PHYS and MAG RES |
| 🔥 Phoenix | 11 | Magic | Fire | 0 / 88 | Healer; burns |
| 🦎 Drakon | 11 | Magic | Fire | 2 / 122 | The Dracaena's fire kin: burning fangs, Fire Breath on three heroes |
| 🛡️ Hoplite | 11 | Physical | – | 179 / 37 | Shield Wall shields every monster on its side |
| 👻 Shade | 16 | Magic | Dark | 68 / 0 | Grave Chill may freeze; its Lament lowers the party's PHYS and MAG RES |
| 🧙 Necromancer | 16 | Magic | Dark | 0 / 88 | Grave Bolt may freeze; Withering Curse hits the party and lowers PHYS and MAG RES |
| ⚔️ Myrmidon | 16 | Physical | – | 148 / 17 | The Hoplite's red-armoured elite: Battle Cry raises every monster's ATK for a turn |
| 🗿 Ancient Golem | boss, 1–5 | Physical | Earth | 173 / 33 | Charger, every 3rd action: Cataclysm on the party |
| 🐂 Minotaur | boss, 6–10 | Physical | – | 160 / 25 | Charger, every 4th action: Labyrinth Rampage on the party; Horn Gore bleeds |
| 🐉 Lernaean Hydra | boss, 11–15 | Physical | Water | 98 / 68 | Charger, every 4th action: Venom Torrent on the party, may bleed; Venom Bite bleeds |
| 🐕 Cerberus | boss, 16–20 | Magic | Fire | 33 / 173 | Charger, every 4th action: Triple Inferno on the party, may burn; Hellfire Bite burns |
| 🌪️ Typhon | boss, 21–25 (the final boss) | Magic | Lightning, Wind | 80 / 80 | Charger, every 3rd action: Wrath of the Titans on the party, may shock; Storm Fist shocks |

Every monster here has art on the site. A monster added later shows the site's default unit, chosen by its `reach`, until jrpgbattle-client-premium has its recipe.

## Needs a mechanic

Gods whose myth wants something the engine can't do yet. Each is a small jrpg-battle engine idea; the roster tells it which to build first.

| Champion idea | Mechanic | Why |
|---|---|---|
| Hermes or Nike | Turn advance: an ally acts sooner now | The messenger hurries an ally. Haste speeds the turns after; pushing a turn forward is not yet possible |
| Kronos | Delay an enemy's turn | Lord of time. Slow lengthens the turns after; pushing a turn back is not yet possible |
| Medusa | Stone (a long freeze that ends on a hit) | Petrifying gaze |
| Hydra / Heracles | Multi-hit, and a unit that grows heads when hit | The labors |
| Eros | Charm: an enemy attacks its own side for a turn | The arrows |
| Nyx | Stealth: a status that keeps its holder from being picked by single-target attacks, ended when it strikes | Night; an assassin, if the roster wants one |
| Hades (fuller kit) | Lifesteal | Taking souls |
| An assassin's finisher | An execute: more damage the lower the target's HP | The classic assassin's burst |

## Trying them in the game

**On a deployment that loads the roster** (the jrpgbattle site, or a jrpg-battle checkout with a release's content files unzipped over it as README's "Deploying" says), the gods are ordinary heroes: pick them in the PvP team pick, or put them in the PvE party from the tuning panel (**T**).

**On a deployment that doesn't load it,** run `npm run check`, open the tuning panel, paste `dist/tuning-import.json` into its settings box and press **Import**. The gods then appear in the party slot menus, in PvE and in an online match's settings.
