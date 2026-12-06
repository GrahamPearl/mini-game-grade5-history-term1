/* =========================================================================
   HISTORICAL DATASET: PORT NATAL TO PIETERMARITZBURG (1824–1839)
   ========================================================================= */
const NATAL_ARCHIVE = {
  timeline: [
    {
      index: 0,
      year: "1824",
      era: "1824 — Port Natal Concession",
      monarch: "King Shaka kaSenzangakhona",
      title: "Farewell & Fynn Establish Port Natal",
      siteId: "port-natal",
      summary: "Lieutenant Francis Farewell and Henry Francis Fynn arrive at the Bay of Natal, securing trading access and a land grant from King Shaka."
    },
    {
      index: 1,
      year: "1824–1828",
      era: "1824–1828 — KwaBulawayo Diplomacy",
      monarch: "King Shaka kaSenzangakhona",
      title: "Royal Audience at KwaBulawayo",
      siteId: "kwabulawayo",
      summary: "Port Natal traders operate as tributary izinduna under King Shaka's authority, trading ivory and assisting in regional campaigns."
    },
    {
      index: 2,
      year: "1828–1834",
      era: "1828–1834 — Dingane's Accession",
      monarch: "King Dingane kaSenzangakhona",
      title: "Succession at uMgungundlovu",
      siteId: "umgungundlovu",
      summary: "Following Shaka's assassination in September 1828, King Dingane establishes his royal capital at uMgungundlovu and regulates coastal trade."
    },
    {
      index: 3,
      year: "1835",
      era: "1835 — Naming of D'Urban & Missionaries",
      monarch: "King Dingane kaSenzangakhona",
      title: "Township of D'Urban & Allen Gardiner",
      siteId: "port-natal",
      summary: "Settlers lay out the town of D'Urban (named after Cape Governor Sir Benjamin D'Urban) and sign an extradition treaty with King Dingane."
    },
    {
      index: 4,
      year: "Oct 1837",
      era: "1837 — Voortrekker Crossing of uKhahlamba",
      monarch: "King Dingane kaSenzangakhona",
      title: "Retief Descends the Drakensberg Passes",
      siteId: "drakensberg",
      summary: "Voortrekker parties led by Piet Retief and Gert Maritz cross the Drakensberg into the Thukela basin seeking grazing land and a port."
    },
    {
      index: 5,
      year: "Feb 1838",
      era: "1838 — Treaty & Crisis at uMgungundlovu",
      monarch: "King Dingane kaSenzangakhona",
      title: "The Retief Delegation & Bloukrans",
      siteId: "bloukrans",
      summary: "After cattle recovery from Sekonyela, Retief's party is executed at kwaMatiwane on 6 February 1838, followed by Zulu attacks on Trekker laagers along the Bushmans and Bloukrans rivers."
    },
    {
      index: 6,
      year: "Dec 1838",
      era: "1838 — Battle of Ncome / Blood River",
      monarch: "King Dingane kaSenzangakhona",
      title: "Battle of Ncome (16 December 1838)",
      siteId: "ncome",
      summary: "Andries Pretorius leads 470 Voortrekkers and Port Natal allies in a fortified wagon laager beside the Ncome River, defeating the Zulu uMkhonto regiments."
    },
    {
      index: 7,
      year: "1838–1839",
      era: "1838–1839 — Founding of Pietermaritzburg",
      monarch: "King Dingane / Prince Mpande",
      title: "Capital of the Natalia Republic",
      siteId: "pietermaritzburg",
      summary: "Voortrekkers lay out Pietermaritzburg along the Msunduzi River—named after Piet Retief and Gert Maritz—while British troops briefly occupy Port Natal."
    }
  ],

  sites: [
    {
      id: "port-natal",
      name: "Port Natal / D'Urban (eThekwini)",
      category: "Coastal Lagoon & Trading Post",
      coords: "29°51′S, 31°01′E",
      activeYears: "1824–1839",
      x: 530,
      y: 530,
      faction: "british",
      visualId: "port-natal-bay",
      visualTitle: "Bay of Natal & Farewell's Camp (c. 1824–1835)",
      visualBadge: "Lithograph Reconstruction",
      visualNote: "Note on Visual Sources: Photography had not yet reached southern Africa in 1824 (the daguerreotype was announced in 1839). Historians rely on sketches by Allen Gardiner (1835) and George French Angas (1849), alongside 19th-century photographs of the Old Fort.",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: eThekwini as a Tributary Outpost",
          body: "Known in isiZulu as eThekwini (from itheku, meaning lagoon or bay), the coastal belt around the Mngeni and Mlazi rivers fell under the sovereignty of the Zulu Kingdom. King Shaka viewed Farewell, Fynn, and their followers not as independent landowners, but as subordinate client-chiefs (izinduna) permitted to reside at the bay to channel prestige goods—beads, brass, blankets, and firearms—exclusively to the royal court.",
          quote: "Shaka regarded the white men at Port Natal as his subjects and expected them to render military service and tribute like any other chiefdom under his protection.",
          citation: "Summary of oral testimonies recorded in The James Stuart Archive (Killie Campbell Africana Library)"
        },
        british: {
          heading: "British Historiography: Ivory Trade & Unofficial Colony",
          body: "In 1824, Cape merchants backed Lt. Francis Farewell and Henry Francis Fynn to establish an ivory trading station at Port Natal. Despite repeated petitions, the British Colonial Office in London refused to annex Natal until the 1840s. In June 1835, seventeen resident traders met to lay out a formal town named D'Urban after Cape Governor Sir Benjamin D'Urban, granting missionary Allen Gardiner land for the Berea mission.",
          quote: "We, the undersigned residents of Port Natal, do hereby agree to form a town to be called D'Urban, and to establish regulations for its internal governance.",
          citation: "Minutes of the Port Natal Residents' Meeting, 23 June 1835 (Bird, Annals of Natal, Vol. 1)"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: Access to a Free Seaport",
          body: "For the Voortrekkers leaving the Cape Colony, Port Natal represented vital access to maritime trade free from British customs duties and Cape colonial jurisdiction. Following the 1838 victories, the Natalia Volksraad sought to incorporate Port Natal as the republic's harbour, clashing briefly with Major Samuel Charters' British detachment sent by Governor Napier in December 1838.",
          quote: "Without an open harbour at Port Natal, our new settlement in the interior would remain dependent upon the policies of the Cape Government.",
          citation: "Contextual synthesis from Voortrekker Volksraad correspondence, 1838–1839 (Preller, Voortrekkermense)"
        }
      },
      artifactIds: ["shaka-grant-1824", "durban-town-plan-1835"]
    },
    {
      id: "kwabulawayo",
      name: "KwaBulawayo (Shaka's Royal Capital)",
      category: "Zulu Royal Ikhanda",
      coords: "28°48′S, 31°24′E",
      activeYears: "1820–1828",
      x: 650,
      y: 330,
      faction: "zulu",
      visualId: "kwabulawayo-ikhanda",
      visualTitle: "KwaBulawayo Royal Homestead & Cattle Enclosure (1824)",
      visualBadge: "1824 Sketch Reconstruction",
      visualNote: "Based on Henry Francis Fynn's written descriptions of the great semicircular ikhanda near present-day Eshowe, containing over 1,400 beehive huts (amaqhugwane) surrounding the central cattle kraal (isibaya).",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: Seat of Statecraft & Diplomacy",
          body: "KwaBulawayo ('The Place of the One Who Is Killed/Persecuted', recalling Shaka's youth) was the political, military, and ceremonial heart of the Zulu state. When Fynn treated Shaka's stab wound after an assassination attempt in July 1824, the King rewarded the traders with cattle and conditional residential rights at Port Natal, integrating them into the Zulu diplomatic network.",
          quote: "The King sat surrounded by his izinduna; nothing entered or left the country without his word at KwaBulawayo.",
          citation: "Magema M. Fuze, Abantu Abamnyama Lapa Bavela Ngakona (1922)"
        },
        british: {
          heading: "British Historiography: First Eyewitness Accounts",
          body: "Fynn, Farewell, and teenager Nathaniel Isaacs wrote the earliest European descriptions of the Zulu court at KwaBulawayo. While vivid, historians note their diaries were edited decades later and often exaggerated Shaka's cruelty to justify British intervention or boost book sales in London.",
          quote: "Approaching KwaBulawayo, we beheld an immense circular town exceeding three miles in circumference, gleaming with cleanliness and strict military order.",
          citation: "Adapted from The Diary of Henry Francis Fynn (edited by J. Stuart & D. McK. Malcolm, 1950)"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: Legacy of the Mfecane",
          body: "When Voortrekker scouts first entered Natal in 1834–1837, they encountered vast grasslands south of the Thukela River whose populations had been displaced or regrouped during Shaka's wars (the Mfecane). Voortrekker chroniclers interpreted these sparsely populated pastures as 'open land', overlooking existing Zulu grazing and tributary claims.",
          quote: "From the heights of the Drakensberg, the land below appeared wide, well-watered, and scarcely inhabited.",
          citation: "Sarel Cilliers, Journal excerpts in John Bird's Annals of Natal (1888)"
        }
      },
      artifactIds: ["fynn-diary-page", "zulu-ikhanda-beads"]
    },
    {
      id: "umgungundlovu",
      name: "uMgungundlovu (Dingane's Capital)",
      category: "Zulu Royal Capital & Treaty Site",
      coords: "28°26′S, 31°16′E",
      activeYears: "1828–1838",
      x: 625,
      y: 255,
      faction: "zulu",
      visualId: "umgungundlovu-court",
      visualTitle: "uMgungundlovu & kwaMatiwane Ridge (1837–1838)",
      visualBadge: "Archival Plan & Site Photo Study",
      visualNote: "Archaeological excavations and 19th-century sketches confirm uMgungundlovu's elliptical layout in the eMakhosini valley, flanked by the execution hill kwaMatiwane.",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: Protecting Sovereignty Against Encroachment",
          body: "King Dingane moved the royal capital to uMgungundlovu ('The Secret Conclave of the Elephant') in the sacred eMakhosini valley. Watching armed horsemen defeat Mzilikazi's Ndebele in 1837, Dingane feared the Voortrekkers would seize Zulu sovereignty. When Retief's men surrounded the royal homestead on horseback during cattle-return ceremonies, Dingane ordered their execution at kwaMatiwane to preempt a coup.",
          quote: "Dingane said: 'These people have no king; they wander over the earth seizing land. If they remain, they will destroy our house.'",
          citation: "Testimony of Lunguza kaMpukane, James Stuart Archive, Vol. 1"
        },
        british: {
          heading: "British Historiography: Missionaries & Port Natal Allies",
          body: "Anglican missionary Francis Owen resided on the ridge overlooking uMgungundlovu in February 1838 and witnessed the execution of Retief's party from his wagon. Following the crisis, Port Natal settlers under Robert Biggar launched a raid across the Thukela in April 1838, suffering heavy losses at the Battle of Ndondakusuka.",
          quote: "February 6, 1838: A dreadful day in the annals of the Zulu mission. From my hill I saw the captive Boers led to the hill of execution.",
          citation: "Rev. Francis Owen, Diary entry, 6 February 1838 (Cory Library)"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: The Retief-Dingane Treaty",
          body: "Piet Retief visited uMgungundlovu in November 1837 and again in February 1838 after recovering royal cattle from Chief Sekonyela. According to Trekker accounts, Dingane signed a deed ceding the land between the Thukela and Mzimvubu rivers on 4 February 1838—two days before Retief and roughly 70 Trekkers and 30 Coloured attendants were killed.",
          quote: "Know all men by this that whereas Pieter Retief has retaken my cattle... I, Dingaan, King of the Zoolas, do hereby cede to the said Retief and his countrymen the place called Port Natal...",
          citation: "Text of the purported Retief-Dingane Deed, dated 4 February 1838 (found in Retief's leather pouch, Dec 1838)"
        }
      },
      artifactIds: ["retief-treaty-deed", "owen-diary-1838"]
    },
    {
      id: "drakensberg",
      name: "uKhahlamba / Drakensberg Passes",
      category: "Mountain Crossing & Trek Corridor",
      coords: "28°33′S, 28°58′E",
      activeYears: "1837–1838",
      x: 245,
      y: 235,
      faction: "afrikaans",
      visualId: "drakensberg-wagons",
      visualTitle: "Voortrekker Ox-Wagons Descending Oliviershoek & Retief Passes (1837)",
      visualBadge: "Period Engraving",
      visualNote: "To descend the steep escarpment of uKhahlamba ('Barrier of Spears'), Trekkers locked rear wagon wheels with chains (remskoene) and lashed tree trunks behind wagons as brakes.",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: The Northern Frontier",
          body: "The uKhahlamba mountains formed the natural western boundary of the Zulu sphere of influence, bordering Sotho and Tlokwa chiefdoms. The sudden descent of hundreds of tented wagons, horses, and firearms down passes unguarded by Zulu amabutho alarmed King Dingane's border scouts.",
          quote: "Scouts reported houses on wheels descending the cliffs of uKhahlamba like white ants.",
          citation: "Oral tradition recorded in Bryant, Olden Times in Zululand and Natal (1929)"
        },
        british: {
          heading: "British Historiography: Exodus from the Cape Colony",
          body: "British officials at the Cape viewed the Great Trek (1835–1838) as an unauthorized migration of British subjects beyond colonial borders, driven by frontier insecurity, the abolition of slavery (1834), and land shortages in the Eastern Cape.",
          quote: "The emigrant farmers have crossed the Draakenberg mountains into Natal, placing themselves beyond the immediate reach of colonial magistrates.",
          citation: "Despatch from Governor Sir George Napier to Lord Glenelg, 1838"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: Promised Land Across the Berg",
          body: "After scouting parties (Kommissietrek) reported fertile pastures in Natal in 1834, Piet Retief led his trek over the Drakensberg in October–November 1837, followed by Gert Maritz and Hendrik Potgieter. Retief's daughter Debora famously painted her father's name on a rock face at Kerkenberg on 12 November 1837.",
          quote: "We quit this colony under the full assurance that the English Government has nothing more to require of us, and will allow us to govern ourselves.",
          citation: "Piet Retief, Manifesto of the Emigrant Farmers, Grahamstown Journal, 2 February 1837"
        }
      },
      artifactIds: ["kerkenberg-inscription", "voortrekker-kakebeenwa"]
    },
    {
      id: "bloukrans",
      name: "Bloukrans & Bushmans River (Weenen)",
      category: "Laager Encampments & Conflict Site",
      coords: "28°51′S, 29°52′E",
      activeYears: "Feb 1838",
      x: 380,
      y: 345,
      faction: "conflict",
      visualId: "bloukrans-laager",
      visualTitle: "Scattered Trekker Encampments along Bloukrans River (Feb 1838)",
      visualBadge: "Historical Map Diagram",
      visualNote: "Expecting peaceful land grants after Retief's mission, Voortrekker families camped in small, unfortified groups along the Bloukrans and Bushmans rivers—making them vulnerable to the dawn attack of 17 February 1838.",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: Preemptive Military Strike",
          body: "Immediately after executing Retief at uMgungundlovu, King Dingane dispatched regiments southward across the Thukela to expel the remaining intruders before they could unite and fortify. The regiments struck scattered camps along the Bloukrans and Bushmans rivers at dawn on 17 February 1838, capturing tens of thousands of cattle and sheep.",
          quote: "The King commanded that the white strangers who had entered his land without permission be driven back over the mountains.",
          citation: "Zulu military account summarized in Laband, Rope of Sand (1995)"
        },
        british: {
          heading: "British Historiography: Shock at Port Natal",
          body: "Survivors carried news of the Bloukrans killings to Port Natal, prompting British traders and their African followers to ally with the Voortrekkers against Dingane—a partnership that suffered severe defeats at Italeni and Ndondakusuka in April 1838.",
          quote: "The settlement at Port Natal was thrown into utmost alarm upon hearing of the slaughter of the Dutch farmers near the Bushmans River.",
          citation: "John Bird, The Annals of Natal, Vol. 1 (1888)"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: Weenen ('The Place of Weeping')",
          body: "Over 500 people—including 41 Voortrekker men, 56 women, 185 children, and roughly 250 Khoikhoi and Basotho servants—were killed at Bloukrans and Moordspruit. Defensive stands at Rensburgkoppie and Gert Maritz's laager prevented total annihilation, and the nearby town established soon after was named Weenen ('Weeping').",
          quote: "Young Dirkie Uys and Marthinus Oosthuizen rode through Zulu lines to bring ammunition and relief to the besieged wagons.",
          citation: "Voortrekker survivor testimonies collected by Gustav Preller (1920)"
        }
      },
      artifactIds: ["bloukrans-relief-sketch"]
    },
    {
      id: "ncome",
      name: "Ncome / Blood River Battlefield",
      category: "Decisive Battle & Vow Site",
      coords: "28°06′S, 30°32′E",
      activeYears: "16 Dec 1838",
      x: 505,
      y: 175,
      faction: "conflict",
      visualId: "ncome-laager-map",
      visualTitle: "Tactical Diagram: Ncome River & Hippo Pool Laager (16 Dec 1838)",
      visualBadge: "Tactical Cartography",
      visualNote: "Andries Pretorius anchored 64 ox-wagons in a D-shaped laager protected on two flanks by the deep Ncome River and a steep donga (erosion gully), funneling Zulu regiments into concentrated musket and cannon fire.",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: Ncome — Courage Against Superior Firepower",
          body: "Commanded by Ndlela kaSompisi and Nzobo kaSobadli, an estimated 12,000–15,000 Zulu warriors attacked the fortified laager at dawn on 16 December 1838. Zulu tactics of encirclement ('horns of the buffalo') could not breach the chained wagons and two small cannons. Over 3,000 warriors fell, staining the Ncome River red—splitting the Zulu kingdom and leading to Prince Mpande's later alliance with the Trekkers.",
          quote: "Our regiments charged repeatedly against the wall of wagons and fire, unable to reach the men sheltered behind wood and iron.",
          citation: "Accounts of Ncome in the James Stuart Archive & Ncome Museum historiography"
        },
        british: {
          heading: "British Historiography: Turning Point in Regional Power",
          body: "A small contingent of Port Natal British settlers and African auxiliaries under Alexander Biggar fought alongside Pretorius's commando at Ncome. The victory broke Dingane's military hegemony south of the Thukela and accelerated British debate over annexing Natal to protect regional stability.",
          quote: "The defeat of Dingaan at the Blood River has entirely altered the balance of power between the Cape frontier and Delagoa Bay.",
          citation: "Cape Town Commercial Advertiser, January 1839"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: The Vow & Victory at Blood River",
          body: "Elected Commandant-General in November 1838, Andries Pretorius led the 'Wenkommando' of 470 men. From 9 December onward, lay preacher Sarel Cilliers led the commando in taking a solemn Vow (Die Gelofte) to build a church and commemorate the day as a Sabbath if granted victory. Three Trekkers were wounded, including Pretorius, and none killed.",
          quote: "If the Lord will give us the victory, we will build a House to the honour of His Name wherever it shall please Him, and keep this day as a day of thanksgiving.",
          citation: "Sarel Cilliers' text of the Vow of 9 December 1838"
        }
      },
      artifactIds: ["ncome-cannon-grietjie"]
    },
    {
      id: "pietermaritzburg",
      name: "Pietermaritzburg (uMgungundlovu)",
      category: "Capital of the Natalia Republic",
      coords: "29°36′S, 30°23′E",
      activeYears: "1838–1839",
      x: 425,
      y: 465,
      faction: "afrikaans",
      visualId: "pmb-grid-1839",
      visualTitle: "1839 Town Plan of Pietermaritzburg along the Msunduzi River",
      visualBadge: "1839 Survey Plan",
      visualNote: "Laid out in October 1838 and formally named in early 1839, Pietermaritzburg featured long parallel streets (Church, Pietermaritz, Longmarket) irrigated by open water furrows (sluits) fed from the Dorpspruit.",
      perspectives: {
        zulu: {
          heading: "Zulu Historiography: uMgungundlovu & Post-1838 Realignment",
          body: "In isiZulu, Pietermaritzburg also came to be called uMgungundlovu—transferred from Dingane's destroyed capital to the new seat of authority. Following the 1838–1839 upheaval, many displaced Zulu-speaking clans returned to their ancestral lands around the Msunduzi and Mngeni valleys, creating immediate debates over land and labour with the new republic.",
          quote: "When Dingane's power receded north of the Thukela, the people returned to rebuild their homesteads along the Msunduzi.",
          citation: "Regional oral histories compiled in Wright & Manson, The Hlubi Chiefdom in Zululand-Natal (1983)"
        },
        british: {
          heading: "British Historiography: From Republican Capital to Crown Colony",
          body: "Although founded as the capital of the Voortrekker Natalia Republic in 1839, Pietermaritzburg's strategic position on the wagon road between Port Natal and the Drakensberg made it the administrative centre when Britain annexed Natal in 1843 and established Fort Napier overlooking the town.",
          quote: "Pietermaritzburg is regularly laid out in parallelograms, watered by clear streams running along every street.",
          citation: "Early British surveyor report, Natal Colonial Archives (1843)"
        },
        afrikaans: {
          heading: "Voortrekker Historiography: Seat of the Volksraad & Church of the Vow",
          body: "Founded in late 1838 on the farm Welgeluk and named in February 1839 in honour of both Piet Retief and Gert Maritz (who had died of illness in September 1838), Pietermaritzburg became the seat of the 24-member Natalia Volksraad. Construction of the Church of the Vow (Geloftekerk) began in 1839 to fulfil the Ncome pledge.",
          quote: "Resolved by the Volksraad that the chief town shall bear the name Pietermaritzburg, in lasting memory of our departed leaders Pieter Retief and Gerhardus Maritz.",
          citation: "Natalia Volksraad Resolution, February 1839 (South African Archival Records: Natal)"
        }
      },
      artifactIds: ["pmb-volksraad-seal"]
    }
  ],

  artifacts: [
    {
      id: "shaka-grant-1824",
      siteId: "port-natal",
      year: "7 Aug 1824",
      title: "King Shaka's Land Grant to F.G. Farewell",
      origin: "Zulu / British Diplomatic Record",
      repository: "Killie Campbell Africana Library / Bird's Annals",
      summary: "Document drafted by Farewell and signed with King Shaka's mark, purporting to grant Port Natal and surrounding territory to Farewell & Co. Historians highlight the cultural gap between British freehold property law and Zulu royal usufruct (right to use land under the King's authority)."
    },
    {
      id: "durban-town-plan-1835",
      siteId: "port-natal",
      year: "23 Jun 1835",
      title: "Founding Resolution of the Town of D'Urban",
      origin: "British Settler Community",
      repository: "Local History Museums, Durban",
      summary: "Signed by 17 European residents (including Allen Gardiner, Henry Ogle, and Richard King), establishing streets, a market square, and a church reserve around the bay."
    },
    {
      id: "fynn-diary-page",
      siteId: "kwabulawayo",
      year: "1824–1834",
      title: "Henry Francis Fynn's Manuscript Notes",
      origin: "British Trader / Linguist",
      repository: "Killie Campbell Africana Library, Durban",
      summary: "Reconstructed after Fynn's original notebooks were accidentally buried with his brother Frank. Crucial primary source on early Port Natal, though historians cross-check it against Zulu oral histories for bias."
    },
    {
      id: "zulu-ikhanda-beads",
      siteId: "kwabulawayo",
      year: "c. 1825",
      title: "Royal Glass Trade Beads & Brass Armlets (Ingxotha)",
      origin: "Zulu Royal Regalia",
      repository: "KwaZulu Cultural Museum, Ondini",
      summary: "Imported Venetian and Indian glass beads traded through Delagoa Bay and Port Natal. King Shaka tightly regulated bead colours and heavy brass armlets (ingxotha) as markers of royal favour and rank."
    },
    {
      id: "retief-treaty-deed",
      siteId: "umgungundlovu",
      year: "4 Feb 1838",
      title: "The Retief-Dingane Land Cession Deed",
      origin: "Voortrekker / Zulu Diplomatic Artifact",
      repository: "National Archives, Pretoria (Facsimile at Voortrekker Monument)",
      summary: "Recovered by Andries Pretorius's commando from Piet Retief's leather satchel at kwaMatiwane on 21 December 1838. Debates continue among historians over translation, intent, and whether Dingane understood it as permanent alienation of land."
    },
    {
      id: "owen-diary-1838",
      siteId: "umgungundlovu",
      year: "6 Feb 1838",
      title: "Rev. Francis Owen's Eyewitness Journal",
      origin: "Church Missionary Society (British)",
      repository: "Cory Library for Historical Research, Makhanda",
      summary: "Contemporary daily journal kept at uMgungundlovu, recording the diplomatic tensions preceding Retief's death without hindsight distortion."
    },
    {
      id: "kerkenberg-inscription",
      siteId: "drakensberg",
      year: "12 Nov 1837",
      title: "Debora Retief's Rock Inscription at Kerkenberg",
      origin: "Voortrekker Heritage Artifact",
      repository: "Kerkenberg Heritage Site, Free State / KZN Border",
      summary: "Green paint inscription reading 'P. Retief 12 Nov 1837' painted by Debora Retief on her father's 57th birthday while awaiting word from Port Natal."
    },
    {
      id: "ncome-cannon-grietjie",
      siteId: "ncome",
      year: "16 Dec 1838",
      title: "Laager Brass Signal Cannon ('Grietjie') & Wagon Chains",
      origin: "Voortrekker Military Artifact",
      repository: "Voortrekker Monument / Ncome-Blood River Heritage Complex",
      summary: "Small muzzle-loading brass cannon and iron trektouws used to lash the 64 wagons together into a continuous defensive barrier beside the Ncome River."
    },
    {
      id: "pmb-volksraad-seal",
      siteId: "pietermaritzburg",
      year: "1839",
      title: "Seal & Minute Book of the Natalia Volksraad",
      origin: "Voortrekker Republican Administration",
      repository: "KwaZulu-Natal Archives Repository, Pietermaritzburg",
      summary: "Official legislative records of the 24-member Volksraad governing Pietermaritzburg, Weenen, and Port Natal between 1839 and British annexation in 1843."
    }
  ],

  questions: [
    {
      prompt: "1. Source Reliability & Bias: Why do modern historians treat Henry Francis Fynn's diary with caution when studying King Shaka's reign?",
      options: [
        "Fynn never actually visited KwaBulawayo or met King Shaka in person.",
        "Fynn reconstructed his diaries decades later from memory, often sensationalizing events to justify British intervention.",
        "Fynn wrote exclusively in High Dutch and his work was never translated into English."
      ],
      correct: 1,
      explanation: "Correct! Fynn's original notes were lost/buried, and his reconstructed memoirs were compiled years later—requiring cross-checking against Zulu oral traditions in the James Stuart Archive."
    },
    {
      prompt: "2. Cross-Cultural Land Concepts: What was the central misunderstanding behind the 1824 Shaka-Farewell grant and the 1838 Retief-Dingane treaty?",
      options: [
        "European settlers viewed treaties as permanent private land ownership, whereas Zulu kings granted conditional grazing/settlement rights under royal sovereignty.",
        "Neither King Shaka nor King Dingane knew where Port Natal or the Thukela River was located.",
        "British law forbade any European from owning land outside Cape Town."
      ],
      correct: 0,
      explanation: "Correct! Under Zulu custom, land belonged to the nation held in trust by the King; outsiders could be granted usufruct (permission to live and farm) as tributary subjects, not permanent independent states."
    },
    {
      prompt: "3. Visual Source Evaluation: Why does this archive use period sketches, survey plans, and monument photos rather than contemporary 1824 photographs of Shaka or Farewell?",
      options: [
        "All 1824 photographs of Durban were destroyed in a fire at Pietermaritzburg.",
        "Commercial photography (the daguerreotype) was only invented in 1839 and had not yet reached KwaZulu-Natal during 1824–1839.",
        "Photography was banned by the Natalia Volksraad until 1899."
      ],
      correct: 1,
      explanation: "Correct! Evaluating the anachronism and provenance of visual sources is a key Grade 10–12 historical skill: 1824–1839 visuals come from sketches (Gardiner, Angas), maps, and later photography of surviving artifacts."
    },
    {
      prompt: "4. Strategic Geography: How did Andries Pretorius use the local terrain at the Ncome River on 16 December 1838?",
      options: [
        "He positioned his wagons on top of the Drakensberg escarpment.",
        "He anchored a D-shaped wagon laager between a deep hippo pool in the Ncome River and a steep donga, limiting the angle of Zulu attack.",
        "He fought an open cavalry charge across the Thukela River."
      ],
      correct: 1,
      explanation: "Correct! By anchoring two sides of the laager against natural water and erosion barriers, Pretorius prevented the Zulu 'horns of the buffalo' encirclement tactic."
    },
    {
      prompt: "5. Naming & Commemoration: Whom was Pietermaritzburg named after when it was established in 1838–1839?",
      options: [
        "Sir Benjamin D'Urban and Sir Harry Smith",
        "King Mpande and Ndlela kaSompisi",
        "Voortrekker leaders Piet Retief and Gert Maritz"
      ],
      correct: 2,
      explanation: "Correct! Pietermaritzburg honours both Piet Retief (killed at uMgungundlovu in Feb 1838) and Gert Maritz (who died of fever near the Little Thukela in Sept 1838)."
    },
    {
      prompt: "6. Multi-Perspective Synthesis: Which archival collection preserves hundreds of verbatim isiZulu oral testimonies recorded from elders in the late 19th and early 20th centuries?",
      options: [
        "The James Stuart Archive",
        "The Grahamstown Journal",
        "The British Colonial Office Blue Books"
      ],
      correct: 0,
      explanation: "Correct! Magistrate James Stuart recorded interviews with nearly 200 Zulu informants between 1897 and 1924, forming an indispensable counterbalance to European written accounts."
    }
  ],

  bibliography: [
    {
      title: "The James Stuart Archive of Recorded Oral Evidence Relating to the History of the Zulu and Neighbouring Peoples (Vols. 1–6)",
      author: "Edited by C. de B. Webb & J.B. Wright (University of Natal Press)",
      type: "Primary Oral Historiography (Zulu Perspectives)"
    },
    {
      title: "The Annals of Natal, 1495 to 1845 (Vols. 1 & 2)",
      author: "Compiled by John Bird (1888)",
      type: "Primary Colonial, Missionary & Voortrekker Documents"
    },
    {
      title: "The Diary of Henry Francis Fynn",
      author: "Edited by James Stuart & D. McK. Malcolm (Shuter & Shooter, 1950)",
      type: "Early Port Natal Trader Eyewitness Account"
    },
    {
      title: "Rope of Sand: The Rise and Fall of the Zulu Kingdom in the Nineteenth Century",
      author: "John Laband (Jonathan Ball, 1995)",
      type: "Modern Academic Synthesis"
    },
    {
      title: "A History of Natal",
      author: "Edgar H. Brookes & Colin de B. Webb (University of Natal Press, 1965)",
      type: "Standard Regional Reference"
    },
    {
      title: "Natalia: Journal of the Natal Society Foundation (1971–Present)",
      author: "Natal Society Foundation, Pietermaritzburg",
      type: "Peer-Reviewed Regional History Journal"
    }
  ]
};