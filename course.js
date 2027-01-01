// Pingolf Live: course, scoring rules and Firebase settings shared by the
// scorecard (index.html) and the organizer page (admin.html).
var firebaseConfig = {
  apiKey: "AIzaSyAOL7_VvRNi_qkP3Ldocgatwxbpfk9X5l0",
  authDomain: "pingolf-95ba1.firebaseapp.com",
  projectId: "pingolf-95ba1",
  storageBucket: "pingolf-95ba1.firebasestorage.app",
  messagingSenderId: "883244078388",
  appId: "1:883244078388:web:c124ecf833196aec4b8161"
};

// ---------- Courses ----------
// A course is one venue's machines in walking order, with targets and pictures.
// Each event in the database names the course it uses. To play a new venue (or a
// changed lineup), add a course here; old events keep the course they were played on.
// img = picture file in img/ (named by machine so courses can share them).
var COURSES = {
  'xgolf-2026-12': {
    name: 'X-Golf · 18 machines (Dec 2026)',
    brand: 'XGOLF PINGOLF', place: 'Chester Springs, PA',
    // Email opt-in checkbox wording for this venue (every course asks for an optional email).
    collectEmail: {venue: 'xgolf', news: 'Send me Clubhouse pinball news'},
    mulligans: 1, // Rodney 2026-11-30 (was 2). The Practice Open keeps 2 via EVENT_MULLIGANS.
    holes: [
      {n:1, name:"Cyclopes", target:200000, label:"200K", img:"cyclopes", opdb:"GRwZ7-MJ7vy"},
      {n:2, name:"Mustang", target:50000, label:"50K", img:"mustang-em", opdb:"GR6bk-MDE6e"},
      {n:3, name:"Wheel of Fortune", target:9000000, label:"9M", img:"wheel-of-fortune", opdb:"G417d-MJkXV"},
      {n:4, name:"Dune", target:100000000, label:"100M", img:"dune", opdb:"Gd266-ME0l7"},
      {n:5, name:"Walking Dead Remastered", target:75000000, label:"75M", img:"walking-dead", opdb:"Gj6DE-MePEz-AR5Pz"},
      {n:6, name:"SeaWitch", target:400000, label:"400K", img:"seawitch", opdb:"GR6kB-MDz81"},
      {n:7, name:"Beatles", target:2000000, label:"2M", img:"beatles", opdb:"G0l8P-M85d9"},
      {n:8, name:"Joker Poker", target:175000, label:"175K", img:"joker-poker", balls:5, opdb:"GR9o1-MQjj8"},
      {n:9, name:"Medieval Madness", target:8000000, label:"8M", img:"medieval-madness", opdb:"G5pe4-MrRrv"},
      {n:10, name:"Uncanny X-Men", target:75000000, label:"75M", img:"uncanny-x-men", opdb:"G7ZEz-MyN3K-ARl3o"},
      {n:11, name:"Transformers", target:75000000, label:"75M", img:"transformers", opdb:"GBLzz-M4ok4-ARnwo"},
      {n:12, name:"John Wick", target:75000000, label:"75M", img:"john-wick", opdb:"GQK1P-MW9pj"},
      {n:13, name:"Guardians of the Galaxy", target:40000000, label:"40M", img:"guardians", opdb:"GRWvz-Mp4yl"},
      {n:14, name:"Metallica", target:30000000, label:"30M", img:"metallica-remastered", opdb:"GO0q3-MOEy8-ARol7"},
      {n:15, name:"Ali", target:300000, label:"300K", img:"ali", opdb:"G43kO-MQ50p"},
      {n:16, name:"NBA Fast Break", target:60, label:"60", img:"nba-fast-break", opdb:"GrO0D-MQolo"},
      {n:17, name:"Game of Thrones", target:75000000, label:"75M", img:"game-of-thrones", opdb:"G41d5-M0ovk"},
      {n:18, name:"Black Knight: Sword of Rage", target:60000000, label:"60M", img:"black-knight-sor", opdb:"GD7Ld-ME0BP"}
    ]
  },
  // PinCrossing (Railroad Street Bar and Grill, Linfield/Limerick PA). Lineup from Pinball Map,
  // Nov 2026. Alphabetical until we have the walking order; targets are first drafts.
  'pincrossing-2026': {
    name: 'PinCrossing · 11 machines (draft)',
    brand: 'PINCROSSING PINGOLF', place: 'Limerick, PA', mulligans: 1,
    listed: true, // in everyone's course dropdown even though its event is a test (link-only) event
    holes: [
      {n:1, name:"Avengers: Infinity Quest", img:"pc-avengers", target:50000000, label:"50M", opdb:"Gj66P-M3dxn"},
      {n:2, name:"Batman 66", img:"pc-batman-66", target:100000000, label:"100M", opdb:"GRoz4-MjBV6"},
      {n:3, name:"Firepower", img:"pc-firepower", target:350000, label:"350K", opdb:"G5VDd-MJpqO"},
      {n:4, name:"Flash Gordon", img:"pc-flash-gordon", target:500000, label:"500K", opdb:"G5728-MDbjD"},
      {n:5, name:"Harry Potter", img:"pc-harry-potter", target:200000000, label:"200M", opdb:"GWyBj-MdEbK-A9dEy"},
      {n:6, name:"JAWS", img:"pc-jaws", target:150000000, label:"150M", opdb:"GLWll-MXr4N"},
      {n:7, name:"King Kong", img:"pc-king-kong", target:75000000, label:"75M", opdb:"GEL0V-MBRyb"},
      {n:8, name:"Pulp Fiction", img:"pc-pulp-fiction", target:1500000, label:"1.5M", opdb:"GoEkx-MdEzN-ARJQz"},
      {n:9, name:"Scared Stiff", img:"pc-scared-stiff", target:5000000, label:"5M", opdb:"G4xbP-Mp45Y"},
      {n:10, name:"Theatre of Magic", img:"pc-theatre-of-magic", target:500000000, label:"500M", opdb:"G5BLE-MQ75Y"},
      {n:11, name:"Wizard!", img:"pc-wizard", target:50000, label:"50K", opdb:"G4l8K-MJwXy"}
    ]
  },
  // Rodney's basement: 5 machines, a home course (link-only test event, "Rodney C." under Home courses).
  // Targets are set hard, around tournament-winning scores on 3 balls.
  // Home courses (group 'home') are hidden from the public: the dropdown's "Home courses" section
  // only appears on a phone that has opened a home-course link, and then shows all of them. menuName = label there.
  'basement-2026': {
    name: "Rodney's House · 5 machines",
    brand: "RODNEY'S HOUSE PINGOLF", place: "Rodney's House", mulligans: 1,
    group: 'home', menuName: "Rodney's House",
    holes: [
      {n:1, name:"Batman 66 (Catwoman)", img:"batman-66-catwoman", target:200000000, label:"200M", opdb:"GRoz4-MjBV6-A1Den"},
      {n:2, name:"Harry Potter CE", img:"harry-potter-ce", target:400000000, label:"400M", opdb:"GWyBj-MdEbK-AOPdq"},
      {n:3, name:"JAWS 50th Anniversary Premium", img:"pc-jaws", target:250000000, label:"250M", opdb:"GLWll-M1r8O-ARnV7"},
      {n:4, name:"Star Wars: Fall of the Empire CE", img:"sw-fall-of-the-empire", target:300000000, label:"300M", opdb:"Gxv81-Mo1rp-A9Qew"},
      {n:5, name:"King Kong Premium", img:"pc-king-kong", target:300000000, label:"300M", opdb:"GEL0V-MyN8E-A1Dkr"}
    ]
  },
  // Michael Reimer's house: 8 machines, home course ("Michael R." under Home courses). Order as Rodney listed them.
  // Targets set 2026-11-25 from Michael's sheet of 370 guest games so an average guest game scores a 4
  // (proposal https://claude.ai/artifact/WsvdFtsQ5ne8jjdrXEpnrs, Michael approved). Editions per Michael: Foo Fighters Pro, JAWS Premium, Monster Bash remake SE (CGC).
  // Art from IPDB (Foo Fighters Pro + Fish Tales translites; others backglass photos, cropped), JAWS reuses pc-jaws.
  'michael-2026': {
    name: "Michael's House · 8 machines",
    brand: "MICHAEL'S HOUSE PINGOLF", place: "Michael's House", mulligans: 1,
    group: 'home', menuName: "Michael's House",
    holes: [
      {n:1, name:"Foo Fighters Pro", img:"foo-fighters-pro", target:75000000, label:"75M", opdb:"GpeoL-MyNPq"},
      {n:2, name:"The Getaway: High Speed II", img:"getaway-hs2", target:30000000, label:"30M", opdb:"Grx8Y-MKNe9"},
      {n:3, name:"Monster Bash SE (remake)", img:"monster-bash-se", target:20000000, label:"20M", opdb:"Gr3EW-MXryE"},
      {n:4, name:"JAWS Premium", img:"pc-jaws", target:75000000, label:"75M", opdb:"GLWll-M1r8O-ARnV7"},
      {n:5, name:"Bobby Orr Power Play", img:"bobby-orr-power-play", target:80000, label:"80K", opdb:"G4en0-MJ5vB"},
      {n:6, name:"Stars", img:"stars", target:80000, label:"80K", opdb:"GrXEW-MDEwr"},
      {n:7, name:"Whirlwind", img:"whirlwind", target:1700000, label:"1.7M", opdb:"GrE7e-MQ9N1"},
      {n:8, name:"Fish Tales", img:"fish-tales", target:25000000, label:"25M", opdb:"G5Wxd-MLxl3"}
    ]
  }
};
// The Manor: every active machine (39; Meteor is inactive) from VENUE_MACHINES.manor (Rodney 2026-11-26:
// "make every game in the course"; it started as 9 random picks). Walking order by room (Garage, Breezeway,
// Back Room, Lodge, Horror Room), alphabetical within a room. Home course (link-only), 1 mulligan, draft targets.
// Art: IPDB scans/translites for the classics + WCS, Shadow, Sopranos, Junk Yard; Pinside polaroid crops for Deadpool,
// Iron Maiden, Metallica Remastered, TWD 2014, Elvira HoH, Godzilla 70th, Jurassic Park, Star Trek Pro; reused
// pc-* (Flash Gordon, King Kong, Firepower, JAWS, Pulp Fiction), getaway-hs2, fish-tales, foo-fighters-pro, stars,
// eight-ball, harlem-globetrotters, white-water.
COURSES['manor-2026'] = {
  name: 'The Manor · 39 machines (draft)',
  brand: 'THE MANOR PINGOLF', place: 'The Manor', mulligans: 1,
  group: 'home', menuName: 'The Manor',
  logo: 'img/manor-logo.jpg', // shown in the header instead of the brand text (The Manor Pinball logo, from Rodney)
  holes: [
    // Garage
    {n:1, name:"Attack From Mars (Remake)", img:"attack-from-mars", target:2000000000, label:"2B", opdb:"G4do5-MkPnV"},
    {n:2, name:"Eight Ball Deluxe (LE)", img:"eight-ball-deluxe", target:500000, label:"500K", opdb:"G5KXk-MLqNz"},
    {n:3, name:"Evel Knievel", img:"evel-knievel", target:150000, label:"150K", opdb:"G59wx-MLnZ3"},
    {n:4, name:"Flash Gordon", img:"pc-flash-gordon", target:500000, label:"500K", opdb:"G5728-MDbjD"},
    {n:5, name:"King Kong: Myth of Terror Island (Pro)", img:"pc-king-kong", target:75000000, label:"75M", opdb:"GEL0V-MBRyb"},
    {n:6, name:"Mystic", img:"mystic", target:200000, label:"200K", opdb:"G5Bnl-MLnw6"},
    {n:7, name:"Space Shuttle", img:"space-shuttle", target:500000, label:"500K", opdb:"G4q3L-MKN50"},
    {n:8, name:"Star Trek (Pro)", img:"star-trek-pro", target:100000000, label:"100M", opdb:"Gryw4-MwNky"},
    {n:9, name:"The Getaway: High Speed II", img:"getaway-hs2", target:30000000, label:"30M", opdb:"Grx8Y-MKNe9"},
    {n:10, name:"The Shadow", img:"the-shadow", target:300000000, label:"300M", opdb:"G4jPX-M85YZ"},
    // Breezeway
    {n:11, name:"Deadpool (Pro)", img:"deadpool-pro", target:75000000, label:"75M", opdb:"G6lnq-Mq1kv"},
    {n:12, name:"Iron Maiden: Legacy of the Beast", img:"iron-maiden-lotb", target:100000000, label:"100M", opdb:"G4dOQ-MyNbb"},
    {n:13, name:"Metallica Remastered (Premium)", img:"metallica-remastered", target:30000000, label:"30M", opdb:"GO0q3-MOEy8-ARol7"},
    {n:14, name:"Paragon", img:"paragon", target:150000, label:"150K", opdb:"GrXy3-ML0Ey"},
    {n:15, name:"Solar City", img:"solar-city", target:75000, label:"75K", opdb:"GrEZ5-MJ9y3"},
    {n:16, name:"The Sopranos", img:"sopranos", target:50000000, label:"50M", opdb:"G5WoB-MDyNZ"},
    {n:17, name:"Supersonic", img:"supersonic", target:150000, label:"150K", opdb:"GRLXd-ME07p"},
    {n:18, name:"Torch", img:"torch", target:200000, label:"200K", opdb:"G4JbV-M5Rqn"},
    {n:19, name:"The Walking Dead (Pro)", img:"walking-dead-2014", target:75000000, label:"75M", opdb:"G5nz5-M3d38"},
    {n:20, name:"World Cup Soccer", img:"world-cup-soccer", target:1000000000, label:"1B", opdb:"G42E2-MQP9e"},
    // Back Room
    {n:21, name:"Black Jack", img:"black-jack", target:150000, label:"150K", opdb:"G5nbD-MDyXb"},
    {n:22, name:"Dracula", img:"dracula-stern", target:300000, label:"300K", opdb:"G4Zl2-Ml90d"},
    {n:23, name:"Eight Ball", img:"eight-ball", target:150000, label:"150K", opdb:"GrN7J-MJ78q"},
    {n:24, name:"Firepower", img:"pc-firepower", target:350000, label:"350K", opdb:"G5VDd-MJpqO"},
    {n:25, name:"Fish Tales", img:"fish-tales", target:25000000, label:"25M", opdb:"G5Wxd-MLxl3"},
    {n:26, name:"Godzilla (70th Anniversary)", img:"godzilla-70th", target:400000000, label:"400M", opdb:"GweeP-Ml9pZ-AOvNL"},
    {n:27, name:"JAWS (Pro)", img:"pc-jaws", target:75000000, label:"75M", opdb:"GLWll-MXr4N"},
    {n:28, name:"Junk Yard", img:"junk-yard", target:40000000, label:"40M", opdb:"GRLlj-MQZN8"},
    {n:29, name:"Stars", img:"stars", target:80000, label:"80K", opdb:"GrXEW-MDEwr"},
    {n:30, name:"Stranger Things (Premium)", img:"stranger-things-premium", target:150000000, label:"150M", opdb:"Gzy89-M0oPy-A1zrL"},
    {n:31, name:"Strikes and Spares", img:"strikes-and-spares", target:300000, label:"300K", opdb:"GrleW-MYeod"},
    // Lodge
    {n:32, name:"Flight 2000", img:"flight-2000", target:250000, label:"250K", opdb:"G48kY-MDxRV"},
    {n:33, name:"Foo Fighters (Pro)", img:"foo-fighters-pro", target:75000000, label:"75M", opdb:"GpeoL-MyNPq"},
    {n:34, name:"Harlem Globetrotters On Tour", img:"harlem-globetrotters", target:300000, label:"300K", opdb:"GRnwQ-M9R5d"},
    {n:35, name:"Jurassic Park (Premium)", img:"jurassic-park-premium", target:200000000, label:"200M", opdb:"GK17D-MKNKd-A15Yn"},
    {n:36, name:"Pulp Fiction (SE)", img:"pc-pulp-fiction", target:1500000, label:"1.5M", opdb:"GoEkx-MdEzN-ARJQz"},
    {n:37, name:"Super Orbit", img:"super-orbit", target:500000, label:"500K", opdb:"G4EPE-ML14r"},
    {n:38, name:"White Water", img:"white-water", target:75000000, label:"75M", opdb:"GRQKz-MyNXz"},
    // Horror Room
    {n:39, name:"Elvira's House of Horrors (Premium)", img:"elvira-hoh", target:75000000, label:"75M", opdb:"GZVOd-MwNxZ-AOLoy"}
  ]
};
// Chad's: Chad's home course, all 14 machines from Match Play tournament 284697 arenas (Wednesday Night Pinball
// @ Chad's, Nov 2026), alphabetical. Home course (link-only), 1 mulligan, draft targets. Grand Prix is 5-ball.
// Art: IPDB (AFM 1995 translite, Dirty Harry, Eight Ball, Grand Lizard, Grand Prix, Harlem Globetrotters, Nitro Ground
// Shaker, Sinbad, White Water translite); Pinside polaroid crops (Godzilla Premium, D&D Tyrant's Eye Premium);
// reused: iron-maiden-lotb (Manor), pc-jaws, metallica (X-Golf Pro translite).
COURSES['chad-2026'] = {
  name: "Chad's House · 14 machines (draft)",
  brand: "CHAD'S HOUSE PINGOLF", place: "Chad's House", mulligans: 1,
  group: 'home', menuName: "Chad's House",
  logo: 'img/chad-logo.jpg', // First State Flippers / Delaware Pinball logo, from Rodney
  holes: [
    {n:1, name:"Attack from Mars", img:"attack-from-mars-1995", target:3000000000, label:"3B", opdb:"G4do5-MDlN7"},
    {n:2, name:"Dirty Harry", img:"dirty-harry", target:300000000, label:"300M", opdb:"GrJ2Z-M61Xd"},
    {n:3, name:"Dungeons & Dragons: The Tyrant's Eye (Premium)", img:"dnd-tyrants-eye", target:75000000, label:"75M", opdb:"GK1Ej-MePok-A9VWD"},
    {n:4, name:"Eight Ball", img:"eight-ball", target:150000, label:"150K", opdb:"GrN7J-MJ78q"},
    {n:5, name:"Godzilla (Premium)", img:"godzilla-premium", target:400000000, label:"400M", opdb:"GweeP-Ml9pZ-ARZoY"},
    {n:6, name:"Grand Lizard", img:"grand-lizard", target:2000000, label:"2M", opdb:"G4XPZ-M7Zob"},
    {n:7, name:"Grand Prix", img:"grand-prix", target:120000, label:"120K", balls:5, opdb:"G4O1L-MDW47"},
    {n:8, name:"Harlem Globetrotters", img:"harlem-globetrotters", target:300000, label:"300K", opdb:"GRnwQ-M9R5d"},
    {n:9, name:"Iron Maiden (Pro)", img:"iron-maiden-lotb", target:100000000, label:"100M", opdb:"G4dOQ-MyNbb"},
    {n:10, name:"JAWS (Pro)", img:"pc-jaws", target:75000000, label:"75M", opdb:"GLWll-MXr4N"},
    {n:11, name:"Metallica", img:"metallica", target:30000000, label:"30M", opdb:"GRBE4-MQK1Z-A9Yn1"},
    {n:12, name:"Nitro Ground Shaker", img:"nitro-ground-shaker", target:300000, label:"300K", opdb:"GrP6q-M5Rp1"},
    {n:13, name:"Sinbad", img:"sinbad", target:200000, label:"200K", opdb:"G4xqN-MD1Rj"},
    {n:14, name:"White Water", img:"white-water", target:75000000, label:"75M", opdb:"GRQKz-MyNXz"}
  ]
};
// Zac's House: Zac's home course, 7 machines in the order Rodney listed them (2026-11-25), all 3-ball.
// Home course (link-only), 1 mulligan, draft targets. Monte Carlo = 1987 Gottlieb/Premier (Rodney).
// Art: IPDB (Aladdin's Castle, Monte Carlo 1987 photographic translite, Led Zeppelin Premium translite, Genie);
// Pinside polaroid crops (Texas Chainsaw Massacre CE, Rush Pro); JAWS Premium reuses pc-jaws.
COURSES['zac-2026'] = {
  name: "Zac's House · 7 machines (draft)",
  brand: "ZAC'S HOUSE PINGOLF", place: "Zac's House", mulligans: 1,
  group: 'home', menuName: "Zac's House",
  holes: [
    {n:1, name:"Aladdin's Castle", img:"aladdins-castle", target:50000, label:"50K", opdb:"G5oXq-MD82e"},
    {n:2, name:"Monte Carlo", img:"monte-carlo-1987", target:5000000, label:"5M", opdb:"G578Y-MJNzE"},
    {n:3, name:"Led Zeppelin (Premium)", img:"led-zeppelin", target:150000000, label:"150M", opdb:"Gweel-ME0pP-ARqVK"},
    {n:4, name:"Texas Chainsaw Massacre (CE)", img:"tcm-ce", target:50000000, label:"50M", opdb:"G0lkp-MZeqp-AOdky"},
    {n:5, name:"JAWS Premium", img:"pc-jaws", target:75000000, label:"75M", opdb:"GLWll-M1r8O-ARnV7"},
    {n:6, name:"Rush (Pro)", img:"rush-pro", target:300000000, label:"300M", opdb:"G2Lkd-MNEdK"},
    {n:7, name:"Genie", img:"genie", target:200000, label:"200K", opdb:"GRBKZ-ML8Oe"}
  ]
};
// Finance Holiday Party (Rodney 2026-12-11): Mon Dec 14 at the Pinball Gallery (81 Lancaster Ave, Malvern PA;
// lineup from Pinball Map location 6643, 81 machines). Cut to 6 holes on 2026-12-14 (Rodney: 9 too many for a party;
// Fish Tales is in the back, only 2 modern Sterns): Aztec EM (replaced Captain Fantastic 12/14: not working), Taxi (replaced Seawitch: hard + beat up), Fish Tales (replaced Addams Family 12/14: broken), JP, Godzilla (replaced JAWS 12/14, Rodney), Beetlejuice
// (Spooky; Rodney wanted a modern non-Stern). New targets: Capt. Fantastic 20K, Addams 5M (~1/3 of PAPA's 16M median),
// Beetlejuice 10M (76 Pinside owner scores: lowest 4-6M, ~10th pct 11-13M, median ~90M), Taxi 1M (Rodney; 180 Pinside scores: lowest 1.2M, 10th pct 1.7M, median 6.2M). Was 9 holes 1979-2024
// (Rodney: not Labyrinth, not Grand Lizard). Very easy targets; halved on 2026-12-13 because most guests aren't pinball players (Rodney: that's enough, not easier). No PIN (EVENT_NO_PIN).
// simple: no email/IFPA asks anywhere (welcome step or cards). Event `finance` archived 2026-12-18 (closed; public link + QR sign removed, history kept).
COURSES['gallery-finance-2026'] = {
  name: "Pinball Gallery · 6 holes",
  brand: "FINANCE HOLIDAY PINGOLF", place: "Pinball Gallery, Malvern", mulligans: 1, simple: true,
  holes: [
    {n:1, name:"Aztec", img:"aztec", target:150000, label:"150K", balls:5, opdb:"GRpLk-MQdOY"},
    {n:2, name:"Taxi", img:"taxi", target:500000, label:"500K", opdb:"GrN90-MJrnj"},
    {n:3, name:"Fish Tales", img:"fish-tales", target:15000000, label:"15M", opdb:"G5Wxd-MLxl3"},
    {n:4, name:"Jurassic Park", img:"jurassic-park-premium", target:15000000, label:"15M", opdb:"GK17D-MdEqz"},
    {n:5, name:"Godzilla", img:"godzilla-premium", target:25000000, label:"25M", opdb:"GweeP-MW95j"},
    {n:6, name:"Beetlejuice", img:"beetlejuice", target:10000000, label:"10M", opdb:"GqZVo-Mb5xK"}
  ]
};
// Machine rosters per location (not courses): every machine at the venue, so a course can be
// picked from them later. The Manor: from Match Play "The Manor Mega Matchplay" arenas
// (app.matchplay.events/tournaments/245339/arenas), Nov 2026; room = where it sits; opdb = Open Pinball DB id.
var VENUE_MACHINES = {
  dpc: [ // Delaware Pinball Collective, Pinball Map location 16645 (Nov 2026)
    {name:"Argosy", opdb:"Gr31Y-MQ9bZ"},
    {name:"Avengers: Infinity Quest (Premium)", opdb:"Gj66P-MXr0E-A1nx0"},
    {name:"Bank Shot", opdb:"GrqL6-MQ5Rn"},
    {name:"Big Hit", opdb:"GRLJp-MDRxv"},
    {name:"Black Jack", opdb:"G5nbD-MDyXb"},
    {name:"Bobby Orr's Power Play", opdb:"G4en0-MJ5vB"},
    {name:"Bounty Hunter", opdb:"G5nO8-ME0Wo"},
    {name:"Cactus Canyon (Lyman Upgrade)", opdb:"G4835-M2YPK-ARkb7"},
    {name:"Comet", opdb:"Gryd3-MLqjd"},
    {name:"Conquest 200", opdb:"G4E88-MLEo0"},
    {name:"Demolition Man", opdb:"G5bv3-MLW68"},
    {name:"Dialed In! (LE)", opdb:"G4X2l-MYepl-A1WXy"},
    {name:"Dungeons & Dragons: The Tyrant's Eye (Pro)", opdb:"GK1Ej-MwNZr"},
    {name:"Eight Ball", opdb:"GrN7J-MJ78q"},
    {name:"Fallout (Premium)", opdb:"GELVv-Mx0dl-A9jbv"},
    {name:"Firepower", opdb:"G5VDd-MJpqO"},
    {name:"Foo Fighters (Pro)", opdb:"GpeoL-MyNPq"},
    {name:"Future Spa", opdb:"G5Dbo-M3dv6"},
    {name:"The Games", opdb:"GR9NZ-Ml99O"},
    {name:"Godzilla (Premium)", opdb:"GweeP-Ml9pZ-ARZoY"},
    {name:"Harlem Globetrotters On Tour", opdb:"GRnwQ-M9R5d"},
    {name:"Harry Potter (Arcade Edition)", opdb:"GWyBj-MdEbK-A9dEy"},
    {name:"Iron Maiden: Legacy of the Beast (Pro)", opdb:"G4dOQ-MyNbb"},
    {name:"JAWS (Premium)", opdb:"GLWll-M1r8O-ARnV7"},
    {name:"Jet Spin", opdb:"G4qzZ-M0oWR"},
    {name:"Jim Henson's Labyrinth", opdb:"GvBn8-Mz291"},
    {name:"Junk Yard", opdb:"GRLlj-MQZN8"},
    {name:"Jurassic Park (Premium)", opdb:"GK17D-MKNKd-A15Yn"},
    {name:"King Kong: Myth of Terror Island (Pro)", opdb:"GEL0V-MBRyb"},
    {name:"Lethal Weapon 3", opdb:"GRokL-MQP78"},
    {name:"Mars Trek", opdb:"Gr89x-Mp4nB"},
    {name:"Meteor", opdb:"G5b38-MDqkx"},
    {name:"Night Moves", opdb:"G4NY0-MDE29"},
    {name:"No Fear: Dangerous Sports", opdb:"Gr2Y2-MDxZq"},
    {name:"Pokémon (Premium)", opdb:"GV8wB-MRjKd-AOVy7"},
    {name:"Pro-Football", opdb:"G41E2-ME00b"},
    {name:"Quicksilver", opdb:"GRBZl-Mb5Zq"},
    {name:"Scared Stiff", opdb:"G4xbP-Mp45Y"},
    {name:"The Shadow", opdb:"G4jPX-M85YZ"},
    {name:"Shangri-La", opdb:"G50XN-MKNVX"},
    {name:"Skateball", opdb:"GrNpx-M2YZq"},
    {name:"Solar Ride", opdb:"GRDqo-MDbPx"},
    {name:"Sorcerer", opdb:"G4qxv-MJPyv"},
    {name:"Space Shuttle", opdb:"G4q3L-MKN50"},
    {name:"Space Time", opdb:"GRvE1-MQ2P6"},
    {name:"The Spirit of 76", opdb:"GrlPK-Mx0By"},
    {name:"Star Trek (Bally 1979)", opdb:"GRVnd-MQZzx"},
    {name:"Star Wars: Fall of the Empire (Pro)", opdb:"Gxv81-M610r"},
    {name:"Stars", opdb:"GrXEW-MDEwr"},
    {name:"Super Soccer", opdb:"GRn8D-MQd21"},
    {name:"Supersonic", opdb:"GRLXd-ME07p"},
    {name:"Surf 'N Safari", opdb:"G5W0z-MLW6N"},
    {name:"Torpedo Alley", opdb:"G48on-ML8B9"},
    {name:"Touchdown", opdb:"G4qEl-MQrRE"},
    {name:"Transformers: More Than Meets the Eye (Pro)", opdb:"GBLzz-M7Zd5"},
    {name:"Twister", opdb:"GRwbv-MkPP0"},
    {name:"White Water", opdb:"GRQKz-MyNXz"},
    {name:"Wild Fyre", opdb:"GrOwV-Ml9kO"},
    {name:"Wizard!", opdb:"G4l8K-MJwXy"},
    {name:"World Cup Soccer", opdb:"G42E2-MQP9e"}
  ],
  gallery: [ // Pinball Gallery, Malvern PA, Pinball Map location 6643 (Dec 2026)
    {name:"AC/DC (LUCI Vault Edition)", opdb:"G43W4-MdEjy"},
    {name:"The Addams Family", opdb:"G4ODR-MDXEy"},
    {name:"Aerosmith (Premium)", opdb:"Gr16e-Mq1k3"},
    {name:"Avatar: The Battle for Pandora (CE)", opdb:"GbPxB-MkPol-A93vd"},
    {name:"Aztec", opdb:"GRpLk-MQdOY"},
    {name:"Bad Girls", opdb:"G5WOo-MePp0"},
    {name:"Barracora", opdb:"GRo7K-MQ4e3"},
    {name:"Batman 66 (Premium)", opdb:"GRoz4-MjBV6"},
    {name:"Beatles (Gold)", opdb:"G0l8P-M85d9"},
    {name:"Beetlejuice", opdb:"GqZVo-Mb5xK"},
    {name:"Black Knight", opdb:"GrO7w-M9R03"},
    {name:"Black Knight 2000", opdb:"GrxPP-Ml91r"},
    {name:"Black Knight: Sword of Rage (Pro)", opdb:"GD7Ld-ME0BP"},
    {name:"Captain Fantastic and The Brown Dirt Cowboy", opdb:"GRveZ-MNE38"},
    {name:"Centaur II", opdb:"GrX7q-MD0yP"},
    {name:"Count-Down", opdb:"G56zB-MLv9k"},
    {name:"Creature from the Black Lagoon", opdb:"GrNWn-MQdqZ"},
    {name:"Deadly Weapon", opdb:"Grj9q-MQ2EZ"},
    {name:"Deadpool (Pro)", opdb:"G6lnq-Mq1kv"},
    {name:"Dune", opdb:"Gd266-ME0l7"},
    {name:"Dungeons & Dragons: The Tyrant's Eye (Premium)", opdb:"GK1Ej-MePok-A9VWD"},
    {name:"Earthshaker", opdb:"GRw0r-Mp42p"},
    {name:"Eight Ball", opdb:"GrN7J-MJ78q"},
    {name:"Eight Ball Deluxe (LE)", opdb:"G5KXk-MLB9V"},
    {name:"El Dorado City of Gold", opdb:"GrEZ5-MQ2jo"},
    {name:"Elton John (PE)", opdb:"G2LWd-M4o3Y"},
    {name:"Embryon", opdb:"G4qk7-MNEjx"},
    {name:"Evil Dead", opdb:"GYWvw-MKNP4"},
    {name:"Excalibur", opdb:"GrPbb-MJZX6"},
    {name:"Fish Tales", opdb:"G5Wxd-MLxl3"},
    {name:"Foo Fighters (Premium)", opdb:"GpeoL-MyNPq"},
    {name:"Funhouse (Remake CE)", opdb:"G5Dz7-Mz2e1"},
    {name:"Genie", opdb:"GRBKZ-ML8Oe"},
    {name:"The Getaway: High Speed II", opdb:"Grx8Y-MKNe9"},
    {name:"Ghostbusters (Premium)", opdb:"GR9Nr-M5RxE"},
    {name:"Godzilla (Premium)", opdb:"GweeP-MW95j"},
    {name:"Grand Lizard", opdb:"G4XPZ-M7Zob"},
    {name:"Guardians of the Galaxy (Pro)", opdb:"GRWvz-Mp4yl"},
    {name:"Harry Potter (Arcade Edition)", opdb:"GWyBj-MdEbK-A9dEy"},
    {name:"Hollywood Heat", opdb:"G5B9Z-MLBjW"},
    {name:"Ice Fever", opdb:"G43DV-MQYKB"},
    {name:"Iron Maiden: Legacy of the Beast (Premium)", opdb:"G4dOQ-MyNbb"},
    {name:"JAWS (Premium)", opdb:"GLWll-M1r8O-ARnV7"},
    {name:"Jack in the Box", opdb:"Gr2JJ-MnKlB"},
    {name:"Jack-Bot", opdb:"GRKOX-MLyrW"},
    {name:"James Bond 007 (Premium)", opdb:"GQKyP-Mx0O4"},
    {name:"Jim Henson’s Labyrinth", opdb:"GvBn8-Mz291"},
    {name:"Joker Poker", opdb:"GR9o1-MQjj8"},
    {name:"Jurassic Park (Premium)", opdb:"GK17D-MKNKd-A15Yn"},
    {name:"King Kong: Myth of Terror Island (Premium)", opdb:"GEL0V-MBRyb"},
    {name:"Kiss", opdb:"G4jXr-MQ6kz"},
    {name:"Kiss (Premium)", opdb:"G4qX5-Mz2Pp"},
    {name:"Led Zeppelin (Pro)", opdb:"Gweel-ME0pP-ARqVK"},
    {name:"Legends of Valhalla (Classic)", opdb:"GWyyq-MwNK5-AReoP"},
    {name:"The Machine: Bride of Pin-Bot", opdb:"GRpee-MePdR"},
    {name:"Mata Hari (SS)", opdb:"G417e-MDvXz"},
    {name:"Metallica Remastered (Premium)", opdb:"GO0q3-MOEy8-ARol7"},
    {name:"Mousin' Around!", opdb:"G43oq-MJp02"},
    {name:"Paragon", opdb:"GrXy3-ML0Ey"},
    {name:"Pokémon (Premium)", opdb:"GV8wB-Mq12N"},
    {name:"Predator (Trophy Edition)", opdb:"Gwe3B-MnKrO-AOw2o"},
    {name:"Pulp Fiction (SE)", opdb:"GoEkx-MdEzN-ARJQz"},
    {name:"Punk!", opdb:"GrEwE-MkP0d"},
    {name:"Rock Encore", opdb:"Grk62-MLeWx"},
    {name:"Roller Disco", opdb:"G48qn-MDEl1"},
    {name:"Seawitch", opdb:"GR6kB-MDz81"},
    {name:"Sinbad", opdb:"G4xqN-MD1Rj"},
    {name:"Slick Chick", opdb:"Gre8z-MLeK2"},
    {name:"Sonic the Hedgehog (Arcade)", opdb:"GvBPJ-M1rjr-AO7zb"},
    {name:"Sorcerer", opdb:"G4qxv-MJPyv"},
    {name:"Space Station", opdb:"G5QXO-MQowd"},
    {name:"Spider-Man", opdb:"G5D94-MLnXq"},
    {name:"Star Trek", opdb:"Gryw4-MwNky"},
    {name:"Star Wars: Fall of the Empire (Premium)", opdb:"Gxv81-M610r"},
    {name:"Stranger Things (Pro)", opdb:"Gzy89-M0oPy-A1zrL"},
    {name:"Tales of the Arabian Nights (Legacy)", opdb:"G4llj-MQYb2"},
    {name:"Taxi", opdb:"GrN90-MJrnj"},
    {name:"Terminator 2: Judgment Day", opdb:"GR9Bx-MQkd5"},
    {name:"Title Fight", opdb:"G4Xw9-MQ7K4"},
    {name:"The Who's Tommy Pinball Wizard", opdb:"GR6do-MLBq4"},
    {name:"World Cup Soccer", opdb:"G42E2-MQP9e"}
  ],
  chad: [ // Match Play tournament 284697 arenas (app.matchplay.events/tournaments/284697/arenas); note = venue's setting
    {name:"Attack from Mars", opdb:"G4do5-MDlN7", note:"Tournament ROM, mystery gives out awards"},
    {name:"Dirty Harry", opdb:"GrJ2Z-M61Xd"},
    {name:"Dungeons & Dragons: The Tyrant's Eye (Premium)", opdb:"GK1Ej-MePok-A9VWD"},
    {name:"Eight Ball", opdb:"GrN7J-MJ78q", note:"Has powerball"},
    {name:"Godzilla (Premium)", opdb:"GweeP-Ml9pZ-ARZoY", note:"Skill shot ball save & Oxy destroyer off; custom A/V"},
    {name:"Grand Lizard", opdb:"G4XPZ-M7Zob"},
    {name:"Grand Prix", opdb:"G4O1L-MDW47", note:"5 ball; game can be rolled; play extra balls"},
    {name:"Harlem Globetrotters", opdb:"GRnwQ-M9R5d", note:"Powerball; play EBs"},
    {name:"Iron Maiden (Pro)", opdb:"G4dOQ-MyNbb", note:"Skill shot ball save off"},
    {name:"JAWS (Pro)", opdb:"GLWll-MXr4N", note:"Skill shot ball save off; Life Ring hard"},
    {name:"Metallica", opdb:"GRBE4-MQK1Z-A9Yn1", note:"Spinners tied to the guitar pick switches"},
    {name:"Nitro Ground Shaker", opdb:"GrP6q-M5Rp1", note:"Has powerball"},
    {name:"Sinbad", opdb:"G4xqN-MD1Rj", note:"Has powerball"},
    {name:"White Water", opdb:"GRQKz-MyNXz"}
  ],
  manor: [
    {name:"Attack From Mars (Remake)", room:"Garage", opdb:"G4do5-MkPnV"},
    {name:"Black Jack", room:"Back Room", opdb:"G5nbD-MDyXb"},
    {name:"Deadpool (Pro)", room:"Breezeway", opdb:"G6lnq-Mq1kv"},
    {name:"Dracula", room:"Back Room", opdb:"G4Zl2-Ml90d"},
    {name:"Eight Ball", room:"Back Room", opdb:"GrN7J-MJ78q"},
    {name:"Eight Ball Deluxe (LE)", room:"Garage", opdb:"G5KXk-MLqNz"},
    {name:"Elvira's House of Horrors (Premium)", room:"Horror Room", opdb:"GZVOd-MwNxZ-AOLoy"},
    {name:"Evel Knievel", room:"Garage", opdb:"G59wx-MLnZ3"},
    {name:"Firepower", room:"Back Room", opdb:"G5VDd-MJpqO"},
    {name:"Fish Tales", room:"Back Room", opdb:"G5Wxd-MLxl3"},
    {name:"Flash Gordon", room:"Garage", opdb:"G5728-MDbjD"},
    {name:"Flight 2000", room:"Lodge", opdb:"G48kY-MDxRV"},
    {name:"Foo Fighters (Pro)", room:"Lodge", opdb:"GpeoL-MyNPq"},
    {name:"Godzilla (70th Anniversary)", room:"Back Room", opdb:"GweeP-Ml9pZ-AOvNL"},
    {name:"Harlem Globetrotters On Tour", room:"Lodge", opdb:"GRnwQ-M9R5d"},
    {name:"Iron Maiden: Legacy of the Beast", room:"Breezeway", opdb:"G4dOQ-MyNbb"},
    {name:"JAWS (Pro)", room:"Back Room", opdb:"GLWll-MXr4N"},
    {name:"Junk Yard", room:"Back Room", opdb:"GRLlj-MQZN8"},
    {name:"Jurassic Park (Premium)", room:"Lodge", opdb:"GK17D-MKNKd-A15Yn"},
    {name:"King Kong: Myth of Terror Island (Pro)", room:"Garage", opdb:"GEL0V-MBRyb"},
    {name:"Metallica Remastered (Premium)", room:"Breezeway", opdb:"GO0q3-MOEy8-ARol7"},
    {name:"Meteor", room:"Garage", opdb:"G5b38-MDqkx", inactive:true},
    {name:"Mystic", room:"Garage", opdb:"G5Bnl-MLnw6"},
    {name:"Paragon", room:"Breezeway", opdb:"GrXy3-ML0Ey"},
    {name:"Pulp Fiction (SE)", room:"Lodge", opdb:"GoEkx-MdEzN-ARJQz"},
    {name:"Solar City", room:"Breezeway", opdb:"GrEZ5-MJ9y3"},
    {name:"Space Shuttle", room:"Garage", opdb:"G4q3L-MKN50"},
    {name:"Star Trek (Pro)", room:"Garage", opdb:"Gryw4-MwNky"},
    {name:"Stars", room:"Back Room", opdb:"GrXEW-MDEwr"},
    {name:"Stranger Things (Premium)", room:"Back Room", opdb:"Gzy89-M0oPy-A1zrL"},
    {name:"Strikes and Spares", room:"Back Room", opdb:"GrleW-MYeod"},
    {name:"Super Orbit", room:"Lodge", opdb:"G4EPE-ML14r"},
    {name:"Supersonic", room:"Breezeway", opdb:"GRLXd-ME07p"},
    {name:"The Getaway: High Speed II", room:"Garage", opdb:"Grx8Y-MKNe9"},
    {name:"The Shadow", room:"Garage", opdb:"G4jPX-M85YZ"},
    {name:"The Sopranos", room:"Breezeway", opdb:"G5WoB-MDyNZ"},
    {name:"The Walking Dead (Pro)", room:"Breezeway", opdb:"G5nz5-M3d38"},
    {name:"Torch", room:"Breezeway", opdb:"G4JbV-M5Rqn"},
    {name:"White Water", room:"Lodge", opdb:"GRQKz-MyNXz"},
    {name:"World Cup Soccer", room:"Breezeway", opdb:"G42E2-MQP9e"}
  ]
};
// Demo: the X-Golf machines and targets, for showing people the app. Lives under Home courses as
// "Demo (try it out)", with a DEMO ribbon on screen (course demo: true) so it's never mistaken for the real event.
// Joe F.'s house (Rodney 2026-11-26, from his photo): home course (link-only), 1 mulligan, all 3-ball, 6 machines.
// Order = left to right in the photo (Walking Dead LE is the far right one), Fallout LE last. Targets: X-Golf's for
// GotG/Metallica/GoT/TWD, Manor's for Deadpool, Fallout is a guess (new game, no data yet). Art reused (TWD = X-Golf's
// orange translite, same art as Joe's); Fallout = Vault Boy (Fallout wiki art) on a sunburst tile (Rodney's pick).
COURSES['joe-2026'] = {
  name: "Joe's House · 6 machines (draft)",
  brand: "JOE'S HOUSE PINGOLF", place: "Joe's House", mulligans: 1,
  group: 'home', menuName: "Joe's House",
  holes: [
    {n:1, name:"Guardians of the Galaxy", img:"guardians", target:40000000, label:"40M", opdb:"GRWvz-Mp4yl"},
    {n:2, name:"Metallica", img:"metallica", target:30000000, label:"30M", opdb:"GRBE4-MQK1Z"},
    {n:3, name:"Deadpool", img:"deadpool-pro", target:75000000, label:"75M", opdb:"G6lnq-Mq1kv"},
    {n:4, name:"Game of Thrones", img:"game-of-thrones", target:75000000, label:"75M", opdb:"G41d5-MKNwX"},
    {n:5, name:"The Walking Dead Remastered (LE)", img:"walking-dead", target:75000000, label:"75M", opdb:"Gj6DE-MePEz-AR5Pz"},
    {n:6, name:"Fallout (LE)", img:"fallout-vault-boy", target:100000000, label:"100M", opdb:"GELVv-Mx0dl-A1J25"}
  ]
};
// Delaware Pinball Collective (1300 First State Blvd, Wilmington DE 19804 since the Dec 2026 move to DPC2; was 1100; Rodney 2026-11-26): public course like
// PinCrossing (listed in everyone's dropdown). All 60 machines from Pinball Map (location 16645, Nov 2026), in
// Pinball Map's order. Players Pick 9 (Rodney's pick): any 9 of the 60, then the rest lock and the 1 mulligan opens.
// EMs are 5-ball except Big Hit (baseball, 3-ball) per Rodney. Targets: reused from other courses where the
// machine is the same, the rest are drafts. Art: OPDB backglass photos via Pinball Map (Bank Shot, Touchdown,
// Night Moves cropped; Night Moves is the playfield), Cactus Canyon = IPDB backglass, the rest reused.
COURSES['dpc-2026'] = {
  name: 'DPC NYE Pingolf · Players Pick 9',  // Rodney 2026-12-18: was 'Delaware Pinball Collective · Players Pick 9'
  brand: 'DELAWARE PINBALL COLLECTIVE', place: 'Wilmington, DE', mulligans: 1, pick: 9,
  simple: true,  // Rodney 2026-12-18: NYE party like Finance (no PIN, no email/IFPA asks); no longer listed in the dropdown
  holes: [
    {n:1, name:"Argosy", img:"argosy", target:75000, label:"75K", balls:5, opdb:"Gr31Y-MQ9bZ"},
    {n:2, name:"Avengers: Infinity Quest (Premium)", img:"pc-avengers", target:50000000, label:"50M", opdb:"Gj66P-MXr0E-A1nx0"},
    {n:3, name:"Bank Shot", img:"bank-shot", target:80000, label:"80K", balls:5, opdb:"GrqL6-MQ5Rn"},
    {n:4, name:"Big Hit", img:"big-hit", target:30000, label:"30K", opdb:"GRLJp-MDRxv"},
    {n:5, name:"Black Jack", img:"black-jack", target:150000, label:"150K", opdb:"G5nbD-MDyXb"},
    {n:6, name:"Bobby Orr's Power Play", img:"bobby-orr-power-play", target:80000, label:"80K", opdb:"G4en0-MJ5vB"},
    {n:7, name:"Bounty Hunter", img:"bounty-hunter", target:1500000, label:"1.5M", opdb:"G5nO8-ME0Wo"},
    {n:8, name:"Cactus Canyon (Lyman Upgrade)", img:"cactus-canyon", target:30000000, label:"30M", opdb:"G4835-M2YPK-ARkb7"},
    {n:9, name:"Comet", img:"comet", target:3000000, label:"3M", opdb:"Gryd3-MLqjd"},
    {n:10, name:"Conquest 200", img:"conquest-200", target:100000, label:"100K", balls:5, opdb:"G4E88-MLEo0"},
    // n:11 Deadpool (Premium) removed 2026-12-29: Rodney sold it 12/27 (left as a gap so hole numbers don't shift)
    {n:12, name:"Demolition Man", img:"demolition-man", target:500000000, label:"500M", opdb:"G5bv3-MLW68"},
    {n:13, name:"Dialed In! (LE)", img:"dialed-in", target:75000000, label:"75M", opdb:"G4X2l-MYepl-A1WXy"},
    {n:14, name:"Dungeons & Dragons: The Tyrant's Eye (Pro)", img:"dnd-tyrants-eye", target:75000000, label:"75M", opdb:"GK1Ej-MwNZr"},
    {n:15, name:"Eight Ball", img:"eight-ball", target:150000, label:"150K", opdb:"GrN7J-MJ78q"},
    {n:16, name:"Fallout (Premium)", img:"fallout-vault-boy", target:100000000, label:"100M", opdb:"GELVv-Mx0dl-A9jbv"},
    {n:17, name:"Foo Fighters (Pro)", img:"foo-fighters-pro", target:75000000, label:"75M", opdb:"GpeoL-MyNPq"},
    {n:18, name:"Future Spa", img:"future-spa", target:400000, label:"400K", opdb:"G5Dbo-M3dv6"},
    {n:19, name:"The Games", img:"the-games", target:1000000, label:"1M", opdb:"GR9NZ-Ml99O"},
    {n:20, name:"Godzilla (Premium)", img:"godzilla-premium", target:400000000, label:"400M", opdb:"GweeP-Ml9pZ-ARZoY"},
    {n:21, name:"Harlem Globetrotters On Tour", img:"harlem-globetrotters", target:300000, label:"300K", opdb:"GRnwQ-M9R5d"},
    {n:22, name:"Harry Potter (Arcade Edition)", img:"pc-harry-potter", target:200000000, label:"200M", opdb:"GWyBj-MdEbK-A9dEy"},
    {n:23, name:"Iron Maiden: Legacy of the Beast (Pro)", img:"iron-maiden-lotb", target:100000000, label:"100M", opdb:"G4dOQ-MyNbb"},
    {n:24, name:"JAWS (Premium)", img:"pc-jaws", target:100000000, label:"100M", opdb:"GLWll-M1r8O-ARnV7"},
    {n:25, name:"Jet Spin", img:"jet-spin", target:100000, label:"100K", balls:5, opdb:"G4qzZ-M0oWR"},
    {n:26, name:"Jim Henson's Labyrinth", img:"labyrinth", target:50000000, label:"50M", opdb:"GvBn8-Mz291"},
    {n:27, name:"Junk Yard", img:"junk-yard", target:40000000, label:"40M", opdb:"GRLlj-MQZN8"},
    {n:28, name:"Jurassic Park (Premium)", img:"jurassic-park-premium", target:200000000, label:"200M", opdb:"GK17D-MKNKd-A15Yn"},
    {n:29, name:"King Kong: Myth of Terror Island (Pro)", img:"pc-king-kong", target:75000000, label:"75M", opdb:"GEL0V-MBRyb"},
    {n:30, name:"Lethal Weapon 3", img:"lethal-weapon-3", target:30000000, label:"30M", opdb:"GRokL-MQP78"},
    {n:31, name:"Mars Trek", img:"mars-trek", target:100000, label:"100K", balls:5, opdb:"Gr89x-Mp4nB"},
    {n:32, name:"Meteor", img:"meteor", target:500000, label:"500K", opdb:"G5b38-MDqkx"},
    {n:33, name:"Night Moves", img:"night-moves", target:2000000, label:"2M", opdb:"G4NY0-MDE29"},
    {n:34, name:"No Fear: Dangerous Sports", img:"no-fear", target:200000000, label:"200M", opdb:"Gr2Y2-MDxZq"},
    {n:35, name:"Pokémon (Premium)", img:"pokemon", target:100000000, label:"100M", opdb:"GV8wB-MRjKd-AOVy7"},
    {n:36, name:"Pro-Football", img:"pro-football", target:20000, label:"20K", balls:5, opdb:"G41E2-ME00b"},
    {n:37, name:"Quicksilver", img:"quicksilver", target:400000, label:"400K", opdb:"GRBZl-Mb5Zq"},
    {n:38, name:"Scared Stiff", img:"pc-scared-stiff", target:5000000, label:"5M", opdb:"G4xbP-Mp45Y"},
    {n:39, name:"The Shadow", img:"the-shadow", target:300000000, label:"300M", opdb:"G4jPX-M85YZ"},
    {n:40, name:"Shangri-La", img:"shangri-la", target:5000, label:"5K", balls:5, opdb:"G50XN-MKNVX"},
    {n:41, name:"Skateball", img:"skateball", target:300000, label:"300K", opdb:"GrNpx-M2YZq"},
    {n:42, name:"Solar Ride", img:"solar-ride", target:300000, label:"300K", opdb:"GRDqo-MDbPx"},
    {n:43, name:"Sorcerer", img:"sorcerer", target:3000000, label:"3M", opdb:"G4qxv-MJPyv"},
    {n:44, name:"Space Shuttle", img:"space-shuttle", target:500000, label:"500K", opdb:"G4q3L-MKN50"},
    {n:45, name:"Space Time", img:"space-time", target:50000, label:"50K", balls:5, opdb:"GRvE1-MQ2P6"},
    {n:46, name:"The Spirit of 76", img:"spirit-of-76", target:20000, label:"20K", balls:5, opdb:"GrlPK-Mx0By"},
    {n:47, name:"Star Trek (Bally 1979)", img:"star-trek-1979", target:300000, label:"300K", opdb:"GRVnd-MQZzx"},
    {n:48, name:"Star Wars: Fall of the Empire (Pro)", img:"sw-fall-of-the-empire", target:150000000, label:"150M", opdb:"Gxv81-M610r"},
    {n:49, name:"Stars", img:"stars", target:80000, label:"80K", opdb:"GrXEW-MDEwr"},
    {n:50, name:"Super Soccer", img:"super-soccer", target:50000, label:"50K", balls:5, opdb:"GRn8D-MQd21"},
    {n:51, name:"Supersonic", img:"supersonic", target:150000, label:"150K", opdb:"GRLXd-ME07p"},
    {n:52, name:"Surf 'N Safari", img:"surf-n-safari", target:2000000, label:"2M", opdb:"G5W0z-MLW6N"},
    {n:53, name:"Torpedo Alley", img:"torpedo-alley", target:1000000, label:"1M", opdb:"G48on-ML8B9"},
    {n:54, name:"Touchdown", img:"touchdown", target:5000, label:"5K", balls:5, opdb:"G4qEl-MQrRE"},
    {n:55, name:"Transformers: More Than Meets the Eye (Pro)", img:"transformers-mtmte", target:100000000, label:"100M", opdb:"GBLzz-M7Zd5"},
    {n:56, name:"Twister", img:"twister", target:200000000, label:"200M", opdb:"GRwbv-MkPP0"},
    {n:57, name:"White Water", img:"white-water", target:75000000, label:"75M", opdb:"GRQKz-MyNXz"},
    {n:58, name:"Wild Fyre", img:"wild-fyre", target:200000, label:"200K", opdb:"GrOwV-Ml9kO"},
    {n:59, name:"Wizard!", img:"pc-wizard", target:80000, label:"80K", balls:5, opdb:"G4l8K-MJwXy"},
    {n:60, name:"World Cup Soccer", img:"world-cup-soccer", target:1000000000, label:"1B", opdb:"G42E2-MQP9e"},
    {n:61, name:"Firepower", img:"pc-firepower", target:350000, label:"350K", opdb:"G5VDd-MJpqO"}  // Rodney's, on the floor 2026-12-29 (added last so hole numbers don't shift)
  ]
};
// Pinball Gallery (Malvern PA), Pinball Map location 6643 (Rodney 2026-12-18: "get the pinball gallery ready",
// event "Pinball Gallery Demo", 9 holes, no date). All 81 machines in Pinball Map's order, Players Pick 9 + 1 mulligan
// like DPC. EMs 5-ball (Aztec, Captain Fantastic, Jack in the Box, Slick Chick, Joker Poker). Targets: reused from
// other courses where the machine is the same (normal ones, not the Finance party's very easy ones; Taxi 1M,
// Beetlejuice 20M), the other 44 are drafts. Art: reused, or OPDB backglass photos (via Pinball Map pages and Match
// Play's public OPDB search, app.matchplay.events/api/opdb/typeahead + /api/opdb/entries/<id>), top-cropped 16:10, 320px.
COURSES['gallery-2026'] = {
  name: 'Pinball Gallery Demo · Players Pick 9',
  brand: 'PINBALL GALLERY', place: 'Malvern, PA', mulligans: 1, pick: 9,
  holes: [
    {n:1, name:"AC/DC (LUCI Vault Edition)", img:"acdc", target:15000000, label:"15M", opdb:"G43W4-MdEjy"},
    {n:2, name:"The Addams Family", img:"addams-family", target:40000000, label:"40M", opdb:"G4ODR-MDXEy"},
    {n:3, name:"Aerosmith (Premium)", img:"aerosmith", target:75000000, label:"75M", opdb:"Gr16e-Mq1k3"},
    {n:4, name:"Avatar: The Battle for Pandora (CE)", img:"avatar-the-battle-for-pandora", target:50000000, label:"50M", opdb:"GbPxB-MkPol-A93vd"},
    {n:5, name:"Aztec", img:"aztec", target:150000, label:"150K", balls:5, opdb:"GRpLk-MQdOY"},
    {n:6, name:"Bad Girls", img:"bad-girls", target:1500000, label:"1.5M", opdb:"G5WOo-MePp0"},
    {n:7, name:"Barracora", img:"barracora", target:150000, label:"150K", opdb:"GRo7K-MQ4e3"},
    {n:8, name:"Batman 66 (Premium)", img:"pc-batman-66", target:100000000, label:"100M", opdb:"GRoz4-MjBV6"},
    {n:9, name:"Beatles (Gold)", img:"beatles", target:2000000, label:"2M", opdb:"G0l8P-M85d9"},
    {n:10, name:"Beetlejuice", img:"beetlejuice", target:20000000, label:"20M", opdb:"GqZVo-Mb5xK"},
    {n:11, name:"Black Knight", img:"black-knight", target:150000, label:"150K", opdb:"GrO7w-M9R03"},
    {n:12, name:"Black Knight 2000", img:"black-knight-2000", target:2000000, label:"2M", opdb:"GrxPP-Ml91r"},
    {n:13, name:"Black Knight: Sword of Rage (Pro)", img:"black-knight-sor", target:60000000, label:"60M", opdb:"GD7Ld-ME0BP"},
    {n:14, name:"Captain Fantastic and The Brown Dirt Cowboy", img:"captain-fantastic-and-the-brown-dirt-cowboy", target:75000, label:"75K", balls:5, opdb:"GRveZ-MNE38"},
    {n:15, name:"Centaur II", img:"centaur-ii", target:400000, label:"400K", opdb:"GrX7q-MD0yP"},
    {n:16, name:"Count-Down", img:"count-down", target:150000, label:"150K", opdb:"G56zB-MLv9k"},
    {n:17, name:"Creature from the Black Lagoon", img:"creature-from-the-black-lagoon", target:30000000, label:"30M", opdb:"GrNWn-MQdqZ"},
    {n:18, name:"Deadly Weapon", img:"deadly-weapon", target:1500000, label:"1.5M", opdb:"Grj9q-MQ2EZ"},
    {n:19, name:"Deadpool (Pro)", img:"deadpool-pro", target:75000000, label:"75M", opdb:"G6lnq-Mq1kv"},
    {n:20, name:"Dune", img:"dune", target:100000000, label:"100M", opdb:"Gd266-ME0l7"},
    {n:21, name:"Dungeons & Dragons: The Tyrant's Eye (Premium)", img:"dnd-tyrants-eye", target:75000000, label:"75M", opdb:"GK1Ej-MePok-A9VWD"},
    {n:22, name:"Earthshaker", img:"earthshaker", target:3000000, label:"3M", opdb:"GRw0r-Mp42p"},
    {n:23, name:"Eight Ball", img:"eight-ball", target:150000, label:"150K", opdb:"GrN7J-MJ78q"},
    {n:24, name:"Eight Ball Deluxe (LE)", img:"eight-ball-deluxe", target:500000, label:"500K", opdb:"G5KXk-MLB9V"},
    {n:25, name:"El Dorado City of Gold", img:"el-dorado-city-of-gold", target:300000, label:"300K", opdb:"GrEZ5-MQ2jo"},
    {n:26, name:"Elton John (PE)", img:"elton-john", target:30000000, label:"30M", opdb:"G2LWd-M4o3Y"},
    {n:27, name:"Embryon", img:"embryon", target:400000, label:"400K", opdb:"G4qk7-MNEjx"},
    {n:28, name:"Evil Dead", img:"evil-dead", target:25000000, label:"25M", opdb:"GYWvw-MKNP4"},
    {n:29, name:"Excalibur", img:"excalibur", target:1000000, label:"1M", opdb:"GrPbb-MJZX6"},
    {n:30, name:"Fish Tales", img:"fish-tales", target:25000000, label:"25M", opdb:"G5Wxd-MLxl3"},
    {n:31, name:"Foo Fighters (Premium)", img:"foo-fighters-pro", target:75000000, label:"75M", opdb:"GpeoL-MyNPq"},
    {n:32, name:"Funhouse (Remake CE)", img:"funhouse", target:15000000, label:"15M", opdb:"G5Dz7-Mz2e1"},
    {n:33, name:"Genie", img:"genie", target:200000, label:"200K", opdb:"GRBKZ-ML8Oe"},
    {n:34, name:"The Getaway: High Speed II", img:"getaway-hs2", target:30000000, label:"30M", opdb:"Grx8Y-MKNe9"},
    {n:35, name:"Ghostbusters (Premium)", img:"ghostbusters", target:150000000, label:"150M", opdb:"GR9Nr-M5RxE"},
    {n:36, name:"Godzilla (Premium)", img:"godzilla-premium", target:400000000, label:"400M", opdb:"GweeP-MW95j"},
    {n:37, name:"Grand Lizard", img:"grand-lizard", target:2000000, label:"2M", opdb:"G4XPZ-M7Zob"},
    {n:38, name:"Guardians of the Galaxy (Pro)", img:"guardians", target:40000000, label:"40M", opdb:"GRWvz-Mp4yl"},
    {n:39, name:"Harry Potter (Arcade Edition)", img:"pc-harry-potter", target:200000000, label:"200M", opdb:"GWyBj-MdEbK-A9dEy"},
    {n:40, name:"Hollywood Heat", img:"hollywood-heat", target:1000000, label:"1M", opdb:"G5B9Z-MLBjW"},
    {n:41, name:"Ice Fever", img:"ice-fever", target:300000, label:"300K", opdb:"G43DV-MQYKB"},
    {n:42, name:"Iron Maiden: Legacy of the Beast (Premium)", img:"iron-maiden-lotb", target:100000000, label:"100M", opdb:"G4dOQ-MyNbb"},
    {n:43, name:"JAWS (Premium)", img:"pc-jaws", target:100000000, label:"100M", opdb:"GLWll-M1r8O-ARnV7"},
    {n:44, name:"Jack in the Box", img:"jack-in-the-box", target:60000, label:"60K", balls:5, opdb:"Gr2JJ-MnKlB"},
    {n:45, name:"Jack-Bot", img:"jack-bot", target:300000000, label:"300M", opdb:"GRKOX-MLyrW"},
    {n:46, name:"James Bond 007 (Premium)", img:"james-bond-007", target:100000000, label:"100M", opdb:"GQKyP-Mx0O4"},
    {n:47, name:"Jim Henson’s Labyrinth", img:"labyrinth", target:50000000, label:"50M", opdb:"GvBn8-Mz291"},
    {n:48, name:"Joker Poker", img:"joker-poker", target:175000, label:"175K", balls:5, opdb:"GR9o1-MQjj8"},
    {n:49, name:"Jurassic Park (Premium)", img:"jurassic-park-premium", target:200000000, label:"200M", opdb:"GK17D-MKNKd-A15Yn"},
    {n:50, name:"King Kong: Myth of Terror Island (Premium)", img:"pc-king-kong", target:75000000, label:"75M", opdb:"GEL0V-MBRyb"},
    {n:51, name:"Kiss", img:"kiss-bally", target:150000, label:"150K", opdb:"G4jXr-MQ6kz"},
    {n:52, name:"Kiss (Premium)", img:"kiss-premium", target:20000000, label:"20M", opdb:"G4qX5-Mz2Pp"},
    {n:53, name:"Led Zeppelin (Pro)", img:"led-zeppelin", target:150000000, label:"150M", opdb:"Gweel-ME0pP-ARqVK"},
    {n:54, name:"Legends of Valhalla (Classic)", img:"legends-of-valhalla", target:10000000, label:"10M", opdb:"GWyyq-MwNK5-AReoP"},
    {n:55, name:"The Machine: Bride of Pin-Bot", img:"bride-of-pin-bot", target:5000000, label:"5M", opdb:"GRpee-MePdR"},
    {n:56, name:"Mata Hari (SS)", img:"mata-hari", target:150000, label:"150K", opdb:"G417e-MDvXz"},
    {n:57, name:"Metallica Remastered (Premium)", img:"metallica-remastered", target:30000000, label:"30M", opdb:"GO0q3-MOEy8-ARol7"},
    {n:58, name:"Mousin' Around!", img:"mousin-around", target:2000000, label:"2M", opdb:"G43oq-MJp02"},
    {n:59, name:"Paragon", img:"paragon", target:150000, label:"150K", opdb:"GrXy3-ML0Ey"},
    {n:60, name:"Pokémon (Premium)", img:"pokemon", target:100000000, label:"100M", opdb:"GV8wB-Mq12N"},
    {n:61, name:"Predator (Trophy Edition)", img:"predator", target:50000000, label:"50M", opdb:"Gwe3B-MnKrO-AOw2o"},
    {n:62, name:"Pulp Fiction (SE)", img:"pc-pulp-fiction", target:1500000, label:"1.5M", opdb:"GoEkx-MdEzN-ARJQz"},
    {n:63, name:"Punk!", img:"punk", target:300000, label:"300K", opdb:"GrEwE-MkP0d"},
    {n:64, name:"Rock Encore", img:"rock-encore", target:1000000, label:"1M", opdb:"Grk62-MLeWx"},
    {n:65, name:"Roller Disco", img:"roller-disco", target:200000, label:"200K", opdb:"G48qn-MDEl1"},
    {n:66, name:"Seawitch", img:"seawitch", target:400000, label:"400K", opdb:"GR6kB-MDz81"},
    {n:67, name:"Sinbad", img:"sinbad", target:200000, label:"200K", opdb:"G4xqN-MD1Rj"},
    {n:68, name:"Slick Chick", img:"slick-chick", target:2000, label:"2K", balls:5, opdb:"Gre8z-MLeK2"},
    {n:69, name:"Sonic the Hedgehog (Arcade)", img:"sonic-the-hedgehog", target:50000000, label:"50M", opdb:"GvBPJ-M1rjr-AO7zb"},
    {n:70, name:"Sorcerer", img:"sorcerer", target:3000000, label:"3M", opdb:"G4qxv-MJPyv"},
    {n:71, name:"Space Station", img:"space-station", target:1500000, label:"1.5M", opdb:"G5QXO-MQowd"},
    {n:72, name:"Spider-Man", img:"spider-man", target:30000000, label:"30M", opdb:"G5D94-MLnXq"},
    {n:73, name:"Star Trek", img:"star-trek-1979", target:300000, label:"300K", opdb:"Gryw4-MwNky"},
    {n:74, name:"Star Wars: Fall of the Empire (Premium)", img:"sw-fall-of-the-empire", target:150000000, label:"150M", opdb:"Gxv81-M610r"},
    {n:75, name:"Stranger Things (Pro)", img:"stranger-things-premium", target:150000000, label:"150M", opdb:"Gzy89-M0oPy-A1zrL"},
    {n:76, name:"Tales of the Arabian Nights (Legacy)", img:"tales-of-the-arabian-nights", target:3000000, label:"3M", opdb:"G4llj-MQYb2"},
    {n:77, name:"Taxi", img:"taxi", target:1000000, label:"1M", opdb:"GrN90-MJrnj"},
    {n:78, name:"Terminator 2: Judgment Day", img:"terminator-2-judgment-day", target:10000000, label:"10M", opdb:"GR9Bx-MQkd5"},
    {n:79, name:"Title Fight", img:"title-fight", target:1000000, label:"1M", opdb:"G4Xw9-MQ7K4"},
    {n:80, name:"The Who's Tommy Pinball Wizard", img:"whos-tommy-pinball-wizard", target:200000000, label:"200M", opdb:"GR6do-MLBq4"},
    {n:81, name:"World Cup Soccer", img:"world-cup-soccer", target:1000000000, label:"1B", opdb:"G42E2-MQP9e"}
  ]
};
// 9-hole templates (Rodney 2026-12-18: "you pick the 9 games for now, we might change our mind, but this is a
// template"). Claude's picks, oldest to newest, one per era. Holes copied from the full venue course by name, with
// party-friendly targets where noted. The full courses stay as they are (and feed /admin/<loc>'s course builder).
function nineFrom(base, picks){
  return picks.map(function(p, i){
    var h = COURSES[base].holes.filter(function(x){ return x.name === p[0]; })[0];
    var o = Object.assign({}, h, {n: i + 1});
    if (p[1]) { o.target = p[1]; o.label = p[2]; }
    return o;
  });
}
// DPC NYE (Rodney 2026-12-30): Rodney's 10 machines and targets, in the order given. 4 max: ball 1/2/3 = 1/2/3 strokes,
// miss the target = 4 (`miss: 4` on the hole; no final score asked). Medieval Madness and Dirty Harry aren't in dpc-2026.
COURSES['dpc-nye-2026'] = {
  name: 'DPC NYE Pingolf · 10 machines',
  logo: 'img/dpc-logo.jpg',  // from Chad's email signature (Rodney 2026-12-30)
  brand: 'DELAWARE PINBALL COLLECTIVE', place: 'Wilmington, DE', mulligans: 0, simple: true,  // no mulligan (Rodney 2026-12-30)
  listed: true, mainPage: true,  // Rodney 2026-12-30: on the main-page chooser (no-PIN events are otherwise hidden there)
  holes: [
    ['Harlem Globetrotters On Tour', 'harlem-globetrotters', 90000, '90K', 'GRnwQ-M9R5d'],
    ['Stars', 'stars', 45000, '45K', 'GrXEW-MDEwr'],
    ['Medieval Madness', 'medieval-madness', 5000000, '5M', 'G5pe4-MrRrv'],
    ['Big Hit', 'big-hit', 35000, '35K', 'GRLJp-MDRxv'],
    ['Foo Fighters (Pro)', 'foo-fighters-pro', 30000000, '30M', 'GpeoL-MyNPq'],
    ['Harry Potter (Arcade Edition)', 'pc-harry-potter', 25000000, '25M', 'GWyBj-MdEbK-A9dEy'],
    ['Eight Ball', 'eight-ball', 75000, '75K', 'GrN7J-MJ78q'],  // replaced Future Spa during the party (Rodney 2026-12-31)
    ['Dirty Harry', 'dirty-harry', 150000000, '150M', 'GrJ2Z-M61Xd'],
    ['Sinbad', 'sinbad', 70000, '70K', 'G4xqN-MD1Rj'],
    ['Pokémon (Premium)', 'pokemon', 25000000, '25M', 'GV8wB-MRjKd-AOVy7']
  ].map(function(m, i){ return {n: i + 1, name: m[0], img: m[1], target: m[2], label: m[3], opdb: m[4], miss: 4,
    // short = the name shown on the leaderboard (Rodney 2026-12-31)
    short: ['Globetrotters', 'Stars', 'Medieval', 'Big Hit', 'Foo Fighters', 'Harry Potter', 'Eight Ball', 'Dirty Harry', 'Sinbad', 'Pokémon'][i]}; })
};
// Pinball Gallery Demo: EM, '79, '82, '89, '92, '94, boutique JJP, modern Stern, modern Spooky. Skips machines that were
// down or beat up for the Finance party (Addams Family, Seawitch, Taxi) and Fish Tales (in the back).
COURSES['gallery-demo-2026'] = {
  name: 'Pinball Gallery Demo · 9 machines',
  brand: 'PINBALL GALLERY', place: 'Malvern, PA', mulligans: 1,
  holes: nineFrom('gallery-2026', [
    ['Aztec'], ['Paragon'], ['Eight Ball Deluxe (LE)'], ['Black Knight 2000'], ['Creature from the Black Lagoon'],
    ['World Cup Soccer', 500000000, '500M'], ['Elton John (PE)'], ['Godzilla (Premium)', 150000000, '150M'], ['Beetlejuice']
  ])
};
// PinCrossing Players Pick 7 (Rodney 2026-11-26): same 11 machines and targets as pincrossing-2026,
// but each player plays only 7 games of their choice. After the 7th, the other machines lock and the
// 1 mulligan opens (replay one of your 7); then the card is done. pick:N = games per card, par 3 x N.
// Michael's House (Pro) (Rodney 2026-12-06): same 8 machines as michael-2026 with harder targets for Michael,
// who was at or under par on his recent cards (guest targets were set for an average guest = 4 strokes a hole).
// Raised the 4 holes he made 73-91% of the time; Monster Bash, Bobby Orr, Stars, Whirlwind unchanged.
COURSES['michael-pro-2026'] = Object.assign({}, COURSES['michael-2026'], {
  name: "Michael's House (Pro) · 8 machines",
  brand: "MICHAEL'S HOUSE PRO PINGOLF", menuName: "Michael's House (Pro)",
  holes: COURSES['michael-2026'].holes.map(function(h){
    var t = {1:[100000000,'100M'], 2:[40000000,'40M'], 4:[125000000,'125M'], 8:[35000000,'35M']}[h.n];
    return t ? Object.assign({}, h, {target: t[0], label: t[1]}) : h;
  })
});
COURSES['pincrossing-pick7'] = Object.assign({}, COURSES['pincrossing-2026'], {
  name: 'PinCrossing Players Pick 7', pick: 7, mulligans: 1
});
COURSES['demo-xgolf'] = Object.assign({}, COURSES['xgolf-2026-12'], {
  name: 'Demo · X-Golf machines (practice only)',
  brand: 'PINGOLF DEMO', place: 'Try it out',
  group: 'home', menuName: 'Demo (try it out)', demo: true,
  collectEmail: null
});
// Dec 12 tournament course (Rodney 2026-12-06): same 18 machines as xgolf-2026-12, with 7 targets changed
// from the Practice Open data (aim: about half the field makes par on each hole; modern holes set ~10% lower
// because extra balls are off on Dec 12). Only the Dec 12 event uses it (EVENT_COURSE below); the Practice
// Open keeps the original targets. Proposal: https://claude.ai/artifact/X1ymGUDmPbbkHUZm7X4vc4
COURSES['xgolf-2026-12-12'] = Object.assign({}, COURSES['xgolf-2026-12'], {
  name: 'X-Golf · 18 machines (Dec 12 tournament)',
  holes: COURSES['xgolf-2026-12'].holes.map(function(h){
    // Rodney 2026-12-15, from the Dec 12 results (15 players): X-Men 55M→65M, MM 8M→9M, Joker Poker 140K→160K
    // (66% made par), Ali 200K→175K (26%), NBA Fast Break 60→55 (20%). Saved scores keep their strokes.
    var t = {2:[40000,'40K'], 3:[7000000,'7M'], 5:[45000000,'45M'], 8:[160000,'160K'], 9:[9000000,'9M'], 10:[65000000,'65M'], 14:[35000000,'35M'], 15:[175000,'175K'], 16:[55,'55']}[h.n];
    return t ? Object.assign({}, h, {target: t[0], label: t[1]}) : h;
  })
});
// X-Golf Time Machine (Rodney 2026-12-13: "a fun course at xgolf, nine holes from a variety of game types").
// 9 of the 18 X-Golf machines, one per era/type, played oldest to newest: EM, 5-ball classic, two early solid state
// (SeaWitch, Ali; Cyclopes left out for reliability; Rodney 2026-12-13: Cyclopes only on 18-hole events), 90s DMD, sports oddball, retro remake, boutique newcomer, modern Stern. Practice Open targets (extra balls on). No mulligan.
// 2026-12-21 (Rodney): NBA Fast Break sold, so hole 6 is now Wheel of Fortune (2007, keeps the oldest-to-newest order).
// Hole-6 scores already posted on NBA stay as they are; each attempt keeps its own holeName ('NBA Fast Break').
COURSES['xgolf-time-machine'] = {
  name: 'X-Golf Time Machine · 9 machines',
  brand: 'XGOLF PINGOLF', place: 'Chester Springs, PA',
  collectEmail: COURSES['xgolf-2026-12'].collectEmail, mulligans: 0, // Rodney 2026-12-13: no mulligan
  holes: ['Mustang', 'Joker Poker', 'SeaWitch', 'Ali', 'Medieval Madness', 'Wheel of Fortune', 'Beatles', 'Dune',
          'Black Knight: Sword of Rage'].map(function(name, i){
    var h = COURSES['xgolf-2026-12'].holes.filter(function(x){ return x.name === name; })[0];
    return Object.assign({}, h, {n: i + 1});
  })
};
// X-Golf 17 (Rodney 2026-12-29): the current floor. Cyclopes went to High End Pinball for restoration; NBA Fast Break
// (sold) is replaced by Toy Story 4. A new course so events already played on the 18 keep their hole numbers and scores.
COURSES['xgolf-2027'] = Object.assign({}, COURSES['xgolf-2026-12'], {
  name: 'X-Golf · 17 machines (2027)',
  holes: COURSES['xgolf-2026-12'].holes.filter(function(h){ return h.name !== 'Cyclopes'; }).map(function(h, i){
    var o = h.name === 'NBA Fast Break' ? {name:'Toy Story 4', target:40000000, label:'40M', img:'toy-story-4', opdb:'GJ2o0-MrRye-ARNwE'} : h;
    return Object.assign({}, o, {n: i + 1});
  })
});
var DEFAULT_COURSE = 'xgolf-2026-12';
// Locations: each one has its own admin login (admin.html?loc=<id>, its own PIN, set by the organizer on
// admin.html > Location PINs). A location admin sees only events whose course belongs to that location and can
// close/reopen holes, fix/void/add scores and hide players there (enforced by firestore.rules via events/{id}.loc).
var LOCATIONS = {
  xgolf:       'X-Golf',
  pincrossing: 'PinCrossing',
  basement:    "Rodney's House",
  michael:     "Michael's House",
  manor:       'The Manor',
  chad:        "Chad's House",
  zac:         "Zac's House",
  joe:         "Joe's House",
  dpc:         'Delaware Pinball Collective',
  gallery:     'Pinball Gallery'
};
// KEEP IN STEP with courseOfLoc() in firestore.rules (a location can only start events on its own courses).
var COURSE_LOCATION = {
  'xgolf-2026-12': 'xgolf', 'xgolf-2026-12-12': 'xgolf', 'xgolf-2027': 'xgolf', 'xgolf-time-machine': 'xgolf', 'pincrossing-2026': 'pincrossing', 'pincrossing-pick7': 'pincrossing', 'basement-2026': 'basement',
  'michael-2026': 'michael', 'michael-pro-2026': 'michael', 'manor-2026': 'manor', 'chad-2026': 'chad', 'zac-2026': 'zac', 'joe-2026': 'joe', 'dpc-2026': 'dpc', 'gallery-2026': 'gallery', 'dpc-nye-2026': 'dpc', 'gallery-demo-2026': 'gallery'
  // demo-xgolf: no location (organizer only)
};
function courseLoc(courseId){ return COURSE_LOCATION[courseId] || ''; }
function courseInfo(courseId){ return COURSES[courseId] || COURSES[DEFAULT_COURSE]; }
// Mulligans per card: 2 unless the course says otherwise (every current course says 1).
// Every event asks for an optional email. venue tags where it was collected (for per-venue lists);
// news = the opt-in checkbox text. A course can override both with collectEmail.
function courseEmail(courseId){
  var c = courseInfo(courseId).collectEmail;
  return {venue: (c && c.venue) || String(courseId || 'pingolf').split('-')[0], news: (c && c.news) || 'Send me Pingolf event news'};
}
function validEmail(e){ return typeof e === 'string' && e.length <= 100 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e); }
function courseMulligans(courseId){ var m = courseInfo(courseId).mulligans; return typeof m === 'number' ? m : 2; }
// Per-event override of the course's mulligans. The Practice Open keeps 2 (Rodney 2026-11-30)
// while Dec 12 on the same course plays with 1.
var EVENT_MULLIGANS = {'xgolf-2026-11-22': 2};
// Per-event course override, applied when events load (index, admin, scoring). Dec 12 plays the
// tournament targets; its event doc in the database still says xgolf-2026-12.
var EVENT_COURSE = {'xgolf-2026-12-12': 'xgolf-2026-12-12'};
function eventCourse(ev){ return (ev && EVENT_COURSE[ev.id]) || (ev && ev.course); }
// Finished cards rank above unfinished ones (like the Practice Open's rankFinishedFirst field), set in code so it
// needs no database change. Dec 12: someone who quits after 9 holes at +2 must not beat a full 18 at +15 (Rodney 2026-12-06).
var EVENT_RANK_FINISHED_FIRST = {'xgolf-2026-12-12': true, 'dpc': true};  // dpc: Rodney 2026-12-31, finished cards on top
function eventRanksFinishedFirst(ev){ return !!(ev && (ev.rankFinishedFirst || EVENT_RANK_FINISHED_FIRST[ev.id])); }
function eventMulligans(ev){
  if (!ev) return courseMulligans(DEFAULT_COURSE);
  return typeof EVENT_MULLIGANS[ev.id] === 'number' ? EVENT_MULLIGANS[ev.id] : courseMulligans(ev.course);
}
// Players-pick courses (pick:N): play any N games, the rest lock. 0 = play every hole.
function coursePick(courseId){ var p = courseInfo(courseId).pick; return typeof p === 'number' ? p : 0; }
function mulliganWord(n){ return n + ' mulligan' + (n === 1 ? '' : 's'); }
function courseHoles(courseId){ return courseInfo(courseId).holes; }
// The course of the event being shown. The scorecard swaps it when you pick an event.
var HOLES = courseHoles(DEFAULT_COURSE);
// Two ways the organizer can take a hole out:
//  - closed for now (events/{id}.closedHoles): machine is down. Nobody can enter a
//    score on it, but par stays the same and scores already in still count.
//  - removed for good (events/{id}.removedHoles): skipped for everyone, its scores
//    stop counting, and par drops by 3.
// CLOSED_HOLES = removed (the scoring list); DOWN_HOLES = closed for now.
var CLOSED_HOLES = [], DOWN_HOLES = [];
function useCourse(courseId, removedHoles, downHoles){ HOLES = courseHoles(courseId); MAX_MULLIGANS = courseMulligans(courseId); PICK = coursePick(courseId); CLOSED_HOLES = removedHoles || []; DOWN_HOLES = downHoles || []; }
function isHoleClosed(n, closed){ return (closed || CLOSED_HOLES).indexOf(n) !== -1; }
function isHoleDown(n, down){ return (down || DOWN_HOLES).indexOf(n) !== -1; }
function isHoleShut(n){ return isHoleClosed(n) || isHoleDown(n); }
function openHoleCount(holes, closed){
  return holes.filter(function(h){ return !isHoleClosed(h.n, closed); }).length;
}
// No picture yet: a plain tile with the machine name, so nothing shows as a broken image.
function holeImg(h){
  if (h.img) return 'img/' + h.img + '.jpg';
  var name = String(h.name).replace(/[&<>"']/g, '');
  var lines = [];
  name.split(/\s+/).forEach(function(w){
    var last = lines[lines.length - 1];
    if (last && (last + ' ' + w).length <= 12) lines[lines.length - 1] = last + ' ' + w; else lines.push(w);
  });
  var y0 = 210 - (lines.length - 1) * 19;
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">' +
    '<rect width="300" height="400" fill="#2a2620"/><rect x="10" y="10" width="280" height="380" fill="none" stroke="#d9a441" stroke-width="3" rx="12"/>' +
    '<text fill="#f3e6c8" font-family="Arial, sans-serif" font-size="32" font-weight="bold" text-anchor="middle">' +
    lines.map(function(l, i){ return '<tspan x="150" y="' + (y0 + i * 38) + '">' + l + '</tspan>'; }).join('') + '</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// ---------- Events ----------
// Stored in the database (events/{id}): name, location, date (YYYY-MM-DD), time,
// course, status ('upcoming' | 'open' | 'closed'), test (true for practice events).
// The id is what goes in the link: playpingolf.com/?e=<id>
var STARTER_EVENTS = [
  {id:'test', name:'Test Event', location:'X-Golf, Chester Springs, PA', date:'', time:'', course:'xgolf-2026-12', status:'open', test:true},
  {id:'xgolf-2026-12-12', name:'Pingolf', location:'X-Golf, Chester Springs, PA', date:'2026-12-12', time:'Noon', course:'xgolf-2026-12-12', status:'upcoming', test:false}
];
var EVENT_STATUSES = ['upcoming', 'open', 'closed'];
// closesAt (ms since 1970) = the event stops taking scores at that moment by itself.
function eventExpired(ev){ return !!(ev && ev.closesAt && Date.now() >= ev.closesAt); }
// Early access (Rodney 2026-12-11): Dec 12 is set to Open the day before so the organizer can check it on his phone.
// Until opensAt it takes scores only from the player keys in EVENT_EARLY_PLAYERS; everyone else sees "starts at noon"
// and stays on the Practice Open (the dropdown and the bare site skip it until then). Same moment the Practice Open closes.
var EVENT_OPENS_AT = {'xgolf-2026-12-12': 1797094800000};
var EVENT_EARLY_PLAYERS = {'xgolf-2026-12-12': ['rodney']};
function eventNotStarted(ev){ return !!(ev && EVENT_OPENS_AT[ev.id] && Date.now() < EVENT_OPENS_AT[ev.id]); }
function eventEarlyPlayer(ev, key){ return !!(ev && key && (EVENT_EARLY_PLAYERS[ev.id] || []).indexOf(key) >= 0); }
// Registration table (Rodney 2026-12-11, Dec 12 tournament ONLY): players pay the entry fee at the table and the
// organizer checks them in on the admin page (name + optional IFPA #), which writes checkins/{eventId}__{playerKey}.
// Only checked-in players can save scores to this event (firestore.rules checks it too). On the phone they tap their
// name from the checked-in list and make a PIN (returning players enter the PIN they already have).
var EVENT_CHECKIN = {'xgolf-2026-12-12': {fee: 5}};
// No-PIN events (Finance Holiday Party, Rodney 2026-12-11): sign in with first name + last initial only, no PIN.
// Players get their own keys ('<eventId>~pat s.') so they never touch the regular players/PINs; the
// Firestore rules let anyone save scores for these keys on this event only (firestore.rules isOpenPlayWrite).
// Team competition (Rodney 2026-12-14, finance party): teams from Tami's email; Rodney isn't on a team
// but stays on the individual board. Team score = BEST BALL (Rodney's final call 12/14; average was tried
// and dropped the same day): on each hole the team takes its best member's counted strokes (mulligans
// included); to par over the holes anyone on the team has played.
// Keys are the no-PIN player keys (event~first last-initial). Rename teams here when names come in.
var EVENT_TEAMS = {'finance': [
  {name:'Team 1', members:['finance~john b.','finance~danielle m.','finance~christina s.','finance~john g.','finance~mark b.']},
  {name:'Team 2', members:['finance~mike s.','finance~matt c.','finance~jackie b.','finance~christine b.']},
  {name:'Team 3', members:['finance~matt m.','finance~manny m.','finance~faith n.','finance~tami h.']},
  {name:'Team 4', members:['finance~markus f.','finance~paul j.','finance~jodi m.','finance~carrie s.','finance~john k.']}
]};
// Events that show a "most 1s and 2s" prize leader on the board.
var EVENT_ONES_TWOS = {'finance': true};
function eventTeams(ev){ return (ev && EVENT_TEAMS[ev.id]) || null; }
// resByKey: playerKey -> scoreRound result. Returns teams ranked, each {name, members, byHole, total, toPar, thru, aces, twos}.
function r1(x){ return Math.round(x * 10) / 10; }
function teamScores(teams, resByKey){
  var out = teams.map(function(t){
    var byHole = {};
    t.members.forEach(function(k){
      var r = resByKey[k]; if (!r) return;
      Object.keys(r.byHole).forEach(function(h){
        var a = r.byHole[h];
        if (!byHole[h] || a.strokes < byHole[h].strokes) byHole[h] = a;
      });
    });
    var hs = Object.keys(byHole).map(function(h){ return byHole[h]; });
    var total = hs.reduce(function(s, a){ return s + a.strokes; }, 0);
    return {name: t.name, members: t.members, byHole: byHole, total: total, toPar: total - PAR * hs.length, thru: hs.length,
      aces: hs.filter(function(a){ return a.strokes === 1; }).length, twos: hs.filter(function(a){ return a.strokes === 2; }).length};
  });
  out.sort(function(a, b){ return a.toPar - b.toPar || b.thru - a.thru || b.aces - a.aces || b.twos - a.twos || a.name.localeCompare(b.name); });
  return out;
}
var EVENT_NO_PIN = {'finance': true, 'dpc': true};  // dpc: Rodney 2026-12-18, NYE like the Finance party: one link, name and go
function eventNoPin(ev){ return !!(ev && EVENT_NO_PIN[ev.id]); }
// Play as many cards as you like (Rodney 2026-12-30, DPC NYE), whether or not the event doc has multiCard set.
var EVENT_MULTI_CARD = {'dpc': true};
function eventMultiCard(ev){ return !!(ev && (ev.multiCard || EVENT_MULTI_CARD[ev.id])); }
function noPinKey(eventId, name){ return eventId + '~' + playerKey(name); }
function eventCheckin(ev){ return (ev && EVENT_CHECKIN[ev.id]) || null; }
function checkinId(eventId, key){ return eventId + '__' + key; }
function eventTakingScores(ev){ return !!ev && ev.status === 'open' && !eventExpired(ev) && !eventNotStarted(ev); }
function fmtClosesAt(ev){
  var d = new Date(ev.closesAt);
  return d.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric'}) + ' at ' +
    (d.getHours() === 12 && d.getMinutes() === 0 ? 'noon' : d.toLocaleTimeString('en-US', {hour:'numeric', minute:'2-digit'}));
}
function fmtEventDate(ev){
  if (!ev.date) return '';
  var p = ev.date.split('-'), d = new Date(+p[0], +p[1] - 1, +p[2]);
  return d.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric', year:'numeric'});
}
function eventWhen(ev){ return ev.closesAt ? 'open until ' + fmtClosesAt(ev) : [fmtEventDate(ev), ev.time].filter(Boolean).join(' · '); }
function eventTitle(ev){ return (ev.test && !courseInfo(ev.course).mainPage ? '\ud83e\uddea ' : '') + ev.name + (ev.date && !ev.test && !ev.closesAt ? ' — ' + fmtEventDate(ev) : ''); }
// Newest first, test events last.
function sortEvents(list){
  return list.slice().sort(function(a,b){ return (!!a.test - !!b.test) || (b.date || '').localeCompare(a.date || ''); });
}

var MAX_MULLIGANS = 2, PAR = 3, PICK = 0;
// 'A', 'A and B', 'A, B and C'
function listWords(a){ return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
function rulesText(holes){
  var n = openHoleCount(holes);
  if (holes.length && isGoal(holes[0])) return goalRulesText(holes, n);
  var k = PICK ? Math.min(PICK, n) : n;
  var playPart = PICK
    ? 'Players pick ' + k + ': choose any ' + k + ' of the ' + n + ' games and play each once. After your ' + k + 'th game the other machines lock and you get ' + mulliganWord(MAX_MULLIGANS) + ': replay one of your ' + k + ' games; it replaces that hole only if it\'s better. Then your card is done.'
    : !MAX_MULLIGANS ? 'Play all ' + n + ' holes. No mulligans: your first score on each hole stands.'
    : 'Play all ' + n + ' holes. Once all ' + n + ' are done, you get ' + mulliganWord(MAX_MULLIGANS) + ': pick any game, play it again, and enter the score. It replaces that hole on your card only if it\'s better.' + (MAX_MULLIGANS > 1 ? ' Each mulligan must be a different game.' : '');
  var five = holes.filter(function(h){ return holeBalls(h) === 5; }).map(function(h){ return h.name; });
  if (holes.length && holes[0].miss) return 'Hit the target on ball 1, 2, or 3 — that\'s your stroke count for the hole (1, 2, or 3). Miss it and you score ' + holes[0].miss + ' (the max). ' +
    playPart + ' Par is 3 per hole (' + (PAR * k) + ' total). Lowest total wins. ' + TIEBREAK_TEXT;
  return 'Hit the target on ball 1, 2, or 3 — that\'s your stroke count for the hole (1, 2, or 3). Short of target after 3 balls? Enter your final score and strokes (4–8) are looked up automatically. ' +
    (five.length ? listWords(five) + (five.length > 1 ? ' are 5-ball games' : ' is a 5-ball game') + ': hit the target on ball 4 = 4 strokes, ball 5 = 5; still short after 5 balls = 6–8 strokes. ' : '') +
    playPart + ' Par is 3 per hole (' + (PAR * k) + ' total). Lowest total wins. ' + TIEBREAK_TEXT;
}

// Most games are 3 balls; a hole with balls:5 (Joker Poker) lets ball 4 = 4 and
// ball 5 = 5 strokes. Short of target after the last ball, the final score is
// split into equal bands up to 8 strokes: fifths (4-8) for 3-ball games,
// thirds (6-8) for 5-ball games.
var MAX_STROKES = 8;
// Objective holes live in objectives.js (loaded after course.js); these two are the only shared hooks.
function isGoal(h){ return !!(h && h.goal); }
var GOAL_MISS = 9; // objective not done after 9 balls
function holeBalls(h){ return (h && h.balls) || 3; }
function strokeRanges(target, balls){
  balls = balls || 3;
  var k = MAX_STROKES - balls, out = [], hi = target - 1;
  for (var i = 1; i <= k; i++) {
    var lo = i === k ? 0 : Math.round(target * (k - i) / k);
    out.push({s: balls + i, lo: lo, hi: hi});
    hi = lo - 1;
  }
  return out;
}
function chartStrokes(target, score, balls){
  balls = balls || 3;
  if (balls >= MAX_STROKES) return GOAL_MISS; // objective hole (objectives.js): 'not done' = 9
  if (score >= target) return balls;
  // Use the same rounded bands the printed chart shows, so they always agree.
  var r = strokeRanges(target, balls);
  for (var i = 0; i < r.length; i++) if (score >= r[i].lo) return r[i].s;
  return MAX_STROKES;
}
function fmtNum(n){ return Number(n).toLocaleString("en-US"); }
function esc(v){
  return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
  });
}
// Holes with `miss` (DPC NYE: 4 max) save a flat miss as a chart entry with rawScore 0.
function attemptScoreLabel(a){ return a.method === 'ball' ? ('Ball ' + a.ball) : (a.strokes === GOAL_MISS ? 'Not done' : !a.rawScore && a.strokes === 4 ? 'Missed' : fmtNum(a.rawScore)); }
function playerKey(name){ return name.trim().toLowerCase(); }
// Work out which entry counts on each hole. Each hole has one regular entry
// (the newest, if a double-tap ever saved two). Mulligans are extra entries,
// used in the order played; one replaces its hole only if it took fewer strokes.
// holeCount = holes on the course; closed holes are taken off it here.
// down = holes closed temporarily: they still count, but a player who hasn't played
// one isn't held up by it (mulligans unlock once every open hole is done).
// mulls = mulligans allowed on that course (defaults to the shown event's course).
// pick = games per card on a players-pick course (0 = every hole; defaults to the shown course).
function scoreRound(attempts, holeCount, closed, down, mulls, pick){
  closed = closed || CLOSED_HOLES;
  if (pick == null) pick = PICK;
  if (mulls == null) mulls = MAX_MULLIGANS;
  down = down || DOWN_HOLES;
  if (holeCount == null) holeCount = HOLES.length;
  // Only real, distinct hole numbers on this course count as closed.
  var closedHere = closed.filter(function(n, i){ return closed.indexOf(n) === i && n >= 1 && n <= holeCount; });
  holeCount -= closedHere.length;
  attempts = attempts.filter(function(a){ return !a.void; });
  // A mulligan keeps its slot even if its hole is closed later, so closing and
  // reopening a hole never changes which mulligans a player has used.
  var allMulls = attempts.filter(function(a){ return a.mulligan; })
    .sort(function(a,b){ return a.ts - b.ts; }).slice(0, mulls);
  attempts = attempts.filter(function(a){ return closedHere.indexOf(a.hole) === -1; });
  var originals = {};
  attempts.forEach(function(a){
    if (a.mulligan) return;
    if (!originals[a.hole] || a.ts > originals[a.hole].ts) originals[a.hole] = a;
  });
  var mulls = allMulls.filter(function(a){ return closedHere.indexOf(a.hole) === -1; });
  var byHole = {};
  Object.keys(originals).forEach(function(k){ byHole[k] = originals[k]; });
  mulls.forEach(function(m){
    if (byHole[m.hole] && m.strokes < byHole[m.hole].strokes) byHole[m.hole] = m;
  });
  var counted = Object.keys(byHole).map(function(k){ return byHole[k]; });
  var total = counted.reduce(function(s,a){ return s + a.strokes; }, 0);
  var thru = Object.keys(originals).length;
  var skippedDown = down.filter(function(n, i){
    return down.indexOf(n) === i && closedHere.indexOf(n) === -1 && !originals[n] && n >= 1 && n <= holeCount + closedHere.length;
  }).length;
  // Players pick N: done after N different games (machines down don't matter, you just pick others).
  var needed = pick ? Math.min(pick, holeCount) : holeCount - skippedDown;
  return {
    total: total,
    thru: thru,
    complete: thru >= needed,
    needed: needed,
    toPar: total - PAR * counted.length,
    byHole: byHole,
    originals: originals,
    mulls: mulls,
    countedIds: counted.map(function(a){ return a.id; }),
    mulligansUsed: allMulls.length,
    holeCount: holeCount,
    // Tiebreak counts: how many holes took 1, 2 and 3 strokes.
    aces: counted.filter(function(a){ return a.strokes === 1; }).length,
    twos: counted.filter(function(a){ return a.strokes === 2; }).length,
    threes: counted.filter(function(a){ return a.strokes === 3; }).length
  };
}
// Pace check (organizer flag only; nothing is blocked). A real game of pinball takes
// a few minutes, so a card whose player-entered holes average under 2 minutes apart
// is flagged in admin. Entries the organizer added (editedByAdmin) are skipped,
// so paper cards typed in at once aren't flagged. Returns null or {holes, minutes, text}.
var PACE_MIN_SEC_PER_HOLE = 120, PACE_MIN_HOLES = 6;
function paceCheck(attempts){
  var ts = attempts.filter(function(a){ return !a.void && !a.mulligan && !a.editedByAdmin && typeof a.ts === 'number'; })
    .map(function(a){ return a.ts; }).sort(function(x, y){ return x - y; });
  if (ts.length < PACE_MIN_HOLES) return null;
  var spanSec = (ts[ts.length - 1] - ts[0]) / 1000;
  if (spanSec / (ts.length - 1) >= PACE_MIN_SEC_PER_HOLE) return null;
  var mins = Math.max(1, Math.round(spanSec / 60));
  return {holes: ts.length, minutes: mins, text: ts.length + ' holes in ' + mins + ' min'};
}
function fmtPar(n){ return n === 0 ? 'E' : (n > 0 ? '+' + n : String(n)); }
// Lowest to par first. Tiebreak: more holes played, then most aces, most 2s, most 3s.
// Players still level after that share the place (shown as T1, T2...).
var TIEBREAK_TEXT = 'Ties are broken by most aces (1s), then most 2s, then most 3s. Still tied = shared place.';
// Events with rankFinishedFirst (the Practice Open): finished rounds rank above unfinished ones.
var RANK_FINISHED_FIRST = false;
function compareScores(a, b){
  return (RANK_FINISHED_FIRST ? (b.complete ? 1 : 0) - (a.complete ? 1 : 0) : 0) ||
    a.toPar - b.toPar || b.thru - a.thru || b.aces - a.aces || b.twos - a.twos || b.threes - a.threes;
}
function rankPlayers(a, b){ return compareScores(a.res, b.res) || a.name.localeCompare(b.name); }
// Place labels for a list already sorted with rankPlayers: '1', 'T2', 'T2', '4'...
function placeLabels(players){
  var places = [];
  players.forEach(function(p, i){
    places.push(i > 0 && compareScores(players[i-1].res, p.res) === 0 ? places[i-1] : i + 1);
  });
  return places.map(function(pl, i){
    var shared = places.filter(function(x){ return x === pl; }).length > 1;
    return (shared ? 'T' : '') + pl;
  });
}


// Players can fix or undo an entry for this long after saving it. After that
// only the organizer page can change it (the database rules enforce the same window).
var EDIT_WINDOW_MS = 2 * 60 * 1000;
function canStillChange(a){ return Date.now() - a.ts < EDIT_WINDOW_MS; }

// ---------- Courses built in admin (Firestore courses/{id}, id starts "c-") ----------
// A location picks machines from VENUE_MACHINES[loc] and sets targets (admin > Build a course).
// Pages load them with watchDbCourses() and they behave like any course here. Look (brand, logo,
// place) comes from the location's own course in this file.
function shortLabel(n){
  function f(v, u){ var s = (Math.round(v * 10) / 10).toString(); return s + u; }
  return n >= 1e9 ? f(n / 1e9, 'B') : n >= 1e6 ? f(n / 1e6, 'M') : n >= 1e3 ? f(n / 1e3, 'K') : String(n);
}
function locBaseCourse(loc){
  var id = Object.keys(COURSE_LOCATION).filter(function(k){ return COURSE_LOCATION[k] === loc && COURSES[k] && !COURSES[k].custom && !COURSES[k].objectives; })[0];
  return id ? COURSES[id] : null;
}
// Art + draft target for a roster machine, from the location's own course (matched by name).
function machineDefaults(loc, name){
  var out = {};
  Object.keys(COURSE_LOCATION).forEach(function(k){
    if (COURSE_LOCATION[k] !== loc || !COURSES[k] || COURSES[k].objectives) return;
    COURSES[k].holes.forEach(function(h){ if (h.name === name && !out.img) { out.img = h.img; out.target = h.target; out.balls = h.balls; } });
  });
  return out;
}
// Built-course data comes from the database, so clean it before any page shows it: names lose < > " `,
// art names keep only letters/digits/dashes, a hole without a name or a number target becomes a placeholder.
function cleanDbHoles(holes){
  return (Array.isArray(holes) ? holes : []).map(function(h, i){
    // A broken entry keeps its slot (scores are saved by hole number) as a plain placeholder.
    if (!h || typeof h.name !== 'string' || !h.name.trim() || typeof h.target !== 'number' || !isFinite(h.target) || h.target <= 0)
      return {name: 'Hole ' + (i + 1), target: 1, img: ''};
    var o = {name: h.name.replace(/[<>"`]/g, '').slice(0, 60), target: h.target,
             img: typeof h.img === 'string' && /^[a-z0-9-]{1,60}$/i.test(h.img) ? h.img : ''};
    if (typeof h.balls === 'number' && h.balls >= 1 && h.balls <= 9) o.balls = Math.round(h.balls);
    return o;
  });
}
function registerDbCourse(id, d){
  d = Object.assign({}, d, {holes: cleanDbHoles(d.holes),
    name: String(d.name || 'Course').replace(/[<>"`]/g, '').slice(0, 60)});
  var base = locBaseCourse(d.loc) || {};
  var n = d.holes.length;
  COURSES[id] = {
    name: d.name + ' · ' + n + ' machine' + (n === 1 ? '' : 's'),
    brand: base.brand || (LOCATIONS[d.loc] || '').toUpperCase() + ' PINGOLF', place: base.place || LOCATIONS[d.loc] || '',
    group: 'home', menuName: d.name, logo: base.logo, mulligans: typeof d.mulligans === 'number' ? d.mulligans : 1,
    custom: true,
    holes: (d.holes || []).map(function(h, i){
      var o = {n: i + 1, name: h.name, img: h.img || '', target: h.target, label: shortLabel(h.target)};
      if (h.balls && h.balls !== 3) o.balls = h.balls;
      // Hidden OPDB id from the venue roster (for a future Match Play hookup; never shown).
      var vm = (VENUE_MACHINES[d.loc] || []).filter(function(m){ return m.name === h.name; })[0];
      if (vm && vm.opdb) o.opdb = vm.opdb;
      return o;
    })
  };
  COURSE_LOCATION[id] = d.loc;
}
// Calls onChange() after every load/change (first call = courses ready).
function watchDbCourses(db, onChange, onErr){
  return db.collection('courses').onSnapshot(function(snap){
    // One bad course doc must never stop the page loading: skip it.
    snap.docs.forEach(function(doc){ try { registerDbCourse(doc.id, doc.data()); } catch (e) { console.warn('Skipped course ' + doc.id, e); } });
    onChange(snap);
  }, function(err){ if (onErr) onErr(err); onChange(null); });
}
