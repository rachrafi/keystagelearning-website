// The whole video catalogue lives in this file.
// To add a new video: copy one line in `videos`, change the YouTube id, title, topic and key stages.
import { STREAM_ONLY } from './links.ts';

export type KeyStage = 'ks2' | 'ks3' | 'gcse';
export type Kind = 'lesson' | 'quiz' | 'short';

export interface KeyStageInfo {
  id: KeyStage;
  name: string;
  ages: string;
  years: string;
  blurb: string;
  live: boolean;
}

export const keyStages: KeyStageInfo[] = [
  { id: 'ks2', name: 'KS2', ages: 'Ages 7 to 11', years: 'Years 3 to 6', live: true,
    blurb: 'Short, colourful stories with Selma and Pengbot. Big ideas made simple.' },
  { id: 'ks3', name: 'KS3', ages: 'Ages 11 to 14', years: 'Years 7 to 9', live: true,
    blurb: 'Aaliyah and Pengbot go deeper: processors, Python, databases and logic.' },
  { id: 'gcse', name: 'GCSE', ages: 'Ages 14 to 16', years: 'Years 10 and 11', live: false,
    blurb: 'Exam-focused lessons that build on everything from KS3. Coming soon.' },
];

export interface Subject {
  id: string;
  name: string;
  icon: string;
  blurb: string;
  live: boolean;
}

export const subjects: Subject[] = [
  { id: 'computing', name: 'Computing and IT', icon: '💻', live: true,
    blurb: 'Matched to the England National Curriculum for Computing at KS2 and KS3.' },
  { id: 'science', name: 'Science', icon: '🧪', live: true,
    blurb: 'Matched to the England National Curriculum for Science at KS2 and KS3.' },
  { id: 'geography', name: 'Geography', icon: '🌍', live: true,
    blurb: 'Matched to the England National Curriculum for Geography at KS2 and KS3.' },
  { id: 'citizenship', name: 'Citizenship', icon: '🏛️', live: true,
    blurb: 'Matched to the England National Curriculum for Citizenship at KS2 and KS3.' },
  { id: 'maths', name: 'Maths', icon: '➗', live: false, blurb: 'Coming soon' },
];

export interface Topic {
  id: string;
  subject: string;
  title: string;
  blurb: string;
  /** true when the topic is a Part 1 (KS2) and Part 2 (KS3) pair */
  twoPart?: boolean;
}

export const topics: Topic[] = [
  { id: 'hardware-and-software', subject: 'computing', twoPart: true, title: 'Hardware and Software',
    blurb: "What's inside a computer and the programs that make it work, from Pengbot's Gadget Lab to Processor Power." },
  { id: 'data-and-spreadsheets', subject: 'computing', twoPart: true, title: 'Data and Spreadsheets',
    blurb: "Collect data, put it in a table and let a spreadsheet do the sums, with Pengbot's Penguin Survey and Fish Fest." },
  { id: 'making-web-pages', subject: 'computing', twoPart: true, title: 'Making Web Pages',
    blurb: "Build Pengbot's Penguin Website, then write real HTML and CSS as Aaliyah codes the Penguin Times." },
  { id: 'programming', subject: 'computing', twoPart: true, title: 'Programming',
    blurb: "From block code in Pengbot's Maze Game, to typing real Python in the Python Quest, to planning, building and testing a whole program in Aaliyah's Quiz Machine." },
  { id: 'searching-and-sorting', subject: 'computing', twoPart: true, title: 'Searching and Sorting',
    blurb: 'How computers find things fast and put things in order, with Pengbot\'s Fish Hunt and Speedy Sort.' },
  { id: 'images-and-sound', subject: 'computing', twoPart: true, title: 'Images and Sound',
    blurb: 'How pictures and sounds are stored as numbers, and why some files are bigger than others.' },
  { id: 'networks', subject: 'computing', twoPart: true, title: 'Networks',
    blurb: "LANs, WANs, routers and switches as Pengbot connects Penguin School, then topologies, protocols and packets in Pengbot's Network Plan." },
  { id: 'digital-media', subject: 'computing', twoPart: true, title: 'Digital Media',
    blurb: "Plan and make great slides, photos and videos for Aaliyah's Big Presentation, then storyboards, file formats and editing for her Penguin Film." },
  { id: 'cyber-security', subject: 'computing', twoPart: true, title: 'Cyber Security',
    blurb: "Build a safety shield with Selma (screen locks, strong passwords, updates), then join Aaliyah's cyber defence team to stop phishing, malware and hackers." },
  { id: 'healthy-tech', subject: 'computing', twoPart: true, title: 'Healthy Tech',
    blurb: "Keep screen time in balance with Selma, then find out with Aaliyah how apps are designed to keep us hooked, and how to take back control." },
  { id: 'rules-laws-and-ethics', subject: 'computing', twoPart: true, title: 'Rules, Laws and Ethics',
    blurb: "Fair, kind tech that's good for the planet with Selma, then personal data, UK GDPR and your rights with Aaliyah the data detective." },
  { id: 'programming-languages', subject: 'computing', twoPart: true, title: 'Programming Languages and Translators',
    blurb: "Why a robot can't read blocks or English, then high-level and low-level languages, compilers, interpreters and assemblers." },
  { id: 'email-and-working-together', subject: 'computing', twoPart: true, title: 'Email and Working Together Online',
    blurb: "Send a proper email and work on a project together online with Selma and Zoe, then shared documents, version history and teamwork with Aaliyah's Penguin Times team." },
  { id: 'binary-maths-and-hexadecimal', subject: 'computing', twoPart: true, title: 'Binary Maths and Hexadecimal',
    blurb: "Count in binary with Selma's secret lamp code, then tackle binary addition, overflow and hexadecimal in Aaliyah's game score challenge." },
  { id: 'the-internet', subject: 'computing', title: 'The Internet',
    blurb: 'How the internet works: addresses, packets, servers, the padlock and the cloud.' },
  { id: 'online-safety', subject: 'computing', title: 'Online Safety',
    blurb: "Strong passwords, spotting tricks, and being kind online. Watch out for Sneaky Sid!" },
  { id: 'how-computers-work', subject: 'computing', title: 'How Computers Work',
    blurb: 'Inside a computer, binary, logic, databases, smart devices and AI.' },
  { id: 'thinking-and-coding', subject: 'computing', title: 'Thinking and Coding',
    blurb: 'Algorithms, computational thinking, first steps in code, and secret codes.' },

  // Science — Physics
  { id: 'electricity', subject: 'science', twoPart: true, title: 'Electricity',
    blurb: "Build simple circuits, switches and conductors in Selma's Lighthouse Circuit, then current, voltage, resistance and electromagnets in Aaliyah's Magnet Crane." },
  { id: 'sound', subject: 'science', twoPart: true, title: 'Sound',
    blurb: "Explore vibrations, pitch and volume in Selma's Sound Lab, then sound waves, frequency, amplitude and echoes in Aaliyah's Echo Sounder." },
  { id: 'light', subject: 'science', twoPart: true, title: 'Light',
    blurb: "Discover shadows, reflection and straight-line rays in Selma's Shadow Puppet Show, then refraction, lenses, colour and the eye in Aaliyah's Pinhole Camera." },
  { id: 'forces-and-magnets', subject: 'science', twoPart: true, title: 'Forces and Magnets',
    blurb: "Test friction, magnets, gravity and simple machines at Selma's Model Fairground, then speed, balanced forces, drag and pressure in Aaliyah's Raft Race." },
  { id: 'earth-and-space', subject: 'science', twoPart: true, title: 'Earth and Space',
    blurb: "Explore the Sun, Earth, Moon and planets in Selma's Model Solar System, then seasons, gravity, stars and galaxies in Aaliyah's Night at the Observatory." },
  { id: 'energy', subject: 'science', title: 'Energy',
    blurb: "Energy stores, transfers, power, electricity costs and renewable resources in Aaliyah's Eco Challenge." },

  // Science — Chemistry
  { id: 'states-of-matter', subject: 'science', twoPart: true, title: 'States of Matter',
    blurb: "Solids, liquids, gases and the water cycle at Selma's Ice Lolly Stall, then the particle model, diffusion, gas pressure and density in Aaliyah's Hot Air Balloon." },
  { id: 'materials', subject: 'science', twoPart: true, title: 'Materials',
    blurb: "Choose materials by hardness, conductivity and magnetism in Selma's Reading Den, then atoms, elements, compounds and the periodic table in Aaliyah's Phone Recycling Mission." },
  { id: 'mixtures-and-dissolving', subject: 'science', twoPart: true, title: 'Mixtures and Dissolving',
    blurb: "Dissolving, sieving, filtering and evaporating in Pengbot's Big Mix-Up, then pure substances, distillation and chromatography in Aaliyah's Clean Water Challenge." },
  { id: 'changing-materials', subject: 'science', twoPart: true, title: 'Changing Materials',
    blurb: "Reversible and irreversible changes in Selma's Surprise Cake, then chemical reactions, acids, alkalis and word equations in Aaliyah's Mystery Powders." },
  { id: 'rocks-soil-and-our-planet', subject: 'science', twoPart: true, title: 'Rocks, Soil and Our Planet',
    blurb: "Rocks, fossils and soil on Selma's Fossil Hunt, then the rock cycle, Earth's structure, carbon cycle and climate change at Aaliyah's Planet Exhibition." },

  // Science — Biology
  { id: 'plants', subject: 'science', twoPart: true, title: 'Plants',
    blurb: "Roots, stems, pollination and seed dispersal in Selma's Sunflower Race, then photosynthesis, leaf structure and plant reproduction in Aaliyah's Greenhouse Challenge." },
  { id: 'food-and-digestion', subject: 'science', twoPart: true, title: 'Food and Digestion',
    blurb: "Nutrition, teeth and the digestive system at Selma's Super Picnic, then balanced diets, enzymes and gut bacteria in Aaliyah's Fuel Lab." },
  { id: 'skeletons-and-muscles', subject: 'science', twoPart: true, title: 'Skeletons and Muscles',
    blurb: "Skeletons and muscles for support and movement on Selma's Museum Adventure, then bones, joints and antagonistic muscle pairs in Aaliyah's Sports Lab." },
  { id: 'heart-lungs-and-healthy-living', subject: 'science', twoPart: true, title: 'Heart, Lungs and Healthy Living',
    blurb: "The heart, blood vessels and healthy choices on Selma's Sports Day, then gas exchange, respiration and lifestyle choices at Aaliyah's Fun Run." },
  { id: 'living-things-and-cells', subject: 'science', twoPart: true, title: 'Living Things and Cells',
    blurb: "Classification keys and grouping living things on Selma's Bug Hunt, then microscopes, animal and plant cells and organ systems in Aaliyah's Microscope Mystery." },
  { id: 'food-chains-and-habitats', subject: 'science', twoPart: true, title: 'Food Chains and Habitats',
    blurb: "Producers, predators, prey and changing habitats in Selma's Wildlife Garden, then food webs, interdependence and ecosystems on Aaliyah's Lake Survey." },
  { id: 'life-cycles-and-growing-up', subject: 'science', twoPart: true, title: 'Life Cycles and Growing Up',
    blurb: "Animal life cycles and growing up in Selma's Nature Diary, then plant reproduction, pollination, seeds and clones in Seeds, Clones and Spreading Out." },
  { id: 'evolution-and-inheritance', subject: 'science', twoPart: true, title: 'Evolution and Inheritance',
    blurb: "Fossils, inherited traits and adaptation on Selma's Adaptation Trail, then DNA, genes, natural selection and seed vaults on Aaliyah's Seed Vault Mission." },

  // Geography
  { id: 'maps-compass-and-grid-references', subject: 'geography', twoPart: true, title: 'Maps, Compass and Grid References',
    blurb: "Compass points, OS symbols and grid references on Selma's Orienteering Adventure, then contour lines, scale, satellite imagery and GIS on Aaliyah's GIS Field Survey." },
  { id: 'our-world', subject: 'geography', twoPart: true, title: 'Our World: Latitude, Longitude and Regions',
    blurb: "Continents, oceans, latitude, longitude, tropics and time zones on Selma's Around-the-World Flight, then Africa, Russia, the Middle East and Asia on Aaliyah's Global Spatial Expedition." },
  { id: 'volcanoes-earthquakes-and-plate-tectonics', subject: 'geography', twoPart: true, title: 'Volcanoes, Earthquakes and Plate Tectonics',
    blurb: "Earth's layers, fold mountains, volcanoes and earthquakes in Selma's Moving Earth Museum, then Pangaea, plate boundaries, hazard management and soils in Aaliyah's Tectonic Hazard Lab." },
  { id: 'rivers-and-the-water-cycle', subject: 'geography', twoPart: true, title: 'Rivers and the Water Cycle',
    blurb: "The water cycle, source-to-sea river landforms and fieldwork on Selma's River Expedition, then drainage basins, erosion, storm hydrographs and flood management in Aaliyah's Flood Hydrology Lab." },
  { id: 'coasts-and-glaciation', subject: 'geography', twoPart: true, title: 'Coasts and Glaciation',
    blurb: "UK nations, waves, headlands, caves, arches, stacks and sea defences on Selma's UK Coastal Voyage, then longshore drift, spits and Ice Age glacial valleys on Aaliyah's Coastal & Glacier Survey." },
  { id: 'weather-climate-and-climate-change', subject: 'geography', twoPart: true, title: 'Weather, Climate and Climate Change',
    blurb: "Weather vs climate, world climate zones and weather instruments at Selma's School Weather Station, then UK air masses, depressions, rainfall types and climate change in Aaliyah's Met Office Climate Lab." },
  { id: 'biomes-and-extreme-deserts', subject: 'geography', twoPart: true, title: 'Biomes and Extreme Deserts',
    blurb: "Rainforests, savannahs, deserts, forests and tundra on Selma's World Biomes Expedition, then Hadley cells, Sahel desertification and polar stewardship in Aaliyah's Extreme Desert Lab." },
  { id: 'settlements-land-use-and-urbanisation', subject: 'geography', twoPart: true, title: 'Settlements, Land Use and Urbanisation',
    blurb: "UK cities, settlement hierarchy, site factors and urban zones in Selma's Town & City Time Machine, then global population growth, megacities and sustainable eco-cities in Aaliyah's Megacity Futures Lab." },
  { id: 'economic-activity-trade-and-development', subject: 'geography', twoPart: true, title: 'Economic Activity, Trade and Development',
    blurb: "Imports, exports, global supply chains and Fairtrade in Selma's Global Trade Workshop, then economic sectors, HDI, uneven development and closing the gap in Aaliyah's Global Economy Lab." },
  { id: 'natural-resources-and-sustainability', subject: 'geography', twoPart: true, title: 'Natural Resources and Sustainability',
    blurb: "Energy, food, minerals, water conservation and food miles on Selma's Eco-Resources Quest, then clean energy mixes, water-food security and circular futures in Aaliyah's Sustainable Futures Lab." },
  { id: 'regions-uk-europe-and-africa', subject: 'geography', twoPart: true, title: 'Regions of the World: UK, Europe and Africa',
    blurb: "Comparing the Lake District with Italy's Bay of Naples in Selma's UK & Europe Explorer, then Kenya's Great Rift Valley, altitude climates, Nairobi and innovation in Aaliyah's East Africa & Kenya Study." },
  { id: 'regions-the-americas-and-asia', subject: 'geography', twoPart: true, title: 'Regions of the World: The Americas and Asia',
    blurb: "Comparing the UK with Brazil's Amazon Basin in Selma's UK & Amazon Basin Explorer, then India, China, Russia, the Middle East, Himalayas, monsoons and megacities in Aaliyah's Asia Regional Study." },

  // Citizenship
  { id: 'democracy-government-and-the-uk', subject: 'citizenship', twoPart: true, title: 'Democracy, Government and the UK',
    blurb: "Secret ballots, local councils and UK Parliament in Selma's School Council Challenge, then Magna Carta, constitutional monarchy, devolution and separation of powers in Aaliyah's Democracy Timeline." },
  { id: 'parliament-elections-and-voting', subject: 'citizenship', twoPart: true, title: 'Parliament, Elections and Voting',
    blurb: "Polling stations, constituencies, MPs and making laws in Selma's Election Day Studio, then political parties, First Past the Post vs proportional systems and scrutiny in Aaliyah's Parliament Briefing." },
  { id: 'rights-responsibilities-and-liberties', subject: 'citizenship', twoPart: true, title: 'Rights, Responsibilities and Liberties',
    blurb: "Needs vs wants, UNCRC children's rights and everyday fairness in Selma's Rights Charter, then civil liberties, the Human Rights Act 1998 and balancing freedoms in Aaliyah's Liberty Forum." },
  { id: 'rules-laws-and-the-justice-system', subject: 'citizenship', twoPart: true, title: 'Rules, Laws and the Justice System',
    blurb: "Why communities need fair laws, police and judges in Selma's Fairness Court, then criminal vs civil law, UK courts, juries and sentencing aims in Aaliyah's Justice Investigation." },
  { id: 'communities-charities-and-active-citizenship', subject: 'citizenship', twoPart: true, title: 'Communities, Charities and Active Citizenship',
    blurb: "Public services, charities, volunteering and school projects in Selma's Community Action Project, then pressure groups, UK e-petitions and campaigning impact in Aaliyah's Civic Action Campaign." },
  { id: 'money-budgeting-and-financial-skills', subject: 'citizenship', twoPart: true, title: 'Money, Budgeting and Financial Skills',
    blurb: "Earning, needs vs wants, Three-Jar budgeting and scam safety in Selma's Pocket Money Planner, then payslips, tax, compound interest, APR and consumer rights in Aaliyah's Finance Lab." },
  { id: 'identity-diversity-and-respect', subject: 'citizenship', twoPart: true, title: 'Identity, Diversity and Respect',
    blurb: "Personal and shared identities, Britain's diversity and Fundamental British Values in Selma's Celebration of Communities, then migration heritage, the Equality Act 2010 and cohesion in Aaliyah's Diverse Britain Study." },
  { id: 'media-literacy-debate-and-global-citizenship', subject: 'citizenship', twoPart: true, title: 'Media Literacy, Debate and Global Citizenship',
    blurb: "Fact vs opinion, online rumours, respectful debate and global ties in Selma's Newsroom Check, then press freedom, bias, logical fallacies, the UN and NGOs in Aaliyah's Media & Global Summit." },
];

