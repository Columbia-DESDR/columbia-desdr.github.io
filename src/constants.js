
import daniel from './images/daniel.png'
import wu from './images/wu.png'
import lydia from './images/lydia.png'
import max from './images/max.jpeg'

import prodIkon from './images/prod-ikon.png'
import prodReptile from './images/prod-reptile.png'
import prodSlider from './images/prod-slider.png'

import logoCCS from './images/logo-ccs.jpeg'
import logoCSE from './images/logo-cse.png'
import logoICRISAT from './images/logo-icrisat.png'
import logoIRI from './images/logo-iri.png'
import logoServir from './images/logo-servir.png'
import logoUSAID from './images/logo-usaid.png'
import logoTwilio from './images/logo-twilio.svg'

// `featured` gives the lead sponsor a full-width tile
export const sponsors = [
  {img: logoTwilio, name: 'Twilio.org Impact Fund', featured: true, link: 'https://www.twilio.org/'},
  // No logo files yet for these three, so they render as text tiles. Add an `img` to switch to a logo.
  {name: 'UNICEF', link: 'https://www.unicef.org/'},
  {name: 'American Red Cross', link: 'https://www.redcross.org/'},
  {name: 'World Food Programme', link: 'https://www.wfp.org/'},
  {img: logoUSAID, name: 'USAID'},
  {img: logoServir, name: 'SERVIR'},
  {img: logoICRISAT, name: 'ICRISAT'},
  {img: logoIRI, name: 'IRI'},
  {img: logoCSE, name: 'Centre de Suivi Écologique (CSE)'},
  {img: logoCCS, name: 'Columbia Climate School'},
]

// Organizations actively working on DESDR
export const partners = [
  {name: 'Columbia Climate School', desc: 'Climate, Earth & Society', link: 'https://www.climate.columbia.edu/'},
  {name: 'International Research Institute for Climate and Society (IRI)', desc: 'Financial instruments & climate services', link: 'https://iri.columbia.edu/'},
  {name: 'DAPLab', desc: 'Columbia’s Data, Agents, and Processes Lab', link: 'https://dap.cs.columbia.edu/'},
  {name: 'Columbia Computer Science', desc: 'Human-computer interaction & data systems', link: 'https://www.cs.columbia.edu/'},
  {name: 'National Center for Disaster Preparedness (NCDP)', desc: 'Anticipatory action & preparedness', link: 'https://ncdp.columbia.edu/'},
]

// What DESDR is used for (shown in the workflow section)
// `tool` is the slug of the toolkit entry that does this work, linked from the card
export const useCases = [
  {name: 'Index insurance design', tool: 'sliders', desc: 'Checking satellite indexes against the bad years communities remember, so payouts match real losses.'},
  {name: 'Anticipatory action', tool: 'sliders', desc: 'Setting triggers that release funds and support before a drought or flood hits.'},
  {name: 'Disaster communication', tool: 'survey-your-way', desc: 'Two-way messaging before and during disasters: asking people what they need for evacuation, shelter and heat, instead of sending one-way alerts.'},
]


// Impact figures — source: IRI / Columbia Climate School "Financial Instrument Direct Impacts" (2025–2026)
export const impact = [
  {value: '37', label: 'Countries with financial instruments', note: '30 insurance · 12 anticipatory action'},
  {value: '11.4M', label: 'People covered by insurance contracts', note: '2026 · Zambia, Ethiopia, One Acre'},
  {value: '5.1M', label: 'People reached by anticipatory action', note: '2025'},
  {value: '$16.4M', label: 'Funds released', note: '2025'},
]

// Placeholder — replace with the official project email when available
export const contact = {email: 'do2126@columbia.edu'}

// ISO 3166 numeric code for every `country` used in toolkit deployments, so the map can highlight it.
// Add a line here when a deployment names a new country.
export const countryIds = {
  'Bangladesh': '050', 'Colombia': '170', 'DR Congo': '180', 'Ethiopia': '231', 'Madagascar': '450',
  'Mauritania': '478', 'Mozambique': '508', 'Nigeria': '566', 'Rwanda': '646', 'Senegal': '686',
  'United States': '840', 'Yemen': '887', 'Zambia': '894',
}

const sliders = (repo, path = '') => `https://columbia-desdr.github.io/${repo}/${path}`

