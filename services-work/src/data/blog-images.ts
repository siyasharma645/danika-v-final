import type { BlogImage } from './blog-posts';

/**
 * Blog card images: every card box is 3:2 and every image is cropped to 3:2 (never stretched) with object-cover.
 * - Self-hosted images were produced by `npm run images:blog` (3:2, WebP, 1200x800 at most, never upscaled), so
 *   `width`/`height` are their real pixel size.
 * - Danika project photos still load from danikaplumbing.com (see images.json); next/image serves them as WebP/AVIF and the
 *   box crops them to 3:2 around `position`.
 * `alt` describes what the picture actually shows, not the article it sits on.
 */
export type BlogImageSpec = { src?: string; width?: number; height?: number; position: string; alt: string; illustrative: boolean };

const local = (key: string, width: number, height: number, alt: string, position = '50% 50%'): BlogImageSpec =>
  ({ src: `/images/blog/${key}.webp`, width, height, position, alt: `Illustrative image: ${alt}`, illustrative: true });
export const blogImageSpecs: Partial<Record<BlogImage, BlogImageSpec>> = {
  drainCableCleaning: local('sink-drain-cleaning-cable', 1600, 1067, 'a flexible drain-cleaning cable inserted into a kitchen sink drain'),
  wallMoistureDetection: local('wallMoistureDetection', 1200, 800, 'a Danika plumber checking a wall for moisture with a digital meter'),
  waterHeaterMaintenance: local('water-heater-tank', 1600, 1067, 'a residential tank water heater and its connected plumbing in a utility room'),
  pexPipeConnection: local('pexPipeConnection', 1200, 800, 'a Danika plumber making a PEX-to-copper pipe connection'),
  drainCleaningTechnician: local('drain-cleaning-technician', 1200, 800, 'a Danika plumber using a powered drain-cleaning machine beneath a kitchen sink'),
  waterHeaterTechnician: local('water-heater-technician', 1200, 800, 'a Danika plumber inspecting a residential tank water heater'),
  leakDetectionTechnician: local('leak-detection-moisture-meter', 1200, 800, 'a Danika plumber checking a wall for hidden moisture with a digital moisture meter'),
  underSinkPipeRepair: local('under-sink-pipe-repair', 1200, 800, 'a Danika plumber connecting PEX water lines beneath a kitchen sink'),
  evChargerTechnician: local('ev-charger-installation', 1200, 800, 'a Danika electrician installing a home electric vehicle charging unit in a garage'),
  electricalPanelInspection: local('electrical-panel-inspection', 1200, 800, 'a Danika electrician inspecting a residential electrical breaker panel'),
  electricalOutletTestingNew: local('electrical-outlet-testing-new', 1200, 800, 'a Danika electrician testing a residential wall outlet with a digital multimeter'),
  electricalPanelService: local('electrical-panel-service', 1200, 800, 'a Danika electrician servicing a residential breaker panel'),
  drainCleaningHose: local('drain-cleaning-hose', 1200, 800, 'a kitchen sink drain being cleared with a flexible drain-cleaning hose'),
  sumpPumpBasin: local('sump-pump-discharge', 1600, 1067, 'a sump pump actively discharging water from a basement sump basin'),
  floorDrain: local('floor-drain-buildup', 1600, 1067, 'a residential floor drain with standing water and visible buildup'),
  frozenPipeRepair: local('frozen-pipe-frost', 1600, 1067, 'a frost-covered copper water pipe in an insulated residential crawl space'),
  crawlspaceFlooding: local('crawlspace-flooding', 1600, 845, 'standing water in a residential crawl space'),
  waterHeaterConnection: local('water-heater-connection', 1600, 830, 'moisture around a water heater pipe connection'),
  faucetDrip: local('faucet-dripping', 1600, 1067, 'a single water droplet falling from a stainless-steel kitchen faucet'),
  waterHeaterFlushing: local('water-heater-flushing-hose', 1600, 1067, 'a tank water heater being drained through a connected hose during maintenance'),
  cloggedSinkDrain: local('dishwasher-sink-backup', 1600, 1067, 'standing cloudy water and food debris collected in a stainless-steel kitchen sink'),
  mainWaterValveMeter: local('main-water-valve-meter', 1600, 830, 'a residential main water valve and meter'),
  crawlspacePipeLeak: local('crawlspace-pipe-leak', 1600, 830, 'a leaking pipe in a residential crawl space'),
  laundryDrainOverflow: local('laundry-drain-overflow-new', 1600, 1067, 'water overflowing from a standpipe beside a residential washing machine'),
  cameraInspection: local('cameraInspection', 1200, 800, 'a plumber inspecting a bathtub drain with a handheld camera monitor'),
  drainJetting: local('drainJetting', 1200, 800, 'a plumber feeding a jetting hose into a basement floor drain, with a hose reel behind him'),
  drainSnake: local('drainSnake', 1200, 800, 'a plumber running a drain-machine cable into the pipe under a bathroom sink'),
  faucetRepair: local('faucetRepair', 1200, 800, 'a plumber kneeling at an open kitchen sink cabinet repairing the water connections, tools laid out on a towel'),
  pipeRepair: local('pipeRepair', 1200, 800, 'a plumber tightening the P-trap under a sink with a screwdriver'),
  toiletRepair: local('toilet-tank-flush-mechanism', 1600, 1067, 'the flush valve and fill mechanism inside a residential toilet tank'),
  underSinkRepair: local('underSinkRepair', 1200, 800, 'a plumber working on the drain pipes and garbage disposal under a kitchen sink'),
  waterHeaterTech: local('waterHeaterTech', 1200, 800, 'a plumber in a headlamp crouching beside a tank water heater and working at its drain valve'),
  // Portrait source, only 736px wide: exported at its native 736x491, not upscaled.
  plumberUnderSink: local('plumberUnderSink', 736, 491, 'a plumber crouched beside a wall-hung bathroom sink repairing the drain trap, with a toolbox open on the floor'),
  showerDrainStandingWater: local('shower-drain-standing-water', 1600, 1067, 'standing water pooled around a tiled shower floor drain'),
  dishwasherSinkBackup: local('dishwasher-sink-backup', 1600, 1067, 'cloudy water and food debris standing in a stainless-steel kitchen sink'),
  brownTapWater: local('brown-tap-water', 1600, 1067, 'brown discoloured water running from a kitchen faucet into a white sink'),
  sumpPumpLifespan: local('sump-pump-basin-new', 1600, 1067, 'a sump pump sitting in a residential basement sump pit'),
  waterHeaterLeakFloor: local('water-heater-leak-floor', 1600, 1067, 'a residential tank water heater with connected copper piping and water pooled on the utility-room floor'),
  wallWaterDamage: local('wall-water-damage', 1600, 1067, 'a pale interior wall showing a damp, bubbled patch and water staining above the baseboard'),
  faucetDrippingCloseup: local('faucet-dripping-closeup', 1600, 1067, 'a thin stream of water dripping from a bathroom faucet into a sink'),
  waterHeaterUtilityCloset: local('water-heater-utility-closet', 1600, 1067, 'a residential tank water heater installed in a small utility closet'),
  underSinkTrapRepair: local('under-sink-trap-repair', 1600, 1067, 'a plumber wearing blue gloves using pliers to loosen a white sink P-trap connection'),
  crawlspaceStandingWater: local('crawlspace-standing-water', 1600, 1067, 'standing water across the dirt floor of a low residential crawl space'),
  toiletBaseLeak: local('toilet-base-leak', 1600, 1067, 'water spread across tiled flooring around the base of a white toilet'),
  residentialPipeNetwork: local('residential-plumbing-pipe-network', 1600, 1067, 'an organized network of copper, steel and plastic plumbing pipes mounted along a utility-room wall'),
  outdoorGasMeter: local('outdoor-gas-meter-piping', 1600, 1067, 'an outdoor residential gas meter connected to dark metal gas piping beside a house'),
  garbageDisposalUnderSink: local('garbage-disposal-under-sink', 1600, 1067, 'a stainless-steel garbage disposal and white drain plumbing beneath a kitchen sink'),
  // Real Danika photos (remote): position is the crop anchor inside the 3:2 box. Alt text is in images.json.
  project1: { position: '50% 50%', alt: '', illustrative: false },
  project2: { position: '50% 50%', alt: '', illustrative: false },
  project3: { position: '50% 50%', alt: '', illustrative: false },
  project4: { position: '50% 50%', alt: '', illustrative: false },
  waterHeater: { position: '50% 50%', alt: '', illustrative: false },
  drain: { position: '50% 50%', alt: '', illustrative: false },
  waterLines: { position: '50% 50%', alt: '', illustrative: false },
};
