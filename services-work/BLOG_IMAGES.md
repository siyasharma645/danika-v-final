# Blog images

Each article with an assigned image has a topic-matched photo; no photo is shared between articles. Where no suitable photo exists yet, the card shows a plain branded tile instead of an unrelated picture.

Danika project photos (`project1`-`project4`, `waterHeater`, `drain`, `waterLines`) are real Danika work. All others are labelled on the card **Illustrative image · not a Danika project**.

## Image specification
- Every blog card image box is **3:2**; target file size **1200 × 800 px, WebP** (about 40-80 KB).
- Self-hosted images are built by `npm run images:blog` (`scripts/optimize-blog-images.mjs`): crop around a focal point, never stretch, never upscale. Output goes to `public/images/blog/`.
- To add a photo for a missing article: save it in `public/images/`, add it to `SOURCES` in the script (with a focal point) and to `src/data/blog-images.ts` (alt text describing what the picture shows), run the script, then set `image` on the post in `blog-posts.ts`. Use a source at least 1200 px wide.
- `plumberUnderSink` is only 736 px wide, so it is exported at its native 736 × 491 and is the one softer image. Replace it with a 1200 px-wide original when you can.
- The seven Danika project photos load from danikaplumbing.com; they are cropped to 3:2 by the card and served as WebP/AVIF by Next.js. Run `npm run images:fetch` if you want them self-hosted (then add them to `SOURCES`).

## Assigned (24)

| Article | Image key |
|---|---|
| Why Is My Shower Draining Slowly When Nothing Seems Clogged? | `cameraInspection` |
| How Often Should You Flush a Water Heater? | `waterHeaterTech` |
| Toilet Keeps Running After You Flush in Silver Lake: Causes, Fixes and When to Call | `toiletRepair` |
| What Mill Creek Homeowners Should Know About a Dishwasher Backing Up Into the Sink | `pipeRepair` |
| Where Is the Main Water Shut-Off Valve in an Everett Home? | `project3` |
| Why Is My Faucet Dripping? What That Sound Means in an Everett Home | `faucetRepair` |
| How Often Should Silver Firs Homes Clean Their Drains? | `drainCableCleaning` |
| Is Water Leaking Behind a Wall in Your Mill Creek Home? | `wallMoistureDetection` |
| Water Heater Repair Cost: The Mill Creek Version | `waterHeaterTechnician` |
| Is Water in Your Crawl Space Normal in Everett? | `project1` |
| Why Is My Water Heater Not Heating in Silver Lake, Everett? | `project2` |
| Why Does My Toilet Keep Clogging? An Everett Plumber’s Guide | `drain` |
| Water Heater Leaking: the Harbour Pointe and Old Town Mukilteo Version | `project4` |
| Garbage Disposal Not Working in Pinehurst-Beverly Park? | `underSinkRepair` |
| Repair or Replace a Water Heater: the Cascade View Version | `waterHeater` |
| Sewer Smell in House: Common Causes and Quick Solutions | `plumberUnderSink` |
| Guide to Repiping a House in Everett (And When You Actually Need It) | `pexPipeConnection` |
| Hydro Jetting or Snaking: What a Silver Firs Drain Needs | `drainJetting` |
| Washing Machine Drain Overflow in Ash Way, Lynnwood: Causes, Fixes and When to Call | `laundryDrainOverflow` |
| What to Do If Your Main Water Line is Leaking in Everett (Step-by-Step) | `crawlspacePipeLeak` |
| Will Frozen Pipes Thaw on Their Own, or Should You Step In? | `frozenPipeRepair` |
| What Lowell Homeowners Should Know About a Sump Pump That Keeps Running | `sumpPumpBasin` |
| Drain Cleaning Cost: The Silver Lake, Everett Version | `floorDrain` |
| Water Heater Making Noise: The Martha Lake Version | `waterHeaterMaintenance` |

## Missing images (21)

Add the photo to `src/data/images.json` (or `public/images/`), then set `image` on the post in `src/data/blog-posts.ts` and delete its `imageNeeded` line.