/** Topics that are written or filmed but not live yet. Shown as "coming soon". */
export const comingSoon: { subject: string; title: string }[] = [];

export interface Video {
  /** '' while a video is only on our own site (not on YouTube) */
  youtubeId: string;
  slug: string;
  /** the fun episode name, e.g. "Pengbot's Gadget Lab" */
  title: string;
  /** the full YouTube title */
  fullTitle: string;
  topic: string;
  keyStages: KeyStage[];
  kind: Kind;
  part?: 1 | 2 | 3;
  /** for a quiz: the slug of the lesson it goes with */
  quizFor?: string;
}

const v = (
  youtubeId: string, slug: string, title: string, fullTitle: string, topic: string,
  keyStages: KeyStage[], kind: Kind = 'lesson', part?: 1 | 2 | 3, quizFor?: string,
): Video => ({ youtubeId, slug, title, fullTitle, topic, keyStages, kind, part, quizFor });

// Listed in the order they appear on a topic page.
export const videos: Video[] = [
  // Hardware and Software
  v('Ke8PWd7seck', 'pengbots-gadget-lab', "Pengbot's Gadget Lab", "Hardware and Software (Part 1): Pengbot's Gadget Lab", 'hardware-and-software', ['ks2'], 'lesson', 1),
  v('6UIFmeG1fqQ', 'hardware-and-software-part-1-quiz', 'Hardware and Software Part 1: Bonus Quiz', 'Hardware and Software (Part 1): Bonus Quiz, 20 Questions', 'hardware-and-software', ['ks2'], 'quiz', 1, 'pengbots-gadget-lab'),
  v('NGAy6QdX2uI', 'pengbots-processor-power', "Pengbot's Processor Power", "Hardware and Software (Part 2): Pengbot's Processor Power", 'hardware-and-software', ['ks3'], 'lesson', 2),
  v('4ALvtJ_f_hs', 'hardware-and-software-part-2-quiz', 'Hardware and Software Part 2: Bonus Quiz', 'Hardware and Software (Part 2): Bonus Quiz, 20 Questions', 'hardware-and-software', ['ks3'], 'quiz', 2, 'pengbots-processor-power'),

  // Data and Spreadsheets
  v('90vNWcdU_cQ', 'pengbots-penguin-survey', "Pengbot's Penguin Survey", "Data and Spreadsheets (Part 1): Pengbot's Penguin Survey", 'data-and-spreadsheets', ['ks2'], 'lesson', 1),
  v('MI9kBwO6BCQ', 'data-and-spreadsheets-part-1-quiz', 'Data and Spreadsheets Part 1: Bonus Quiz', 'Data and Spreadsheets (Part 1): Bonus Quiz, 20 Questions', 'data-and-spreadsheets', ['ks2'], 'quiz', 1, 'pengbots-penguin-survey'),
  v('ytPI_6qTYwU', 'pengbots-fish-fest-spreadsheet', "Pengbot's Fish Fest Spreadsheet", "Data and Spreadsheets (Part 2): Pengbot's Fish Fest Spreadsheet", 'data-and-spreadsheets', ['ks3'], 'lesson', 2),
  v('OqcG8WlxqKA', 'data-and-spreadsheets-part-2-quiz', 'Data and Spreadsheets Part 2: Bonus Quiz', 'Data and Spreadsheets (Part 2): Bonus Quiz, 20 Questions', 'data-and-spreadsheets', ['ks3'], 'quiz', 2, 'pengbots-fish-fest-spreadsheet'),

  // Making Web Pages
  v('xl7Eur9VxVI', 'pengbots-penguin-website', "Pengbot's Penguin Website", "Making Web Pages (Part 1): Pengbot's Penguin Website", 'making-web-pages', ['ks2'], 'lesson', 1),
  v('7Pi-2TXsKgg', 'making-web-pages-part-1-quiz', 'Making Web Pages Part 1: Bonus Quiz', 'Making Web Pages (Part 1): Bonus Quiz, 20 Questions', 'making-web-pages', ['ks2'], 'quiz', 1, 'pengbots-penguin-website'),
  v('JHVDKSg9SFU', 'aaliyah-codes-the-penguin-times', 'Aaliyah Codes the Penguin Times', 'Making Web Pages (Part 2): Aaliyah Codes the Penguin Times', 'making-web-pages', ['ks3'], 'lesson', 2),
  v('0f2c2uEH1ww', 'making-web-pages-part-2-quiz', 'Making Web Pages Part 2: Bonus Quiz', 'Making Web Pages (Part 2): Bonus Quiz, 20 Questions', 'making-web-pages', ['ks3'], 'quiz', 2, 'aaliyah-codes-the-penguin-times'),

  // Programming
  v('6YPS8SPwU3o', 'pengbots-maze-game', "Pengbot's Maze Game", "Programming (Part 1): Pengbot's Maze Game", 'programming', ['ks2'], 'lesson', 1),
  v('', 'programming-part-1-quiz', 'Programming Part 1: Bonus Quiz', 'Programming (Part 1): Bonus Quiz, 20 Questions', 'programming', ['ks2'], 'quiz', 1, 'pengbots-maze-game'),
  v('8l_1zIuJYpM', 'pengbots-python-quest', "Pengbot's Python Quest", "Programming (Part 2): Pengbot's Python Quest", 'programming', ['ks3'], 'lesson', 2),
  v('', 'programming-part-2-quiz', 'Programming Part 2: Bonus Quiz', 'Programming (Part 2): Bonus Quiz, 20 Questions', 'programming', ['ks3'], 'quiz', 2, 'pengbots-python-quest'),
  v('', 'aaliyah-builds-a-quiz-machine', 'Aaliyah Builds a Quiz Machine', 'Programming (Part 3): Aaliyah Builds a Quiz Machine', 'programming', ['ks3'], 'lesson', 3),
  v('', 'programming-part-3-quiz', 'Programming Part 3: Bonus Quiz', 'Programming (Part 3): Bonus Quiz, 20 Questions', 'programming', ['ks3'], 'quiz', 3, 'aaliyah-builds-a-quiz-machine'),

  // Searching and Sorting
  v('IcvArHT2D3s', 'pengbots-fish-hunt', "Pengbot's Fish Hunt", "Searching and Sorting (Part 1): Pengbot's Fish Hunt", 'searching-and-sorting', ['ks2'], 'lesson', 1),
  v('', 'searching-and-sorting-part-1-quiz', 'Searching and Sorting Part 1: Bonus Quiz', 'Searching and Sorting (Part 1): Bonus Quiz, 20 Questions', 'searching-and-sorting', ['ks2'], 'quiz', 1, 'pengbots-fish-hunt'),
  v('ZF0SfsjGBpg', 'pengbots-speedy-sort', "Pengbot's Speedy Sort", "Searching and Sorting (Part 2): Pengbot's Speedy Sort", 'searching-and-sorting', ['ks3'], 'lesson', 2),
  v('', 'searching-and-sorting-part-2-quiz', 'Searching and Sorting Part 2: Bonus Quiz', 'Searching and Sorting (Part 2): Bonus Quiz, 20 Questions', 'searching-and-sorting', ['ks3'], 'quiz', 2, 'pengbots-speedy-sort'),

  // Images and Sound
  v('Teunt17P4Ks', 'pengbots-pixel-paint', "Pengbot's Pixel Paint", "Images and Sound (Part 1): Pengbot's Pixel Paint", 'images-and-sound', ['ks2', 'ks3'], 'lesson', 1),
  v('', 'images-and-sound-part-1-quiz', 'Images and Sound Part 1: Bonus Quiz', 'Images and Sound (Part 1): Bonus Quiz, 20 Questions', 'images-and-sound', ['ks2', 'ks3'], 'quiz', 1, 'pengbots-pixel-paint'),
  v('NEVdNd8jS64', 'pengbots-file-size-challenge', "Pengbot's File Size Challenge", "Images and Sound (Part 2): Pengbot's File Size Challenge", 'images-and-sound', ['ks3'], 'lesson', 2),
  v('', 'images-and-sound-part-2-quiz', 'Images and Sound Part 2: Bonus Quiz', 'Images and Sound (Part 2): Bonus Quiz, 20 Questions', 'images-and-sound', ['ks3'], 'quiz', 2, 'pengbots-file-size-challenge'),

  // Cyber Security
  v('tUNSOiKugJQ', 'selmas-safety-shield', "Selma's Safety Shield", "Cyber Security (Part 1): Selma's Safety Shield", 'cyber-security', ['ks2'], 'lesson', 1),
  v('RmPPxPe1EwE', 'cyber-security-part-1-quiz', 'Cyber Security Part 1: Bonus Quiz', 'Cyber Security (Part 1): Bonus Quiz, 20 Questions', 'cyber-security', ['ks2'], 'quiz', 1, 'selmas-safety-shield'),
  v('okLQKebmIXQ', 'aaliyah-defends-the-penguin-times', 'Aaliyah Defends the Penguin Times', 'Cyber Security (Part 2): Aaliyah Defends the Penguin Times', 'cyber-security', ['ks3'], 'lesson', 2),
  v('guDD2W97oFw', 'cyber-security-part-2-quiz', 'Cyber Security Part 2: Bonus Quiz', 'Cyber Security (Part 2): Bonus Quiz, 20 Questions', 'cyber-security', ['ks3'], 'quiz', 2, 'aaliyah-defends-the-penguin-times'),

  // Healthy Tech
  v('xa0xDj1Ypvg', 'selmas-screen-time-balance', "Selma's Screen-Time Balance", "Healthy Tech (Part 1): Selma's Screen-Time Balance", 'healthy-tech', ['ks2'], 'lesson', 1),
  v('He1qj2kViGw', 'aaliyah-takes-back-control', 'Aaliyah Takes Back Control', 'Healthy Tech (Part 2): Aaliyah Takes Back Control', 'healthy-tech', ['ks3'], 'lesson', 2),

  // Rules, Laws and Ethics
  v('not7pyH4phg', 'selmas-fair-tech-mission', "Selma's Fair Tech Mission", "Rules, Laws and Ethics (Part 1): Selma's Fair Tech Mission", 'rules-laws-and-ethics', ['ks2'], 'lesson', 1),
  v('FXeZgry7KK0', 'aaliyah-and-the-data-detectives', 'Aaliyah and the Data Detectives', 'Rules, Laws and Ethics (Part 2): Aaliyah and the Data Detectives', 'rules-laws-and-ethics', ['ks3'], 'lesson', 2),

  // Programming Languages and Translators
  v('klzacqNAIlo', 'selmas-robot-translator', "Selma's Robot Translator", "Programming Languages and Translators (Part 1): Selma's Robot Translator", 'programming-languages', ['ks2'], 'lesson', 1),
  v('chztg3hodyw', 'aaliyahs-game-goes-pocket-sized', "Aaliyah's Game Goes Pocket-Sized", "Programming Languages and Translators (Part 2): Aaliyah's Game Goes Pocket-Sized", 'programming-languages', ['ks3'], 'lesson', 2),
  v('3-FHJFBxB7k', 'one-job-three-languages', 'One Job, Three Languages', 'One job, three languages', 'programming-languages', ['ks3'], 'short'),

  // Email and Working Together Online (on our site only for now, not on YouTube yet)
  v('', 'selma-and-zoes-penguin-project', "Selma and Zoe's Penguin Project", "Email and Working Together Online (Part 1): Selma and Zoe's Penguin Project", 'email-and-working-together', ['ks2'], 'lesson', 1),
  v('', 'aaliyahs-penguin-times-team', "Aaliyah's Penguin Times Team", "Email and Working Together Online (Part 2): Aaliyah's Penguin Times Team", 'email-and-working-together', ['ks3'], 'lesson', 2),

  // Binary Maths and Hexadecimal
  v('', 'selmas-secret-lamp-code', "Selma's Secret Lamp Code", "Binary Maths and Hexadecimal (Part 1): Selma's Secret Lamp Code", 'binary-maths-and-hexadecimal', ['ks2'], 'lesson', 1),
  v('', 'aaliyahs-score-goes-back-to-zero', "Aaliyah's Score Goes Back to Zero", "Binary Maths and Hexadecimal (Part 2): Aaliyah's Score Goes Back to Zero", 'binary-maths-and-hexadecimal', ['ks3'], 'lesson', 2),

  // Networks
  v('x3e-MBmUvjE', 'pengbot-connects-penguin-school', 'Pengbot Connects Penguin School', 'Networks (Part 1): Pengbot Connects Penguin School', 'networks', ['ks2'], 'lesson', 1),
  v('jKL2YtCpV5E', 'networks-part-1-quiz', 'Networks Part 1: Bonus Quiz', 'Networks (Part 1): Bonus Quiz, 20 Questions', 'networks', ['ks2'], 'quiz', 1, 'pengbot-connects-penguin-school'),
  v('3jv8BB3_WuU', 'pengbots-network-plan', "Pengbot's Network Plan", "Networks (Part 2): Pengbot's Network Plan", 'networks', ['ks3'], 'lesson', 2),
  v('akVu-sv3drQ', 'networks-part-2-quiz', 'Networks Part 2: Bonus Quiz', 'Networks (Part 2): Bonus Quiz, 20 Questions', 'networks', ['ks3'], 'quiz', 2, 'pengbots-network-plan'),

  // Digital Media
  v('R6hjvvp0CXI', 'aaliyahs-big-presentation', "Aaliyah's Big Presentation", "Digital Media (Part 1): Aaliyah's Big Presentation", 'digital-media', ['ks2'], 'lesson', 1),
  v('LNxg-vI0t9w', 'digital-media-part-1-quiz', 'Digital Media Part 1: Bonus Quiz', 'Digital Media (Part 1): Bonus Quiz, 20 Questions', 'digital-media', ['ks2'], 'quiz', 1, 'aaliyahs-big-presentation'),
  v('dapIIVf1d6s', 'aaliyahs-penguin-film', "Aaliyah's Penguin Film", "Digital Media (Part 2): Aaliyah's Penguin Film", 'digital-media', ['ks3'], 'lesson', 2),
  v('8oFK9TJdJic', 'digital-media-part-2-quiz', 'Digital Media Part 2: Bonus Quiz', 'Digital Media (Part 2): Bonus Quiz, 20 Questions', 'digital-media', ['ks3'], 'quiz', 2, 'aaliyahs-penguin-film'),

  // The Internet
  v('Ng3VuGsd3HI', 'what-is-the-internet', "What Is the Internet? The Internet's Big Address Book", "What Is the Internet? The Internet's Big Address Book", 'the-internet', ['ks2']),
  v('CWalMmrOUos', 'the-great-packet-puzzle', 'Packets: The Great Packet Puzzle', 'Packets: The Great Packet Puzzle', 'the-internet', ['ks2']),
  v('DRdNJPKvCq0', 'ip-addresses', 'IP Addresses: The Amazing Address Adventure', 'IP Addresses: The Amazing Address Adventure', 'the-internet', ['ks2', 'ks3']),
  v('i4-fBLV9jVI', 'the-server-cafe', 'Clients, Servers and Bandwidth: The Server Café', 'Clients, Servers and Bandwidth: The Server Café', 'the-internet', ['ks2']),
  v('ZSmHxN0TzP0', 'http-vs-https', 'HTTP vs HTTPS: The Secret of the Little Padlock', 'HTTP vs HTTPS: The Secret of the Little Padlock', 'the-internet', ['ks2', 'ks3']),
  v('61KwELxUN5w', 'why-the-internet-chops-your-photo', 'Why the Internet Chops Your Photo into Pieces', 'Why the internet chops your photo into pieces', 'the-internet', ['ks2'], 'short'),
  v('vmMqH4lty9s', 'the-cloud', "The Cloud: Where Do Aaliyah's Photos Live?", "The Cloud: Where Do Aaliyah's Photos Live?", 'the-internet', ['ks2', 'ks3']),

  // Online Safety
  v('wsLwXcsIh_Q', 'the-password-fortress', 'Passwords: The Password Fortress', 'Passwords: The Password Fortress', 'online-safety', ['ks2', 'ks3']),
  v('fF_ZUNHlsJ4', 'the-3-random-words-trick', 'The 3 Random Words Trick', 'The 3 random words trick', 'online-safety', ['ks2', 'ks3'], 'short'),
  v('svQ8Go59NP8', 'sneaky-sid-goes-phishing', 'Sneaky Sid Goes Phishing', 'Sneaky Sid Goes Phishing', 'online-safety', ['ks2', 'ks3']),
  v('5afQYE2SMHA', 'real-email-or-phish', 'Real Email or Phish?', 'Real email or phish?', 'online-safety', ['ks2', 'ks3'], 'short'),
  v('KpiiuASVmZs', 'sneaky-sids-free-coins-trick', "Malware: Sneaky Sid's Free Coins Trick", "Malware: Sneaky Sid's Free Coins Trick", 'online-safety', ['ks2', 'ks3']),
  v('73geU5e61eE', 'digital-footprints', 'Digital Footprints: Think Before You Post', 'Digital Footprints: Think Before You Post', 'online-safety', ['ks2', 'ks3']),
  v('JKQqqtMPfXs', 'being-kind-online', 'Being Kind Online: Online Superheroes', 'Being Kind Online: Online Superheroes', 'online-safety', ['ks2', 'ks3']),
  v('MHrgiBRdsk8', 'whos-really-online', "Who's Really Online? Sneaky Sid's Penguin Disguise", "Who's Really Online? Sneaky Sid's Penguin Disguise", 'online-safety', ['ks2', 'ks3']),
  v('0-_M6RgrG5Q', 'search-and-fake-news', "Search and Fake News: Sneaky Sid's Flying Penguin", "Search and Fake News: Sneaky Sid's Flying Penguin", 'online-safety', ['ks2']),

  // How Computers Work
  v('GaxMJXn0XJg', 'inside-a-computer', 'Inside a Computer: The Busy Computer Kitchen', 'Inside a Computer: The Busy Computer Kitchen', 'how-computers-work', ['ks3']),
  v('JswaC-hCSHw', 'pengbots-light-switches', "Binary: Pengbot's Light Switches", "Binary: Pengbot's Light Switches", 'how-computers-work', ['ks3']),
  v('WJIP1kRGqwA', 'pengbots-secret-door', "Logic and Boolean: Pengbot's Secret Door", "Logic and Boolean: Pengbot's Secret Door", 'how-computers-work', ['ks3']),
  v('eNFkJq6yQ8s', 'the-super-sorted-library', 'Databases: The Super-Sorted Library', 'Databases: The Super-Sorted Library', 'how-computers-work', ['ks3']),
  v('1WO2hbf64to', 'pengbots-smart-home', "Smart Devices: Pengbot's Smart Home", "Smart Devices: Pengbot's Smart Home", 'how-computers-work', ['ks2', 'ks3']),
  v('IBtX1WTtz9Q', 'how-does-pengbot-learn', 'AI: How Does Pengbot Learn?', 'AI: How Does Pengbot Learn?', 'how-computers-work', ['ks2', 'ks3']),

  // Thinking and Coding
  v('mczfBLpcG7E', 'the-robot-sandwich', 'Algorithms: The Robot Sandwich', 'Algorithms: The Robot Sandwich', 'thinking-and-coding', ['ks2', 'ks3']),
  v('PfI6IpVir5g', 'pengbots-sports-day', "Computational Thinking: Pengbot's Sports Day", "Computational Thinking: Pengbot's Sports Day", 'thinking-and-coding', ['ks2', 'ks3']),
  v('EJWU5xTzBXs', 'pengbot-learns-to-code', 'Programming: Pengbot Learns to Code', 'Programming: Pengbot Learns to Code', 'thinking-and-coding', ['ks2', 'ks3']),
  v('_SEH7yVx70Y', 'sneaky-sid-and-the-surprise-party', 'Secret Codes: Sneaky Sid and the Surprise Party', 'Secret Codes: Sneaky Sid and the Surprise Party', 'thinking-and-coding', ['ks2', 'ks3']),

  // ---------- SCIENCE ----------
  // Electricity
  v('', 'selmas-lighthouse-circuit', "Selma's Lighthouse Circuit", "Electricity (Part 1): Selma's Lighthouse Circuit", 'electricity', ['ks2'], 'lesson', 1),
  v('', 'electricity-part-1-quiz', 'Electricity Part 1: Bonus Quiz', 'Electricity (Part 1): Bonus Quiz, 20 Questions', 'electricity', ['ks2'], 'quiz', 1, 'selmas-lighthouse-circuit'),
  v('', 'aaliyahs-magnet-crane', "Aaliyah's Magnet Crane", "Electricity (Part 2): Aaliyah's Magnet Crane", 'electricity', ['ks3'], 'lesson', 2),
  v('', 'electricity-part-2-quiz', 'Electricity Part 2: Bonus Quiz', 'Electricity (Part 2): Bonus Quiz, 20 Questions', 'electricity', ['ks3'], 'quiz', 2, 'aaliyahs-magnet-crane'),

  // Sound
  v('', 'selmas-sound-lab', "Selma's Sound Lab", "Sound (Part 1): Selma's Sound Lab", 'sound', ['ks2'], 'lesson', 1),
  v('', 'sound-part-1-quiz', 'Sound Part 1: Bonus Quiz', 'Sound (Part 1): Bonus Quiz, 20 Questions', 'sound', ['ks2'], 'quiz', 1, 'selmas-sound-lab'),
  v('', 'aaliyahs-echo-sounder', "Aaliyah's Echo Sounder", "Sound (Part 2): Aaliyah's Echo Sounder", 'sound', ['ks3'], 'lesson', 2),
  v('', 'sound-part-2-quiz', 'Sound Part 2: Bonus Quiz', 'Sound (Part 2): Bonus Quiz, 20 Questions', 'sound', ['ks3'], 'quiz', 2, 'aaliyahs-echo-sounder'),

  // Light
  v('', 'selmas-shadow-puppet-show', "Selma's Shadow Puppet Show", "Light (Part 1): Selma's Shadow Puppet Show", 'light', ['ks2'], 'lesson', 1),
  v('', 'light-part-1-quiz', 'Light Part 1: Bonus Quiz', 'Light (Part 1): Bonus Quiz, 20 Questions', 'light', ['ks2'], 'quiz', 1, 'selmas-shadow-puppet-show'),
  v('', 'aaliyahs-pinhole-camera', "Aaliyah's Pinhole Camera", "Light (Part 2): Aaliyah's Pinhole Camera", 'light', ['ks3'], 'lesson', 2),
  v('', 'light-part-2-quiz', 'Light Part 2: Bonus Quiz', 'Light (Part 2): Bonus Quiz, 20 Questions', 'light', ['ks3'], 'quiz', 2, 'aaliyahs-pinhole-camera'),

  // Forces and Magnets
  v('', 'selmas-model-fairground', "Selma's Model Fairground", "Forces and Magnets (Part 1): Selma's Model Fairground", 'forces-and-magnets', ['ks2'], 'lesson', 1),
  v('', 'forces-and-magnets-part-1-quiz', 'Forces and Magnets Part 1: Bonus Quiz', 'Forces and Magnets (Part 1): Bonus Quiz, 20 Questions', 'forces-and-magnets', ['ks2'], 'quiz', 1, 'selmas-model-fairground'),
  v('', 'aaliyahs-raft-race', "Aaliyah's Raft Race", "Forces and Magnets (Part 2): Aaliyah's Raft Race", 'forces-and-magnets', ['ks3'], 'lesson', 2),
  v('', 'forces-and-magnets-part-2-quiz', 'Forces and Magnets Part 2: Bonus Quiz', 'Forces and Magnets (Part 2): Bonus Quiz, 20 Questions', 'forces-and-magnets', ['ks3'], 'quiz', 2, 'aaliyahs-raft-race'),

  // Earth and Space
  v('', 'selmas-model-solar-system', "Selma's Model Solar System", "Earth and Space (Part 1): Selma's Model Solar System", 'earth-and-space', ['ks2'], 'lesson', 1),
  v('', 'earth-and-space-part-1-quiz', 'Earth and Space Part 1: Bonus Quiz', 'Earth and Space (Part 1): Bonus Quiz, 20 Questions', 'earth-and-space', ['ks2'], 'quiz', 1, 'selmas-model-solar-system'),
  v('', 'aaliyahs-night-at-the-observatory', "Aaliyah's Night at the Observatory", "Earth and Space (Part 2): Aaliyah's Night at the Observatory", 'earth-and-space', ['ks3'], 'lesson', 2),
  v('', 'earth-and-space-part-2-quiz', 'Earth and Space Part 2: Bonus Quiz', 'Earth and Space (Part 2): Bonus Quiz, 20 Questions', 'earth-and-space', ['ks3'], 'quiz', 2, 'aaliyahs-night-at-the-observatory'),

  // Energy
  v('', 'aaliyahs-eco-challenge', "Aaliyah's Eco Challenge", "Energy: Aaliyah's Eco Challenge", 'energy', ['ks3'], 'lesson'),
  v('', 'energy-quiz', 'Energy: Bonus Quiz', 'Energy: Bonus Quiz, 20 Questions', 'energy', ['ks3'], 'quiz', undefined, 'aaliyahs-eco-challenge'),

  // States of Matter
  v('', 'selmas-ice-lolly-stall', "Selma's Ice Lolly Stall", "States of Matter (Part 1): Selma's Ice Lolly Stall", 'states-of-matter', ['ks2'], 'lesson', 1),
  v('', 'states-of-matter-part-1-quiz', 'States of Matter Part 1: Bonus Quiz', 'States of Matter (Part 1): Bonus Quiz, 20 Questions', 'states-of-matter', ['ks2'], 'quiz', 1, 'selmas-ice-lolly-stall'),
  v('', 'aaliyahs-hot-air-balloon', "Aaliyah's Hot Air Balloon", "States of Matter (Part 2): Aaliyah's Hot Air Balloon", 'states-of-matter', ['ks3'], 'lesson', 2),
  v('', 'states-of-matter-part-2-quiz', 'States of Matter Part 2: Bonus Quiz', 'States of Matter (Part 2): Bonus Quiz, 20 Questions', 'states-of-matter', ['ks3'], 'quiz', 2, 'aaliyahs-hot-air-balloon'),

  // Materials
  v('', 'selmas-reading-den', "Selma's Reading Den", "Materials (Part 1): Selma's Reading Den", 'materials', ['ks2'], 'lesson', 1),
  v('', 'materials-part-1-quiz', 'Materials Part 1: Bonus Quiz', 'Materials (Part 1): Bonus Quiz, 20 Questions', 'materials', ['ks2'], 'quiz', 1, 'selmas-reading-den'),
  v('', 'aaliyahs-phone-recycling-mission', "Aaliyah's Phone Recycling Mission", "Materials (Part 2): Aaliyah's Phone Recycling Mission", 'materials', ['ks3'], 'lesson', 2),
  v('', 'materials-part-2-quiz', 'Materials Part 2: Bonus Quiz', 'Materials (Part 2): Bonus Quiz, 20 Questions', 'materials', ['ks3'], 'quiz', 2, 'aaliyahs-phone-recycling-mission'),

  // Mixtures and Dissolving
  v('', 'pengbots-big-mix-up', "Pengbot's Big Mix-Up", "Mixtures and Dissolving (Part 1): Pengbot's Big Mix-Up", 'mixtures-and-dissolving', ['ks2'], 'lesson', 1),
  v('', 'mixtures-and-dissolving-part-1-quiz', 'Mixtures and Dissolving Part 1: Bonus Quiz', 'Mixtures and Dissolving (Part 1): Bonus Quiz, 20 Questions', 'mixtures-and-dissolving', ['ks2'], 'quiz', 1, 'pengbots-big-mix-up'),
  v('', 'aaliyahs-clean-water-challenge', "Aaliyah's Clean Water Challenge", "Mixtures and Dissolving (Part 2): Aaliyah's Clean Water Challenge", 'mixtures-and-dissolving', ['ks3'], 'lesson', 2),
  v('', 'mixtures-and-dissolving-part-2-quiz', 'Mixtures and Dissolving Part 2: Bonus Quiz', 'Mixtures and Dissolving (Part 2): Bonus Quiz, 20 Questions', 'mixtures-and-dissolving', ['ks3'], 'quiz', 2, 'aaliyahs-clean-water-challenge'),

  // Changing Materials
  v('', 'selmas-surprise-cake', "Selma's Surprise Cake", "Changing Materials (Part 1): Selma's Surprise Cake", 'changing-materials', ['ks2'], 'lesson', 1),
  v('', 'changing-materials-part-1-quiz', 'Changing Materials Part 1: Bonus Quiz', 'Changing Materials (Part 1): Bonus Quiz, 20 Questions', 'changing-materials', ['ks2'], 'quiz', 1, 'selmas-surprise-cake'),
  v('', 'aaliyahs-mystery-powders', "Aaliyah's Mystery Powders", "Changing Materials (Part 2): Aaliyah's Mystery Powders", 'changing-materials', ['ks3'], 'lesson', 2),
  v('', 'changing-materials-part-2-quiz', 'Changing Materials Part 2: Bonus Quiz', 'Changing Materials (Part 2): Bonus Quiz, 20 Questions', 'changing-materials', ['ks3'], 'quiz', 2, 'aaliyahs-mystery-powders'),

  // Rocks, Soil and Our Planet
  v('', 'selmas-fossil-hunt', "Selma's Fossil Hunt", "Rocks, Soil and Our Planet (Part 1): Selma's Fossil Hunt", 'rocks-soil-and-our-planet', ['ks2'], 'lesson', 1),
  v('', 'rocks-soil-and-our-planet-part-1-quiz', 'Rocks, Soil and Our Planet Part 1: Bonus Quiz', 'Rocks, Soil and Our Planet (Part 1): Bonus Quiz, 20 Questions', 'rocks-soil-and-our-planet', ['ks2'], 'quiz', 1, 'selmas-fossil-hunt'),
  v('', 'aaliyahs-planet-exhibition', "Aaliyah's Planet Exhibition", "Rocks, Soil and Our Planet (Part 2): Aaliyah's Planet Exhibition", 'rocks-soil-and-our-planet', ['ks3'], 'lesson', 2),
  v('', 'rocks-soil-and-our-planet-part-2-quiz', 'Rocks, Soil and Our Planet Part 2: Bonus Quiz', 'Rocks, Soil and Our Planet (Part 2): Bonus Quiz, 20 Questions', 'rocks-soil-and-our-planet', ['ks3'], 'quiz', 2, 'aaliyahs-planet-exhibition'),

  // Plants
  v('', 'selmas-sunflower-race', "Selma's Sunflower Race", "Plants (Part 1): Selma's Sunflower Race", 'plants', ['ks2'], 'lesson', 1),
  v('', 'plants-part-1-quiz', 'Plants Part 1: Bonus Quiz', 'Plants (Part 1): Bonus Quiz, 20 Questions', 'plants', ['ks2'], 'quiz', 1, 'selmas-sunflower-race'),
  v('', 'aaliyahs-greenhouse-challenge', "Aaliyah's Greenhouse Challenge", "Plants (Part 2): Aaliyah's Greenhouse Challenge", 'plants', ['ks3'], 'lesson', 2),
  v('', 'plants-part-2-quiz', 'Plants Part 2: Bonus Quiz', 'Plants (Part 2): Bonus Quiz, 20 Questions', 'plants', ['ks3'], 'quiz', 2, 'aaliyahs-greenhouse-challenge'),

  // Food and Digestion
  v('', 'selmas-super-picnic', "Selma's Super Picnic", "Food and Digestion (Part 1): Selma's Super Picnic", 'food-and-digestion', ['ks2'], 'lesson', 1),
  v('', 'food-and-digestion-part-1-quiz', 'Food and Digestion Part 1: Bonus Quiz', 'Food and Digestion (Part 1): Bonus Quiz, 20 Questions', 'food-and-digestion', ['ks2'], 'quiz', 1, 'selmas-super-picnic'),
  v('', 'aaliyahs-fuel-lab', "Aaliyah's Fuel Lab", "Food and Digestion (Part 2): Aaliyah's Fuel Lab", 'food-and-digestion', ['ks3'], 'lesson', 2),
  v('', 'food-and-digestion-part-2-quiz', 'Food and Digestion Part 2: Bonus Quiz', 'Food and Digestion (Part 2): Bonus Quiz, 20 Questions', 'food-and-digestion', ['ks3'], 'quiz', 2, 'aaliyahs-fuel-lab'),

  // Skeletons and Muscles
  v('', 'selmas-museum-adventure', "Selma's Museum Adventure", "Skeletons and Muscles (Part 1): Selma's Museum Adventure", 'skeletons-and-muscles', ['ks2'], 'lesson', 1),
  v('', 'skeletons-and-muscles-part-1-quiz', 'Skeletons and Muscles Part 1: Bonus Quiz', 'Skeletons and Muscles (Part 1): Bonus Quiz, 20 Questions', 'skeletons-and-muscles', ['ks2'], 'quiz', 1, 'selmas-museum-adventure'),
  v('', 'aaliyahs-sports-lab', "Aaliyah's Sports Lab", "Skeletons and Muscles (Part 2): Aaliyah's Sports Lab", 'skeletons-and-muscles', ['ks3'], 'lesson', 2),
  v('', 'skeletons-and-muscles-part-2-quiz', 'Skeletons and Muscles Part 2: Bonus Quiz', 'Skeletons and Muscles (Part 2): Bonus Quiz, 20 Questions', 'skeletons-and-muscles', ['ks3'], 'quiz', 2, 'aaliyahs-sports-lab'),

  // Heart, Lungs and Healthy Living
  v('', 'selmas-sports-day', "Selma's Sports Day", "Heart, Lungs and Healthy Living (Part 1): Selma's Sports Day", 'heart-lungs-and-healthy-living', ['ks2'], 'lesson', 1),
  v('', 'heart-lungs-and-healthy-living-part-1-quiz', 'Heart, Lungs and Healthy Living Part 1: Bonus Quiz', 'Heart, Lungs and Healthy Living (Part 1): Bonus Quiz, 20 Questions', 'heart-lungs-and-healthy-living', ['ks2'], 'quiz', 1, 'selmas-sports-day'),
  v('', 'aaliyahs-fun-run', "Aaliyah's Fun Run", "Heart, Lungs and Healthy Living (Part 2): Aaliyah's Fun Run", 'heart-lungs-and-healthy-living', ['ks3'], 'lesson', 2),
  v('', 'heart-lungs-and-healthy-living-part-2-quiz', 'Heart, Lungs and Healthy Living Part 2: Bonus Quiz', 'Heart, Lungs and Healthy Living (Part 2): Bonus Quiz, 20 Questions', 'heart-lungs-and-healthy-living', ['ks3'], 'quiz', 2, 'aaliyahs-fun-run'),

  // Living Things and Cells
  v('', 'selmas-bug-hunt', "Selma's Bug Hunt", "Living Things and Cells (Part 1): Selma's Bug Hunt", 'living-things-and-cells', ['ks2'], 'lesson', 1),
  v('', 'living-things-and-cells-part-1-quiz', 'Living Things and Cells Part 1: Bonus Quiz', 'Living Things and Cells (Part 1): Bonus Quiz, 20 Questions', 'living-things-and-cells', ['ks2'], 'quiz', 1, 'selmas-bug-hunt'),
  v('', 'aaliyahs-microscope-mystery', "Aaliyah's Microscope Mystery", "Living Things and Cells (Part 2): Aaliyah's Microscope Mystery", 'living-things-and-cells', ['ks3'], 'lesson', 2),
  v('', 'living-things-and-cells-part-2-quiz', 'Living Things and Cells Part 2: Bonus Quiz', 'Living Things and Cells (Part 2): Bonus Quiz, 20 Questions', 'living-things-and-cells', ['ks3'], 'quiz', 2, 'aaliyahs-microscope-mystery'),

  // Food Chains and Habitats
  v('', 'selmas-wildlife-garden', "Selma's Wildlife Garden", "Food Chains and Habitats (Part 1): Selma's Wildlife Garden", 'food-chains-and-habitats', ['ks2'], 'lesson', 1),
  v('', 'food-chains-and-habitats-part-1-quiz', 'Food Chains and Habitats Part 1: Bonus Quiz', 'Food Chains and Habitats (Part 1): Bonus Quiz, 20 Questions', 'food-chains-and-habitats', ['ks2'], 'quiz', 1, 'selmas-wildlife-garden'),
  v('', 'aaliyahs-lake-survey', "Aaliyah's Lake Survey", "Food Chains and Habitats (Part 2): Aaliyah's Lake Survey", 'food-chains-and-habitats', ['ks3'], 'lesson', 2),
  v('', 'food-chains-and-habitats-part-2-quiz', 'Food Chains and Habitats Part 2: Bonus Quiz', 'Food Chains and Habitats (Part 2): Bonus Quiz, 20 Questions', 'food-chains-and-habitats', ['ks3'], 'quiz', 2, 'aaliyahs-lake-survey'),

  // Life Cycles and Growing Up
  v('', 'selmas-nature-diary', "Selma's Nature Diary", "Life Cycles and Growing Up (Part 1): Selma's Nature Diary", 'life-cycles-and-growing-up', ['ks2'], 'lesson', 1),
  v('', 'life-cycles-and-growing-up-part-1-quiz', 'Life Cycles and Growing Up Part 1: Bonus Quiz', 'Life Cycles and Growing Up (Part 1): Bonus Quiz, 20 Questions', 'life-cycles-and-growing-up', ['ks2'], 'quiz', 1, 'selmas-nature-diary'),
  v('', 'seeds-clones-and-spreading-out', 'Seeds, Clones and Spreading Out', 'Life Cycles and Growing Up (Part 2): Seeds, Clones and Spreading Out', 'life-cycles-and-growing-up', ['ks3'], 'lesson', 2),
  v('', 'life-cycles-and-growing-up-part-2-quiz', 'Life Cycles and Growing Up Part 2: Bonus Quiz', 'Life Cycles and Growing Up (Part 2): Bonus Quiz, 20 Questions', 'life-cycles-and-growing-up', ['ks3'], 'quiz', 2, 'seeds-clones-and-spreading-out'),

  // Evolution and Inheritance
  v('', 'selmas-adaptation-trail', "Selma's Adaptation Trail", "Evolution and Inheritance (Part 1): Selma's Adaptation Trail", 'evolution-and-inheritance', ['ks2'], 'lesson', 1),
  v('', 'evolution-and-inheritance-part-1-quiz', 'Evolution and Inheritance Part 1: Bonus Quiz', 'Evolution and Inheritance (Part 1): Bonus Quiz, 20 Questions', 'evolution-and-inheritance', ['ks2'], 'quiz', 1, 'selmas-adaptation-trail'),
  v('', 'aaliyahs-seed-vault-mission', "Aaliyah's Seed Vault Mission", "Evolution and Inheritance (Part 2): Aaliyah's Seed Vault Mission", 'evolution-and-inheritance', ['ks3'], 'lesson', 2),
  v('', 'evolution-and-inheritance-part-2-quiz', 'Evolution and Inheritance Part 2: Bonus Quiz', 'Evolution and Inheritance (Part 2): Bonus Quiz, 20 Questions', 'evolution-and-inheritance', ['ks3'], 'quiz', 2, 'aaliyahs-seed-vault-mission'),

  // ---------- GEOGRAPHY ----------
  // Maps, Compass and Grid References
  v('', 'selmas-orienteering-adventure', "Selma's Orienteering Adventure", "Maps, Compass and Grid References (Part 1): Selma's Orienteering Adventure", 'maps-compass-and-grid-references', ['ks2'], 'lesson', 1),
  v('', 'maps-compass-and-grid-references-part-1-quiz', 'Maps, Compass and Grid References Part 1: Bonus Quiz', 'Maps, Compass and Grid References (Part 1): Bonus Quiz, 20 Questions', 'maps-compass-and-grid-references', ['ks2'], 'quiz', 1, 'selmas-orienteering-adventure'),
  v('', 'aaliyahs-gis-field-survey', "Aaliyah's GIS Field Survey", "Maps, Compass and Grid References (Part 2): Aaliyah's GIS Field Survey", 'maps-compass-and-grid-references', ['ks3'], 'lesson', 2),
  v('', 'maps-compass-and-grid-references-part-2-quiz', 'Maps, Compass and Grid References Part 2: Bonus Quiz', 'Maps, Compass and Grid References (Part 2): Bonus Quiz, 20 Questions', 'maps-compass-and-grid-references', ['ks3'], 'quiz', 2, 'aaliyahs-gis-field-survey'),

  // Our World: Latitude, Longitude and Regions
  v('', 'selmas-around-the-world-flight', "Selma's Around-the-World Flight", "Our World: Latitude, Longitude and Regions (Part 1): Selma's Around-the-World Flight", 'our-world', ['ks2'], 'lesson', 1),
  v('', 'our-world-part-1-quiz', 'Our World Part 1: Bonus Quiz', 'Our World: Latitude, Longitude and Regions (Part 1): Bonus Quiz, 20 Questions', 'our-world', ['ks2'], 'quiz', 1, 'selmas-around-the-world-flight'),
  v('', 'aaliyahs-global-spatial-expedition', "Aaliyah's Global Spatial Expedition", "Our World - Latitude, Longitude and Regions (Part 2): Aaliyah's Global Spatial Expedition", 'our-world', ['ks3'], 'lesson', 2),
  v('', 'our-world-part-2-quiz', 'Our World Part 2: Bonus Quiz', 'Our World - Latitude, Longitude and Regions (Part 2): Bonus Quiz, 20 Questions', 'our-world', ['ks3'], 'quiz', 2, 'aaliyahs-global-spatial-expedition'),

  // Volcanoes, Earthquakes and Plate Tectonics
  v('', 'selmas-moving-earth-museum', "Selma's Moving Earth Museum", "Volcanoes, Earthquakes and Plate Tectonics (Part 1): Selma's Moving Earth Museum", 'volcanoes-earthquakes-and-plate-tectonics', ['ks2'], 'lesson', 1),
  v('', 'volcanoes-earthquakes-and-plate-tectonics-part-1-quiz', 'Volcanoes, Earthquakes and Plate Tectonics Part 1: Bonus Quiz', 'Volcanoes, Earthquakes and Plate Tectonics (Part 1): Bonus Quiz, 20 Questions', 'volcanoes-earthquakes-and-plate-tectonics', ['ks2'], 'quiz', 1, 'selmas-moving-earth-museum'),
  v('', 'aaliyahs-tectonic-hazard-lab', "Aaliyah's Tectonic Hazard Lab", "Volcanoes, Earthquakes and Plate Tectonics (Part 2): Aaliyah's Tectonic Hazard Lab", 'volcanoes-earthquakes-and-plate-tectonics', ['ks3'], 'lesson', 2),
  v('', 'volcanoes-earthquakes-and-plate-tectonics-part-2-quiz', 'Volcanoes, Earthquakes and Plate Tectonics Part 2: Bonus Quiz', 'Volcanoes, Earthquakes and Plate Tectonics (Part 2): Bonus Quiz, 20 Questions', 'volcanoes-earthquakes-and-plate-tectonics', ['ks3'], 'quiz', 2, 'aaliyahs-tectonic-hazard-lab'),

  // Rivers and the Water Cycle
  v('', 'selmas-river-expedition', "Selma's River Expedition", "Rivers and the Water Cycle (Part 1): Selma's River Expedition", 'rivers-and-the-water-cycle', ['ks2'], 'lesson', 1),
  v('', 'rivers-and-the-water-cycle-part-1-quiz', 'Rivers and the Water Cycle Part 1: Bonus Quiz', 'Rivers and the Water Cycle (Part 1): Bonus Quiz, 20 Questions', 'rivers-and-the-water-cycle', ['ks2'], 'quiz', 1, 'selmas-river-expedition'),
  v('', 'aaliyahs-flood-hydrology-lab', "Aaliyah's Flood Hydrology Lab", "Rivers and the Water Cycle (Part 2): Aaliyah's Flood Hydrology Lab", 'rivers-and-the-water-cycle', ['ks3'], 'lesson', 2),
  v('', 'rivers-and-the-water-cycle-part-2-quiz', 'Rivers and the Water Cycle Part 2: Bonus Quiz', 'Rivers and the Water Cycle (Part 2): Bonus Quiz, 20 Questions', 'rivers-and-the-water-cycle', ['ks3'], 'quiz', 2, 'aaliyahs-flood-hydrology-lab'),

  // Coasts and Glaciation
  v('', 'selmas-uk-coastal-voyage', "Selma's UK Coastal Voyage", "Coasts and Glaciation (Part 1): Selma's UK Coastal Voyage", 'coasts-and-glaciation', ['ks2'], 'lesson', 1),
  v('', 'coasts-and-glaciation-part-1-quiz', 'Coasts and Glaciation Part 1: Bonus Quiz', 'Coasts and Glaciation (Part 1): Bonus Quiz, 20 Questions', 'coasts-and-glaciation', ['ks2'], 'quiz', 1, 'selmas-uk-coastal-voyage'),
  v('', 'aaliyahs-coastal-and-glacier-survey', "Aaliyah's Coastal & Glacier Survey", "Coasts and Glaciation (Part 2): Aaliyah's Coastal & Glacier Survey", 'coasts-and-glaciation', ['ks3'], 'lesson', 2),
  v('', 'coasts-and-glaciation-part-2-quiz', 'Coasts and Glaciation Part 2: Bonus Quiz', 'Coasts and Glaciation (Part 2): Bonus Quiz, 20 Questions', 'coasts-and-glaciation', ['ks3'], 'quiz', 2, 'aaliyahs-coastal-and-glacier-survey'),

  // Weather, Climate and Climate Change
  v('', 'selmas-school-weather-station', "Selma's School Weather Station", "Weather, Climate and Climate Change (Part 1): Selma's School Weather Station", 'weather-climate-and-climate-change', ['ks2'], 'lesson', 1),
  v('', 'weather-climate-and-climate-change-part-1-quiz', 'Weather, Climate and Climate Change Part 1: Bonus Quiz', 'Weather, Climate and Climate Change (Part 1): Bonus Quiz, 20 Questions', 'weather-climate-and-climate-change', ['ks2'], 'quiz', 1, 'selmas-school-weather-station'),
  v('', 'aaliyahs-met-office-climate-lab', "Aaliyah's Met Office Climate Lab", "Weather, Climate and Climate Change (Part 2): Aaliyah's Met Office Climate Lab", 'weather-climate-and-climate-change', ['ks3'], 'lesson', 2),
  v('', 'weather-climate-and-climate-change-part-2-quiz', 'Weather, Climate and Climate Change Part 2: Bonus Quiz', 'Weather, Climate and Climate Change (Part 2): Bonus Quiz, 20 Questions', 'weather-climate-and-climate-change', ['ks3'], 'quiz', 2, 'aaliyahs-met-office-climate-lab'),

  // Biomes and Extreme Deserts
  v('', 'selmas-world-biomes-expedition', "Selma's World Biomes Expedition", "Biomes and Extreme Deserts (Part 1): Selma's World Biomes Expedition", 'biomes-and-extreme-deserts', ['ks2'], 'lesson', 1),
  v('', 'biomes-and-extreme-deserts-part-1-quiz', 'Biomes and Extreme Deserts Part 1: Bonus Quiz', 'Biomes and Extreme Deserts (Part 1): Bonus Quiz, 20 Questions', 'biomes-and-extreme-deserts', ['ks2'], 'quiz', 1, 'selmas-world-biomes-expedition'),
  v('', 'aaliyahs-extreme-desert-lab', "Aaliyah's Extreme Desert Lab", "Biomes and Extreme Deserts (Part 2): Aaliyah's Extreme Desert Lab", 'biomes-and-extreme-deserts', ['ks3'], 'lesson', 2),
  v('', 'biomes-and-extreme-deserts-part-2-quiz', 'Biomes and Extreme Deserts Part 2: Bonus Quiz', 'Biomes and Extreme Deserts (Part 2): Bonus Quiz, 20 Questions', 'biomes-and-extreme-deserts', ['ks3'], 'quiz', 2, 'aaliyahs-extreme-desert-lab'),

  // Settlements, Land Use and Urbanisation
  v('', 'selmas-town-and-city-time-machine', "Selma's Town & City Time Machine", "Settlements, Land Use and Urbanisation (Part 1): Selma's Town & City Time Machine", 'settlements-land-use-and-urbanisation', ['ks2'], 'lesson', 1),
  v('', 'settlements-land-use-and-urbanisation-part-1-quiz', 'Settlements, Land Use and Urbanisation Part 1: Bonus Quiz', 'Settlements, Land Use and Urbanisation (Part 1): Bonus Quiz, 20 Questions', 'settlements-land-use-and-urbanisation', ['ks2'], 'quiz', 1, 'selmas-town-and-city-time-machine'),
  v('', 'aaliyahs-megacity-futures-lab', "Aaliyah's Megacity Futures Lab", "Settlements, Land Use and Urbanisation (Part 2): Aaliyah's Megacity Futures Lab", 'settlements-land-use-and-urbanisation', ['ks3'], 'lesson', 2),
  v('', 'settlements-land-use-and-urbanisation-part-2-quiz', 'Settlements, Land Use and Urbanisation Part 2: Bonus Quiz', 'Settlements, Land Use and Urbanisation (Part 2): Bonus Quiz, 20 Questions', 'settlements-land-use-and-urbanisation', ['ks3'], 'quiz', 2, 'aaliyahs-megacity-futures-lab'),

  // Economic Activity, Trade and Development
  v('', 'selmas-global-trade-workshop', "Selma's Global Trade Workshop", "Economic Activity, Trade and Development (Part 1): Selma's Global Trade Workshop", 'economic-activity-trade-and-development', ['ks2'], 'lesson', 1),
  v('', 'economic-activity-trade-and-development-part-1-quiz', 'Economic Activity, Trade and Development Part 1: Bonus Quiz', 'Economic Activity, Trade and Development (Part 1): Bonus Quiz, 20 Questions', 'economic-activity-trade-and-development', ['ks2'], 'quiz', 1, 'selmas-global-trade-workshop'),
  v('', 'aaliyahs-global-economy-lab', "Aaliyah's Global Economy Lab", "Economic Activity, Trade and Development (Part 2): Aaliyah's Global Economy Lab", 'economic-activity-trade-and-development', ['ks3'], 'lesson', 2),
  v('', 'economic-activity-trade-and-development-part-2-quiz', 'Economic Activity, Trade and Development Part 2: Bonus Quiz', 'Economic Activity, Trade and Development (Part 2): Bonus Quiz, 20 Questions', 'economic-activity-trade-and-development', ['ks3'], 'quiz', 2, 'aaliyahs-global-economy-lab'),

  // Natural Resources and Sustainability
  v('', 'selmas-eco-resources-quest', "Selma's Eco-Resources Quest", "Natural Resources and Sustainability (Part 1): Selma's Eco-Resources Quest", 'natural-resources-and-sustainability', ['ks2'], 'lesson', 1),
  v('', 'natural-resources-and-sustainability-part-1-quiz', 'Natural Resources and Sustainability Part 1: Bonus Quiz', 'Natural Resources and Sustainability (Part 1): Bonus Quiz, 20 Questions', 'natural-resources-and-sustainability', ['ks2'], 'quiz', 1, 'selmas-eco-resources-quest'),
  v('', 'aaliyahs-sustainable-futures-lab', "Aaliyah's Sustainable Futures Lab", "Natural Resources and Sustainability (Part 2): Aaliyah's Sustainable Futures Lab", 'natural-resources-and-sustainability', ['ks3'], 'lesson', 2),
  v('', 'natural-resources-and-sustainability-part-2-quiz', 'Natural Resources and Sustainability Part 2: Bonus Quiz', 'Natural Resources and Sustainability (Part 2): Bonus Quiz, 20 Questions', 'natural-resources-and-sustainability', ['ks3'], 'quiz', 2, 'aaliyahs-sustainable-futures-lab'),

  // Regions of the World: UK, Europe and Africa
  v('', 'selmas-uk-and-europe-explorer', "Selma's UK & Europe Explorer", "Regions of the World - UK, Europe and Africa (Part 1): Selma's UK & Europe Explorer", 'regions-uk-europe-and-africa', ['ks2'], 'lesson', 1),
  v('', 'regions-uk-europe-and-africa-part-1-quiz', 'Regions of the World (UK & Europe) Part 1: Bonus Quiz', 'Regions of the World - UK, Europe and Africa (Part 1): Bonus Quiz, 20 Questions', 'regions-uk-europe-and-africa', ['ks2'], 'quiz', 1, 'selmas-uk-and-europe-explorer'),
  v('', 'aaliyahs-east-africa-and-kenya-study', "Aaliyah's East Africa & Kenya Study", "Regions of the World - UK, Europe and Africa (Part 2): Aaliyah's East Africa & Kenya Study", 'regions-uk-europe-and-africa', ['ks3'], 'lesson', 2),
  v('', 'regions-uk-europe-and-africa-part-2-quiz', 'Regions of the World (Africa) Part 2: Bonus Quiz', 'Regions of the World - UK, Europe and Africa (Part 2): Bonus Quiz, 20 Questions', 'regions-uk-europe-and-africa', ['ks3'], 'quiz', 2, 'aaliyahs-east-africa-and-kenya-study'),

  // Regions of the World: The Americas and Asia
  v('', 'selmas-uk-and-amazon-basin-explorer', "Selma's UK & Amazon Basin Explorer", "Regions of the World - The Americas and Asia (Part 1): Selma's UK & Amazon Basin Explorer", 'regions-the-americas-and-asia', ['ks2'], 'lesson', 1),
  v('', 'regions-the-americas-and-asia-part-1-quiz', 'Regions of the World (Americas) Part 1: Bonus Quiz', 'Regions of the World - The Americas and Asia (Part 1): Bonus Quiz, 20 Questions', 'regions-the-americas-and-asia', ['ks2'], 'quiz', 1, 'selmas-uk-and-amazon-basin-explorer'),
  v('', 'aaliyahs-asia-regional-study', "Aaliyah's Asia Regional Study", "Regions of the World - The Americas and Asia (Part 2): Aaliyah's Asia Regional Study", 'regions-the-americas-and-asia', ['ks3'], 'lesson', 2),
  v('', 'regions-the-americas-and-asia-part-2-quiz', 'Regions of the World (Asia) Part 2: Bonus Quiz', 'Regions of the World - The Americas and Asia (Part 2): Bonus Quiz, 20 Questions', 'regions-the-americas-and-asia', ['ks3'], 'quiz', 2, 'aaliyahs-asia-regional-study'),

  // ---------- CITIZENSHIP ----------
  // Democracy, Government and the UK
  v('', 'selmas-school-council-challenge', "Selma's School Council Challenge", "Democracy, Government and the UK (Part 1): Selma's School Council Challenge", 'democracy-government-and-the-uk', ['ks2'], 'lesson', 1),
  v('', 'democracy-government-and-the-uk-part-1-quiz', 'Democracy, Government and the UK Part 1: Bonus Quiz', 'Democracy, Government and the UK (Part 1): Bonus Quiz, 20 Questions', 'democracy-government-and-the-uk', ['ks2'], 'quiz', 1, 'selmas-school-council-challenge'),
  v('', 'aaliyahs-democracy-timeline', "Aaliyah's Democracy Timeline", "Democracy, Government and the UK (Part 2): Aaliyah's Democracy Timeline", 'democracy-government-and-the-uk', ['ks3'], 'lesson', 2),
  v('', 'democracy-government-and-the-uk-part-2-quiz', 'Democracy, Government and the UK Part 2: Bonus Quiz', 'Democracy, Government and the UK (Part 2): Bonus Quiz, 20 Questions', 'democracy-government-and-the-uk', ['ks3'], 'quiz', 2, 'aaliyahs-democracy-timeline'),

  // Parliament, Elections and Voting
  v('', 'selmas-election-day-studio', "Selma's Election Day Studio", "Parliament, Elections and Voting (Part 1): Selma's Election Day Studio", 'parliament-elections-and-voting', ['ks2'], 'lesson', 1),
  v('', 'parliament-elections-and-voting-part-1-quiz', 'Parliament, Elections and Voting Part 1: Bonus Quiz', 'Parliament, Elections and Voting (Part 1): Bonus Quiz, 20 Questions', 'parliament-elections-and-voting', ['ks2'], 'quiz', 1, 'selmas-election-day-studio'),
  v('', 'aaliyahs-parliament-briefing', "Aaliyah's Parliament Briefing", "Parliament, Elections and Voting (Part 2): Aaliyah's Parliament Briefing", 'parliament-elections-and-voting', ['ks3'], 'lesson', 2),
  v('', 'parliament-elections-and-voting-part-2-quiz', 'Parliament, Elections and Voting Part 2: Bonus Quiz', 'Parliament, Elections and Voting (Part 2): Bonus Quiz, 20 Questions', 'parliament-elections-and-voting', ['ks3'], 'quiz', 2, 'aaliyahs-parliament-briefing'),

  // Rights, Responsibilities and Liberties
  v('', 'selmas-rights-charter', "Selma's Rights Charter", "Rights, Responsibilities and Liberties (Part 1): Selma's Rights Charter", 'rights-responsibilities-and-liberties', ['ks2'], 'lesson', 1),
  v('', 'rights-responsibilities-and-liberties-part-1-quiz', 'Rights, Responsibilities and Liberties Part 1: Bonus Quiz', 'Rights, Responsibilities and Liberties (Part 1): Bonus Quiz, 20 Questions', 'rights-responsibilities-and-liberties', ['ks2'], 'quiz', 1, 'selmas-rights-charter'),
  v('', 'aaliyahs-liberty-forum', "Aaliyah's Liberty Forum", "Rights, Responsibilities and Liberties (Part 2): Aaliyah's Liberty Forum", 'rights-responsibilities-and-liberties', ['ks3'], 'lesson', 2),
  v('', 'rights-responsibilities-and-liberties-part-2-quiz', 'Rights, Responsibilities and Liberties Part 2: Bonus Quiz', 'Rights, Responsibilities and Liberties (Part 2): Bonus Quiz, 20 Questions', 'rights-responsibilities-and-liberties', ['ks3'], 'quiz', 2, 'aaliyahs-liberty-forum'),

  // Rules, Laws and the Justice System
  v('', 'selmas-fairness-court', "Selma's Fairness Court", "Rules, Laws and the Justice System (Part 1): Selma's Fairness Court", 'rules-laws-and-the-justice-system', ['ks2'], 'lesson', 1),
  v('', 'rules-laws-and-the-justice-system-part-1-quiz', 'Rules, Laws and the Justice System Part 1: Bonus Quiz', 'Rules, Laws and the Justice System (Part 1): Bonus Quiz, 20 Questions', 'rules-laws-and-the-justice-system', ['ks2'], 'quiz', 1, 'selmas-fairness-court'),
  v('', 'aaliyahs-justice-investigation', "Aaliyah's Justice Investigation", "Rules, Laws and the Justice System (Part 2): Aaliyah's Justice Investigation", 'rules-laws-and-the-justice-system', ['ks3'], 'lesson', 2),
  v('', 'rules-laws-and-the-justice-system-part-2-quiz', 'Rules, Laws and the Justice System Part 2: Bonus Quiz', 'Rules, Laws and the Justice System (Part 2): Bonus Quiz, 20 Questions', 'rules-laws-and-the-justice-system', ['ks3'], 'quiz', 2, 'aaliyahs-justice-investigation'),

  // Communities, Charities and Active Citizenship
  v('', 'selmas-community-action-project', "Selma's Community Action Project", "Communities, Charities and Active Citizenship (Part 1): Selma's Community Action Project", 'communities-charities-and-active-citizenship', ['ks2'], 'lesson', 1),
  v('', 'communities-charities-and-active-citizenship-part-1-quiz', 'Communities, Charities and Active Citizenship Part 1: Bonus Quiz', 'Communities, Charities and Active Citizenship (Part 1): Bonus Quiz, 20 Questions', 'communities-charities-and-active-citizenship', ['ks2'], 'quiz', 1, 'selmas-community-action-project'),
  v('', 'aaliyahs-civic-action-campaign', "Aaliyah's Civic Action Campaign", "Communities, Charities and Active Citizenship (Part 2): Aaliyah's Civic Action Campaign", 'communities-charities-and-active-citizenship', ['ks3'], 'lesson', 2),
  v('', 'communities-charities-and-active-citizenship-part-2-quiz', 'Communities, Charities and Active Citizenship Part 2: Bonus Quiz', 'Communities, Charities and Active Citizenship (Part 2): Bonus Quiz, 20 Questions', 'communities-charities-and-active-citizenship', ['ks3'], 'quiz', 2, 'aaliyahs-civic-action-campaign'),

  // Money, Budgeting and Financial Skills
  v('', 'selmas-pocket-money-planner', "Selma's Pocket Money Planner", "Money, Budgeting and Financial Skills (Part 1): Selma's Pocket Money Planner", 'money-budgeting-and-financial-skills', ['ks2'], 'lesson', 1),
  v('', 'money-budgeting-and-financial-skills-part-1-quiz', 'Money, Budgeting and Financial Skills Part 1: Bonus Quiz', 'Money, Budgeting and Financial Skills (Part 1): Bonus Quiz, 20 Questions', 'money-budgeting-and-financial-skills', ['ks2'], 'quiz', 1, 'selmas-pocket-money-planner'),
  v('', 'aaliyahs-finance-lab', "Aaliyah's Finance Lab", "Money, Budgeting and Financial Skills (Part 2): Aaliyah's Finance Lab", 'money-budgeting-and-financial-skills', ['ks3'], 'lesson', 2),
  v('', 'money-budgeting-and-financial-skills-part-2-quiz', 'Money, Budgeting and Financial Skills Part 2: Bonus Quiz', 'Money, Budgeting and Financial Skills (Part 2): Bonus Quiz, 20 Questions', 'money-budgeting-and-financial-skills', ['ks3'], 'quiz', 2, 'aaliyahs-finance-lab'),

  // Identity, Diversity and Respect
  v('', 'selmas-celebration-of-communities', "Selma's Celebration of Communities", "Identity, Diversity and Respect (Part 1): Selma's Celebration of Communities", 'identity-diversity-and-respect', ['ks2'], 'lesson', 1),
  v('', 'identity-diversity-and-respect-part-1-quiz', 'Identity, Diversity and Respect Part 1: Bonus Quiz', 'Identity, Diversity and Respect (Part 1): Bonus Quiz, 20 Questions', 'identity-diversity-and-respect', ['ks2'], 'quiz', 1, 'selmas-celebration-of-communities'),
  v('', 'aaliyahs-diverse-britain-study', "Aaliyah's Diverse Britain Study", "Identity, Diversity and Respect (Part 2): Aaliyah's Diverse Britain Study", 'identity-diversity-and-respect', ['ks3'], 'lesson', 2),
  v('', 'identity-diversity-and-respect-part-2-quiz', 'Identity, Diversity and Respect Part 2: Bonus Quiz', 'Identity, Diversity and Respect (Part 2): Bonus Quiz, 20 Questions', 'identity-diversity-and-respect', ['ks3'], 'quiz', 2, 'aaliyahs-diverse-britain-study'),

  // Media Literacy, Debate and Global Citizenship
  v('', 'selmas-newsroom-check', "Selma's Newsroom Check", "Media Literacy, Debate and Global Citizenship (Part 1): Selma's Newsroom Check", 'media-literacy-debate-and-global-citizenship', ['ks2'], 'lesson', 1),
  v('', 'media-literacy-debate-and-global-citizenship-part-1-quiz', 'Media Literacy, Debate and Global Citizenship Part 1: Bonus Quiz', 'Media Literacy, Debate and Global Citizenship (Part 1): Bonus Quiz, 20 Questions', 'media-literacy-debate-and-global-citizenship', ['ks2'], 'quiz', 1, 'selmas-newsroom-check'),
  v('', 'aaliyahs-media-and-global-summit', "Aaliyah's Media & Global Summit", "Media Literacy, Debate and Global Citizenship (Part 2): Aaliyah's Media & Global Summit", 'media-literacy-debate-and-global-citizenship', ['ks3'], 'lesson', 2),
  v('', 'media-literacy-debate-and-global-citizenship-part-2-quiz', 'Media Literacy, Debate and Global Citizenship Part 2: Bonus Quiz', 'Media Literacy, Debate and Global Citizenship (Part 2): Bonus Quiz, 20 Questions', 'media-literacy-debate-and-global-citizenship', ['ks3'], 'quiz', 2, 'aaliyahs-media-and-global-summit'),
];

