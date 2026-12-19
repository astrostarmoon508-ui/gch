// Dandy's World Items, Floor Cards & Status Effects Reference (Verified Dec 2026)
window.REFERENCE_DATA = {
  items: [
    // Ultra Rare
    { id: 'valve', name: 'Valve', rarity: 'Ultra Rare', category: 'Extracting', candy: false, dandyTapes: 150, dessaTapes: 300, shopExclusive: true, preGameIchor: 200, image: 'images/items/valve.webp', effect: 'While extracting a Machine, instantly completes it upon use (100% completion). Must be actively extracting to use.' },
    { id: 'eject-button', name: 'Eject Button', rarity: 'Ultra Rare', category: 'Escaping', candy: false, dandyTapes: 150, dessaTapes: 300, shopExclusive: false, image: 'images/items/eject-button.webp', effect: 'Grants +15 Stealth, +25 Walk & Run Speed for 3 seconds, and immediately cleanses the Slow debuff.' },
    { id: 'smoke-bomb', name: 'Smoke Bomb', rarity: 'Ultra Rare', category: 'Escaping', candy: false, dandyTapes: 150, dessaTapes: 300, shopExclusive: false, image: 'images/items/smoke-bomb.webp', effect: 'Forces chasing Twisteds to lose interest for 3 seconds and prevents damage during that window (does not work on Lethal Twisteds).' },
    { id: 'extra-heart', name: 'Extra Heart', rarity: 'Ultra Rare', category: 'Healing', candy: false, dandyTapes: 100, dessaTapes: 200, shopExclusive: true, labItem: true, image: 'images/items/extra-heart.webp', effect: 'Adds a stackable bonus shield Heart that absorbs your next hit. Sold in Dessa\'s Shop (or Dandy\'s Shop with Personnel Badge).' },

    // Very Rare
    { id: 'health-kit', name: 'Health Kit', rarity: 'Very Rare', category: 'Healing', candy: false, dandyTapes: 100, dessaTapes: 200, shopExclusive: false, preGameIchor: 100, image: 'images/items/health-kit.webp', effect: 'Instantly restores your Health back to maximum Hearts.' },
    { id: 'box-o-chocolates', name: "Box o' Chocolates", rarity: 'Very Rare', category: 'Escaping', candy: true, dandyTapes: 88, dessaTapes: 176, shopExclusive: false, image: 'images/items/box-o-chocolates.webp', effect: '5 uses! Each use grants +25 Max Stamina and +10% Run Speed for 10s (14s with Glazed Fondant Bag).' },
    { id: 'bottle-o-pop', name: "Bottle o' Pop", rarity: 'Very Rare', category: 'Escaping', candy: false, dandyTapes: 85, dessaTapes: 170, shopExclusive: false, image: 'images/items/bottle-o-pop.webp', effect: 'Instantly refills your Stamina bar to 100% capacity (cannot be used when already full).' },

    // Rare
    { id: 'bandage', name: 'Bandage', rarity: 'Rare', category: 'Healing', candy: false, dandyTapes: 60, dessaTapes: 120, shopExclusive: false, preGameIchor: 50, image: 'images/items/bandage.webp', effect: 'Restores 1 lost Heart upon use.' },
    { id: 'jumper-cable', name: 'Jumper Cable', rarity: 'Rare', category: 'Extracting', candy: false, dandyTapes: 65, dessaTapes: 130, shopExclusive: false, image: 'images/items/jumper-cable.webp', effect: 'Adds +33% instant completion progress to the Machine you are currently extracting.' },
    { id: 'air-horn', name: 'Air Horn', rarity: 'Rare', category: 'Distracting', candy: false, dandyTapes: 55, dessaTapes: 110, shopExclusive: false, image: 'images/items/air-horn.webp', effect: 'Drops your Stealth by -50 for 10 seconds and alerts nearby Twisteds to your exact position.' },
    { id: 'jawbreaker', name: 'Jawbreaker', rarity: 'Rare', category: 'Extracting / Escaping', candy: true, dandyTapes: 58, dessaTapes: 116, shopExclusive: false, image: 'images/items/jawbreaker.webp', effect: 'Grants a random +50% stat boost for 20s (24s with Glazed Fondant Bag).' },
    { id: 'bonbon', name: 'BonBon', rarity: 'Rare', category: 'Extracting / Escaping', candy: true, dandyTapes: null, dessaTapes: null, shopExclusive: false, image: 'images/items/bonbon.webp', effect: 'Dropped by Cocoa\'s Active Ability (or Grab Cards). Grants +50% Extraction Speed and +25% Movement Speed for 10s (14s with Glazed Fondant Bag).' },
    { id: 'glitter-glue', name: 'Glitter Glue', rarity: 'Rare', category: 'Extracting', candy: false, dandyTapes: 65, dessaTapes: 130, shopExclusive: true, labItem: true, image: 'images/items/glitter-glue.webp', effect: 'Drops a 60s glue puddle that grants +75% Extraction Speed while inflicting Slow I (lingers 5s after leaving; affects only the user). Lab / Personnel Badge item.' },
    { id: 'alarm-clock', name: 'Alarm Clock', rarity: 'Rare', category: 'Distracting', candy: false, dandyTapes: 70, dessaTapes: 140, shopExclusive: true, labItem: true, image: 'images/items/alarm-clock.png', effect: 'Rings loudly for 8 seconds, drawing nearby Twisteds toward the placed clock until it stops. Lab / Personnel Badge item.' },
    { id: 'christmas-cookie', name: 'Christmas Cookie', rarity: 'Rare', category: 'Escaping', candy: false, dandyTapes: null, dessaTapes: null, shopExclusive: false, image: 'images/items/christmas-cookie.png', effect: 'Seasonal Christmas plate item. Emits a pulse boosting nearby Toons\' Movement Speed by +15% for 10 seconds.' },
    { id: 'dandy-easter-egg', name: 'Dandy Easter Egg', rarity: 'Rare', category: 'Escaping', candy: false, dandyTapes: null, dessaTapes: null, shopExclusive: false, image: 'images/items/dandy-easter-egg.png', effect: 'Seasonal Easter basket item. Emits a pulse boosting nearby Toons\' Movement Speed by +15% for 10 seconds.' },
    { id: 'dandy-corn', name: 'Dandy Corn', rarity: 'Rare', category: 'Escaping', candy: false, dandyTapes: null, dessaTapes: null, shopExclusive: false, image: 'images/items/dandy-corn.webp', effect: 'Seasonal Halloween bowl item. Emits a pulse boosting nearby Toons\' Movement Speed by +25% for 10 seconds.' },

    // Uncommon
    { id: 'instructions', name: 'Instructions', rarity: 'Uncommon', category: 'Extracting', candy: false, dandyTapes: 40, dessaTapes: 80, shopExclusive: true, image: 'images/items/instructions.webp', effect: 'Boosts Extraction Speed by +100% for 10 seconds while extracting a Machine.' },
    { id: 'protein-bar', name: 'Protein Bar', rarity: 'Uncommon', category: 'Escaping', candy: false, dandyTapes: 45, dessaTapes: 70, shopExclusive: false, image: 'images/items/protein-bar.webp', effect: 'Increases Stamina Regeneration by +150% for 15 seconds (+6 stamina/sec for most Toons).' },
    { id: 'speed-candy', name: 'Speed Candy', rarity: 'Uncommon', category: 'Escaping', candy: true, dandyTapes: 45, dessaTapes: 70, shopExclusive: false, image: 'images/items/speed-candy.webp', effect: 'Boosts Walk & Run Speed by +25% for 5s (9s with Glazed Fondant Bag).' },
    { id: 'extraction-speed-candy', name: 'Extraction Speed Candy', rarity: 'Uncommon', category: 'Extracting', candy: true, dandyTapes: 35, dessaTapes: 70, shopExclusive: false, image: 'images/items/extraction-speed-candy.webp', effect: 'Boosts Extraction Speed by +50% for 5s while extracting (9s with Glazed Fondant Bag).' },
    { id: 'skill-check-candy', name: 'Skill Check Candy', rarity: 'Uncommon', category: 'Extracting', candy: true, dandyTapes: 42, dessaTapes: 84, shopExclusive: false, image: 'images/items/skill-check-candy.webp', effect: 'Increases Skill Check trigger chance by +25% for 15s (19s with Glazed Fondant Bag).' },

    // Common
    { id: 'pop', name: 'Pop', rarity: 'Common', category: 'Escaping', candy: false, dandyTapes: 25, dessaTapes: 50, shopExclusive: false, image: 'images/items/pop.webp', effect: 'Instantly restores +45 Stamina (cannot be used at full stamina).' },
    { id: 'chocolate', name: 'Chocolate', rarity: 'Common', category: 'Escaping', candy: true, dandyTapes: 22, dessaTapes: 44, shopExclusive: false, image: 'images/items/chocolate.webp', effect: 'Grants +25 Max Stamina and +10% Walk Speed for 10s (14s with Glazed Fondant Bag).' },
    { id: 'gumballs', name: 'Gumballs', rarity: 'Common', category: 'Extracting / Escaping', candy: true, dandyTapes: 20, dessaTapes: 40, shopExclusive: false, image: 'images/items/gumballs.webp', effect: '3 uses! Each use boosts a random stat by +10% for 5s (9s with Glazed Fondant Bag).' },
    { id: 'stamina-candy', name: 'Stamina Candy', rarity: 'Common', category: 'Escaping', candy: true, dandyTapes: 35, dessaTapes: 70, shopExclusive: false, image: 'images/items/stamina-candy.webp', effect: 'Increases Stamina Regeneration by +50% for 20s (24s with Glazed Fondant Bag).' },
    { id: 'stealth-candy', name: 'Stealth Candy', rarity: 'Common', category: 'Escaping', candy: true, dandyTapes: 35, dessaTapes: 70, shopExclusive: false, image: 'images/items/stealth-candy.webp', effect: 'Increases Stealth by +25% for 8s (12s with Glazed Fondant Bag).' },
    { id: 'stopwatch', name: 'Stopwatch', rarity: 'Common', category: 'Extracting', candy: false, dandyTapes: 18, dessaTapes: 36, shopExclusive: true, image: 'images/items/stopwatch.webp', effect: 'Widens your Skill Check window by +50 units for 15 seconds while extracting.' }
  ],

  cards: [
    // Gardenview General Voting Cards
    { id: 'times-up', name: "TIME'S UP", pool: 'Gardenview Special', priority: 'Challenge', effect: 'Transports the team to Dyle\'s Floor (spawns Floor 9+). Completing this lethal challenge permanently awards +50 Max Stamina for the entire rest of the run!' },
    { id: 'first-aid', name: 'First Aid / Medical Attention', pool: 'Gardenview (2× Pair)', priority: 'High', effect: 'Heals every injured Toon on the team by 1 Heart.' },
    { id: 'tech-savvy', name: 'Tech Savvy', pool: 'Gardenview (Single)', priority: 'High', effect: 'Permanently reduces the time required to complete every Machine by 5 seconds.' },
    { id: 'rehearsal', name: 'Rehearsal / Practice', pool: 'Gardenview (2× Pair)', priority: 'High', effect: 'Permanently reduces all Toon Active Ability cooldowns by 5 seconds.' },
    { id: 'well-paced', name: 'Well-Paced / Endurance', pool: 'Gardenview (2× Pair)', priority: 'High', effect: 'Permanently increases Max Stamina for every Toon by +10.' },
    { id: 'avaricious', name: 'Avaricious / Covetous', pool: 'Gardenview (2× Pair)', priority: 'High', effect: 'Slightly increases the spawn rate of rarer Items on Floors and inside Dandy\'s Shop.' },
    { id: 'electrician', name: 'Electrician', pool: 'Gardenview (Single)', priority: 'Moderate', effect: 'Lowers future Blackout chance (caps max Blackout odds at 25% instead of 30%, +1.5%/floor instead of +2%).' },
    { id: 'piping-tape', name: 'Piping Tape', pool: 'Gardenview (Single)', priority: 'Moderate', effect: 'Lowers future Ichor Leak floor hazard chance (25% max, +1.5%/floor).' },
    { id: 'suppression', name: 'Suppression', pool: 'Gardenview (Single)', priority: 'Moderate', effect: 'Reduces the speed boost Twisteds gain during Panic Mode by 5%.' },
    { id: 'decency', name: 'Decency / Etiquette', pool: 'Gardenview (2× Pair)', priority: 'Moderate', effect: 'Permanently adds +5 seconds to the Elevator Panic Mode timer.' },
    { id: 'frugal', name: 'Frugal', pool: 'Gardenview (Single)', priority: 'Moderate', effect: 'Applies a permanent 10% Tape discount to all items sold in Dandy\'s Elevator Shop.' },
    { id: 'spare-change', name: 'Spare Change / Penny Pincher', pool: 'Gardenview (2× Pair)', priority: 'Moderate', effect: 'Instantly grants +45 Tapes to every Toon on the team.' },
    { id: 'blind-grab', name: 'Blind Grab / Lost and Found', pool: 'Gardenview (2× Pair)', priority: 'Low', effect: 'Gives every Toon with a free slot 1 random Item (can roll BonBons and seasonal items!).' },
    { id: 'sparkplug', name: 'Sparkplug', pool: 'Gardenview (Single)', priority: 'Low', effect: 'Makes all Toons emit a slightly brighter light radius during Blackouts.' },
    { id: 'event-hazards', name: 'Frost Shield / Air Freshener / Party Crashers', pool: 'Seasonal Exclusive', priority: 'Seasonal', effect: 'Reduces the chance of seasonal floor hazards (Iced Over in Christmas, Spring Fever in Easter, Haunted Gala in Halloween) to 25% max.' },

    // The Labs Exclusive Cards (Nov 2026)
    { id: 'lab-bored', name: 'Bored', pool: 'The Labs (Twisteds)', priority: 'Lab Card', effect: 'Twisteds lose interest in chasing you 25% faster.' },
    { id: 'lab-strolling', name: 'Strolling', pool: 'The Labs (Twisteds)', priority: 'Lab Card', effect: 'All Twisteds patrol 15% slower while roaming.' },
    { id: 'lab-zigzag', name: 'Zigzag', pool: 'The Labs (Twisteds)', priority: 'Lab Card', effect: 'Twisteds react 50% slower to sudden changes in your movement direction.' },
    { id: 'lab-muffled', name: 'Muffled', pool: 'The Labs (Twisteds)', priority: 'Lab Card', effect: 'Reduces all Twisteds\' hearing detection radius by 15%.' },
    { id: 'lab-extra-charge', name: 'Extra Charge', pool: 'The Labs (Utility)', priority: 'Lab Card', effect: 'Multi-use items picked up (like Box o\' Chocolates or Gumballs) gain +1 extra charge.' },
    { id: 'lab-staying-power', name: 'Staying Power', pool: 'The Labs (Utility)', priority: 'Lab Card', effect: 'Most timed Item buffs last 20% longer.' },
    { id: 'lab-pick-me-up', name: 'Pick-Me-Up / Patch Up', pool: 'The Labs (Hearts)', priority: 'Lab Card', effect: 'Heals injured Toons by 1 Heart (Pick-Me-Up also refills Stamina to 100% for all Toons).' },
    { id: 'lab-thrifty', name: 'Thrifty & Tip Jar', pool: 'The Labs (Economy)', priority: 'Lab Card', effect: 'Thrifty discounts Dessa\'s Shop by 20%; Tip Jar hands every Toon +150 Tapes.' },
    { id: 'lab-roll-dice', name: 'Roll the Dice', pool: 'The Labs (Risk/Reward)', priority: 'Lab Card', effect: 'At each floor start: 60% chance all Toons move 12% faster, or 40% chance all Toons move 5% slower.' }
  ],

  statusEffects: [
    // Debuffs
    { id: 'slow', name: 'Slow (I / II / III)', kind: 'Debuff', color: '#eab308', tiers: 'I: -15% Speed · II: -25% Speed · III: -50% Speed', sources: 'Twisted Vee (Slow II), Twisted Bassie flowers/vines (Slow II–III), Twisted Rodger (Slow III), Glitter Glue (Slow I)', detail: 'Drastically cuts both Walk and Run speeds. Fully countered by Twisted Dyle\'s Train Whistle trinket or cleansed immediately by an Eject Button.' },
    { id: 'tired', name: 'Tired (I / II / III)', kind: 'Debuff', color: '#22c55e', tiers: 'I: 1.8 stam/s · II: 1.2 stam/s · III: 0.6 stam/s', sources: 'Twisted Astro chase & nightmare (Tired I–III), Twisted Bassie flowers (Tired II), Waxwell base passive', detail: 'Slows Stamina regeneration dramatically (at Tired III, refilling 200 stamina takes over 5 minutes without items!). Waxwell clears his own Tired II by activating Ignite.' },
    { id: 'confused', name: 'Confused (I / II / III)', kind: 'Debuff', color: '#a855f7', tiers: 'I: -25% Ext · II: -50% Ext · III: -75% Ext', sources: 'Twisted Shelly floor-wide (Confused I), Twisted Rodger (Confused III), Glisten Reflection teleport (Confused III)', detail: 'Slashes Machine Extraction Speed—at Confused III, even a 5★ extractor drops from 1.50 u/s down to just 0.37 u/s!' },
    { id: 'illness', name: 'Illness (I / II / III)', kind: 'Debuff', color: '#b45309', tiers: 'I: -15% SC Size · II: -25% SC Size · III: -50% SC Size', sources: 'Floor Events (Ichor Leak / Spring Fever)', detail: 'Shrinks your Skill Check target zone—making high-value skill checks much harder to hit cleanly without Thinking Cap or Paint Bucket.' },
    { id: 'crumby', name: 'Crumby', kind: 'Debuff', color: '#d97706', tiers: '-10% Extraction Speed & -30% Stamina Regen (8s)', sources: 'Twisted Ginger\'s cookie crumb trail', detail: 'Applies when walking across Twisted Ginger\'s lingering gingerbread crumbs and persists for 8 seconds after stepping off.' },
    { id: 'barnaby', name: 'BarnabyDoor (Latched)', kind: 'Debuff', color: '#38bdf8', tiers: '-30% Movement Speed + Reveals location to Twisted Finn', sources: 'Twisted Finn\'s 3rd hidden Ichor Puddle', detail: 'Twisted Barnaby latches onto you for 10s (solo) to 20s (4+ players), slowing your movement and broadcasting your position directly to Twisted Finn.' },
    { id: 'dazed', name: 'Dazed (Twisteds Only)', kind: 'Debuff', color: '#60a5fa', tiers: 'Stuns / slows attacking Twisteds', sources: 'Soulvester\'s Soul Shield (1.5s stun), Lab Floor completions (stuns Twisted Dessa 10s)', detail: 'Temporarily halts a Twisted in place, giving teammates critical escape windows.' },

    // Buffs
    { id: 'energized', name: 'Energized (I / II / III)', kind: 'Buff', color: '#facc15', tiers: 'I: +25% Speed · II: +50% Speed · III: +75% Speed', sources: 'Speed Candy, Tisha\'s Tidy Up!, Poppy\'s Panic Pop, Shelly\'s Problem Solver, Finn\'s Reel In', detail: 'Surges Walk and Run speed cleanly—at Energized III, a 5★ runner reaches 52.5 sprint speed!' },
    { id: 'sugar-rush', name: 'SugarRush', kind: 'Buff', color: '#f472b6', tiers: '+30% Speed & 3.12 Stamina/sec regen', sources: 'Gourdy\'s Sugar Rush passive (Elevator open & Panic Mode)', detail: 'Boosts both team Movement Speed and rapid stamina recovery at floor start and Panic Mode escape.' },
    { id: 'ignited', name: 'Ignited', kind: 'Buff', color: '#fb923c', tiers: '2× Ability Cooldown Recovery (5s on Toons / 30s buff on Twisteds)', sources: 'Waxwell\'s Ignite flame trail (Toons) / Twisted Waxwell\'s trail (Twisteds)', detail: 'Halves Active Ability cooldown wait time for teammates stepping in Waxwell\'s flame trail—but Twisted Waxwell\'s flames buff enemy Twisteds instead!' },
    { id: 'untargetable', name: 'Untargetable / Spared', kind: 'Buff', color: '#34d399', tiers: 'Hidden from Twisteds or Brief Invincibility', sources: 'Connie\'s Haunting Escape, Bobette\'s Precious Packaging, Smoke Bomb, Savory Charm (10s)', detail: 'Drops Twisted aggro or blocks damage briefly—note that Lethal Twisteds bypass invisibility and Savory Charm!' }
  ]
};