// Main tools, in workflow order. `country` on a deployment feeds the impact counts.
export const toolkit = [
  {
    slug: 'survey-your-way', step: '01', verb: 'Collect & communicate', name: 'NOKi & TwoWay', img: prodIkon, alt: 'iKON game on a phone',
    subName: 'Two-way community surveys & disaster communication',
    desc: 'Non-traditional data collection through WhatsApp and SMS. Surveys, games and two-way disaster messaging let communities report what they know and say what they need.',
    long: 'NOKi is an open-source platform for building WhatsApp and SMS surveys, gamified or not, for any community. For example, farmers and pastoralists rank the worst years they remember, and organizations follow up and send results back, building trust as well as data. iKON, its predecessor, uses the same core technology and was field-tested with coffee farmers in Colombia.',
    more: [
      {title: 'NOKi vs. TwoWay', text: 'NOKi is the underlying platform: the software that runs the surveys and conversations. TwoWay is how we use NOKi for disaster communication, with the same platform set up for messaging before and during a disaster instead of for collecting historical data.'},
      {title: 'TwoWay: disaster communication', text: 'TwoWay goes beyond one-way blanket alerts. Before a flood or heatwave, responders can ask people directly where they are, whether they plan to evacuate or shelter in place, and what they need. Shelter managers and leaders can then plan resources together with the community, in their own language and over a channel people already trust.'},
      {title: 'NOKi live dashboard', text: 'A live dashboard reads answers straight from NOKi (and from KoboToolbox forms) and updates itself during a session, so nobody has to run anything during a session. Each trainer group gets its own link and passcode, and rounds are saved so the room can compare Round 1 with Round 2.'},
      {title: 'Simulations & live trainings', text: 'Participants text a keyword such as "Coordinate" or "Heat" to the NOKi number and role-play a shelter or extreme-heat scenario. Live dashboards show the group’s answers round by round, so trainers can compare rounds and discuss them in the room. These sessions have been run with Tribal Nations, New York City partners, disaster managers and students, including at the Disaster Readiness Summit with the National Center for Disaster Preparedness at Teachers College.'},
    ],
    deployed: [
      {name: 'Colombia: coffee farmers (iKON)', country: 'Colombia'},
      {name: 'New York City: partner trainings (TwoWay)', country: 'United States'},
      {name: 'Tribal Nations: trainings (TwoWay)', country: 'United States'},
      {name: 'Disaster Readiness Summit, NCDP (TwoWay)', country: 'United States'},
    ],
    links: [
      {name: 'NOKi admin', link: 'https://fist-noki.iri.columbia.edu/login'},
      {name: 'iKON admin', link: 'https://fist-ikonadmin.iri.columbia.edu/login?next=%2Fadmin'},
      // TODO: add the public NOKi live dashboard link once there is one, e.g. {name: 'NOKi live dashboard', link: 'https://….streamlit.app'},
      {name: 'NOKi user manual', link: 'https://columbia-desdr.github.io/desdr-documentation/noki_users_manual/introduction/'},
    ],
  },
  {
    slug: 'reptile', step: '02', verb: 'Verify', name: 'Reptile', img: prodReptile, alt: 'Reptile data verification interface',
    subName: 'Data verification',
    desc: 'Lets analysts find, explain and fix suspicious values in survey data before it informs decisions.',
    long: 'Reptile improves survey data quality. When users flag a suspicious value, it compares farmer reports with satellite data across the administrative hierarchy (for example province → village) and suggests the records most likely to explain the problem, so errors can be traced and corrected (SIGMOD 2022).',
    deployed: [
      {name: 'Ethiopia', country: 'Ethiopia', link: 'https://fist-cleandat.iri.columbia.edu/com'},
      {name: 'Zambia', country: 'Zambia', link: 'https://fist-cleandat.iri.columbia.edu/comzambia'},
      {name: 'DR Congo', country: 'DR Congo', link: 'http://ec2-18-117-152-17.us-east-2.compute.amazonaws.com/'},
    ],
  },
  {
    slug: 'sliders', step: '03', verb: 'Decide', name: 'Sliders', img: prodSlider, alt: 'Sliders decision dashboard',
    subName: 'Decision dashboards',
    desc: 'Interactive dashboards where governments, insurers and humanitarian partners compare satellite and community data to design and test policies such as index insurance and anticipatory-action triggers.',
    long: 'Sliders puts satellite rainfall (CHIRPS) and vegetation (EVI), crop calendars and community-reported bad years side by side. Stakeholders adjust index windows and thresholds and see straight away which years and regions would trigger a payout or an action. Each country gets its own deployment.',
    more: [
      {title: 'Anticipatory action', text: 'Sliders is the DESDR tool for anticipatory action. Humanitarian partners set satellite thresholds, check them against the bad years communities remember, and see which years and regions would have released funds and support before a drought or flood hit.'},
      {title: 'Flood events from news media', text: 'As part of our work combining DESDR’s community data with quantitative climate analysis for AI-driven decision support, AI extracts historical flood events from news coverage and compares them with satellite data to support satellite-based flood insurance.'},
      {title: 'AI predictions for policy decisions', text: 'AI analyzes DESDR data and produces interpretations tailored to each user’s questions, helping decision makers anticipate the impact of a policy before it is adopted.'},
    ],
    deployed: [
      {name: 'Senegal', country: 'Senegal', link: sliders('Sliders-senegal', 'config')},
      {name: 'Ethiopia', country: 'Ethiopia', link: sliders('Sliders-ethiopia', 'config')},
      {name: 'Zambia', country: 'Zambia', link: sliders('Sliders-zambia')},
      {name: 'Nigeria', country: 'Nigeria', link: sliders('Sliders-nigeria', 'config')},
      {name: 'DR Congo', country: 'DR Congo', link: sliders('Sliders-drc', 'Two%20Column')},
      {name: 'Bangladesh', country: 'Bangladesh', link: sliders('Sliders-bangladesh', 'config')},
      {name: 'Mozambique', country: 'Mozambique', link: sliders('Sliders-mozambique', 'config')},
      {name: 'Rwanda', country: 'Rwanda', link: sliders('Sliders-rwanda', 'config')},
      {name: 'Madagascar', country: 'Madagascar', link: sliders('Sliders-madagascar')},
      {name: 'Madagascar Red Cross', country: 'Madagascar', link: sliders('Sliders-madagascar-red-cross')},
      {name: 'Mauritania', country: 'Mauritania', link: sliders('Sliders-mauritania')},
    ],
  },
  {
    slug: 'data-pipelines', step: '+', verb: 'Power', name: 'Satellite data pipelines', supporting: true,
    subName: 'Climate data',
    desc: 'Automated pipelines that turn Earth observation data into inputs for Sliders and into monitoring bulletins.',
    long: 'Open scripts pull CHIRPS rainfall from Google Earth Engine for any set of admin boundaries and format it for Sliders. A monthly workflow also builds seasonal monitoring bulletins (rainfall, soil moisture and vegetation anomalies) as slide decks, with nothing to install.',
    deployed: [
      {name: 'Yemen: seasonal monitoring bulletins', country: 'Yemen'},
    ],
    links: [
      {name: 'CHIRPS pipeline', link: 'https://github.com/Columbia-DESDR/columbia-desdr.github.io/blob/main/chirps_pipeline.py'},
      {name: 'Seasonal monitoring bulletins', link: 'https://github.com/Columbia-DESDR/seasonal_monitoring'},
    ],
  },
]

