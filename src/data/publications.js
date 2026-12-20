// Categories render in this order on the homepage. `showTitle` adds a subheading.
export const publicationCategories = [
  { key: 'conferences', title: 'Conference Papers', showTitle: false },
  { key: 'review', title: 'Under Review', showTitle: true },
  { key: 'reports', title: 'Technical & Policy Reports', showTitle: true },
  { key: 'manuscripts', title: 'Journal Articles', showTitle: true },
];

// Entries follow the CV. `venue` and `status` show under the authors.
export const publications = [
  {
    id: 'llm-refusals',
    tag: "CHI '27",
    title: 'User Experiences, Mental Models and Governance Expectations for AI Chatbot Refusals',
    category: 'conferences',
    date: '2027-01-01',
    authors: 'W. Obinna, S. Mayahi, D.I. Kaplun, O. Mokryn, N. Malkin, and H.I. Berger',
    authorSelf: 'W. Obinna',
    venue: 'ACM Conference on Human Factors in Computing Systems (CHI) 2027',
    status: 'To appear',
    links: {},
  },
  {
    id: 'ai-art-value',
    tag: "C&C '26",
    title: 'What Is the Value of AI Art? Evidence from a Juried Exhibition',
    category: 'conferences',
    date: '2026-06-01',
    authors:
      'W. Obinna, J. Wang, G. Lima, C. Duncan, E. Redmiles, K. Garcia, and T.-L. Sangastiano',
    authorSelf: 'W. Obinna',
    venue: 'ACM Conference on Creativity & Cognition (C&C) 2026',
    status: 'Accepted',
    links: { paper: 'https://arxiv.org/abs/2611.10150' },
    aiArtLink: 'https://aiart.georgetown.domains',
  },
  {
    id: 'dns-resolver',
    tag: "SOUPS '26",
    title:
      'I See DNS People: DNS Resolver Security, Through Operator Perspectives and Practices',
    category: 'conferences',
    date: '2026-01-01',
    authors: 'W. Obinna, K. Barlage, F. Alt, and H.I. Berger',
    authorSelf: 'W. Obinna',
    venue: 'Twenty-Second Symposium on Usable Privacy and Security (SOUPS) 2026, pp. 275–292',
    links: { paper: 'https://www.usenix.org/conference/soups2026/presentation/obinna' },
  },
  {
    id: 'csam-filtering',
    tag: "IEEE S&P '26",
    title:
      'Evaluating Concept Filtering Defenses against Child Sexual Abuse Material Generation by Text-to-Image Models',
    category: 'conferences',
    date: '2025-12-09',
    authors:
      'A.M. Creţu, K. Kireev, A. Abdalla, W. Obinna, R. Meier, S.A. Bargal, E.M. Redmiles, and C. Troncoso',
    authorSelf: 'W. Obinna',
    venue: 'IEEE Symposium on Security and Privacy (S&P) 2026, pp. 290–309',
    links: {
      paper: 'https://ieeexplore.ieee.org/abstract/document/11573560',
      code: 'https://github.com/spring-epfl/t2i-child-filtering',
    },
  },
  // Under review: hidden while FAccT review is anonymous. Uncomment to show.
  // {
  //   id: 'ai-label',
  //   tag: "FAccT '27",
  //   title:
  //     'What an AI Label Leaves Out: How Disclosure of Human Contribution Shapes Perceived Value of AI Art',
  //   category: 'review',
  //   date: '2026-12-01',
  //   authors: 'W. Obinna, G. Lima, H. Wang, K. Garcia, T.-L. Sangastiano, and E. Redmiles',
  //   authorSelf: 'W. Obinna',
  //   venue: 'ACM Conference on Fairness, Accountability, and Transparency (FAccT) 2027',
  //   status: 'Under review',
  //   links: {},
  // },
  // {
  //   id: 'nude-data',
  //   tag: "FAccT '27",
  //   title:
  //     '“We Tried Our Best to Hide Any Privacy Problems”: Navigating the Challenges of Using Nude Data in Research',
  //   category: 'review',
  //   date: '2026-12-01',
  //   authors: 'P. Cintaqia, W. Obinna, D. Kumar, L. Qin, and A. McDonald',
  //   authorSelf: 'W. Obinna',
  //   venue: 'ACM Conference on Fairness, Accountability, and Transparency (FAccT) 2027',
  //   status: 'Under review',
  //   links: {},
  // },
  {
    id: 'colorado-edtech',
    tag: 'Report',
    title: 'From Chalkboards to Algorithms: EdTech Readiness for the Colorado AI Act',
    category: 'reports',
    date: '2025-05-01',
    authors: 'H. Smith, W. Obinna, B. Reineking, K. Mian, and J. Jamous',
    authorSelf: 'W. Obinna',
    venue: 'Technology Impact Lab, Institute for Technology Law & Policy, Georgetown Law, May 2025',
    links: {
      pdf: 'https://www.law.georgetown.edu/tech-institute/wp-content/uploads/sites/42/2025/08/AI-in-Colorado-EdTech-Full-Report.pdf',
    },
  },
  {
    id: 'faspe-code-power',
    tag: 'Essay',
    title: 'Code, Power, and Responsibility',
    category: 'reports',
    date: '2025-06-01',
    authors: 'W. Obinna',
    authorSelf: 'W. Obinna',
    venue: 'FASPE 2025 Journal, Fellowships at Auschwitz for the Study of Professional Ethics',
    links: { url: 'https://www.faspe-ethics.org/2025-journal-wisdom-obinna/' },
  },
  {
    id: 'analytics',
    tag: 'JET \'22',
    title:
      'Improving online Real Estate Management System using data analytics',
    category: 'manuscripts',
    date: '2022-06-03',
    authors: 'W.K. Obinna and M.J. Udo',
    authorSelf: 'W.K. Obinna',
    venue: 'Journal of Emerging Technologies 2 (2), 66-75, 2022',
    links: {
      pdf: 'https://drive.google.com/file/d/1J9UXtta8jEiagjP8W7I_LUH9DXepDtkU/view?usp=sharing',
    },
  },
];