// Newest videos first.
export const newestFirst: string[] = [
  'aaliyahs-media-and-global-summit', 'selmas-newsroom-check',
  'aaliyahs-diverse-britain-study', 'selmas-celebration-of-communities',
  'aaliyahs-finance-lab', 'selmas-pocket-money-planner',
  'aaliyahs-civic-action-campaign', 'selmas-community-action-project',
  'aaliyahs-justice-investigation', 'selmas-fairness-court',
  'aaliyahs-liberty-forum', 'selmas-rights-charter',
  'aaliyahs-parliament-briefing', 'selmas-election-day-studio',
  'aaliyahs-democracy-timeline', 'selmas-school-council-challenge',
  'aaliyahs-asia-regional-study', 'selmas-uk-and-amazon-basin-explorer',
  'aaliyahs-east-africa-and-kenya-study', 'selmas-uk-and-europe-explorer',
  'aaliyahs-sustainable-futures-lab', 'selmas-eco-resources-quest',
  'aaliyahs-global-economy-lab', 'selmas-global-trade-workshop',
  'aaliyahs-megacity-futures-lab', 'selmas-town-and-city-time-machine',
  'aaliyahs-extreme-desert-lab', 'selmas-world-biomes-expedition',
  'aaliyahs-met-office-climate-lab', 'selmas-school-weather-station',
  'aaliyahs-coastal-and-glacier-survey', 'selmas-uk-coastal-voyage',
  'aaliyahs-flood-hydrology-lab', 'selmas-river-expedition',
  'aaliyahs-tectonic-hazard-lab', 'selmas-moving-earth-museum',
  'aaliyahs-global-spatial-expedition',
  'selmas-around-the-world-flight', 'aaliyahs-gis-field-survey', 'selmas-orienteering-adventure',
  'aaliyahs-seed-vault-mission', 'selmas-adaptation-trail', 'seeds-clones-and-spreading-out',
  'selmas-nature-diary', 'aaliyahs-lake-survey', 'selmas-wildlife-garden',
  'aaliyahs-score-goes-back-to-zero', 'selmas-secret-lamp-code',
  'one-job-three-languages', 'aaliyahs-game-goes-pocket-sized', 'selmas-robot-translator',
  'aaliyah-and-the-data-detectives', 'selmas-fair-tech-mission', 'aaliyah-takes-back-control', 'selmas-screen-time-balance',
  'cyber-security-part-2-quiz', 'aaliyah-defends-the-penguin-times', 'cyber-security-part-1-quiz', 'selmas-safety-shield',
  'digital-media-part-2-quiz', 'aaliyahs-penguin-film', 'digital-media-part-1-quiz', 'aaliyahs-big-presentation',
  'networks-part-2-quiz', 'pengbots-network-plan', 'networks-part-1-quiz', 'pengbot-connects-penguin-school',
  'why-the-internet-chops-your-photo', 'making-web-pages-part-2-quiz', 'aaliyah-codes-the-penguin-times',
  'making-web-pages-part-1-quiz', 'pengbots-penguin-website', 'data-and-spreadsheets-part-2-quiz',
  'pengbots-fish-fest-spreadsheet', 'real-email-or-phish', 'data-and-spreadsheets-part-1-quiz',
  'pengbots-penguin-survey', 'hardware-and-software-part-2-quiz', 'pengbots-processor-power',
];

