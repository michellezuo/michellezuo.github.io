import type { Research } from './types.ts';
import { todo } from './types.ts';

/** RESEARCH. Each one becomes /research/<slug>/. */
export const research: Research[] = [
  {
    slug: 'wisconsin-swing-states',
    title: 'Analyzing Swing States in Presidential Elections: The Case of Wisconsin',
    subtitle: 'County-level voting patterns across seven election cycles',
    description:
      'County-level analysis of Wisconsin’s presidential elections from 2000 to 2024, using correlations and choropleth maps to find which counties move together.',
    area: 'Applied mathematics · electoral geography',
    affiliation: 'Institute for Mathematics and Democracy (MAA-sponsored)',
    status: 'Preprint, under review',
    year: 2025,
    date: 'Jun 2025 – Apr 2026',
    featured: true,
    tech: ['Python', 'pandas', 'Plotly', 'Pearson correlation', 'Choropleth mapping', 'Möbius inversion'],
    cover: { src: 'images/research/wisconsin-similarity-dane.webp', alt: 'A choropleth map of Wisconsin counties shaded by how closely their voting pattern tracks Dane County’s' },
    figures: [
      { src: 'images/research/wisconsin-republican-change.webp', alt: 'Wisconsin counties shaded red by change in Republican votes from 2016 to 2020', caption: 'Change in Republican votes, 2016 to 2020. Waukesha County is alone in the top band, at about 17,100 more votes.' },
      { src: 'images/research/wisconsin-democratic-change.webp', alt: 'Wisconsin counties shaded blue by change in Democratic votes from 2016 to 2020', caption: 'Change in Democratic votes, 2016 to 2020. Dane County is a clear outlier at roughly 42,500 more votes.' },
      { src: 'images/research/wisconsin-similarity-dane.webp', alt: 'Wisconsin counties shaded by similarity of their voting pattern to Dane County, dark in the south and pale in the north', caption: 'Similarity to Dane County, which makes the north-south divide visible at a glance.' },
    ],
    question:
      'Which Wisconsin counties move together politically, and where did the state’s recent swings actually come from?',
    background:
      'Wisconsin has alternated between parties since 2012, which makes it one of the states that decides presidential elections. State-level results get the headlines, but they hide where the change happened: existing work either models why politicians favour swing states, or clusters whole states against each other. Neither looks inside a single state at the county level.',
    role:
      'Sole author. I collected and standardized the data, defined the derived metrics, ran the correlation analysis, generated the maps and wrote the paper. I was selected for a competitive national program and presented the findings to all the program’s teams, then kept working on it with the professor.',
    methodology: [
      'Vote totals for all 72 Wisconsin counties across seven cycles (2000–2024), from the Wisconsin Elections Commission and county election offices for recent years and archived official returns for earlier ones.',
      'From those: absolute and percentage change between cycles, win margin as the Democratic minus Republican share of the total, a county-by-county Pearson correlation matrix normalized to a 0–100% similarity score, and Jaccard similarity over the years in which counties flipped.',
    ],
    approach:
      'Choropleth maps in Plotly, matched to counties by five-digit FIPS code. Vote-change maps use nine evenly spaced bins between the minimum and maximum, with party-coloured scales; the similarity map uses a continuous scale instead, since similarity has no natural breakpoints. County names were standardized before merging, and the 72 counties were checked for completeness in every one of the seven years.',
    findings: [
      'Change clusters, strongly. Between 2016 and 2020 both parties gained in the southeastern urban and suburban counties while rural counties barely moved: Dane County alone added roughly 42,500 Democratic votes and Waukesha about 17,100 Republican ones, while Forest and Pepin counties moved by around 100.',
      'The correlations show a north-south divide. Southern counties follow similar trajectories — Sauk, Milwaukee, Waukesha and Ozaukee all track Dane County at 80–100% similarity — while most northern counties sit at 20–40%.',
      'Twelve of the 72 counties were identified as swing. Taken together, the results point at urban mobilization as the decisive factor in statewide outcomes, and at spatial heterogeneity that state-level numbers hide.',
    ],
    papers: [
      {
        title: 'Analyzing Swing States in Presidential Elections: The Case of Wisconsin',
        note: 'arXiv preprint 2510.26867, submitted 30 October 2025. Under review at the Rose-Hulman Undergraduate Mathematics Journal.',
        href: 'https://arxiv.org/abs/2510.26867',
      },
    ],
    links: [{ label: 'Read the preprint (PDF)', href: 'https://arxiv.org/pdf/2510.26867' }],
  },
  {
    slug: 'adapt-vqe',
    title: 'Magic and Entanglement for ADAPT-VQE',
    subtitle: 'Watching what a quantum algorithm builds, iteration by iteration',
    description:
      'Tracking magic and entanglement at each iteration of ADAPT-VQE across three molecules and two operator pools, and cutting iteration runtime by 72%.',
    area: 'Quantum computing · quantum chemistry',
    affiliation: 'Virginia Tech Quantum Lab Partnership',
    status: 'Preprint',
    year: 2026,
    date: 'Sep 2025 – Jun 2026',
    featured: true,
    tech: ['Python', 'NumPy', 'SciPy', 'Ansible', 'Linux', 'Git'],
    cover: { src: 'images/research/adapt-vqe-runtime.svg', alt: 'Two bars comparing about 225 seconds per iteration before with about 64 seconds after' },
    question:
      'How do magic and entanglement build up as ADAPT-VQE constructs its ansatz, and does that depend on which operator pool it draws from?',
    background: [
      'Simulating molecules is one of the most promising uses of a quantum computer, and ADAPT-VQE builds its circuit one operator at a time instead of fixing the shape in advance. Magic and entanglement are the two resources that make a quantum state hard to simulate classically — so watching them accumulate says something about where the quantum advantage, if any, actually comes from.',
      'Both resources have been studied this way for QAOA, a different quantum algorithm. Nobody had done it for ADAPT-VQE, where the circuit is grown rather than fixed, so there was no account of how the two resources build up or how they relate to which operator the algorithm picks next.',
    ],
    role:
      'Research student. I built the framework that measures magic and entanglement at each iteration, profiled and sped up the implementation, automated the server setup, and co-authored the preprint. I met a faculty mentor and two other researchers every two weeks to iterate on the design.',
    methodology:
      'The framework records magic and entanglement at every iteration for H₂, H₄ and LiH, across both the GSD and tUPS operator pools, so the growth of each can be compared between molecules and between pools rather than read off a single run.',
    approach:
      'Profiling showed gradient evaluation taking 78.7% of the runtime, which made it the only thing worth optimizing; precomputing the sparse-matrix gradient operations cut an iteration from about 225 seconds to about 64, a 72% reduction. Linux server setup is automated with Ansible, and the code was managed in Git and GitHub across 5 pull requests.',
    findings: todo('What did the framework actually show about magic and entanglement across H₂, H₄ and LiH, and between the GSD and tUPS pools? Write the result you can stand behind, or leave this until the preprint is out.'),
    papers: [
      {
        title: 'Magic and Entanglement for ADAPT-VQE',
        note: 'Co-authored preprint.',
        todo: 'Paste the arXiv link once it is posted, and add your co-authors.',
      },
    ],
  },
  {
    slug: 'multi-hazard-loss',
    title: 'Economic Loss and Social Vulnerability Across US Hazards',
    subtitle: 'Who bears the cost of the country’s costliest disasters',
    description:
      'Linking economic loss to social vulnerability across NOAA’s top 10 billion-dollar hazards, on terabyte-scale data, in an NSF-funded project at George Mason.',
    area: 'Spatial analysis · environmental economics',
    affiliation: 'NSF-funded DISES project, George Mason University (ASSIP)',
    status: 'Under review',
    year: 2025,
    date: 'Jun 2025 – Nov 2025',
    tech: ['Python', 'GeoDa', 'Spatial statistics'],
    cover: { src: 'images/research/multi-hazard.svg', alt: 'Placeholder frame for a figure from the multi-hazard loss project' },
    question:
      'Does the economic loss from the country’s costliest hazards fall hardest on the communities least equipped to absorb it?',
    background:
      'NOAA tracks billion-dollar disasters by total cost, which says nothing about who pays. The same dollar figure means something different depending on the social vulnerability of the place it lands in.',
    role:
      'Research intern. I modeled terabyte-scale datasets in Python and GeoDa to link economic loss to social vulnerability across NOAA’s top 10 billion-dollar hazards, and co-authored the resulting paper.',
    methodology: todo('How were loss and vulnerability actually linked — which indices, what geographic unit, what time span? A few sentences is plenty.'),
    approach:
      'Terabyte-scale datasets handled in Python, with the spatial analysis done in GeoDa.',
    findings: todo('What did the analysis find? Keep it to what the paper claims, since it is still under review.'),
    papers: [
      { title: 'Multi-hazard loss paper', note: 'Co-authored, under review.', todo: 'Add the title, venue and link once it is accepted.' },
    ],
  },
];
