// Dandy's World Complete Character Database (Verified against the Dandy's World Wiki - Dec 2026)
// 40 Playable Toons (5 Permanent Mains, 3 Holiday Mains, 2 Starters, 21 Regular, 9 Holiday Event) + 4 Lethal/NPC Toons
window.TOON_DATA = [
  // ===================== PERMANENT MAIN CHARACTERS (5) =====================
  {
    id: 'astro',
    name: 'Astro',
    fullName: 'Astro Novalite',
    species: 'Crescent Moon',
    category: 'Main',
    event: null,
    role: 'Support',
    secondaryRole: 'Stealth',
    hearts: 2,
    designation: 'M-002',
    pronouns: 'He/Him',
    releaseDate: '2024-06-14',
    accent: ['#8efcff', '#7062e1'],
    image: 'images/astro.png',
    quote: 'Sweet dreams... Let\'s get some rest.',
    description: 'A quiet, mysterious crescent-moon Toon wrapped in a cornflower blanket. With 5-star Stealth and stamina-restoring support powers, Astro keeps exhausted teammates running safely through deep floors.',
    stats: { skillCheck: 2, movementSpeed: 3, stamina: 2, stealth: 5, extractionSpeed: 4 },
    abilities: [
      {
        name: 'Nap Time',
        type: 'Active',
        cooldown: '55s',
        detail: 'Hold to release a pulse that fully restores Stamina to nearby Toons and boosts their Stamina regeneration by 50% for 10s. Restores 20% of Astro\'s Stamina per Toon reached. Collect Star Pillows (hold up to 10; spends up to 5) to expand pulse range.'
      },
      {
        name: 'Well Rested',
        type: 'Passive',
        detail: 'Regenerates Stamina 50% faster, sees the location and percentage of Toons below 50% Stamina across the map, and detects when they are being chased by a Twisted.'
      }
    ],
    costDisplay: '5,000 Ichor',
    ichorCost: 5000,
    requirements: [
      '5,000 Ichor',
      '100% Research on Twisted Astro',
      'Encounter Twisted Dandy'
    ],
    skinsCount: 11
  },
  {
    id: 'pebble',
    name: 'Pebble',
    fullName: 'Pebble Dancifer Jr.',
    species: 'Pet Rock',
    category: 'Main',
    event: null,
    role: 'Distractor',
    secondaryRole: 'Scout',
    hearts: 2,
    designation: 'M-001',
    pronouns: 'He/Him',
    releaseDate: '2024-06-14',
    accent: ['#d4d4d8', '#71717a'],
    image: 'images/pebble.png',
    quote: 'Bark! Arf! Arf!',
    description: 'Dandy\'s loyal faceted pet rock and the premier high-speed Distractor in Gardenview. Pebble\'s blazing 5-star Movement Speed and loud bark let him safely pull Twisteds away from extractors.',
    stats: { skillCheck: 3, movementSpeed: 5, stamina: 4, stealth: 3, extractionSpeed: 1 },
    abilities: [
      {
        name: 'Speak!',
        type: 'Active',
        cooldown: '60s',
        detail: 'Barks loudly, drastically dropping Stealth to -40 and alerting all nearby Twisteds to his exact location.'
      },
      {
        name: 'Fetch!',
        type: 'Passive',
        detail: 'Sniffs out nearby items across the floor, highlighting them when Pebble gets close.'
      }
    ],
    costDisplay: '3,750 Ichor',
    ichorCost: 3750,
    requirements: [
      '3,750 Ichor',
      '100% Research on Twisted Pebble',
      'Complete all Mastery Quests on Toodles'
    ],
    skinsCount: 11
  },
  {
    id: 'shelly',
    name: 'Shelly',
    fullName: 'Shelly Fossilian',
    species: 'Ammonite Shell',
    category: 'Main',
    event: null,
    role: 'Support',
    secondaryRole: 'Extractor',
    hearts: 2,
    designation: 'M-004',
    pronouns: 'She/Her',
    releaseDate: '2024-07-12',
    accent: ['#ffe1b9', '#b47b56'],
    image: 'images/shelly.png',
    quote: 'What a historical event! Teamwork makes the dream work!',
    description: 'An enthusiastic ammonite shell fossil who loves dinosaurs and teamwork. Shelly supercharges teammates\' machine extraction while darting between objectives with her post-machine speed burst.',
    stats: { skillCheck: 5, movementSpeed: 3, stamina: 2, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Inspiration',
        type: 'Active',
        cooldown: '60s',
        detail: 'Boosts a selected teammate\'s Extraction Speed by 75% for 15 seconds.'
      },
      {
        name: 'Problem Solver',
        type: 'Passive',
        detail: 'Gains a 25% Movement Speed boost for 10 seconds whenever any Machine on the floor is completed.'
      }
    ],
    costDisplay: '4,250 Ichor',
    ichorCost: 4250,
    requirements: [
      '4,250 Ichor',
      '100% Research on Twisted Shelly',
      'Complete all Mastery Quests on Tisha'
    ],
    skinsCount: 10
  },
  {
    id: 'sprout',
    name: 'Sprout',
    fullName: 'Sprout Seedly',
    species: 'Strawberry',
    category: 'Main',
    event: null,
    role: 'Healer',
    secondaryRole: 'Support',
    hearts: 2,
    designation: 'M-003',
    pronouns: 'He/Him',
    releaseDate: '2024-08-14',
    accent: ['#ff767e', '#6ee787'],
    image: 'images/sprout.png',
    quote: 'Three, two, one, DING! Fresh out of the oven!',
    description: 'A tall, caring strawberry chef wearing a pink-striped scarf. Sprout tracks every teammate\'s health across the map and bakes tape-powered heals to carry teams into marathon runs.',
    stats: { skillCheck: 2, movementSpeed: 4, stamina: 5, stealth: 3, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Baked Sweets',
        type: 'Active',
        cooldown: '100s · 100 Tapes',
        detail: 'Heals a targeted Toon by 1 Heart for 100 Tapes. Tape cost scales up when multiple Sprouts are in the same round.'
      },
      {
        name: 'Overprotective',
        type: 'Passive',
        detail: 'Reveals the live location and current Heart count of all other living Toons on the floor.'
      }
    ],
    costDisplay: '4,500 Ichor',
    ichorCost: 4500,
    requirements: [
      '4,500 Ichor',
      '100% Research on Twisted Sprout',
      'Complete all Mastery Quests on Cosmo'
    ],
    skinsCount: 13
  },
  {
    id: 'vee',
    name: 'Vee',
    fullName: 'Vee Version 1',
    species: 'Television',
    category: 'Main',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Intel',
    hearts: 2,
    designation: 'M-005',
    pronouns: 'She/Her',
    releaseDate: '2024-06-14',
    accent: ['#86efac', '#22c55e'],
    image: 'images/vee.png',
    quote: 'Found the solution! As simple as binary code!',
    description: 'A sharp-witted pistachio-green TV game-show host. Vee pairs 5-star Extraction Speed with unmatched floor-wide recon, highlighting both Twisteds and unfinished machines.',
    stats: { skillCheck: 4, movementSpeed: 2, stamina: 3, stealth: 2, extractionSpeed: 5 },
    abilities: [
      {
        name: 'Mic Check',
        type: 'Active',
        cooldown: '50s',
        detail: 'Highlights all Twisteds and uncompleted Machines across the entire floor for 5 seconds.'
      },
      {
        name: 'Camera Hijack',
        type: 'Passive',
        detail: 'Permanently highlights the 2 nearest uncompleted Machines for Vee.'
      }
    ],
    costDisplay: '4,500 Ichor',
    ichorCost: 4500,
    requirements: [
      '4,500 Ichor',
      '100% Research on Twisted Vee',
      'Complete all Mastery Quests on Brightney'
    ],
    skinsCount: 9
  },

  // ===================== HOLIDAY MAIN CHARACTERS (3) =====================
  {
    id: 'bobette',
    name: 'Bobette',
    fullName: 'Bobette Carolynne',
    species: 'Christmas Bauble',
    category: 'Event Main',
    event: 'Christmas',
    role: 'Support',
    secondaryRole: 'Survivalist',
    hearts: 2,
    designation: 'HM-001',
    pronouns: 'She/Her',
    releaseDate: '2025-01-10',
    accent: ['#fe4c5c', '#4cb661'],
    image: 'images/bobette.png',
    quote: 'Happy Holidays! What can I help you with?',
    description: 'The cheerful Christmas bauble Main Character and seasonal shopkeeper. Bobette can duck inside an invincible gift box to survive ambushes while passively energizing nearby teammates.',
    stats: { skillCheck: 4, movementSpeed: 3, stamina: 5, stealth: 2, extractionSpeed: 2 },
    statNotes: 'Moves at half walk speed (7.5) while invincible inside Precious Packaging.',
    abilities: [
      {
        name: 'Precious Packaging',
        type: 'Active',
        cooldown: '90s',
        detail: 'Covers herself inside a gift box for 8 seconds, becoming completely invincible while moving at half speed. Reactivate to emerge early (cooldown begins upon emerging).'
      },
      {
        name: 'Festive Aura',
        type: 'Passive',
        detail: 'Passively grants nearby Toons 50% faster Stamina regeneration and a 25% Movement Speed boost for 5 seconds.'
      }
    ],
    costDisplay: '3,000 Ornaments + 2,500 Ichor',
    ichorCost: 2500,
    requirements: [
      '3,000 Christmas Ornaments (Seasonal Event)',
      '2,500 Ichor',
      '100% Research on Twisted Bobette'
    ],
    skinsCount: 9
  },
  {
    id: 'bassie',
    name: 'Bassie',
    fullName: 'Bassie Bloomington',
    species: 'Easter Basket',
    category: 'Event Main',
    event: 'Easter',
    role: 'Support',
    secondaryRole: 'Distractor',
    hearts: 2,
    designation: 'HM-002',
    pronouns: 'She/Her',
    releaseDate: '2025-04-18',
    accent: ['#ffcdf5', '#a0e89e'],
    image: 'images/bassie.png',
    quote: 'Hello... Let me know how I can help...!',
    description: 'A gentle floral wicker basket and the Easter Event Main Character. Bassie combines 5-star speed and 4-star stealth with the unique ability to haul and drop items for her teammates.',
    stats: { skillCheck: 1, movementSpeed: 5, stamina: 4, stealth: 4, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Springful Sharing',
        type: 'Active',
        cooldown: 'None',
        detail: 'Drops items directly from her inventory onto the floor so other Toons can pick them up.'
      },
      {
        name: 'Easter Basket',
        type: 'Passive',
        detail: 'Grants an extra inventory slot, allowing Bassie to carry 1 additional item at all times.'
      }
    ],
    costDisplay: '3,000 Baskets + 2,500 Ichor',
    ichorCost: 2500,
    requirements: [
      '3,000 Easter Baskets (Seasonal Event)',
      '2,500 Ichor',
      '100% Research on Twisted Bassie'
    ],
    skinsCount: 7
  },
  {
    id: 'gourdy',
    name: 'Gourdy',
    fullName: 'Gourdy Holloway',
    species: 'Pumpkin',
    category: 'Event Main',
    event: 'Halloween',
    role: 'Extractor',
    secondaryRole: 'Support',
    hearts: 2,
    designation: 'HM-003',
    pronouns: 'He/Him',
    releaseDate: '2025-10-10',
    accent: ['#ed7c30', '#7ea94d'],
    image: 'images/gourdy.png',
    quote: 'Step right up... plenty of treats to go around.',
    description: 'The glowing Halloween pumpkin Main Character and the first Main with dual 5-star stats in Skill Check and Extraction Speed—balanced by fragile 1-star Stamina and Stealth.',
    stats: { skillCheck: 5, movementSpeed: 4, stamina: 1, stealth: 1, extractionSpeed: 5 },
    abilities: [
      {
        name: 'Trick or Treat',
        type: 'Active',
        cooldown: '35s',
        detail: 'Applies a random 20% stat boost (excluding Stealth; +50% to Skill Check chance) for 15 seconds to all Toons within range.'
      },
      {
        name: 'Sugar Rush',
        type: 'Passive',
        detail: 'Grants all players a 20% Movement Speed boost for 5 seconds when the Elevator opens and whenever Panic Mode begins.'
      }
    ],
    costDisplay: '3,000 Pumpkins + 2,500 Ichor',
    ichorCost: 2500,
    requirements: [
      '3,000 Halloween Pumpkins (Seasonal Event)',
      '2,500 Ichor',
      '100% Research on Twisted Gourdy'
    ],
    skinsCount: 10
  },

  // ===================== STARTER TOONS (2) =====================
  {
    id: 'boxten',
    name: 'Boxten',
    fullName: 'Boxten',
    species: 'Music Box',
    category: 'Starter',
    event: null,
    role: 'Extractor',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: 'SC-004',
    pronouns: 'He/Him',
    releaseDate: '2024-06-14',
    accent: ['#c084fc', '#66afdb'],
    image: 'images/boxten.png',
    quote: 'Winding up for a full-team run!',
    description: 'A shy purple music box wearing a blue bandana and one of the two free Starter Toons. Boxten shines in full 8-player lobbies, scaling his Extraction Speed with every living teammate.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 3, extractionSpeed: 3 },
    statNotes: 'Wind-Up compounds with each alive Toon, scaling extraction up to ~59.4% faster in a full 8-player lobby.',
    abilities: [
      {
        name: 'Wind-Up',
        type: 'Passive',
        detail: 'Gains 6% more Extraction Speed for every living Toon in the round (listed cap 48%; compounds up to ~59.4% with 8 Toons).'
      }
    ],
    costDisplay: 'Free Starter (or 100 Ichor)',
    ichorCost: 0,
    requirements: [
      'Free if chosen as your Starter Toon',
      '100 Ichor in Dandy\'s Store (if Poppy was chosen first)'
    ],
    skinsCount: 7
  },
  {
    id: 'poppy',
    name: 'Poppy',
    fullName: 'Poppy',
    species: 'Bubble',
    category: 'Starter',
    event: null,
    role: 'Survivalist',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: 'SC-003',
    pronouns: 'She/Her',
    releaseDate: '2024-06-14',
    accent: ['#ff84dc', '#62f2ff'],
    image: 'images/poppy.png',
    quote: 'Pop into action and stay optimistic!',
    description: 'An energetic, optimistic cyan bubble with an oversized pink bow and one of the two free Starter Toons. Her balanced 3-star spread and hit-triggered speed boost make her forgiving for newcomers.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 3, extractionSpeed: 3 },
    statNotes: 'When Panic Pop triggers on taking damage, Walk/Sprint speeds jump to 22.5 / 37.5 for 3 seconds.',
    abilities: [
      {
        name: 'Panic Pop',
        type: 'Passive',
        detail: 'Receives a 50% Movement Speed boost for 3 seconds whenever she is attacked by a Twisted.'
      }
    ],
    costDisplay: 'Free Starter (or 100 Ichor)',
    ichorCost: 0,
    requirements: [
      'Free if chosen as your Starter Toon',
      '100 Ichor in Dandy\'s Store (if Boxten was chosen first)'
    ],
    skinsCount: 8
  },

  // ===================== REGULAR TOONS (21) =====================
  {
    id: 'blot',
    name: 'Blot',
    fullName: 'Blot',
    species: 'Ink Blob',
    category: 'Regular',
    event: null,
    role: 'Distractor',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2025-05-23',
    accent: ['#94a3b8', '#475569'],
    image: 'images/blot.png',
    quote: '...',
    description: 'A silent, mime-styled slate-gray ink blob who leaves an inky trail. Blot uses 5-star Stamina and his tape-powered decoy Blot Jr. to redirect Twisteds during tense escapes.',
    stats: { skillCheck: 1, movementSpeed: 4, stamina: 5, stealth: 3, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Blot Jr.',
        type: 'Active',
        cooldown: '60s · 10 Tapes',
        detail: 'Places an ink decoy with 1 Heart that attracts nearby Twisteds. Costs 10 Tapes (+10 Tapes per additional Blot on the team).'
      }
    ],
    costDisplay: '3,000 Ichor',
    ichorCost: 3000,
    requirements: [
      '3,000 Ichor',
      'Complete all Mastery Quests on Looey',
      'Complete all Mastery Quests on Yatta'
    ],
    skinsCount: 8
  },
  {
    id: 'brightney',
    name: 'Brightney',
    fullName: 'Brightney',
    species: 'Lamp',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Intel',
    hearts: 3,
    designation: 'SC-005',
    pronouns: 'She/Her',
    releaseDate: '2024-06-14',
    accent: ['#f472b6', '#bf3065'],
    image: 'images/brightney.png',
    quote: 'Let\'s shed a little light on the darkness!',
    description: 'A magenta bell-lampshade Toon who naturally radiates a brighter glow during Blackouts. Despite having only 1-star Stealth, her 4-star Extraction and Twisted-revealing flash make her indispensable in the dark.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 4, stealth: 1, extractionSpeed: 4 },
    abilities: [
      {
        name: 'Night Light',
        type: 'Active',
        cooldown: '45s',
        detail: 'Shines bright light on Twisteds during Blackouts, making them visible to the team for 8 seconds.'
      }
    ],
    costDisplay: '1,250 Ichor',
    ichorCost: 1250,
    requirements: [
      '1,250 Ichor',
      'Experience 5 Blackouts'
    ],
    skinsCount: 6
  },
  {
    id: 'brusha',
    name: 'Brusha',
    fullName: 'Brusha',
    species: 'Paint Brush',
    category: 'Regular',
    event: null,
    role: 'Support',
    secondaryRole: 'Extractor',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2025-08-08',
    accent: ['#c084fc', '#9e8675'],
    image: 'images/brusha.png',
    quote: 'Every machine is just another canvas.',
    description: 'A deadpan, paint-dipped paintbrush artist in a white turtleneck and layered purple apron. Brusha paints nearby machines on a rapid 15-second cooldown to inspire faster team extraction.',
    stats: { skillCheck: 4, movementSpeed: 3, stamina: 3, stealth: 2, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Artistic Inspiration',
        type: 'Active',
        cooldown: '15s',
        detail: 'Paints artwork onto nearby machines, granting extracting Toons 25% faster Extraction Speed and a 15% higher Skill Check chance.'
      }
    ],
    costDisplay: '1,250 Ichor',
    ichorCost: 1250,
    requirements: [
      '1,250 Ichor',
      '25% Research on Twisted Brusha'
    ],
    skinsCount: 10
  },
  {
    id: 'connie',
    name: 'Connie',
    fullName: 'Connie (Boolynski)',
    species: 'Ghost',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Stealth',
    hearts: 3,
    designation: 'SC-012 (orig. HSC-006)',
    pronouns: 'She/Her',
    releaseDate: '2024-12-06',
    accent: ['#79cdd3', '#c2fafe'],
    image: 'images/connie.png',
    quote: 'Boo! Did I spook you?',
    description: 'A mischievous light-blue ghost who glows softly during Blackouts. Connie has 1-star Movement Speed, but her maximum 5-star Stealth and on-demand invisibility let her extract right under Twisteds\' noses.',
    stats: { skillCheck: 2, movementSpeed: 1, stamina: 3, stealth: 5, extractionSpeed: 4 },
    abilities: [
      {
        name: 'Haunting Escape',
        type: 'Active',
        cooldown: '50s',
        detail: 'Turns completely invisible for 5 seconds so Twisteds cannot notice her (Lethal Twisteds can still see her).'
      }
    ],
    costDisplay: '2,000 Ichor',
    ichorCost: 2000,
    requirements: [
      '2,000 Ichor',
      '50% Research on Twisted Connie'
    ],
    skinsCount: 10
  },
  {
    id: 'cosmo',
    name: 'Cosmo',
    fullName: 'Cosmo',
    species: 'Chocolate Swiss Roll',
    category: 'Regular',
    event: null,
    role: 'Healer',
    secondaryRole: 'Support',
    hearts: 3,
    designation: 'SC-001',
    pronouns: 'He/Him',
    releaseDate: '2024-08-14',
    accent: ['#c67b4b', '#7efed1'],
    image: 'images/cosmo.png',
    quote: 'Sharing is caring—take a heart!',
    description: 'A sweet chocolate Swiss roll pastry with star-shaped sprinkle freckles and Sprout\'s best baking buddy. Cosmo sacrifices his own Hearts to rescue injured teammates on the spot.',
    stats: { skillCheck: 1, movementSpeed: 3, stamina: 4, stealth: 4, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Sharing is Caring',
        type: 'Active',
        cooldown: '60s',
        detail: 'Gives 1 of his own Hearts to heal a targeted Toon. Cannot be activated when Cosmo is down to 1 Heart.'
      }
    ],
    costDisplay: '1,000 Ichor',
    ichorCost: 1000,
    requirements: [
      '1,000 Ichor',
      'Own 4 or more Toons'
    ],
    skinsCount: 9
  },
  {
    id: 'finn',
    name: 'Finn',
    fullName: 'Finn',
    species: 'Fish Bowl',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2024-08-14',
    accent: ['#4696d1', '#b5dfff'],
    image: 'images/finn.png',
    quote: 'Hook, line, and sinker—that\'s another machine done!',
    description: 'An energetic fishbowl Toon in an orange life jacket who keeps his toy fish Barnaby Wilikers inside his head. Finn excels at skill checks and rockets across the map whenever any machine finishes.',
    stats: { skillCheck: 4, movementSpeed: 3, stamina: 2, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Reel In',
        type: 'Passive',
        detail: 'Gains a 35% Movement Speed boost for 10 seconds whenever any Machine on the floor is completed.'
      }
    ],
    costDisplay: '500 Ichor',
    ichorCost: 500,
    requirements: [
      '500 Ichor',
      'Finish 15 Machines'
    ],
    skinsCount: 10
  },
  {
    id: 'flutter',
    name: 'Flutter',
    fullName: 'Flutter',
    species: 'Butterfly',
    category: 'Regular',
    event: null,
    role: 'Distractor',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2024-07-12',
    accent: ['#be8dff', '#aafffc'],
    image: 'images/flutter.png',
    quote: '... ♥',
    description: 'A silent, expressive pink butterfly with cyan heart-patterned wings. With 4-star Speed, 4-star Stamina, and a snappy forward dash, Flutter effortlessly dodges Twisteds in tight corridors.',
    stats: { skillCheck: 2, movementSpeed: 4, stamina: 4, stealth: 3, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Floaty Dash',
        type: 'Active',
        cooldown: '45s',
        detail: 'Dashes forward, drastically increasing Movement Speed for 0.75 seconds to break line of sight or clear hazards.'
      }
    ],
    costDisplay: '1,300 Ichor',
    ichorCost: 1300,
    requirements: [
      '1,300 Ichor',
      '100% Research on Twisted Flutter'
    ],
    skinsCount: 7
  },
  {
    id: 'gigi',
    name: 'Gigi',
    fullName: 'Gigi',
    species: 'Gachapon',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: 'SC-011',
    pronouns: 'She/Her',
    releaseDate: '2024-09-28',
    accent: ['#e75d67', '#8cf2ff'],
    image: 'images/gigi.png',
    quote: 'Ooh, let\'s see what I roll next!',
    description: 'A playful red gachapon capsule in an oversized star sweater. Gigi packs 5-star Skill Check and can pull random items—even rare Dandy\'s Shop gear—straight out of her head!',
    stats: { skillCheck: 5, movementSpeed: 3, stamina: 1, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Surprise!',
        type: 'Active',
        cooldown: '60s',
        detail: 'Grants herself a random item from any tier, including Dandy\'s Shop exclusives (excludes event-only, Lab-only, and Bonbon items).'
      }
    ],
    costDisplay: '2,000 Ichor',
    ichorCost: 2000,
    requirements: [
      '2,000 Ichor',
      '50% Research on Twisted Gigi',
      'Pick up 45 Rare or higher tier Items'
    ],
    skinsCount: 11
  },
  {
    id: 'glisten',
    name: 'Glisten',
    fullName: 'Glisten',
    species: 'Mirror',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: 'SC-007',
    pronouns: 'He/Him',
    releaseDate: '2024-08-14',
    accent: ['#ffdc9f', '#fdb9ff'],
    image: 'images/glisten.webp',
    quote: 'Flawless as always—simply dazzling!',
    description: 'A charismatic, perfectionist golden mirror wearing a big pink bow. Glisten blasts through machines with 5-star Extraction Speed and can teleport straight to any teammate through a mirror.',
    stats: { skillCheck: 2, movementSpeed: 3, stamina: 3, stealth: 2, extractionSpeed: 5 },
    abilities: [
      {
        name: 'Reflection',
        type: 'Active',
        cooldown: '100s',
        detail: 'Travels through a mirror to instantly teleport to a targeted Toon regardless of line of sight, inflicting Confused III on himself.'
      }
    ],
    costDisplay: '2,500 Ichor',
    ichorCost: 2500,
    requirements: [
      '2,500 Ichor',
      '50% Research on Twisted Glisten',
      'Finish 300 Machines'
    ],
    skinsCount: 7
  },
  {
    id: 'goob',
    name: 'Goob',
    fullName: 'Goob',
    species: 'Fluffy Craft',
    category: 'Regular',
    event: null,
    role: 'Distractor',
    secondaryRole: 'Support',
    hearts: 3,
    designation: 'SC-014',
    pronouns: 'He/Him',
    releaseDate: '2024-06-14',
    accent: ['#5a8ff7', '#ff5b65'],
    image: 'images/goob.png',
    quote: 'Time for a big hug!',
    description: 'Scraps\' affectionate, fluffy arts-and-crafts brother with stretchy mismatched paws. With low 2-star Stealth, 4-star Speed & Stamina, and a teammate-saving pull, Goob is a beloved Distractor-Support hybrid.',
    stats: { skillCheck: 3, movementSpeed: 4, stamina: 4, stealth: 2, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Hug!',
        type: 'Active',
        cooldown: '30s',
        detail: 'Extends his stretchy arms to pull another Toon straight to his position (requires direct line of sight).'
      }
    ],
    costDisplay: '1,750 Ichor',
    ichorCost: 1750,
    requirements: [
      '1,750 Ichor',
      'Complete 3 Mastery Quests on Scraps'
    ],
    skinsCount: 8
  },
  {
    id: 'looey',
    name: 'Looey',
    fullName: 'Looey',
    species: 'Balloon',
    category: 'Regular',
    event: null,
    role: 'Distractor',
    secondaryRole: 'Extractor',
    hearts: 3,
    designation: null,
    pronouns: 'He/They',
    releaseDate: '2024-12-06',
    accent: ['#8af277', '#b978f4'],
    image: 'images/looey.png',
    quote: 'Lighter on my feet with every pop!',
    description: 'A cheerful yellow, lime, and purple balloon clown who thrives on high-risk play. Looey starts with 3 Hearts and accelerates dramatically for every Heart he loses—becoming faster than 5-star sprinters at 1 Heart!',
    stats: { skillCheck: 4, movementSpeed: 3, stamina: 3, stealth: 2, extractionSpeed: 3 },
    statNotes: 'Heart of Helium boosts Walk/Sprint from 15/25 (3 Hearts) → 18/30 (2 Hearts) → 21/35 (1 Heart).',
    abilities: [
      {
        name: 'Heart of Helium',
        type: 'Passive',
        detail: 'Gains a +20% walk and run speed multiplier for each missing Heart (+40% total speed multiplier at 1 Heart). Resets when healed.'
      }
    ],
    costDisplay: '1,000 Ichor',
    ichorCost: 1000,
    requirements: [
      '1,000 Ichor',
      'Complete all Mastery Quests on Poppy'
    ],
    skinsCount: 10
  },
  {
    id: 'razzle-dazzle',
    name: 'Razzle & Dazzle',
    fullName: 'Razzle & Dazzle',
    species: 'Theatre Masks',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Distractor',
    hearts: 3,
    designation: 'SC-008A & SC-008B',
    pronouns: 'He/Him (Both)',
    releaseDate: '2024-06-14',
    accent: ['#f8fafc', '#92352e'],
    image: 'images/razzle-dazzle.png',
    quote: 'Comedy on the odd floors, Tragedy on the even!',
    description: 'Conjoined twin comedy-and-tragedy theatre masks who trade places every floor. On odd floors Razzle brings 5-star Movement Speed; on even floors Dazzle switches to 5-star Extraction Speed.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 3, extractionSpeed: 3 },
    statNotes: 'Odd Floors: 5★ Movement Speed / 1★ Extraction Speed. Even Floors: 1★ Movement Speed / 5★ Extraction Speed.',
    abilities: [
      {
        name: 'Comedy/Tragedy',
        type: 'Passive',
        detail: 'Swaps specialty every floor: gains 5-star Movement Speed (1-star Extraction) on odd-numbered floors, and 5-star Extraction Speed (1-star Movement) on even-numbered floors.'
      }
    ],
    costDisplay: '2,000 Ichor',
    ichorCost: 2000,
    requirements: [
      '2,000 Ichor'
    ],
    skinsCount: 10
  },
  {
    id: 'rodger',
    name: 'Rodger',
    fullName: 'Rodger',
    species: 'Magnifying Glass',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Research',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2024-06-14',
    accent: ['#7e75f1', '#7f6a5a'],
    image: 'images/rodger.png',
    quote: 'Every clue brings us closer to the truth.',
    description: 'A sharp-eyed, dapper magnifying glass detective in a dark tuxedo. Rodger is the go-to progression Toon for unlocking Main Characters thanks to his double Twisted Research passive.',
    stats: { skillCheck: 3, movementSpeed: 2, stamina: 3, stealth: 3, extractionSpeed: 4 },
    abilities: [
      {
        name: 'Detective',
        type: 'Passive',
        detail: 'Gains double Research percentage from both Research Capsules and encountering Twisteds.'
      }
    ],
    costDisplay: '1,000 Ichor',
    ichorCost: 1000,
    requirements: [
      '1,000 Ichor',
      '50% Research on any Twisted'
    ],
    skinsCount: 9
  },
  {
    id: 'scraps',
    name: 'Scraps',
    fullName: 'Scraps',
    species: 'Paper Craft Cat',
    category: 'Regular',
    event: null,
    role: 'Survivalist',
    secondaryRole: 'Extractor',
    hearts: 3,
    designation: 'SC-015',
    pronouns: 'She/Her',
    releaseDate: '2024-06-14',
    accent: ['#e8429d', '#ffc567'],
    image: 'images/scraps.png',
    quote: 'Crafty, clever, and quick on the grapple!',
    description: 'Goob\'s older sister—a clever yellow origami paper cat wearing a cupcake-liner dress. Scraps makes up for her 2-star Movement Speed with massive 5-star Stamina and a versatile grappling tail.',
    stats: { skillCheck: 2, movementSpeed: 2, stamina: 5, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Crafty Grapple',
        type: 'Active',
        cooldown: '25s',
        detail: 'Pulls herself rapidly toward a targeted Toon or Machine position (requires direct line of sight).'
      }
    ],
    costDisplay: '1,500 Ichor',
    ichorCost: 1500,
    requirements: [
      '1,500 Ichor',
      '50% Research on Twisted Goob'
    ],
    skinsCount: 8
  },
  {
    id: 'shrimpo',
    name: 'Shrimpo',
    fullName: 'Shrimpo',
    species: 'Shrimp',
    category: 'Regular',
    event: null,
    role: 'Challenge',
    secondaryRole: 'Hard Mode',
    hearts: 3,
    designation: 'SC-002',
    pronouns: 'He/Him',
    releaseDate: '2024-06-14',
    accent: ['#ef4444', '#ff9d30'],
    image: 'images/shrimpo.png',
    quote: 'I HATE EVERYTHING!!',
    description: 'Gardenview\'s perpetually furious shrimp and official Hard-Mode challenge character. Shrimpo is the only playable Toon with just 5 total stat stars (1★ in everything) and -99 Stealth.',
    stats: { skillCheck: 1, movementSpeed: 1, stamina: 1, stealth: 1, extractionSpeed: 1 },
    statNotes: 'Actual Stealth value is -99 (far below normal 1-star Stealth), making Twisteds lock onto Shrimpo immediately.',
    abilities: [
      {
        name: 'Bully',
        type: 'Passive',
        detail: 'Stealth is drastically lower (-99) than any other Toon. Only play Shrimpo if you are looking for an extreme challenge.'
      }
    ],
    costDisplay: '100 Ichor',
    ichorCost: 100,
    requirements: [
      '100 Ichor'
    ],
    skinsCount: 8
  },
  {
    id: 'squirm',
    name: 'Squirm',
    fullName: 'Squirm',
    species: 'Bookworm',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Burst',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2026-02-27',
    accent: ['#518ebe', '#9fd47e'],
    image: 'images/squirm.png',
    quote: 'Books taste even better when there\'s a machine to finish...',
    description: 'A six-segmented blue-and-mint bookworm who believes he\'s a caterpillar. Released in February 2026, Squirm brings 5-star Extraction Speed and can devour books to double his extraction rate.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 2, stealth: 2, extractionSpeed: 5 },
    abilities: [
      {
        name: 'Distressed Delicacy',
        type: 'Active',
        cooldown: '80s',
        detail: 'Hold to eat books and gain +100% Extraction Speed for 10 seconds. Standing near bookshelves makes the cooldown recover twice as fast.'
      }
    ],
    costDisplay: '3,000 Ichor',
    ichorCost: 3000,
    requirements: [
      '3,000 Ichor',
      '50% Research on Twisted Squirm',
      'Own 3 or more Titles'
    ],
    skinsCount: 5
  },
  {
    id: 'teagan',
    name: 'Teagan',
    fullName: 'Teagan',
    species: 'Teacup',
    category: 'Regular',
    event: null,
    role: 'Survivalist',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: null,
    pronouns: 'She/They',
    releaseDate: '2024-07-12',
    accent: ['#ffd8b1', '#ff9900'],
    image: 'images/teagan.png',
    quote: 'A warm cup of tea cures almost anything.',
    description: 'A poised, polite porcelain teacup in a starry gold gown and fluffy boa. Teagan is the queen of solo runs—able to convert collected Tapes directly into self-healing whenever she gets hurt.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 4, stealth: 2, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Tea Time',
        type: 'Active',
        cooldown: '100s · 75 Tapes',
        detail: 'Spends 75 Tapes to heal herself by 1 Heart.'
      }
    ],
    costDisplay: '1,250 Ichor',
    ichorCost: 1250,
    requirements: [
      '1,250 Ichor',
      'Buy 25 Items from Dandy\'s Elevator Shop'
    ],
    skinsCount: 7
  },
  {
    id: 'tisha',
    name: 'Tisha',
    fullName: 'Tisha',
    species: 'Tissue Box',
    category: 'Regular',
    event: null,
    role: 'Support',
    secondaryRole: 'Distractor',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2024-07-12',
    accent: ['#aafffc', '#41a9ff'],
    image: 'images/tisha.png',
    quote: 'Spick, span, and speeding right along!',
    description: 'A chipper cyan tissue box who is obsessed with keeping Gardenview spotless. Affordable and beginner-friendly, Tisha pulses speed boosts to allies while wiping away hazardous Ichor puddles.',
    stats: { skillCheck: 4, movementSpeed: 4, stamina: 2, stealth: 3, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Tidy Up!',
        type: 'Active',
        cooldown: '50s',
        detail: 'Emits a pulse that boosts nearby Toons\' Movement Speed by 25% for 5 seconds and clears any Ichor puddles within range.'
      }
    ],
    costDisplay: '500 Ichor',
    ichorCost: 500,
    requirements: [
      '500 Ichor'
    ],
    skinsCount: 10
  },
  {
    id: 'toodles',
    name: 'Toodles',
    fullName: 'Toodles',
    species: 'Eight Ball',
    category: 'Regular',
    event: null,
    role: 'Survivalist',
    secondaryRole: 'Stealth',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2024-06-14',
    accent: ['#9ca3af', '#4b5563'],
    image: 'images/toodles.png',
    quote: 'Watch this—I can handle it!',
    description: 'An energetic, playful 8-ball Toon eager to prove herself brave. Toodles pairs strong 4-star Stealth with a fast-recharging dice roll that buffs a random stat every 25 seconds.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 4, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Beginner\'s Luck',
        type: 'Active',
        cooldown: '25s',
        detail: 'Rolls for a 15% boost to a random Stat lasting 10 seconds.'
      }
    ],
    costDisplay: '350 Ichor',
    ichorCost: 350,
    requirements: [
      '350 Ichor',
      'Survive 15 Floors'
    ],
    skinsCount: 8
  },
  {
    id: 'waxwell',
    name: 'Waxwell',
    fullName: 'Waxwell',
    species: 'Candle',
    category: 'Regular',
    event: null,
    role: 'Support',
    secondaryRole: 'Distractor',
    hearts: 3,
    designation: 'SC-023',
    pronouns: 'He/Him',
    releaseDate: '2026-08-07',
    accent: ['#dc6686', '#eda47b'],
    image: 'images/waxwell.png',
    quote: 'I think other Toons don\'t understand US antagonists... With our DARK AND EVIL thoughts...',
    description: 'A dramatic purple wax candle introduced in August 2026 with dual 5-star Skill Check and Movement Speed. Lighting his wick clears his Tired II debuff and leaves a cooldown-halving flame trail for teammates.',
    stats: { skillCheck: 5, movementSpeed: 5, stamina: 1, stealth: 2, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Ignite',
        type: 'Active',
        cooldown: '60s',
        detail: 'Ignites his flame for 10s, removing his Tired II debuff, glowing brighter in Blackouts, and leaving a flame trail. Allies who touch the trail gain Ignited, recovering ability cooldowns twice as fast for 5s (excludes Waxwell, does not stack).'
      }
    ],
    costDisplay: '3,500 Ichor',
    ichorCost: 3500,
    requirements: [
      '3,500 Ichor',
      '50% Research on Twisted Waxwell',
      'Complete 3 Mastery Quests on Goob'
    ],
    skinsCount: 4
  },
  {
    id: 'yatta',
    name: 'Yatta',
    fullName: 'Yatta',
    species: 'Piñata',
    category: 'Regular',
    event: null,
    role: 'Extractor',
    secondaryRole: 'Support',
    hearts: 3,
    designation: 'SC-019',
    pronouns: 'She/Her',
    releaseDate: '2025-03-14',
    accent: ['#fdd965', '#fe81b6'],
    image: 'images/yatta.png',
    quote: 'Candy for everyone—party time!',
    description: 'A vibrant yellow, pink, and azure piñata bursting with energy. Yatta pairs 5-star Extraction Speed and 4-star Movement Speed with a generous shower of random candy items for the whole team.',
    stats: { skillCheck: 3, movementSpeed: 4, stamina: 1, stealth: 2, extractionSpeed: 5 },
    abilities: [
      {
        name: 'Piñata Party',
        type: 'Passive',
        detail: 'Drops 2 random candy items whenever she finishes a Machine, and drops 4 random candy items whenever she gets injured.'
      }
    ],
    costDisplay: '2,000 Ichor',
    ichorCost: 2000,
    requirements: [
      '2,000 Ichor',
      'Own 15 or more Toons',
      '50% Research on Twisted Yatta'
    ],
    skinsCount: 10
  },

  // ===================== HOLIDAY EVENT TOONS (9) =====================
  {
    id: 'rudie',
    name: 'Rudie',
    fullName: 'Rudie',
    species: 'Reindeer',
    category: 'Event',
    event: 'Christmas',
    role: 'Survivalist',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: 'HSC-003',
    pronouns: 'He/Him',
    releaseDate: '2025-01-10',
    accent: ['#ef4444', '#a27f69'],
    image: 'images/rudie.png',
    quote: 'Time to dash through the snow!',
    description: 'An adorable candy-cane-antlered reindeer whose red nose glows during Blackouts. Rudie combines an all-3-star stat spread with one of the shortest mobility dash cooldowns in the game.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Antler Charge',
        type: 'Active',
        cooldown: '23s',
        detail: 'Charges forward in a snappy burst with his antlers, briefly surging his Movement Speed for 0.4 seconds.'
      }
    ],
    costDisplay: '300 Ornaments',
    ichorCost: 300,
    requirements: [
      '300 Christmas Ornaments (Seasonal Event)'
    ],
    skinsCount: 8
  },
  {
    id: 'ginger',
    name: 'Ginger',
    fullName: 'Ginger',
    species: 'Gingerbread Cookie',
    category: 'Event',
    event: 'Christmas',
    role: 'Healer',
    secondaryRole: 'Support',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2025-01-10',
    accent: ['#d88762', '#fb92b8'],
    image: 'images/ginger.png',
    quote: 'Baked with love and extra frosting!',
    description: 'A frosted gingerbread cookie Toon with 4-star Stealth. Unlike Cosmo or Sprout\'s single-heart heals, Ginger can spend Tapes to restore a teammate all the way back to full Hearts!',
    stats: { skillCheck: 3, movementSpeed: 2, stamina: 3, stealth: 4, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Baked with Care!',
        type: 'Active',
        cooldown: '100s · 100 Tapes',
        detail: 'Heals a nearby targeted Toon to full Hearts for 100 Tapes. Each extra Ginger on the team increases cost by +50 Tapes and cooldown by +30s.'
      }
    ],
    costDisplay: '700 Ornaments',
    ichorCost: 700,
    requirements: [
      '700 Christmas Ornaments (Seasonal Event)',
      '50% Research on Twisted Ginger'
    ],
    skinsCount: 9
  },
  {
    id: 'coal',
    name: 'Coal',
    fullName: 'Coal',
    species: 'Pet Rock',
    category: 'Event',
    event: 'Christmas',
    role: 'Distractor',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2025-01-10',
    accent: ['#71717a', '#ef4444'],
    image: 'images/coal.png',
    quote: 'Grrr... *stomp*',
    description: 'Bobette\'s sturdy, sleepy-eyed boulder dog wearing a red festive satchel. With 4-star Speed, 4-star Stamina, and her reworked Avalanche! bark, Coal creates blinding snow trails that break Twisted chases.',
    stats: { skillCheck: 2, movementSpeed: 4, stamina: 4, stealth: 3, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Avalanche!',
        type: 'Active',
        cooldown: '90s',
        detail: 'Barks to trigger an Avalanche, leaving a trail of snow behind for 6 seconds. Snow patches block Twisted sightlines and halt chases; stacking snow in one spot makes it last longer.'
      }
    ],
    costDisplay: '1,500 Ornaments',
    ichorCost: 1500,
    requirements: [
      '1,500 Christmas Ornaments (Seasonal Event)',
      'Own 15 or more Trinkets'
    ],
    skinsCount: 8
  },
  {
    id: 'eggson',
    name: 'Eggson',
    fullName: 'Eggson',
    species: 'Hard-Boiled Egg',
    category: 'Event',
    event: 'Easter',
    role: 'Extractor',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2025-04-18',
    accent: ['#fabf4a', '#e8aa77'],
    image: 'images/eggson.png',
    quote: 'Just needs a good tap with the ol\' cane!',
    description: 'A gentle, bespectacled hard-boiled egg gentleman carrying an orange cane. Eggson kicks off every new machine with an instant 20% completion boost on first touch.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'Fixer Upper',
        type: 'Passive',
        detail: 'The first time Eggson interacts with any Machine, he taps it with his cane to instantly grant 20% total completion (once per machine per player).'
      }
    ],
    costDisplay: '300 Baskets',
    ichorCost: 300,
    requirements: [
      '300 Easter Baskets (Seasonal Event)'
    ],
    skinsCount: 6
  },
  {
    id: 'flyte',
    name: 'Flyte',
    fullName: 'Flyte',
    species: 'Butterfly',
    category: 'Event',
    event: 'Easter',
    role: 'Support',
    secondaryRole: 'Extractor',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2025-04-18',
    accent: ['#b4fcff', '#fface3'],
    image: 'images/flyte.png',
    quote: 'Catch the breeze and keep moving!',
    description: 'Flutter\'s tall, pastel-cyan butterfly brother draped in a dark cyan cloak. Flyte pairs 4-star Speed and 4-star Extraction with deployable wind zones that accelerate teammates passing through.',
    stats: { skillCheck: 2, movementSpeed: 4, stamina: 2, stealth: 3, extractionSpeed: 4 },
    abilities: [
      {
        name: 'Gust',
        type: 'Active',
        cooldown: '50s',
        detail: 'Places a wind Gust at his location for 10 seconds. Any Toon entering gains a +15% Movement Speed boost while inside and for 3 seconds after leaving.'
      }
    ],
    costDisplay: '700 Baskets',
    ichorCost: 700,
    requirements: [
      '700 Easter Baskets (Seasonal Event)',
      '50% Research on Twisted Flyte'
    ],
    skinsCount: 6
  },
  {
    id: 'cocoa',
    name: 'Cocoa',
    fullName: 'Cocoa',
    species: 'Chocolate Bunny',
    category: 'Event',
    event: 'Easter',
    role: 'Support',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2025-04-18',
    accent: ['#c6865c', '#fde68a'],
    image: 'images/cocoa.png',
    quote: 'Have a sweet Bonbon for the road!',
    description: 'A frosted chocolate bunny with a heart-shaped nose and 4-star Speed & Stealth. Cocoa drops sharable Bonbon candies that supercharge both Extraction and Movement Speed.',
    stats: { skillCheck: 3, movementSpeed: 4, stamina: 2, stealth: 4, extractionSpeed: 2 },
    abilities: [
      {
        name: 'Bonbon',
        type: 'Active',
        cooldown: '40s',
        detail: 'Drops a Bonbon candy anyone can pick up and eat for +50% Extraction Speed and +25% Movement Speed for 10 seconds.'
      }
    ],
    costDisplay: '1,500 Baskets',
    ichorCost: 1500,
    requirements: [
      '1,500 Easter Baskets (Seasonal Event)',
      '100% Research on 5 Twisteds'
    ],
    skinsCount: 7
  },
  {
    id: 'ribecca',
    name: 'Ribecca',
    fullName: 'Ribecca',
    species: 'Skeleton',
    category: 'Event',
    event: 'Halloween',
    role: 'Survivalist',
    secondaryRole: 'All-Rounder',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2025-10-10',
    accent: ['#6dfe59', '#9333ea'],
    image: 'images/ribecca.png',
    quote: 'Debuffs? Those just rattle my bones in a good way!',
    description: 'A stylish Halloween skeleton in a checkered purple-and-neon-green sweater. Ribecca shrugs off almost all negative status effects and converts blocked debuffs straight into random buffs.',
    stats: { skillCheck: 3, movementSpeed: 3, stamina: 3, stealth: 3, extractionSpeed: 3 },
    abilities: [
      {
        name: 'The Undead',
        type: 'Passive',
        detail: 'Immune to applied debuffs (excluding Trinkets). Whenever a debuff is blocked, she gains a random 10-second buff in its place.'
      }
    ],
    costDisplay: '300 Pumpkins',
    ichorCost: 300,
    requirements: [
      '300 Halloween Pumpkins (Seasonal Event)'
    ],
    skinsCount: 8
  },
  {
    id: 'soulvester',
    name: 'Soulvester',
    fullName: 'Soulvester',
    species: 'Ghostly Knight',
    category: 'Event',
    event: 'Halloween',
    role: 'Extractor',
    secondaryRole: 'Support',
    hearts: 3,
    designation: null,
    pronouns: 'He/Him',
    releaseDate: '2025-10-10',
    accent: ['#80d6b2', '#9ca3af'],
    image: 'images/soulvester.png',
    quote: 'Stand behind my shield—no Twisted shall pass!',
    description: 'A noble pale-green ghost haunting a suit of knight armor. Soulvester sacrifices mobility (1★ Speed & Stamina) for devastating dual 5-star Skill Check & Extraction plus a heroic teleporting bodyguard shield.',
    stats: { skillCheck: 5, movementSpeed: 1, stamina: 1, stealth: 3, extractionSpeed: 5 },
    abilities: [
      {
        name: 'Soul Shield',
        type: 'Active',
        detail: 'Spends 1 Heart to guard an ally, teleporting to block the next hit they would take and stunning the attacking Twisted for 1.5s. Grants +1★ Speed while guarding and +3★ Speed for 2s after defending.'
      }
    ],
    costDisplay: '700 Pumpkins',
    ichorCost: 700,
    requirements: [
      '700 Halloween Pumpkins (Seasonal Event)',
      '50% Research on Twisted Soulvester'
    ],
    skinsCount: 8
  },
  {
    id: 'eclipse',
    name: 'Eclipse',
    fullName: 'Eclipse',
    species: 'Werewolf',
    category: 'Event',
    event: 'Halloween',
    role: 'Distractor',
    secondaryRole: 'Survivalist',
    hearts: 3,
    designation: null,
    pronouns: 'She/Her',
    releaseDate: '2025-10-10',
    accent: ['#8b9cb2', '#f0676a'],
    image: 'images/eclipse.png',
    quote: 'When the lights go out, the hunt begins!',
    description: 'A blue-gray Halloween werewolf marked with a glowing pink crescent moon. Eclipse truly comes alive during Blackouts—transforming to gain glowing vision, massive speed, extra stamina, and Twisted highlights.',
    stats: { skillCheck: 3, movementSpeed: 4, stamina: 3, stealth: 2, extractionSpeed: 3 },
    statNotes: 'During Blackouts: Movement Speed surges to Walk 21 / Sprint 33 (+20%), Stamina multiplies by 1.6× (240), and all Twisteds are briefly highlighted.',
    abilities: [
      {
        name: 'Total Eclipse',
        type: 'Passive',
        detail: 'Transforms into a werewolf during Blackouts—glowing, gaining +2 Stamina stars (1.6× capacity), +20% Movement Speed, and briefly highlighting all Twisteds on the floor.'
      }
    ],
    costDisplay: '1,500 Pumpkins',
    ichorCost: 1500,
    requirements: [
      '1,500 Halloween Pumpkins (Seasonal Event)',
      'Own 5 or more Toons'
    ],
    skinsCount: 7
  },

  // ===================== LETHAL / UNPLAYABLE NPC TOONS (4) =====================
  {
    id: 'dandy',
    name: 'Dandy',
    fullName: 'Dandicus Dancifer',
    species: 'Rainbow Flower',
    category: 'Lethal',
    event: null,
    role: 'Shopkeeper / NPC',
    secondaryRole: 'Lethal',
    hearts: 3,
    designation: 'L-001',
    pronouns: 'He/They/It',
    releaseDate: '2024-06-14',
    accent: ['#ff5263', '#52ff5c'],
    image: 'images/dandy.png',
    quote: 'Hi there! Welcome to my Shop!',
    description: 'The titular rainbow-petaled mascot of Dandy\'s World and Gardenview\'s shopkeeper. Dandy sells Toons, Trinkets, and Elevator items—but ignore his shop too often and you\'ll meet his Lethal Twisted form!',
    stats: { skillCheck: 5, movementSpeed: 5, stamina: 5, stealth: 5, extractionSpeed: 5 },
    statNotes: 'Developer-exclusive 25-star stats (playable in Roleplay Mode only).',
    abilities: [
      {
        name: 'Dandy\'s World',
        type: 'Passive',
        detail: 'The star of the show. Developer-only character outside of Roleplay Mode.'
      }
    ],
    costDisplay: 'Developer / Roleplay Only',
    ichorCost: 999999,
    requirements: [
      'Unobtainable in standard runs (Developer-exclusive; playable in Roleplay Mode)'
    ],
    skinsCount: 4
  },
  {
    id: 'dyle',
    name: 'Dyle',
    fullName: 'Dyle Timesly',
    species: 'Pocket Watch',
    category: 'Lethal',
    event: null,
    role: 'Shopkeeper / NPC',
    secondaryRole: 'Lethal',
    hearts: 3,
    designation: 'OA-001',
    pronouns: 'She/He',
    releaseDate: '2025-08-08',
    accent: ['#ba9b6a', '#9c52ff'],
    image: 'images/dyle.png',
    quote: 'Hello! Take your time to browse the things I have for sale.',
    description: 'A dapper golden pocket watch with rainbow clock ticks and a sharp pinstripe suit. Introduced in August 2025 as Operational Assistant OA-001, Dyle runs the cosmetics shop for skins, stickers, and UGC.',
    stats: { skillCheck: 5, movementSpeed: 5, stamina: 5, stealth: 5, extractionSpeed: 5 },
    statNotes: 'Developer-exclusive 25-star Lethal Toon.',
    abilities: [
      {
        name: 'Dyle\'s World',
        type: 'Passive',
        detail: 'The star of the show. Developer-only character.'
      }
    ],
    costDisplay: 'Developer Only',
    ichorCost: 999999,
    requirements: [
      'Unobtainable in standard runs (Developer-exclusive)'
    ],
    skinsCount: 4
  },
  {
    id: 'dioda',
    name: 'Dioda',
    fullName: 'Dioda Watts',
    species: 'Power Box',
    category: 'Lethal',
    event: null,
    role: 'Shopkeeper / NPC',
    secondaryRole: 'Lethal',
    hearts: 3,
    designation: 'OA-002',
    pronouns: 'She/Her',
    releaseDate: '2026-11-20',
    accent: ['#5280ff', '#ff5263'],
    image: 'images/dioda.webp',
    quote: 'I\'ve alwayz wondered what a hug feelz like in general!',
    description: 'Introduced in the November 2026 Full Release alongside Dessa, Dioda Watts is a rainbow-wired voltage box who tends the shop for Cards and Ambrosia Vials in The Labs.',
    stats: { skillCheck: 5, movementSpeed: 5, stamina: 5, stealth: 5, extractionSpeed: 5 },
    statNotes: 'Developer-exclusive 25-star Lethal Toon (playable in Roleplay Mode).',
    abilities: [
      {
        name: 'Center of Life',
        type: 'Passive',
        detail: 'The one who feeds life to the center. Her eye sees all.'
      }
    ],
    costDisplay: 'Developer / Roleplay Only',
    ichorCost: 999999,
    requirements: [
      'Unobtainable in standard runs (Developer-exclusive; playable in Roleplay Mode)'
    ],
    skinsCount: 2
  },
  {
    id: 'dessa',
    name: 'Dessa',
    fullName: 'Dr. Medessa Injectine',
    species: 'Syringe',
    category: 'Lethal',
    event: null,
    role: 'NPC Coordinator',
    secondaryRole: 'Lethal',
    hearts: 3,
    designation: 'OA-003',
    pronouns: 'She/Her',
    releaseDate: '2026-11-20',
    accent: ['#c0d3d5', '#ff5263'],
    image: 'images/dessa.webp',
    quote: 'I must confess that I agree with the need for that parasitic weed\'s "Ichor Operation."',
    description: 'A sharp, rainbow-graduated syringe scientist introduced in the November 2026 Full Release. Dr. Medessa Injectine coordinates operations in The Labs, awarding Ambrosia and scaling runs by performance.',
    stats: { skillCheck: 5, movementSpeed: 5, stamina: 5, stealth: 5, extractionSpeed: 5 },
    statNotes: 'Developer-exclusive 25-star Lethal Toon.',
    abilities: [
      {
        name: 'Dessa\'s World',
        type: 'Passive',
        detail: 'The star of the show. Developer-only character.'
      }
    ],
    costDisplay: 'Developer Only',
    ichorCost: 999999,
    requirements: [
      'Unobtainable in standard runs (Developer-exclusive)'
    ],
    skinsCount: 2
  }
];
