/* Auto-generated lightweight data chunk. */
(function () {
  const root = typeof window !== 'undefined' ? window : globalThis;
  root.WikiData = root.WikiData || {};
  Object.assign(root.WikiData, {
  "fieldGuides": {
    "updates": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld on PC · Selected Steam builds through December 17, 2026",
      "heading": "Does the fix apply to my copy?",
      "steps": [
        [
          "Find the announcement",
          "Ludeon’s October 12, 2026 post invited players to try 1.7 on the unstable Steam branch. Its December 3 post announced the release. Following the October beta instructions is unnecessary just to play 1.7."
        ],
        [
          "Check the last four digits",
          "Suppose you find advice about a stuck Alt key while looking for help with a blank texture. The community archive puts the attempted Alt fix under 1.7.5036 on the unstable branch. The 1.7.5041 entry lists a separate attempt to fix invisible textures on some hardware and records a Steam stable release."
        ],
        [
          "Read the qualification",
          "The December 17 entry for 1.7.5041 also reports fixes for Windows Remote Desktop. The texture change is more tentative. If you still see the problem on that build, record your hardware, the exact scene and which textures disappear."
        ],
        [
          "Decide what to test",
          "If you’re comparing a modded colony with a fresh game, record the mod list as well as the build. Keep your original save intact. A difference between the two games gives you something to investigate, but it won’t identify a particular mod."
        ]
      ],
      "groups": [
        [
          "Choose the next check",
          [
            [
              "updates",
              "patch-notes",
              "Compare Ludeon’s engine and save notes with older bridge changes. Try the loading-time calculation on your own machine."
            ],
            [
              "updates",
              "mod-compatibility",
              "Follow a yellow version warning or a launch failure through a separate test of your mod list."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/",
          "label": "Ludeon · December release and version warnings"
        },
        {
          "url": "https://ludeon.com/blog/2026/10/announcing-the-waylith-engine-and-update-1-7/",
          "label": "Ludeon · October beta announcement"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Version_history",
          "label": "Community archive · PC build dates"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Version/1.7.5036",
          "label": "Archived notes · 1.7.5036 unstable"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Version/1.7.5041",
          "label": "Archived notes · 1.7.5041 stable"
        }
      ]
    },
    "power": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Base game power grid",
      "heading": "Which generator could you lose?",
      "steps": [
        [
          "Draw the circuit",
          "Suppose one grid has a 3,600 W geothermal generator and two fueled chemfuel generators at 1,000 W each. Set batteries aside for this comparison. The hospital and freezer together need 1,700 W. The workshop needs another 2,500 W at full load."
        ],
        [
          "Try two failures",
          "Your generators supply 5,600 W against 4,200 W of demand. Lose one chemfuel unit and you still have 400 W to spare. Lose the geothermal supply instead and you’re short by 2,200 W. That’s the outage I’d plan around."
        ],
        [
          "Give the workshop a switch",
          "Run the workshop through a single power switch with no other connection back to the generators. Cutting that branch leaves 1,700 W of demand on 2,000 W of supply. Keep the switch accessible because a colonist has to reach it to turn it off."
        ],
        [
          "Check the fuel run",
          "Both backups running for two full days consume 18 chemfuel between them. Each burns 4.5 per day even when you’re using less than its full output. Check each tank before relying on the 300 W margin."
        ]
      ],
      "groups": [
        [
          "Find a fault before buying equipment",
          [
            [
              "power",
              "power-basics",
              "If one room goes dark, trace the appliance’s connection. Try Reconnect when more than one power line is within reach."
            ],
            [
              "power",
              "power-grid-design",
              "If you have a battery, compare the stored energy with the hours until supply returns."
            ]
          ]
        ],
        [
          "Choose a source for the gap",
          [
            [
              "power",
              "geothermal",
              "Look for a steam geyser with a route back to the rooms you need most."
            ],
            [
              "power",
              "chemfuel",
              "Check who can refuel each generator and how much fuel needs to reach the building."
            ],
            [
              "power",
              "solar-power",
              "Compare the time demand peaks with the daylight available. A solar panel alone won’t cover a nighttime gap."
            ],
            [
              "power",
              "wind-turbines",
              "If output drops, compare the wind speed with the trees and buildings in the turbine’s clearance area."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Geothermal_generator",
          "label": "Steam geysers and constant output"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Chemfuel_powered_generator",
          "label": "Power and fuel consumption under partial load"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Power_switch",
          "label": "Switch operation and circuit layout"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Power",
          "label": "Connection paths and Reconnect"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Battery",
          "label": "Storage and discharge"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Solar_generator",
          "label": "Daylight and output"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Wind_turbine",
          "label": "Obstructions and wind speed"
        }
      ]
    },
    "mods": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Package metadata and a suggested test plan",
      "heading": "Do RimHUD and Hospitality need two copies of Harmony?",
      "steps": [
        [
          "Match the package IDs",
          "Use RimHUD v1.18.0 and Zaljerem’s Hospitality (Continued) v1.2.0 as an example. Open About/About.xml in each package. Both list RimWorld 1.7 and both name brrainz.harmony as a dependency. One compatible copy of Harmony covers that shared requirement."
        ],
        [
          "Start with a small list",
          "Keep a copy of your original save and active mod list. For a fresh test on 1.7, put Harmony before the base game and RimHUD after it. Select a colonist and check whether the extra information appears. Then try Hospitality and its guest beds in a separate test."
        ],
        [
          "Change one thing at a time",
          "If both work separately, try them together on a new test colony. If only the combined setup fails, record the two versions and load order before adding anything else. That result would narrow the search without telling you which mod caused the problem."
        ],
        [
          "Read the warning in context",
          "Ludeon says the change to 1.7 can trigger a yellow warning even for a working mod. Check the author’s release notes and the package you actually have. A listed version still leaves the combination with your other mods to test."
        ]
      ],
      "groups": [
        [
          "Start with a change you can see",
          [
            [
              "mods",
              "rimhud",
              "Try selecting a pawn. Decide whether the integrated information panel or a floating one leaves you more room."
            ],
            [
              "mods",
              "hospitality",
              "Check that you have the Continued edition in this example. Set up guest beds before testing a visit."
            ],
            [
              "mods",
              "best-mods",
              "Choose one feature to try first, then compare it with the same routine in an unmodded colony."
            ]
          ]
        ],
        [
          "Check the exact build",
          [
            [
              "mods",
              "vanilla-expanded",
              "Check each module’s required items. Some use the shared Vanilla Expanded Framework."
            ],
            [
              "mods",
              "combat-extended",
              "The v1.6.7.4.0 release covered here lists RimWorld 1.6. Check for a build that lists your version before trying it."
            ],
            [
              "mods",
              "performance-fish",
              "The linked Performance Fish manifest lists 1.4 and 1.5. Check your copy’s version list, Harmony, Prepatcher and Fishery before planning a performance test."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/",
          "label": "Ludeon on 1.7 mod warnings"
        },
        {
          "url": "https://raw.githubusercontent.com/Jaxe-Dev/RimHUD/v1.18.0/source/+/About/About.xml",
          "label": "RimHUD v1.18.0 manifest"
        },
        {
          "url": "https://raw.githubusercontent.com/Zaljerem/Hospitality/2ba06715c9ab776cca6d09efd1df944d11850421/About/About.xml",
          "label": "Hospitality (Continued) v1.2.0 manifest"
        },
        {
          "url": "https://raw.githubusercontent.com/Zaljerem/Hospitality/2ba06715c9ab776cca6d09efd1df944d11850421/1.7/Languages/English/Keyed/Hospitality.xml",
          "label": "Guest bed messages in Hospitality"
        },
        {
          "url": "https://raw.githubusercontent.com/pardeike/HarmonyRimWorld/dafa35b1e62d618027cc61b8cc4f8f5a1d683768/About/About.xml",
          "label": "Harmony versions and required load order"
        },
        {
          "url": "https://github.com/Vanilla-Expanded/VanillaExpandedFramework",
          "label": "Vanilla Expanded Framework documentation"
        },
        {
          "url": "https://raw.githubusercontent.com/CombatExtended-Continued/CombatExtended/v1.6.7.4.0/About/About.xml",
          "label": "Combat Extended v1.6.7.4.0 manifest"
        },
        {
          "url": "https://raw.githubusercontent.com/bbradson/Performance-Fish/main/About/About.xml",
          "label": "Performance Fish version and dependency list"
        }
      ]
    },
    "dlc": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Five expansions for the base game",
      "heading": "Two very different reasons to leave home",
      "steps": [
        [
          "Move the workshop",
          "If you want to take your base with you, I’d start with Odyssey. Build a gravship around a grav engine, fuel it with chemfuel and take rooms with you to the next landing. You can even explore orbital platforms and asteroids."
        ],
        [
          "Bring something home",
          "If you’d rather build a permanent research compound for captured horrors, look at Anomaly. Decide where you’ll hold an entity and who will study it before seeking out another encounter."
        ],
        [
          "Try the stay-at-home question",
          "Imagine the colony spends a season in one place with no expeditions. Would you rather make time for children to learn, decide which foods fit a belief system or prepare a throne room for a new title? I’d choose Biotech, Ideology or Royalty respectively."
        ]
      ],
      "groups": [
        [
          "Change daily life at the base",
          [
            [
              "dlc",
              "biotech",
              "Balance lessons with work and play, explore gene editing or build a mechanoid workforce."
            ],
            [
              "dlc",
              "ideology",
              "Choose precepts for the meals your cooks make. Then decide what kinds of rituals bring everyone together."
            ],
            [
              "dlc",
              "royalty",
              "Compare the duties of an imperial title with the psychic powers and permits you want to use."
            ]
          ]
        ],
        [
          "Plan the next campaign",
          [
            [
              "dlc",
              "anomaly",
              "Check how you want horror events to begin, then plan space to capture and study entities."
            ],
            [
              "dlc",
              "best-dlc-purchase-order",
              "Compare all five expansions. Choose the first one for the job you want to do, then see whether a second purchase adds anything to that plan."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldgame.com/odyssey/",
          "label": "Odyssey · Gravships and orbital exploration"
        },
        {
          "url": "https://rimworldgame.com/anomaly/",
          "label": "Anomaly · Entity capture and research"
        },
        {
          "url": "https://rimworldgame.com/biotech/",
          "label": "Biotech · Families, genes and mechanoids"
        },
        {
          "url": "https://rimworldgame.com/ideology/",
          "label": "Ideology · Beliefs, meals and rituals"
        },
        {
          "url": "https://rimworldgame.com/royalty/",
          "label": "Royalty · Imperial titles, permits and psychic powers"
        }
      ]
    },
    "getting-started": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Standard Crashlanded start",
      "heading": "Can one shelf hold the food and medicine?",
      "steps": [
        [
          "Count stacks first",
          "Take the standard Crashlanded start with three survivors. Before anyone eats or uses medicine, set aside space for 50 packaged survival meals and 30 units of industrial medicine. Count any extra supplies you find separately."
        ],
        [
          "Check the fit",
          "Packaged meals stack to 10, so you need five stacks. Medicine stacks to 25. The remaining five units start a second stack. Even if you combine everything neatly, that makes seven stacks for a regular shelf that holds six."
        ],
        [
          "Make room without another shelf",
          "If you already have a shelf, reserve it for the meals. Mark a small stockpile for medicine on a dry floor inside your roofed shelter. Leave room for both medicine stacks. Without a shelf, give both supplies indoor storage. Packaged meals can still deteriorate outdoors."
        ],
        [
          "Find the hold-up",
          "Use Allow on any forbidden supplies. Check the destination’s Storage tab for the item type, look for empty space and check that somebody can Haul. If another pile keeps getting the goods, compare the two storage priorities."
        ]
      ],
      "groups": [
        [
          "Before nightfall",
          [
            [
              "getting-started",
              "starting-scenarios",
              "Compare the starting people and equipment if your supplies look different from this example."
            ],
            [
              "getting-started",
              "beginner-guide",
              "Set out the sleeping area and storage floor together before spending wood on furniture."
            ],
            [
              "getting-started",
              "first-week-survival",
              "Recount the meals after the first night and pick a date for the first harvest."
            ]
          ]
        ],
        [
          "Once the supplies are indoors",
          [
            [
              "getting-started",
              "beginner-mistakes",
              "If a cook ignores nearby food, look at the stove bill and which ingredients are in reach."
            ],
            [
              "getting-started",
              "wealth-management",
              "Open History and check Statistics before selling supplies to reduce raid pressure. Wealth is only one input."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Scenario",
          "label": "Default Crashlanded crew and supplies"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Packaged_survival_meal",
          "label": "Meal count and stack limit"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Medicine",
          "label": "Industrial medicine stack limit"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Shelf",
          "label": "Regular shelf capacity and storage settings"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Deterioration",
          "label": "Exposure and item damage"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone",
          "label": "Storage filters, priorities and hauling"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Quickstart_Guides",
          "label": "Allow orders and early shelter"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Bill",
          "label": "Ingredient radius"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Wealth",
          "label": "History and Statistics"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Raid_points",
          "label": "Factors that shape raids"
        }
      ]
    },
    "guides": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Base game power and ship ending",
      "heading": "Should you add a fourth cooler?",
      "steps": [
        [
          "Start with the peak",
          "Suppose a fueled wood-fired generator supplies 1,000 W. The only loads are a 350 W electric stove and three coolers. There’s no battery. With all three cooling at 200 W each, the kitchen and freezer draw 950 W together. That leaves 50 W."
        ],
        [
          "Check the tempting upgrade",
          "A fourth cooler draws only 20 W in low power mode. With the other three still cooling, the total looks fine at 970 W. As soon as all four need to cool, demand reaches 1,150 W. The generator falls 150 W short."
        ],
        [
          "Choose the next job",
          "I’d check the exhaust tiles and watch how often the door opens before adding another unit. If four coolers really are needed, add enough generation for that extra load or plan which appliance to switch off. Include lights and other rooms in your own count."
        ],
        [
          "Check the tradeoff",
          "Switching off the stove would leave four active coolers drawing 800 W and 200 W to spare. That only buys time if someone can feed the colony without that stove. A charged battery can cover a temporary deficit, but it needs surplus power to recharge."
        ]
      ],
      "groups": [
        [
          "Keep the base running",
          [
            [
              "guides",
              "efficient-freezer-setups",
              "Check the temperature of the food and the cooler’s exhaust before blaming a shortage of power."
            ],
            [
              "guides",
              "best-starter-base-designs",
              "Follow a cook from the storeroom to the stove. Decide where a door would save a trip."
            ],
            [
              "guides",
              "wealth-control-guide",
              "Compare spending on a structure with keeping the same value in storage. Buildings count at half value for storyteller wealth."
            ],
            [
              "guides",
              "mid-game-survival",
              "Try taking one room out of service. Can your colony still cook, treat a casualty and guard the entrance?"
            ]
          ]
        ],
        [
          "Prepare for a fight",
          [
            [
              "guides",
              "best-defensive-layouts",
              "Trace a second route back to shelter if enemies break through a side wall."
            ],
            [
              "guides",
              "advanced-killbox-designs",
              "Mark the first tile an attacker can be seen and check which weapons can reach it."
            ],
            [
              "guides",
              "best-weapons-tier-list",
              "Compare the range of the guns you own with the distance you expect to fight at."
            ],
            [
              "guides",
              "best-traits-tier-list",
              "Decide whether you want a defender who takes less damage or a faster worker before comparing Tough with Industrious."
            ]
          ]
        ],
        [
          "Plan around the next threat",
          [
            [
              "guides",
              "randy-random-survival",
              "Leave a backup team ready if another incident arrives while the first group is recovering."
            ],
            [
              "guides",
              "end-game-colony",
              "Before starting the ship reactor, plan how to keep the base working through 15 days of raids."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Wood-fired_generator",
          "label": "Fueled generator output"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Electric_stove",
          "label": "Electric stove load"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Cooler",
          "label": "Active and low power draw, exhaust clearance"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Battery",
          "label": "Charging and deficits"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone",
          "label": "Hauling routes"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Wealth",
          "label": "Building value for storyteller wealth"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Defense_tactics",
          "label": "Breaches and defenses"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Weapons",
          "label": "Firing distance"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Traits",
          "label": "Tough and Industrious"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Randy_Random",
          "label": "Incident timing"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Ship_reactor",
          "label": "Reactor startup raids"
        }
      ]
    },
    "medical": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Base game colonist care",
      "heading": "Why the doctor keeps using herbal medicine",
      "steps": [
        [
          "Read the patient’s limit",
          "Imagine you have both herbal and industrial medicine in the hospital. With care limited to herbal medicine or worse, the doctor cannot use the industrial stack for this patient. Allow industrial medicine or worse if you want the doctor to use it while leaving glitterworld medicine in reserve."
        ],
        [
          "Check access",
          "The doctor tries the best permitted medicine first. If that type can’t be retrieved, a lower tier can still be used. Doctor care without medicine allows tending without spending supplies. No medical care prevents treatment altogether."
        ],
        [
          "Compare the two stacks",
          "Suppose your doctor’s Medical Tend Quality stat is 80%. Herbal medicine has 60% potency, so multiplying those two factors gives 48%. Industrial medicine has 100% potency, which gives 80%. That’s a difference of 32 percentage points at this step."
        ],
        [
          "Read the actual result",
          "The bed, self-tending and chance can change the result. Each medicine also has a ceiling on tend quality. Check the treatment in Health before you decide how the patient is doing. If you changed the care limit temporarily, revisit it after the emergency."
        ]
      ],
      "groups": [
        [
          "When a patient needs attention",
          [
            [
              "medical",
              "blood-injury-system",
              "Check whole-body blood loss and the tooltip for a bleeding colonist before sending someone across the map for supplies."
            ],
            [
              "medical",
              "disease-guide",
              "For flu, compare immunity with severity more than once to see whether the gap is growing."
            ]
          ]
        ],
        [
          "When planning treatment",
          [
            [
              "medical",
              "surgery",
              "Check the surgeon’s condition, the bed and the medicine before starting an operation. The tending example above doesn’t predict surgery success."
            ],
            [
              "medical",
              "prosthetics",
              "Check which leg needs replacing and how well the other leg works before assigning an implant."
            ],
            [
              "medical",
              "drug-guide",
              "If a colonist takes a drug outside the schedule, check the recreation and addiction permissions in their drug policy."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Assign",
          "label": "Medical care limits, fallback and drug permissions"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Doctoring",
          "label": "Care without medicine, no care and self-tending"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Herbal_medicine",
          "label": "Herbal potency and ceiling"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Medicine",
          "label": "Industrial potency and ceiling"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Medical_Tend_Quality",
          "label": "Doctor stat, potency and other treatment factors"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Health",
          "label": "Patient overview and self-tending"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Injury",
          "label": "Blood loss tooltip"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Disease",
          "label": "Severity and immunity"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Medical_Surgery_Success_Chance",
          "label": "Surgeon, bed and operation factors"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Moving",
          "label": "Effects of both legs on movement"
        }
      ]
    },
    "biomes": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Base game biomes",
      "heading": "Which forest would you pick with Plants 7?",
      "steps": [
        [
          "Compare the wild plants",
          "Suppose your best grower has Plants 7 and you brought very little medicine. I’d pick temperate forest. Wild healroot can grow there. In a tropical rainforest it doesn’t grow wild, and disease is more common. Once you land, look for plants you can actually harvest before counting on them."
        ],
        [
          "Check the crew",
          "Sowing healroot takes Plants 8. Adding a second grower at level 7 won’t let either one sow it. If you prefer the rainforest, take someone who meets the requirement and bring medicine for the wait."
        ],
        [
          "Count the growing days",
          "Even with a qualified grower, allow about 13 days for healroot to mature on ordinary soil or just over 9 days on rich soil. Those estimates assume ideal light and temperature during growth. A ten-day supply might last to the first rich-soil harvest if you sow immediately. On ordinary soil it falls about three days short."
        ],
        [
          "Leave room for delays",
          "Check when the plants actually went in. Losing a day before sowing leaves only nine days of supplies. Even the rich patch now looks risky."
        ]
      ],
      "groups": [
        [
          "Where medicine comes from",
          [
            [
              "biomes",
              "temperate-forest",
              "Look for a fertile clearing and wild healroot. Keep your first food crop close enough to harvest in time."
            ],
            [
              "biomes",
              "jungle",
              "If you choose tropical rainforest, decide how to divide a limited supply of preventive medicine before anyone gets sick."
            ]
          ]
        ],
        [
          "Where shelter comes first",
          [
            [
              "biomes",
              "desert",
              "Check how much soil you can farm before choosing a building site. On a hot tile, plan how to cool the first room."
            ],
            [
              "biomes",
              "tundra",
              "Compare the growing season with the time until your next harvest. Check the wood supply before relying on fires for heat."
            ],
            [
              "biomes",
              "ice-sheet",
              "Look for a steam geyser and a site for an indoor farm. Take food for the wait while you set up heat and light."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Temperate_forest",
          "label": "Fertile clearings, disease frequency and wild healroot"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Tropical_rainforest",
          "label": "Disease exposure and absence of wild healroot"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Healroot",
          "label": "Sowing skill and maturity by soil type"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Plants",
          "label": "Daily growth hours and fertility"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Desert",
          "label": "Limited soil and climate variation"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Tundra",
          "label": "Short seasons and scarce wood"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Ice_sheet",
          "label": "Steam vents and indoor crops"
        }
      ]
    },
    "colonists": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Unmodded Work tab",
      "heading": "Who gets the harvest in before dark?",
      "steps": [
        [
          "Read one row",
          "Imagine Ari can cook and harvest. Both jobs are ready, no other duties compete and Ari is free to work. With Manual priorities enabled, set Cook and Grow to 2. Cook comes first because it sits to the left of Grow."
        ],
        [
          "Break the tie",
          "For a harvest that can’t wait, leave Grow at 2 and move Cook to 3. Smaller numbers take precedence, with 1 highest and 4 lowest. A blank disables that job. When Ari next picks between those two jobs, Grow wins."
        ],
        [
          "Cover the stove",
          "Suppose Bea can cook too. Leave Cook at 2 for Bea while Ari harvests the crop. If Bea needs bed rest, you’re back to one available worker for two jobs. Check the meal supply before letting the harvest occupy Ari all day."
        ],
        [
          "Test one order",
          "Select Ari and right-click the ripe crop. If the harvest order is missing, check that Grow is enabled and Ari is capable of the work. A direct order can handle one urgent task. Restore the usual priorities once the field is clear."
        ]
      ],
      "groups": [
        [
          "Before assigning a specialist",
          [
            [
              "colonists",
              "skills",
              "Check whether the job needs a minimum skill before giving it to a trainee."
            ],
            [
              "colonists",
              "passions",
              "Use the flames in Bio to compare learning potential when two workers already qualify."
            ],
            [
              "colonists",
              "traits",
              "Hard worker and Neurotic both improve work speed. Compare their mental break thresholds before assigning long shifts."
            ]
          ]
        ],
        [
          "When a reliable worker struggles",
          [
            [
              "colonists",
              "health-system",
              "Check the Health tab for pain and injuries before asking someone to take on a second job."
            ],
            [
              "colonists",
              "mood-system",
              "Open Needs and see how close the mood bar is to a break threshold."
            ],
            [
              "colonists",
              "relationships",
              "Check both Social tabs after a fight. Compare each colonist’s opinion of the other."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Work",
          "label": "Manual priorities, job order and direct commands"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Skills",
          "label": "Work restrictions and passion icons"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Healroot",
          "label": "An example of a sowing requirement"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Traits",
          "label": "Work speed and break threshold effects"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Health",
          "label": "Injuries and pain"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Mood",
          "label": "Needs and mental break thresholds"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Social",
          "label": "Individual opinions and fights"
        }
      ]
    },
    "farming": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Base game cooking with rice",
      "heading": "Why 56 rice might give you only three meals",
      "steps": [
        [
          "Set the kitchen target",
          "Suppose you want eight simple meals on the shelf. You already have three. With rice as the only ingredient, each meal needs 0.5 nutrition. Each unit supplies 0.05, so five more meals take 50 rice."
        ],
        [
          "Check the bill",
          "Imagine 36 rice sit beside the stove and 20 more sit outside the bill’s ingredient radius. Hover over the restricted bill to see its reach. If your cook makes one simple meal at a time, the nearby stack covers three meals and leaves six rice. You now have six meals in all."
        ],
        [
          "Move just enough",
          "Two more meals need 20 rice. With six left by the stove, you only need to move 14 closer. Alternatively, widen the radius to include the other stack. Either way, you can reach eight meals and keep six rice if nobody eats during the count."
        ],
        [
          "Decide whether to sow",
          "If you find only 49 rice across both stacks, moving food won’t fix it. You’re one rice short of the fifth new meal if rice is all you use. Check for another usable ingredient or a finished meal first, then plan the next harvest."
        ]
      ],
      "groups": [
        [
          "Before the next harvest",
          [
            [
              "farming",
              "crop-guide",
              "Compare how soon you need food with how much time the growers can spend sowing and harvesting."
            ],
            [
              "farming",
              "soil-fertility",
              "Use the rich patch to shorten the wait for a crop. Fertility changes growth speed without increasing the yield per mature plant."
            ],
            [
              "farming",
              "animal-farming",
              "Check the pen marker’s grazing and consumption estimates before setting aside more land for food crops."
            ]
          ]
        ],
        [
          "After the harvest",
          [
            [
              "farming",
              "food-types",
              "Compare how many simple or fine meals you can make from your actual mix of ingredients."
            ],
            [
              "farming",
              "food-preservation",
              "If the freezer warms up, sort the food by time left before it spoils."
            ],
            [
              "farming",
              "winter-food-calculator",
              "Enter the ready meals and the remaining raw supply separately. Leave out rice you already counted as cooked."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Simple_meal",
          "label": "Ingredient cost of a simple meal"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Rice",
          "label": "Nutrition per unit of rice"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Bill",
          "label": "Ingredient radius, highlighting and skipped bills"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Rice_plant",
          "label": "Harvest time and labor"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Plants",
          "label": "How soil affects growth and yield"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Pen_marker",
          "label": "Estimating grazing and consumption"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Fine_meal",
          "label": "Choosing ingredients for fine meals"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Food",
          "label": "Storage and spoilage"
        }
      ]
    },
    "factions": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Unmodded factions and a Royalty trade example",
      "heading": "Why two unions at +50 can answer differently",
      "steps": [
        [
          "Read the relationship first",
          "Suppose two outlander unions both show +50 goodwill. One has climbed from neutral and the other has fallen from +80. Which one can you call for a trade caravan?"
        ],
        [
          "Follow the first union",
          "A neutral faction becomes an ally at +75. The first union still needs 25 goodwill. You can trade with a neutral partner, but you cannot request a trader from it through the comms console."
        ],
        [
          "Follow the second union",
          "The other union already became an ally. Falling from +80 to +50 costs it 30 points, but the alliance lasts until goodwill drops to zero. Try calling this union first. Check the cost and whether the request is available before confirming."
        ],
        [
          "Decide what to give",
          "For a hostile faction open to diplomacy, aim for zero goodwill to restore neutrality. Check the expected change before sending a gift. The same amount of silver can buy different amounts of goodwill as relations change."
        ]
      ],
      "groups": [
        [
          "Before you send a caravan",
          [
            [
              "factions",
              "outlanders",
              "Check whether you are dealing with a civil or rough union. A rough union begins hostile but can make peace."
            ],
            [
              "factions",
              "tribals",
              "A fierce tribe can change relations. A savage tribe stays hostile. Check the full faction name before loading gifts."
            ],
            [
              "factions",
              "empire",
              "With Royalty, the person opening trade with an imperial caravan needs the title of Knight or Dame or higher. Check who is doing the talking."
            ]
          ]
        ],
        [
          "If a fight is coming",
          [
            [
              "factions",
              "pirates",
              "A pirate gang stays hostile. Save the goods for a partner you can negotiate with."
            ],
            [
              "factions",
              "mechanoid-hive",
              "Check where the attackers arrived before sending a rescue team outside."
            ],
            [
              "factions",
              "insects",
              "Locate the hives and choose a route out of the room before committing your fighters."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Factions",
          "label": "Relationship thresholds, gifts and faction types"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Comms_console",
          "label": "Requests for allied trade caravans"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Empire",
          "label": "Royalty and imperial trade ranks"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Mechanoid_hive",
          "label": "Identifying mechanoids"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Insectoids",
          "label": "Insects and hives"
        }
      ]
    },
    "storyteller-ai": {
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Base game without mods",
      "heading": "Try one change on the next raid",
      "steps": [
        [
          "Check the hospital",
          "Imagine the first raid leaves two of your four defenders in bed. The second arrives while they are recovering. If the two remaining fighters cannot hold the line, try Phoebe for more time between major threats. Keep difficulty unchanged while you judge the pacing."
        ],
        [
          "Check the size of one attack",
          "If all four defenders were ready and one raid still overwhelmed them, look at threat scale in the difficulty settings. Changing from Cassandra to Phoebe gives you longer breaks, but both use the same raid points under otherwise identical conditions."
        ],
        [
          "Compare the numbers",
          "Strive to survive sets threat scale to 100%. Adventure story sets it to 60%. That is a drop of 40 percentage points. A threat with a hypothetical 500 points before this multiplier would have 500 at 100% and 300 at 60%, holding everything else fixed. The difference of 200 points does not tell you how many enemies will show up."
        ],
        [
          "Keep the rest of the game familiar",
          "A preset changes several settings. Use Custom to change threat scale on its own. You can revisit storyteller and difficulty during a colony. The choice between Commitment and Reload anytime is made when you start."
        ]
      ],
      "groups": [
        [
          "Which pattern sounds enjoyable?",
          [
            [
              "storyteller-ai",
              "cassandra-classic",
              "Choose recurring pressure if you enjoy making repairs against the clock. Keep a fallback in case another threat arrives in the same active period."
            ],
            [
              "storyteller-ai",
              "phoebe-chillax",
              "Choose longer building stretches if you want more time to finish a project. Check your defenses before starting a second one."
            ],
            [
              "storyteller-ai",
              "randy-random",
              "Choose uncertainty if a quiet stretch followed by several problems close together sounds appealing. Keep spare supplies after the first crisis."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/AI_Storytellers",
          "label": "Preset values, custom difficulty and save modes"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Raid_points",
          "label": "Threat scale in the raid calculation"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Cassandra_Classic",
          "label": "Cassandra’s recurring major threats"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Phoebe_Chillax",
          "label": "Longer intervals and raid points"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Randy_Random",
          "label": "Unpredictable clusters of incidents"
        }
      ]
    },
    "combat": {
      "lastUpdated": "2026-12-24",
      "scope": "RimWorld 1.7 on PC · Base game without mods",
      "heading": "Three fighters at one open door",
      "steps": [
        [
          "Check the approach",
          "Suppose a group of melee raiders is coming down a one-tile corridor toward your storeroom. Pause and find the open door at the end of the corridor. Check that it is the only way into the room from that side."
        ],
        [
          "Keep the threshold clear",
          "Draft three melee fighters. On the storeroom side, put one directly behind the doorway and one on each side of that fighter, all in a row. Leave the door tile empty. A raider stepping onto it will be next to all three defenders."
        ],
        [
          "Watch the side entrance",
          "If attackers land inside the room, the doorway no longer separates the two groups. Pick a second rally point on the way out. Move the gunner first if a raider is closing in. Once an enemy engages the gunner in melee, the gunner can’t shoot."
        ]
      ],
      "groups": [
        [
          "Adjust to the attack",
          [
            [
              "combat",
              "raid-types",
              "Look at where the raiders arrived. A drop pod inside the base can put an attacker behind your front line."
            ],
            [
              "combat",
              "melee-combat",
              "If only one fighter reaches the doorway in time, check the two empty positions before you commit to the fight."
            ],
            [
              "combat",
              "ranged-combat",
              "Trace the shot from the gunner to the approach. A wall cuts off the shot, but a pawn next to a corner can lean out to fire."
            ],
            [
              "combat",
              "mechanoids",
              "If a scyther is closing on a rifle user, choose who can intercept it before the two meet in melee."
            ]
          ]
        ],
        [
          "Walk the route before the next raid",
          [
            [
              "combat",
              "combat-basics",
              "Draft a defender and send them to the fallback tile. Check whether the route crosses the doorway you intend to hold."
            ],
            [
              "combat",
              "armor-guide",
              "Inspect what each fighter has equipped. A flak vest covers the torso and neck but leaves the head exposed."
            ],
            [
              "combat",
              "weapon-tier-list",
              "Stand at the firing position and check whether the weapon can reach the first exposed tile on the approach."
            ],
            [
              "combat",
              "turrets",
              "Check the nearest corner as well as the far end. An autocannon turret has a minimum range of 8.9 tiles, so it can’t cover a target just six tiles away."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Defense_tactics",
          "label": "Holding a narrow entrance"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Combat",
          "label": "Drafting, sight lines and close combat"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Cover",
          "label": "Leaning around walls"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Events",
          "label": "Raid arrivals and drop pods"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Scyther",
          "label": "Scyther melee attacks"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Flak_vest",
          "label": "Flak vest coverage"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Weapons",
          "label": "Ranged weapon reach"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Autocannon_turret",
          "label": "Autocannon firing limits"
        }
      ]
    },
    "research": {
      "lastUpdated": "2026-12-24",
      "scope": "RimWorld 1.7 on PC · Base game without mods",
      "heading": "When do two lost hours cancel the upgrade?",
      "steps": [
        [
          "Start with a project both benches can run",
          "Imagine one researcher with eight hours available indoors. Compare the same project in the same room, with no multi-analyzer and all other speed factors held equal. Count only time spent researching. Take one hour at a powered hi-tech bench as one unit of work."
        ],
        [
          "Compare active hours",
          "The simple bench runs at a factor of 0.75. Eight hours gives 8 × 0.75 = 6 units. A hi-tech bench runs at 1.00 but stops without electricity. Lose two of the eight hours to a blackout and it delivers the same six units."
        ],
        [
          "Use your own shift",
          "With just one hour lost, the hi-tech bench delivers seven units. With three lost it delivers five. For a different shift, multiply the simple bench’s active hours by 0.75. The powered bench needs to beat that many active hours to come out ahead."
        ],
        [
          "Check the exception",
          "If the selected project requires a hi-tech bench, the simple bench can’t advance it. During a long outage you could switch to an eligible project at the simple bench. The first project keeps its progress."
        ]
      ],
      "groups": [
        [
          "Choose your next step",
          [
            [
              "research",
              "research-tree",
              "If a project is locked, trace its prerequisites backward. Once those are complete, check the equipment requirement."
            ],
            [
              "research",
              "best-research-order",
              "Write down the next thing the colony needs to build. If two goals compete for time, start with the one you have supplies to use."
            ],
            [
              "research",
              "research-benches",
              "Microelectronics unlocks the hi-tech bench. If two colonists can research at once, give each a suitable bench. Both contribute to the same project."
            ],
            [
              "power",
              "power-grid-design",
              "If the bench cuts out after sunset, record how long it spends offline while the researcher is available. Use those hours in the comparison above."
            ]
          ]
        ]
      ],
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Research",
          "label": "Project requirements, switching and speed factors"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Simple_research_bench",
          "label": "Simple bench work rate"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Hi-tech_research_bench",
          "label": "Microelectronics, concurrent work and electricity"
        }
      ]
    }
  },
  "pages": [
    {
      "category": "getting-started",
      "id": "beginner-guide",
      "title": "Beginner Guide",
      "summary": "On a mild Crashlanded start, spend your first 140 wood on one room with a door. Then check what remains before committing to three beds.",
      "facts": [
        "Three starting colonists",
        "5 × 5 interior",
        "140 wood for the shell",
        "45 wood per bed"
      ],
      "sections": [
        {
          "h": "Pause after the pods open",
          "body": "<p>Press Space when your three survivors emerge. In Architect, open Orders and use Allow on the nearby supplies you want to collect. A red X marks forbidden items. Start with wood, packaged survival meals and medicine.</p><p>Check the Work tab for someone who can Construct and someone who can Haul. Give the builder a short walk to the wood. Choose clear, buildable ground near the supplies and leave a free strip beside the shelter for a second room.</p>"
        },
        {
          "h": "Lay out one roofed shelter",
          "body": "<p>Mark a square seven tiles across the outside, including all four corners. Leave one opening for an ordinary wooden door. The five-by-five interior gives each colonist a sleeping place and puts storage beside the entrance.</p><pre class=\"layout-plan\" aria-label=\"Square shelter with three north-facing bed spaces, a stockpile in the southwest and a south door\">#######\n#B.B.B#\n#B.B.B#\n#.....#\n#SS...#\n#SS...#\n###D###</pre><p>Each <strong>#</strong> is a wall, <strong>D</strong> is the door and each vertical pair of <strong>B</strong> marks one single bed or sleeping spot. Draw a small stockpile on the four <strong>S</strong> tiles. Leave the dots open.</p><p>Check that the walls and door are finished. Look for missing roof tiles and designate a Build roof area where needed. Constructed roofs take work but use no materials.</p>"
        },
        {
          "h": "Choose how many beds to build",
          "body": "<p>The standard scenario places 300 wood nearby. Count how much is actually usable before placing furniture. The shell takes 23 wooden walls at five each and one door at 25. That uses 115 + 25 = 140 wood.</p><p>Crashlanded starts with Complex Furniture research. Three wooden beds cost 3 × 45 = 135 wood. If you can use all 300, the finished shelter and beds leave 25. That margin excludes other jobs and failed construction.</p><p><strong>Only 200 wood accessible?</strong> After the shell, 60 remains. Build one bed and place two free sleeping spots in the other marked spaces. Keep the remaining 15 wood for the next job.</p>"
        },
        {
          "h": "Troubleshoot the first haul",
          "body": "<p>If the meals still sit outside, select the stockpile and open Storage. Check that it allows the item, has space and has a hauler available. A roofed indoor stockpile protects vulnerable supplies from outdoor deterioration. Expand it if the first four tiles fill.</p><p>Once you have sleeping places and food indoors, count your meals and check planting conditions with the <a href=\"/getting-started/first-week-survival/\">first week plan</a>. If the landing site is dangerously hot or cold, address the temperature before spending the balance on beds.</p>"
        }
      ],
      "related": [
        {
          "label": "First week survival",
          "href": "/getting-started/first-week-survival/"
        },
        {
          "label": "Shared-wall layouts",
          "href": "/base-building/base-layout-guide/"
        },
        {
          "label": "Private bedrooms",
          "href": "/base-building/bedrooms/"
        },
        {
          "label": "Crop guide",
          "href": "/farming/crop-guide/"
        },
        {
          "label": "Food preservation",
          "href": "/farming/food-preservation/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded PC. Standard Crashlanded scenario in mild weather. Example uses wood on flat, buildable ground and no existing walls.",
      "references": [
        {
          "label": "Ludeon Studios · Update 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Scenario system · Crashlanded supplies and research",
          "url": "https://rimworldwiki.com/wiki/Scenario_system"
        },
        {
          "label": "Quickstart · allowing supplies and choosing a site",
          "url": "https://rimworldwiki.com/wiki/Quickstart_Guides"
        },
        {
          "label": "Work · capabilities and assignments",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "Wood · wall, door and bed costs",
          "url": "https://rimworldwiki.com/wiki/Wood"
        },
        {
          "label": "Skills · failed construction and wasted materials",
          "url": "https://rimworldwiki.com/wiki/Skills"
        },
        {
          "label": "Roof · construction and support",
          "url": "https://rimworldwiki.com/wiki/Roof"
        },
        {
          "label": "Bed · footprint, materials and research",
          "url": "https://rimworldwiki.com/wiki/Bed"
        },
        {
          "label": "Sleeping spot · size and cost",
          "url": "https://rimworldwiki.com/wiki/Sleeping_spot"
        },
        {
          "label": "Stockpile zone · filters, priorities and hauling",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "Deterioration · outdoor and unroofed storage",
          "url": "https://rimworldwiki.com/wiki/Deterioration"
        }
      ]
    },
    {
      "category": "getting-started",
      "id": "starting-scenarios",
      "title": "Starting Scenarios Compared",
      "summary": "Compare Crashlanded, Lost Tribe, The Rich Explorer and Naked Brutality by starting crew, food, research and backup workers.",
      "facts": [
        "Crashlanded · 3 people",
        "Lost Tribe · 5 people",
        "The Rich Explorer · 1 person",
        "Naked Brutality · 1 person"
      ],
      "sections": [
        {
          "h": "Which start fits a first colony?",
          "body": "<p>Choose <strong>Crashlanded</strong> if you want to learn to divide work and build a freezer early. You pick three people from eight and start with Electricity and Air Conditioning researched. You still need to build the cooler and supply power.</p><p>Check the roster before landing. Who can cook while another person builds? If your only cook is also your only doctor, decide who will <a href=\"/getting-started/beginner-mistakes/\">keep meals coming</a> during an injury.</p>"
        },
        {
          "h": "What changes with Lost Tribe?",
          "body": "<p><strong>Lost Tribe</strong> gives you five workers to divide among jobs and starts you with pemmican. The tradeoff is research. The tribe starts at the Neolithic tech level without Electricity or Air Conditioning. Leave room for a <a href=\"/base-building/freezer-design/\">future freezer</a> but plan the first meals without it.</p><p>For an Industrial project with a hypothetical base cost of 500 research points, New Arrivals pay 500 and New Tribe pays 1,000. Use that twofold cost when deciding which Industrial project to tackle first.</p>"
        },
        {
          "h": "How different are the solo starts?",
          "body": "<p><strong>The Rich Explorer</strong> starts alone with a charge rifle and 40 packaged survival meals. Pick this if you want to practice deciding which job to do next while you have food in reserve.</p><p><strong>Naked Brutality</strong> also starts with one person, who arrives naked and without supplies. Choose it if you want to solve the food problem immediately. Both solo starts use the New Arrivals tech level.</p>"
        },
        {
          "h": "Try removing one name from the roster",
          "body": "<p>Imagine one person cannot work. That leaves four potential workers in Lost Tribe, two in Crashlanded and zero in either solo start. Now check what those people can actually do. Some colonists are incapable of certain work types.</p><p>Write down a primary and backup for cooking, construction and doctoring wherever the roster allows it. Use those names to <a href=\"/getting-started/first-week-survival/\">plan your first week</a>. When comparing the value of your starting supplies, remember that <a href=\"/getting-started/wealth-management/\">raid calculations also count your colonists</a>.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan the first week",
          "href": "/getting-started/first-week-survival/"
        },
        {
          "label": "Troubleshoot a stalled kitchen",
          "href": "/getting-started/beginner-mistakes/"
        },
        {
          "label": "Freezer design",
          "href": "/base-building/freezer-design/"
        },
        {
          "label": "Calculate storyteller wealth",
          "href": "/getting-started/wealth-management/"
        },
        {
          "label": "Beginner Guide",
          "href": "/getting-started/beginner-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld PC 1.7 · Four unedited base game scenarios. The research cost is an example.",
      "references": [
        {
          "label": "RimWorld Wiki · Base scenarios, supplies and research costs",
          "url": "https://rimworldwiki.com/wiki/Scenario"
        },
        {
          "label": "RimWorld Wiki · Work assignments and incapabilities",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "RimWorld Wiki · Cooler research and power",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        },
        {
          "label": "Ludeon Studios · PC 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "getting-started",
      "id": "first-week-survival",
      "title": "Crashlanded Survival Guide for the First Seven Days",
      "summary": "Give three survivors jobs, ration the starting meals and get the first rice harvest into storage. Includes a fallback if the crop will arrive late.",
      "facts": [
        "3 survivors",
        "Temperate forest",
        "50 meals at landing",
        "8×8 first field",
        "12-meal cooking target"
      ],
      "sections": [
        {
          "h": "Pause at the landing site",
          "body": "<p>This opening assumes the standard RimWorld 1.7 Crashlanded scenario, three adults, a temperate forest and an active growing season. For a frozen start, use the <a href=\"/biomes/tundra\">tundra plan</a> instead.</p><p>Allow the nearby supplies marked with a red X. Equip the best shooter with the bolt-action rifle and give the revolver to another capable shooter. Identify a doctor and a backup who can tend the doctor. Pick a site near the pods with wood, soil and a short, unobstructed route back to shelter.</p>"
        },
        {
          "h": "Day 1 · Assign three jobs",
          "body": "<table><thead><tr><th scope=\"col\">Role</th><th scope=\"col\">Finish before dark</th></tr></thead><tbody><tr><th scope=\"row\">Builder</th><td>Enclose a 7×7 interior, fit a door and check the roof. Place three beds or temporary sleeping spots.</td></tr><tr><th scope=\"row\">Grower</th><td>Mark an 8×8 rice field on ordinary or rich soil. Sow the nearest half first if daylight is short.</td></tr><tr><th scope=\"row\">Hauler</th><td>Move food, medicine and components into a roofed indoor stockpile. Cut enough nearby wood to finish the shelter.</td></tr></tbody></table><p>In Work, manual priority 1 comes before 2. Ties favor the job farther left. If the grower is also the cook, let them plant while everyone has packaged meals. Lower the temporary hauling priority once the vulnerable supplies are inside.</p>"
        },
        {
          "h": "Days 2–3 · Work out the food deadline",
          "body": "<p>Budget from the 50 packaged survival meals in the standard Crashlanded landing supplies. Seven more are scattered across the map. Count those only after bringing them back safely. Three adults eating about two each per day would use 42 in a week. That leaves eight of the original 50 before pets, guests or unusual hunger. Count the meals in storage and divide by six to estimate how many days remain. Check what your starting animal can eat and arrange a separate food source for it.</p><p>At full yield, 64 rice plants give 384 rice, enough for 38 simple meals with four rice left. On ordinary soil the ideal grow time is about 5.54 days, measured from sowing. A patch planted late on day 2 can mature close to day 8. Difficulty, temperature and harvesting skill can all reduce how much arrives on time.</p>"
        },
        {
          "h": "Days 4–5 · Rehearse the first meal",
          "body": "<p>Build a fueled stove in a clean room. Put the butcher table elsewhere. The table reduces room cleanliness and butchering can leave filth on the floor. Add a Cook simple meal bill and choose <strong>Do until you have 12</strong>. This targets about two days of cooked food for three adults. Leave the remainder as raw rice, which keeps longer than cooked meals.</p><p>If the cook ignores available food, check the bill’s allowed ingredients, ingredient radius and assigned worker. A meal dropped outside a stockpile can also make the bill count too low. Watch one job from ingredient pickup to storage.</p><p>Choose cover near the shelter before anyone has to defend it. When a raid arrives, bring distant workers home, draft the defenders and keep a clear retreat to the door. Check for bleeding and tend injuries before sending people back to the field.</p>"
        },
        {
          "h": "Days 6–7 · Let the harvest decide what comes next",
          "body": "<p><strong>Still waiting with 12 meals left?</strong> That is roughly two days. Harvest ripe nearby berries or arrange a short hunt for a low-risk animal now. Allow time to haul and butcher it. Delay new bedrooms and research until the next food source is indoors.</p><p><strong>Rice ready?</strong> Set someone to haul while the grower harvests and resows. Compare the actual haul with the 384-rice estimate. If you brought in only 280, you can cook 28 meals, fewer than five days for this group. Expand the next planting or supplement it. Build a <a href=\"/base-building/freezer-design\">small freezer</a> when meat and other short-lived food start piling up.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan a small freezer",
          "href": "/base-building/freezer-design"
        },
        {
          "label": "Estimate the winter reserve",
          "href": "/farming/winter-food-calculator"
        },
        {
          "label": "Adapt for tundra",
          "href": "/biomes/tundra"
        },
        {
          "label": "Pick the next crop",
          "href": "/farming/crop-guide"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Crashlanded starting supplies · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Scenario_system"
        },
        {
          "label": "Landing, work and shelter · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Quickstart_Guides"
        },
        {
          "label": "Manual priorities · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "Daily food requirements · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "Rice growth and yield · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Rice"
        },
        {
          "label": "Cooking costs and shelf life · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "Production targets and ingredient filters · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Bills"
        },
        {
          "label": "Cleanliness effects · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Butcher_table"
        },
        {
          "label": "Cooking with a fueled stove · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Fueled_stove"
        }
      ]
    },
    {
      "category": "getting-started",
      "id": "wealth-management",
      "title": "Wealth Management and Raid Points",
      "summary": "Calculate storyteller wealth from items, creatures and buildings. See why the 14,000 threshold does not tell you how many raiders will arrive.",
      "facts": [
        "Check History and Statistics",
        "Count items and creatures",
        "Halve placed building value",
        "Include pawn points separately"
      ],
      "sections": [
        {
          "h": "Which wealth number should you use?",
          "body": "<p>Open <strong>History</strong> and select <strong>Statistics</strong>. For a single colony map, take the wealth of items, creatures and buildings separately. Under standard wealth scaling the storyteller counts placed buildings at half their value.</p><p><strong>Storyteller wealth = items + creatures + (buildings × 0.5).</strong> Check your custom difficulty settings first. Wealth-independent progress mode uses a time-based curve in place of wealth.</p>"
        },
        {
          "h": "Work through a colony worth 18,000",
          "body": "<p>Imagine the map has 8,000 in items, 4,000 in creatures and 6,000 in placed buildings. The three figures add to 18,000. Halving the building figure gives 3,000, so the storyteller uses <strong>8,000 + 4,000 + 3,000 = 15,000</strong>.</p><ul><li>Raise only the item total by 2,000 and storyteller wealth reaches 17,000.</li><li>Raise only the placed building total by 2,000 from the same starting point and it reaches 16,000.</li></ul><p>These are separate examples. For a real construction project, check both columns again after you spend materials.</p>"
        },
        {
          "h": "Does staying below 14,000 prevent raids?",
          "body": "<p><strong>No.</strong> At 14,000 storyteller wealth or less the wealth points component is zero. Pawns can still contribute pawn points even though their market value already counts under creatures. That matters when <a href=\"/getting-started/starting-scenarios/\">comparing a solo start with a larger crew</a>.</p><p>Threat scale and adaptation also affect the raid budget. Each raider costs points based on combat power, so a given budget can buy different numbers of enemies. Review <a href=\"/combat/raid-types/\">raid types</a> before deciding how to defend the map.</p>"
        },
        {
          "h": "Which supplies are worth keeping?",
          "body": "<p>Before cutting a stockpile, set aside what you expect to use. For food, start with the <a href=\"/farming/winter-food-calculator/\">winter food calculator</a>. If you have grain but no meals, <a href=\"/getting-started/beginner-mistakes/\">check the cooking bills</a> before disposing of ingredients.</p><p>Next, identify stores you cannot name a use for. Compare those with a specific need, such as replacing a damaged weapon. If you trade, check the new item value afterward and include the goods you received.</p>"
        }
      ],
      "related": [
        {
          "label": "Identify raid types",
          "href": "/combat/raid-types/"
        },
        {
          "label": "Compare starting scenarios",
          "href": "/getting-started/starting-scenarios/"
        },
        {
          "label": "Winter food calculator",
          "href": "/farming/winter-food-calculator/"
        },
        {
          "label": "Troubleshoot a stalled kitchen",
          "href": "/getting-started/beginner-mistakes/"
        },
        {
          "label": "Beginner Guide",
          "href": "/getting-started/beginner-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite",
        "steam",
        "ludeonForum"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld PC 1.7 · One unmodded colony map with wealth scaling. The examples compare wealth only.",
      "references": [
        {
          "label": "RimWorld Wiki · Colony statistics and building value",
          "url": "https://rimworldwiki.com/wiki/Wealth"
        },
        {
          "label": "RimWorld Wiki · Wealth points, pawns and raid budgets",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        },
        {
          "label": "RimWorld Wiki · Wealth-independent progress mode",
          "url": "https://rimworldwiki.com/wiki/AI_Storytellers"
        },
        {
          "label": "Ludeon Studios · PC 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "getting-started",
      "id": "beginner-mistakes",
      "title": "Beginner Mistakes That Stop Cooking",
      "summary": "Cook idle with rice in storage? Check work priorities, active bills, the four-meal recipe and ingredient radius before building a second stove.",
      "facts": [
        "Check Cook assignments",
        "Read the bill order",
        "Count eligible rice",
        "Check ingredient radius"
      ],
      "sections": [
        {
          "h": "Is anyone assigned to Cook?",
          "body": "<p>For a working stove with no meals coming out, start in the <strong>Work</strong> tab. Find a colonist capable of cooking and check their Cook column. In manual priorities a blank means they skip that work. Priority 1 comes first and 4 comes last. Ties go left to right.</p><p>If Haul is 1 and Cook is 2, a long hauling queue can keep that colonist away from the stove. Try moving cooking ahead of hauling for that worker. On a <a href=\"/getting-started/starting-scenarios/\">solo start</a>, the same person has to fit both jobs into the day.</p>"
        },
        {
          "h": "Can this worker take the bill?",
          "body": "<p>Open the stove’s <strong>Bills</strong> list. Colonists try active recipes from the top down and can skip a recipe they cannot do. An empty list gives them no order to cook.</p><ol><li>Check that the simple meal bill exists and is active.</li><li>Check whether a named worker or skill restriction excludes your cook.</li><li>For a test, move a single simple meal bill above other recipes and allow rice.</li></ol>"
        },
        {
          "h": "Is there enough for one batch?",
          "body": "<p>A <strong>single simple meal</strong> needs 0.5 nutrition from raw ingredients. With rice alone that is 10 rice. The four-meal recipe takes 2 nutrition, or 40 rice, in one job.</p><p>Suppose you have 34 eligible rice and no other ingredients. You are six rice short of the four-meal bill. Three single jobs use 30 rice and leave four. If dinner is urgent, keep a single-meal bill below the batch recipe as a fallback.</p>"
        },
        {
          "h": "Can the bill reach the rice?",
          "body": "<p>Check the ingredient radius on the bill. Even a full store can be too far away. Widen the radius temporarily. If that gets the stove working, try a small rice stockpile within the original radius.</p><p>Allow rice, leave free space and give that zone higher storage priority than the distant one. Haulers can then move rice there. Recheck the bill once it arrives. After meals resume, use the <a href=\"/farming/winter-food-calculator/\">winter food calculator</a> to set a reserve and <a href=\"/getting-started/wealth-management/\">review how supplies count toward wealth</a> before expanding storage.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare food types",
          "href": "/farming/food-types/"
        },
        {
          "label": "Winter food calculator",
          "href": "/farming/winter-food-calculator/"
        },
        {
          "label": "Compare starting scenarios",
          "href": "/getting-started/starting-scenarios/"
        },
        {
          "label": "Calculate storyteller wealth",
          "href": "/getting-started/wealth-management/"
        },
        {
          "label": "Beginner Guide",
          "href": "/getting-started/beginner-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite",
        "steam",
        "ludeonForum"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld PC 1.7 · Base game stove and default recipes. The example uses rice as the only eligible ingredient.",
      "references": [
        {
          "label": "RimWorld Wiki · Manual work priorities",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "RimWorld Wiki · Bill order, restrictions and radius",
          "url": "https://rimworldwiki.com/wiki/Bill"
        },
        {
          "label": "RimWorld Wiki · Single and four-meal ingredients",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "RimWorld Wiki · Storage filters and priority",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "Ludeon Studios · PC 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "colonists",
      "id": "skills",
      "title": "Skills",
      "summary": "Find out why a grower skips healroot, which colonist can sow it now and how to train a second grower without holding up the medicine supply.",
      "facts": [
        "Bio shows skill levels",
        "Grow uses Plants",
        "Healroot needs Plants 8 to sow",
        "Strawberries need Plants 5"
      ],
      "sections": [
        {
          "h": "Who should sow the medicine crop?",
          "body": "<p>Give the healroot plot to the colonist with Plants 8, even if another has Plants 7 and two flames. The number in <strong>Bio</strong> tells you their current skill. The flames show <a href=\"/colonists/passions/\">how fast they can learn</a>. They don’t count toward the sowing requirement.</p><p>Healroot yields herbal medicine. It takes Plants 8 to sow, but that minimum doesn’t apply to harvesting it. A colonist capable of plant cutting can harvest the mature crop. Seeing a worker bring in medicine doesn’t mean they can replant the field.</p>"
        },
        {
          "h": "Check the job in the Work tab",
          "body": "<ol><li>Find the grower’s row and hover over <strong>Grow</strong>. It uses Plants for sowing and harvesting domestic crops. <strong>Plant cut</strong> covers jobs such as cutting marked plants. Enabling that column alone won’t get seeds into the ground.</li><li>Check whether the colonist can do the work. A backstory or trait can rule out a task. For an eligible pawn, a blank Grow cell leaves the job unassigned.</li><li>With manual priorities, 1 comes first and 4 last. If Haul is 1 and Grow is 2, a long hauling queue can keep the grower busy. Try Grow at 2 and Haul at 3. For equal numbers, the column farther left takes priority.</li></ol>"
        },
        {
          "h": "If the qualified grower still skips the plot",
          "body": "<p>Select the zone, check that healroot is the chosen crop and make sure sowing is allowed. Inspect the terrain fertility for the empty cells. Healroot needs at least 70% fertility. Raising a work priority won’t fix a 60% tile.</p><p>Use the <a href=\"/farming/soil-fertility/\">soil fertility guide</a> to pick another patch. If you change a planted zone with both cutting and sowing enabled, growers can clear the old crop. Use an empty plot for the test.</p>"
        },
        {
          "h": "Train a backup on a separate patch",
          "body": "<p>On suitable ground, give the Plants 7 colonist a small strawberry plot. Strawberries require Plants 5 to sow, so this worker can already plant them. Sowing and harvesting train Plants. Check Bio again when you need another grower. Once they reach 8, they meet the healroot skill requirement too.</p>"
        }
      ],
      "related": [
        {
          "href": "/colonists/passions",
          "label": "Compare training rates"
        },
        {
          "href": "/farming/soil-fertility",
          "label": "Check the soil under a field"
        },
        {
          "href": "/farming/crop-guide",
          "label": "Choose another crop"
        },
        {
          "href": "/base-building/hospital-design",
          "label": "Plan the hospital"
        },
        {
          "href": "/colonists/traits",
          "label": "Compare workers at the same skill"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7 on PC, unmodded Core. Adult colonists and outdoor growing zones during the growing season.",
      "references": [
        {
          "label": "RimWorld Wiki on Bio, job restrictions and Plants requirements",
          "url": "https://rimworldwiki.com/wiki/Skills"
        },
        {
          "label": "Grow, Plant cut and manual priority order",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "Sowing minimum, fertility and who can harvest healroot",
          "url": "https://rimworldwiki.com/wiki/Healroot"
        },
        {
          "label": "Crop selection and the sowing and cutting controls",
          "url": "https://rimworldwiki.com/wiki/Growing_zone"
        },
        {
          "label": "Plants requirement for strawberry crops",
          "url": "https://rimworldwiki.com/wiki/Strawberry_plant"
        },
        {
          "label": "Tasks that train Plants",
          "url": "https://rimworldwiki.com/wiki/Training"
        },
        {
          "label": "Ludeon Studios on the 1.7 engine update and gameplay continuity",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "colonists",
      "id": "traits",
      "title": "Traits",
      "summary": "Hard worker and Neurotic both boost work speed. Compare their break thresholds at 40% mood before choosing who gets a long shift at the research bench.",
      "facts": [
        "Base work speed 100%",
        "Base break threshold 35%",
        "Compare current mood in Needs"
      ],
      "sections": [
        {
          "h": "Two researchers with the same speed bonus",
          "body": "<p>If both researchers have the same Intellectual skill and sit at 40% mood, give the bench to the <strong>Hard worker</strong>. The colonist with <strong>Neurotic</strong> gets the same speed bonus but is already below their minor break threshold.</p><p>Compare <a href=\"/colonists/skills/\">current skill</a> first. Global Work Speed affects research, but Intellectual also contributes to Research Speed. The comparison below assumes the same bench, working conditions and skill level.</p>"
        },
        {
          "h": "Read the two stats separately",
          "body": "<p>Start at 100% Global Work Speed and a 35% mental break threshold. The percentages these traits add are offsets. Add them to the starting value as percentage points.</p><ul><li><strong>Hard worker</strong> adds 20 points to work speed, reaching 120%. The threshold stays at 35%.</li><li><strong>Neurotic</strong> also reaches 120% work speed. Its extra 8 points on the threshold raise it to 43%.</li></ul><p>At 40% mood, the first researcher sits 5 points above their threshold. The second sits 3 points below theirs. Being below the line puts a pawn at risk of a break. It doesn’t tell you when one will happen.</p>"
        },
        {
          "h": "What if one pawn has both Industrious and Very neurotic?",
          "body": "<p>These two traits can occur together. Industrious adds 35 points to Global Work Speed and Very neurotic adds 40. With no other modifiers, that gives 100 + 35 + 40 = 175% Global Work Speed.</p><p>Very neurotic also adds 14 points to the break threshold. The resulting 49% threshold is 9 points above the example mood. Address the pawn’s mood before counting on a long shift.</p>"
        },
        {
          "h": "Check the next shift",
          "body": "<p>Open <strong>Needs</strong> and compare current mood with the target marked by the white triangle. Read the negative thoughts. If a colonist needs recreation, make room for a break and check the mood bar again before sending them back to the bench.</p><p>For a trainee, compare <a href=\"/colonists/passions/\">passion and learning bonuses</a> separately. A 20-point work speed bonus tells you nothing on its own about XP per task.</p>"
        }
      ],
      "related": [
        {
          "href": "/colonists/passions",
          "label": "Calculate XP from a practice task"
        },
        {
          "href": "/colonists/skills",
          "label": "Check a job requirement"
        },
        {
          "href": "/base-building/bedrooms",
          "label": "Plan quiet bedrooms"
        },
        {
          "href": "/base-building/base-layout-guide",
          "label": "Plan a compact workplace"
        },
        {
          "href": "/getting-started/beginner-mistakes",
          "label": "Check competing colony needs"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7 on PC, unmodded Core. Adult colonists with equal skill. Examples isolate named traits and assume no other stat changes.",
      "references": [
        {
          "label": "RimWorld Wiki on Hard worker, Neurotic, Industrious and Very neurotic",
          "url": "https://rimworldwiki.com/wiki/Traits"
        },
        {
          "label": "Base speed, additive bonuses and compatible traits",
          "url": "https://rimworldwiki.com/wiki/Global_Work_Speed"
        },
        {
          "label": "How skill and work speed affect research",
          "url": "https://rimworldwiki.com/wiki/Research_Speed"
        },
        {
          "label": "Base threshold and trait modifiers",
          "url": "https://rimworldwiki.com/wiki/Mental_Break_Threshold"
        },
        {
          "label": "What it means to be at risk of a break",
          "url": "https://rimworldwiki.com/wiki/Mental_break"
        },
        {
          "label": "Current mood, target, thoughts and recreation",
          "url": "https://rimworldwiki.com/wiki/Mood"
        },
        {
          "label": "The separate learning stat used to calculate skill XP",
          "url": "https://rimworldwiki.com/wiki/Global_Learning_Factor"
        },
        {
          "label": "Ludeon Studios on the 1.7 engine update and gameplay continuity",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "colonists",
      "id": "health-system",
      "title": "Health System",
      "summary": "Open Health and separate immediate threats from lasting damage. A colonist can survive every wound yet still be unable to do yesterday’s job at the same speed.",
      "facts": [
        "Overview shows injuries and care settings.",
        "Look at the affected capacity.",
        "Use Operations for replacement parts."
      ],
      "sections": [
        {
          "h": "Read the whole pawn before a single wound",
          "body": "<p>First check for active bleeding and the blood loss estimate. Next look for infection or another advancing disease. A wound that has been tended can still become infected. If there are several infections, compare immunity against the worst one, since the infections can advance at different speeds.</p>"
        },
        {
          "h": "Trace lost work capacity",
          "body": "<p>Suppose an injured crafter works poorly after a raid. Inspect the arm and Manipulation, then look at pain and Consciousness. An arm injury can reduce Manipulation directly. Pain also lowers Consciousness and can impair several tasks at once. Reassess after the acute injury heals before deciding on a replacement.</p>"
        },
        {
          "h": "Decide what needs an operation",
          "body": "<p>An ordinary injury scar can leave a permanent penalty and ongoing pain. Compare the remaining capacity with what the pawn actually does. A missing leg on a frequent traveler is a clearer case for a bionic leg than a slight scar on a mostly stationary worker. Schedule the correct side in Operations and review the surgeon’s condition first.</p>"
        }
      ],
      "related": [
        {
          "label": "Blood and Injury System",
          "href": "/medical/blood-injury-system/"
        },
        {
          "label": "Disease Guide",
          "href": "/medical/disease-guide/"
        },
        {
          "label": "Surgery",
          "href": "/medical/surgery/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – Overview, capacities and Operations",
          "url": "https://rimworldwiki.com/wiki/Health"
        },
        {
          "label": "RimWorld Wiki – wounds, bleeding, pain and scars",
          "url": "https://rimworldwiki.com/wiki/Injury"
        },
        {
          "label": "RimWorld Wiki – infection risk after tending",
          "url": "https://rimworldwiki.com/wiki/Infection"
        },
        {
          "label": "RimWorld Wiki – leg replacement requirements",
          "url": "https://rimworldwiki.com/wiki/Bionic_leg"
        },
        {
          "label": "RimWorld Wiki – surgeon and operation modifiers",
          "url": "https://rimworldwiki.com/wiki/Medical_Surgery_Success_Chance"
        }
      ]
    },
    {
      "category": "colonists",
      "id": "mood-system",
      "title": "Mood System",
      "summary": "Open Needs and compare the blue mood bar with the white target marker. If the marker has moved up, your changes may already be working even while the colonist is still at risk of a break.",
      "facts": [
        "The target reacts before the bar.",
        "Check recreation tolerance by kind.",
        "Look for the thought shared by several pawns."
      ],
      "sections": [
        {
          "h": "Follow one thought through a meal",
          "body": "<p>Suppose a hungry pawn finishes eating. The hunger penalty disappears immediately from the target while current mood takes time to catch up. A fine meal can also give a +5 thought for a day. Repeating the meal does not stack another +5, so inspect what is still dragging the target down.</p>"
        },
        {
          "h": "When the whole workshop is unhappy",
          "body": "<p>Look for a recurring penalty from the surroundings. Filth, clutter and furnishings within view affect perceived beauty. Clean the area workers actually see and check their beauty need again. When only one worker is struggling, compare expectations and recent social losses before rebuilding the room.</p>"
        },
        {
          "h": "When more free time does little",
          "body": "<p>Hover over Recreation. If the pawn already has time but shows high tolerance to one activity, add another kind. For example, try cerebral play alongside dexterity play instead of another copy of the same game. Wealthier colonies shed tolerance more slowly, so an old routine may stop meeting the need.</p>"
        }
      ],
      "related": [
        {
          "label": "Relationships",
          "href": "/colonists/relationships/"
        },
        {
          "label": "Drug Guide",
          "href": "/medical/drug-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – Needs, thoughts and recovery",
          "url": "https://rimworldwiki.com/wiki/Mood"
        },
        {
          "label": "RimWorld Wiki – meal thought",
          "url": "https://rimworldwiki.com/wiki/Fine_meal"
        },
        {
          "label": "RimWorld Wiki – visible environment",
          "url": "https://rimworldwiki.com/wiki/Beauty"
        },
        {
          "label": "RimWorld Wiki – tolerance and variety",
          "url": "https://rimworldwiki.com/wiki/Recreation"
        }
      ]
    },
    {
      "category": "colonists",
      "id": "relationships",
      "title": "Relationships",
      "summary": "Read both colonists’ Social tabs before trying to solve a feud. One pawn can see a friend where the other sees a rival. Check each opinion and the events behind it.",
      "facts": [
        "Opinion is directional.",
        "Rejected romance affects both pawns.",
        "Grief can outlast the event."
      ],
      "sections": [
        {
          "h": "Trace an argument to the right person",
          "body": "<p>Imagine a cook with +30 opinion of the builder while the builder has −35 toward the cook. Those values put them in different relationship categories. Check the builder’s negative entries first. Low opinion can lead to insults and a social fight, with injuries on both sides. If incidents recur, try different work areas and monitor whether the arguments stop.</p>"
        },
        {
          "h": "After a romance attempt",
          "body": "<p>A rejection can hurt both opinions. For an established couple, check whether they want to share a bed and assign an appropriate double sleeping place. An accepted marriage proposal leads to engagement and a later ceremony. Confirm who is actually partnered before rearranging bedrooms.</p>"
        },
        {
          "h": "After a family loss",
          "body": "<p>Check the relatives listed in Social, then inspect each affected colonist’s Needs. A loss can produce grief in a relative while someone who considered the same person a rival may react very differently. If several people are unhappy, match the names in their thoughts before assuming a shared problem with food or recreation.</p>"
        }
      ],
      "related": [
        {
          "label": "Mood System",
          "href": "/colonists/mood-system/"
        },
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded PC game, ordinary social relations. Check any Ideology rules affecting couples.",
      "references": [
        {
          "label": "RimWorld Wiki – opinion, relatives and couples",
          "url": "https://rimworldwiki.com/wiki/Social"
        },
        {
          "label": "RimWorld Wiki – Needs, thoughts and recovery",
          "url": "https://rimworldwiki.com/wiki/Mood"
        },
        {
          "label": "RimWorld Wiki – family and rival reactions",
          "url": "https://rimworldwiki.com/wiki/Thoughts"
        }
      ]
    },
    {
      "category": "colonists",
      "id": "passions",
      "title": "Passions",
      "summary": "Compare the XP from zero, one or two flames. See when a keen apprentice outlearns a Fast learner and why cutting stone leaves Crafting unchanged.",
      "facts": [
        "No flames ×0.35",
        "One flame ×1",
        "Two flames ×1.5",
        "Check Global Learning Factor"
      ],
      "sections": [
        {
          "h": "Give the apprentice the right job",
          "body": "<p>Two flames beside Crafting won’t help a colonist learn from cutting stone blocks. Stonecutting sits under <strong>Craft</strong> in the Work tab but gives no skill XP. To train Crafting, enable <strong>Tailor</strong> and have the apprentice make clothes at a tailoring bench.</p><p>Open the clothing bill and check its worker and skill limits. If the apprentice falls outside the allowed range, use a separate bill for practice. Keep your <a href=\"/colonists/skills/\">more skilled worker</a> on the orders where quality matters.</p>"
        },
        {
          "h": "Compare the same block of practice",
          "body": "<p>Check the flames beside the skill in <strong>Bio</strong>. Multiply the base XP from the work by the passion multiplier and the pawn’s Global Learning Factor. For the same 400 base XP, assume a 100% learning factor and no daily slowdown.</p><ul><li><strong>No flames</strong> gives 35% of 400, or 140 XP.</li><li><strong>One flame</strong> gives 100%, or 400 XP.</li><li><strong>Two flames</strong> gives 150%, or 600 XP.</li></ul><p>The second flame adds 200 XP here. The 400 is an example total for comparison. It doesn’t specify the XP from making one garment.</p>"
        },
        {
          "h": "Can Fast learner make up for no passion?",
          "body": "<p>With no other modifiers, <a href=\"/colonists/traits/\">Fast learner</a> raises Global Learning Factor from 100% to 175%. For a skill with no flames, multiply the 140 XP above by 1.75 to get 245 XP. A colonist with one flame and the ordinary learning factor still gains 155 more XP from the same practice.</p>"
        },
        {
          "h": "When progress slows during a long shift",
          "body": "<p>Hover over Crafting in Bio to check for a slowdown. Each skill has a daily soft cap of 4,000 net XP. Once the slowdown is active, ordinary practice gives 20% of its usual XP. If the entire two-flame example happens after that point, it gives 120 XP instead of 600.</p><p>If you need the clothes, keep the bill running. If practice was the goal, let another colonist take a turn or move the trainee to a different skill.</p>"
        }
      ],
      "related": [
        {
          "href": "/colonists/skills",
          "label": "Check the current skill level"
        },
        {
          "href": "/colonists/traits",
          "label": "Compare trait bonuses"
        },
        {
          "href": "/base-building/storage-systems",
          "label": "Plan workshop storage"
        },
        {
          "href": "/getting-started/first-week-survival",
          "label": "Divide the first week’s work"
        },
        {
          "href": "/getting-started/beginner-guide",
          "label": "Choose a starting crew"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7 on PC, unmodded Core. Ordinary skill training for adults. XP examples exclude skilltrainers, decay and unlisted modifiers.",
      "references": [
        {
          "label": "RimWorld Wiki on Bio flames, XP multipliers and the daily slowdown",
          "url": "https://rimworldwiki.com/wiki/Skills"
        },
        {
          "label": "How the learning factor and passion multiply",
          "url": "https://rimworldwiki.com/wiki/Global_Learning_Factor"
        },
        {
          "label": "Tailoring practice, stonecutting and reduced daily XP",
          "url": "https://rimworldwiki.com/wiki/Training"
        },
        {
          "label": "Tailor and Craft work assignments",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "Worker restrictions and skill ranges",
          "url": "https://rimworldwiki.com/wiki/Bill"
        },
        {
          "label": "Fast learner and its Global Learning Factor bonus",
          "url": "https://rimworldwiki.com/wiki/Traits"
        },
        {
          "label": "Ludeon Studios on the 1.7 engine update and gameplay continuity",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "base-layout-guide",
      "title": "Base Layout Guide",
      "summary": "Build the next room against an existing wall to save 35 wood on this plan. Add a connecting door only if the route between the rooms earns its cost.",
      "facts": [
        "Two 5 × 5 interiors",
        "13 × 7 joined footprint",
        "35 wood saved",
        "20 wood for a doorway upgrade"
      ],
      "sections": [
        {
          "h": "Choose a route before drawing walls",
          "body": "<p>Pick one job you repeat. If a hauler brings materials from outside to storage and a builder takes them from storage into a workshop, put the stockpile near the workshop side. Give outdoor deliveries their own entrance. Keep bedrooms off this route.</p><p>Use the plan below to compare two empty rooms before placing any furniture. The left can hold storage, the right a workshop. Both doors face an open strip along the south edge.</p>"
        },
        {
          "h": "Price the shared wall",
          "body": "<pre class=\"layout-plan\" aria-label=\"Two adjoining rooms with a solid central divider and one south-facing door each\">#############\n#.....#.....#\n#.....#.....#\n#....A#B....#\n#.....#.....#\n#.....#.....#\n###D#####D###</pre><p>Each <strong>#</strong> is a wall, <strong>D</strong> is a door and dots are open tiles. <strong>A</strong> and <strong>B</strong> mark the two ends of a sample haul. Both rooms have five tiles of clear width and depth. The sketch includes every corner.</p><ul><li><strong>Separate shells.</strong> Two seven-by-seven buildings with one door each use 46 walls and two doors. At five wood per wall and 25 per door, that costs 280 wood.</li><li><strong>Joined shells.</strong> Share the seven-tile wall. Now 39 walls and two doors cost 245 wood, saving 35.</li><li><strong>Joined with a passage.</strong> Plan a third door in place of the wall between A and B. The price becomes 38 × 5 + 3 × 25 = 265 wood. This is a new build estimate, excluding demolition and salvage.</li></ul>"
        },
        {
          "h": "Test the detour",
          "body": "<p>Count only horizontal and vertical moves for this pencil exercise. With the solid divider, walk from A two tiles west, four south through the door, six east along the outside, four north through the other door and two west to B. That gives 18 moves. With a central door the route is two moves.</p><p>If the rooms exchange materials often, I would budget the extra 20 wood for the passage. If you only unload supplies from outside, keep the divider solid. The comparison ignores diagonal movement, opening time, traffic and terrain. Watch an actual haul before rebuilding.</p>"
        },
        {
          "h": "Check the first expansion",
          "body": "<p>The combined width includes a shared wall. Reserve six more columns beside the original seven, keeping both door approaches clear. Check the roof over each finished room. The five-tile spans fit within ordinary wall support.</p><p>If the second space is for sleeping, compare <a href=\"/base-building/bedrooms/\">private room and barracks plans</a> first. A separate entrance lets haulers reach stock without crossing a bed space.</p>"
        }
      ],
      "related": [
        {
          "label": "First shelter",
          "href": "/getting-started/beginner-guide/"
        },
        {
          "label": "Private bedrooms",
          "href": "/base-building/bedrooms/"
        },
        {
          "label": "Freezer design",
          "href": "/base-building/freezer-design/"
        },
        {
          "label": "First week survival",
          "href": "/getting-started/first-week-survival/"
        },
        {
          "label": "Food preservation",
          "href": "/farming/food-preservation/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded PC. Illustrative wooden shells with filled corners. Furniture, finished floors and construction losses are excluded.",
      "references": [
        {
          "label": "Ludeon Studios · Update 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Wall · size and construction",
          "url": "https://rimworldwiki.com/wiki/Wall"
        },
        {
          "label": "Door · cost, access and room boundaries",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "Roof · construction and support",
          "url": "https://rimworldwiki.com/wiki/Roof"
        },
        {
          "label": "Wood · wall, door and bed costs",
          "url": "https://rimworldwiki.com/wiki/Wood"
        },
        {
          "label": "Stockpile zone · filters, priorities and hauling",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "Rooms · enclosure, room roles and impressiveness",
          "url": "https://rimworldwiki.com/wiki/Rooms"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "bedrooms",
      "title": "Bedrooms",
      "summary": "A row of three private bedrooms costs 80 more wood than a shared barracks in this footprint. Check bed ownership and room type before spending the extra wood.",
      "facts": [
        "Three single beds",
        "3 × 4 private interiors",
        "13 × 6 footprint",
        "80 wood difference"
      ],
      "sections": [
        {
          "h": "Pick what you can afford",
          "body": "<p>Suppose three unrelated adults each need a single bed. You have a clear plot 13 tiles wide and six deep. Use a shared sleeping room if you need to conserve wood. Divide the plot if you want each sleeper to have an individual room.</p><pre class=\"layout-plan\" aria-label=\"Three bedrooms, each with one bed at the northwest corner and a separate door to the south\">#############\n#B..#B..#B..#\n#B..#B..#B..#\n#...#...#...#\n#...#...#...#\n##D###D###D##</pre><p>Each vertical pair of <strong>B</strong> tiles is one bed. Walls are <strong>#</strong>, doors are <strong>D</strong> and dots are clear. Leave the outside row south of the doors open. Each private room has 12 interior tiles, two occupied by the bed.</p>"
        },
        {
          "h": "Count walls, doors and beds",
          "body": "<p>These are alternative new builds. Each uses wood, filled corners, ordinary doors and three beds. A wooden wall costs five wood, a door 25 and a single bed 45.</p><ul><li><strong>Private rooms.</strong> There are 39 walls and three doors. That is 195 wood for walls, 75 for doors and 135 for beds. Total cost is 405 wood.</li><li><strong>Shared barracks.</strong> Omit both interior partitions and use just the center door. Build walls in the two outer door positions. With 33 walls, one door and three beds, spend 165 + 25 + 135 = 325 wood.</li></ul><p>The shared room gains eight interior tiles from the two four-tile partitions. The 80 wood difference applies when building from scratch. It does not predict the cost of remodeling an occupied barracks.</p>"
        },
        {
          "h": "Why a bedroom might show as barracks",
          "body": "<p>Inspect the room stats display and check that the partitions are complete. Select each bed and use <strong>Set owner</strong> to check who sleeps there. In this example, put each adult in a separate room with a single ordinary colonist bed.</p><p>Three unrelated adults assigned to separate beds in the same room make a barracks in this example. A medical bed removes normal ownership and changes the room role calculation. Check for a prisoner designation too. Couples and families can have different room assignments.</p>"
        },
        {
          "h": "Decide whether another upgrade helps",
          "body": "<p>Look at the room’s wealth, beauty, space and cleanliness. All four contribute to impressiveness. The 12 interior tiles in the sketch are a construction count, not an in-game Space score. Compare the reported room values before and after cleaning or moving furniture.</p><p>Try one change in one bedroom first. Check the sleeper’s Needs after they use it. If the room is still classified incorrectly, fix the bed assignment or partition before buying decorations.</p>"
        }
      ],
      "related": [
        {
          "label": "Shared-wall layouts",
          "href": "/base-building/base-layout-guide/"
        },
        {
          "label": "First shelter",
          "href": "/getting-started/beginner-guide/"
        },
        {
          "label": "First week survival",
          "href": "/getting-started/first-week-survival/"
        },
        {
          "label": "Freezer design",
          "href": "/base-building/freezer-design/"
        },
        {
          "label": "Food preservation",
          "href": "/farming/food-preservation/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded PC. Three unrelated adult colonists with ordinary beds. Both plans exclude finished floors, decoration and construction losses.",
      "references": [
        {
          "label": "Ludeon Studios · Update 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Rooms · enclosure, room roles and impressiveness",
          "url": "https://rimworldwiki.com/wiki/Rooms"
        },
        {
          "label": "Sleep furniture · owner and bed designations",
          "url": "https://rimworldwiki.com/wiki/Sleep_furniture"
        },
        {
          "label": "Bed · footprint, materials and research",
          "url": "https://rimworldwiki.com/wiki/Bed"
        },
        {
          "label": "Wood · wall, door and bed costs",
          "url": "https://rimworldwiki.com/wiki/Wood"
        },
        {
          "label": "Wall · size and construction",
          "url": "https://rimworldwiki.com/wiki/Wall"
        },
        {
          "label": "Door · cost, access and room boundaries",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "Quickstart · allowing supplies and choosing a site",
          "url": "https://rimworldwiki.com/wiki/Quickstart_Guides"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "freezer-design",
      "title": "How to Build a 5×5 Freezer with an Airlock",
      "summary": "Fit a cold room, sixteen food storage tiles and a two-door entrance into a 7×9 footprint. Use the plan to count materials and leave room for an upgrade.",
      "facts": [
        "5×5 cold room",
        "7×9 footprint",
        "26 wall tiles",
        "2 doors",
        "1 cooler to start"
      ],
      "sections": [
        {
          "h": "Choose the kitchen wall first",
          "body": "<p>Stand where your cook will work. Put the freezer entrance a few steps away, with the far wall facing open air. The cook should be able to fetch ingredients without crossing the dining room. A miner going to bed should have no reason to walk through the freezer.</p><p>This plan for unmodded RimWorld 1.7 starts with one powered cooler on a temperate map. Leave the ground outside its north wall clear for exhaust and a possible second unit. A hot summer or a busy kitchen can push a single cooler past its limit.</p>"
        },
        {
          "h": "A plan you can count tile by tile",
          "body": "<p>Each character inside the outline represents one tile. North is at the top. The exhaust and kitchen lie outside the 7×9 footprint.</p><pre class=\"layout-plan\" aria-label=\"Five by five freezer with a north-facing exhaust and a south airlock\">   H\n###C###\n#rr.rr#\n#rr.rr#\n#.....#\n#vv.vv#\n#mm.mm#\n###D###\n  #.#\n  #D#\n   |\nKitchen</pre><p><strong>Legend</strong> — <code>#</code> wall, <code>C</code> cooler, <code>H</code> outdoor exhaust, <code>D</code> door, <code>.</code> clear floor, <code>r</code> raw meat, <code>v</code> vegetables, <code>m</code> meals.</p><p>The 7×7 square has a 5×5 interior. Its perimeter holds 22 walls, the cooler and the inner door. Add four walls and one door for the entrance. Keep the single tile between doors empty so the first door can shut while a pawn opens the second.</p>"
        },
        {
          "h": "Gather materials and seal the room",
          "body": "<p>With an all-wood shell, 26 walls at 5 wood each and two manual doors at 25 each cost <strong>180 wood</strong>. If you already cut stone blocks, use 130 blocks for the walls and 50 wood for fast-opening doors. Both choices give the same wall insulation. Stone reduces fire risk.</p><p>The cooler costs another <strong>90 steel and 3 components</strong>. You need Air conditioning and a builder with Construction 5. Budget separately for power, wiring and any shelves. Rotate the blueprint until blue faces the clear interior aisle and red points to <code>H</code>. Roof the room and airlock. Leave <code>H</code> outdoors and unobstructed.</p>"
        },
        {
          "h": "Make the nearest food the easiest to reach",
          "body": "<p>Draw six separate stockpiles. On each side of the aisle, use one 2×2 block for meat, one 2×1 strip for vegetables and another for meals. A single zone cannot span an empty aisle. Open Storage, clear the defaults and allow just the indicated foods. Give these zones higher priority than the general warehouse. Keep packaged survival meals in dry storage so they leave cold space for foods that rot.</p><p>The floor starts with 16 storage positions. If raw meat fills its eight tiles, replace one adjacent pair with a two-tile shelf set to meat. Six eligible stacks now fit where two did, adding four positions without enlarging the room. Shelves protect items from deterioration. The room still has to keep them cold.</p>"
        },
        {
          "h": "Check the room before moving the harvest",
          "body": "<p>Try a target of <strong>−5°C</strong> for a buffer below freezing. Hover over the interior to check the actual temperature, then inspect one meal after the cook makes several trips. If it stays frozen through afternoon traffic, move the rest in. If it thaws, use the <a href=\"/guides/efficient-freezer-setups\">freezer troubleshooting guide</a> before spending three more components.</p>"
        }
      ],
      "related": [
        {
          "label": "Diagnose a warm freezer",
          "href": "/guides/efficient-freezer-setups"
        },
        {
          "label": "Size the power reserve",
          "href": "/power/power-grid-design"
        },
        {
          "label": "Winter food calculator",
          "href": "/farming/winter-food-calculator"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Cooler · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        },
        {
          "label": "Heat transfer and freezing · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Temperature"
        },
        {
          "label": "Wall cost · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Wall"
        },
        {
          "label": "Doors and airlocks · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "Storage priorities · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "Shelf · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Shelf"
        },
        {
          "label": "Packaged survival meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Packaged_survival_meal"
        },
        {
          "label": "Stockpile boundaries and contiguous zones · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Zone"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "hospital-design",
      "title": "A Two-Bed Hospital in a 5 × 5 Room",
      "summary": "Fit two hospital beds around one powered vitals monitor. Budget 290 steel and 13 components for the equipment, then price the sterile floor separately.",
      "facts": [
        "Interior · 5 × 5 tiles",
        "Two steel hospital beds",
        "One vitals monitor · 80 W",
        "Optional floor · 25 sterile tiles"
      ],
      "sections": [
        {
          "h": "Set up a ward before you have hospital beds",
          "body": "<p>Select an ordinary bed and mark it Medical. This frees it from its usual owner and gives rescuers somewhere to take patients. Check that someone has Doctor work enabled. Keep a spare sleeping place for the colonist who gave up the bed.</p><p>Use a separate room for <a href=\"/base-building/prison-design/\">prisoner beds</a>. Changing a bed to prisoner use changes the other beds in that room too.</p>"
        },
        {
          "h": "Place one monitor between two beds",
          "body": "<p>Count five clear interior tiles across and five down. Put the entrance in the south wall. Read the middle row from west to east as <strong>bed, bed, monitor, bed, bed</strong>. Each pair represents one horizontal hospital bed. This leaves two rows clear on each side of the equipment.</p><p>If the monitor seems ineffective, check its power and the furniture type. It draws 80 W and works only with actual hospital beds. Either end can touch the monitor, even diagonally. An ordinary bed marked Medical gets no benefit, and adding a second monitor to the same bed gives no extra bonus.</p>"
        },
        {
          "h": "Price the equipment and floor separately",
          "body": "<ul><li><strong>Two beds.</strong> Choose steel for each bed’s 40 units of material. Add the fixed 80 steel and five components per bed. Together the beds take 240 steel and ten components.</li><li><strong>One monitor.</strong> Add 50 steel and three components. Set aside 290 steel and 13 components for the equipment.</li><li><strong>Optional sterile floor.</strong> At three steel and 12 silver per tile, 25 tiles add 75 steel and 300 silver. With the floor, the total is 365 steel, 13 components and 300 silver.</li></ul><p>These figures assume the room and power supply already exist. Leave room in your <a href=\"/power/power-grid-design/\">power budget</a> for the monitor.</p>"
        },
        {
          "h": "Keep the floor clean after a raid",
          "body": "<p>Include the whole ward in the <a href=\"/base-building/fire-safety/\">Home area</a> and enable Clean work. Blood and dirt reduce room cleanliness, which affects infection risk and surgery success. Sterile flooring still needs cleaning.</p><p>For a nearby medicine supply, set a small indoor stockpile to accept only the medicine you want here. Give it higher priority than general storage so haulers move eligible supplies into it. After several patients arrive, check the stockpile and who is available to tend them.</p>"
        }
      ],
      "related": [
        {
          "label": "Check Home coverage",
          "href": "/base-building/fire-safety/"
        },
        {
          "label": "Keep prison beds separate",
          "href": "/base-building/prison-design/"
        },
        {
          "label": "Budget overnight power",
          "href": "/power/power-grid-design/"
        },
        {
          "label": "Replace a bedroom bed",
          "href": "/base-building/bedrooms/"
        },
        {
          "label": "Arrange nearby rooms",
          "href": "/base-building/base-layout-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld PC 1.7 · Unmodded base game. Example layout after equipment research. Costs exclude construction failures, the room shell, wiring and medicine.",
      "references": [
        {
          "label": "RimWorld Wiki · medical beds, ownership and prisoner rooms",
          "url": "https://rimworldwiki.com/wiki/Sleep_furniture"
        },
        {
          "label": "RimWorld Wiki · footprint, materials and components",
          "url": "https://rimworldwiki.com/wiki/Hospital_bed"
        },
        {
          "label": "RimWorld Wiki · power, placement and eligible beds",
          "url": "https://rimworldwiki.com/wiki/Vitals_monitor"
        },
        {
          "label": "RimWorld Wiki · steel and silver per tile",
          "url": "https://rimworldwiki.com/wiki/Sterile_tile"
        },
        {
          "label": "RimWorld Wiki · infection risk, surgery and the cleaning boundary",
          "url": "https://rimworldwiki.com/wiki/Filth"
        },
        {
          "label": "RimWorld Wiki · Doctor and Clean assignments",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "RimWorld Wiki · filters and hauling priorities",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "Ludeon Studios · PC 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "prison-design",
      "title": "How to Set Up a Prison Cell After a Raid",
      "summary": "Turn a spare room into a prison with a sleeping spot. Check why capture fails, keep colonist beds separate and assign a warden for food and recruitment.",
      "facts": [
        "Enclosed room",
        "One free spot per arrival",
        "Orange prisoner beds",
        "Warden work for recruitment"
      ],
      "sections": [
        {
          "h": "Get a cell ready for a downed raider",
          "body": "<ol><li>Choose an empty enclosed room with a working door. Close gaps in the walls.</li><li>Place a sleeping spot inside. Select it and choose For Prisoners. Look for the orange designation.</li><li>Check that a prisoner sleeping place is free. Select a colonist, right-click the downed raider and choose Capture.</li></ol><p>A sleeping spot gives you immediate capacity. Keep it out of the <a href=\"/base-building/hospital-design/\">colonist ward</a>. Setting even one bed to prisoner use reserves the other beds in that room for prisoners as well.</p>"
        },
        {
          "h": "Why a second capture can fail",
          "body": "<p>Count free sleeping places. Suppose two single prisoner beds are in the room and one already has an occupant. You have space for one arrival. To take two more prisoners, add one sleeping spot in that cell or prepare a second enclosed room with its own prisoner spot.</p><p>One bed gives you a cell. Several beds make a prison barracks. A shared room saves setup time, but a prison break involves the other prisoners in the starting room. People in nearby rooms can also join.</p>"
        },
        {
          "h": "Watch the door after the first delivery",
          "body": "<p>Check that Hold open is off, the doorway is clear of dropped items and the door actually closes. A mobile prisoner can walk through a gap without waiting for a prison break. During a break, prisoners can open doors themselves.</p><p>Keep the room at a suitable temperature and arrange food deliveries. If you change the walls or extend the cell, recheck the <a href=\"/base-building/fire-safety/\">Home area</a> for cleaning and firefighting.</p>"
        },
        {
          "h": "Separate food delivery from recruitment",
          "body": "<p>Enable Warden work for a colonist and check which foods the prisoner is allowed. Wardens can deliver meals. Doctors can also feed prisoners on medical rest. Check the prisoner’s Health tab if you need to adjust medical care.</p><p>To invite a recruitable prisoner to join, select Recruit in the Prisoner tab. The warden will work on resistance first. Reduce resistance alone stops short of recruitment. If the prisoner is unwaveringly loyal, ordinary warden conversations cannot recruit them.</p>"
        }
      ],
      "related": [
        {
          "label": "Set up a colonist ward",
          "href": "/base-building/hospital-design/"
        },
        {
          "label": "Check the Home area",
          "href": "/base-building/fire-safety/"
        },
        {
          "label": "Choose a spare room",
          "href": "/base-building/bedrooms/"
        },
        {
          "label": "Review room placement",
          "href": "/base-building/base-layout-guide/"
        },
        {
          "label": "Check the food supply",
          "href": "/farming/winter-food-calculator/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld PC 1.7 · Unmodded base game. Downed raiders at an ordinary surface colony. Capacity examples use single beds and sleeping spots.",
      "references": [
        {
          "label": "RimWorld Wiki · capture, room rules, food, recruitment and prison breaks",
          "url": "https://rimworldwiki.com/wiki/Prisoner"
        },
        {
          "label": "RimWorld Wiki · immediate prisoner capacity",
          "url": "https://rimworldwiki.com/wiki/Sleeping_spot"
        },
        {
          "label": "RimWorld Wiki · room-wide bed designation and colors",
          "url": "https://rimworldwiki.com/wiki/Sleep_furniture"
        },
        {
          "label": "RimWorld Wiki · Hold open and prison breaks",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "RimWorld Wiki · warden and doctor assignments",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "RimWorld Wiki · cleaning and firefighting boundaries",
          "url": "https://rimworldwiki.com/wiki/Home_area"
        },
        {
          "label": "Ludeon Studios · PC 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "killboxes",
      "title": "Build a 9 × 12 Starter Killbox",
      "summary": "Fit a bent entrance, four firing positions and a clear retreat into a short section of perimeter. Building the whole example from scratch takes 215 stone blocks.",
      "facts": [
        "9 tiles wide",
        "12 rows deep",
        "39 stone walls",
        "4 barricades",
        "215 stone blocks"
      ],
      "sections": [
        {
          "h": "Choose the entrance first",
          "body": "<p>Pick a stretch of perimeter with space to move behind it. A killbox gives your shooters a prepared place to meet raiders who take an open approach. Some ordinary attackers will follow a route to a reachable colonist. Leave the approach open and watch where the group actually goes. If you shut the only entrance, attackers can spread out and start hitting walls.</p><p>Connect the two top corners below to the rest of your perimeter. Keep the bottom open to the colony. If you can walk in around either outside edge, an approaching group has another way in.</p>"
        },
        {
          "h": "A plan you can count tile by tile",
          "body": "<p>North is outside. Each character represents one tile. <strong>#</strong> marks a stone wall, <strong>B</strong> a stone barricade and <strong>S</strong> a suggested shooter position on open ground. A dot is empty ground.</p><pre class=\"layout-plan\" aria-label=\"Nine by twelve starter killbox, north at top\">#.#######\n#....####\n####.####\n#.......#\n#.......#\n#.......#\n#.......#\n#.......#\n#.......#\n#.BB.BB.#\n#.SS.SS.#\n#.......#</pre><p>Enter at column two of the top row, turn east along the second row and head south through column five. The bend cuts off a straight view from outside. Rows four through nine leave six open rows inside the chamber. Haul away chunks before a raid so attackers have fewer places to take cover.</p><p>On row ten, place two barricades on each side of the central lane. Stand directly behind them on row eleven. Leave row twelve clear so defenders can move back into the colony. The central gap is open all the way through. An attacker can follow it right up to the shooters.</p>"
        },
        {
          "h": "Budget the stone before starting",
          "body": "<table><thead><tr><th scope=\"col\">Part</th><th scope=\"col\">Tiles</th><th scope=\"col\">Stone blocks</th></tr></thead><tbody><tr><th scope=\"row\">Top three rows</th><td>8 + 5 + 8 = 21</td><td>105</td></tr><tr><th scope=\"row\">Two side walls below</th><td>9 × 2 = 18</td><td>90</td></tr><tr><th scope=\"row\">Barricades</th><td>4</td><td>20</td></tr><tr><th scope=\"row\">Total</th><td>43</td><td>215</td></tr></tbody></table><p>Each stone wall tile and stone barricade costs five blocks. Already have the eight wall tiles across the top in exactly those positions? Deduct 8 × 5 = 40 blocks, leaving <strong>175 blocks</strong>. Allow separately for the rest of the perimeter and any side doors.</p>"
        },
        {
          "h": "Know when to leave the line",
          "body": "<p>A barricade has <strong>55% base cover effectiveness</strong>. The angle of the shot and how close the attacker gets both matter. A shooter behind a barricade can still get hit, especially from the side. Raiders can climb over barricades, and the cover does little for a pawn facing melee or an explosion.</p><p>These four positions sit close together. Against explosives, spread out or choose a different line. If enemies are closing through the middle, pull the shooters back while the exit is still clear. Keep retreating colonists out of allied fire.</p>"
        },
        {
          "h": "Walk it before a raid",
          "body": "<ol><li>Trace the route from outside through both bends, down the middle and into the colony. Check for a closed door or a break elsewhere in the perimeter.</li><li>Draft a shooter to each intended position in turn. Check sight and weapon reach to the opening in row three. For a mixed squad, use the <a href=\"/guides/advanced-killbox-designs\">weapon range comparison</a>.</li><li>Pick an indoor rally point in case <a href=\"/combat/raid-types\">pods, sappers or breachers</a> bypass this entrance. Make sure everyone can reach it without walking back into the chamber.</li></ol>"
        }
      ],
      "related": [
        {
          "label": "Identify a raid",
          "href": "/combat/raid-types"
        },
        {
          "label": "Check weapon reach and plan a fallback",
          "href": "/guides/advanced-killbox-designs"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded base game. Illustrative layout for an open perimeter entrance.",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "RimWorld Wiki · Perimeter openings, cover and killbox entrances",
          "url": "https://rimworldwiki.com/wiki/Defense_structures"
        },
        {
          "label": "RimWorld Wiki · Wall cost per tile",
          "url": "https://rimworldwiki.com/wiki/Wall"
        },
        {
          "label": "RimWorld Wiki · Barricade cost and cover",
          "url": "https://rimworldwiki.com/wiki/Barricade"
        },
        {
          "label": "RimWorld Wiki · Cover angles, range and chunks",
          "url": "https://rimworldwiki.com/wiki/Cover"
        },
        {
          "label": "RimWorld Wiki · Doors, access and building costs",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "RimWorld Wiki · Spacing, friendly fire and fallback tactics",
          "url": "https://rimworldwiki.com/wiki/Defense_tactics"
        },
        {
          "label": "RimWorld Wiki · Raid strategies and arrival modes",
          "url": "https://rimworldwiki.com/wiki/Raider"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "storage-systems",
      "title": "How to Set Up Shelves and Stockpiles",
      "summary": "Keep rice close to the stove and send overflow to a second store. Size the shelves, set hauling priorities and check why a cook cannot use stored food.",
      "facts": [
        "Shelf · 6 stacks",
        "Small shelf · 3 stacks",
        "Rice · 75 per stack",
        "Complex furniture research"
      ],
      "sections": [
        {
          "h": "Set a destination for the next harvest",
          "body": "<p>Put a shelf inside the <a href=\"/base-building/freezer-design/\">freezer</a> near the kitchen entrance. Allow only rice and set its storage priority to <strong>Important</strong>. In a larger overflow stockpile, allow rice at <strong>Normal</strong> priority. Keep the aisle clear because walking over a shelf slows pawns down.</p><p>Colonists assigned to hauling can move rice from the overflow pile to the shelf when it has room. If you have yet to research Complex furniture, draw a stockpile zone near the kitchen instead and use the same priorities.</p>"
        },
        {
          "h": "Will 451 rice fit on one shelf?",
          "body": "<p>Rice stacks up to 75 units. A standard shelf covers two tiles and holds six stacks. A small shelf uses one tile and holds three. Assume empty shelves reserved for rice and combine partial stacks where possible.</p><ul><li><strong>225 rice</strong> fills three stacks on a small shelf.</li><li><strong>450 rice</strong> fills all six stacks on a standard shelf.</li><li><strong>451 rice</strong> needs a seventh stack. The last unit can go to your overflow pile. If you want all of it on shelves, add one small shelf.</li></ul><p>That pair of shelves holds nine stacks, or 675 rice. After storing 451 you have room for another 224. For a small surplus, decide whether you need to spend another tile on shelving.</p>"
        },
        {
          "h": "Why is a shelf empty?",
          "body": "<ol><li>Check that the shelf accepts the item. Shelves cannot hold stone chunks, so give them a separate dumping stockpile.</li><li>Check the priority of each destination. Two new shelves both start at Preferred. Raise the one you want filled first to Important.</li><li>If changing one shelf changes the other, check whether their settings are linked. Keep separate settings for destinations with different priorities.</li><li>Check that a colonist has hauling enabled and time to move the goods.</li></ol>"
        },
        {
          "h": "Why is the cook still waiting?",
          "body": "<p>If the shelf is full but the stove is idle, inspect the cooking bill. Check which ingredients it accepts and whether the shelf falls inside the ingredient radius. A shelf can be the hauler’s first choice and still sit beyond the cook’s search limit.</p><p>If the problem is food going bad, check temperature. Shelves protect items from deterioration, but rice can still rot in a warm room. Freezing stops spoilage. <a href=\"/guides/efficient-freezer-setups/\">Check the cooler and door layout</a> before adding another shelf.</p>"
        }
      ],
      "related": [
        {
          "label": "Build a freezer",
          "href": "/base-building/freezer-design/"
        },
        {
          "label": "Keep food during an outage",
          "href": "/farming/food-preservation/"
        },
        {
          "label": "Estimate winter supplies",
          "href": "/farming/winter-food-calculator/"
        },
        {
          "label": "Plan around fire",
          "href": "/base-building/fire-safety/"
        },
        {
          "label": "Check the kitchen route",
          "href": "/base-building/base-layout-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7 on PC, standard storage rules. The rice example assumes empty shelves, no stack size mods and no spoilage during hauling.",
      "references": [
        {
          "label": "Ludeon Studios on the release of RimWorld 1.7",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Stockpile filters, priorities and hauling",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "Shelf capacity, exclusions and linked settings",
          "url": "https://rimworldwiki.com/wiki/Shelf"
        },
        {
          "label": "Moving stone chunks to a dumping stockpile",
          "url": "https://rimworldwiki.com/wiki/Dumping_stockpile_zone"
        },
        {
          "label": "Small shelf capacity and research",
          "url": "https://rimworldwiki.com/wiki/Small_shelf"
        },
        {
          "label": "Rice stack limit and spoilage",
          "url": "https://rimworldwiki.com/wiki/Rice"
        },
        {
          "label": "Checks for a skipped production bill",
          "url": "https://rimworldwiki.com/wiki/Bill"
        },
        {
          "label": "How storage affects item hit points",
          "url": "https://rimworldwiki.com/wiki/Deterioration"
        },
        {
          "label": "How cold affects food spoilage",
          "url": "https://rimworldwiki.com/wiki/Temperature"
        }
      ]
    },
    {
      "category": "base-building",
      "id": "fire-safety",
      "title": "Fire Safety for Fields and Storerooms",
      "summary": "Check the Home area first if nobody fights a fire. Plan a two-tile firebreak around crops and place firefoam poppers where they can detect a spark.",
      "facts": [
        "Firebreak width · 2 tiles",
        "Concrete · 1 steel per tile",
        "Popper trigger radius · 3 tiles",
        "Foam burst radius · 10 tiles"
      ],
      "sections": [
        {
          "h": "Why is everyone ignoring a burning field?",
          "body": "<p>Open the Home area overlay and check the burning tiles themselves. A barn can be inside Home while the crops next to it are outside. Use Expand home area to mark the patch you want defended, then check that an available colonist can do Firefight work and has it enabled.</p><p>You can mark a separate patch around a distant field. Leave the intervening ground out if you want to limit where workers clean and fight fires. Check the <a href=\"/base-building/hospital-design/\">hospital floor</a> before clearing Home tiles indoors, because cleaning uses the same boundary.</p>"
        },
        {
          "h": "Measure a firebreak around an 8 × 6 field",
          "body": "<p>Embers can cross a single gap. For a two-tile strip of concrete on all four sides, mark a 12 × 10 rectangle and leave the central 8 × 6 plot unpaved. Subtract the 48 crop tiles from the 120 tiles in the rectangle. The border takes <strong>72 concrete tiles and 72 steel</strong>, including the corners.</p><p>Concrete requires Stonecutting research. Keep wood and other flammable supplies off the strip. The clear strip blocks embers crossing from outside, but lightning can start a fire inside the plot.</p>"
        },
        {
          "h": "Put the trigger close to the stockpile",
          "body": "<p>A firefoam popper responds to fire within three tiles. The foam can reach ten tiles after a short delay, and walls block its spread. A fire five tiles away in an open room can be within reach of the spray and still be too far away to trigger the device. You can trigger it manually.</p><p>For two storerooms divided by a solid wall, plan a popper beside the vulnerable stock in each room. After Firefoam research, two cost 150 steel and two components in total. Each device works once. Check for a replacement after a burst.</p>"
        },
        {
          "h": "Check for a second hazard indoors",
          "body": "<p>Stone walls resist fire, but a burning room can still get hot enough to incapacitate a firefighter. Check the temperature before sending anyone inside. After you repair a fire-damaged <a href=\"/base-building/prison-design/\">prison cell</a>, check for wall gaps and a door that no longer closes before moving prisoners back in.</p><p>For a critical power run, consider <a href=\"/power/power-grid-design/\">hidden conduits</a>. They cost two steel per tile and cannot short circuit. Check the rest of the run for ordinary conduit sections that still can.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan a clean ward",
          "href": "/base-building/hospital-design/"
        },
        {
          "label": "Check a cell door",
          "href": "/base-building/prison-design/"
        },
        {
          "label": "Plan overnight power",
          "href": "/power/power-grid-design/"
        },
        {
          "label": "Protect cold storage",
          "href": "/base-building/freezer-design/"
        },
        {
          "label": "Plan the next field",
          "href": "/farming/crop-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld PC 1.7 · Unmodded base game. The field dimensions and two-room layout are worked examples.",
      "references": [
        {
          "label": "RimWorld Wiki · embers, firebreaks, lightning and indoor heat",
          "url": "https://rimworldwiki.com/wiki/Fire"
        },
        {
          "label": "RimWorld Wiki · boundaries for firefighting and cleaning",
          "url": "https://rimworldwiki.com/wiki/Home_area"
        },
        {
          "label": "RimWorld Wiki · Firefight assignment",
          "url": "https://rimworldwiki.com/wiki/Work"
        },
        {
          "label": "RimWorld Wiki · research, steel and flammability",
          "url": "https://rimworldwiki.com/wiki/Concrete"
        },
        {
          "label": "RimWorld Wiki · trigger, foam reach, obstructions and cost",
          "url": "https://rimworldwiki.com/wiki/Firefoam_popper"
        },
        {
          "label": "RimWorld Wiki · steel cost and circuit protection",
          "url": "https://rimworldwiki.com/wiki/Hidden_conduit"
        },
        {
          "label": "RimWorld Wiki · held-open doors",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "RimWorld Wiki · cell enclosures",
          "url": "https://rimworldwiki.com/wiki/Prisoner"
        },
        {
          "label": "Ludeon Studios · PC 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "id": "combat-basics",
      "category": "combat",
      "title": "Combat Basics",
      "summary": "Draft your defenders, find cover facing the attack and pick the place you will retreat to before the first shot.",
      "facts": [
        "Drafting",
        "Line of fire",
        "Adjacent cover",
        "Fire at will",
        "Withdrawal"
      ],
      "sections": [
        {
          "h": "Pause and trace the approach",
          "body": "<p>Read the raid letter and locate the attackers. Check whether they are coming down the path you expect. Find anyone working outside who might cross that path on the way home. Bring those colonists back by a safer route while there is room.</p><p>For a group already inside your perimeter, start with the nearest defensible room. A distant firing line is little help if reaching it means walking through the attack.</p>"
        },
        {
          "h": "Place one shooter at a time",
          "body": "<p>Select a colonist, draft them and right-click a position on the map. Check the weapon and the direction of incoming fire. Put the shooter directly beside a sandbag with the bag between them and the attacker, or next to the end of a wall where they can lean out.</p><p>Consider a raider approaching from the east. A sandbag immediately west of your shooter is on the wrong side. If the raider circles north, reassess the angle before assuming your eastern cover still helps.</p>"
        },
        {
          "h": "Why is my shooter doing nothing?",
          "body": "<p>Check that the colonist is drafted, has a ranged weapon and has Fire at Will enabled for automatic attacks. Check range, then trace the shot. A solid wall across the lane can block fire even when the target is close.</p><p>If a hostile pawn has closed into melee, your shooter may be fighting with the weapon up close. Bring a melee defender to help rather than sending the rest of the firing line into the same crowd.</p>"
        },
        {
          "h": "Practice a fallback",
          "body": "<p>Pick a second piece of cover before committing to the first. Trace a path to it that stays clear of the attackers. My cue to move is when an enemy is about to turn the corner and threaten that path. A position you abandon can become cover for the enemy, so check their new angle too.</p><p>After the immediate threat passes, undraft the defenders you no longer need. Drafted colonists can stay at their posts while their needs go unattended.</p>"
        }
      ],
      "related": [
        {
          "label": "Read a raid letter",
          "href": "/combat/raid-types"
        },
        {
          "label": "Hold an entrance",
          "href": "/combat/melee-combat"
        },
        {
          "label": "Ranged combat",
          "href": "/combat/ranged-combat"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Base game colony defense against ordinary ground attackers. Community references, with suggested drills. Excludes combat overhaul mods and special abilities.",
      "references": [
        {
          "label": "Draft orders, automatic fire and needs",
          "url": "https://rimworldwiki.com/wiki/Drafting"
        },
        {
          "label": "Cover, adjacent attacks, fallback positions and lines of fire",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "Adjacent low cover and shooting around walls",
          "url": "https://rimworldwiki.com/wiki/Cover"
        }
      ]
    },
    {
      "id": "melee-combat",
      "category": "combat",
      "title": "Melee Combat",
      "summary": "For a one-tile doorway, keep the opening clear and line up your melee fighters just inside the room. Make the attacker step into the narrow tile.",
      "facts": [
        "Melee blocking",
        "Doorway position",
        "Diagonal contact",
        "Relief fighter",
        "Second entrance"
      ],
      "sections": [
        {
          "h": "Build the formation from the doorway",
          "body": "<p>Picture an enemy coming south down a narrow passage. The door is open and your room lies to its south. Pause and draft the defenders. Leave the doorway empty, then assign three separate positions in the row immediately below it.</p><p>Put one fighter directly south of the opening, one southwest and one southeast. The middle fighter faces the doorway across an edge. The other two touch its corners. This lets all three threaten the same enemy standing in the opening.</p>"
        },
        {
          "h": "Why the front tile matters",
          "body": "<p>If your lead pawn steps north into the doorway, the next enemy can stand farther up the passage. The flanking fighters are then too far back to strike that enemy. Check where the contact is happening before ordering another attack.</p><p>With only two fighters, keep the center and one side occupied. Watch the empty side and plan where to withdraw if an enemy slips through. Three defenders against one contact is a positioning opportunity, never a guaranteed win.</p>"
        },
        {
          "h": "Choose who stands there",
          "body": "<p>Prefer a healthy fighter with a dedicated melee weapon for the central position. A nearby gunner can fight up close but loses the opportunity to keep shooting while engaged. Hold a spare fighter behind the line if you have one.</p><p>When a defender is injured, pause. Identify an open route out and a replacement who can reach the same tile. If the swap would leave a clear path to your shooters, pull back together to another entrance instead.</p>"
        },
        {
          "h": "When to leave the doorway",
          "body": "<p>Check for a second approach, especially if another group is moving around the building. If enemies arrive from behind, the wall no longer funnels them all into the same tile. If they stay outside and shoot through the opening, break their line of sight and make them approach a different corner.</p><p>For a practice run, move the pawns into position in an empty building. Select each defender in turn and check whether the doorway is adjacent and the tile behind them is free for a retreat.</p>"
        }
      ],
      "related": [
        {
          "label": "Drafting and cover",
          "href": "/combat/combat-basics"
        },
        {
          "label": "Check for breach raids",
          "href": "/combat/raid-types"
        },
        {
          "label": "Armor guide",
          "href": "/combat/armor-guide"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Base game colony defense against ordinary ground attackers. Community references, with suggested drills. Excludes combat overhaul mods and special abilities.",
      "references": [
        {
          "label": "Melee contact, gun users in melee and three-person door block",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "Melee blocking outside a choke and rotating defenders",
          "url": "https://rimworldwiki.com/wiki/Defense_tactics"
        },
        {
          "label": "Precise positioning of drafted colonists",
          "url": "https://rimworldwiki.com/wiki/Drafting"
        }
      ]
    },
    {
      "category": "combat",
      "id": "ranged-combat",
      "title": "Ranged Combat",
      "summary": "Choose a firing position by looking from the target back toward your shooter. Put cover between them, keep the target visible and decide where to retreat before firing.",
      "facts": [
        "Use corners for narrow approaches.",
        "Keep a second line behind the first.",
        "Leave room to retreat before melee."
      ],
      "sections": [
        {
          "h": "Match the weapon to the opening",
          "body": "<p>Give a sniper rifle to someone watching a long, open approach. Its slow single shots are a poor fit for a fight that starts at the door. For a lane that bends around buildings, use an assault rifle where its three-shot bursts can keep working as enemies close.</p>"
        },
        {
          "h": "Test the firing angle",
          "body": "<p>Draft a shooter and position them adjacent to a wall corner. They can lean out from the edge, but a solid wall across the lane blocks fire. If enemies can approach from either side, use a barricade or sandbags for a wider field of fire. Recheck the angle when an enemy moves around your flank.</p>"
        },
        {
          "h": "Concentrate fire, then fall back",
          "body": "<p>For example, if one enemy is rushing the corner while a second hangs back, assign shooters with a clear view to the runner. Move the exposed shooter behind the second line while the others cover that approach. Once tied up in melee, that shooter cannot keep firing. Avoid placing the fallback so the enemy can use your abandoned cover against you.</p>"
        }
      ],
      "related": [
        {
          "label": "Armor Guide",
          "href": "/combat/armor-guide/"
        },
        {
          "label": "Hold a doorway",
          "href": "/combat/melee-combat/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – draft orders, firing and melee",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – corners and barricades",
          "url": "https://rimworldwiki.com/wiki/Cover"
        },
        {
          "label": "RimWorld Wiki – long-range shots",
          "url": "https://rimworldwiki.com/wiki/Sniper_rifle"
        },
        {
          "label": "RimWorld Wiki – burst fire",
          "url": "https://rimworldwiki.com/wiki/Assault_rifle"
        }
      ]
    },
    {
      "category": "combat",
      "id": "raid-types",
      "title": "Raid Types and Where to Defend",
      "summary": "Pause and check where the attackers landed, then read what they plan to do. A pod landing in the yard and a siege outside the walls need different rally points.",
      "facts": [
        "Arrival and intent differ",
        "Sappers can tunnel",
        "Breachers break walls",
        "Sieges can turn into assaults",
        "Check every group"
      ],
      "sections": [
        {
          "h": "Find the fight before drafting everyone",
          "body": "<p>Open the raid letter and locate the attackers. Look for a second group, check where your outdoor workers are, then follow the shortest open routes back to shelter. If enemies have already landed inside, send those workers to a safe building on their side of the map. The dining room may be exactly where the fight is starting.</p><p>The letter can describe both <strong>how the raid arrived</strong> and <strong>what the raiders intend to do</strong>. Use the first to choose a safe route for each colonist. Use the second to decide where to send the defenders.</p>"
        },
        {
          "h": "Match the response to the raid letter",
          "body": "<ul><li><strong>Immediate attack.</strong> Recall anyone still in the approach. If the group is following an open entrance, take cover facing it.</li><li><strong>Preparing nearby.</strong> Use the pause in their advance to bring workers home and position slower fighters. Watch for movement before sending anyone out again.</li><li><strong>Unusually clever tactics.</strong> Check the route that avoids your turrets. Some attacks try to stay outside their field of fire when an alternative exists.</li><li><strong>Sappers or breachers.</strong> Watch which wall or rock face the lead attackers approach. Move the nearest residents away from that section.</li><li><strong>Siege.</strong> Locate the mortar site. Move vulnerable colonists to shelter while you decide whether you can disrupt the camp.</li></ul><p>If the raid has several groups, check each one before releasing the defenders. One group can flee while another keeps attacking.</p>"
        },
        {
          "h": "Spot the difference between digging and breaching",
          "body": "<p><strong>Sappers</strong> can dig or blast a route through obstacles. Look for a miner at a rock face beside the colony. If one digger falls, another can take over. Keep watching the tunnel.</p><p><strong>Breachers</strong> bring tools suited to breaking walls. Look for breach axes among tribals, grenades among pirates or a termite with a thump cannon among mechanoids. Give that section of wall room. A group packed against it risks several injuries from one blast.</p><p>Both can make a new entrance. If the work is happening behind your <a href=\"/base-building/killboxes\">main firing line</a>, choose <a href=\"/guides/advanced-killbox-designs\">a second position</a> with a view of the likely opening.</p>"
        },
        {
          "h": "Check the center, the shoreline and the mortar camp",
          "body": "<p>Pods can land among the buildings or scatter across the map. Check separate rooms for trapped workers before treating the first landing as the entire raid. Some mechanoids can also emerge from water. A river inside your wall is another approach to inspect.</p><p>During a siege, a wall alone cannot stop shells. Tiles marked <strong>Overhead mountain</strong> provide protection against mortar shells. A constructed roof does not. If you have no protected space, consider spreading out and approaching the mortar camp from cover. Keep a route home. The attackers can abandon their mortars and advance on foot.</p>"
        },
        {
          "h": "Example with two groups and one gate",
          "body": "<p>Imagine two groups approaching on foot. One is entering the north gate while the other is passing a woodcutter west of the base. Before drafting everyone to the north, check which side of the second group the woodcutter is on. A direct order to go home might send them through the raiders.</p><p>If the western door is clear, bring the woodcutter through it and let it close. Otherwise, look for a separate shelter with a safe approach. Watch where the western group goes next. Even if the first attackers flee, the woodcutter may need to stay put.</p>"
        }
      ],
      "related": [
        {
          "label": "Build a starter killbox",
          "href": "/base-building/killboxes"
        },
        {
          "label": "When enemies bypass the entrance",
          "href": "/guides/advanced-killbox-designs"
        },
        {
          "label": "Plan the first week",
          "href": "/getting-started/first-week-survival"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded colony raids on the home map. Selected tactics, excluding quest-specific encounters.",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Ludeon Studios · How breach raids work",
          "url": "https://ludeon.com/blog/2021/07/announcing-update-1-3-and-the-ideology-expansion/"
        },
        {
          "label": "RimWorld Wiki · Raid strategies and arrival modes",
          "url": "https://rimworldwiki.com/wiki/Raider"
        },
        {
          "label": "RimWorld Wiki · Termites and the thump cannon",
          "url": "https://rimworldwiki.com/wiki/Termite"
        },
        {
          "label": "RimWorld Wiki · Mortar fire and overhead mountain",
          "url": "https://rimworldwiki.com/wiki/Mortar"
        },
        {
          "label": "RimWorld Wiki · Perimeter openings, cover and killbox entrances",
          "url": "https://rimworldwiki.com/wiki/Defense_structures"
        },
        {
          "label": "RimWorld Wiki · Spacing, friendly fire and fallback tactics",
          "url": "https://rimworldwiki.com/wiki/Defense_tactics"
        },
        {
          "label": "RimWorld Wiki · Doors, access and building costs",
          "url": "https://rimworldwiki.com/wiki/Door"
        }
      ]
    },
    {
      "category": "combat",
      "id": "mechanoids",
      "title": "Mechanoids",
      "summary": "Stop the scyther before it reaches your shooters. Check the pikeman’s firing lane before moving an EMP launcher forward. Its needle gun reaches 21 tiles farther than the launcher.",
      "facts": [
        "Scyther closes to melee",
        "Lancer carries a charge lance",
        "Pikeman carries a needle gun"
      ],
      "sections": [
        {
          "h": "Which threat needs attention first?",
          "body": "<p>Pause and check the distance to each mechanoid. A scyther near your firing line can force a gunner into melee and prevent that pawn from firing. If the ranged enemies are still behind a wall, use that time to focus on the scyther.</p><p>Change your plan if the scyther is isolated and a lancer already has a shot at an exposed colonist. Move that colonist behind a wall first. A charge lance fires slowly but a single hit can destroy a limb. Avoid sending a melee fighter across open ground just because lancers and pikemen are weaker up close.</p>"
        },
        {
          "h": "Check the lane before committing an EMP launcher",
          "body": "<p>Assume a clear, straight row of tiles. Measure from the shooter to the target tile. The table compares direct targeting range only. It ignores blast radius, scatter, cover and hit chance.</p><table><thead><tr><th>Weapon</th><th>Range</th><th>At 38 tiles</th></tr></thead><tbody><tr><td>Pikeman needle gun</td><td>44.9</td><td>In range</td></tr><tr><td>Lancer charge lance</td><td>32.9</td><td>Out</td></tr><tr><td>EMP launcher</td><td>23.9</td><td>Out</td></tr></tbody></table><p>At 30 tiles both enemy guns can reach your launcher while the launcher still cannot target either shooter directly. If you can break the line of sight at a corner, let them close to 23 tiles or less before exposing the launcher. Check for a scyther coming around that same corner.</p>"
        },
        {
          "h": "Spend the stun window",
          "body": "<p>A Normal EMP launcher hit deals 50 EMP damage and stuns a susceptible mechanoid for 25 seconds at normal game speed. It deals no physical damage. Have other shooters ready to attack during the stun and keep friendly shield belts out of the blast.</p><p>Adaptation starts when the stun lands. It lasts 2,200 ticks, about 36.67 seconds. That leaves roughly 11.67 seconds after this stun ends when the target can act but still resists another EMP stun. Check for the Adapted status before firing again. If another mechanoid is closing and has no immunity, switch targets.</p>"
        }
      ],
      "related": [
        {
          "label": "Melee combat",
          "href": "/combat/melee-combat"
        },
        {
          "label": "Ranged combat",
          "href": "/combat/ranged-combat"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7, unmodded combat against hostile scythers, lancers and pikemen. Normal quality EMP launcher. Distances are hypothetical and times use 1× speed.",
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Scyther",
          "label": "Scyther melee pressure"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Lancer",
          "label": "Lancer weapon and injury risk"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Pikeman",
          "label": "Pikeman weapon and close combat"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Charge_lance",
          "label": "Charge lance range"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Needle_gun",
          "label": "Needle gun range"
        },
        {
          "url": "https://rimworldwiki.com/wiki/EMP_launcher",
          "label": "EMP range, stun duration and adaptation"
        }
      ]
    },
    {
      "category": "combat",
      "id": "armor-guide",
      "title": "Armor Guide",
      "summary": "Start with the body part you need to protect. A strong vest can save a torso and still leave a shooter’s arms exposed. Compare the actual gear in your stockpile, including its quality.",
      "facts": [
        "Check the helmet separately.",
        "Read Sharp, Blunt and Heat independently.",
        "Each covering layer gets its own check."
      ],
      "sections": [
        {
          "h": "Spend the first upgrade on a gap",
          "body": "<p>A flak vest protects the torso and neck against threats such as bullets but leaves limbs uncovered. Pair it with suitable outerwear and check head protection separately. A flak helmet covers the head and ears. The marine helmet also lists the eyes, nose and jaw.</p>"
        },
        {
          "h": "When to move into power armor",
          "body": "<p>Recon armor adds arm and leg coverage. It occupies both middle and outer layers, so compare it against the vest and outer garment together. At comparable quality, marine armor improves protection over recon at a movement cost. Royalty adds cataphract armor for heavier protection with a mobility penalty.</p><p>For a doorway defender who can hold position, I’d prioritize coverage. For a rescuer who has to cross a field, check the movement cost before handing over the heaviest suit.</p>"
        },
        {
          "h": "Read penetration as a subtraction",
          "body": "<p>Imagine a covered spot with 100% Sharp armor facing a sharp hit with 30% penetration. The effective rating is 70%. On a 0–100 roll, 20 deflects it, 50 halves it and 90 gets through. Remaining damage can face another covering layer. Adding the two armor ratings together would give the wrong answer.</p>"
        }
      ],
      "related": [
        {
          "label": "Ranged Combat",
          "href": "/combat/ranged-combat/"
        },
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC, unmodded combat. Cataphract equipment requires Royalty. Hypothetical single-hit example.",
      "references": [
        {
          "label": "RimWorld Wiki – vest coverage",
          "url": "https://rimworldwiki.com/wiki/Flak_vest"
        },
        {
          "label": "RimWorld Wiki – helmet comparison",
          "url": "https://rimworldwiki.com/wiki/Armor"
        },
        {
          "label": "RimWorld Wiki – vest and outerwear comparison",
          "url": "https://rimworldwiki.com/wiki/Recon_armor"
        },
        {
          "label": "RimWorld Wiki – protection and quality",
          "url": "https://rimworldwiki.com/wiki/Marine_armor"
        },
        {
          "label": "RimWorld Wiki – Royalty heavy armor",
          "url": "https://rimworldwiki.com/wiki/Cataphract_armor"
        },
        {
          "label": "RimWorld Wiki – penetration and armor rolls",
          "url": "https://rimworldwiki.com/wiki/Damage"
        }
      ]
    },
    {
      "category": "combat",
      "id": "weapon-tier-list",
      "title": "Weapon Tier List",
      "summary": "When components are scarce, give every shooter a useful weapon before upgrading your best one. For a colony making its own guns, I rank the heavy SMG first for cheap indoor defense and the assault rifle first for an outdoor line.",
      "facts": [
        "Ranked by crafting priority.",
        "Use the machining table for the first three options.",
        "Reserve advanced components for a specific upgrade."
      ],
      "sections": [
        {
          "h": "S tier for the first production run",
          "body": "<p>After Gunsmithing, a <strong>bolt-action rifle</strong> takes 60 steel, three components and Crafting 5. It fires slowly but reaches 36.9 tiles. Give the first one to a defender watching an open field.</p><p>After Gas operation, a <strong>heavy SMG</strong> costs 75 steel and four components at Crafting 5. I prefer its three-shot burst for closer defenses. Its 22.9-tile reach matters when deciding whether to make a second one.</p>"
        },
        {
          "h": "S tier for the main line",
          "body": "<p>After Precision rifling, an <strong>assault rifle</strong> costs 60 steel and seven components at Crafting 6. Its 30.9-tile reach and bursts make it my default once the colony can supply the parts.</p><p>Consider two new defenders and a stock of seven components. A bolt-action rifle and heavy SMG need all seven and 135 steel. One assault rifle spends the same components but only 60 steel. Make the pair if both defenders lack guns and you have enough steel. Make the rifle if you already have a spare gun and need another long firing lane covered.</p>"
        },
        {
          "h": "A tier for selective replacement",
          "body": "<p>A <strong>charge rifle</strong> moves production to the fabrication bench after Pulse charged munitions. Each needs Crafting 7, 50 plasteel and two advanced components. Its armor penetration makes it a good upgrade against protected targets, but the shorter reach means I would keep assault rifles on open ground.</p>"
        },
        {
          "h": "B tier for mass production, S for one corner",
          "body": "<p>A <strong>chain shotgun</strong> has strong close-range damage per second, but the 12.9-tile limit means no damage at all while an enemy stays beyond it. Build one for a planned short approach. Check the quality on existing guns first. Better quality can improve accuracy, and masterwork weapons also gain damage and penetration.</p>"
        }
      ],
      "related": [
        {
          "label": "Best Weapons Tier List",
          "href": "/guides/best-weapons-tier-list/"
        },
        {
          "label": "Check research prerequisites",
          "href": "/research/research-tree/"
        },
        {
          "label": "Plan a firing line",
          "href": "/combat/ranged-combat/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld PC, unmodded core weapons at normal quality unless stated. Priorities for a colony crafting from scratch with the required workstations.",
      "references": [
        {
          "label": "RimWorld Wiki – long-range starter",
          "url": "https://rimworldwiki.com/wiki/Bolt-action_rifle"
        },
        {
          "label": "RimWorld Wiki – short-range production option",
          "url": "https://rimworldwiki.com/wiki/Heavy_SMG"
        },
        {
          "label": "RimWorld Wiki – general rifle",
          "url": "https://rimworldwiki.com/wiki/Assault_rifle"
        },
        {
          "label": "RimWorld Wiki – armor penetration and production",
          "url": "https://rimworldwiki.com/wiki/Charge_rifle"
        },
        {
          "label": "RimWorld Wiki – short-range burst role",
          "url": "https://rimworldwiki.com/wiki/Chain_shotgun"
        },
        {
          "label": "RimWorld Wiki – how item quality changes weapons",
          "url": "https://rimworldwiki.com/wiki/Quality"
        }
      ]
    },
    {
      "category": "combat",
      "id": "turrets",
      "title": "Turrets",
      "summary": "Place the turret by measuring the nearest point an enemy can reach unseen. An autocannon can cover the far end of a corridor and still fail to shoot a raider who appears eight tiles away.",
      "facts": [
        "Mini-turret draws 80 W.",
        "Autocannon and uranium slug turrets each draw 150 W.",
        "Keep colonists clear of both crossfire and explosions."
      ],
      "sections": [
        {
          "h": "Choose a firing lane",
          "body": "<p>A mini-turret reaches 28.9 tiles. Try one where a bend forces enemies to come close. An autocannon covers out to 32.9 tiles but cannot hit inside 8.9. The uranium slug turret reaches 45.9 tiles and is suited to armored targets, but has an 11.9-tile blind radius.</p><p>For the two large turrets, measure from the lower-left tile. At ten tiles an autocannon can fire and the slug turret cannot. At 40 tiles only the slug turret reaches. Check the line of sight and put a second firing position where it can cover the blind area without pointing through your defenders.</p>"
        },
        {
          "h": "Leave space for a failure",
          "body": "<p>A turret badly damaged in battle may hiss and spark before exploding. Keep the fallback position clear of a 3.9-tile blast radius around a mini-turret and 5.9 tiles from the lower-left tile of either large turret. A wall inside the blast can suffer heavy damage. Avoid clustering several turrets against the same doorway.</p>"
        },
        {
          "h": "Budget for the next raid",
          "body": "<p>Two minis plus one autocannon draw <strong>310 W</strong>. For a full reload of each at default settings, reserve 80 steel per mini after 60 rounds and 180 steel for the autocannon after 90 rounds. That is 340 steel if all three need service. A slug turret uses 60 uranium after 30 shots instead.</p>"
        },
        {
          "h": "Why a loaded turret stays silent",
          "body": "<p>Check power, ammunition and the target’s distance. Blind smoke can block targeting and EMP can disable the turret temporarily. Manhunting animals count as enemies, but a predator hunting a colonist for food does not trigger the same automatic response. Keep a drafted defender available.</p>"
        }
      ],
      "related": [
        {
          "label": "Best Weapons Tier List",
          "href": "/guides/best-weapons-tier-list/"
        },
        {
          "label": "Check grid capacity",
          "href": "/power/power-grid-design/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Base-game RimWorld PC turrets, default reload settings and straight unobstructed firing lanes.",
      "references": [
        {
          "label": "RimWorld Wiki – automated defense types",
          "url": "https://rimworldwiki.com/wiki/Turret"
        },
        {
          "label": "RimWorld Wiki – close coverage and maintenance",
          "url": "https://rimworldwiki.com/wiki/Mini-turret"
        },
        {
          "label": "RimWorld Wiki – autocannon limits",
          "url": "https://rimworldwiki.com/wiki/Autocannon_turret"
        },
        {
          "label": "RimWorld Wiki – slug range and ammunition",
          "url": "https://rimworldwiki.com/wiki/Uranium_slug_turret"
        }
      ]
    },
    {
      "category": "research",
      "id": "research-tree",
      "title": "Research Tree",
      "summary": "Select the thing you want to build and trace its prerequisites backward. If you already know the technology, check whether the selected project needs a different bench or an extra unlock.",
      "facts": [
        "A project switch preserves progress.",
        "Researchers share the selected project.",
        "Starting faction changes research cost."
      ],
      "sections": [
        {
          "h": "Solve an early power problem",
          "body": "<p>For a wind-powered colony losing electricity during lulls, follow Electricity to Battery. Both can be researched at a simple bench. If Electricity is already known, Battery alone costs New Arrivals 400 research points against 800 for New Tribes. That gap changes how much work you can expect to finish before expanding.</p>"
        },
        {
          "h": "Plan the jump to advanced manufacturing",
          "body": "<p>If you want to manufacture components, work backward from Fabrication. It needs Multi-analyzer research and a hi-tech bench linked to the built analyzer. Microelectronics unlocks the hi-tech bench. Once the bench is running, check the Multi-analyzer project for any outstanding prerequisites. Reserve space for the analyzer before filling the lab with benches.</p>"
        },
        {
          "h": "When clicking the project is not enough",
          "body": "<p>Confirm someone is assigned Research and can reach an eligible bench. A second researcher at a second bench contributes to the same project. You can switch projects without erasing completed work. With expansions enabled, look for a missing techprint on certain Royalty projects or a mechanoid chip on certain Biotech projects. Another desk cannot satisfy an item requirement.</p>"
        }
      ],
      "related": [
        {
          "label": "Research Bench Types",
          "href": "/research/research-benches/"
        },
        {
          "label": "Wind Turbines",
          "href": "/power/wind-turbines/"
        },
        {
          "label": "Biotech DLC Guide",
          "href": "/dlc/biotech/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded PC research. Core projects, plus specific Royalty and Biotech unlock examples.",
      "references": [
        {
          "label": "RimWorld Wiki – project costs, dependencies and unlocks",
          "url": "https://rimworldwiki.com/wiki/Research"
        },
        {
          "label": "RimWorld Wiki – assignment and limits",
          "url": "https://rimworldwiki.com/wiki/Simple_research_bench"
        },
        {
          "label": "RimWorld Wiki – upgrade and power",
          "url": "https://rimworldwiki.com/wiki/Hi-tech_research_bench"
        },
        {
          "label": "RimWorld Wiki – distance and shared links",
          "url": "https://rimworldwiki.com/wiki/Multi-analyzer"
        },
        {
          "label": "RimWorld Wiki – storage during generation gaps",
          "url": "https://rimworldwiki.com/wiki/Power"
        }
      ]
    },
    {
      "category": "research",
      "id": "best-research-order",
      "title": "Best Research Order",
      "summary": "Choose Battery for a shortfall after the wind dies, Geothermal power for a steady supply from a geyser, or Microelectronics when your grid can support a better research bench.",
      "facts": [
        "Electricity researched",
        "Industrial start",
        "Battery · 400 points",
        "Microelectronics · 3,000 points",
        "Geothermal power · 3,200 points"
      ],
      "sections": [
        {
          "h": "A freezer that loses power overnight",
          "body": "<p>Watch the grid while the wind is blowing. If you see spare generation during the day but your cooler cuts out in a lull, start with <strong>Battery</strong>. Build one under a roof and let it charge from the surplus. A new battery starts empty. If the grid never produces spare power, adding storage alone cannot fix the shortage.</p>"
        },
        {
          "h": "A geyser and eight components",
          "body": "<p>Suppose you have exactly eight components, enough steel, a builder with Construction 8 and a steam geyser you can reach. A geothermal generator needs 340 steel and eight components. A battery needs 70 steel and two components.</p><p>Building the battery first leaves six components, two short of the generator. Both buildings together take 410 steel and ten components before any wiring. If demand exceeds supply all day, I would save the eight components and research <strong>Geothermal power</strong> first. Researching Battery alone spends no building materials.</p>"
        },
        {
          "h": "A working grid and a busy researcher",
          "body": "<p>If power is reliable, check the next project you want. When it needs a hi-tech research bench, prioritize <strong>Microelectronics</strong>. That unlocks the bench and the comms console. The bench itself takes ten components as well as other materials and needs power. Keep the simple bench available for eligible work while you collect supplies.</p>"
        },
        {
          "h": "What does a detour cost?",
          "body": "<p>With Electricity complete, all three projects can use a simple bench. At the industrial costs shown here, Battery followed by Geothermal power takes 400 + 3,200 = 3,600 research points. Starting directly on Geothermal power gets you its unlock 400 points sooner.</p><p>If your needs change after 150 points of Battery, switch projects. The 150 points stay invested in Battery. They leave 250 to finish it later and do not reduce the cost of Geothermal power.</p>"
        }
      ],
      "related": [
        {
          "label": "Research Tree",
          "href": "/research/research-tree"
        },
        {
          "label": "Research Benches",
          "href": "/research/research-benches"
        },
        {
          "label": "Power Grid Design",
          "href": "/power/power-grid-design"
        },
        {
          "label": "Hospital Design",
          "href": "/base-building/hospital-design"
        },
        {
          "label": "Wealth Control Guide",
          "href": "/guides/wealth-control-guide"
        },
        {
          "label": "Beginner Guide",
          "href": "/getting-started/beginner-guide"
        }
      ],
      "lastUpdated": "2026-12-30",
      "scope": "RimWorld 1.7 on PC · Unmodded industrial start with Electricity and a simple research bench",
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Research",
          "label": "Industrial project costs, prerequisites and saved progress"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Battery",
          "label": "Construction, roofing and charging"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Geothermal_generator",
          "label": "Geyser, materials and construction skill"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Hi-tech_research_bench",
          "label": "Bench requirements and power"
        }
      ]
    },
    {
      "category": "research",
      "id": "research-benches",
      "title": "Research Bench Types",
      "summary": "Keep a simple bench for early projects. Upgrade when the project requires hi-tech equipment or your researcher has enough uninterrupted work to justify a powered bench.",
      "facts": [
        "Simple base factor 75%",
        "Hi-tech base factor 100%",
        "One analyzer can serve several desks."
      ],
      "sections": [
        {
          "h": "Choose a bench for the next project",
          "body": "<p>A simple bench can take you through Microelectronics. Assign Research and select a project before diagnosing a silent desk. If you have two available researchers and an eligible early project, a second simple bench lets both work on it. A second desk alone does nothing for a lone researcher.</p>"
        },
        {
          "h": "Decide whether speed justifies the power",
          "body": "<p>With the same researcher and other modifiers equal, going from a 75% base factor to 100% yields <strong>one third more progress per hour</strong>. The same work takes three quarters of the original time. Clean the room before comparing speeds, since cleanliness changes the multiplier. The hi-tech bench draws 250 W and stops without power.</p>"
        },
        {
          "h": "Place the analyzer once",
          "body": "<p>A multi-analyzer links to hi-tech benches within eight tiles measured center to center. Put it between desks and confirm each link. A simple bench cannot use it, and a second analyzer will not stack on the same desk. Budget 200 W for the analyzer. A pair of hi-tech desks sharing one therefore needs 700 W before lights or other loads.</p>"
        }
      ],
      "related": [
        {
          "label": "Research Tree",
          "href": "/research/research-tree/"
        },
        {
          "label": "Solar Power",
          "href": "/power/solar-power/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – assignment and limits",
          "url": "https://rimworldwiki.com/wiki/Simple_research_bench"
        },
        {
          "label": "RimWorld Wiki – upgrade and power",
          "url": "https://rimworldwiki.com/wiki/Hi-tech_research_bench"
        },
        {
          "label": "RimWorld Wiki – distance and shared links",
          "url": "https://rimworldwiki.com/wiki/Multi-analyzer"
        },
        {
          "label": "RimWorld Wiki – base rates and room cleanliness",
          "url": "https://rimworldwiki.com/wiki/Research_Speed_Factor"
        }
      ]
    },
    {
      "category": "power",
      "id": "power-basics",
      "title": "Power Basics",
      "summary": "When a stove goes dark, check where its cable ends before you build a generator. One bad connection can strand the stove while the rest of the colony has power to spare.",
      "facts": [
        "Reconnect",
        "Six-tile reach",
        "Stored energy",
        "Hidden conduits",
        "Reserve switch"
      ],
      "sections": [
        {
          "h": "Only one appliance is dark",
          "body": "<p>Suppose you built a kitchen beside a powered workshop. The stove and the workbench almost touch, but the cable stops at the bench. Appliances can draw from a line without extending it. Look for a conduit, generator or battery within six tiles of the stove. Use Reconnect to try another connection if a nearby piece of spare conduit leads nowhere.</p><p>If you need a longer line, build each segment against the next all the way back to the source. The six-tile allowance applies to the appliance connection. Leaving even a single empty tile between two straight runs breaks that route.</p>"
        },
        {
          "h": "The whole network runs short",
          "body": "<p>Compare demand with production while everyone is working. An idle machine can still draw power. Switch off a low-priority load and watch the balance. If that fixes the deficit, decide whether its job can wait or the colony needs another generator.</p><p>A charged battery covers a deficit automatically. It cannot recover until the grid has spare output. With one partly filled battery and a steady 200 W surplus for 12 hours, the grid offers 200 × 12 / 24 = 100 watt-days (Wd). At 50% charging efficiency, only 50 Wd goes into storage before losses. Allow room under the 600 Wd cap and budget for another 5 Wd lost per day while charged.</p>"
        },
        {
          "h": "Keep the backup out of a short circuit",
          "body": "<p>Roof the battery room. A hidden conduit avoids the random short that can strike ordinary powered conduit, but it cannot protect an exposed battery from rain or snow.</p><p>Try a separate branch with a switch between the main line and a second battery. Charge the reserve, open the switch and check for any path around it. A second cable that reconnects the branch would put the stored energy back at risk. An isolated reserve survives a short on the main grid, though it still loses charge over time.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan for an overnight outage",
          "href": "/power/power-grid-design/"
        },
        {
          "label": "Budget fuel for backup generation",
          "href": "/power/chemfuel/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld on PC, unmodded base game. Example assumes one connected battery with room for the charge.",
      "references": [
        {
          "label": "RimWorld Wiki – Appliance draw and battery efficiency",
          "url": "https://rimworldwiki.com/wiki/Power"
        },
        {
          "label": "RimWorld Wiki – Conduit reach and short circuits",
          "url": "https://rimworldwiki.com/wiki/Hidden_conduit"
        },
        {
          "label": "RimWorld Wiki – Backup wiring and Reconnect",
          "url": "https://rimworldwiki.com/wiki/Power_switch"
        },
        {
          "label": "RimWorld Wiki – Capacity, discharge and exposure",
          "url": "https://rimworldwiki.com/wiki/Battery"
        }
      ]
    },
    {
      "category": "power",
      "id": "solar-power",
      "title": "Solar Power",
      "summary": "Size solar for the hours after sunset. A panel that covers the whole base at noon can still leave the freezer powerless before dawn.",
      "facts": [
        "Solar panel research",
        "Construction 6",
        "100 steel and 3 components per generator"
      ],
      "sections": [
        {
          "h": "Read the light before moving a panel",
          "body": "<p>An unroofed generator produces up to <strong>1,700 W</strong> at full daylight and 850 W at half daylight. Output falls to zero at night or during an eclipse. A sun lamp cannot restart it. If neighboring panels disagree, check for roof tiles covering part of the weaker panel. Rain, fog and snow alone do not explain a drop.</p>"
        },
        {
          "h": "Budget one night from stored energy",
          "body": "<p>Suppose essential loads draw 900 W for 12 hours with no generation. That takes 900 × 12 ÷ 24 = <strong>450 watt-days</strong>. One full standard battery holds 600 watt-days, enough for that window with 150 left before self-discharge. An empty battery adds no protection.</p><p>At 50% charging efficiency, replacing just those 450 watt-days requires 900 watt-days of surplus generation. Budget extra for battery losses. A second battery will not fix a daily energy deficit.</p>"
        },
        {
          "h": "Decide what can wait until daylight",
          "body": "<p>Run the smelter while generation exceeds demand and check the battery again near dusk. If it never recovers, defer more work or add another supply. A fuel generator can bridge an eclipse if it has fuel. A solar flare disables electrical devices regardless of charge.</p>"
        }
      ],
      "related": [
        {
          "label": "Chemfuel",
          "href": "/power/chemfuel/"
        },
        {
          "label": "Wind Turbines",
          "href": "/power/wind-turbines/"
        },
        {
          "label": "Plan overnight battery capacity",
          "href": "/power/power-grid-design/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – panel cost, light and weather",
          "url": "https://rimworldwiki.com/wiki/Solar_generator"
        },
        {
          "label": "RimWorld Wiki – battery capacity and charging losses",
          "url": "https://rimworldwiki.com/wiki/Power"
        },
        {
          "label": "RimWorld Wiki – backup generator",
          "url": "https://rimworldwiki.com/wiki/Chemfuel_powered_generator"
        },
        {
          "label": "RimWorld Wiki – solar flare shutdown",
          "url": "https://rimworldwiki.com/wiki/Events#Solar_flare"
        }
      ]
    },
    {
      "category": "power",
      "id": "wind-turbines",
      "title": "Wind Turbines",
      "summary": "Select the turbine and inspect the white rectangle on both sides. Clear blocked tiles before buying another turbine. When the entire row slows together, check wind speed.",
      "facts": [
        "Electricity research",
        "Construction 4",
        "100 steel and 2 components"
      ],
      "sections": [
        {
          "h": "Reserve the air path",
          "body": "<p>The highlighted <strong>7 × 18</strong> rectangle shows the space to protect. Two turbines can share clear ground, but keep each machine out of the other’s wind path. Put the perimeter wall beyond the rectangle and check that its roof does not extend into the lane.</p>"
        },
        {
          "h": "Make the field do two jobs",
          "body": "<p>Use the open strip for crops other than trees, or place solar panels there. Both keep tall trees from taking over useful ground. A roof above a low object can still block the wind. If you want an empty maintenance path, artificial flooring also discourages tree growth.</p>"
        },
        {
          "h": "Separate wind changes from obstruction",
          "body": "<p>At 100% wind an unobstructed machine supplies 2,300 W. Half that wind gives 1,150 W. Against a hypothetical 1,500 W load you go from 800 W spare to a 350 W deficit even though the layout is unchanged.</p><p>A blocked tile costs 20% of available output. Five can stop the machine. Compare nearby turbines at the same moment and clear trees or roof tiles from the weaker one. If both are clear but demand still exceeds generation, a charged battery can carry a short lull.</p>"
        }
      ],
      "related": [
        {
          "label": "Solar Power",
          "href": "/power/solar-power/"
        },
        {
          "label": "Chemfuel",
          "href": "/power/chemfuel/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – construction, wind path and output",
          "url": "https://rimworldwiki.com/wiki/Wind_turbine"
        },
        {
          "label": "RimWorld Wiki – drawing on storage",
          "url": "https://rimworldwiki.com/wiki/Power"
        }
      ]
    },
    {
      "category": "power",
      "id": "geothermal",
      "title": "Geothermal Power from Geyser to Grid",
      "summary": "Choose a steam geyser your builders can reach safely. A working generator supplies 3,600 W day and night, but you still need a connected grid, repair access and a way for heat to escape.",
      "facts": [
        "Research Geothermal power.",
        "Assign a builder with Construction 8 or higher.",
        "Reserve 340 steel and 8 components before wiring."
      ],
      "sections": [
        {
          "h": "Compare two geysers before you build",
          "body": "<p>Check the <strong>6 × 6</strong> generator footprint over each steam geyser. It needs terrain that supports heavy structures. Changing weather does not vary the 3,600 W output. A solar flare can still shut the grid down. Look at the route a repairer would have to walk during a raid, then count the new conduit tiles back to your grid.</p><p>Suppose the exposed site needs 12 hidden conduits and a site inside the perimeter needs 28. Each hidden conduit costs 2 steel. Including the generator, the first site needs 340 + 24 = <strong>364 steel</strong> and the second needs 340 + 56 = <strong>396 steel</strong>. Both require 8 components. Those totals exclude walls, doors and any other construction.</p><p>I’d spend the extra 32 steel for the protected route if it keeps a repairer out of the line of fire. If both paths are equally safe, take the shorter run. Hidden conduit takes longer to build than ordinary cable, but raiders cannot target it and it won’t short circuit.</p>"
        },
        {
          "h": "Build a yard that can vent heat",
          "body": "<p>Mark the yard with <strong>Remove roof area</strong> before closing the walls so builders leave the sky open. A generator still lets the geyser heat the space. In some climates, roofing a tight enclosure can make the generator itself catch fire.</p><p>Try an 8 × 8 interior inside stone walls. Centering the 6 × 6 machine leaves a one-tile walkway on each side. Put a door toward the colony so a builder can get inside for breakdowns or fires. Walls discourage ordinary attacks, but breachers and sappers can still cut through them.</p>"
        },
        {
          "h": "Will another freezer overload the grid?",
          "body": "<p>Assume this generator is the only supply and everything else on the grid draws 3,250 W. You have 350 W left. An active cooler draws 200 W, so one leaves <strong>150 W spare</strong>. Two cooling at the same time need 400 W, putting you <strong>50 W short</strong>.</p><p>A charged battery can cover a temporary shortfall. If the deficit persists, stored energy runs down. Check demand while both coolers are working before relying on them to protect the harvest.</p>"
        },
        {
          "h": "Trace a blackout from the appliance",
          "body": "<ol><li><strong>One appliance is off.</strong> Check its connection. Most appliances can reach a power line up to six tiles away. A connection line alone does not guarantee enough generation.</li><li><strong>A whole branch is off.</strong> Follow the conduits back to the generator. Neighboring conduit tiles must touch. Look for a missing segment or an open switch separating two grids.</li><li><strong>Everything is off.</strong> Check for a solar flare before rebuilding. A flare stops electrical equipment even with charged batteries. Otherwise inspect the generator for a breakdown, then compare working supply with demand.</li></ol>"
        }
      ],
      "related": [
        {
          "href": "/power/power-grid-design/",
          "label": "Check battery runtime during a deficit"
        },
        {
          "href": "/guides/efficient-freezer-setups/",
          "label": "Check a powered freezer that stays warm"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game. The two conduit routes and the starting grid load are examples.",
      "references": [
        {
          "label": "RimWorld Wiki – site, cost, output, heat and defense",
          "url": "https://rimworldwiki.com/wiki/Geothermal_generator"
        },
        {
          "label": "RimWorld Wiki – steel cost, connections and protection",
          "url": "https://rimworldwiki.com/wiki/Hidden_conduit"
        },
        {
          "label": "RimWorld Wiki – automatic roofing and removal areas",
          "url": "https://rimworldwiki.com/wiki/Roof"
        },
        {
          "label": "RimWorld Wiki – grid connections, switches and stored energy",
          "url": "https://rimworldwiki.com/wiki/Power"
        },
        {
          "label": "RimWorld Wiki – active cooling load",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        },
        {
          "label": "RimWorld Wiki – electrical shutdowns during solar flares",
          "url": "https://rimworldwiki.com/wiki/Events#Solar_flare"
        }
      ]
    },
    {
      "category": "power",
      "id": "chemfuel",
      "title": "Chemfuel",
      "summary": "Use chemfuel for predictable output when a hauler can keep the tank filled. A lightly loaded generator burns fuel just as fast as one running at capacity.",
      "facts": [
        "1,000 W while operating",
        "30 fuel per tank",
        "4.5 fuel per day"
      ],
      "sections": [
        {
          "h": "Choose a fuel supply you can maintain",
          "body": "<p>At a biofuel refinery, 70 wood makes 35 chemfuel. That is an easy batch to count when timber is abundant. If you keep tame adult boomalopes, a handler can milk either sex for fuel. Check actual deliveries before relying on the herd, since handler yield and the animal’s condition affect supply.</p>"
        },
        {
          "h": "Plan the second delivery",
          "body": "<p>After Electricity research, a Construction 6 builder needs 100 steel and 3 components for the generator. One full tank lasts 30 ÷ 4.5, or <strong>6⅔ days</strong> of uninterrupted operation. Seven days cost 31.5 fuel, so one wood batch covers the week but the tank cannot hold the whole batch. Keep a hauler available for a top-up.</p>"
        },
        {
          "h": "Protect the reserve",
          "body": "<p>Store spare fuel apart from the generator, beds and the main warehouse. A damaged generator can explode and burning chemfuel can spread fire to nearby stock. Keep the route short enough for hauling without stacking the reserve against the machine.</p><p>For a standby unit, switch the generator itself off between outages. Reducing the load alone saves no fuel. During a solar flare it can still burn fuel while electrical equipment is offline.</p>"
        }
      ],
      "related": [
        {
          "label": "Solar Power",
          "href": "/power/solar-power/"
        },
        {
          "label": "Wind Turbines",
          "href": "/power/wind-turbines/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – wood refining, milking and ignition",
          "url": "https://rimworldwiki.com/wiki/Chemfuel"
        },
        {
          "label": "RimWorld Wiki – building and refueling",
          "url": "https://rimworldwiki.com/wiki/Chemfuel_powered_generator"
        },
        {
          "label": "RimWorld Wiki – fuel use during a flare",
          "url": "https://rimworldwiki.com/wiki/Events#Solar_flare"
        }
      ]
    },
    {
      "category": "power",
      "id": "power-grid-design",
      "title": "Power Grid Design for Overnight Outages",
      "summary": "Work out how long one battery will last, isolate a workshop with a switch and find out why a colony with plenty of power at noon goes dark by morning.",
      "facts": [
        "600 Wd per battery",
        "50% charge efficiency",
        "5 Wd lost daily",
        "6-tile appliance reach"
      ],
      "sections": [
        {
          "h": "Read the circuit that goes dark",
          "body": "<p>Select the failing heater or cooler. Look for <strong>Grid Excess/Stored</strong> and note the readings at sunset, midnight and dawn. Excess tells you how many watts the circuit has to spare right now. Stored tells you how much energy remains in its batteries, in watt-days (Wd).</p><p>If just one room goes dark, compare its readings with the nearest generator. Different values suggest separate circuits. Select the power network and follow the connection lines. An appliance can reach a conductor up to six tiles away. A generator, battery or switch must touch the next part of the line. A one-tile break can leave an entire bank on the wrong side.</p>"
        },
        {
          "h": "Can one battery bridge ten hours?",
          "body": "<p>In unmodded RimWorld 1.7, suppose two active coolers draw 200 W apiece and the rest of your essential equipment draws 350 W. With generation at zero, the deficit is 750 W. For a conservative first estimate, assume both coolers run all night.</p><table><thead><tr><th scope=\"col\">Ten-hour estimate</th><th scope=\"col\">Energy</th></tr></thead><tbody><tr><th scope=\"row\">Equipment</th><td>750 × 10 ÷ 24 = 312.5 Wd</td></tr><tr><th scope=\"row\">One battery’s own loss</th><td>5 × 10 ÷ 24 ≈ 2.1 Wd</td></tr><tr><th scope=\"row\">Needed at sunset</th><td>About 315 Wd</td></tr></tbody></table><p>A full 600 Wd battery would finish with about 285 Wd. A battery starting at 250 Wd would last <strong>about eight hours</strong> at that load. You can repeat the calculation using your measured deficit. If the load changes, calculate each interval separately and add them.</p>"
        },
        {
          "h": "Check whether tomorrow can refill it",
          "body": "<p>Only half of surplus generation reaches storage. A steady 1,000 W surplus for 12 hours puts 250 Wd into a battery before its own losses. That leaves a shortfall of about 65 Wd against the example night, even before daytime battery losses. Installing another empty battery will not close that gap.</p><p>Compare stored energy at the same hour on consecutive days. If it falls, improve generation or shed load. If the bank fills early but empties before dawn, more storage can capture the unused afternoon surplus. A solar generator peaks at 1,700 W and falls to zero at night. Inspect the wind turbine’s clear zone for new roofs or trees before buying another generator.</p>"
        },
        {
          "h": "Give the workshop a real off switch",
          "body": "<ol><li>Run a continuous line from generation and roofed batteries to food storage and essential heating.</li><li>Branch off through one power switch to the workshop. Leave no second connection around the switch. Check nearby appliances for cords that attach directly to the main line.</li><li>Order the switch off while you still have daylight. Wait for a colonist assigned to Basic work to flip it. Confirm the workshop loses supply while the freezer stays powered. Use Reconnect on a machine that chose the wrong line.</li></ol><p>For new wiring, twelve hidden conduit tiles cost 24 steel versus 12 for ordinary conduit. Hidden tiles cannot trigger the random short circuit event. A remaining regular conduit can still discharge connected batteries, and batteries still need protection from rain.</p>"
        },
        {
          "h": "Keep a fuel option for a bad forecast",
          "body": "<p>On a wooded map, one fueled wood-fired generator supplies 1,000 W, enough for the 750 W example with 250 W left over. Running continuously costs about 22 wood per day even at light load. Store a day’s fuel nearby and allow time for hauling. On <a href=\"/biomes/tundra\">tundra</a>, compare that wood bill with your emergency heating needs before relying on it.</p>"
        }
      ],
      "related": [
        {
          "label": "Freezer power diagnosis",
          "href": "/guides/efficient-freezer-setups"
        },
        {
          "label": "Heating a tundra base",
          "href": "/biomes/tundra"
        },
        {
          "label": "Build a freezer",
          "href": "/base-building/freezer-design"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Circuit connections and grid readings · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Power"
        },
        {
          "label": "Capacity, losses and charging · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Battery"
        },
        {
          "label": "Switch operation · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Power_switch"
        },
        {
          "label": "Hidden wiring cost · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Hidden_conduit"
        },
        {
          "label": "Ordinary wiring and short circuits · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Power_conduit"
        },
        {
          "label": "Solar generator · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Solar_generator"
        },
        {
          "label": "Wind turbine clearance · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Wind_turbine"
        },
        {
          "label": "Wood-fired generator output and fuel · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Wood-fired_generator"
        },
        {
          "label": "Cooling loads · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        }
      ]
    },
    {
      "category": "farming",
      "id": "crop-guide",
      "title": "Rice, Potatoes or Corn? Planning Your First Harvest",
      "summary": "Use your pantry and the remaining growing season to choose a crop. A three-person example shows why a field large enough for summer can still leave you hungry next week.",
      "facts": [
        "Rice · first harvest",
        "Potatoes · stony soil",
        "Corn · fewer jobs",
        "Allow time to haul"
      ],
      "sections": [
        {
          "h": "How long can you wait for food?",
          "body": "<p>Count the meals your colonists can eat today and divide by roughly two per ordinary adult per day. Three people with 24 meals have about four days. Even rice on ordinary soil takes about five and a half days under good conditions, starting when the seed goes in. Get another food source moving today. A larger field cannot bring tomorrow’s harvest forward.</p><p>Select a growing zone and check its growing period. Use the shorter of two windows when choosing a first crop. How long until the pantry empties? How long until the weather usually turns? If either window is too short for rice, look for ripe wild berries, a hunt your colony can handle or food for sale.</p>"
        },
        {
          "h": "What one planting buys you",
          "body": "<p>These estimates for unmodded RimWorld 1.7 assume 100% soil fertility, ideal temperature and light during growing hours, nightly plant rest and full harvest yield. Sowing, hauling and cooking take extra time.</p><table><thead><tr><th scope=\"col\">Crop</th><th scope=\"col\">Days to mature</th><th scope=\"col\">Units per plant</th></tr></thead><tbody><tr><th scope=\"row\">Rice</th><td>5.54</td><td>6</td></tr><tr><th scope=\"row\">Potatoes</th><td>10.71</td><td>11</td></tr><tr><th scope=\"row\">Corn</th><td>20.86</td><td>22</td></tr></tbody></table><p>With 12 good days left, rice leaves time for a late start. Potatoes have little margin on ordinary soil and take about 12.17 days on stony ground. Corn needs longer even on rich soil. The <a href=\"/farming/soil-fertility\">soil comparison</a> shows how to use a mixed field.</p>"
        },
        {
          "h": "Size the first rice field for three adults",
          "body": "<p>Suppose the cook makes simple meals from rice alone. Six meals a day cost 60 rice. A six-day supply takes 360 rice, or 60 mature plants at six rice each. A 6 × 10 plot meets that target only if every harvest succeeds. It also leaves almost no time for the next planting.</p><p>Try two 5 × 8 plots instead. Together they can yield 480 rice, enough for 48 simple meals, or eight days at this rate. Losing a quarter of that harvest leaves the original six days. You still need to feed everyone until the first crop comes in. Check the actual yield after hauling and resize the next planting if your difficulty or growers reduce it.</p>"
        },
        {
          "h": "Switch part of the field to corn",
          "body": "<p>Once the pantry can cover a longer wait, leave one rice plot in production and give the next available block to corn. Each 40-tile corn harvest can supply 880 units, compared with 240 for the same area of rice. Corn takes nearly four times as long. Its advantage is fewer trips to sow and harvest, valuable when the grower also builds or treats patients.</p><p>If the harvest lands just before winter, include spring’s first growing cycle in the <a href=\"/farming/winter-food-calculator\">winter food calculator</a>. The first day warm enough to plant is still a hungry day.</p>"
        },
        {
          "h": "Keep one field working if blight hits",
          "body": "<p>Where space allows, leave four empty tiles between the nearest plants of separate blocks. That limits spread from plant to plant, although the initial event can still hit more than one block. Select an infected plant, use <strong>Cut all blight</strong>, and give someone Plant Cut work. Check again after they finish. Later infections can escape the original order.</p>"
        }
      ],
      "related": [
        {
          "href": "/farming/winter-food-calculator",
          "label": "Winter food calculator"
        },
        {
          "href": "/farming/soil-fertility",
          "label": "Soil fertility and growth rates"
        },
        {
          "href": "/farming/food-types",
          "label": "Meal choices and cooking bills"
        },
        {
          "href": "/getting-started/first-week-survival",
          "label": "First week survival"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Rice plant · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Rice_plant"
        },
        {
          "label": "Potato plant · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Potato_plant"
        },
        {
          "label": "Corn plant · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Corn_plant"
        },
        {
          "label": "Growing zone · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Growing_zone"
        },
        {
          "label": "Food · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "Simple meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "Blight · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Blight"
        }
      ]
    },
    {
      "category": "farming",
      "id": "soil-fertility",
      "title": "Which Crops Deserve Your Rich Soil?",
      "summary": "A patch of stony ground and a strip of rich soil can support very different planting plans. Compare what the same 48 tiles can produce before the weather changes.",
      "facts": [
        "Stony soil · 70%",
        "Ordinary soil · 100%",
        "Rich soil · 140%",
        "Hydroponics · 280%"
      ],
      "sections": [
        {
          "h": "Draw the zone around the soil",
          "body": "<p>Deselect any object, then hover over a tile and read its fertility in the lower-left cell information. Follow the edge of a rich patch and draw a growing zone just over those tiles. Put adjacent stony ground in a separate zone. That gives you two crop choices and two sowing controls, even if the fields look like one rectangle.</p><p>In unmodded RimWorld 1.7, check two different plant stats. <strong>Minimum fertility</strong> determines whether the crop can grow on the tile. <strong>Fertility sensitivity</strong> determines how much that tile speeds or slows growth. Rice, corn and potatoes all need at least 70% fertility. Potatoes tolerate stony soil well, but they still cannot grow on ordinary sand at 10%.</p>"
        },
        {
          "h": "Why 140% soil helps rice more",
          "body": "<p>Rice and corn have 100% sensitivity. A 40% improvement over ordinary soil gives them a 40% increase in growth speed. Potatoes have 40% sensitivity, so they gain only 16% speed from the same ground. The number of units in a full harvest stays the same.</p><p>To estimate the wait, divide the ordinary-soil growing time by the speed multiplier. On rich soil, 5.54 days for rice divided by 1.40 gives about 3.96 days. You save roughly a day and a half.</p><table><thead><tr><th scope=\"col\">Soil</th><th scope=\"col\">Rice</th><th scope=\"col\">Potatoes</th><th scope=\"col\">Corn</th></tr></thead><tbody><tr><th scope=\"row\">Stony</th><td>7.91</td><td>12.17</td><td>29.80</td></tr><tr><th scope=\"row\">Ordinary</th><td>5.54</td><td>10.71</td><td>20.86</td></tr><tr><th scope=\"row\">Rich</th><td>3.96</td><td>9.23</td><td>14.90</td></tr></tbody></table><p>Figures are approximate calendar days including nightly rest. They assume ideal light and temperature during growth and exclude time to sow and harvest.</p>"
        },
        {
          "h": "A 48-tile field with 14 good days left",
          "body": "<p>Suppose you have 24 rich tiles and 24 stony tiles. Assume your grower can return for one replanting on the rich patch. What can you expect before the season closes?</p><ul><li><strong>Rich patch.</strong> Two full rice crops give 24 × 6 × 2 = 288 rice. Even though a third cycle might fit on paper, leave that out of the food budget until the second harvest is in.</li><li><strong>Stony patch.</strong> One potato crop gives 24 × 11 = 264 potatoes. It needs about 12.17 days, so sow this patch promptly. If an early cold spell is likely, rice gives you a smaller but earlier harvest.</li></ul><p>At full yield that is 552 food units. If the bill allows both crops and you lose none, that covers 55 simple meals with two units left over. A single corn harvest on the rich patch would give 528 units by itself, but it needs about 14.9 days. With a 14-day deadline, exclude it from the <a href=\"/farming/winter-food-calculator\">winter reserve</a>.</p>"
        },
        {
          "h": "When a rich field still grows slowly",
          "body": "<p>Select a plant during the day. Check the light level and temperature before moving the zone. A roof can leave a strip of crops in shadow, and a standing lamp provides at most 50% light. Rice needs at least 51% to grow. A heated room with rich soil and a sun lamp can work without hydroponics.</p><p>If you install basins, rice can mature in about two days at 280% fertility. Corn cannot grow there. Make sure your <a href=\"/power/power-grid-design\">power supply</a> can support both the light and the basins, and that somebody can handle the additional harvests.</p>"
        }
      ],
      "related": [
        {
          "href": "/farming/crop-guide",
          "label": "Choosing crops and field sizes"
        },
        {
          "href": "/farming/winter-food-calculator",
          "label": "Winter food calculator"
        },
        {
          "href": "/power/power-grid-design",
          "label": "Power grid design"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Growing zone · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Growing_zone"
        },
        {
          "label": "Plants · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Plants"
        },
        {
          "label": "Rice plant · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Rice_plant"
        },
        {
          "label": "Potato plant · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Potato_plant"
        },
        {
          "label": "Corn plant · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Corn_plant"
        },
        {
          "label": "Hydroponics basin · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Hydroponics_basin"
        },
        {
          "label": "Simple meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "Lamp illumination and crop light requirements · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Standing_lamp"
        }
      ]
    },
    {
      "category": "farming",
      "id": "animal-farming",
      "title": "How Many Animals Can Your Pen Feed?",
      "summary": "Use the pen marker to spot a grazing shortfall, calculate hay for winter and decide whether another cow is worth feeding.",
      "facts": [
        "Check pen consumption",
        "1 hay · 0.05 nutrition",
        "1 haygrass · 18 hay",
        "Budget for newborns"
      ],
      "sections": [
        {
          "h": "Start with a pen your handler can use",
          "body": "<p>Close the perimeter with fences or walls, include a gate or door and place a pen marker inside. On the marker’s <strong>Animals</strong> menu, allow the species and sexes you want in this pen. Assign a colonist to handling so someone can lead the animals inside. A painted allowed area cannot hold cattle.</p><p>To give animals indoor access, put an animal flap between the pasture and a walled barn. The flap is open to pen animals, so keep it inside the combined perimeter. Put a hay stockpile in the barn. A normal closed door between the pasture and all the hay can leave your cows hungry beside a full store.</p>"
        },
        {
          "h": "Read the pen before buying another animal",
          "body": "<p>Open the pen marker’s <strong>Food</strong> panel. Compare the daily nutrition from grazing with the animals’ total consumption. These numbers are useful for the current growing conditions. A summer surplus tells you little about a snow-covered pasture.</p><p>Imagine a pen growing 1.2 nutrition per day. At the rounded rate of 0.86 nutrition per adult cow per day, two cows need about 1.72 daily. The difference is 0.52 nutrition a day. With hay worth 0.05 per unit, budget at least 11 hay a day to cover that gap while grazing stays steady. For a mixed herd, use the total shown on your marker instead of counting every animal as a cow.</p>"
        },
        {
          "h": "Feed two adult cows through 15 days without grazing",
          "body": "<ol><li><strong>Start with demand.</strong> Two cows × 0.86 nutrition × 15 days gives 25.8 nutrition. Divide by 0.05 to get 516 hay from the rounded hunger figures.</li><li><strong>Allow for losses.</strong> A 20% margin brings the target to 619.2. Round up to 620 hay. This margin is a planning choice. It does not cover a major rise in herd size.</li><li><strong>Convert the target into land.</strong> A mature haygrass plant yields 18 hay at full yield. A 5 × 7 patch can produce 630 in one harvest. If your last 35 plants gave only 500, plan from your actual harvest and expand the field.</li></ol><p>Grow that patch outside the pen so animals cannot eat the standing crop. Under ideal light and temperature, haygrass takes roughly 12.92 days on ordinary soil including nightly rest. If winter is a week away, buy feed or reduce the herd while you still have options.</p>"
        },
        {
          "h": "How much milk will reach the kitchen?",
          "body": "<p>In vanilla 1.7 a well-fed adult female cow can produce up to 14 milk per day. You need a handler to collect it and the amount depends on their animal gathering yield. At five milk plus five rice per standard fine meal, 14 milk can supply the animal portion of two meals with four milk left. Plan around the milk that reaches the kitchen.</p><p>If the herd keeps growing, separate males and females using the sex filters on two separate pen markers. Count existing pregnancies and young animals when you revisit feed estimates. Keep the hay budget separate from your <a href=\"/farming/winter-food-calculator\">colonists’ winter food plan</a>. If the animals eat part of the rice harvest, subtract that amount from the kitchen supply.</p>"
        }
      ],
      "related": [
        {
          "href": "/farming/food-types",
          "label": "Meal choices and cooking bills"
        },
        {
          "href": "/farming/crop-guide",
          "label": "Choosing crops and field sizes"
        },
        {
          "href": "/farming/winter-food-calculator",
          "label": "Winter food calculator"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Ludeon Studios · animal fences in the free update",
          "url": "https://ludeon.com/blog/2021/07/announcing-update-1-3-and-the-ideology-expansion/"
        },
        {
          "label": "Pen · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Pen"
        },
        {
          "label": "Pen marker · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Pen_marker"
        },
        {
          "label": "Cow · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Cow"
        },
        {
          "label": "Hay · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Hay"
        },
        {
          "label": "Haygrass · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Haygrass"
        },
        {
          "label": "Fine meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Fine_meal"
        },
        {
          "label": "Milk · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Milk"
        }
      ]
    },
    {
      "category": "farming",
      "id": "food-types",
      "title": "Simple Meals, Fine Meals or Nutrient Paste?",
      "summary": "Choose a kitchen plan from what is actually in your stockpile. With 90 rice and 30 meat, a small change to the cooking order can buy six fine meals at the same total food cost.",
      "facts": [
        "Simple · 10 units",
        "Fine · 5 + 5 units",
        "Paste · 6 units",
        "Each gives 0.9 nutrition"
      ],
      "sections": [
        {
          "h": "What a serving costs",
          "body": "<p>The counts below use ordinary ingredients worth 0.05 nutrition each, such as rice and meat. Larger ingredients such as eggs change the item count. Check the recipe’s nutrition requirement when substituting. These figures cover the standard unmodded 1.7 recipes.</p><table><thead><tr><th scope=\"col\">Serving</th><th scope=\"col\">Ingredients</th><th scope=\"col\">What you need</th></tr></thead><tbody><tr><th scope=\"row\">Simple</th><td>10 rice</td><td>Campfire or stove</td></tr><tr><th scope=\"row\">Fine</th><td>5 rice + 5 meat</td><td>Stove and Cooking 6</td></tr><tr><th scope=\"row\">Paste</th><td>6 rice</td><td>Powered dispenser and stocked hopper</td></tr></tbody></table><p>Each serving provides 0.9 nutrition. Choose between saving ingredients, freeing up a cook and improving mood. The standard fine recipe uses equal nutrition from plants and animal ingredients. Its vegetarian and carnivore variants have different costs.</p>"
        },
        {
          "h": "Turn 90 rice and 30 meat into 12 meals",
          "body": "<p>Start with the scarce ingredient. Thirty meat supplies the animal portion of six fine meals. Pair it with 30 rice. Now cook the remaining 60 rice into six simple meals. You have 12 meals, six of which can give the usual +5 fine-meal mood benefit. Eating multiple fine meals does not stack that bonus. Spending everything on simple meals would also give 12.</p><p>For three ordinary adults at around two meals each per day, that is about two days of food either way. If the cook can manage the work, spend the meat on fine meals first. If the cook is injured or lacks Cooking 6, simple meals let a substitute keep the kitchen running.</p>"
        },
        {
          "h": "Set up the two bills without overcooking",
          "body": "<ol><li>Put a <strong>Cook fine meal</strong> bill above the simple-meal bill. For the example, select the single-meal recipe and run it six times.</li><li>Add <strong>Cook simple meal</strong> below it. Clear the ingredient list on the simple-meal bill, enable only rice and run it six times. This protects the meat if a less experienced cook starts work before your specialist arrives.</li><li>For a recurring three-person kitchen, try <strong>Do until you have X</strong> with six of each. The two targets are independent. If meat runs out, a six-simple target leaves just one day of prepared food. Raise the simple target if the cook is about to leave.</li></ol><p>If you have several stoves, check each one. A separate unrestricted bill can take ingredients you were saving for another recipe.</p>"
        },
        {
          "h": "When switching to paste buys time",
          "body": "<p>A working dispenser could turn those same 120 ordinary food units into 20 servings. That gives the colony eight more servings during a failed harvest. Paste also avoids food poisoning and frees the cook to haul or harvest. Most colonists take a −4 mood penalty from it, although traits and beliefs can change that.</p><p>Before relying on paste, check power, hopper contents and the path to the interaction spot. Keep some <a href=\"/farming/food-preservation\">emergency rations</a> accessible during outages. Use the <a href=\"/farming/winter-food-calculator\">winter food calculator</a> for a simple-meal baseline. For paste, count how many servings you still need after using ready meals. If you have enough, no extra ingredients are needed. Otherwise multiply the missing servings by six, then subtract the usable 0.05-nutrition ingredients already in stock. Stop at zero.</p><p>For example, a target of 180 meals with 40 ready leaves 140 servings. Paste takes 840 units. If you have 800 rice, you need 40 more. If you have 200 meals ready, the same target needs no paste.</p>"
        }
      ],
      "related": [
        {
          "href": "/farming/winter-food-calculator",
          "label": "Winter food calculator"
        },
        {
          "href": "/farming/food-preservation",
          "label": "Food storage and spoilage"
        },
        {
          "href": "/farming/animal-farming",
          "label": "Pens and winter feed"
        },
        {
          "href": "/power/power-basics",
          "label": "Power basics"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Food · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "Simple meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "Fine meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Fine_meal"
        },
        {
          "label": "Bill · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Bill"
        },
        {
          "label": "Nutrient paste meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Nutrient_paste_meal"
        },
        {
          "label": "Nutrient paste dispenser · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Nutrient_paste_dispenser"
        }
      ]
    },
    {
      "category": "farming",
      "id": "food-preservation",
      "title": "What to Save First When the Freezer Fails",
      "summary": "Use the remaining spoilage timers to decide what to cook, what to move and what can stay on a shelf while you restore power.",
      "facts": [
        "Meat · 2 days",
        "Simple meal · 4 days",
        "Rice · 40 days",
        "Corn · 60 days"
      ],
      "sections": [
        {
          "h": "Pause and inspect the stacks",
          "body": "<p>When the power cuts out, look at the food before moving it. A cold room may still be freezing. If the food is marked frozen, leave the door shut while a builder checks the grid. If the room has warmed up, compare the remaining time on the stacks and move the ones closest to spoiling into any space that is still frozen.</p><p>Fresh food in unmodded RimWorld 1.7 has the following approximate shelf life at full spoilage speed, around 10°C and above. An older stack may have only hours left, even if it was frozen yesterday.</p><table><thead><tr><th scope=\"col\">Food</th><th scope=\"col\">Fresh shelf life</th></tr></thead><tbody><tr><th scope=\"row\">Raw meat</th><td>2 days</td></tr><tr><th scope=\"row\">Simple meal</th><td>4 days</td></tr><tr><th scope=\"row\">Rice</th><td>40 days</td></tr><tr><th scope=\"row\">Corn</th><td>60 days</td></tr><tr><th scope=\"row\">Pemmican</th><td>70 days</td></tr><tr><th scope=\"row\">Packaged survival meal</th><td>No rot timer</td></tr></tbody></table>"
        },
        {
          "h": "Two different ways to lose dinner",
          "body": "<ul><li><strong>Rot.</strong> Refrigeration slows the timer. Freezing stops it. Check the item’s status after a busy meal service, when repeated door openings may have warmed the room.</li><li><strong>Deterioration.</strong> An exposed stack can lose hit points outdoors in the snow. A shelf protects it from deterioration, even outdoors, but has no cooling effect. Protect packaged meals too. They can still deteriorate.</li></ul><p>If rice and raw meat are competing for the last cold shelf, compare their actual timers. Fresh rice can usually spend a repair day on an indoor shelf. Put the meat in the freezer. If the rice has only a few hours left, use it in the next cooking bill.</p>"
        },
        {
          "h": "No power, 60 meat and 120 rice",
          "body": "<p>Suppose the meat has one day left, the rice is fresh and three adults need food. With a fueled stove and a cook, making six simple meals using meat alone spends all 60 meat and covers roughly one day. Leave the 120 rice uncooked until the next shift. You have preserved the option to use it for another recipe or take it elsewhere.</p><p>Expect a longer disruption? With Pemmican research and enough cooking time, combine 60 meat with 60 rice instead. Five meat and five rice make 16 pemmican. Twelve batches give 192 pieces. At 0.05 nutrition each that is 9.6 nutrition, about two days for three baseline adults at 1.6 per person per day. You still have 60 rice. Pick one plan for that meat and count it only once.</p>"
        },
        {
          "h": "Build a reserve that survives the next outage",
          "body": "<p>Keep a protected shelf of packaged survival meals away from the freezer entrance. For four ordinary adults, 16 packs cover roughly two days. Restrict everyday access in food policies and allow them during emergencies. If nobody can make them yet, trade for packs or prepare pemmican while both ingredient types are available.</p><p>Once power returns, check that the <a href=\"/base-building/freezer-design\">freezer</a> reaches freezing again. Count what survived and recalculate the gap to the next harvest with the <a href=\"/farming/winter-food-calculator\">winter food calculator</a>.</p>"
        }
      ],
      "related": [
        {
          "href": "/base-building/freezer-design",
          "label": "Freezer design"
        },
        {
          "href": "/base-building/storage-systems",
          "label": "Stockpiles and shelves"
        },
        {
          "href": "/farming/winter-food-calculator",
          "label": "Winter food calculator"
        },
        {
          "href": "/power/power-grid-design",
          "label": "Power grid design"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Food · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "Temperature · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Temperature"
        },
        {
          "label": "Shelf · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Shelf"
        },
        {
          "label": "Meat · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Meat"
        },
        {
          "label": "Simple meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "Rice · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Rice"
        },
        {
          "label": "Corn · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Corn"
        },
        {
          "label": "Pemmican · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Pemmican"
        },
        {
          "label": "Packaged survival meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Packaged_survival_meal"
        },
        {
          "label": "How cooking affects shelf life · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Raw_food"
        }
      ]
    },
    {
      "category": "medical",
      "id": "disease-guide",
      "title": "Disease Guide",
      "summary": "For flu, plague and malaria, compare disease severity with immunity more than once. A lead that is shrinking calls for attention, especially when malaria is already affecting Blood Filtration.",
      "facts": [
        "Tending slows disease progression.",
        "Rest and food affect immunity gain.",
        "Parasites use a different recovery rule."
      ],
      "sections": [
        {
          "h": "Read two observations",
          "body": "<p>Imagine severity rises from 50% to 65% while immunity moves from 55% to 67%. The lead shrinks from five percentage points to two. Recheck the next tend, bed rest and food deliveries. This comparison shows direction, not the time left. Tending slows progression in these diseases. Immunity builds separately.</p>"
        },
        {
          "h": "Decide who needs the first visit",
          "body": "<p>Plague progresses rapidly without care. If two otherwise similar patients have just fallen ill with plague and flu, prioritize the plague case and arrange treatment for the flu patient as well. Flu can still kill. For malaria, keep checking Blood Filtration because the disease itself can slow further immunity gain.</p>"
        },
        {
          "h": "Know when the rule changes",
          "body": "<p>Gut worms and muscle parasites require cumulative tend quality instead. Four treatments at 80% add to 320%, clearing the 300% requirement. A third identical treatment would leave the total at just 240%.</p>"
        },
        {
          "h": "Prevent the next outbreak",
          "body": "<p>Penoxycyline can prevent malaria, sleeping sickness and plague while protection lasts. It cannot reverse an existing case and does not cover flu or wound infections. Keep checking new injuries even when the colony has preventive medicine.</p>"
        }
      ],
      "related": [
        {
          "label": "Blood and Injury System",
          "href": "/medical/blood-injury-system/"
        },
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC. Human colonist disease mechanics and hypothetical progress readings.",
      "references": [
        {
          "label": "RimWorld Wiki – illness progression and cumulative treatment",
          "url": "https://rimworldwiki.com/wiki/Disease"
        },
        {
          "label": "RimWorld Wiki – rest, food and filtration",
          "url": "https://rimworldwiki.com/wiki/Immunity_Gain_Speed"
        },
        {
          "label": "RimWorld Wiki – urgent progression",
          "url": "https://rimworldwiki.com/wiki/Plague"
        },
        {
          "label": "RimWorld Wiki – flu risks",
          "url": "https://rimworldwiki.com/wiki/Flu"
        },
        {
          "label": "RimWorld Wiki – declining filtration",
          "url": "https://rimworldwiki.com/wiki/Malaria"
        },
        {
          "label": "RimWorld Wiki – prevention only",
          "url": "https://rimworldwiki.com/wiki/Penoxycyline"
        }
      ]
    },
    {
      "category": "medical",
      "id": "surgery",
      "title": "Surgery",
      "summary": "Compare the surgeon and the bed separately before scheduling an operation. A skilled doctor with injured hands or a poor operating room can make an elective implant a bad bet today.",
      "facts": [
        "Check the selected side.",
        "Review medicine permissions.",
        "Leave room for a failed operation."
      ],
      "sections": [
        {
          "h": "Check the bill against supplies",
          "body": "<p>Open Health, then Operations. For a bionic leg, select the damaged side. The same implant works on either leg and replaces the whole limb. Installation requires Medical 5 and two units of herbal medicine or better. Confirm that the part is available and the patient’s care policy allows the medicine you intend to spend. Other operations can have different minimums.</p>"
        },
        {
          "h": "Compare the doctors on duty",
          "body": "<p>Inspect <strong>Medical Surgery Success Chance</strong>. Medical skill matters, but Sight and Manipulation affect this stat too. Compare the injured expert with the healthy backup instead of assigning by skill alone. For an elective procedure, wait if the best candidate is still recovering.</p>"
        },
        {
          "h": "Choose where to operate",
          "body": "<p>Inspect the bed’s <strong>Surgery Success Chance Factor</strong> after cleaning the room and restoring light. Bed type, quality, connected facilities and the surroundings all contribute. Compare the actual beds before moving the patient.</p><p>The bed modifies the surgeon’s chance along with medicine potency and the operation’s difficulty. Even an impressive surgeon stat cannot guarantee success. Keep medical supplies available afterward and check the patient’s Health tab for the outcome.</p>"
        }
      ],
      "related": [
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        },
        {
          "label": "Blood and Injury System",
          "href": "/medical/blood-injury-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – Overview, capacities and Operations",
          "url": "https://rimworldwiki.com/wiki/Health"
        },
        {
          "label": "RimWorld Wiki – leg replacement requirements",
          "url": "https://rimworldwiki.com/wiki/Bionic_leg"
        },
        {
          "label": "RimWorld Wiki – doctor duties, medicine and operations",
          "url": "https://rimworldwiki.com/wiki/Doctoring"
        },
        {
          "label": "RimWorld Wiki – surgeon and operation modifiers",
          "url": "https://rimworldwiki.com/wiki/Medical_Surgery_Success_Chance"
        },
        {
          "label": "RimWorld Wiki – bed and room factors",
          "url": "https://rimworldwiki.com/wiki/Surgery_Success_Chance_Factor"
        }
      ]
    },
    {
      "category": "medical",
      "id": "prosthetics",
      "title": "Prosthetics",
      "summary": "Give the bionic leg to the colonist whose other leg is a peg if you want both patients mobile at 90% Moving or better. With one healthy leg, an ordinary prosthetic already reaches 92.5%.",
      "facts": [
        "Peg leg efficiency 60%",
        "Prosthetic leg efficiency 85%",
        "Bionic leg efficiency 125%"
      ],
      "sections": [
        {
          "h": "One bionic leg, two patients",
          "body": "<p>Ada and Bo each need one missing leg replaced. Ada still has a healthy natural leg. Bo has a peg leg on the other side. You have one bionic leg and one prosthetic leg. Assume both installations succeed and nothing else affects Moving.</p><table><thead><tr><th>Who gets the bionic?</th><th>Ada</th><th>Bo</th></tr></thead><tbody><tr><td>Ada</td><td>112.5%</td><td>72.5%</td></tr><tr><td>Bo</td><td>92.5%</td><td>92.5%</td></tr></tbody></table><p>Give it to Bo to keep both above your chosen 90% target. Give it to Ada if her Moving matters more than the lower result for Bo. Both plans average 92.5%, so the colony average hides the choice. The 90% target is a planning preference.</p>"
        },
        {
          "h": "Calculate your own pair",
          "body": "<p>For a human with no other modifiers, average the two whole-leg efficiencies. Use 100% for a healthy natural leg, 60% for a peg, 85% for a prosthetic and 125% for a bionic. Bo with a peg and a prosthetic gets (60 + 85) ÷ 2 = 72.5% Moving. With a bionic instead, Bo gains 20 percentage points.</p><p>Check Consciousness if the actual capacity differs. For travel, also check Move Speed. Armour can slow a pawn without lowering the Moving value in this comparison.</p>"
        },
        {
          "h": "Check the operation before assigning a doctor",
          "body": "<ul><li><strong>Peg leg.</strong> Medical 3 and one wood. Paired with a healthy leg, it gives 80% Moving.</li><li><strong>Prosthetic leg.</strong> Medical 4 and the matching part.</li><li><strong>Bionic leg.</strong> Medical 5 and the matching part.</li></ul><p>Each installation also needs two units of medicine, herbal or better. Set aside four units for the two operations above. If your only doctor has Medical 4, the bionic must wait. Meeting the minimum skill leaves a risk of failure, which can destroy the part.</p>"
        }
      ],
      "related": [
        {
          "label": "Surgery preparation",
          "href": "/medical/surgery"
        },
        {
          "label": "Blood loss and injuries",
          "href": "/medical/blood-injury-system"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld 1.7, unmodded human colonists. Whole-leg replacements after recovery, normal consciousness and no other impairments. Hypothetical allocation.",
      "references": [
        {
          "url": "https://rimworldwiki.com/wiki/Moving",
          "label": "Moving capacity and speed"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Peg_leg",
          "label": "Peg leg materials and skill"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Prosthetic_leg",
          "label": "Prosthetic leg installation"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Bionic_leg",
          "label": "Bionic leg and paired leg table"
        }
      ]
    },
    {
      "category": "medical",
      "id": "drug-guide",
      "title": "Drug Guide",
      "summary": "Open Assign and inspect the drug policy before blaming the schedule. A colonist allowed recreational use can take a drug even when the scheduled mood condition is false.",
      "facts": [
        "Check each permission separately.",
        "Scheduling cannot eliminate hard-drug risks.",
        "Health and traits can change the decision."
      ],
      "sections": [
        {
          "h": "Find the route that allowed a dose",
          "body": "<p>The addiction, recreation and scheduling boxes each provide a way to take the item. Within a schedule the conditions work together. If you want a mood threshold to govern ordinary use, review the other permissions too. Frequency counts from the last use, including an unscheduled one.</p><p>Even a restrictive policy has exceptions. Check for a binge or a chemical interest or fascination trait if a pawn ignores the expected rule.</p>"
        },
        {
          "h": "Review the cost of a mood boost",
          "body": "<p>Smokeleaf can raise mood and recreation but slows movement and lowers Consciousness. For a colonist whose Consciousness is already impaired, the drop can be fatal. Yayo also improves mood, but carries addiction and overdose risks. Look for the original mood penalty before scheduling either as a routine fix.</p>"
        },
        {
          "h": "Distinguish combat effects from missed sleep",
          "body": "<p>Go-juice reduces pain and improves combat performance. Wake-up restores Rest and increases work speed. Both carry addiction and overdose risks, and Wake-up also brings a heart attack risk. I’d keep them off routine schedules. Before removing access for an already addicted colonist, check the Health tab and plan for withdrawal.</p>"
        }
      ],
      "related": [
        {
          "label": "Mood System",
          "href": "/colonists/mood-system/"
        },
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "In-game policies for ordinary human colonists in unmodded RimWorld on PC. No dependency genes or real-world use.",
      "references": [
        {
          "label": "RimWorld Wiki – drug policy logic",
          "url": "https://rimworldwiki.com/wiki/Assign"
        },
        {
          "label": "RimWorld Wiki – traits and withdrawal",
          "url": "https://rimworldwiki.com/wiki/Drugs"
        },
        {
          "label": "RimWorld Wiki – mood and consciousness",
          "url": "https://rimworldwiki.com/wiki/Smokeleaf_joint"
        },
        {
          "label": "RimWorld Wiki – mood versus risk",
          "url": "https://rimworldwiki.com/wiki/Yayo"
        },
        {
          "label": "RimWorld Wiki – combat effects",
          "url": "https://rimworldwiki.com/wiki/Go-juice"
        },
        {
          "label": "RimWorld Wiki – rest and side effects",
          "url": "https://rimworldwiki.com/wiki/Wake-up"
        }
      ]
    },
    {
      "category": "medical",
      "id": "blood-injury-system",
      "title": "Blood and Injury System",
      "summary": "Use the blood loss tooltip to choose who gets help first. A colonist on the ground may be in pain shock while someone still standing is bleeding from several wounds.",
      "facts": [
        "Check the whole-body entry.",
        "Tend every bleeding wound.",
        "Recheck the patient after rescue."
      ],
      "sections": [
        {
          "h": "Read the deadline",
          "body": "<p>Pause and compare the estimated time until death under blood loss for each casualty. The rate reflects the open wounds. Blood loss reaching 100% is fatal. Pain can lower Consciousness and cause collapse on its own, so being downed is a poor way to rank who is bleeding fastest.</p>"
        },
        {
          "h": "Tend in place or carry to cover",
          "body": "<p>If a patient has little time and the area is secure, draft a pawn capable of Caring and tend there. Field treatment uses medicine carried by the responder. If none is available, they can tend without it. That stops bleeding from the wound treated, but medicine can let a doctor address several injuries together.</p><p>If the location is still exposed, another drafted colonist can carry the downed patient to safety while a doctor moves to meet them. Even a carrier incapable of Caring can help with that move.</p>"
        },
        {
          "h": "Reopen Health before moving on",
          "body": "<p>Check for additional bleeding wounds after the first treatment. Stopping a wound does not mean every other cut has been treated. Once the bleeding is controlled, move recovery to a clean room and monitor the treated injuries for infection.</p>"
        }
      ],
      "related": [
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        },
        {
          "label": "Disease Guide",
          "href": "/medical/disease-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – wounds, bleeding, pain and scars",
          "url": "https://rimworldwiki.com/wiki/Injury"
        },
        {
          "label": "RimWorld Wiki – field tending and rescue",
          "url": "https://rimworldwiki.com/wiki/Drafting"
        },
        {
          "label": "RimWorld Wiki – infection risk after tending",
          "url": "https://rimworldwiki.com/wiki/Infection"
        }
      ]
    },
    {
      "category": "biomes",
      "id": "temperate-forest",
      "title": "Temperate Forest",
      "summary": "With five good growing days left, the same rice crop can mature on rich soil and miss the deadline on ordinary soil. Pick the clearing before you sow.",
      "facts": [
        "Rice takes about 3.96 days on rich soil.",
        "Allow about 5.54 days on ordinary soil.",
        "These growth times exclude sowing and harvesting."
      ],
      "sections": [
        {
          "h": "Keep the best clearing for the last sowing",
          "body": "<p>Temperate forest gives you trees for building and fertile clearings for crops. Before laying out a workshop, inspect the open ground near your food store. If one clearing has rich soil and another has ordinary soil, try putting the workshop beside the rich patch so it stays available for a late crop.</p><p>Draw a separate growing zone around the rich tiles. That lets you plant a small block of rice without committing a grower to the surrounding slower ground. Check for trees that still need cutting before you count the space as ready.</p>"
        },
        {
          "h": "Compare three plots against a five-day window",
          "body": "<p>Suppose a rice plant has just been sown. You expect five days of suitable conditions and want half a day for harvesting and hauling. That leaves 4.50 days for growth. The following times include the plant’s nightly rest.</p><ul><li><strong>Rich soil at 140% fertility.</strong> About 3.96 days to maturity leaves 0.54 days beyond your work allowance.</li><li><strong>Ordinary soil at 100%.</strong> About 5.54 days to maturity misses the growth deadline by 1.04 days.</li><li><strong>Stony soil at 70%.</strong> About 7.91 days to maturity misses it by 3.41 days.</li></ul><p>The margin belongs to each plant. If the last row goes in a day after the first, even the rich plot misses your planned cutoff for that row. Start with the area your grower can finish today.</p>"
        },
        {
          "h": "What to count for winter",
          "body": "<p>Inspect a rice plant when the weather turns. A reduced temperature multiplier means the ideal calendar is too optimistic. Keep the unharvested rice out of your <a href=\"/farming/winter-food-calculator/\">winter food calculation</a> and check how long your existing stock will last.</p><p>If you have six suitable days instead of five, ordinary soil looks close. But six minus your half-day allowance leaves 5.50 days, still a little short of 5.54. Treat any harvest from that patch as extra food.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare crops",
          "href": "/farming/crop-guide"
        },
        {
          "label": "Soil fertility",
          "href": "/farming/soil-fertility"
        },
        {
          "label": "Winter food calculator",
          "href": "/farming/winter-food-calculator"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld base game, outdoor rice with suitable light and temperature. The five-day window and half-day work allowance are examples. Times use rounded growth estimates.",
      "references": [
        {
          "label": "RimWorld Wiki · Wood and fertile clearings",
          "url": "https://rimworldwiki.com/wiki/Temperate_forest"
        },
        {
          "label": "RimWorld Wiki · Soil fertility and temperature effects",
          "url": "https://rimworldwiki.com/wiki/Plants"
        },
        {
          "label": "RimWorld Wiki · Growth including nightly rest",
          "url": "https://rimworldwiki.com/wiki/Rice_plant"
        },
        {
          "label": "RimWorld Wiki · Choosing crops by zone",
          "url": "https://rimworldwiki.com/wiki/Growing_zone"
        }
      ]
    },
    {
      "category": "biomes",
      "id": "desert",
      "title": "Desert Survival: First Harvest and Cooling",
      "summary": "Keep your shelter off the best growing patch. Compare rice and potatoes against the day your food runs out, then budget wood for a cool room.",
      "facts": [
        "Ordinary Desert",
        "70% minimum for rice and potatoes",
        "10 wood per day per passive cooler",
        "17°C passive cooling limit"
      ],
      "sections": [
        {
          "h": "Mark the field before placing the walls",
          "body": "<p>On an ordinary Desert map, look for a patch of 100% soil first. Mark it for crops and put the first shelter beside it on buildable ground. Wild animals and arable land are scarce here. Covering the patch with rooms can cost you the only harvest that would arrive before your starting food runs out.</p><p>Check the tile’s temperatures and growing period. A cold desert can leave you with a short season. On a hot tile, decide where people can get out of the heat while the field grows. This plan assumes outdoor planting conditions are suitable now.</p>"
        },
        {
          "h": "Will the crop beat your food deadline?",
          "body": "<p>Suppose you have <strong>seven days of food</strong> and can sow immediately. Count from sowing, then allow time to harvest and haul. These estimates include nightly plant rest and assume good light, suitable temperatures and normal yield.</p><ul><li><strong>100% soil.</strong> Rice takes about 5.54 days. You have roughly 1.46 days left for delays and work. Potatoes take about 10.71 days, too late for this first meal.</li><li><strong>70% ground.</strong> Rice takes about 7.91 days and potatoes about 12.17. Even the rice misses the deadline by about 0.91 day before harvest work. Secure more food first.</li><li><strong>Sand.</strong> Ordinary sand has 10% fertility. Both crops require at least 70%. A larger zone on sand cannot solve this shortage.</li></ul>"
        },
        {
          "h": "When potatoes earn the poorer ground",
          "body": "<p>Once you have enough food to wait, compare harvests on the same 70% patch. At full yield, 12 rice plants give 72 rice in about 7.91 days. The same space gives 132 potatoes in about 12.17 days. That averages about <strong>9.1 rice or 10.8 potatoes per day</strong> across the patch, ignoring time between plantings.</p><p>Choose rice for an earlier delivery. Choose potatoes here for more units per growing day if you can wait for the whole field. Those averages describe production over time. You still need food on hand until harvest.</p>"
        },
        {
          "h": "How long can the cool room last?",
          "body": "<p>If you have researched passive cooling, one passive cooler costs 50 wood to build. Check its actual fuel level before planning a second room. A full 50 wood lasts five days at 10 wood per day. To keep that full unit going for seven days, reserve another <strong>20 wood</strong> for refueling. That assumes continuous use and no other draws on the reserve.</p><p>Use the room for people. A passive cooler cannot cool below 17°C, so it cannot refrigerate a harvest. For cold storage, use a powered cooler with its cold side facing the enclosed, roofed room and its hot side exhausting outdoors. Check the room temperature before moving perishables in.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare outdoor crops",
          "href": "/farming/crop-guide"
        },
        {
          "label": "Calculate food until harvest",
          "href": "/farming/winter-food-calculator"
        },
        {
          "label": "Plan a freezer",
          "href": "/base-building/freezer-design"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "datePublished": "2026-05-24",
      "scope": "Unmodded Desert, outdoor crops at normal yield. Illustrative estimates from the listed community references. Extreme Desert excluded.",
      "references": [
        {
          "label": "RimWorld Wiki · Arable land, wildlife, wood and climate",
          "url": "https://rimworldwiki.com/wiki/Desert"
        },
        {
          "label": "RimWorld Wiki · Sand and soil fertility",
          "url": "https://rimworldwiki.com/wiki/Terrain"
        },
        {
          "label": "RimWorld Wiki · Rice growth and yield",
          "url": "https://rimworldwiki.com/wiki/Rice_plant"
        },
        {
          "label": "RimWorld Wiki · Potato growth and yield",
          "url": "https://rimworldwiki.com/wiki/Potato_plant"
        },
        {
          "label": "RimWorld Wiki · Construction, fuel and temperature limit",
          "url": "https://rimworldwiki.com/wiki/Passive_cooler"
        },
        {
          "label": "RimWorld Wiki · Power, enclosure and hot side",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        }
      ]
    },
    {
      "category": "biomes",
      "id": "ice-sheet",
      "title": "Ice Sheet",
      "summary": "Check for stony soil and a steam geyser before committing to hydroponics. One geothermal generator can run a small indoor farm, but a single extra heater can erase your margin.",
      "facts": [
        "One geothermal generator supplies 3,600 W.",
        "A sun lamp uses 2,900 W from 06:00 to 19:12.",
        "Each powered basin draws 70 W around the clock."
      ],
      "sections": [
        {
          "h": "Check the ground before you buy basins",
          "body": "<p>Inspect the edges of hills and mountains for patches of stony soil. If you find ground suitable for your crop, enclose it, roof the room and provide heat and a sun lamp. Starting on that patch saves the continuous power draw of basins. Keep food in reserve while you set up. Animals are scarce on the ice sheet.</p><p>Look for a nearby steam geyser too. Enclosing one can warm a shelter before you have electric heating. Keep an eye on the room temperature. Heat continues after you build a geothermal generator, and a small sealed room can overheat. Open a vent to release excess heat.</p>"
        },
        {
          "h": "Can one generator run four basins?",
          "body": "<p>Assume a dedicated 3,600 W geothermal supply, no battery, one sun lamp and two heaters both actively heating. The only other loads are four hydroponics basins inside the lit area. Count every device at the same moment.</p><ul><li><strong>With the lamp on</strong>, the heaters draw 2 × 175 = 350 W and the basins draw 4 × 70 = 280 W. Add 2,900 W for the lamp to get 3,530 W. Just 70 W remains.</li><li><strong>With the lamp off</strong>, the same heaters and basins draw 630 W. That leaves 2,970 W spare. Checking the grid at midnight can make a struggling farm look comfortable.</li></ul><p>A fifth basin would use the last 70 W during the day. If the room instead needs a third active heater, even the four-basin setup reaches 3,705 W, a deficit of 105 W. Add power or reduce the load before planting. Neither calculation guarantees that two heaters can warm your particular room.</p>"
        },
        {
          "h": "When the room looks warm but the crop fails",
          "body": "<p>Check the grid while the lamp is on and the heaters are working. A heater drawing just 17 W has reached its target and can return to 175 W as the room cools. Check basin power separately after dark. Plants in unpowered basins wither quickly even when the room stays warm.</p><p>If keeping the basins online is the problem, use any suitable soil first. That removes the pump load and one way to lose a crop. The room still needs heat and light. Keep an emergency food supply for interruptions such as solar flares.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan geothermal power",
          "href": "/power/geothermal"
        },
        {
          "label": "Compare crops",
          "href": "/farming/crop-guide"
        },
        {
          "label": "Budget food until harvest",
          "href": "/farming/winter-food-calculator"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "Unmodded RimWorld 1.6 Ice Sheet, standard indoor crops. Assumes geothermal power, sun lamps and hydroponics are unlocked. Sea Ice excluded.",
      "references": [
        {
          "label": "RimWorld Wiki · Stony soil, wildlife and shelter",
          "url": "https://rimworldwiki.com/wiki/Ice_sheet"
        },
        {
          "label": "RimWorld Wiki · Geyser heat and electrical output",
          "url": "https://rimworldwiki.com/wiki/Geothermal_generator"
        },
        {
          "label": "RimWorld Wiki · Lamp schedule and draw",
          "url": "https://rimworldwiki.com/wiki/Sun_lamp"
        },
        {
          "label": "RimWorld Wiki · Continuous load and power failures",
          "url": "https://rimworldwiki.com/wiki/Hydroponics_basin"
        },
        {
          "label": "RimWorld Wiki · Active and standby power",
          "url": "https://rimworldwiki.com/wiki/Heater"
        }
      ]
    },
    {
      "category": "biomes",
      "id": "jungle",
      "title": "Jungle",
      "summary": "On a tropical rainforest map, decide which colonists to protect before your penoxycyline runs low. Count the next three rounds and leave a backup doctor available.",
      "facts": [
        "Rainforest disease events average 35 days apart.",
        "Penoxycyline blocks three diseases.",
        "Each crafted dose costs two neutroamine."
      ],
      "sections": [
        {
          "h": "Read the biome name on the world map",
          "body": "<p>This guide covers tropical rainforest. The dense vegetation and long growing opportunities make it tempting to put everyone to work clearing land. Before sending your only doctor away, check who would tend the colony if that pawn came down with malaria.</p><p>The rainforest has a mean interval of 35 days between disease events, compared with 50 in temperate forest. Those figures describe averages. You can still have a second outbreak while the first group is recovering.</p>"
        },
        {
          "h": "Which jobs would stop if someone got sick?",
          "body": "<p>Suppose one pawn handles most tending and another is your only dependable cook. If you have limited stock, consider covering those two first. Set up a second colonist to tend patients and have someone ready to take over meals. If several people can cook but only one can grow your next crop, change your second choice.</p><p>While active, penoxycyline prevents malaria, sleeping sickness and plague. It does nothing for flu, wound infections or an illness already under way. If the alert has already fired, check who actually got sick and arrange care for them.</p>"
        },
        {
          "h": "Can eight doses cover four colonists?",
          "body": "<p>Plan for 15 days, starting with nobody protected. Use a five-day schedule. Give the first round on day 1 and repeat on days 6 and 11. Day 16 starts the next budget.</p><ul><li><strong>Four colonists.</strong> Three rounds take 12 doses. Your eight cover the first two rounds. You need four more by day 11.</li><li><strong>Two priority colonists.</strong> Three rounds take six doses, leaving two. You can cover one more round for the same pair on day 16 if nothing else uses that stock.</li></ul><p>If you have researched Penoxycyline production and built a drug lab, crafting the four missing doses costs eight neutroamine. Check that stock before committing to the larger group. Recount after a missed dose or a change in the roster.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare temperate forest",
          "href": "/biomes/temperate-forest"
        },
        {
          "label": "Disease guide",
          "href": "/medical/disease-guide"
        },
        {
          "label": "Drug guide",
          "href": "/medical/drug-guide"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "scope": "RimWorld base game, tropical rainforest. The example assumes on-time doses and no other use of the stock. Disease intervals are biome averages.",
      "references": [
        {
          "label": "RimWorld Wiki · Rainforest conditions and disease events",
          "url": "https://rimworldwiki.com/wiki/Tropical_rainforest"
        },
        {
          "label": "RimWorld Wiki · Disease interval for comparison",
          "url": "https://rimworldwiki.com/wiki/Temperate_forest"
        },
        {
          "label": "RimWorld Wiki · Prevention, timing and crafting",
          "url": "https://rimworldwiki.com/wiki/Penoxycyline"
        },
        {
          "label": "RimWorld Wiki · Malaria and existing cases",
          "url": "https://rimworldwiki.com/wiki/Malaria"
        }
      ]
    },
    {
      "category": "biomes",
      "id": "tundra",
      "title": "Tundra Survival from Landing to the First Thaw",
      "summary": "Pick a tundra tile, heat one room with scarce wood and calculate how much rice has to survive the gap between the last harvest and next spring’s crop.",
      "facts": [
        "0–20 growing days",
        "10 wood/day per roofed fire",
        "80 textiles per parka",
        "2,900 W sun lamp"
      ],
      "sections": [
        {
          "h": "Read the growing period before you land",
          "body": "<p>For a first tundra colony in RimWorld 1.7, look for a tile near the upper end of the biome’s <strong>0–20 day growing period</strong>. A warm stretch buys time to gather wood and sew clothing. On a tile with zero growing days, cross outdoor crops off the opening plan. Identify a nearby trading partner and decide how to feed the colony until indoor farming works.</p><p>After landing, find a patch of usable soil close to shelter. Keep it clear of bedrooms and stockpiles. You may want to put a greenhouse over that soil later. Check the Wildlife tab before planning a hunt. A herd passing through today may be gone when the pantry runs low.</p>"
        },
        {
          "h": "Spend wood on the first night",
          "body": "<p>Heat one roofed room for beds and cooking. A campfire costs 20 wood to build and starts full. Under a roof it burns about 10 wood per day. If you land with 50 wood and spend 20 on the fire, the remaining 30 provides about three more days after its first two, assuming continuous use. Check that someone can refuel it. An exposed fire burns through fuel much faster in snow.</p><p>Compare each colonist’s minimum comfortable temperature with the outdoor reading. Give the warmest gear to the person who has to walk farthest. Once Complex clothing is available, a parka uses 80 units of a suitable textile or leather. Check your stock by material. Two small piles of different hides may leave the tailor unable to finish a single garment.</p>"
        },
        {
          "h": "Count days until food is back in storage",
          "body": "<p>Consider a tile with 40 days between the last harvest and the next planting. Allow six more days for rice on ordinary soil in good conditions. Three adults at roughly two simple meals per day need <strong>3 × 2 × 46 = 276 meals</strong> for that gap. If 24 packaged meals are already set aside, that leaves 252 meals to cook.</p><p>At 10 rice per meal, that is 2,520 rice. With a full yield of six per plant, you need 420 successful plant harvests. A 10×14 plot would have to mature three times just for the reserve. Three ideal growth cycles take about 16.6 days, leaving very little time in a 20-day season for sowing, harvesting and cold weather. The colony still needs summer food, too.</p><p>Use the <a href=\"/farming/winter-food-calculator\">winter food calculator</a> with the stock you actually hauled in. Count pets, visitors and crop losses separately. Raw rice lasts around 40 days at room temperature, so a 46-day plan also needs cold storage or longer-lasting provisions. Check the storeroom during warm spells.</p>"
        },
        {
          "h": "Choose a smaller winter project",
          "body": "<p>If the crop falls short, buy food while a caravan is available and reserve hunting for animals you can reach and haul back safely. A planned greenhouse cannot feed anyone until it produces a harvest.</p><p>With ordinary soil, a roofed greenhouse can grow rice without hydroponic basins. The sun lamp alone draws 2,900 W during its lit hours. Add two active heaters at 175 W each and the room draws <strong>3,250 W</strong> before the rest of the base. Check the <a href=\"/power/power-grid-design\">power grid</a> when the lamp switches on. Confirm that the room stays warm overnight before you count on its crop.</p>"
        }
      ],
      "related": [
        {
          "label": "Winter food calculator",
          "href": "/farming/winter-food-calculator"
        },
        {
          "label": "Budget battery storage",
          "href": "/power/power-grid-design"
        },
        {
          "label": "Plan a small freezer",
          "href": "/base-building/freezer-design"
        },
        {
          "label": "Compare outdoor crops",
          "href": "/farming/crop-guide"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Tundra growing seasons and wildlife · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Tundra"
        },
        {
          "label": "Fuel and starting capacity · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Campfire"
        },
        {
          "label": "Crafting requirements · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Parka"
        },
        {
          "label": "Meal consumption · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "Ingredients per meal · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "Yield, growing time and shelf life · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Rice"
        },
        {
          "label": "Light and power demand · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Sun_lamp"
        },
        {
          "label": "Heating loads · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Heater"
        },
        {
          "label": "Working with different types of hide · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Patchleather"
        }
      ]
    },
    {
      "category": "factions",
      "id": "empire",
      "title": "Empire",
      "summary": "Send the noble who can actually open trade. The Empire checks the rank of the negotiator, and an imperial ship requires a higher title than a visiting caravan.",
      "facts": [
        "Caravans and settlements require Knight or Dame.",
        "Trade ships require Baron or Baroness.",
        "Hostility disables permits."
      ],
      "sections": [
        {
          "h": "Choose who receives the honor",
          "body": "<p>Pick a colonist capable of Social who can travel with your caravans. Give them honor rewards from imperial quests. When a tribute collector visits, the person who trades gold or prisoners receives the honor. If your best negotiator hands over gold on behalf of another colonist, the honor goes to the negotiator.</p>"
        },
        {
          "h": "Finish the promotion before leaving",
          "body": "<p>The first honor point grants Freeholder automatically. Later promotions need a bestowing ceremony. Novice has no throne room requirement. From Acolyte, prepare the assigned room for the next title and keep it compliant through the ceremony.</p><p>A Knight at home cannot unlock a deal at a distant imperial settlement. Include the title holder in the caravan and let them initiate the trade. For an incoming ship, check for Baron or Baroness instead.</p>"
        },
        {
          "h": "Weigh support against rebellion",
          "body": "<p>Acolyte and higher titles open permits. Reusing one during cooldown costs honor. Before attacking the Empire for equipment, check which rescues or military responses rely on those permits. Hostility leaves existing titles in place but suspends access until relations recover.</p>"
        }
      ],
      "related": [
        {
          "label": "Royalty DLC Guide",
          "href": "/dlc/royalty/"
        },
        {
          "label": "Outlanders",
          "href": "/factions/outlanders/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld on PC with Royalty enabled, unmodded.",
      "references": [
        {
          "label": "RimWorld Wiki – trade rank and negotiator",
          "url": "https://rimworldwiki.com/wiki/Empire"
        },
        {
          "label": "RimWorld Wiki – honor, ceremonies, demands and permits",
          "url": "https://rimworldwiki.com/wiki/Titles"
        },
        {
          "label": "Ludeon Studios – Royalty",
          "url": "https://rimworldgame.com/royalty/"
        }
      ]
    },
    {
      "category": "factions",
      "id": "pirates",
      "title": "Pirates",
      "summary": "Save diplomatic gifts for another faction. A standard pirate gang stays hostile. Spend the first moments of a raid checking weapons and protecting anyone working outside.",
      "facts": [
        "Pirate goodwill stays at −100.",
        "Look for explosive weapons before grouping up.",
        "Check loyalty before assigning a warden."
      ],
      "sections": [
        {
          "h": "Read the equipment before choosing cover",
          "body": "<p>Pirates have a spacer technology rating, but their equipment can resemble industrial outlanders. Inspect the approaching group for guns, close fighters and incendiary launchers. A shooter with a short-range weapon presents a different threat from someone who can set the entrance on fire.</p>"
        },
        {
          "h": "One entrance, two different raids",
          "body": "<p>Picture a wooden stockroom beside your main gate. A second path leads from the fields to a side door. Pause and select the approaching pirates one at a time. Start with the equipment you can actually see.</p><ul><li><strong>You spot a launcher that starts fires.</strong> Bring the field worker through the side door if the path is clear. Choose a firing position away from the stockroom. If the gate catches fire, can the last defender leave without crossing the burning tiles?</li><li><strong>You see a shotgun and a melee weapon instead.</strong> Check the blind corner beside the gate. A shooter holding that corner might meet the melee attacker first. Pull the shooter back until a second defender can see the approach.</li></ul><p>Compare the two plans before unpausing. In the first, mark the escape path. In the second, mark where the approaching fighter comes into view. Recheck if another group enters from a different direction.</p>"
        },
        {
          "h": "Pick a position that survives the first exchange",
          "body": "<p>Bring workers back before enemies reach the doorway. Put shooters near wall corners and choose a second firing position beyond the first. Against incendiaries, keep defenders away from wooden stores. If someone rushes the corner, move the shooter while another colonist still has a clear shot.</p>"
        },
        {
          "h": "Decide whom to capture",
          "body": "<p>An enclosed prison with a free prisoner bed or sleeping spot lets you take a downed survivor. Check their skills and loyalty before committing a warden. Ordinary recruitment cannot turn an unwaveringly loyal prisoner. Releasing a captive will not change the gang’s locked goodwill.</p>"
        }
      ],
      "related": [
        {
          "label": "Outlanders",
          "href": "/factions/outlanders/"
        },
        {
          "label": "Ranged Combat",
          "href": "/combat/ranged-combat/"
        },
        {
          "label": "Blood and Injury System",
          "href": "/medical/blood-injury-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-31",
      "scope": "Unmodded PC game, ordinary pirate gangs and standard recruitment. Special factions and DLC conversion methods excluded.",
      "references": [
        {
          "label": "RimWorld Wiki – gang relations and equipment",
          "url": "https://rimworldwiki.com/wiki/Pirates"
        },
        {
          "label": "RimWorld Wiki – positioning and fallback",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – ignition risk",
          "url": "https://rimworldwiki.com/wiki/Fire"
        },
        {
          "label": "RimWorld Wiki – capture and loyalty",
          "url": "https://rimworldwiki.com/wiki/Prisoner"
        }
      ]
    },
    {
      "category": "factions",
      "id": "tribals",
      "title": "Tribals",
      "summary": "Check whether the tribe can make peace, then count attackers. A large group carrying bows and spears can overwhelm a thin firing line before your guns win the exchange.",
      "facts": [
        "Gentle starts neutral.",
        "Fierce can become friendly.",
        "Savage stays hostile."
      ],
      "sections": [
        {
          "h": "Decide if a gift can prevent another raid",
          "body": "<p>A fierce tribe starts hostile but can return to neutral once goodwill reaches zero. If the faction is savage, keep your gift. Its relations cannot improve. Ideology also has permanently hostile cannibal tribes and initially neutral nudist tribes. Check the specific faction in a world with extra variants.</p>"
        },
        {
          "h": "Split the archers from the rush",
          "body": "<p>Use cover facing the bow users and keep a narrow approach available for the melee group. Give several shooters the same approaching target if it is about to reach your line. Once a spear carrier gets adjacent, the engaged shooter loses the chance to keep firing. Have a second position ready in case numbers force a retreat.</p>"
        },
        {
          "h": "Weigh a captive against a new ally",
          "body": "<p>A tribal recruit can take substantial warden effort. Check resistance and loyalty before reserving a cell. If the prisoner belongs to a fierce tribe you hope to trade with, release can gain goodwill instead. An allied tribe can provide trade opportunities, but you cannot request emergency military aid from it by comms console.</p>"
        }
      ],
      "related": [
        {
          "label": "Outlanders",
          "href": "/factions/outlanders/"
        },
        {
          "label": "Ranged Combat",
          "href": "/combat/ranged-combat/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC, standard tribes. Cannibal and nudist variants require Ideology.",
      "references": [
        {
          "label": "RimWorld Wiki – tribe types and large raids",
          "url": "https://rimworldwiki.com/wiki/Tribes"
        },
        {
          "label": "RimWorld Wiki – weapons, recruitment and alliances",
          "url": "https://rimworldwiki.com/wiki/Factions"
        },
        {
          "label": "RimWorld Wiki – focus and fallback",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – warden options",
          "url": "https://rimworldwiki.com/wiki/Prisoner"
        }
      ]
    },
    {
      "category": "factions",
      "id": "outlanders",
      "title": "Outlanders",
      "summary": "Check the union’s name and current goodwill before deciding whether to trade or fortify. Even a hostile rough union can become a trading partner.",
      "facts": [
        "Industrial weapons",
        "Civil starts neutral",
        "Rough starts hostile"
      ],
      "sections": [
        {
          "h": "Identify a negotiable enemy",
          "body": "<p>Outlanders can field guns much like pirates. If the faction is hostile, prepare cover against gunfire even if you intend to make peace. The opportunity comes after the fight, when you can improve relations with a union that attacked you.</p>"
        },
        {
          "h": "Set a target for the first gift",
          "body": "<p>A hostile union needs to reach <strong>0 goodwill</strong> for neutrality. Compare the gift preview against the gap. For example, starting at −12, a preview of +9 still leaves −3. Releasing a prisoner can help close the gap, but check the actual change. Save ordinary trading for when relations permit it.</p>"
        },
        {
          "h": "Keep an ally available",
          "body": "<p>From neutral, +75 goodwill earns an alliance. Allied outlanders can answer requests for specific traders and emergency military support through a comms console. Calling for help costs goodwill. Rough unions also drift downward when relations are well above their natural range, so recheck their status before counting on aid.</p>"
        }
      ],
      "related": [
        {
          "label": "Pirates",
          "href": "/factions/pirates/"
        },
        {
          "label": "Tribals",
          "href": "/factions/tribals/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – union types and equipment",
          "url": "https://rimworldwiki.com/wiki/Outlanders"
        },
        {
          "label": "RimWorld Wiki – diplomatic thresholds and support",
          "url": "https://rimworldwiki.com/wiki/Factions"
        },
        {
          "label": "RimWorld Wiki – cover under fire",
          "url": "https://rimworldwiki.com/wiki/Combat"
        }
      ]
    },
    {
      "category": "factions",
      "id": "mechanoid-hive",
      "title": "Mechanoid Hive",
      "summary": "If a hive raid catches your haulers outside, check how the attackers arrived and which machines can reach the return path. You cannot negotiate a truce with this faction.",
      "facts": [
        "Permanent hostility",
        "Breach raids",
        "Scythers",
        "Lancers",
        "EMP adaptation"
      ],
      "sections": [
        {
          "h": "Decide whether there is time to regroup",
          "body": "<p>A breach raid or an attack emerging from water can be moving on you immediately. Pull workers away from the approach first. If an ordinary group is still staging, use that time to gather your defenders and put an EMP thrower in position.</p><p>Waiting for the weather to break is a poor escape plan. Hive machines can keep fighting through extreme temperatures and fire. Hunger and pain will not wear them down, and a solar flare will not switch them off.</p>"
        },
        {
          "h": "Choose a route for the last hauler",
          "body": "<p>Imagine a worker returning across an open yard. A lancer covers the straight path while a scyther is racing toward the sheltered side door. Sending the worker straight home risks a devastating single shot. Going around the corner buys cover from the lancer but could put the worker in melee range.</p><p>If the scyther will reach the door first, concentrate fire there before committing to the detour. If the doorway is already clear, get the worker behind the wall and shift attention to the lancer. The order depends on which machine threatens the crossing.</p>"
        },
        {
          "h": "Give the EMP thrower a specific job",
          "body": "<p>Save an EMP grenade for the machine that could cut off the retreat. Have other shooters ready to hit it during the stun. The grenade itself deals no physical damage, and a stunned mech adapts for a time. Throwing the next grenade immediately at the same target wastes the opening. Check for friendly turrets in the blast area as they can be disabled too.</p>"
        },
        {
          "h": "When a friendly machine joins the hive",
          "body": "<p>With Biotech, a mechanitor can make allied mechs. A mech left uncontrolled too long can turn feral and join the enemy. Restore control while that is still possible. Once it belongs to the hostile hive, you cannot tame it or convert it back.</p>"
        }
      ],
      "related": [
        {
          "label": "Prepare for mechanoid combat",
          "href": "/combat/mechanoids/"
        },
        {
          "label": "Plan a mechanitor colony",
          "href": "/dlc/biotech/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld on PC, unmodded hive raids. The friendly mech example requires Biotech and the yard scenario is a tactical illustration.",
      "references": [
        {
          "label": "RimWorld Wiki – Hive hostility, raid patterns and unit roles",
          "url": "https://rimworldwiki.com/wiki/Mechanoid_hive"
        },
        {
          "label": "RimWorld Wiki – Stun, adaptation and friendly equipment",
          "url": "https://rimworldwiki.com/wiki/EMP_grenades"
        }
      ]
    },
    {
      "category": "factions",
      "id": "insects",
      "title": "Insects",
      "summary": "Check for hives before planning the fight. An infestation inside a mountain can grow if left alone. Bugs erupting around a deep drill attack immediately and leave no hive to clear.",
      "facts": [
        "Keep three standing spots behind a doorway.",
        "Clear workers before hurting a bug.",
        "Inspect adjoining rooms for hives."
      ],
      "sections": [
        {
          "h": "Locate the dangerous rooms",
          "body": "<p>For a random infestation, the center needs overhead mountain, temperature above −17 °C and a colony structure within 30 tiles. A fully enclosed single tile cannot serve as the center. Dark areas deep inside the mountain are attractive, so a separate warm, dark cavern can draw risk away from bedrooms.</p><p>Treat a lure room as a preference, never a guarantee. Hives can appear beyond the eligible center, even across walls. Quests can use different placement rules.</p>"
        },
        {
          "h": "Make the insects fight through a door",
          "body": "<p>Move civilians out of the approach before the first shot. Hurting one insect can provoke the entire group. Leave a one-tile doorway clear and put three melee defenders side by side immediately behind it, with shooters farther back. The opening limits how many attackers can reach the defenders together.</p>"
        },
        {
          "h": "Decide whether heat is worth the risk",
          "body": "<p>A prepared burn room can work, but indoor fire can heat the entire room and spread to supplies. Avoid improvising one in occupied quarters. After the fight, search the adjacent tunnels for surviving hives. They can reproduce and release more insects, so finish clearing them before restoring normal work.</p>"
        }
      ],
      "related": [
        {
          "label": "Ranged Combat",
          "href": "/combat/ranged-combat/"
        },
        {
          "label": "Armor Guide",
          "href": "/combat/armor-guide/"
        },
        {
          "label": "Arrange melee defenders",
          "href": "/combat/melee-combat/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game.",
      "references": [
        {
          "label": "RimWorld Wiki – center rules, hive behavior and chokepoints",
          "url": "https://rimworldwiki.com/wiki/Infestation"
        },
        {
          "label": "RimWorld Wiki – indoor fire hazards",
          "url": "https://rimworldwiki.com/wiki/Fire"
        }
      ]
    },
    {
      "category": "storyteller-ai",
      "id": "cassandra-classic",
      "title": "Cassandra Classic",
      "summary": "Choose Cassandra if you want recurring pressure and a reason to keep repairs moving. When the first serious incident hits, keep enough defenders and supplies for a possible second one.",
      "facts": [
        "A major threat window can hold two events.",
        "A cycle lasts 10.6 days.",
        "Difficulty is a separate setting."
      ],
      "sections": [
        {
          "h": "Mark a window instead of a raid date",
          "body": "<p>The regular major-threat cycle starts on day 11. It spans 4.6 active days followed by six inactive days. The next window therefore opens on day 21.6. The active phase can contain one or two major threats. This schedule does not predict the exact attack time or cover every event in the game.</p>"
        },
        {
          "h": "Choose the first repair after a fight",
          "body": "<p>If the first attack opens a wall and ruins the dining room, close the breach and restore a covered position first. Keep a second defender near the entrance while the injured recover. Save the dining room rebuild or a long trip for a less exposed moment.</p>"
        },
        {
          "h": "Change the setting that caused trouble",
          "body": "<p>If defenders cannot cope with a single attack, check difficulty and compare colony growth with equipment. Wealth and pawn points both feed the threat calculation. If individual fights feel fair but the next one interrupts recovery, try Phoebe for longer gaps. Both settings can be changed mid-game.</p>"
        }
      ],
      "related": [
        {
          "label": "Phoebe Chillax",
          "href": "/storyteller-ai/phoebe-chillax/"
        },
        {
          "label": "Ranged Combat",
          "href": "/combat/ranged-combat/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Standard unmodded PC major-threat scheduling with threats enabled. Excludes quests, custom incidents and wealth-independent scaling.",
      "references": [
        {
          "label": "RimWorld Wiki – major threat cycle",
          "url": "https://rimworldwiki.com/wiki/Cassandra_Classic"
        },
        {
          "label": "RimWorld Wiki – threat size factors",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        },
        {
          "label": "RimWorld Wiki – changing storyteller and difficulty",
          "url": "https://rimworldwiki.com/wiki/AI_Storytellers"
        },
        {
          "label": "RimWorld Wiki – major threat intervals",
          "url": "https://rimworldwiki.com/wiki/Phoebe_Chillax"
        },
        {
          "label": "RimWorld Wiki – covered firing positions",
          "url": "https://rimworldwiki.com/wiki/Combat"
        }
      ]
    },
    {
      "category": "storyteller-ai",
      "id": "phoebe-chillax",
      "title": "Phoebe Chillax",
      "summary": "Pick Phoebe for more time between major threats. Check defenses after a building boom because the attack at the end of the lull can still hit as hard as Cassandra’s.",
      "facts": [
        "One regular major threat per active window.",
        "The cycle spans 16 days.",
        "Quiet time can hide a growing equipment gap."
      ],
      "sections": [
        {
          "h": "Read the first two windows",
          "body": "<p>The first active period runs from day 13 to day 21, followed by eight days off. The next active period starts on day 29. One major threat can arrive early in one window and late in the next. Do not count 16 days forward from the last alarm and assume that marks the next attack.</p>"
        },
        {
          "h": "Use the break to test the new base",
          "body": "<p>Suppose a new workshop and extra colonists arrived during the quiet stretch. Open History and check wealth in Statistics. Compare the new population with the number of equipped defenders and walk the route from the workshop to cover. Colony wealth and pawn points both contribute to raid strength. A longer interval does not remove those inputs.</p>"
        },
        {
          "h": "When the next threat feels too large",
          "body": "<p>A manhunter pack and enemies dropping into the center of the colony can demand different responses even at similar points. If the pace suits you, keep Phoebe and adjust difficulty. Switch to Cassandra if you prefer more frequent pressure and less time between defensive tests.</p>"
        }
      ],
      "related": [
        {
          "label": "Cassandra Classic",
          "href": "/storyteller-ai/cassandra-classic/"
        },
        {
          "label": "Armor Guide",
          "href": "/combat/armor-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Standard unmodded PC major-threat scheduling with threats enabled. Excludes quests, custom incidents and wealth-independent scaling.",
      "references": [
        {
          "label": "RimWorld Wiki – major threat intervals",
          "url": "https://rimworldwiki.com/wiki/Phoebe_Chillax"
        },
        {
          "label": "RimWorld Wiki – threat size factors",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        },
        {
          "label": "RimWorld Wiki – changing storyteller and difficulty",
          "url": "https://rimworldwiki.com/wiki/AI_Storytellers"
        },
        {
          "label": "RimWorld Wiki – major threat cycle",
          "url": "https://rimworldwiki.com/wiki/Cassandra_Classic"
        }
      ]
    },
    {
      "category": "storyteller-ai",
      "id": "randy-random",
      "title": "Randy Random",
      "summary": "Should you send your best defenders away just after a raid? Test the home roster against two threats in a row and compare Randy’s raid points with quest threats.",
      "facts": [
        "No reliable post-raid break",
        "Ordinary raid factor 0.5× to 1.5×",
        "Separate quest calculation"
      ],
      "sections": [
        {
          "h": "Can the caravan leave today?",
          "body": "<p>Leave only if the colonists staying home can handle another attack now. Randy Random can send major threats close together. Winning the last fight gives you no dependable departure window.</p><p>Try this roster check. You have six defenders, two recovering and two more booked for a trade run. That leaves two ready at home. Suppose your fallback needs one shooter at each of two doors and someone free to rescue a casualty. You need three people. Keep one traveler home or wait until one of the injured defenders is ready. The extra person covers a job, not a guaranteed victory.</p>"
        },
        {
          "h": "Why the last raid is a poor benchmark",
          "body": "<p>Suppose an ordinary raid has <strong>800 points</strong> before Randy’s random factor. At 0.5× it gets 400 points. At 1.5× it gets 1,200. That is a threefold spread with the starting budget held constant. These are points, not a count of enemies. Raid type can change the result further.</p><p>Even the usual 10,000-point cap comes <strong>before</strong> this roll. At the cap, the upper end of this step is 15,000 points. If your small home squad barely survived a light attack, use the jobs it struggled to cover to decide who stays behind.</p>"
        },
        {
          "h": "Should you take a two-star quest instead?",
          "body": "<p>A quest with a major threat uses a separate calculation. Consider an ordinary non-endgame quest starting from the same hypothetical 800 points. Two stars double that to 1,600. The quest factor of 0.7× to 1.3× gives <strong>1,120 to 2,080</strong> points at this step. Do not apply Randy’s multiplier again.</p><p>Even the low end in that example approaches the high end of the ordinary raid. If the quest would need your traveling shooters back, keep them at home until the threat is dealt with or decline the offer. A quiet few days before the quest cannot tell you what else will arrive.</p>"
        }
      ],
      "related": [
        {
          "label": "Compare Cassandra Classic",
          "href": "/storyteller-ai/cassandra-classic"
        },
        {
          "label": "Compare Phoebe Chillax",
          "href": "/storyteller-ai/phoebe-chillax"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-18",
      "datePublished": "2026-05-24",
      "scope": "Unmodded RimWorld on PC. Community-documented storyteller settings, before raid type adjustments. Example budgets and defenders are hypothetical. Endgame events excluded.",
      "references": [
        {
          "label": "RimWorld Wiki · Randy’s event timing and random points range",
          "url": "https://rimworldwiki.com/wiki/Randy_Random"
        },
        {
          "label": "RimWorld Wiki · Cap order, quest multipliers and raid type adjustments",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        }
      ]
    },
    {
      "category": "dlc",
      "id": "royalty",
      "title": "Royalty DLC Guide",
      "summary": "Choose whether you want imperial support or just a psycaster. A title brings obligations alongside its powers. A colonist with Natural meditation can pursue an anima tree link without court appointments.",
      "facts": [
        "Plan a throne room before Acolyte.",
        "Match meditation to the pawn.",
        "Reserve honor for urgent permit use."
      ],
      "sections": [
        {
          "h": "Decide whether to accept the next title",
          "body": "<p>Use imperial quests to earn honor for the intended noble. Advancing beyond Freeholder involves a bestower. Before chasing Acolyte, review the throne room, clothing and bedroom expectations. A conceited noble can refuse work that a small crew needs. Check those restrictions before promoting your only capable worker in a job.</p>"
        },
        {
          "h": "When a psychic ability is unavailable",
          "body": "<p>Check whether the pawn knows the specific power and has sufficient psylink level. Then inspect psyfocus and neural heat. Schedule compatible meditation to restore focus and allow heat to dissipate between casts. A cool room cannot solve neural heat.</p><p>For a different route, use a pawn with Natural meditation at the anima tree. Grow anima grass and use the linking ritual. The resulting psychic link does not itself grant an imperial title.</p>"
        },
        {
          "h": "Spend a permit on a real problem",
          "body": "<p>Compare the options unlocked at your rank. If the colony struggles to hold a breach, favor reinforcements. For long trips, consider a shuttle when available. Check cooldowns before accepting another dangerous quest. An early repeat costs honor, and a permit cannot be relied on during hostility with the Empire.</p>"
        }
      ],
      "related": [
        {
          "label": "Empire",
          "href": "/factions/empire/"
        },
        {
          "label": "Ideology DLC Guide",
          "href": "/dlc/ideology/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld on PC with Royalty enabled, unmodded.",
      "references": [
        {
          "label": "Ludeon Studios – Royalty",
          "url": "https://rimworldgame.com/royalty/"
        },
        {
          "label": "RimWorld Wiki – honor, ceremonies, demands and permits",
          "url": "https://rimworldwiki.com/wiki/Titles"
        },
        {
          "label": "RimWorld Wiki – link levels, meditation and neural heat",
          "url": "https://rimworldwiki.com/wiki/Psycasts"
        }
      ]
    },
    {
      "category": "dlc",
      "id": "ideology",
      "title": "Ideology DLC Guide",
      "summary": "Build the belief system around an ordinary week of meals, work and construction. A precept about cutting trees can matter more on the first day than a ritual you hope to hold later.",
      "facts": [
        "Memes describe core beliefs.",
        "Precepts govern specific behaviors.",
        "Specialists give up other work."
      ],
      "sections": [
        {
          "h": "Try the first meal on paper",
          "body": "<p>Choose your memes, then read the precepts they produce. If your opening plan relies on a large vegetable field, compare that plan with the Rancher preference for livestock. Check how followers regard nutrient paste and whether cutting trees upsets them. Adjust permitted rules or change your food and shelter plans before landing.</p>"
        },
        {
          "h": "Assign roles after checking the work roster",
          "body": "<p>A leader can encourage the group and support combat. A moral guide can counsel an unhappy believer and convert others. A specialist gains a skill advantage and a related ability but loses access to some work. If the candidate also covers a critical job, inspect what would be disabled before assigning the role.</p>"
        },
        {
          "h": "Plan for the next arrival",
          "body": "<p>Read the outcome options of a ritual before building a venue. A party might attract a recruit, but that possibility is a poor substitute for a staffed work schedule. When someone joins, check their beliefs and decide whether to accommodate differences or pursue conversion. Examine each belief system’s stance on slavery before assuming everyone shares the same reaction.</p>"
        }
      ],
      "related": [
        {
          "label": "Mood System",
          "href": "/colonists/mood-system/"
        },
        {
          "label": "Royalty DLC Guide",
          "href": "/dlc/royalty/"
        },
        {
          "label": "Biotech DLC Guide",
          "href": "/dlc/biotech/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC game with Ideology enabled. Examples depend on the chosen beliefs.",
      "references": [
        {
          "label": "Ludeon Studios – beliefs, roles and rituals",
          "url": "https://rimworldgame.com/ideology/"
        }
      ]
    },
    {
      "category": "dlc",
      "id": "biotech",
      "title": "Biotech DLC Guide",
      "summary": "Pick the problem you want Biotech to solve first. A colony short on haulers needs a mechanitor and a waste plan. A colony raising children needs time for learning before the next growth moment.",
      "facts": [
        "A mechlink lets a colonist control friendly mechs.",
        "Unfrozen wastepacks can leak pollution.",
        "Implanted xenogenes do not pass to children."
      ],
      "sections": [
        {
          "h": "Before starting another mech",
          "body": "<p>Choose a colonist to install the mechlink and check their spare bandwidth before starting gestation. For a harvest that sits in the field, choose a hauling worker before adding another combat unit. A mechanitor must start gestation and handle repairs. If a mech falls out of control, check whether its controller died or lost bandwidth.</p>"
        },
        {
          "h": "Reserve frozen storage for waste",
          "body": "<p>Plan where the toxic wastepacks will go before expanding the machines. Unfrozen packs deteriorate and can pollute nearby ground. Check for packs piling up outside the freezer during a busy season. If storage is already full, address that bottleneck before increasing production.</p>"
        },
        {
          "h": "Check the next growth moment",
          "body": "<p>At ages 7, 10 and 13, learning affects the range of choices for traits and passions. If the child has little time to learn, make room for activities such as lessons, watching work and nature running. A growth vat accelerates development at the cost of opportunities for a richer childhood.</p>"
        },
        {
          "h": "Separate ancestry from implants",
          "body": "<p>When choosing a xenotype for a family, inspect the actual gene list. Germline genes can be inherited. Implanted xenogenes may override conflicting inherited traits in the parent but do not pass down. If you want to recreate an implanted trait, look for the gene through trade, quests or extraction.</p>"
        }
      ],
      "related": [
        {
          "label": "Relationships",
          "href": "/colonists/relationships/"
        },
        {
          "label": "Surgery",
          "href": "/medical/surgery/"
        },
        {
          "label": "Troubleshoot cold storage",
          "href": "/guides/efficient-freezer-setups/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld on PC with Biotech enabled.",
      "references": [
        {
          "label": "Ludeon Studios – children, genes, mechs and pollution",
          "url": "https://rimworldgame.com/biotech/"
        },
        {
          "label": "RimWorld Wiki – mechlink and control limits",
          "url": "https://rimworldwiki.com/wiki/Mechanitor"
        },
        {
          "label": "RimWorld Wiki – growth ages and choices",
          "url": "https://rimworldwiki.com/wiki/Children"
        },
        {
          "label": "RimWorld Wiki – inherited and implanted genes",
          "url": "https://rimworldwiki.com/wiki/Genes"
        }
      ]
    },
    {
      "category": "dlc",
      "id": "anomaly",
      "title": "Anomaly DLC Guide",
      "summary": "Check your storyteller settings before looking for a monolith. Ambient Horror omits it. In a standard monolith game, set up study work and a containment site before advancing the threat.",
      "facts": [
        "Inactive does not mean incident-free.",
        "Dark Study is a work assignment.",
        "Strong walls and doors improve containment."
      ],
      "sections": [
        {
          "h": "Choose when to investigate",
          "body": "<p>A fallen monolith can coexist with incidents such as shambler assaults even before activation. Investigating and continuing past the warning starts a more dangerous sequence. Wait until you can spare a colonist to study and others to respond. Later attunement can open harder encounters, so avoid advancing just because the option appears.</p>"
        },
        {
          "h": "When the research tree stalls",
          "body": "<p>Open Work and assign <strong>Dark Study</strong>. In the monolith scenario, start with the monolith. Research Entity containment to unlock the holding platform. After securing a suitable downed entity, give your researcher a route to it for further study.</p>"
        },
        {
          "h": "Build a cell before taking a captive",
          "body": "<p>Put the platform behind strong walls and a sturdy door. Compared with a holding spot, the platform improves containment and study speed. Check escape risk again before harvesting resources from an entity. A cell that worked for study may be less secure after extraction.</p>"
        },
        {
          "h": "Respond to the kind of threat",
          "body": "<p>An unseen hunter calls for investigation of its samples to learn detection. A cultist ritual outside the base can instead require an immediate response to prevent abduction or summoning. Your own psychic rituals can also bring dangerous effects such as blood rain. Read the outcome before starting one during another crisis.</p>"
        }
      ],
      "related": [
        {
          "label": "Research Tree",
          "href": "/research/research-tree/"
        },
        {
          "label": "Insects",
          "href": "/factions/insects/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "RimWorld on PC with Anomaly. Progression advice assumes the standard monolith scenario.",
      "references": [
        {
          "label": "Ludeon Studios – entities and rituals",
          "url": "https://rimworldgame.com/anomaly/"
        },
        {
          "label": "RimWorld Wiki – scenario, attunement and Dark Study",
          "url": "https://rimworldwiki.com/wiki/Void_monolith"
        },
        {
          "label": "RimWorld Wiki – research and capture sequence",
          "url": "https://rimworldwiki.com/wiki/Holding_platform"
        }
      ]
    },
    {
      "category": "dlc",
      "id": "best-dlc-purchase-order",
      "title": "Best DLC Purchase Order",
      "summary": "Choose your first RimWorld expansion by the colony you want to build. Compare all five DLCs and decide when a second purchase can wait.",
      "facts": [
        "Biotech · Families and genes",
        "Ideology · Beliefs and rituals",
        "Odyssey · Mobile bases",
        "Royalty · Titles and psycasts",
        "Anomaly · Horror and study"
      ],
      "sections": [
        {
          "h": "Try the one-purchase test",
          "body": "<p>Finish this sentence before comparing bundles. “My next colony would be more fun if I could…” Pick the expansion that completes it. Give a second one a place on the list only if you can name a different job for it.</p><p>For example, suppose you want an underground school where the children grow up eating mushrooms. Which part would you miss if you had to drop one? That answer changes the order.</p>"
        },
        {
          "h": "A school or a community built around food?",
          "body": "<p>If teaching is the point, I’d start with Biotech. Children can spend time in class, play and learn from adults. You could finish that colony without ever deciding what the community believes about dinner.</p><p>If the rules at dinner matter more, I’d buy Ideology first. A precept can make fungus a favorite food or a meal people resent. Add Biotech later if you want to follow the next generation as it grows up.</p>"
        },
        {
          "h": "An expedition or a permanent court?",
          "body": "<p>For a workshop that travels with its crew, I’d start with Odyssey. Plan what fits around the grav engine and save chemfuel for takeoff. A trip to an asteroid gives the workshop a destination. If that is already a full campaign, stop there.</p><p>For a court built around imperial service, start with Royalty. Earn honor through quests, prepare a throne room and decide which imperial permit you want. If psychic powers are the real attraction, consider a tribal colonist’s path through the anima tree before planning the court.</p>"
        },
        {
          "h": "When I’d put Anomaly first",
          "body": "<p>Choose Anomaly first if the colony exists to capture and study dangerous entities. If your plan is a research compound guarded by your own mechanoids, Biotech is my second choice for that workforce. Skip it if ordinary colonists are the guards you wanted all along.</p>"
        },
        {
          "h": "Break a tie with a reason to wait",
          "body": "<p>If both choices still sound equally good, describe the first room you would build differently. A classroom points toward Biotech. A room for a captured entity points toward Anomaly. If neither changes your plans yet, I’d keep the base game for another run.</p>"
        }
      ],
      "related": [
        {
          "label": "Biotech",
          "href": "/dlc/biotech"
        },
        {
          "label": "Ideology",
          "href": "/dlc/ideology"
        },
        {
          "label": "Royalty",
          "href": "/dlc/royalty"
        },
        {
          "label": "Anomaly",
          "href": "/dlc/anomaly"
        },
        {
          "label": "Best Mods",
          "href": "/mods/best-mods"
        },
        {
          "label": "Beginner Guide",
          "href": "/getting-started/beginner-guide"
        }
      ],
      "lastUpdated": "2026-12-30",
      "references": [
        {
          "url": "https://rimworldgame.com/odyssey/",
          "label": "Odyssey · Gravships and orbital exploration"
        },
        {
          "url": "https://rimworldgame.com/anomaly/",
          "label": "Anomaly · Entity capture and research"
        },
        {
          "url": "https://rimworldgame.com/biotech/",
          "label": "Biotech · Families, genes and mechanoids"
        },
        {
          "url": "https://rimworldgame.com/ideology/",
          "label": "Ideology · Beliefs, meals and rituals"
        },
        {
          "url": "https://rimworldgame.com/royalty/",
          "label": "Royalty · Imperial titles, permits and psychic powers"
        }
      ],
      "scope": "RimWorld 1.7 on PC · Five expansions, one purchase at a time"
    },
    {
      "category": "mods",
      "id": "vanilla-expanded",
      "title": "Vanilla Expanded",
      "summary": "Choose a single Vanilla Expanded module that changes a routine you already enjoy. For a colony with milk piling up, try the cooking module and its cheese press before changing farming, factions or combat.",
      "facts": [
        "Check each module’s requirements.",
        "The framework supplies shared code.",
        "Test new recipes on a copy of the colony."
      ],
      "sections": [
        {
          "h": "Follow the required items",
          "body": "<p>Open Vanilla Cooking Expanded and check its required items. It lists Vanilla Expanded Framework. The framework in turn lists Harmony. Check the supported game versions of all three and enable the dependencies with the cooking module. Keep recommendations separate from required items. Other modules may have different needs.</p>"
        },
        {
          "h": "Try a kitchen decision before adding more",
          "body": "<p>The cooking module lets milk become cheese in a press, with quality and value increasing as it ages. Decide whether you can set milk aside for that long. For a second check, try the grilled meals. Freezing removes their filling effect, so a kitchen that sends every plate to frozen storage may miss their main advantage.</p>"
        },
        {
          "h": "Find the module that changed behavior",
          "body": "<p>Keep a copy of the original save and a record of the active list. Test the kitchen first, then add one other module and repeat the same tasks. Compare available recipes, errors and the time needed for a busy shift. If trouble appears, return to the untouched copy with the last working list before investigating overlaps.</p>"
        }
      ],
      "related": [
        {
          "label": "Performance Fish",
          "href": "/mods/performance-fish/"
        },
        {
          "label": "RimHUD",
          "href": "/mods/rimhud/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC Workshop modules. Example uses Vanilla Cooking Expanded. Compatibility depends on the exact installed releases.",
      "references": [
        {
          "label": "Vanilla Expanded – creator collection",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1884025115"
        },
        {
          "label": "Vanilla Expanded Framework – requirements",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=2023507013"
        },
        {
          "label": "Vanilla Cooking Expanded – recipes and dependencies",
          "url": "https://steamcommunity.com/workshop/filedetails/?id=2134308519"
        }
      ]
    },
    {
      "category": "mods",
      "id": "combat-extended",
      "title": "Combat Extended",
      "summary": "Start a new colony for Combat Extended. Check the game version and weapon patches, then test ammunition and carrying limits before a raid.",
      "facts": [
        "CE Team · v1.6.7.4.0",
        "RimWorld 1.6 with Harmony",
        "New save required",
        "Ammunition can be toggled"
      ],
      "sections": [
        {
          "h": "Keep your current colony separate",
          "body": "<p>The CE Team’s v1.6.7.4.0 release lists <strong>RimWorld 1.6</strong> and requires Harmony. The authors require a new save and advise against removing Combat Extended from a campaign already using it. Keep your old colony with its original mod list.</p><p>Running RimWorld 1.7? A general update notice cannot confirm support for this particular release. Check the game versions in the manifest of the build you intend to use before starting a campaign.</p>"
        },
        {
          "h": "Check an extra weapon pack",
          "body": "<p>Look for the pack on the CE Team’s list of built-in patches for this release. If its name is missing, check whether it even needs a patch. Then look at the pack’s own documentation for included support or a separate compatibility patch.</p><p>If the answer is still unclear, leave that pack out of your first test. Start with the released build. The team cautions that a download of the source repository needs a build step before play.</p>"
        },
        {
          "h": "Test one loadout before equipping a squad",
          "body": "<p>With ammunition enabled, the default pickup behavior looks for ammo for the equipped weapon. An assigned loadout lets you specify what a colonist should carry. They try to collect missing items and put away surplus. Check one rifle user’s inventory after assigning the loadout.</p><p><strong>Example supply check.</strong> Suppose you want three rifle users to carry 40 spare rounds each, all of the same type. You need 120 spare rounds. With 95 in storage and none already carried as spares, the shortfall is 25. You could equip two to that target and have 15 left for the third. This example excludes loaded ammunition.</p><p>Check weight and bulk before raising the target. Both limit carrying capacity, and extra weight slows movement. If you play with ammunition disabled, skip the spare-round calculation.</p>"
        },
        {
          "h": "Read a stalled firefight",
          "body": "<p>Bullets follow trajectories and can hit exposed body parts. Even a near miss can add suppression. A heavily suppressed pawn may break from orders to take cover, lose accuracy or eventually hunker down.</p><p>If your rifle user stops returning effective fire, check their ammunition when enabled and look at the fire crossing their position. Once you know which problem you have, decide whether to resupply or move to a less exposed firing lane. A rifle favors medium to long range. A shotgun is a better candidate for close quarters.</p>"
        }
      ],
      "related": [
        {
          "href": "/mods/best-mods/",
          "label": "First mod choices"
        },
        {
          "href": "/combat/combat-basics/",
          "label": "Combat basics"
        },
        {
          "href": "/combat/melee-combat/",
          "label": "Melee combat"
        },
        {
          "href": "/colonists/health-system/",
          "label": "Colonist health"
        },
        {
          "href": "/mods/rimhud/",
          "label": "RimHUD"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.6 with Combat Extended v1.6.7.4.0. This release’s manifest lists only 1.6. The spare-round target is an example chosen for planning.",
      "references": [
        {
          "label": "CE Team · v1.6.7.4.0 release",
          "url": "https://github.com/CombatExtended-Continued/CombatExtended/releases/tag/v1.6.7.4.0"
        },
        {
          "label": "Supported version and Harmony dependency",
          "url": "https://github.com/CombatExtended-Continued/CombatExtended/blob/v1.6.7.4.0/About/About.xml"
        },
        {
          "label": "Save rules, ballistics, suppression and loadouts",
          "url": "https://github.com/CombatExtended-Continued/CombatExtended/blob/v1.6.7.4.0/README.md"
        },
        {
          "label": "Built-in patches and how to check other mods",
          "url": "https://github.com/CombatExtended-Continued/CombatExtended/blob/v1.6.7.4.0/SupportedThirdPartyMods.md"
        },
        {
          "label": "Ludeon · RimWorld 1.7 compatibility notes",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        }
      ]
    },
    {
      "category": "mods",
      "id": "rimhud",
      "title": "RimHUD",
      "summary": "Try RimHUD if selecting a pawn still leaves you opening several tabs to spot trouble. Start with its integrated display and switch to a floating panel if the extra information crowds the map.",
      "facts": [
        "Select a character or creature.",
        "Hover over the panel for the gear icon.",
        "Use a copied save to check other interface mods."
      ],
      "sections": [
        {
          "h": "Install one copy",
          "body": "<p>Use the creator’s Workshop listing for Steam, or extract the GitHub release into the RimWorld Mods folder for a manual install. Check the package against your game version before enabling it. For a first trial, leave other inspection-panel replacements out so you can see what RimHUD itself changes.</p>"
        },
        {
          "h": "Fit the panel to your screen",
          "body": "<p>Select a colonist and hover over the panel. Click the gear for options. Resize the integrated inspect pane or dock the floating window away from your other controls. The creator designed the display for 1600 × 900 and above. At a lower resolution, adjust the font and test a long pawn name before settling on the layout.</p>"
        },
        {
          "h": "Check the warning against the pawn",
          "body": "<p>Try a colonist who already needs tending and compare the indicator with Health. For a mental warning, open Needs and inspect the mood target. If warnings disappear or panels overlap only after another interface mod returns, record both versions and a screenshot. Compare selection responsiveness in the same busy colony before deciding to keep both.</p>"
        }
      ],
      "related": [
        {
          "label": "Health System",
          "href": "/colonists/health-system/"
        },
        {
          "label": "Mood System",
          "href": "/colonists/mood-system/"
        },
        {
          "label": "Performance Fish",
          "href": "/mods/performance-fish/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC RimHUD setup. Check your installed release and other UI mods. Layout checks are suggestions, with no performance guarantee.",
      "references": [
        {
          "label": "Jaxe – RimHUD features and installation",
          "url": "https://github.com/Jaxe-Dev/RimHUD"
        },
        {
          "label": "Steam Workshop – display options",
          "url": "https://steamcommunity.com/sharedfiles/filedetails/?id=1508850027"
        },
        {
          "label": "RimWorld Wiki – checking injuries",
          "url": "https://rimworldwiki.com/wiki/Health"
        },
        {
          "label": "RimWorld Wiki – reading the target",
          "url": "https://rimworldwiki.com/wiki/Mood"
        }
      ]
    },
    {
      "category": "mods",
      "id": "hospitality",
      "title": "Hospitality",
      "summary": "Set up Hospitality (Continued) with free guest beds. If visitors cannot claim one, check capacity and price before building another room.",
      "facts": [
        "Zaljerem · Hospitality (Continued)",
        "Requires Harmony",
        "Bed toggle · For guests",
        "Shopping stays inside the guest area"
      ],
      "sections": [
        {
          "h": "Pick the correct Hospitality",
          "body": "<p>For RimWorld 1.7, look for <strong>Hospitality (Continued)</strong> by Zaljerem. Orion created the original mod and says active feature and fix work has stopped. The continuation keeps the package ID <code>Orion.Hospitality</code>, so the ID alone cannot tell you which version you have.</p><p>Use one copy. Check the title and author, enable Harmony and load the continuation late in the list, after Harmony and the base game. Try this in a separate colony before changing a save you want to keep.</p>"
        },
        {
          "h": "Prepare a room for the first visit",
          "body": "<p>Choose a spare bed and turn on <strong>For guests</strong>. Start with free lodging. The setting to refuse guests until you have guest beds can keep new groups away while you prepare the room.</p><p>For a simple first visit, keep shopping off and have food ready to give away. Once visitors arrive, compare the number of beds in use with the number you made available. Watch for the specific warning before investing in another bedroom.</p>"
        },
        {
          "h": "Separate a shortage from a price problem",
          "body": "<p><strong>Not enough guest beds.</strong> Suppose five visitors each need a separate bed. You have four guest beds and one is occupied by an earlier visitor. That leaves three free, so you need two more for the new group. Count usable beds again after the earlier guest leaves.</p><p><strong>Guest can’t claim bed.</strong> If the alert says guests lack silver, lower the price, offer free lodging or give them silver. Building another bed at the same unaffordable price leaves that problem in place.</p><p><strong>Guests have nothing to eat.</strong> Offer rations directly or allow guests to take food for free. If you plan to sell food, check whether they can afford it.</p>"
        },
        {
          "h": "Open a shop without exposing the whole store",
          "body": "<p>Choose a <strong>Shopping area</strong> inside the area where guests are allowed to stay. For example, include the bedroom and a small display shelf in their allowed area. Mark only the shelf area for shopping and keep your reserve meals elsewhere.</p><p>If the shelf falls outside the accommodation area, move the shopping zone or extend the allowed area to include it. Use <strong>No shopping</strong> when you only want to offer lodging. You can enable purchase messages to see which items actually sell.</p>"
        }
      ],
      "related": [
        {
          "href": "/mods/best-mods/",
          "label": "First mod choices"
        },
        {
          "href": "/mods/rimhud/",
          "label": "RimHUD"
        },
        {
          "href": "/colonists/relationships/",
          "label": "Relationships"
        },
        {
          "href": "/colonists/mood-system/",
          "label": "Mood"
        },
        {
          "href": "/getting-started/wealth-management/",
          "label": "Wealth management"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 with Zaljerem’s Hospitality (Continued). Controls and warning meanings come from the English text shipped with the 1.7 build. The bed example assumes one guest per bed.",
      "references": [
        {
          "label": "Orion · maintenance status of the original mod",
          "url": "https://github.com/OrionFive/Hospitality"
        },
        {
          "label": "Zaljerem · supported versions, package ID and load order",
          "url": "https://github.com/Zaljerem/Hospitality/blob/2ba06715c9ab776cca6d09efd1df944d11850421/About/About.xml"
        },
        {
          "label": "RimWorld 1.7 · guest settings, alerts and shopping rules",
          "url": "https://github.com/Zaljerem/Hospitality/blob/2ba06715c9ab776cca6d09efd1df944d11850421/1.7/Languages/English/Keyed/Hospitality.xml"
        },
        {
          "label": "Harmony · version and load order",
          "url": "https://github.com/pardeike/HarmonyRimWorld/blob/dafa35b1e62d618027cc61b8cc4f8f5a1d683768/About/About.xml"
        }
      ]
    },
    {
      "category": "mods",
      "id": "performance-fish",
      "title": "Performance Fish",
      "summary": "Check the package before trying to fix a slow colony. The original Performance Fish manifest linked below lists RimWorld 1.4 and 1.5. For a newer game, stop unless the exact build you plan to use explicitly supports it.",
      "facts": [
        "Check About.xml on the installed build.",
        "Preserve the original save and mod list.",
        "Compare simulation speed separately from drawing speed."
      ],
      "sections": [
        {
          "h": "Check the dependency chain",
          "body": "<p>For the original package, verify Harmony, Prepatcher and Fishery. Its metadata places Performance Fish after those dependencies and Core. Fishery is the supporting library. Installing it alone gives you no Performance Fish settings. The project lists conflicts including RimThreaded and Better GC. Check both the package and its documentation before testing.</p>"
        },
        {
          "h": "Run a useful comparison",
          "body": "<p>Save a copy of a busy colony and record the active mods. Compare two runs on the same map, at the same zoom and game speed, starting from that copy. Keep shared dependencies fixed where possible. First check frame rate while paused. Then time the same in-game interval while running. A smoother camera alone cannot tell you whether the simulation advanced faster.</p>"
        },
        {
          "h": "Isolate a regression",
          "body": "<p>Use the settings descriptions to identify a patch related to the symptom. Change one switch and replay the same interval. If a job fails only in the patched run, keep the original save untouched and record the patch, game version and steps. Retain the change only when the gain repeats without new errors.</p>"
        }
      ],
      "related": [
        {
          "label": "RimHUD",
          "href": "/mods/rimhud/"
        },
        {
          "label": "Vanilla Expanded",
          "href": "/mods/vanilla-expanded/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Original bbradson Performance Fish PC package and its linked main-branch metadata. Forks may differ. Proposed test, no measured speedup.",
      "references": [
        {
          "label": "Performance Fish – upstream package manifest",
          "url": "https://raw.githubusercontent.com/bbradson/Performance-Fish/main/About/About.xml"
        },
        {
          "label": "Performance Fish – maintainer notes",
          "url": "https://github.com/bbradson/Performance-Fish"
        },
        {
          "label": "Fishery – library role",
          "url": "https://github.com/bbradson/Fishery"
        }
      ]
    },
    {
      "category": "mods",
      "id": "best-mods",
      "title": "Best Mods for Beginners",
      "summary": "Try RimHUD if you miss injuries while checking colonists. Pick Hospitality (Continued) if you want to run guest rooms. Each needs Harmony.",
      "facts": [
        "RimHUD · pawn information",
        "Hospitality (Continued) · visitor management",
        "Both require Harmony"
      ],
      "sections": [
        {
          "h": "Choose one problem to solve",
          "body": "<p>Think back to the last time you paused your colony. If you were looking for a wound that needed tending, start with <strong>RimHUD</strong>. If you had a spare bedroom and wanted to host visitors, choose <strong>Hospitality (Continued)</strong>. If neither problem sounds familiar, keep playing until you have a reason to change the game.</p><p>For a first colony I would try RimHUD first. You can judge its value by selecting a single pawn. A guest room takes a visit to put to the test.</p>"
        },
        {
          "h": "Try a more readable inspect pane",
          "body": "<p>Jaxe’s RimHUD adds details for the selected character or animal. You can resize the inspect pane or move the information into a floating window. It can warn about wounds that need tending, danger to life and an approaching mental break.</p><p>Try both layouts on the same screen. Select an injured colonist when one needs attention. Can you identify the warning while still seeing the part of the map you need? If the pane blocks your view, try docking the floating window in a quiet corner before installing another interface mod.</p>"
        },
        {
          "h": "Decide whether to host visitors",
          "body": "<p>Zaljerem’s <a href=\"/mods/hospitality/\">Hospitality (Continued)</a> adds decisions about guest beds, affordability and where guests can shop. Start with a free bed and leave shopping off. Once someone uses the bed, try a small sales area stocked only with items you can spare.</p><p>If managing another group of people sounds like extra work right now, save this mod for a later colony.</p>"
        },
        {
          "h": "Check the version and load order",
          "body": "<ol><li>For RimWorld 1.7, look for RimHUD v1.18.0 or the Hospitality continuation listed below. Ludeon explains why some mods show a yellow version warning after the update. Check each author’s supported versions separately.</li><li>Put Andreas Pardeike’s <strong>Harmony</strong> before the base game in the load order. Place RimHUD after Harmony. Load Hospitality late if you choose it. Both can share one Harmony installation.</li><li>Keep a separate save and try one change at a time. Check that the feature you wanted appears before expanding your list.</li></ol><p>Planning a combat overhaul? The <a href=\"/mods/combat-extended/\">Combat Extended build covered here</a> lists RimWorld 1.6 and requires a fresh save. Start a separate campaign for that test.</p>"
        }
      ],
      "related": [
        {
          "href": "/mods/hospitality/",
          "label": "Hospitality"
        },
        {
          "href": "/mods/rimhud/",
          "label": "RimHUD"
        },
        {
          "href": "/mods/combat-extended/",
          "label": "Combat Extended"
        },
        {
          "href": "/colonists/health-system/",
          "label": "Colonist health"
        },
        {
          "href": "/colonists/mood-system/",
          "label": "Mood"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 for the two starter choices. These recommendations use the authors’ declared versions and features. Other mods in a particular colony can change the result.",
      "references": [
        {
          "label": "Ludeon · 1.7 and version warnings",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Jaxe · RimHUD features and dependencies",
          "url": "https://github.com/Jaxe-Dev/RimHUD/blob/v1.18.0/source/+/About/About.xml"
        },
        {
          "label": "RimHUD v1.18.0 release",
          "url": "https://github.com/Jaxe-Dev/RimHUD/releases/tag/v1.18.0"
        },
        {
          "label": "Harmony · versions and load order",
          "url": "https://github.com/pardeike/HarmonyRimWorld/blob/dafa35b1e62d618027cc61b8cc4f8f5a1d683768/About/About.xml"
        },
        {
          "label": "Hospitality continuation · author and requirements",
          "url": "https://github.com/Zaljerem/Hospitality/blob/2ba06715c9ab776cca6d09efd1df944d11850421/About/About.xml"
        },
        {
          "label": "Guest controls for RimWorld 1.7",
          "url": "https://github.com/Zaljerem/Hospitality/blob/2ba06715c9ab776cca6d09efd1df944d11850421/1.7/Languages/English/Keyed/Hospitality.xml"
        },
        {
          "label": "Combat Extended · supported game version",
          "url": "https://github.com/CombatExtended-Continued/CombatExtended/blob/v1.6.7.4.0/About/About.xml"
        },
        {
          "label": "Combat Extended · new save requirement",
          "url": "https://github.com/CombatExtended-Continued/CombatExtended/blob/v1.6.7.4.0/README.md"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-starter-base-designs",
      "title": "Best Starter Base Designs",
      "summary": "Start with one roofed barracks beside the fields. Add an attached kitchen for short walks, or leave a firebreak and build a separate food store if the colony is mostly wood.",
      "facts": [
        "Keep the beds off the hauling route.",
        "Reserve an outside wall for cooler exhaust.",
        "Leave two clear tiles across a firebreak."
      ],
      "sections": [
        {
          "h": "Lay out the first night’s shelter",
          "body": "<p>On a wooded temperate map, pick a spot beside plantable ground with room to build on two sides. Try a <strong>9 × 9 interior</strong> with three beds against the west wall, supplies along the east wall and a door facing the fields to the south. Keep a clear path down the middle. Wood gets everyone under cover quickly, but a fire in this room threatens the beds and supplies together.</p><p>Make an indoor stockpile for items that deteriorate outside. Check that the roof is complete. Reserve the ground just north of the shelter for future bedrooms and the east side of the building free for food storage. Rotate the plan if your fields lie elsewhere.</p>"
        },
        {
          "h": "Choose where to put the second building",
          "body": "<p><strong>Attached rooms for a short food run.</strong> Share the east wall with a food store and give the store its own south door from the fields. Put the kitchen just north of the store with an internal door between them. Now the harvest can go straight indoors and the cook can collect ingredients without crossing the barracks. Leave the outer east wall clear for a cooler. Replace the shared wooden wall with stone when you have blocks.</p><p><strong>Detached food store for a fire gap.</strong> If the harvest and the beds would otherwise share a long wooden wall, move the whole kitchen and store two tiles farther east. Pave the strip between buildings with concrete or stone and keep it clear of wood piles and crops. The cook still has a short indoor route to ingredients, but anyone bringing a meal back to the barracks must cross the yard.</p><p>A clear strip two tiles wide interrupts ordinary ember spread. Check both ends for grass that lets a fire travel around it. A burning pawn can still carry flames across. Include both buildings in the Home area and check that a capable firefighter has access and firefighting enabled.</p>"
        },
        {
          "h": "Follow one harvest from field to stove",
          "body": "<ol><li>Give the food store a higher priority than the general stockpile for raw food. Check that it accepts the crop you just harvested and has space. If the haul goes to the barracks, check those settings before moving any walls.</li><li>Once power is available, enclose and roof the store. Fit the cooler with blue facing the food and red exhausting outdoors. Leave both marked tiles unobstructed.</li><li>Allow <strong>200 W</strong> for a cooler while it actively cools. Set a target below 0 °C and check that the room actually stays below freezing after the harvest. Frozen food stops spoiling. If the store stays warm, check power and exhaust first.</li></ol><p><strong>What if you landed beside a mountain?</strong> Build the shelter first if mining a room would leave supplies in the rain. Thick overhead rock can cool a hot room toward 15 °C, which is still too warm to freeze food. Heat can also cross walls and doors. A roof shelters colonists from rain only while they’re under it, so the walk to the fields still matters. Allow time for digging and plan for possible infestations before moving underground.</p>"
        },
        {
          "h": "Defend the door without trapping the haulers",
          "body": "<p>For a ground attack from the fields, choose a shooting position beside the south corner with a clear view of the approach. A shooter can lean around a wall or fire over an adjacent barricade. Keep the path back to the door clear and choose another covered position on the far side of the shelter.</p><p>If an attacker closes in, fall back before they reach the shooter. A colonist engaged in melee cannot keep firing down the approach. If the attack comes from another direction, use the corner facing that threat instead of crossing open ground to reach your first position.</p>"
        }
      ],
      "related": [
        {
          "href": "/guides/efficient-freezer-setups/",
          "label": "Diagnose a warm freezer"
        },
        {
          "href": "/combat/combat-basics/",
          "label": "Position defenders behind cover"
        },
        {
          "href": "/base-building/fire-safety/",
          "label": "Plan fire protection"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded RimWorld on PC, base game. Suggested layouts for three colonists in temperate forest with timber and buildable ground.",
      "references": [
        {
          "label": "RimWorld Wiki – wooden shelter, beds and early supplies",
          "url": "https://rimworldwiki.com/wiki/Quickstart_Guides"
        },
        {
          "label": "RimWorld Wiki – temporary barracks, expansion and hauling routes",
          "url": "https://rimworldwiki.com/wiki/Colony_Building_Guide"
        },
        {
          "label": "RimWorld Wiki – storage filters and priority",
          "url": "https://rimworldwiki.com/wiki/Stockpile_zone"
        },
        {
          "label": "RimWorld Wiki – power draw, orientation and ventilation",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        },
        {
          "label": "RimWorld Wiki – ember spread and firebreak materials",
          "url": "https://rimworldwiki.com/wiki/Fire"
        },
        {
          "label": "RimWorld Wiki – automatic firefighting and area limits",
          "url": "https://rimworldwiki.com/wiki/Firefighting"
        },
        {
          "label": "RimWorld Wiki – adjacent cover, firing angles and melee",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – shelter from rain",
          "url": "https://rimworldwiki.com/wiki/Roof"
        },
        {
          "label": "RimWorld Wiki – thick rock and room temperatures",
          "url": "https://rimworldwiki.com/wiki/Temperature"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-defensive-layouts",
      "title": "Best Defensive Layouts",
      "summary": "Plan a RimWorld entrance, a fallback for a breached wall and a route around a drop pod landing. Check each firing position against the angle of attack.",
      "facts": [
        "Check the firing angle",
        "Leave a route back",
        "Plan for a side breach",
        "Rally outside the landing room"
      ],
      "sections": [
        {
          "h": "Start with a north gate",
          "body": "<p>Suppose your workshop faces the north gate, the hospital sits to the west and the bedrooms run along the east wall. Put the first firing line between the workshop and the gate. Leave a way for defenders to withdraw around the west side of the workshop. Keep the route to the hospital behind them.</p><p>Start with sandbags or barricades directly north of the shooters. A wall across the whole front can block their shots. Low cover lets them fire over it, but it protects them best against fire coming straight at it. Trace a shot from each side of the gate. If the line from the east passes beside your cover, try a short return along the east edge.</p>"
        },
        {
          "h": "Give a breach its own firing line",
          "body": "<p>Breach raiders can break through a wall with specialized tools. Imagine the east bedroom wall opens while everyone is watching the gate. The attackers now face the side of the north firing line.</p><p>Use the passage between the workshop and the bedrooms as a second position. Place cover on the <strong>east</strong> side of that passage so defenders can face the damaged rooms. Keep a sightline to the bedroom exits. If the workshop blocks the view, move the position to its corner. Choose the rally tile before adding more walls.</p>"
        },
        {
          "h": "Plan for pods inside the workshop",
          "body": "<p>Drop pods can deliver raiders inside the perimeter. In this example, treat the workshop and its exits as occupied. Gather defenders on the hospital side, behind cover facing the workshop. Check whether anyone in the bedrooms can go around the building without crossing a workshop exit.</p><p>If the only route runs through the landing room, add a way around the south side. When that costs too much space, mark a separate shelter for the east group and wait for a clear route before moving them.</p>"
        },
        {
          "h": "Walk the layout before expanding it",
          "body": "<p>Pick a defender at the gate and a patient in the east bedrooms. Trace both paths to the hospital for each attack above. If they cross the likely firing lane, move the rally point or change the route. If both routes work and a flank remains exposed, spend the next materials on angled cover.</p><p>This floor plan gives you places to move when an approach fails. Enemy routes can vary. For an enemy that stops outside to set up mortars, use the <a href=\"/combat/raid-types/\">raid type guide</a> before committing to the gate.</p>"
        }
      ],
      "related": [
        {
          "label": "Raid Types",
          "href": "/combat/raid-types"
        },
        {
          "label": "Killboxes",
          "href": "/base-building/killboxes"
        },
        {
          "label": "Wealth Control Guide",
          "href": "/guides/wealth-control-guide"
        },
        {
          "label": "Armor Guide",
          "href": "/combat/armor-guide"
        },
        {
          "label": "Mechanoids",
          "href": "/combat/mechanoids"
        }
      ],
      "scope": "RimWorld PC 1.7 · Unmodded home defense. Illustrative floor plan for an entrance attack, a breach and a pod landing.",
      "lastUpdated": "2026-12-21",
      "references": [
        {
          "label": "Ludeon Studios · Update 1.7",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Ludeon Studios · Breach raids in Update 1.3",
          "url": "https://ludeon.com/blog/2021/07/announcing-update-1-3-and-the-ideology-expansion/"
        },
        {
          "label": "RimWorld Wiki · Cover and firing angles",
          "url": "https://rimworldwiki.com/wiki/Cover"
        },
        {
          "label": "RimWorld Wiki · Raider strategies and arrival modes",
          "url": "https://rimworldwiki.com/wiki/Raider"
        }
      ]
    },
    {
      "category": "guides",
      "id": "wealth-control-guide",
      "title": "Wealth Control Guide",
      "summary": "Compare trade and construction in RimWorld. Use the Statistics tab to see why an expensive building can lower the wealth your storyteller counts.",
      "facts": [
        "Items count in full",
        "Buildings count at half value",
        "Track one map",
        "Compare net changes"
      ],
      "sections": [
        {
          "h": "Record a baseline before spending",
          "body": "<p>Open <strong>History → Statistics</strong> on your colony map. Write down the wealth listed for items, people and animals, and buildings. Compare the same categories again after a trade or a building project. If you recruit someone or finish several projects between readings, you will have more than one change to explain.</p><p>For normal wealth scaling, add item wealth and creature wealth to half of building wealth. This gives you <strong>storyteller wealth</strong>. For example, 12,000 in items, 8,000 in people and animals and 20,000 in buildings add up to 40,000 on the map. The storyteller counts 12,000 + 8,000 + 10,000 = <strong>30,000</strong>.</p>"
        },
        {
          "h": "Compare two uses of the same surplus",
          "body": "<p>Suppose you can spare 2,000 in materials. Try each option separately from the same starting colony. These are hypothetical readings, so use your own item and building values in a real save.</p><ul><li><strong>Trade.</strong> The outgoing materials are worth 2,000 and the incoming supplies add 1,600 in item wealth. Items fall to 11,600. The other categories stay fixed. Storyteller wealth falls by 400 to <strong>29,600</strong>.</li><li><strong>Build.</strong> The materials leave storage and the finished structure adds 3,000 in building wealth. Items fall to 10,000 and buildings rise to 23,000. The map total rises to 41,000, yet the storyteller counts 10,000 + 8,000 + 11,500 = <strong>29,500</strong>.</li></ul><p>The building wins by just 100 on this measure. If your clinic needs medicine today and the new room would sit empty, I would take the trade.</p>"
        },
        {
          "h": "Find the break-even building value",
          "body": "<p>Double the item wealth you expect to use up. In this example, adding 4,000 in building wealth would cancel out the 2,000 drop in items. A more valuable finished building would raise storyteller wealth. This shortcut assumes every other category stays the same.</p>"
        },
        {
          "h": "Check what the change buys you",
          "body": "<p>Before the next project, name one problem from the last raid. If defenders lost their firing position when a side wall broke, sketch a <a href=\"/guides/best-defensive-layouts/\">second line of cover</a>. If treatment stalled, reserve supplies before trading away anything useful.</p><p>Wealth is only one input to raid points. Pawn strength, difficulty, the starting factor and adaptation also matter. A difference of 100 in wealth cannot tell you how many attackers will arrive.</p>"
        }
      ],
      "related": [
        {
          "label": "Wealth Management",
          "href": "/getting-started/wealth-management"
        },
        {
          "label": "Best Defensive Layouts",
          "href": "/guides/best-defensive-layouts"
        },
        {
          "label": "Raid Types",
          "href": "/combat/raid-types"
        },
        {
          "label": "Storage Systems",
          "href": "/base-building/storage-systems"
        },
        {
          "label": "Armor Guide",
          "href": "/combat/armor-guide"
        }
      ],
      "scope": "RimWorld PC 1.7 · One unmodded colony map with wealth scaling. Hypothetical changes, excluding custom wealth-independent progression.",
      "lastUpdated": "2026-12-21",
      "references": [
        {
          "label": "Ludeon Studios · Update 1.7",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "RimWorld Wiki · Raid points and storyteller wealth",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        },
        {
          "label": "RimWorld Wiki · Wealth management",
          "url": "https://rimworldwiki.com/wiki/Wealth_management"
        }
      ]
    },
    {
      "category": "guides",
      "id": "advanced-killbox-designs",
      "title": "Advanced Killbox Design for Mixed Weapons and Breaches",
      "summary": "Find out why only part of your squad fires at the entrance. Compare three weapon ranges, then choose a second line for attacks through a side wall.",
      "facts": [
        "Pump shotgun 15.9 tiles",
        "Heavy SMG 22.9 tiles",
        "Assault rifle 30.9 tiles",
        "Plan a second position"
      ],
      "sections": [
        {
          "h": "Start with the first tile a raider can be seen",
          "body": "<p>Picture a long chamber with a bend at the far end. A rifle starts firing as soon as a raider rounds the corner. The other two shooters wait. Before widening the entrance, check the distance from each firing position to that first visible tile. A clear shot can still be out of range.</p><p>For this comparison, put the target in row one and try one shooter at a time in the same column on open ground. In row 25 the separation is <strong>25 − 1 = 24 tiles</strong>. Using the same column keeps diagonal distances out of the example.</p>"
        },
        {
          "h": "Which weapons can reach the opening?",
          "body": "<table><thead><tr><th scope=\"col\">Weapon and range</th><th scope=\"col\">24 tiles</th><th scope=\"col\">20 tiles</th><th scope=\"col\">14 tiles</th></tr></thead><tbody><tr><th scope=\"row\">Pump shotgun · 15.9</th><td>No</td><td>No</td><td>Yes</td></tr><tr><th scope=\"row\">Heavy SMG · 22.9</th><td>No</td><td>Yes</td><td>Yes</td></tr><tr><th scope=\"row\">Assault rifle · 30.9</th><td>Yes</td><td>Yes</td><td>Yes</td></tr></tbody></table><p>Suppose the heavy SMG should join the rifle on the opening shot. With everyone safely back at base between raids, mark a possible firing line at row 21. That leaves 20 tiles to row one. The shotgun can still cover close approaches. For all three weapons to reach in this example, try row 15, a 14-tile separation.</p><p>Moving the line forward gives up space before enemies reach the shooters. You can keep the longer chamber and let the shotgun wait for a closer target. Check actual positions from the sides, too. An off-center shooter may have a longer shot or a wall in the way. Range alone cannot predict a hit.</p>"
        },
        {
          "h": "Keep allies out of the lane",
          "body": "<p>When the shotgun is waiting, resist the temptation to send its wielder down the center. A colonist farther out can be hit by friendly fire. Check the line from each occupied position to likely targets, especially if a melee fighter is holding a doorway. If someone must cross, turn off <strong>Fire at will</strong> for the affected shooters and cancel any direct attack orders. Resume only after the path is clear.</p>"
        },
        {
          "h": "Plan for a breach beside the workshop",
          "body": "<p>Imagine your main entrance faces north and a termite starts firing at the east workshop wall. No change to the length of the north chamber will bring that opening into view. Move workers away from the impact area. Look for cover across the yard facing the workshop, far enough back to avoid clustering beside the damaged wall.</p><p>For a peacetime retrofit, sketch an exit from the workshop and another door leading from the yard to a rear corridor. Offset them so withdrawing workers can stay to one side of the defenders. Place two pairs of stone barricades facing east with room between the pairs. Check that both pairs can see the expected approach.</p><p>On a plan with empty door sites, <strong>two manual wooden doors cost 2 × 25 = 50 wood</strong>. The four stone barricades cost <strong>4 × 5 = 20 stone blocks</strong>. Existing walls and corridors are assumed. Let the doors close after use. Enemies can break them, so keep an escape route beyond the corridor.</p>"
        },
        {
          "h": "What to check after the fight",
          "body": "<ul><li>If a weapon never fired, compare its range to the first visible tile and check sight from the specific position.</li><li>If your own people crossed the firing line, walk their path from the workshop and choose an exit that stays behind cover.</li><li>If no enemies came through the entrance, review <a href=\"/combat/raid-types\">how they arrived</a>. For an ordinary assault, inspect the <a href=\"/base-building/killboxes\">open route through the chamber</a>. For a breach or a pod landing, review where the reserve could safely have assembled.</li></ul>"
        }
      ],
      "related": [
        {
          "label": "Build the compact starter layout",
          "href": "/base-building/killboxes"
        },
        {
          "label": "Read the raid letter",
          "href": "/combat/raid-types"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded base weapons. Straight-line reach on open ground. Retrofit costs exclude walls and labor.",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "RimWorld Wiki · Pump shotgun range",
          "url": "https://rimworldwiki.com/wiki/Pump_shotgun"
        },
        {
          "label": "RimWorld Wiki · Heavy SMG range",
          "url": "https://rimworldwiki.com/wiki/Heavy_SMG"
        },
        {
          "label": "RimWorld Wiki · Assault rifle range",
          "url": "https://rimworldwiki.com/wiki/Assault_rifle"
        },
        {
          "label": "RimWorld Wiki · Perimeter openings, cover and killbox entrances",
          "url": "https://rimworldwiki.com/wiki/Defense_structures"
        },
        {
          "label": "RimWorld Wiki · Spacing, friendly fire and fallback tactics",
          "url": "https://rimworldwiki.com/wiki/Defense_tactics"
        },
        {
          "label": "RimWorld Wiki · Ranged combat and friendly fire",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki · Raid strategies and arrival modes",
          "url": "https://rimworldwiki.com/wiki/Raider"
        },
        {
          "label": "Ludeon Studios · How breach raids work",
          "url": "https://ludeon.com/blog/2021/07/announcing-update-1-3-and-the-ideology-expansion/"
        },
        {
          "label": "RimWorld Wiki · Termites and the thump cannon",
          "url": "https://rimworldwiki.com/wiki/Termite"
        },
        {
          "label": "RimWorld Wiki · Doors, access and building costs",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "RimWorld Wiki · Barricade cost and cover",
          "url": "https://rimworldwiki.com/wiki/Barricade"
        }
      ]
    },
    {
      "category": "guides",
      "id": "efficient-freezer-setups",
      "title": "Why Your Freezer Won’t Stay Cold",
      "summary": "Use the cooler’s wattage, the temperature of a food stack and the timing of each thaw to find blocked exhaust, poor insulation or a power shortage.",
      "facts": [
        "Frozen at 0°C",
        "200 W active",
        "20 W idle",
        "Check both sides"
      ],
      "sections": [
        {
          "h": "Start with the food that is going bad",
          "body": "<p>Pause when you notice a thaw or damage and click the affected stack. Check whether its spoilage timer is running or its hit points are dropping. Food can freeze outdoors and still deteriorate from exposure. Move exposed stacks indoors or onto a shelf. More cooling will do nothing for lost hit points.</p><p>If the stack is rotting, hover over its tile to read the room temperature. At 5°C, rot advances at half the normal rate. Six hours there use up about three hours of ordinary shelf life. At 0°C or below, the timer stops. Freezing preserves the time remaining, so use the oldest stack first.</p>"
        },
        {
          "h": "Match the symptom to the first repair",
          "body": "<p>In unmodded RimWorld 1.7, select the cooler while the room is warm. Compare its target to the actual room temperature and look at its power use.</p><table><thead><tr><th scope=\"col\">What you see</th><th scope=\"col\">First check</th></tr></thead><tbody><tr><th scope=\"row\">No power</th><td>Inspect Grid Excess/Stored on the cooler’s own circuit. A full battery across an open switch cannot supply it.</td></tr><tr><th scope=\"row\">20 W in a warm room</th><td>Check for the default 21°C target. If the target is already below freezing, clear any impassable structure on the blue or red tile. Look for trapped exhaust.</td></tr><tr><th scope=\"row\">200 W, no cooling</th><td>Confirm blue points inside and red vents outdoors. Check for a missing wall or roof tile and an open vent into a heated room.</td></tr><tr><th scope=\"row\">Frozen overnight, warm by lunch</th><td>Compare a quiet afternoon with a busy one at similar outdoor temperatures. Watch the doors during cooking and hauling.</td></tr></tbody></table><p>A wood-fueled passive cooler bottoms out around 17°C. Use one for a living area. A freezer needs a powered cooler or sufficiently cold weather.</p>"
        },
        {
          "h": "Separate traffic from inadequate cooling",
          "body": "<p>For a short check, pause bulk hauling into the room after the current deliveries finish. Keep meals accessible and let the doors close. Watch the temperature trend with the cooler active. If it drops again, remove shortcuts through the room and check for a dropped item in the doorway. If the door is set to stay open, turn that setting off. Let a colonist walk through and watch it close before repeating the test. Add a second door with one walkable tile between them if traffic is unavoidable.</p><p>If the temperature still stalls above freezing, inspect the hot side again. A new roof over a previously open exhaust shaft can turn it into a tiny oven. Once the exhaust is clear, add a second wall layer along the warmest exposed sides. Leave the exhaust open. A third wall layer brings no further insulation benefit.</p>"
        },
        {
          "h": "Pay for a second cooler only when it helps",
          "body": "<p>If the sealed room still cannot freeze its contents through the afternoon, check that the grid can supply <strong>400 W</strong> for two active units. Fit the second cooler during the coolest part of the day. Opening the wall to outdoors can instantly warm the room.</p><p>Try −5°C on the first and −3°C on the second. Around −4°C the first should work while the second idles, drawing 220 W together. Above −3°C both should work. Below −5°C the pair should idle at 40 W. Lowering an already active unit’s target cannot make it pump heat any faster.</p><p>If the room reaches its target but the batteries still empty at night, measure the <a href=\"/power/power-grid-design\">overnight power deficit</a> before changing the freezer again.</p>"
        }
      ],
      "related": [
        {
          "label": "Copy the 5×5 airlock layout",
          "href": "/base-building/freezer-design"
        },
        {
          "label": "Plan overnight battery capacity",
          "href": "/power/power-grid-design"
        },
        {
          "label": "Estimate food reserves",
          "href": "/farming/winter-food-calculator"
        },
        {
          "label": "Save food during an outage",
          "href": "/farming/food-preservation"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded game",
      "references": [
        {
          "label": "Ludeon Studios · RimWorld 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Cooler power states and obstructions · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Cooler"
        },
        {
          "label": "Temperature and spoilage rates · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Temperature"
        },
        {
          "label": "Rot and deterioration · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "Airlock spacing · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Door"
        },
        {
          "label": "Grid inspection · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Power"
        },
        {
          "label": "Isolating a battery · RimWorld Wiki",
          "url": "https://rimworldwiki.com/wiki/Power_switch"
        }
      ]
    },
    {
      "category": "guides",
      "id": "mid-game-survival",
      "title": "Mid-Game Survival Guide",
      "summary": "Before expanding the workshop, check whether the colony could treat a casualty, defend the hospital and keep food cold during the same raid. Spend the next components on whichever job fails first.",
      "facts": [
        "Check wealth under History and Statistics.",
        "Budget armor and medicine together.",
        "Measure the power deficit after dark."
      ],
      "sections": [
        {
          "h": "Turn surplus goods into a specific upgrade",
          "body": "<p>Open History and read the wealth breakdown in Statistics. Standard raids scale in part with wealth and colonists. The storyteller counts half the building value alongside items and creatures. A warehouse full of goods can add pressure even when the shooting line looks unchanged.</p><p>Choose a shopping list before the next trade. Check visiting traders for components and sell surplus items they accept. Trading itself is no guarantee of a smaller raid. Your goal is to have equipment you can use when the next one arrives.</p>"
        },
        {
          "h": "Decide what the next five components should buy",
          "body": "<p>After Flak armor research, five flak vests at a machining table cost five components, 300 steel and 150 cloth. Each protects the torso and neck, leaving the head and limbs to other gear. If the firing line is already dressed, consider a hospital bed instead. The bed also takes five components, plus 80 steel and 40 units of ordinary metallic building material, Hospital bed research and Construction 8.</p><p>Compare your actual needs. A colony treating frequent injuries can use the bed’s medical bonuses. A colony sending five unprotected defenders into gunfire should start with vests.</p>"
        },
        {
          "h": "Test a night without surplus generation",
          "body": "<p>Suppose the grid runs 800 W short for 12 hours. Covering that gap takes 400 watt-days. One full battery holds 600 watt-days, leaving 200 before self-discharge. Replacing the 400 spent requires 800 watt-days of surplus at 50% charging efficiency. Check the charge at dusk again. If it keeps falling, add generation or shift optional work into daylight.</p>"
        },
        {
          "h": "Keep a route to the patient",
          "body": "<p>Select a second defender who can provide care if the doctor falls. Pick a covered route back to the hospital and a fallback position away from the beds. A drafted pawn can carry a casualty even if they cannot tend one. Split those jobs if the best medic is on the wrong side of the fight.</p>"
        }
      ],
      "related": [
        {
          "label": "Weapon Tier List",
          "href": "/combat/weapon-tier-list/"
        },
        {
          "label": "End-Game Colony Guide",
          "href": "/guides/end-game-colony/"
        },
        {
          "label": "Triage a downed defender",
          "href": "/medical/blood-injury-system/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "PC RimWorld, ordinary building materials and standard wealth-based raids. Example assumes no aborted crafts and a constant overnight deficit.",
      "references": [
        {
          "label": "RimWorld Wiki – wealth and threat scaling",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        },
        {
          "label": "RimWorld Wiki – buying from visiting traders",
          "url": "https://rimworldwiki.com/wiki/Trade"
        },
        {
          "label": "RimWorld Wiki – sources of components",
          "url": "https://rimworldwiki.com/wiki/Component"
        },
        {
          "label": "RimWorld Wiki – recipe and body coverage",
          "url": "https://rimworldwiki.com/wiki/Flak_vest"
        },
        {
          "label": "RimWorld Wiki – materials and medical effects",
          "url": "https://rimworldwiki.com/wiki/Hospital_bed"
        },
        {
          "label": "RimWorld Wiki – battery capacity and losses",
          "url": "https://rimworldwiki.com/wiki/Power"
        },
        {
          "label": "RimWorld Wiki – carrying and tending",
          "url": "https://rimworldwiki.com/wiki/Drafting"
        },
        {
          "label": "RimWorld Wiki – covered retreat",
          "url": "https://rimworldwiki.com/wiki/Combat"
        }
      ]
    },
    {
      "category": "guides",
      "id": "end-game-colony",
      "title": "End-Game Colony Guide",
      "summary": "If you want the base-game ship ending, treat the reactor switch as a commitment to 15 days of attacks. Delay activation until you can repair one defensive position while fighting from another.",
      "facts": [
        "The reactor can start before the ship is complete.",
        "Reserve one ship casket per traveler.",
        "Check Show launch report before loading the crew."
      ],
      "sections": [
        {
          "h": "Protect the materials that finish the ship",
          "body": "<p>For a home-built ship, secure a persona core for the ship computer core and complete Machine persuasion. The computer also requires four advanced components. A suit of marine armor uses four more once Marine armor research and a fabrication bench are available. With just four on hand, reserve them for the computer unless the colony needs the suit to survive the launch sequence. The helmet is separate.</p>"
        },
        {
          "h": "Make two teams for the reactor window",
          "body": "<p>Select the reactor only when your stores and defenses are ready. Activation takes 15 days even if the other parts are already complete. Keep packaged survival meals indoors as a reserve because they do not rot but can deteriorate outside. Put medicine within reach of a backup caregiver and let builders repair damage while another group holds cover. Preserve opportunities to sleep and recover between fights.</p>"
        },
        {
          "h": "Prepare for both people and machines",
          "body": "<p>Against human shooters, keep a second covered position in case the first is lost. Against mechanoids, use EMP grenades to make an opening and have conventional weapons ready to exploit it. EMP stuns susceptible machines without dealing physical damage. Mechanoids temporarily adapt, and friendly turrets caught nearby can also go offline.</p>"
        },
        {
          "h": "Check the ship before boarding",
          "body": "<p>Connect three engines, the reactor, the computer core, the sensor cluster, a structural beam and the ship cryptosleep caskets. Each casket needs a beam connection. Select a part and run <strong>Show launch report</strong> to find missing connections.</p><p>The game requires at least one occupied ship casket. For six colonists and a pet, plan seven. Animals must be downed to be carried into a casket. Check the passenger list carefully. Colonists left behind can continue the colony after launch.</p>"
        }
      ],
      "related": [
        {
          "label": "Mid-Game Survival Guide",
          "href": "/guides/mid-game-survival/"
        },
        {
          "label": "Turrets",
          "href": "/combat/turrets/"
        },
        {
          "label": "Plan medical support",
          "href": "/medical/surgery/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded PC RimWorld, home-built ship ending. DLC-specific endings have different requirements.",
      "references": [
        {
          "label": "RimWorld Wiki – connected parts and passengers",
          "url": "https://rimworldwiki.com/wiki/Ship"
        },
        {
          "label": "RimWorld Wiki – activation and timing",
          "url": "https://rimworldwiki.com/wiki/Ship_reactor"
        },
        {
          "label": "RimWorld Wiki – navigation component",
          "url": "https://rimworldwiki.com/wiki/Ship_computer_core"
        },
        {
          "label": "RimWorld Wiki – competing equipment cost",
          "url": "https://rimworldwiki.com/wiki/Marine_armor"
        },
        {
          "label": "RimWorld Wiki – shelf life and deterioration",
          "url": "https://rimworldwiki.com/wiki/Packaged_survival_meal"
        },
        {
          "label": "RimWorld Wiki – temporary disabling effects",
          "url": "https://rimworldwiki.com/wiki/EMP_grenades"
        },
        {
          "label": "RimWorld Wiki – fallback cover",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – survivors after launch",
          "url": "https://rimworldwiki.com/wiki/Endings"
        }
      ]
    },
    {
      "category": "guides",
      "id": "randy-random-survival",
      "title": "How to Survive Randy Random",
      "summary": "After a Randy raid, leave enough people awake and equipped to handle a second emergency. A quiet week and two attacks close together both fit his timing.",
      "facts": [
        "Randy has no regular on/off cycle.",
        "Quest incidents can run separately.",
        "Check the backup medic before sending a caravan."
      ],
      "sections": [
        {
          "h": "Read the size of a raid without trusting the calendar",
          "body": "<p>For ordinary raids, Randy can multiply the underlying points by 0.5 to 1.5. A hypothetical 800-point raid can become 400 to 1,200 points before other relevant adjustments. That is a budget for the attack, not a raider count. Quest threats use separate rules. A small first wave gives you little information about the next one.</p>"
        },
        {
          "h": "Spend the first quiet hours on a second response",
          "body": "<p>Before hauling captured gear, check bleeding colonists and choose a second covered firing position. If the doctor goes down, draft a nearby colonist to carry them. A responder capable of Caring can tend in the field, with carried medicine or without it. Make sure someone can do that job before committing your other capable colonists to a trip.</p>"
        },
        {
          "h": "Prepare for a fire during recovery",
          "body": "<p>Put some packaged survival meals indoors away from the kitchen. They do not rot, but can deteriorate outdoors. Use stone walls where a fire could reach both stashes. Check the Home area around each store and confirm that a capable firefighter can enter both under their allowed area.</p>"
        },
        {
          "h": "Decide whether to take a timed quest",
          "body": "<p>Imagine your best shooter is resting, the first firing position is damaged and a quest offers another fight. If you cannot name the defender, the medic and the position you will use for that fight, let the offer go. Randy’s ordinary events can overlap the job you chose to accept.</p>"
        }
      ],
      "related": [
        {
          "label": "Mid-Game Survival Guide",
          "href": "/guides/mid-game-survival/"
        },
        {
          "label": "Best Traits Tier List",
          "href": "/guides/best-traits-tier-list/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Unmodded PC RimWorld with Randy Random and ordinary hostile incidents enabled. Example excludes quest and scripted attacks.",
      "references": [
        {
          "label": "RimWorld Wiki – irregular incidents and clusters",
          "url": "https://rimworldwiki.com/wiki/Randy_Random"
        },
        {
          "label": "RimWorld Wiki – ordinary and quest threat budgets",
          "url": "https://rimworldwiki.com/wiki/Raid_points"
        },
        {
          "label": "RimWorld Wiki – fallback positions",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – field treatment and rescue",
          "url": "https://rimworldwiki.com/wiki/Drafting"
        },
        {
          "label": "RimWorld Wiki – emergency food",
          "url": "https://rimworldwiki.com/wiki/Packaged_survival_meal"
        },
        {
          "label": "RimWorld Wiki – stone fire barriers",
          "url": "https://rimworldwiki.com/wiki/Fire"
        },
        {
          "label": "RimWorld Wiki – Home and allowed areas",
          "url": "https://rimworldwiki.com/wiki/Firefighting"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-traits-tier-list",
      "title": "Best Traits Tier List",
      "summary": "For a small starting colony, I rank Tough first for a front-line defender, Industrious for a busy workshop and Sanguine for a colonist who must stay steady under pressure. Check work restrictions before breaking a tie.",
      "facts": [
        "S tier for a role can be average in another job.",
        "A speed bonus cannot unlock disabled work.",
        "Review fire and drug risks against the rest of the crew."
      ],
      "sections": [
        {
          "h": "S tier when the role matches",
          "body": "<p><strong>Tough</strong> halves the incoming damage multiplier. I give it the most weight on a defender who holds a doorway. It still leaves a reason to wear armor.</p><p><strong>Industrious</strong> adds 35% Global Work Speed. That affects tasks such as cooking, construction and making weapons. The social cost matters in a small crew. An Industrious pawn can have a poor opinion of a Lazy or Slothful coworker.</p><p><strong>Sanguine</strong> supplies a permanent +12 mood thought. It is especially appealing when one colonist must keep working through recurring setbacks.</p>"
        },
        {
          "h": "A tier for travel, training or a mood cushion",
          "body": "<p><strong>Jogger</strong> adds 0.4 cells per second to Move Speed. I would take it over a workbench bonus for a hauler crossing the map, but reverse that choice for a smith with steel beside the bench. <strong>Fast learner</strong> adds 75% to Global Learning Factor, useful for a recruit who has time to grow into a second job. <strong>Optimist</strong> offers a smaller permanent mood bonus of +6.</p>"
        },
        {
          "h": "Conditional picks for a larger crew",
          "body": "<p><strong>Chemical interest</strong> creates an extra need and can override ordinary recreational drug permissions. If you rely on a strict policy, review item access before recruiting. <strong>Pyromaniac</strong> ranks last for my wood-built starter base. That colonist cannot fight fires and can start fires independently of an extreme mental break.</p>"
        },
        {
          "h": "Break a tie between two recruits",
          "body": "<p>Suppose both candidates can cook but your only other firefighter is frequently away. One cook has Industrious and Pyromaniac. The other has Optimist and can fight fires. I would hire the second until the colony has another dependable responder. The missing job matters more here than the faster stove.</p>"
        }
      ],
      "related": [
        {
          "label": "How to Survive Randy Random",
          "href": "/guides/randy-random-survival/"
        },
        {
          "label": "Read an individual mood problem",
          "href": "/colonists/mood-system/"
        },
        {
          "label": "Review a drug policy",
          "href": "/medical/drug-guide/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Base-game PC RimWorld, small human colony without gene overrides. Rankings reflect suggested roles, with no universal score.",
      "references": [
        {
          "label": "RimWorld Wiki – trait effects and conflicts",
          "url": "https://rimworldwiki.com/wiki/Traits"
        },
        {
          "label": "RimWorld Wiki – jobs affected by work speed",
          "url": "https://rimworldwiki.com/wiki/Global_Work_Speed"
        },
        {
          "label": "RimWorld Wiki – damage multiplier",
          "url": "https://rimworldwiki.com/wiki/Incoming_Damage_Multiplier"
        },
        {
          "label": "RimWorld Wiki – recreation policy exceptions",
          "url": "https://rimworldwiki.com/wiki/Drugs"
        },
        {
          "label": "RimWorld Wiki – work eligibility",
          "url": "https://rimworldwiki.com/wiki/Work"
        }
      ]
    },
    {
      "category": "guides",
      "id": "best-weapons-tier-list",
      "title": "Best Weapons Tier List",
      "summary": "For guns already in your armory, measure the lane first. At 30 tiles the assault rifle can engage and the charge rifle cannot. Move the fight to 25 tiles against armor and I would swap them.",
      "facts": [
        "Ranked by combat assignment.",
        "Compare weapons of the same quality.",
        "Keep a melee option for a breached door."
      ],
      "sections": [
        {
          "h": "S tier for an outdoor firing line",
          "body": "<p>The <strong>assault rifle</strong> reaches 30.9 tiles and fires three shots. Choose it when enemies can stop beyond the charge rifle’s 27.9-tile reach. Give a <strong>sniper rifle</strong> the specialist slot for a clear 40-tile approach. It reaches 44.9 tiles, but its slow single shots drop it below the burst weapons once the fight closes.</p>"
        },
        {
          "h": "S tier against armor inside 27 tiles",
          "body": "<p>The <strong>charge rifle</strong> has 35% armor penetration versus 16% for an assault rifle. Against a hypothetical covered body part with 80% Sharp armor, that leaves effective armor of 45% versus 64% on that layer. Those values describe the armor check after a hit. Neither is the chance of hitting the target.</p>"
        },
        {
          "h": "A tier for corridors, S when the approach is short",
          "body": "<p>At ten tiles, a <strong>chain shotgun</strong> can deliver three shots of 18 base damage, or 54 if all hit before armor. A <strong>heavy SMG</strong> delivers three of 12, or 36. That comparison measures one burst, not damage per second. At 18 tiles the shotgun is already out of range, while the SMG still works.</p>"
        },
        {
          "h": "Give the doorway a separate ranking",
          "body": "<p>For a blocker fighting an armored enemy at arm’s length, I favor a uranium mace when the enemy’s Blunt protection is weaker than its Sharp protection. A shooter engaged in melee cannot keep firing. Put the blocker in front and keep a clear firing angle for the others.</p><p>Finally compare the actual item cards. A high-quality gun can change the accuracy comparison even between two copies of the same model.</p>"
        }
      ],
      "related": [
        {
          "label": "Weapon Tier List",
          "href": "/combat/weapon-tier-list/"
        },
        {
          "label": "Interpret armor rolls",
          "href": "/combat/armor-guide/"
        },
        {
          "label": "Place the blocker",
          "href": "/combat/melee-combat/"
        }
      ],
      "sources": [
        "communityWiki",
        "officialSite"
      ],
      "lastUpdated": "2026-12-21",
      "scope": "Base-game RimWorld on PC, standard normal-quality weapons and clear straight lanes. Matchups assume weapons already available.",
      "references": [
        {
          "label": "RimWorld Wiki – normal-quality ranged stats",
          "url": "https://rimworldwiki.com/wiki/Weapons"
        },
        {
          "label": "RimWorld Wiki – general rifle",
          "url": "https://rimworldwiki.com/wiki/Assault_rifle"
        },
        {
          "label": "RimWorld Wiki – armor penetration and production",
          "url": "https://rimworldwiki.com/wiki/Charge_rifle"
        },
        {
          "label": "RimWorld Wiki – single-shot specialist",
          "url": "https://rimworldwiki.com/wiki/Sniper_rifle"
        },
        {
          "label": "RimWorld Wiki – corridor bursts",
          "url": "https://rimworldwiki.com/wiki/Chain_shotgun"
        },
        {
          "label": "RimWorld Wiki – short-range production option",
          "url": "https://rimworldwiki.com/wiki/Heavy_SMG"
        },
        {
          "label": "RimWorld Wiki – blunt damage option",
          "url": "https://rimworldwiki.com/wiki/Mace"
        },
        {
          "label": "RimWorld Wiki – armor penetration rules",
          "url": "https://rimworldwiki.com/wiki/Damage"
        },
        {
          "label": "RimWorld Wiki – adjacent fighting",
          "url": "https://rimworldwiki.com/wiki/Combat"
        },
        {
          "label": "RimWorld Wiki – how item quality changes weapons",
          "url": "https://rimworldwiki.com/wiki/Quality"
        }
      ]
    },
    {
      "category": "updates",
      "id": "patch-notes",
      "title": "Patch Notes for Versions 1.7 and 1.6",
      "summary": "Compare RimWorld 1.7 with 1.6 on PC. Check save compatibility, measure your loading time and identify which bridge changes came before Waylith.",
      "facts": [
        "PC release notes",
        "Waylith Engine",
        "Save compatibility",
        "Load time comparison",
        "Heavy bridges"
      ],
      "sections": [
        {
          "h": "December 3, 2026 · Moving a save to 1.7",
          "body": "<p>Ludeon announced the move from Unity to its Waylith Engine. The studio says 1.6 saves can load on 1.7 and 1.7 saves can load on 1.6. Keep a copy before switching, especially if you also plan to change mods.</p><p>Try a familiar job in the copy, save under a new name and load it again. If you see a yellow mod entry, compare the version listed by its author with your game version before deciding to remove it. A version change alone can trigger the warning.</p>"
        },
        {
          "h": "How much faster did the game load?",
          "body": "<p>Ludeon reported a 1,500-mod test in which loading took 6 minutes instead of 14. That saved 8 minutes. Divide 8 by the original 14 to get about 57% less waiting time. The ratio of the old time to the new time is about 2.33. Those figures describe that loading test alone.</p><p>For your own comparison, keep the PC, mod list and start and stop points the same. Time several launches on each version. If your concern is a slow late-game colony, run a separate test with the same save, camera position and game speed. Time how long one in-game hour takes to pass.</p>"
        },
        {
          "h": "October 12, 2026 · Why older instructions mention a beta",
          "body": "<p>The October announcement described testing on the unstable Steam branch. Use the December release notes for the move to 1.7. On an older PC that reports missing Vulkan support, Ludeon suggests continuing with 1.6.</p>"
        },
        {
          "h": "June 8, 2026 · Three bridge changes in 1.6.4850",
          "body": "<p>If a crossing survives an explosion, first check which bridge you built. Heavy bridges gained immunity to explosion damage. The same update fixed a bug that had kept explosions from destroying ordinary bridges.</p><p>Ancient bridges and ancient heavy bridges received a market value of zero so ruins over water would no longer inflate colony wealth. Check the bridge name before spending time dismantling a ruin for that reason.</p>"
        }
      ],
      "related": [
        {
          "label": "Managing colony wealth",
          "href": "/getting-started/wealth-management/"
        },
        {
          "label": "Base layout",
          "href": "/base-building/base-layout-guide/"
        },
        {
          "label": "Check the build number",
          "href": "/updates/"
        }
      ],
      "lastUpdated": "2026-12-30",
      "releaseSources": [
        {
          "label": "Ludeon Studios · 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "label": "Ludeon Studios · October 1.7 beta announcement",
          "url": "https://ludeon.com/blog/2026/10/announcing-the-waylith-engine-and-update-1-7/"
        },
        {
          "label": "Ludeon Studios · 1.6.4850 changelog",
          "url": "https://ludeon.com/blog/2026/06/update-1-6-4850-released/"
        }
      ]
    },
    {
      "category": "updates",
      "id": "mod-compatibility",
      "title": "Checking a Modded Colony on Version 1.7",
      "summary": "Use a copy of your colony to distinguish a yellow version warning, a graphics issue and a reproducible mod conflict.",
      "facts": [
        "1.7",
        "1.6 fallback",
        "Vulkan",
        "Mod order"
      ],
      "sections": [
        {
          "h": "The colony opens but a mod is yellow",
          "body": "<p>Start with the feature that worries you. A yellow entry on RimWorld 1.7 can mean the author has yet to mark the mod for this version. In the December 3 release notes, Ludeon says most mods carried over to the Waylith Engine without changes.</p><p>Write down the full build number, active expansions, mod versions and load order. Keep your original save untouched and work on a copy. For a workbench mod, open its bills and queue one job. Save under a new name, reload and check the bill again.</p>"
        },
        {
          "h": "A panel breaks only with two mods enabled",
          "body": "<p>Suppose a colonist panel goes blank with two optional interface mods. For a clean comparison, pick add-ons that can run separately. Keep their required libraries enabled and preserve the order of the remaining entries.</p><p>Try four fresh test colonies with the same setup. Start without either add-on, then try A alone, B alone and both together. Select a colonist and perform the same action each time. For RimHUD, for example, check whether the extra information appears when that mod is active.</p><p>If the panel fails only in the fourth run, report the pair and its order. If it fails with A alone as well, you can demonstrate the problem without B. A failure even in the first run calls for a closer look at the shared setup. Never overwrite the original colony with a required mod missing.</p>"
        },
        {
          "h": "The game stops before the menu",
          "body": "<p>If the startup message reports missing Vulkan support on an older PC, Ludeon suggests staying on 1.6. Check that message before changing the mod list. The studio describes saves as readable in both directions between 1.6 and 1.7. Check each mod’s own requirements before switching.</p>"
        },
        {
          "h": "Textures disappear even in a fresh game",
          "body": "<p>Check the final digits of your build. The community archive describes a tentative fix for invisible textures on some hardware in 1.7.5041. If the same texture disappears with no mods active, include that result and your exact build in the report.</p>"
        }
      ],
      "related": [
        {
          "label": "RimHUD",
          "href": "/mods/rimhud/"
        }
      ],
      "lastUpdated": "2026-12-30",
      "releaseSources": [
        {
          "label": "Ludeon Studios · 1.7 release and compatibility",
          "url": "https://ludeon.com/blog/2026/12/update-1-7-is-out-now/"
        },
        {
          "url": "https://github.com/Jaxe-Dev/RimHUD",
          "label": "RimHUD · author’s description and examples"
        },
        {
          "url": "https://rimworldwiki.com/wiki/Version/1.7.5041",
          "label": "RimWorld Wiki · build 1.7.5041 and graphics fixes"
        }
      ]
    },
    {
      "category": "farming",
      "id": "winter-food-calculator",
      "title": "Winter Food Calculator",
      "summary": "Do you have enough food to reach the next harvest? Count ready meals and raw food to find your shortfall, then compare the fields that could close it.",
      "facts": [
        "Simple meals only",
        "10 raw units per meal",
        "2 meals per adult per day is an estimate",
        "Animal feed excluded"
      ],
      "sections": [
        {
          "h": "Count days until food reaches storage",
          "body": "<p>Use the time until a crop is harvested and hauled. The first day of spring may still be too cold to sow. If you expect 15 more days of winter and then 6 days to harvest rice, enter 21 days. Add a reserve for a delayed sowing, a cold snap or an injured grower.</p><p>Count everyone eating from these stocks, including prisoners. Divert any grain promised to a <a href=\"/farming/animal-farming/\">winter pen</a> before entering the remainder. If a caravan will leave with 20 of your 60 meals, enter 40.</p>"
        },
        {
          "h": "How five people can run short with 800 rice",
          "body": "<p>Five people eating two meals each for 15 days plus three spare days need <strong>180 meals</strong>. Forty cooked meals last four days. Another 800 rice can become 80 simple meals, giving the colony 12 days in total. The missing six days cost 60 simple meals, or 600 more rice.</p><p>The stove still has to make 140 meals over the whole period. Only 80 can be made from today's rice. Keep enough meals ready to get through a work interruption and check <a href=\"/farming/food-preservation/\">spoilage</a> before cooking the rest.</p>"
        },
        {
          "h": "What if the cook is unavailable?",
          "body": "<p>In the five-person example, a five-day break in cooking takes 50 ready meals. You have 40. <strong>Cook 10 meals before the break</strong> using 100 of the 800 rice. You now have 50 meals and 700 rice. The pantry still covers 12 days, but the first five no longer depend on a working stove. This assumes the meals stay edible.</p><p>Separate the immediate gap from the reserve. Day 15 takes 150 meals in total, so the first 30 missing meals must arrive before your stock runs out. The other 30 cover the three spare days. If you can buy only 30 meals today, the harvest deadline is covered but a delay still matters.</p>"
        },
        {
          "h": "Can a single field close the gap in time?",
          "body": "<table><thead><tr><th scope=\"col\">Crop</th><th scope=\"col\">Units per tile</th><th scope=\"col\">Approx. days to grow</th><th scope=\"col\">Tiles for 600 units</th></tr></thead><tbody><tr><th scope=\"row\">Rice</th><td>6</td><td>5.54</td><td>100</td></tr><tr><th scope=\"row\">Potato</th><td>11</td><td>10.71</td><td>55</td></tr><tr><th scope=\"row\">Corn</th><td>22</td><td>20.86</td><td>28</td></tr></tbody></table><p>These are alternatives at full yield on ordinary soil, with good light and temperature, including plant rest. They leave out work time and losses. With 12 days of food and a suitable growing window starting now, rice gives the widest margin. Corn needs less space but arrives too late. If the ground is already frozen, secure food by trade or hunting before relying on a future field.</p><p>For a different harvest yield, divide the missing units by your actual units per plant and round up. See <a href=\"/farming/soil-fertility/\">soil effects</a> and the <a href=\"/farming/crop-guide/\">crop guide</a> for field choices.</p>"
        },
        {
          "h": "What the estimate includes",
          "body": "<p>A typical adult needs about 1.6 nutrition a day. A simple meal provides 0.9, and eating before the hunger bar empties can waste some. Start with two meals per day, or enter your observed average to the nearest tenth. For example, 36 meals eaten by four people in five days means 36 ÷ 4 ÷ 5 = 1.8.</p><p>We round the total meal target up once. Each simple meal consumes 0.5 nutrition, or ten eligible units worth 0.05 each. We count only whole cookable meals toward coverage and credit any leftover raw units against the shopping list. Days of food round down to tenths.</p><p>This assumes a working kitchen, safe storage, no losses and unrestricted ingredients. Leave out hay, pemmican, future harvests and food earmarked for other recipes. <a href=\"/farming/food-types/\">Nutrient paste and fine meals</a> use different ingredient rules. The calculator runs in your browser.</p>"
        }
      ],
      "related": [
        {
          "label": "Plan your first harvest",
          "href": "/farming/crop-guide"
        },
        {
          "label": "Choose a cooking bill",
          "href": "/farming/food-types"
        },
        {
          "label": "Build a freezer",
          "href": "/base-building/freezer-design"
        },
        {
          "label": "Survive a tundra winter",
          "href": "/biomes/tundra"
        }
      ],
      "references": [
        {
          "label": "RimWorld Wiki · Food and adult hunger",
          "url": "https://rimworldwiki.com/wiki/Food"
        },
        {
          "label": "RimWorld Wiki · Simple meal ingredients and nutrition",
          "url": "https://rimworldwiki.com/wiki/Simple_meal"
        },
        {
          "label": "RimWorld Wiki · Rice yield and growth",
          "url": "https://rimworldwiki.com/wiki/Rice_plant"
        },
        {
          "label": "RimWorld Wiki · Potato yield and growth",
          "url": "https://rimworldwiki.com/wiki/Potato_plant"
        },
        {
          "label": "RimWorld Wiki · Corn yield and growth",
          "url": "https://rimworldwiki.com/wiki/Corn_plant"
        }
      ],
      "lastUpdated": "2026-12-31",
      "datePublished": "2026-12-17",
      "scope": "RimWorld 1.7 · Unmodded simple meals and outdoor crops"
    }
  ]
});
})();