// ---------- helpers ----------
export const topicById = (id: string) => topics.find((t) => t.id === id)!;
export const subjectById = (id: string) => subjects.find((s) => s.id === id)!;
export const videoBySlug = (slug: string) => videos.find((x) => x.slug === slug)!;
export const videosInTopic = (topicId: string) => videos.filter((x) => x.topic === topicId);
export const topicsFor = (subjectId: string, ks?: KeyStage) =>
  topics.filter((t) => t.subject === subjectId && (!ks || videosInTopic(t.id).some((x) => x.keyStages.includes(ks))));
export const ksLabel = (ks: KeyStage[]) => ks.map((k) => k.toUpperCase()).join(' & ');
/** YouTube's picture while a video plays from YouTube, otherwise our own Stream poster. */
export const thumb = (v: Video) =>
  v.youtubeId && (!STREAM_ONLY || v.kind === 'short') ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg` : `/posters/${v.slug}.jpg`;
export const quizzes = videos.filter((x) => x.kind === 'quiz');
export const lessonCount = (subjectId: string) =>
  videos.filter((x) => topicById(x.topic).subject === subjectId && x.kind !== 'quiz').length;
export const quizCount = (subjectId: string) =>
  videos.filter((x) => topicById(x.topic).subject === subjectId && x.kind === 'quiz').length;

// ---------- memberships ----------
/** Free for everyone: every Short, every Online Safety lesson, and the first lesson of each topic. */
export const isFree = (v: Video): boolean =>
  v.kind === 'short' || v.topic === 'online-safety' || videosInTopic(v.topic).find((x) => x.kind === 'lesson') === v;