export const principalInvestigators = [
  {name: 'Daniel Osgood', img: daniel, college: 'IRI, Columbia Climate School', link: 'https://people.climate.columbia.edu/users/profile/daniel-osgood'},
  {name: 'Eugene Wu', img: wu, college: 'Computer Science, Columbia University', link: 'https://www.cs.columbia.edu/~ewu/'},
  {name: 'Lydia Chilton', img: lydia, college: 'Computer Science, Columbia University', link: 'https://www.cs.columbia.edu/~chilton/chilton.html'},
  {name: 'Max Mauerman', img: max, college: 'IRI, Columbia Climate School', link: 'https://people.climate.columbia.edu/users/profile/max-mauerman'},
]

export const members = ["Dieter Joubert", "Ritika Ganesh Deshpande", "Tanisha Bisht", "Miranda Zhou", "Aaron Zhu", "Amina Isayeva", "Kshitij D Gupta", "Ajit Sharma Kasturi", "Phoebe Adams","Emnet Tsegaye","Azam Khan","Jasper Sands","Lilita Yenew","Jongho Bae","Kenny Frias","Justine Pui Ying Mach","Erica Zou","Giana Castro","Aida T. Jemberu","Eldad Workeneh Tolla"]

//export const publications = [ 
//  {name: 'Playing to Adapt: Crowdsourcing Historical Climate Data with Gamification to Improve Farmer Risk Management Instruments', authors: 'Juan Nicolas Aguilera, Max Mauerman, Daniel Osgood', link: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3639580'},
//  {name: 'Reptile: Aggregation-level Explanations for Hierarchical Data', authors: 'Zachary Huang, Eugene Wu - SIGMOD 2022', link: 'https://arxiv.org/abs/2103.07037'},
//  {name: 'Using Tech to Help African Farmers Collect Index Insurance Payouts', authors: 'News Article Aug 2022', link: 'https://www.engineering.columbia.edu/news/using-tech-help-african-farmers-collect-payouts'},
//  {name: 'Voices of CS: Zachary Huang', authors: 'Columbia CS Newsletter', link: 'https://www.cs.columbia.edu/2022/voices-of-cs-zachary-huang/'},
//  {name: 'In New Project, Millions of Farmers Will Help to Improve Insurance Against Climate Disasters', authors: 'Columbia Climate School newsletter 2021', link: 'https://iri.columbia.edu/news/in-new-project-millions-of-farmers-will-help-to-improve-insurance-against-climate-disasters/'},
//  {name: 'iKON: Playing to Adapt', authors: 'Columbia Climate School newsletter 2021', link: 'https://iri.columbia.edu/news/ikon-playing-to-adapt/'},
//  {name: 'Context-Aware Climate Intelligence: Integrating Community Data into AI Disaster Models', authors: 'Justine Mach, Kenny Frias', link: 'https://docs.google.com/presentation/d/1I2cEKmiWuY7YXb3qqvKoSku3tUseWDVscvjdbWMvv2g/edit?usp=sharing'},
//]
//