| Article | Image needed |
|---|---|
| Is Brown Water From Your Everett Taps Safe to Use — and How Long Until It Clears? | Brown or rust-coloured water running from a tap into a clear glass or white sink. |
| Rotten Egg Hot Water in Seattle Hill: Causes and Fixes | A water heater anode rod being inspected or replaced, or a hot-water tap with a glass of discoloured water. |
| How Can You Tell If You Have a Gas Leak in Your Everett Home? | A residential gas line, gas meter or gas shut-off valve (a gas appliance connection). The previous electrical-panel photo was unrelated. |
| What Casino Road Homeowners Should Know About Banging Pipes | Exposed water pipes in a basement or crawl space with loose straps or hangers, or a water hammer arrestor. |
| Toilet Leaking at the Base in Meadowdale: Causes, Fixes and When to Call | A toilet base with water or a wax-ring seal at the floor, or a toilet being reset. |
| Whole-House Water Pressure Suddenly Low in Mukilteo: Causes, Fixes and When to Call | A pressure gauge or pressure-reducing valve at the main water line. |
| Why Is My Toilet Gurgling in Everett? Causes and Fixes | A toilet bowl with a plumber checking the drain or vent (a roof vent stack also works). |
| How Long Does a Sump Pump Last in Marysville, WA? | A sump pump removed from its pit or being replaced (a distinct replacement/installation image). |
| How to Unclog a Toilet Without a Plunger: 6 Ways Using Common Household Items | A toilet bowl with a clog being cleared (closet auger or household-item method). |
| The 3 Plumbing Systems In Every Everett Home (And Why The Wet Side Of Snohomish County Beats Them Up) | A diagram or photo showing the supply, drain-waste-vent and fixture systems of a home. |
| Signs of an Underground Water Leak in Silver Firs, Snohomish | A wet patch or sinkhole in a lawn or driveway above a buried water line, or a water meter with a leak indicator. |
| Why Does a Tankless Water Heater Go Cold in Meadowdale? | A wall-mounted tankless water heater. |
| Reasons for Low Water Pressure in the Kitchen Sink (And How to Fix It) | A kitchen faucet aerator being removed or cleaned (distinct from the dripping-faucet photo). |
| Ways to Keep Water in a Bathtub with a DIY Drain Stopper | A bathtub drain with a missing stopper, or a stopper in place. |
| Draining a Plumbing System: The Mill Creek Version | A main shut-off valve with a hose-bib drain, or insulated pipes ready for winter. |
| How to Design a French Drain System That Actually Works in Everett | A French drain trench with perforated pipe and gravel. |
| Gas vs Electric Water Heaters: The Casino Road Version | A gas water heater and an electric water heater side by side, or a gas water heater with its flue. |
| Can You Use Drain Cleaner in a Toilet? The Martha Lake Answer | A clogged toilet bowl, with a drain-cleaner bottle shown as a caution (no visible brand). |
| What Temperature Should Your Mukilteo Tankless Water Heater Be Set To? | A tankless water heater temperature controller or display (distinct from the other tankless photo). |
| Why Is Your Water Bill Suddenly High in Mill Creek? | A residential water meter, ideally showing the leak indicator. |
| Seattle Plumbing Code 2025: What Changed and What It Means for Everett Homeowners | A plumbing inspection, or a code-compliant pipe installation being reviewed. |

## Additional service photography

Eleven new Danika-branded service images are stored in `public/images/additional/`. They cover drain cleaning, crawl-space pipe inspection, PEX-to-copper connections, wall moisture detection, active pipe-leak repair, water-heater service and maintenance, and electrical-panel testing. The matching service detail pages use the best-fit images in their existing hero image slot and supporting photo section. Four images are also assigned to closely related blog articles using the existing 3:2 card crop behavior; the remaining photos are not forced into unrelated article slots.

## Additional generated blog images — November 30, 2026

The following newly supplied illustrations are stored as optimized local WebP files in `public/images/blog/` and mapped only to closely related blog cards:

| Asset | Article | Match rationale |
|---|---|---|
| `frozen-pipe-frost.webp` | Will Frozen Pipes Thaw on Their Own, or Should You Step In? | Frost is visible on the exposed copper pipe. |
| `shower-drain-standing-water.webp` | Why Is My Shower Draining Slowly When Nothing Seems Clogged? | Standing water is pooled around a tiled shower drain. |
| `water-heater-flushing-hose.webp` | How Often Should You Flush a Water Heater? | A drain hose is connected to the tank for flushing/draining. |
| `sump-pump-discharge.webp` | What Lowell Homeowners Should Know About a Sump Pump That Keeps Running | The sump pump is visibly operating and discharging water. |
| `toilet-tank-flush-mechanism.webp` | Toilet Keeps Running After You Flush in Silver Lake: Causes, Fixes and When to Call | The tank's flush/fill components are visible. |
| `dishwasher-sink-backup.webp` | What Mill Creek Homeowners Should Know About a Dishwasher Backing Up Into the Sink | Cloudy standing water and debris are visible in the kitchen sink. |
| `brown-tap-water.webp` | Is Brown Water From Your Everett Taps Safe to Use — and How Long Until It Clears? | Brown water is flowing from the faucet into the sink. |
| `laundry-drain-overflow-new.webp` | Washing Machine Drain Overflow in Ash Way, Lynnwood: Causes, Fixes and When to Call | Water is overflowing beside a washing machine. |
| `faucet-dripping.webp` | Why Is My Faucet Dripping? What That Sound Means in an Everett Home | A droplet is visibly forming below the faucet. |
| `sump-pump-basin-new.webp` | How Long Does a Sump Pump Last in Marysville, WA? | A sump pump is shown installed in a residential pit. |
| `floor-drain-buildup.webp` | Drain Cleaning Cost: The Silver Lake, Everett Version | A floor drain with visible buildup is shown. |
| `sink-drain-cleaning-cable.webp` | How Often Should Silver Firs Homes Clean Their Drains? | A drain-cleaning cable is inserted into a kitchen sink drain. |
| `water-heater-tank.webp` | Water Heater Making Noise: The Martha Lake Version | A residential tank water heater is shown in its utility space. |

`water-heater-room-glass-unused.webp` was retained in the local asset folder but not assigned: it shows a water heater without a clearly matching leak, anode-rod, gas/electric comparison, or other article-specific condition. No other uploaded image was assigned to an unrelated article. The 14 supplied images were converted to 1600 × 1067 WebP derivatives for the existing 3:2 card crop.

The existing application does not provide dedicated blog article routes. Blog cards continue to link to their existing related service pages; no article routes or navigation behavior were added or changed.

## Additional generated images — November 30, 2026

The following newly supplied photos are self-hosted WebP assets in `public/images/blog/`, exported at 1600 × 1067 (3:2) to fit the existing blog-card frame. Alt text describes the visible subject.

| Asset | Assigned article | Placement |
|---|---|---|
| `water-heater-leak-floor.webp` | Water Heater Leaking: the Harbour Pointe and Old Town Mukilteo Version | Blog card |
| `wall-water-damage.webp` | Is Water Leaking Behind a Wall in Your Mill Creek Home? | Blog card |
| `faucet-dripping-closeup.webp` | Why Is My Faucet Dripping? What That Sound Means in an Everett Home | Blog card |
| `water-heater-utility-closet.webp` | Why Is My Water Heater Not Heating in Silver Lake, Everett? | Blog card |
| `under-sink-trap-repair.webp` | Sewer Smell in House: Common Causes and Quick Solutions | Blog card |
| `crawlspace-standing-water.webp` | Is Water in Your Crawl Space Normal in Everett? | Blog card |
| `toilet-base-leak.webp` | Toilet Leaking at the Base in Meadowdale: Causes, Fixes and When to Call | Blog card |
| `residential-plumbing-pipe-network.webp` | The 3 Plumbing Systems In Every Everett Home (And Why The Wet Side Of Snohomish County Beats Them Up) | Blog card |
| `outdoor-gas-meter-piping.webp` | How Can You Tell If You Have a Gas Leak in Your Everett Home? | Blog card |
| `garbage-disposal-under-sink.webp` | Garbage Disposal Not Working in Pinehurst-Beverly Park? | Blog card |

Retained locally but deliberately left unassigned because no current article is a sufficiently close match: `water-heater-pipework-unassigned.webp` (general water-heater pipework), `toilet-bowl-water-unassigned.webp` (clean toilet bowl without a visible condition), and `water-heater-utility-room-unassigned.webp` (general water-heater room). These files are not referenced by blog cards.

The project has no dedicated individual blog article routes; its blog cards link to related service pages. Therefore the new assets are integrated into the existing card image slots only. No article routes or page layouts were created.
