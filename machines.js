// Dandy's World Machine Types & Extraction Mechanics Database (Verified Dec 2026)
window.MACHINE_DATA = [
  {
    id: 'default',
    name: 'Default (Striped) Machine',
    shortName: 'Default',
    badge: 'Core · Solo',
    badgeTone: 'gold',
    mode: 'Solo (1 Player)',
    accentColor: '#ffc80c',
    spawnSummary: 'Gardenview Floor 1+ · The Labs Floor 1+',
    spawnRates: [
      { label: 'Floor 1', value: '100%' },
      { label: 'Floors 2–4', value: '70%' },
      { label: 'Floors 5–9', value: '55%' },
      { label: 'Floor 10+', value: '40%' }
    ],
    summary:
      'The classic Gardenview Ichor Extraction Machine. Fill the glass tank by turning the front valve while timing linear Skill Checks on a striped black bar.',
    spotterCues: [
      'Tall glass Ichor cylinder with yellow-and-black hazard stripes along the lower base',
      'Single circular red valve wheel mounted on the front control box',
      'Round top indicator lamp: Red when idle, pulsing Amber while extracting, Bright Green when 100% complete'
    ],
    stateNotes: {
      idle: 'Empty glass cylinder with a dark red beacon on top. Safe to approach if no Twisteds are patrolling.',
      extracting: 'Black Ichor rises inside the glass tank while the valve spins and the top lamp pulses warm amber.',
      completed: 'Tank is full of Ichor and the top lamp turns bright green—awards Ichor and Tapes and cannot be re-extracted.',
      hud: 'Bottom-center black bar with gray striped border. Hit the Skill Check button as the red needle crosses the dark green (Good) or center light green (Great) zone.'
    },
    controls: [
      { keys: 'Hold E / Tap', action: 'Turn valve to extract Ichor' },
      { keys: 'Space / Click', action: 'Hit linear Skill Check zone' },
      { keys: 'Move Away', action: 'Detach (blocked while a Skill Check is active)' }
    ],
    steps: [
      {
        title: 'Attach & Turn Valve',
        detail: 'Interact with the front valve to begin pumping Ichor. Base machine requires 45 units (40 with Tech Savvy), scaling directly with your Extraction Speed star rating.'
      },
      {
        title: 'Time the Linear Needle',
        detail: 'A red needle sweeps left-to-right across a black bar. Hit the center light-green zone (1/3 of the window) for a Great Job bonus (+2.2% to +6.7% instant progress).'
      },
      {
        title: 'Watch the Lock-In',
        detail: 'You cannot voluntarily leave while a Skill Check is on screen without failing it. Finish the check cleanly before bolting if a Twisted walks around the corner.'
      }
    ],
    statsUsed: [
      { key: 'extractionSpeed', label: 'Extraction Speed', color: 'var(--cat-extract)', note: 'Sets base fill rate (0.75–1.50 u/s)' },
      { key: 'skillCheck', label: 'Skill Check', color: 'var(--cat-skill)', note: 'Widens bar window & boosts Great Job bonus' }
    ],
    skillCheck: {
      type: 'Linear Bar (Left → Right)',
      goodZone: 'Outer Dark Green (2/3 of window) — keeps extracting with no bonus',
      greatZone: 'Center Light Green (1/3 of window) — adds +2.2% to +6.7% instant progress',
      failPenalty: 'Briefly halts progress & alerts nearby Twisteds (mitigated by Mime Makeup)',
      cooldown: '4.0s cooldown after a Skill Check spawns, then rolls every second',
      lockIn: 'Locked onto machine until check resolves or a Twisted knocks you off'
    },
    bestToons: ['vee', 'shelly', 'gourdy', 'glisten', 'yatta'],
    bestTrinkets: ['magnifying-glass', 'participation-award', 'vee-s-remote', 'mime-makeup'],
    twistedWarnings: [
      { toonId: 'astro', note: 'Beelines to failed Skill Checks and drains 50% of the machine if he reaches it!' },
      { toonId: 'shelly', note: 'Floor-wide Confused I cuts Extraction Speed by -25% on Default machines.' },
      { toonId: 'connie', note: 'Can haunt idle machines—watch for spectral glow before grabbing the valve.' }
    ],
    simulatorType: 'default'
  },
  {
    id: 'circle',
    name: 'Circle (Radial) Machine',
    shortName: 'Circle',
    badge: 'Radial · Solo',
    badgeTone: 'sky',
    mode: 'Solo (1 Player)',
    accentColor: '#38bdf8',
    spawnSummary: 'Gardenview Floor 2+ · The Labs Floor 1+',
    spawnRates: [
      { label: 'Floor 1 (GV)', value: '0%' },
      { label: 'Floors 2–4', value: '30%' },
      { label: 'Floors 5–9', value: '35%' },
      { label: 'Floor 10+', value: '40%' }
    ],
    summary:
      'Identified by a circular metallic gauge above the valve. Extraction speed works like Default, but Skill Checks shrink inward as a red ring toward a risky inner Gold ring.',
    spotterCues: [
      'Large circular metallic dial/gauge mounted directly above the valve',
      'Blue-tinted trim around the dial housing distinguishes it from standard striped machines',
      'Skill Checks pop up at random positions on screen instead of always bottom-center'
    ],
    stateNotes: {
      idle: 'Circular pressure dial rests at zero above the front valve; red top beacon indicates it still needs extraction.',
      extracting: 'Dial needle sweeps upward as Ichor fills the cylinder; radial Skill Check rings can appear anywhere on screen.',
      completed: 'Pressure dial pins to MAX and the top indicator turns bright green.',
      hud: 'A shrinking red ring collapses toward the center. Hit Space inside Light Grey (Good) or the inner Gold ring (Great). Going too late into the dark center is an instant MISS.'
    },
    controls: [
      { keys: 'Hold E / Tap', action: 'Turn valve to extract Ichor' },
      { keys: 'Space / Click', action: 'Stop the shrinking red ring in Grey or Gold' },
      { keys: 'Eyes Up', action: 'Watch random screen spawn positions' }
    ],
    steps: [
      {
        title: 'Spot the Circular Gauge',
        detail: 'Look above the valve for the round pressure dial. Base fill rate still uses Extraction Speed, so fast extractors remain strong here.'
      },
      {
        title: 'Track the Shrinking Ring',
        detail: 'A red ring shrinks inward across a dark-grey circle. Higher Skill Check stars slow down the ring speed, giving you far more reaction time.'
      },
      {
        title: 'Respect the Inner Gold Edge',
        detail: 'Unlike Default (where Great sits safely in the middle), Gold is on the inner rim right next to the center fail zone—pressing a split second late triggers MISS!'
      }
    ],
    statsUsed: [
      { key: 'extractionSpeed', label: 'Extraction Speed', color: 'var(--cat-extract)', note: 'Sets base fill rate (0.75–1.50 u/s)' },
      { key: 'skillCheck', label: 'Skill Check', color: 'var(--cat-skill)', note: 'Slows ring shrink speed & enlarges Gold ring' }
    ],
    skillCheck: {
      type: 'Shrinking Radial Ring (Random Screen Pos)',
      goodZone: 'Outer Light Grey ring (2/3 of target band)',
      greatZone: 'Inner Gold ring (1/3 of target band, borders center fail zone) — generous Great bonus',
      failPenalty: 'Displays MISS, halts extraction, and alerts nearby Twisteds',
      cooldown: '4.0s cooldown after spawn, then rolls every second',
      lockIn: 'Locked onto machine while the ring is active'
    },
    bestToons: ['shelly', 'gigi', 'gourdy', 'waxwell', 'vee'],
    bestTrinkets: ['magnifying-glass', 'participation-award', 'thinking-cap', 'vee-s-remote'],
    twistedWarnings: [
      { toonId: 'vee', note: 'Pop-up ads can cover random-position Circle Skill Checks—clear ads immediately!' },
      { toonId: 'astro', note: 'Missing the risky inner Gold rim will draw Twisted Astro straight to your tank.' }
    ],
    simulatorType: 'circle'
  },
  {
    id: 'treadmill',
    name: 'Treadmill Machine',
    shortName: 'Treadmill',
    badge: 'Speed & Stamina · Solo',
    badgeTone: 'mint',
    mode: 'Solo (1 Player)',
    accentColor: '#34d399',
    spawnSummary: 'Gardenview Floor 5+ · The Labs Floor 1+',
    spawnRates: [
      { label: 'Floors 1–4 (GV)', value: '0%' },
      { label: 'Floors 5–9', value: '10%' },
      { label: 'Floor 10+', value: '20%' },
      { label: 'The Labs F1+', value: 'Active' }
    ],
    summary:
      'A full running belt attached to the Ichor tank with a triangular beacon on top. Extraction Speed does nothing here—progress scales purely off your Movement Speed and Sprinting!',
    spotterCues: [
      'Elongated dark rubber treadmill belt and side handrails extending from the tank base',
      'Triangular indicator light on top instead of the usual round bulb',
      'No front valve—your Toon physically jogs or sprints on the belt to power the pump'
    ],
    stateNotes: {
      idle: 'Static treadmill deck with a red triangular warning beacon above the tank.',
      extracting: 'Belt rolls rapidly under your Toon; hold Sprint to burn Stamina for much faster Ichor generation.',
      completed: 'Belt locks down and the triangular beacon glows bright green.',
      hud: 'A segmented cyan sweat droplet appears center-screen with a 5.0s countdown. Rapidly spam Space/Click 4–8 times (based on Skill Check ★) to fill every segment before time runs out!'
    },
    controls: [
      { keys: 'E / Tap', action: 'Step onto the treadmill belt' },
      { keys: 'Hold Shift', action: 'Sprint on belt (faster fill, drains Stamina)' },
      { keys: 'Spam Space', action: 'Fill segmented sweat droplet (4–8 clicks in 5s)' }
    ],
    steps: [
      {
        title: 'Send Your Fast Runners',
        detail: 'Extraction Speed is ignored on Treadmills! High Movement Speed + Stamina Toons (like Pebble, Looey, or Eclipse) shred these machines far faster than slow extractors.'
      },
      {
        title: 'Pace Your Stamina',
        detail: 'Hold Sprint while running on the belt to surge progress, but keep at least ~40 Stamina in reserve in case a Twisted rounds the corner.'
      },
      {
        title: 'Mash the Sweat Droplet',
        detail: 'Every 4.8s after finishing one, a sweat droplet spawns with a 5s timer. Click 8× (1★ SC) down to 4× (5★ SC). Passing gives no bonus units, but failing ejects you with -70% walk / -80% run speed for 5s!'
      }
    ],
    statsUsed: [
      { key: 'movementSpeed', label: 'Movement Speed', color: 'var(--cat-speed)', note: 'Directly controls fill speed (Walk & Run)' },
      { key: 'stamina', label: 'Stamina', color: 'var(--cat-stamina)', note: 'Fuels sprinting on the belt for burst speed' },
      { key: 'skillCheck', label: 'Skill Check', color: 'var(--cat-skill)', note: 'Reduces required droplet clicks (8 → 4)' }
    ],
    skillCheck: {
      type: 'Sweat Droplet Rapid-Tap (5.0s timer)',
      goodZone: 'No separate Good zone — meeting the click count always registers "Great Job!"',
      greatZone: 'Formula: 9 − (SkillCheckSize ÷ 50) clicks (1★ = 8 clicks, 3★ = 6, 5★ = 4). Gives 0 bonus progress.',
      failPenalty: 'Ejects you + inflicts -70% walk / -80% run speed & disables sprinting for 5s (Ribecca is immune)',
      cooldown: 'Guaranteed every 4.8s after completing the previous check',
      lockIn: 'Cannot spawn immediately on attach, giving safer quick-checks'
    },
    bestToons: ['pebble', 'looey', 'flutter', 'yatta', 'ribecca'],
    bestTrinkets: ['dog-plush', 'speedy-shoes', 'water-cooler', 'pink-bow'],
    twistedWarnings: [
      { toonId: 'pebble', note: 'Getting ejected with -80% run speed while Twisted Pebble is roaming is almost always lethal—never miss the droplet!' },
      { toonId: 'astro', note: 'Tired debuff ruins Stamina recovery for Treadmill sprinting.' }
    ],
    simulatorType: 'treadmill'
  },
  {
    id: 'arcade',
    name: 'Arcade (Swimmy Barnaby) Machine',
    shortName: 'Arcade',
    badge: 'Minigame · Solo',
    badgeTone: 'purple',
    mode: 'Solo (1 Player)',
    accentColor: '#c084fc',
    spawnSummary: 'Gardenview Floor 5+ · The Labs Floor 1+',
    spawnRates: [
      { label: 'Floors 1–4 (GV)', value: '0%' },
      { label: 'Floor 5+ (GV)', value: 'Active' },
      { label: 'The Labs F1+', value: 'Active' },
      { label: 'Safe Detach', value: 'Anytime' }
    ],
    summary:
      'Known in-game as the Swimmy Barnaby Machine. Features a glowing green CRT arcade monitor above the valve where you flap Barnaby through seaweed gaps and grab gold coins.',
    spotterCues: [
      'Chunky retro arcade CRT monitor glowing phosphor-green mounted above the valve',
      'Pixelated Barnaby fish icon visible on the screen from medium distance',
      'Displays a bright "YOU WIN!" screen once finished or "GAME OVER" on a crash'
    ],
    stateNotes: {
      idle: 'Phosphor-green CRT monitor idles on the Swimmy Barnaby title screen above the valve.',
      extracting: 'Live side-scrolling Flappy-style minigame plays on the screen—flap through seaweed gaps and collect yellow coins.',
      completed: 'Screen locks onto a celebratory "YOU WIN!" banner and the top light turns bright green.',
      hud: 'Green-tinted arcade viewport: tap Space/Click to flap Barnaby upward. Passing seaweed = Good Job; grabbing a Yellow Coin inside the gap = Great Job. Higher Skill Check ★ shrinks the seaweed!'
    },
    controls: [
      { keys: 'E / Tap', action: 'Start Swimmy Barnaby minigame' },
      { keys: 'Tap Space / Click', action: 'Flap Barnaby upward through seaweed' },
      { keys: 'Move Away', action: 'Vacate safely at ANY time (no lock-in!)' }
    ],
    steps: [
      {
        title: 'Spot the Green CRT Screen',
        detail: 'Easy to spot even in Blackouts thanks to its glowing green screen. Unlike Default and Circle machines, you can walk away at any moment without failing!'
      },
      {
        title: 'Flap Through Seaweed & Grab Coins',
        detail: 'Tap rhythmically to keep Barnaby airborne. Clearing a seaweed pair counts as Good Job; touching a yellow coin inside the gap triggers a Great Job progress burst.'
      },
      {
        title: 'Avoid Screen Edges & Seaweed',
        detail: 'Higher Skill Check stats make the seaweed obstacles smaller (wider safe gap). Touching seaweed or the top/bottom border triggers GAME OVER, ejects you, and alerts Twisteds.'
      }
    ],
    statsUsed: [
      { key: 'extractionSpeed', label: 'Extraction Speed', color: 'var(--cat-extract)', note: 'Sets passive progress rate while playing' },
      { key: 'skillCheck', label: 'Skill Check', color: 'var(--cat-skill)', note: 'Shrinks seaweed size & boosts coin Great Job value' }
    ],
    skillCheck: {
      type: 'Swimmy Barnaby Flappy Minigame',
      goodZone: 'Clearing the gap between top and bottom seaweed',
      greatZone: 'Collecting a Yellow Coin spawned inside a seaweed gap (never spawns back-to-back)',
      failPenalty: '"GAME OVER" screen, ejects you off the machine, and alerts nearby Twisteds',
      cooldown: 'Coins spawn at most every other seaweed pair',
      lockIn: 'NO lock-in — you can safely hop off anytime a Twisted approaches!'
    },
    bestToons: ['shelly', 'gigi', 'gourdy', 'vee', 'soulvester'],
    bestTrinkets: ['magnifying-glass', 'thinking-cap', 'mime-makeup', 'vee-s-remote'],
    twistedWarnings: [
      { toonId: 'finn', note: 'Keep one eye on the floor around you—tunnel vision on the CRT makes it easy to miss approaching Twisteds.' },
      { toonId: 'astro', note: 'A GAME OVER crash alerts Twisteds just like a missed Skill Check!' }
    ],
    simulatorType: 'arcade'
  },
  {
    id: 'duo',
    name: 'Duo (2-Player) Machine',
    shortName: 'Duo (2P)',
    badge: 'Co-op · 2 Slots',
    badgeTone: 'orange',
    mode: '2-Player Co-op',
    accentColor: '#fb923c',
    spawnSummary: 'Gardenview Floor 2+ · Labs F1+ (Needs 2+ Alive)',
    spawnRates: [
      { label: 'Solo / 1 Alive', value: '0%' },
      { label: 'Floor 2+ (2+ Players)', value: 'Scales w/ Team' },
      { label: 'Attachments', value: '4 Types Mix' },
      { label: 'Floor 25 (Center)', value: '0%' }
    ],
    summary:
      'A double-wide Ichor tank with two independent extraction stations side-by-side. Any mix of Default, Circle, Treadmill, or Barnaby attachments can roll on the left and right.',
    spotterCues: [
      'Double-wide central Ichor reservoir feeding two side-by-side stations',
      'Two separate side lights—one lights up per active player, both glow green on completion',
      'Can pair mismatched stations (e.g., Treadmill on the left + Circle on the right!)'
    ],
    stateNotes: {
      idle: 'Wide dual-chamber tank with both left and right stations unoccupied and beacons red.',
      extracting: 'One or two Toons work simultaneously; combined extraction speeds finish the tank dramatically faster.',
      completed: 'Both stations lock and the dual top lamps shine bright green.',
      hud: 'Each player sees only their own station\'s HUD (Default, Circle, Treadmill, or Barnaby). Failing a Skill Check only pauses YOUR side—your partner keeps extracting!'
    },
    controls: [
      { keys: 'Pick Best Side', action: 'Match Toon stats to Left vs. Right attachment' },
      { keys: 'Co-op Extract', action: 'Both players stack progress into one shared tank' },
      { keys: 'Watch Stealth', action: 'Lower-Stealth partner draws aggro if a Twisted arrives' }
    ],
    steps: [
      {
        title: 'Assign the Right Side to the Right Toon',
        detail: 'If a Duo spawns as Treadmill + Default, put your Distractor/Runner on the Treadmill side and your Extractor on the Default side!'
      },
      {
        title: 'Stack Co-op Progress',
        detail: 'One player can solo a Duo Machine at normal speed, or two players can combine their extraction speeds to melt it in half the time.'
      },
      {
        title: 'Isolated Skill Check Fails',
        detail: 'If your partner misses a Skill Check, only their progress stalls—you can keep extracting, though Twisteds will still investigate the noise.'
      }
    ],
    statsUsed: [
      { key: 'extractionSpeed', label: 'Extraction Speed', color: 'var(--cat-extract)', note: 'Used on Default, Circle & Barnaby sides' },
      { key: 'movementSpeed', label: 'Movement Speed', color: 'var(--cat-speed)', note: 'Used on Treadmill side' },
      { key: 'stealth', label: 'Stealth', color: 'var(--cat-stealth)', note: 'Determines who takes aggro when spotted together' }
    ],
    skillCheck: {
      type: 'Inherits Each Side\'s Attachment (Default / Circle / Treadmill / Barnaby)',
      goodZone: 'Matches whichever attachment is on your side',
      greatZone: 'Both players can land Great Checks independently into the shared tank',
      failPenalty: 'Halts ONLY the failing player\'s side; alerts nearby Twisteds to the machine',
      cooldown: 'Independent per player',
      lockIn: 'Follows each side\'s individual lock-in rule'
    },
    bestToons: ['shelly', 'vee', 'pebble', 'boxten', 'yatta'],
    bestTrinkets: ['magnifying-glass', 'participation-award', 'dog-plush', 'mime-makeup'],
    twistedWarnings: [
      { toonId: 'goob', note: 'Two Toons standing side-by-side are prime targets for ranged grabbers like Twisted Goob or Scraps.' },
      { toonId: 'glisten', note: 'Don\'t both lock into Skill Checks at once if a fast Twisted is nearby.' }
    ],
    simulatorType: 'default'
  },
  {
    id: 'quad',
    name: 'Quad (4-Player) Machine',
    shortName: 'Quad (4P)',
    badge: 'The Labs · 4 Slots',
    badgeTone: 'sky',
    mode: '4-Player Lab Co-op',
    accentColor: '#38bdf8',
    spawnSummary: 'The Labs Exclusive · Floor 1+ (Almost Guaranteed)',
    spawnRates: [
      { label: 'Gardenview', value: '0%' },
      { label: 'The Labs F1+', value: 'Almost Guaranteed' },
      { label: 'Attachments', value: 'Default / Circle / Treadmill' },
      { label: 'Floor 25 (Center)', value: '0%' }
    ],
    summary:
      'A massive 4-sided Lab-exclusive extraction hub that spawns almost every floor in The Labs with variable combinations of Default, Circle, and Treadmill stations.',
    spotterCues: [
      'Four-way cross-shaped industrial Lab core with a central oversized Ichor vat',
      'Four distinct operator stations facing outward (Default, Circle, and Treadmill mix)',
      'Bright Lab-blue pipework and four status beacons around the crown'
    ],
    stateNotes: {
      idle: 'Four-sided Lab station sits dark with four red beacons waiting for the squad to split up around it.',
      extracting: 'Up to 4 Toons extract simultaneously from all four sides, rapidly surging the central vat.',
      completed: 'All four Lab beacons flash bright green and the central Ichor vat seals.',
      hud: 'Identical to whichever station face you attach to (Default, Circle, or Treadmill), with huge team-completion speed when 3–4 Toons coordinate.'
    },
    controls: [
      { keys: 'Call Out Sides', action: 'Split runners onto Treadmills, extractors onto valves' },
      { keys: '4× Stack', action: 'Up to 4 players contribute simultaneously' },
      { keys: '360° Lookout', action: 'Each player watches their own sightline' }
    ],
    steps: [
      {
        title: 'Claim Optimal Faces',
        detail: 'Walk around the 4-sided hub before attaching so your fast Toons take any Treadmill side and high Skill Check Toons take Circle sides.'
      },
      {
        title: 'Melt It Together',
        detail: 'With 3–4 Toons extracting at once, a Quad Machine finishes in a fraction of normal time—ideal for clearing open Lab rooms before Twisteds converge.'
      },
      {
        title: 'Watch Every Angle',
        detail: 'Because players face four different directions, use the 360° coverage to spot Twisted Dessa or Lab roamers early and call out before anyone locks into a Skill Check.'
      }
    ],
    statsUsed: [
      { key: 'extractionSpeed', label: 'Extraction Speed', color: 'var(--cat-extract)', note: 'Drives Default & Circle faces' },
      { key: 'movementSpeed', label: 'Movement Speed', color: 'var(--cat-speed)', note: 'Drives Treadmill faces' },
      { key: 'stealth', label: 'Stealth', color: 'var(--cat-stealth)', note: 'Prevents low-stealth teammates from pulling Twisteds onto the group' }
    ],
    skillCheck: {
      type: 'Per-Station (Default, Circle, or Treadmill)',
      goodZone: 'Follows your chosen station face',
      greatZone: 'Multiple teammates chaining Great Checks melts the vat rapidly',
      failPenalty: 'Alerts nearby Lab Twisteds—4 players bunched up can cause chaotic body-blocking',
      cooldown: 'Independent per player',
      lockIn: 'Follows your chosen station face'
    },
    bestToons: ['shelly', 'vee', 'pebble', 'sprout', 'astro'],
    bestTrinkets: ['magnifying-glass', 'participation-award', 'vee-s-remote', 'dog-plush'],
    twistedWarnings: [
      { toonId: 'dessa', note: 'Clearing Lab floors stuns Twisted Dessa for 10s, so rushing Quad Machines with a coordinated team is high value.' }
    ],
    simulatorType: 'circle'
  },
  {
    id: 'big-one',
    name: 'The Big One (8-Player)',
    shortName: 'The Big One',
    badge: 'Lab Finale · Floor 25',
    badgeTone: 'crimson',
    mode: '8-Player Boss Objective',
    accentColor: '#ef4444',
    spawnSummary: 'The Labs Floor 25 (The Center) Only',
    spawnRates: [
      { label: 'Location', value: 'Floor 25 Center Ring' },
      { label: 'Slots', value: '8 Default Valves' },
      { label: 'Valve / Jumper', value: 'DISABLED' },
      { label: 'Completion Pool', value: 'Extended Units' }
    ],
    summary:
      'The colossal 8-station centerpiece machine on Floor 25 (The Center) of The Labs. All 8 stations use Default valves, require far more completion units, and block instant-complete items!',
    spotterCues: [
      'Towering octagonal mega-tank dead center in Floor 25\'s arena ring',
      'Eight evenly spaced Default valve consoles ringing the entire perimeter',
      'Heavy red industrial cabling and massive central Ichor core visible from across the arena'
    ],
    stateNotes: {
      idle: 'Eight Default valve stations surround the colossal Floor 25 centerpiece tank.',
      extracting: 'Entire 8-Toon lobby can extract simultaneously around the ring while distractors kite threats outside.',
      completed: 'Massive central core fills completely and all 8 ring beacons ignite green.',
      hud: 'Standard Default linear Skill Check bar—but Valve and Jumper Cable items are disabled, so pure Extraction Speed + Great Skill Checks are mandatory!'
    },
    controls: [
      { keys: 'Hold E / Tap', action: 'Extract at any of the 8 Default valves' },
      { keys: 'Space / Click', action: 'Chain Great Skill Checks to cut long fill time' },
      { keys: 'No Cheese Items', action: 'Valve & Jumper Cable CANNOT be used here' }
    ],
    steps: [
      {
        title: 'Save Buff Items, Not Valves',
        detail: 'Valve and Jumper Cable are completely disabled on The Big One! Bring Instructions, Extraction Speed Candy, Glitter Glue, or Shelly\'s active buff instead.'
      },
      {
        title: 'Spread Around the Octagon',
        detail: 'Use opposite sides of the 8-station ring so one approaching Twisted doesn\'t force all extractors off at the same time.'
      },
      {
        title: 'Chain Great Checks Cleanly',
        detail: 'Because The Big One has a much larger unit pool, 5★ Skill Check + Magnifying Glass / Participation Award extractors make a massive difference.'
      }
    ],
    statsUsed: [
      { key: 'extractionSpeed', label: 'Extraction Speed', color: 'var(--cat-extract)', note: 'Crucial for chewing through the extended unit pool' },
      { key: 'skillCheck', label: 'Skill Check', color: 'var(--cat-skill)', note: 'Great Checks shave huge seconds off the finale' }
    ],
    skillCheck: {
      type: 'Default Linear Bar (All 8 Stations)',
      goodZone: 'Outer Dark Green (2/3 of window)',
      greatZone: 'Center Light Green (1/3 of window) — vital for speeding up the extended unit pool',
      failPenalty: 'Alerts Floor 25 threats directly to the center ring',
      cooldown: '4.0s cooldown per player',
      lockIn: 'Standard Default lock-in while Skill Check is active'
    },
    bestToons: ['vee', 'shelly', 'gourdy', 'glisten', 'boxten'],
    bestTrinkets: ['magnifying-glass', 'participation-award', 'mime-makeup', 'blue-bandana'],
    twistedWarnings: [
      { toonId: 'dessa', note: 'Floor 25 is a high-pressure arena—don\'t stack all 8 Toons on one side of the tank!' }
    ],
    simulatorType: 'default'
  }
];