export const publications = [
  {
    name: 'In New Project, Millions of Farmers Will Help to Improve Insurance Against Climate Disasters',
    authors: 'Columbia Climate School Newsletter — 2021',
    link: 'https://iri.columbia.edu/news/in-new-project-millions-of-farmers-will-help-to-improve-insurance-against-climate-disasters/',
  },
  {
    name: 'iKON: Playing to Adapt',
    authors: 'Columbia Climate School Newsletter — 2021',
    link: 'https://iri.columbia.edu/news/ikon-playing-to-adapt/',
  },
  {
    name: 'PI2: End-to-end Interactive Visualization Interface Generation from Queries',
    authors: 'Yiru Chen, Eugene Wu',
    link: 'https://arxiv.org/abs/2107.08203'
  },
  {
    name: 'View Composition Algebra for Ad Hoc Comparisons',
    authors: 'Eugene Wu — TVCG 2022',
    link: 'https://arxiv.org/abs/2202.07836',
  },
  {
    name: 'Playing to Adapt: Crowdsourcing Historical Climate Data with Gamification to Improve Farmer Risk Management Instruments',
    authors: 'Juan Nicolas Aguilera, Max Mauerman, Daniel Osgood',
    link: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3639580',
  },
  {
    name: 'Reptile: Aggregation-level Explanations for Hierarchical Data',
    authors: 'Zachary Huang, Eugene Wu — SIGMOD 2022',
    link: 'https://arxiv.org/abs/2103.07037',
  },
  {
    name: 'Using Tech to Help African Farmers Collect Index Insurance Payouts',
    authors: 'News Article — Aug 2022',
    link: 'https://www.engineering.columbia.edu/news/using-tech-help-african-farmers-collect-payouts',
  },
  {
    name: 'NL2INTERFACE: Interactive Visualization Interface Generation from Natural Language Queries',
    authors: 'Yiru Chen, Ryan Li, Austin Mac, Tianbao Xie, Tao Yu, Eugene Wu — VIS NLVis Workshop 2022',
    link: 'https://arxiv.org/abs/2209.08834',
  },
  {
    name: 'Voices of CS: Zachary Huang',
    authors: 'Columbia CS Newsletter — 2022',
    link: 'https://www.cs.columbia.edu/2022/voices-of-cs-zachary-huang/',
  },
  {
    name: 'Demonstration of PI2: Interactive Visualization Interface Generation for SQL Analysis in Notebook',
    authors: 'Jeffrey Tao, Yiru Chen, Eugene Wu',
    link: 'https://doi.org/10.1145/3514221.3520153'
  },
  {
    name: 'DIG: The Data Interface Grammar',
    authors: 'Yiru Chen, Jeffrey Tao, Eugene Wu — HILDA @ SIGMOD 2023',
    link: 'https://www.dropbox.com/s/bhwikxq8932dsg5/dig-hilda23-cr.pdf?dl=0',
  },
  {
    name: 'Design-Specific Transformations in Visualization',
    authors: 'Eugene Wu, Remco Chang — BELIV @ IEEE VIS 2024',
    link: 'https://arxiv.org/abs/2407.06404',
  },
  {
    name: 'LEAP Summer Lecture in Climate Data Science webinar featuring Dr. Joshua DeVincenzo, where he discussed "Climate, Mental Models, and Data for Disaster Preparedness"',
    authors: 'Joshua DeVincenzo — LEAP Summer Lecture — July 2024',
    link: 'https://www.eventbrite.com/e/leap-summer-2024-lecture-in-climate-data-science-joshua-devincenzo-tickets-755889344377',
  },
  {
    name: 'Database Theory in Action: Database Visualization',
    authors: 'Eugene Wu — ICDT Database Theory in Action 2025',
    link: 'https://drops.dagstuhl.de/storage/00lipics/lipics-vol328-icdt2025/LIPIcs.ICDT.2025.35/LIPIcs.ICDT.2025.35.pdf',
  },
  {
    name: 'Insurance for Climate Change in the Global South',
    authors: 'Daniel Osgood — Class — Spring 2025',
  },
  {
    name: 'What questions need to be asked for monitoring and evaluation of agricultural insurance to assist smallholder farmers and humanitarian funds?',
    authors: 'SIPA Class — Spring 2025',
    link: 'https://www.sipa.columbia.edu/what-questions-need-be-asked-monitoring-and-evaluation-agricultural-insurance-assist-smallholder',
  },
  {
    name: 'Aggregation Consistency Errors in Semantic Layers and How to Avoid Them',
    authors: 'Zezhou Huang, Pavan Kalyan Damalapati, Eugene Wu',
    link: 'https://dl.acm.org/doi/10.1145/3597465.3605224' 
  },
  {
    name: 'Can generative AI help strengthen disaster preparedness and resilience among youth?',
    authors: 'State of the Planet Blog — Dec 2025',
    link: 'https://news.climate.columbia.edu/2025/12/16/proposing-a-genai-chatbot-framework-for-youth-disaster-risk-reduction/',
  },
  {
    name: '2025 was one of the three hottest years on record, scientists say',
    authors: 'Andrew Kruczkiewicz — AP News — Dec 2025',
    link: 'https://apnews.com/article/climate-world-weather-attribution-year-end-extreme-1e9028da87e518382482e21fef3cfeee',
  },
  {
    name: 'It\'s been one year since wildfires devastated Los Angeles. What have we learned?',
    authors: 'Jeff Schlegelmilch — State of the Planet Blog — Jan 2026',
    link: 'https://news.climate.columbia.edu/2026/01/12/its-been-one-year-since-wildfires-devastated-los-angeles-what-have-we-learned/',
  },
  {
    name: 'Imagining Anticipatory Action',
    authors: 'NCDP — World Food Programme Exercise — Jan 27, 2026',
  },
  {
    name: 'Field testing with farmers in the coffee regions of Colombia',
    authors: 'Yale Center for Geospatial Solutions, Yale School of the Environment — Featured Video — Jan 2026',
    link: 'https://ncdp.columbia.edu/video-media-items/field-testing-the-ikon-game-in-colombia/',
  },
  {
    name: 'Capacity Building with the Ethiopian Meteorological Institute',
    authors: 'NCDP — NCDP Perspectives Blog — Jan 2026',
    link: 'https://ncdp.columbia.edu/ncdp-perspectives/capacity-building-with-the-ethiopian-meteorological-institute/',
  },
  {
    name: 'Community Participation and Planning Guides for Local Climate Action',
    authors: 'NCDP — Strengthening Capacities and Civic Participation for Climate-Resilient Communities in Chile — Jan 2026',
    link: 'https://academiccommons.columbia.edu/doi/10.7916/vsms-hm95',
  },
  {
    name: 'Context-Aware Climate Intelligence: Integrating Community Data into AI Disaster Models',
    authors: 'Justine Mach, Kenny Frias',
    link: 'https://docs.google.com/presentation/d/1I2cEKmiWuY7YXb3qqvKoSku3tUseWDVscvjdbWMvv2g/edit?usp=sharing',
  },
];

