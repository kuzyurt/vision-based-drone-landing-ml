// AERODOCK project site: English and German text.
//
// Every visible string lives here. The markup points at a key with
// data-i18n (text), data-i18n-attr="attribute:key" (aria-label, alt, meta
// content) and switches language with the EN / DE buttons in the navigation.
// The page starts in German for visitors from Austria, Germany and Switzerland,
// in English everywhere else (see the country lookup below).
// app.js and playcheck.js read the same dictionary through AERODOCK_I18N.t().

( () => {

	const KEY = 'aerodock-lang';

	const LANGS = {

		en: {
			'meta.title': 'AERODOCK — a drone that lands itself on a moving boat',
			'meta.description': 'A camera-guided drone finds a moving boat, matches its deck and lands on it. Trained only in simulation, flown by PX4.',

			'nav.how': 'How it works',
			'nav.vehicles': 'Vehicles',
			'nav.simulation': 'Simulation',
			'nav.play': 'Play',
			'nav.results': 'Results',
			'nav.development': 'Development',
			'nav.sections': 'Sections',
			'nav.language': 'Language',

			'hero.f1t': '18 of 20',
			'hero.f1x': 'benchmark missions landed',
			'hero.f2t': 'Camera lands it',
			'hero.f2x': 'boat radio can help find it, never lands it',
			'hero.f3t': '0 images',
			'hero.f3x': 'of the test world used in training',

			'problem.h2': 'The problem',
			'problem.lead': 'A boat does not wait. It moves, turns, and rises and falls with every wave. The drone has to find it, catch up, and set down at the one moment the deck is safe.',
			'problem.p1t': 'A small, moving target.',
			'problem.p1x': 'The landing pad is 60\u00a0cm wide, on a boat that keeps driving.',
			'problem.p2t': 'Wind and waves.',
			'problem.p2x': 'Crosswind pushes the drone while the deck pitches, rolls and heaves.',
			'problem.p3t': 'Radio to find, vision to land.',
			'problem.p3x': 'The boat\'s radio gets the drone to the target; nothing from the boat steers the landing itself — the camera and the pad geometry do.',

			'how.h2': 'How it works',
			'how.lead': 'Two neural networks look at the camera image and report what they see. Control code and the PX4 autopilot do the flying. An earlier network that flew the drone directly failed all 12 test flights.',
			'how.archAria': 'Signal flow: camera and drone sensors feed learned perception, then geometric localization, then the landing controller, then PX4, which drives the motors and the camera gimbal. The camera sees the result and the loop repeats 25 times per second.',
			'how.loop': 'The drone moves, the camera sees a new image — 25 times per second',
			'how.camera': 'Camera',
			'how.cameraS': '+ drone sensors',
			'how.see': 'See',
			'how.seeS': 'neural network',
			'how.measure': 'Measure',
			'how.measureS': 'pad geometry',
			'how.decide': 'Decide',
			'how.decideS': 'landing controller',
			'how.fly': 'Fly',
			'how.flyS': 'PX4 autopilot',
			'how.ariaCamera': 'Camera and sensors',
			'how.ariaSee': 'Learned perception',
			'how.ariaMeasure': 'Geometric localization',
			'how.ariaDecide': 'Landing controller',
			'how.ariaFly': 'PX4 flight control',
			'how.h3': 'One flight, six steps',
			'how.ph1t': 'Search',
			'how.ph1x': 'Sweep the camera until a boat appears.',
			'how.ph2t': 'Identify',
			'how.ph2x': 'Fly closer and confirm it is the right boat.',
			'how.ph3t': 'Approach',
			'how.ph3x': 'Close the distance and keep the boat in view.',
			'how.ph4t': 'Align',
			'how.ph4x': 'Match the deck\'s speed and heading above the pad.',
			'how.ph5t': 'Descend',
			'how.ph5x': 'Come down only while the pad is measured.',
			'how.ph6t': 'Touch down',
			'how.ph6x': 'Land, disarm and stay on the pad.',

			'veh.h2': 'Two vehicles, designed in CAD',
			'veh.lead': 'Both were modelled part by part in FreeCAD and brought into the physics simulation with their real mass, joints and collision shapes.',
			'veh.drone.h3': 'The drone',
			'veh.drone.p': 'A Holybro X500 V2 quadrotor with a pan-tilt camera, flown by the unmodified PX4 autopilot. The render shows the planned flight electronics: an Orange Pi 5 for the landing system in a printed case, a Pixhawk 6C flight controller, GPS and the wiring.',
			'veh.drone.alt': 'Turntable render of the drone with its flight electronics',
			'veh.massT': 'Mass',
			'veh.massV': '2.07 kg (simulated baseline)',
			'veh.camT': 'Camera',
			'veh.camV': '640 × 360, 25 Hz',
			'veh.autoT': 'Autopilot',
			'veh.autoV': 'PX4 1.16',
			'veh.partsT': 'Parts',
			'veh.partsV': 'about €1,760',
			'veh.drone.link': 'Drone simulation',

			'elec.h2': 'Flight electronics',
			'elec.lead': 'The landing system needs a computer on board: an Orange Pi 5, a carrier board, a printed case and a LoRa radio. The board takes the 4S pack, protects it, and feeds the computer, the camera and the radio. None of it has been built or flown yet.',
			'elec.drone.t': 'The whole aircraft',
			'elec.drone.s': 'A Holybro X500 V2 with the printed case under its frame, below the Pixhawk 6C and the GPS.',
			'elec.drone.alt': 'The X500 drone with the printed case for the flight computer',
			'elec.frame.t': 'Under the drone',
			'elec.frame.s': 'The case hangs from the rails below the frame; computer and board sit inside as one stack.',
			'elec.frame.alt': 'The printed case hanging under the drone frame',
			'elec.board.t': 'The carrier board',
			'elec.board.s': 'FE-1 rev B, 100 × 62 mm on two layers: battery protection, 5 V for the computer, 17 V for the camera, the radio and every connector.',
			'elec.board.alt': 'Render of the FE-1 carrier board',
			'elec.stack.t': 'The stack, apart',
			'elec.stack.s': 'Case, Orange Pi 5, carrier board, lid, and the screws and standoffs between them.',
			'elec.stack.alt': 'Exploded view of the case, its lid, the Orange Pi 5 and the carrier board',
			'elec.schematic.t': 'The circuit',
			'elec.schematic.s': 'Power and signal paths in KiCad — the same project the board comes from.',
			'elec.schematic.alt': 'Schematic of the FE-1 carrier board',
			'elec.link': 'Flight electronics on GitHub',
			'veh.boat.alt1': 'AERODOCK boat, exterior render',
			'veh.boat.alt2': 'AERODOCK boat with the hull hidden: landing bay, lift, batteries and electronics',
			'veh.boat.showInside': 'Show inside',
			'veh.boat.showOutside': 'Show outside',
			'veh.boat.h3': 'The boat — AERODOCK',
			'veh.boat.p': 'A drone-carrying boat. Two lids slide open and a lift raises the landing pad above the deck.',
			'veh.padT': 'Landing pad',
			'veh.padV': '60 × 60 cm',
			'veh.driveT': 'Drive',
			'veh.driveV': 'two electric motors',
			'veh.physT': 'Physics',
			'veh.physV': 'buoyancy, drag, waves',
			'veh.camsT': 'Cameras',
			'veh.camsV': 'forward view and landing bay',
			'veh.boat.link': 'Boat simulation',

			'worlds.h2': 'Trained in one world, tested in another',
			'worlds.lead': 'All training happened in MuJoCo, a physics simulator with simple graphics. The realistic simulator is an open-source ocean game we extended. The landing system never saw it during training, and lands there anyway.',
			'worlds.trainTag': 'Training',
			'worlds.mujoco.p': 'Accurate physics, plain rendering. Five kinds of coast, random routes, wind, waves and other boats. PX4 runs in step with the physics.',
			'worlds.testTag': 'Test only',
			'worlds.real.h3': 'Realistic simulator',
			'worlds.real.p': 'A realistic ocean rendered in the browser. The same physics, autopilot and landing system run locally — no server. You can fly it yourself and hand over to the landing system with one key.',
			'worlds.r1b': '1000 Hz',
			'worlds.r1s': 'physics',
			'worlds.r2b': '250 Hz',
			'worlds.r2s': 'autopilot sensors and motors',
			'worlds.r3b': '25 Hz',
			'worlds.r3s': 'camera and landing system',

			'play.h2': 'Fly it yourself',
			'play.lead1': 'The realistic simulator runs in your browser. Fly the drone, press',
			'play.lead2': 'and let the landing system find the boat and land. It needs a computer with Chrome or Edge, a capable graphics card and about 150\u00a0MB of download.',
			'play.check': 'Check my computer and play',
			'play.watch': 'Watch the video',
			'play.caption': 'A recorded flight in the realistic simulator: launch, handover, landing.',
			'play.player.play': 'Play',
			'play.player.pause': 'Pause',
			'play.player.seek': 'Seek',
			'play.player.speed': 'Playback speed',
			'play.player.fullscreen': 'Fullscreen',
			'play.player.exitFullscreen': 'Exit fullscreen',
			'play.player.loading': 'Loading film',
			'play.player.error': 'The film could not be loaded. Press play to try again.',

			'res.h2': 'Results',
			'res.lead': 'Every version flies the same 20 missions on five kinds of coast: boat speeds up to 1.5\u00a0m/s, 4\u00a0m/s crosswind, waves, a search from 100\u00a0m away and other boats in the scene. A landing counts only if the drone ends up disarmed and stable on the pad.',
			'res.chartAria': 'Benchmark scores: teacher 99.2 with 20 of 20 landings; final version 79.9 with 18 of 20; camera only with boat detector, no radio, 72.8 with 18 of 20; camera only single network 47.5 with 11 of 20; radio-dependent 44.4 with 7 of 20.',
			'res.good.h3': 'What the final version does well',
			'res.good.p': 'It landed 18 of 20: every landing, wind and search mission, with boat speeds up to 1.5\u00a0m/s, 4\u00a0m/s crosswind and searches from 100\u00a0m with other boats in the scene.',
			'res.fail.h3': 'Where it still fails',
			'res.fail.p': 'Two missions with waves. The drone reaches the pad, then hovers just above it waiting for a clean measurement of the pad until its time runs out. Everything so far is simulation; there has been no flight with real hardware.',
			'res.note': 'The teacher uses simulator information a real drone would not have. It produces the training examples and marks the upper limit; it is not a deployable system.',
			'res.noteLink': 'Benchmark data and every flight',

			'story.h2': 'How it got here',
			'story.s1t': 'Build the world',
			'story.s1p': 'Drone and boat from CAD, water and wind physics, and the real PX4 autopilot in the loop.',
			'story.s2t': 'Let a network fly',
			'story.s2p': 'A network trained to copy the teacher\'s commands failed all 12 test flights. Every small mistake changed what it saw next.',
			'story.s3t': 'Networks estimate, code flies',
			'story.s3p': 'From here on the networks only estimate where the boat and the pad are; control code flies. The first version relied on the boat\'s radio: 7 of 20 landings, and none of the six missions without radio succeeded.',
			'story.s4t': 'Position from the camera',
			'story.s4p': 'Estimate position from the camera alone: 11 of 20 landings, but only half of the search missions succeeded.',
			'story.s5t': 'Add a boat detector',
			'story.s5p': 'A small network that marks every boat and picks out the target, trained on top of the existing main network. 18 of 20, camera only.',
			'story.s6t': 'One final version',
			'story.s6p': 'The drone flies toward the boat\'s radio position when available and lets the camera confirm and land it. 18 of 20 again, and the same build flies in the realistic simulator.',

			'end.h2': 'Look inside',
			'end.repo.t': 'Repository',
			'end.repo.s': 'Code, models and data layout',
			'end.train.t': 'Training and architecture',
			'end.train.s': 'Network, teacher and controller in detail',
			'end.sim.t': 'Realistic simulator',
			'end.sim.s': 'Run it locally and fly',
			'end.bench.t': 'Benchmark',
			'end.bench.s': '20 missions, five versions, all evidence',

			'footer.tag': 'AERODOCK — vision-based drone landing',

			'chart.landed': 'landed',
			'chart.badge': 'current',
			'chart.teacher.name': 'Teacher (training reference)',
			'chart.teacher.note': 'sees exact simulator state',
			'chart.teacher.value': '99.2',
			'chart.current.name': 'Final version',
			'chart.current.note': 'two networks, optional boat radio',
			'chart.current.value': '79.9',
			'chart.nov.name': 'Camera only',
			'chart.nov.note': 'with boat detector, no radio',
			'chart.nov.value': '72.8',
			'chart.r15.name': 'Camera only',
			'chart.r15.note': 'single network',
			'chart.r15.value': '47.5',
			'chart.radio.name': 'Radio-dependent',
			'chart.radio.note': 'landed only with boat radio',
			'chart.radio.value': '44.4',

			'stage.sense.kicker': 'Inputs',
			'stage.sense.title': 'Camera and drone sensors',
			'stage.sense.text': 'Everything the landing system knows comes from the drone itself: one camera on a pan-tilt gimbal and the autopilot\'s own estimate of where the drone is and how it moves.',
			'stage.sense.f1k': 'Image',
			'stage.sense.f1v': '640 × 360 colour, 25 frames per second',
			'stage.sense.f2k': 'Own state',
			'stage.sense.f2v': 'position, velocity, attitude, camera angles',
			'stage.sense.f3k': 'Radio',
			'stage.sense.f3v': 'optional — boat position helps locate the target',
			'stage.see.title': 'See — two networks find the boat and the pad',
			'stage.see.text': 'Both share the same camera feature extractor. The boat detector marks every boat in frame and picks the target. The main network checks whether the pad is visible, keeps the camera aimed at it, and estimates its relative position and deck motion using a short memory of recent frames.',
			'stage.see.f1k': 'Boat detector',
			'stage.see.f1v': '~45,000 parameters — finds every boat in frame and picks the target',
			'stage.see.f2k': 'Main network',
			'stage.see.f2v': '~1.55M parameters — tracks pad visibility, position and deck motion across recent frames',
			'stage.see.f3k': 'Neither flies',
			'stage.see.f3v': 'they only report what they see; control code flies the drone',
			'stage.see.frameAlt': 'Simulator camera frame: the boat under way with the landing pad on its deck.',
			'stage.see.boxBoat': 'boat',
			'stage.see.boxTarget': 'target',
			'stage.see.search': 'Boat detector',
			'stage.see.main': 'Main network',
			'stage.see.params': 'parameters',
			'stage.see.output': 'Output',
			'stage.see.memory': 'Memory',
			'stage.see.searchCopy': 'Marks every boat in frame and picks the target.',
			'stage.see.mainCopy': 'Says whether the pad is in view and where it sits, so the camera stays on it. Estimates the pad position relative to the drone and the deck motion, with a short memory of earlier frames.',
			'stage.see.searchOut1': 'every boat',
			'stage.see.searchOut2': 'target',
			'stage.see.mainOut1': 'pad in view',
			'stage.see.mainOut2': 'pad position',
			'stage.see.mainOut3': 'deck motion',
			'stage.see.mainOut4': 'GRU of earlier frames',
			'stage.measure.kicker': 'Geometry',
			'stage.measure.title': 'Measure — geometry locates the pad',
			'stage.measure.text': 'Close to the boat, the known marking on the landing pad is fitted in the image with the calibrated camera. That gives the pad\'s position in metres — a measurement, not a guess. Tracking it over time gives the deck\'s motion.',
			'stage.measure.f1k': 'Input',
			'stage.measure.f1v': 'pad markings and camera calibration',
			'stage.measure.f2k': 'Output',
			'stage.measure.f2v': 'pad position, heading and deck motion',
			'stage.measure.f3k': 'Rule',
			'stage.measure.f3v': 'the network\'s estimate alone cannot start the descent',
			'stage.decide.kicker': 'Control',
			'stage.decide.title': 'Decide — an explicit landing controller',
			'stage.decide.text': 'A controller turns the estimates into a flight: search, approach, match the deck, descend, touch down. It limits every command and backs off when the measurement is lost.',
			'stage.decide.f1k': 'Output',
			'stage.decide.f1v': 'three velocities, turn rate, camera pan and tilt',
			'stage.decide.f2k': 'Rate',
			'stage.decide.f2v': '25 commands per second',
			'stage.decide.f3k': 'Safety',
			'stage.decide.f3v': 'speed limits, descent only with a measured pad, automatic go-around',
			'stage.fly.kicker': 'Autopilot',
			'stage.fly.title': 'Fly — PX4 turns commands into thrust',
			'stage.fly.text': 'The open-source PX4 autopilot — the same software that flies real drones — stabilises the aircraft and drives the four motors. The landing system only tells it where to go.',
			'stage.fly.f1k': 'Autopilot',
			'stage.fly.f1v': 'PX4 1.16, unmodified',
			'stage.fly.f2k': 'Loop',
			'stage.fly.f2v': 'sensors and motors at 250 Hz',
			'stage.fly.f3k': 'Commands',
			'stage.fly.f3v': 'velocity setpoints via PX4\'s external control mode',

			'pc.checking': 'Checking your computer…',
			'pc.good': 'Your computer looks ready.',
			'pc.note': 'The first start compiles the graphics and can take a minute or two.',
			'pc.slow': 'It will probably run slowly here.',
			'pc.no': 'The simulator cannot run here.',
			'pc.start': 'Start the simulator',
			'pc.watch': 'Watch the video',
			'pc.playAnyway': 'Play anyway',
			'pc.fail': 'The check failed: ',
			'pc.phone': 'Phones and tablets cannot run it yet. Open this page on a computer.',
			'pc.noWebgpu': 'This browser has no WebGPU. Use a current Chrome or Edge.',
			'pc.noAdapter': 'WebGPU is turned off or the graphics driver is blocked.',
			'pc.fallback': 'The browser draws without the graphics card (software rendering).',
			'pc.gpuSlow': '{gpu} is too slow for real-time 3D (about {n} GFLOP/s in a short test).',
			'pc.gpuOk': 'WebGPU on {gpu}, about {n} GFLOP/s.',
			'pc.memLow': 'About {n} GB of memory; it needs 8 GB or more.',
			'pc.memOk8': '8 GB or more of memory.',
			'pc.memOkN': '{n} GB of memory.',
			'pc.saveData': 'Data saver is on; the simulator downloads about 150 MB.',
			'pc.gpuFallback': 'graphics card',
		},

		de: {
			'meta.title': 'AERODOCK – eine Drohne, die selbst auf einem fahrenden Boot landet',
			'meta.description': 'Eine kameragesteuerte Drohne findet ein fahrendes Boot, folgt dessen Deck und landet darauf. Nur in der Simulation trainiert, von PX4 geflogen.',

			'nav.how': 'So funktioniert es',
			'nav.vehicles': 'Fahrzeuge',
			'nav.simulation': 'Simulation',
			'nav.play': 'Spielen',
			'nav.results': 'Ergebnisse',
			'nav.development': 'Entwicklung',
			'nav.sections': 'Bereiche',
			'nav.language': 'Sprache',

			'hero.f1t': '18 von 20',
			'hero.f1x': 'Benchmark-Missionen gelandet',
			'hero.f2t': 'Die Kamera landet',
			'hero.f2x': 'der Bootsfunk hilft beim Finden, landet aber nie',
			'hero.f3t': '0 Bilder',
			'hero.f3x': 'der Testwelt im Training verwendet',

			'problem.h2': 'Das Problem',
			'problem.lead': 'Ein Boot wartet nicht. Es fährt, dreht sich und hebt und senkt sich mit jeder Welle. Die Drohne muss es finden, aufholen und genau in dem Moment aufsetzen, in dem das Deck sicher ist.',
			'problem.p1t': 'Ein kleines, bewegliches Ziel.',
			'problem.p1x': 'Die Landeplattform ist 60\u00a0cm breit – auf einem Boot, das weiterfährt.',
			'problem.p2t': 'Wind und Wellen.',
			'problem.p2x': 'Seitenwind drückt die Drohne, während das Deck nickt, rollt und sich hebt und senkt.',
			'problem.p3t': 'Funk zum Finden, Sicht zum Landen.',
			'problem.p3x': 'Das Funkgerät des Boots bringt die Drohne zum Ziel; nichts vom Boot steuert die Landung selbst – das tun die Kamera und die Geometrie der Plattform.',

			'how.h2': 'So funktioniert es',
			'how.lead': 'Zwei neuronale Netze sehen das Kamerabild und berichten, was sie erkennen. Steuerungscode und der PX4-Autopilot fliegen. Ein früheres Netz, das die Drohne direkt flog, scheiterte in allen 12 Testflügen.',
			'how.archAria': 'Signalfluss: Kamera und Drohnensensoren speisen die erlernte Wahrnehmung, dann die geometrische Lokalisierung, dann den Landeregler, dann PX4, das die Motoren und das Kameragimbal ansteuert. Die Kamera sieht das Ergebnis, und die Schleife wiederholt sich 25-mal pro Sekunde.',
			'how.loop': 'Die Drohne bewegt sich, die Kamera sieht ein neues Bild – 25-mal pro Sekunde',
			'how.camera': 'Kamera',
			'how.cameraS': '+ Drohnensensoren',
			'how.see': 'Sehen',
			'how.seeS': 'neuronales Netz',
			'how.measure': 'Messen',
			'how.measureS': 'Plattformgeometrie',
			'how.decide': 'Entscheiden',
			'how.decideS': 'Landeregler',
			'how.fly': 'Fliegen',
			'how.flyS': 'PX4-Autopilot',
			'how.ariaCamera': 'Kamera und Sensoren',
			'how.ariaSee': 'Erlernte Wahrnehmung',
			'how.ariaMeasure': 'Geometrische Lokalisierung',
			'how.ariaDecide': 'Landeregler',
			'how.ariaFly': 'PX4-Flugsteuerung',
			'how.h3': 'Ein Flug, sechs Schritte',
			'how.ph1t': 'Suchen',
			'how.ph1x': 'Die Kamera schwenken, bis ein Boot erscheint.',
			'how.ph2t': 'Identifizieren',
			'how.ph2x': 'Näher fliegen und bestätigen, dass es das richtige Boot ist.',
			'how.ph3t': 'Annähern',
			'how.ph3x': 'Den Abstand verringern und das Boot im Blick behalten.',
			'how.ph4t': 'Ausrichten',
			'how.ph4x': 'Geschwindigkeit und Kurs über der Plattform an das Deck anpassen.',
			'how.ph5t': 'Sinken',
			'how.ph5x': 'Nur sinken, solange die Plattform gemessen wird.',
			'how.ph6t': 'Aufsetzen',
			'how.ph6x': 'Landen, Motoren abschalten und auf der Plattform bleiben.',

			'veh.h2': 'Zwei Fahrzeuge, in CAD entworfen',
			'veh.lead': 'Beide wurden in FreeCAD Bauteil für Bauteil modelliert und mit ihrer realen Masse, ihren Gelenken und Kollisionsformen in die Physiksimulation übernommen.',
			'veh.drone.h3': 'Die Drohne',
			'veh.drone.p': 'Ein Holybro X500 V2 Quadrocopter mit Schwenk-Neige-Kamera, geflogen vom unveränderten PX4-Autopiloten. Das Rendering zeigt die geplante Flugelektronik: einen Orange Pi 5 für die Landesteuerung in einem gedruckten Gehäuse, einen Pixhawk 6C als Flugsteuerung, GPS und die Verkabelung.',
			'veh.drone.alt': 'Rundum-Rendering der Drohne mit ihrer Flugelektronik',
			'veh.massT': 'Masse',
			'veh.massV': '2,07 kg (simuliertes Basismodell)',
			'veh.camT': 'Kamera',
			'veh.camV': '640 × 360, 25 Hz',
			'veh.autoT': 'Autopilot',
			'veh.autoV': 'PX4 1.16',
			'veh.partsT': 'Teile',
			'veh.partsV': 'etwa 1.760 €',
			'veh.drone.link': 'Drohnensimulation',

			'elec.h2': 'Flugelektronik',
			'elec.lead': 'Für die Landesteuerung braucht die Drohne einen Rechner an Bord: einen Orange Pi 5, eine Trägerplatine, ein gedrucktes Gehäuse und ein LoRa-Funkmodul. Die Platine nimmt den 4S-Akku auf, schützt ihn und versorgt Rechner, Kamera und Funkmodul. Gebaut oder geflogen ist davon noch nichts.',
			'elec.drone.t': 'Die ganze Drohne',
			'elec.drone.s': 'Eine Holybro X500 V2 mit dem gedruckten Gehäuse unter dem Rahmen, unterhalb von Pixhawk 6C und GPS.',
			'elec.drone.alt': 'Die X500-Drohne mit dem gedruckten Gehäuse für den Flugrechner',
			'elec.frame.t': 'Unter der Drohne',
			'elec.frame.s': 'Das Gehäuse hängt an den Schienen unter dem Rahmen; Rechner und Platine liegen als ein Stapel darin.',
			'elec.frame.alt': 'Das gedruckte Gehäuse unter dem Rahmen der Drohne',
			'elec.board.t': 'Die Trägerplatine',
			'elec.board.s': 'FE-1 rev B, 100 × 62 mm auf zwei Lagen: Akkuschutz, 5 V für den Rechner, 17 V für die Kamera, das Funkmodul und alle Stecker.',
			'elec.board.alt': 'Rendering der Trägerplatine FE-1',
			'elec.stack.t': 'Explosionsansicht',
			'elec.stack.s': 'Gehäuse, Orange Pi 5, Trägerplatine, Deckel – dazu Schrauben und Abstandsbolzen.',
			'elec.stack.alt': 'Explosionsdarstellung von Gehäuse, Deckel, Orange Pi 5 und Trägerplatine',
			'elec.schematic.t': 'Die Schaltung',
			'elec.schematic.s': 'Strom- und Signalwege in KiCad – dasselbe Projekt, aus dem die Platine entsteht.',
			'elec.schematic.alt': 'Schaltplan der Trägerplatine FE-1',
			'elec.link': 'Flugelektronik auf GitHub',
			'veh.boat.alt1': 'AERODOCK-Boot, Außenansicht (Render)',
			'veh.boat.alt2': 'AERODOCK-Boot mit ausgeblendetem Rumpf: Landebucht, Lift, Akkus und Elektronik',
			'veh.boat.showInside': 'Innenansicht zeigen',
			'veh.boat.showOutside': 'Außenansicht zeigen',
			'veh.boat.h3': 'Das Boot – AERODOCK',
			'veh.boat.p': 'Ein Boot, das eine Drohne trägt. Zwei Klappen fahren auf, und ein Lift hebt die Landeplattform über das Deck.',
			'veh.padT': 'Landeplattform',
			'veh.padV': '60 × 60 cm',
			'veh.driveT': 'Antrieb',
			'veh.driveV': 'zwei Elektromotoren',
			'veh.physT': 'Physik',
			'veh.physV': 'Auftrieb, Strömungswiderstand, Wellen',
			'veh.camsT': 'Kameras',
			'veh.camsV': 'Blick nach vorn und Landebucht',
			'veh.boat.link': 'Bootssimulation',

			'worlds.h2': 'In einer Welt trainiert, in einer anderen getestet',
			'worlds.lead': 'Das gesamte Training fand in MuJoCo statt, einem Physiksimulator mit einfacher Grafik. Der realistische Simulator ist ein Open-Source-Ozeanspiel, das wir erweitert haben. Die Steuerung hat ihn im Training nie gesehen und landet trotzdem darin.',
			'worlds.trainTag': 'Training',
			'worlds.mujoco.p': 'Genaue Physik, schlichte Darstellung. Fünf Küstenarten, zufällige Routen, Wind, Wellen und andere Boote. PX4 läuft im Gleichschritt mit der Physik.',
			'worlds.testTag': 'Nur Test',
			'worlds.real.h3': 'Realistischer Simulator',
			'worlds.real.p': 'Ein realistischer Ozean, im Browser gerendert. Dieselbe Physik, derselbe Autopilot und dieselbe Steuerung laufen lokal – ohne Server. Sie können selbst fliegen und mit einer Taste an die Steuerung übergeben.',
			'worlds.r1b': '1000 Hz',
			'worlds.r1s': 'Physik',
			'worlds.r2b': '250 Hz',
			'worlds.r2s': 'Autopilot-Sensoren und Motoren',
			'worlds.r3b': '25 Hz',
			'worlds.r3s': 'Kamera und Steuerung',

			'play.h2': 'Selbst fliegen',
			'play.lead1': 'Der realistische Simulator läuft in Ihrem Browser. Fliegen Sie die Drohne, drücken Sie',
			'play.lead2': 'und lassen Sie die Steuerung das Boot finden und landen. Nötig sind ein Computer mit Chrome oder Edge, eine leistungsfähige Grafikkarte und etwa 150\u00a0MB Download.',
			'play.check': 'Computer prüfen und spielen',
			'play.watch': 'Video ansehen',
			'play.caption': 'Ein aufgezeichneter Flug im realistischen Simulator: Start, Übergabe, Landung.',
			'play.player.play': 'Abspielen',
			'play.player.pause': 'Pause',
			'play.player.seek': 'Position',
			'play.player.speed': 'Geschwindigkeit',
			'play.player.fullscreen': 'Vollbild',
			'play.player.exitFullscreen': 'Vollbild verlassen',
			'play.player.loading': 'Film wird geladen',
			'play.player.error': 'Der Film konnte nicht geladen werden. Erneut auf Abspielen drücken.',

			'res.h2': 'Ergebnisse',
			'res.lead': 'Jede Version fliegt dieselben 20 Missionen an fünf Küstenarten: Bootsgeschwindigkeiten bis 1,5\u00a0m/s, 4\u00a0m/s Seitenwind, Wellen, eine Suche aus 100\u00a0m Entfernung und andere Boote in der Szene. Eine Landung zählt nur, wenn die Drohne am Ende entwaffnet und stabil auf der Plattform steht.',
			'res.chartAria': 'Benchmark-Ergebnisse: Lehrer 99,2 mit 20 von 20 Landungen; finale Version 79,9 mit 18 von 20; nur Kamera mit Bootserkennung, ohne Funk, 72,8 mit 18 von 20; nur Kamera, einzelnes Netz, 47,5 mit 11 von 20; funkabhängig 44,4 mit 7 von 20.',
			'res.good.h3': 'Was die finale Version gut kann',
			'res.good.p': 'Sie landete 18 von 20: jede Landungs-, Wind- und Suchmission, mit Bootsgeschwindigkeiten bis 1,5\u00a0m/s, 4\u00a0m/s Seitenwind und der Suche aus 100\u00a0m mit anderen Booten in der Szene.',
			'res.fail.h3': 'Wo sie noch scheitert',
			'res.fail.p': 'Zwei Missionen mit Wellen. Die Drohne erreicht die Plattform und schwebt dann knapp darüber, bis ihre Zeit abläuft, weil sie auf eine saubere Messung der Plattform wartet. Bisher ist alles Simulation; einen Flug mit echter Hardware gab es nicht.',
			'res.note': 'Der Lehrer nutzt Simulatorinformationen, die eine echte Drohne nicht hätte. Er erzeugt die Trainingsbeispiele und markiert die Obergrenze; er ist keine einsetzbare Steuerung.',
			'res.noteLink': 'Benchmark-Daten und jeder Flug',

			'story.h2': 'Wie es dazu kam',
			'story.s1t': 'Die Welt bauen',
			'story.s1p': 'Drohne und Boot aus CAD, Wasser- und Windphysik und der echte PX4-Autopilot im Regelkreis.',
			'story.s2t': 'Ein Netz fliegen lassen',
			'story.s2p': 'Ein Netz, das die Befehle des Lehrers nachahmen sollte, scheiterte in allen 12 Testflügen. Jeder kleine Fehler veränderte, was es als Nächstes sah.',
			'story.s3t': 'Netze schätzen, Code fliegt',
			'story.s3p': 'Ab hier schätzen die Netze nur noch, wo Boot und Plattform sind; den Flug übernimmt der Steuerungscode. Die erste Version stützte sich auf den Bootsfunk: 7 von 20 Landungen, und keine der sechs Missionen ohne Funk gelang.',
			'story.s4t': 'Position aus der Kamera',
			'story.s4p': 'Die Position allein aus der Kamera schätzen: 11 von 20 Landungen, aber nur die Hälfte der Suchmissionen gelang.',
			'story.s5t': 'Eine Bootserkennung ergänzen',
			'story.s5p': 'Ein kleines Netz, das jedes Boot markiert und das Ziel auswählt, ergänzt ohne das Hauptnetz neu zu trainieren. 18 von 20, nur mit Kamera.',
			'story.s6t': 'Eine finale Version',
			'story.s6p': 'Die Drohne fliegt bei verfügbarem Bootsfunk zuerst Richtung Funkposition und lässt die Kamera das Ziel bestätigen und landen. Wieder 18 von 20, und derselbe Build fliegt im realistischen Simulator.',

			'end.h2': 'Einblick',
			'end.repo.t': 'Repository',
			'end.repo.s': 'Code, Modelle und Datenstruktur',
			'end.train.t': 'Training und Architektur',
			'end.train.s': 'Netz, Lehrer und Regler im Detail',
			'end.sim.t': 'Realistischer Simulator',
			'end.sim.s': 'Lokal starten und fliegen',
			'end.bench.t': 'Benchmark',
			'end.bench.s': '20 Missionen, fünf Versionen, alle Belege',

			'footer.tag': 'AERODOCK – kamerabasierte Drohnenlandung',

			'chart.landed': 'gelandet',
			'chart.badge': 'aktuell',
			'chart.teacher.name': 'Lehrer (Trainingsreferenz)',
			'chart.teacher.note': 'kennt die exakten Simulatorwerte',
			'chart.teacher.value': '99,2',
			'chart.current.name': 'Finale Version',
			'chart.current.note': 'zwei Netze, optionaler Bootsfunk',
			'chart.current.value': '79,9',
			'chart.nov.name': 'Nur Kamera',
			'chart.nov.note': 'mit Bootserkennung, ohne Funk',
			'chart.nov.value': '72,8',
			'chart.r15.name': 'Nur Kamera',
			'chart.r15.note': 'einzelnes Netz',
			'chart.r15.value': '47,5',
			'chart.radio.name': 'Funkabhängig',
			'chart.radio.note': 'landete nur mit Bootsfunk',
			'chart.radio.value': '44,4',

			'stage.sense.kicker': 'Eingänge',
			'stage.sense.title': 'Kamera und Drohnensensoren',
			'stage.sense.text': 'Alles, was die Steuerung weiß, kommt von der Drohne selbst: eine Kamera auf einem Schwenk-Neige-Gimbal und die eigene Schätzung des Autopiloten, wo die Drohne ist und wie sie sich bewegt.',
			'stage.sense.f1k': 'Bild',
			'stage.sense.f1v': '640 × 360 in Farbe, 25 Bilder pro Sekunde',
			'stage.sense.f2k': 'Eigener Zustand',
			'stage.sense.f2v': 'Position, Geschwindigkeit, Lage, Kamerawinkel',
			'stage.sense.f3k': 'Funk',
			'stage.sense.f3v': 'optional – die Bootsposition hilft beim Finden',
			'stage.see.title': 'Sehen – zwei Netze finden Boot und Plattform',
			'stage.see.text': 'Beide nutzen dieselbe Bildverarbeitung. Die Bootserkennung markiert jedes Boot im Bild und wählt das Ziel aus. Das Hauptnetz prüft, ob die Plattform im Blick ist, hält die Kamera auf ihr und schätzt ihre relative Position sowie die Decksbewegung mithilfe eines Kurzzeitgedächtnisses über frühere Bilder.',
			'stage.see.f1k': 'Bootserkennung',
			'stage.see.f1v': 'ca. 45.000 Parameter – findet alle Boote im Bild und wählt das Ziel',
			'stage.see.f2k': 'Hauptnetz',
			'stage.see.f2v': 'ca. 1,55 Mio. Parameter – verfolgt Sichtbarkeit, Position und Bewegung der Plattform über die letzten Bilder',
			'stage.see.f3k': 'Keines fliegt',
			'stage.see.f3v': 'sie melden nur, was sie sehen; der Steuerungscode fliegt die Drohne',
			'stage.see.frameAlt': 'Kamerabild aus der Simulation: das Boot in Fahrt, auf dem Deck die Landeplattform.',
			'stage.see.boxBoat': 'Boot',
			'stage.see.boxTarget': 'Ziel',
			'stage.see.search': 'Bootserkennung',
			'stage.see.main': 'Hauptnetz',
			'stage.see.params': 'Parameter',
			'stage.see.output': 'Ausgang',
			'stage.see.memory': 'Gedächtnis',
			'stage.see.searchCopy': 'Markiert jedes Boot im Bild und wählt das Ziel aus.',
			'stage.see.mainCopy': 'Sagt, ob die Plattform im Blick ist und wo sie liegt, damit die Kamera auf ihr bleibt. Schätzt ihre Position relativ zur Drohne und die Bewegung des Decks – mit einem kurzen Gedächtnis früherer Bilder.',
			'stage.see.searchOut1': 'jedes Boot',
			'stage.see.searchOut2': 'Ziel',
			'stage.see.mainOut1': 'Plattform im Blick',
			'stage.see.mainOut2': 'Position',
			'stage.see.mainOut3': 'Decksbewegung',
			'stage.see.mainOut4': 'GRU früherer Bilder',
			'stage.measure.kicker': 'Geometrie',
			'stage.measure.title': 'Messen – Geometrie verortet die Plattform',
			'stage.measure.text': 'Nahe am Boot wird die bekannte Markierung auf der Landeplattform mit der kalibrierten Kamera im Bild eingepasst. Das ergibt die Position der Plattform in Metern – eine Messung, keine Schätzung. Die Verfolgung über die Zeit ergibt die Bewegung des Decks.',
			'stage.measure.f1k': 'Eingang',
			'stage.measure.f1v': 'Plattformmarkierungen und Kamerakalibrierung',
			'stage.measure.f2k': 'Ausgang',
			'stage.measure.f2v': 'Position, Ausrichtung und Decksbewegung der Plattform',
			'stage.measure.f3k': 'Regel',
			'stage.measure.f3v': 'die Schätzung des Netzes allein reicht nicht für den Sinkflug',
			'stage.decide.kicker': 'Regelung',
			'stage.decide.title': 'Entscheiden – ein expliziter Landeregler',
			'stage.decide.text': 'Ein Regler macht aus den Schätzungen einen Flug: suchen, annähern, Deck angleichen, sinken, aufsetzen. Er begrenzt jeden Befehl und bricht ab, wenn die Messung verloren geht.',
			'stage.decide.f1k': 'Ausgang',
			'stage.decide.f1v': 'drei Geschwindigkeiten, Drehrate, Kameraschwenk und -neigung',
			'stage.decide.f2k': 'Rate',
			'stage.decide.f2v': '25 Befehle pro Sekunde',
			'stage.decide.f3k': 'Sicherheit',
			'stage.decide.f3v': 'begrenzte Manöver, Sinkflug nur bei gemessener Plattform, automatisches Durchstarten',
			'stage.fly.kicker': 'Autopilot',
			'stage.fly.title': 'Fliegen – PX4 macht aus Befehlen Schub',
			'stage.fly.text': 'Der Open-Source-Autopilot PX4 – dieselbe Software, die echte Drohnen fliegt – stabilisiert das Fluggerät und treibt die vier Motoren an. Die Steuerung sagt ihm nur, wohin es fliegen soll.',
			'stage.fly.f1k': 'Autopilot',
			'stage.fly.f1v': 'PX4 1.16, unverändert',
			'stage.fly.f2k': 'Regelkreis',
			'stage.fly.f2v': 'Sensoren und Motoren mit 250 Hz',
			'stage.fly.f3k': 'Befehle',
			'stage.fly.f3v': 'Geschwindigkeits-Sollwerte über die externe Steuerungsschnittstelle von PX4',

			'pc.checking': 'Ihr Computer wird geprüft…',
			'pc.good': 'Ihr Computer scheint bereit.',
			'pc.note': 'Der erste Start kompiliert die Grafik und kann ein bis zwei Minuten dauern.',
			'pc.slow': 'Hier läuft es wahrscheinlich langsam.',
			'pc.no': 'Der Simulator kann hier nicht laufen.',
			'pc.start': 'Simulator starten',
			'pc.watch': 'Video ansehen',
			'pc.playAnyway': 'Trotzdem spielen',
			'pc.fail': 'Die Prüfung ist fehlgeschlagen: ',
			'pc.phone': 'Smartphones und Tablets können ihn noch nicht ausführen. Öffnen Sie diese Seite an einem Computer.',
			'pc.noWebgpu': 'Dieser Browser hat kein WebGPU. Verwenden Sie ein aktuelles Chrome oder Edge.',
			'pc.noAdapter': 'WebGPU ist ausgeschaltet oder der Grafiktreiber ist blockiert.',
			'pc.fallback': 'Der Browser zeichnet ohne Grafikkarte (Software-Rendering).',
			'pc.gpuSlow': '{gpu} ist zu langsam für Echtzeit-3D (etwa {n} GFLOP/s im Kurztest).',
			'pc.gpuOk': 'WebGPU auf {gpu}, etwa {n} GFLOP/s.',
			'pc.memLow': '{n} GB Arbeitsspeicher; nötig sind 8 GB oder mehr.',
			'pc.memOk8': '8 GB oder mehr Arbeitsspeicher.',
			'pc.memOkN': '{n} GB Arbeitsspeicher.',
			'pc.saveData': 'Datensparmodus ist an; der Simulator lädt etwa 150 MB herunter.',
			'pc.gpuFallback': 'Grafikkarte',
		},

	};

	const listeners = new Set();
	let current = 'en';
	let explicitChoice = false;

	const requested = new URLSearchParams( location.search ).get( 'lang' );
	let stored = null;
	try { stored = localStorage.getItem( KEY ); } catch ( error ) {}

	// A language from ?lang= or from an earlier visit wins. Otherwise the page opens
	// in German for visitors from Austria, Germany and Switzerland, and in English
	// everywhere else. The browser's own language and clock give the immediate guess,
	// so the page paints in a likely language; the country lookup below settles it.
	if ( requested && LANGS[ requested ] ) { current = requested; explicitChoice = true; }
	else if ( stored && LANGS[ stored ] ) { current = stored; explicitChoice = true; }
	else if ( germanLocale() ) current = 'de';

	const DACH = new Set( [ 'AT', 'DE', 'CH' ] );

	if ( ! explicitChoice ) {

		// Cloudflare Pages answers /cdn-cgi/trace with the visitor's country from the
		// connection, not from the browser settings. Any other host (a local server)
		// answers 404 and the guess above stands.
		const controller = new AbortController();
		const timer = setTimeout( () => controller.abort(), 2000 );
		fetch( '/cdn-cgi/trace', { cache: 'no-store', signal: controller.signal } )
			.then( ( response ) => response.ok ? response.text() : '' )
			.then( ( text ) => {

				const country = /^loc=([A-Z]{2})$/m.exec( text )?.[ 1 ];
				if ( country && DACH.has( country ) && ! explicitChoice ) switchLanguage( 'de' );

			} )
			.catch( () => {} )
			.finally( () => clearTimeout( timer ) );

	}

	const dict = () => LANGS[ current ] || LANGS.en;

	// German browser language (with or without a region) or a clock set in a
	// German-speaking country.
	function germanLocale() {

		const tags = Array.isArray( navigator.languages ) && navigator.languages.length ? navigator.languages : [ navigator.language || '' ];
		if ( tags.some( ( tag ) => /^de([-_](AT|DE|CH))?$/i.test( tag ) ) ) return true;
		const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
		return zone === 'Europe/Vienna' || zone === 'Europe/Berlin' || zone === 'Europe/Zurich';

	}

	function t( key ) {

		const value = dict()[ key ];
		if ( typeof value === 'string' ) return value;
		const fallback = LANGS.en[ key ];
		return typeof fallback === 'string' ? fallback : key;

	}

	function tf( key, vars ) {

		return t( key ).replace( /\{(\w+)\}/g, ( match, name ) => name in vars ? String( vars[ name ] ) : match );

	}

	function apply() {

		document.documentElement.lang = current;
		document.querySelectorAll( '[data-i18n]' ).forEach( ( el ) => { el.textContent = t( el.dataset.i18n ); } );
		document.querySelectorAll( '[data-i18n-attr]' ).forEach( ( el ) => {

			for ( const pair of el.dataset.i18nAttr.split( ';' ) ) {

				const [ attr, key ] = pair.split( ':' ).map( ( part ) => part.trim() );
				if ( attr && key ) el.setAttribute( attr, t( key ) );

			}

		} );
		document.querySelectorAll( '[data-set-lang]' ).forEach( ( button ) => button.setAttribute( 'aria-pressed', String( button.dataset.setLang === current ) ) );
		listeners.forEach( ( fn ) => fn( current ) );

	}

	function switchLanguage( next ) {

		if ( ! LANGS[ next ] || next === current ) return;
		current = next;
		apply();

	}

	// A click is a decision: it is remembered even when it keeps the current
	// language, so the guessed or looked-up country never overrules it later.
	function setLang( next ) {

		if ( ! LANGS[ next ] ) return;
		explicitChoice = true;
		try { localStorage.setItem( KEY, next ); } catch ( error ) {}
		switchLanguage( next );

	}

	document.querySelectorAll( '[data-set-lang]' ).forEach( ( button ) => button.addEventListener( 'click', () => setLang( button.dataset.setLang ) ) );

	window.AERODOCK_I18N = { t, tf, setLang, onChange: ( fn ) => listeners.add( fn ), get lang() { return current; } };
	apply();

} )();
