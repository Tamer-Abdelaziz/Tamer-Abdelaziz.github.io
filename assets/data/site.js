/* =====================================================================
   SITE CONTENT — edit this file only.
   Everything on the page is generated from the objects below.
   No build step: save, commit, push.
   ===================================================================== */

const SITE = {

  /* ---------------------------------------------------------------- */
  profile: {
    name: "Tamer Abdelaziz",
    suffix: "Ph.D.",
    role: "Postdoctoral Associate",
    affiliation: "New York University Abu Dhabi",
    doctorate: "Ph.D., National University of Singapore",
    location: "Abu Dhabi, United Arab Emirates",
    tagline: "I work on blockchain security. I screen smart contracts before they ship, judge transactions before they are mined, and make contracts refuse attacks at execution.",
    // Drop a square photo at assets/img/profile.jpg. Until then a monogram shows.
    photo: "assets/img/profile.jpg",
    bio: [
      "I am a Postdoctoral Associate in the <a href='https://sanadlab.org/'>SANAD Lab</a> at New York University Abu Dhabi, where I work with Prof. Karim Ali on blockchain and smart contract security.",
      "My research focuses on using machine learning and program analysis to detect and prevent security threats in blockchain systems.",
      "<strong>Education.</strong> I hold a Ph.D. in Computer Science from the National University of Singapore, advised by Prof. Aquinas Hobor and Prof. Siau-Cheng Khoo, and B.Sc. and M.Sc. degrees in Computer Science from Helwan University, Egypt."
    ],
    links: [
      { label: "Email",   href: "mailto:tamer.m@nyu.edu",                                        icon: "mail"     },
      { label: "Scholar", href: "https://scholar.google.com/citations?user=BqqwRlgAAAAJ",        icon: "scholar"  },
      { label: "LinkedIn",href: "https://linkedin.com/in/dr-tamer-abdelaziz",                     icon: "linkedin" }
    ]
  },

  /* ---------------------------------------------------------------- */
  news: [
    { date: "Nov 2026",    html: "<a href='https://arxiv.org/abs/2611.04411'><strong>TxBench</strong></a>, a benchmark that verifies public incident data to evaluate smart-contract attack detectors, is on arXiv and under review at the <strong>MSR 2027</strong> Data and Tool Showcase Track." },
    { date: "Oct 2026",    html: "New preprint: <a href='https://arxiv.org/abs/2610.30829'><strong>What Ethereum Developers Ask For, and Whether They Get It</strong></a>. The study reads ten years of Ethereum Stack Exchange to learn what developers ask for unprompted." },
    { date: "Oct 2026",    html: "<strong>Salma Alsaghir</strong>, a Ph.D. student I mentor at NYU Abu Dhabi, co-authored our <strong>MSR 2026</strong> paper and has a second manuscript under review." },
    { date: "Oct 2026",    html: "Joined the program committees of <strong>MSR 2027</strong> (Technical Papers, Junior PC) and <strong>IEEE ICBC 2027</strong>." },
    { date: "Sep 2026",    html: "Two manuscripts under review: <strong>TxSentinel</strong>, a protocol-agnostic exploit detector, and <strong>SAF</strong>, which turns detection into on-chain prevention." },
    { date: "Aug 2026",        html: "Serving as an internal reviewer for <strong>ICSE 2027</strong>." },
    { date: "June 2026",        html: "<strong>TxLens</strong> published at <strong>IEEE ICBC 2026</strong>. The paper presents <a href='https://ieeexplore.ieee.org/document/11575464/'>real-time detection of malicious Ethereum transactions</a>." },
    { date: "Apr 2026",    html: "<strong>“Where Do Smart Contract Security Analyzers Fall Short?”</strong> presented at <strong>MSR 2026</strong> in Rio de Janeiro, and published in the <a href='https://dl.acm.org/doi/10.1145/3793302.3793338'>ACM Digital Library</a>." },
    { date: "Spring 2026", html: "Teaching assistant for <strong>CS-UH 3260 Static Program Analysis</strong> at NYU Abu Dhabi (also Spring 2025)." },
    { date: "Nov 2025",        html: "Artifact Reviewer for <strong>ACM SIGPLAN PLDI 2025</strong>; paper reviewer for <strong>ACM TOSEM</strong>." },
    { date: "Oct 2025",        html: "Presented the poster <em>Proactive Defense: Real-Time Detection of Malicious Ethereum Transactions</em> at NYUAD Research Institute Day." }
  ],

  /* ---------------------------------------------------------------- */

  researchStatement: {
  vision: "Blockchains hold software-controlled assets at a scale where a single malicious transaction can drain a protocol. No authority can reverse such a transaction. Detection alone is not enough. A detector raises an alarm, and private relays or fast execution can leave no time to act on it. My research moves the security decision earlier. Before a sensitive call executes, a detector should judge the transaction, and the contract should run it only with that approval. Security then becomes a requirement for execution rather than a race to stop an attack. The same checkpoint can also enforce rules for tokenized real-world assets at the time of transfer. These rules include custody, transfer restrictions, and investor eligibility.",

  principles: [
  { h: "Prevention over Detection", b: "Instead of reporting an attack after it begins, I build systems that decide whether a transaction should execute at all." },
  { h: "Learning at Chain Scale", b: "Precise analysis is often too expensive for the scale of public blockchains. Therefore, I use machine learning to reproduce security judgments where traditional analysis cannot keep up." },
  { h: "Protocol-Agnostic Defense", b: "To protect newly deployed and previously unseen systems, a defense should not depend on contract history, known attack classes, or hand-built protocol models." },
  { h: "Security and Regulation at One Gate", b: "The same approval mechanism that blocks malicious transactions can enforce custody, transfer, and eligibility rules for tokenized real-world assets." },
  { h: "Evaluation on Unseen Incidents", b: "Security results are meaningful only when evaluation uses genuinely unseen incidents. Therefore, I verify incident data against execution and test on incidents that appear in no training fold." }
  ]
  },


  /* Six stages of one research program; each tied to a real output.        */
  arc: [
    { label: "Detect",     blurb: "Screen vulnerable code before it ever reaches the chain.", ref: "USENIX Security 2023", state: "published" },
    { label: "Measure",    blurb: "Find out how far practitioners can rely on today's analyzers.",         ref: "MSR 2026",            state: "published" },
    { label: "Monitor",    blurb: "Judge a pending transaction before it is mined.", ref: "IEEE ICBC 2026", state: "published" },
    { label: "Generalize", blurb: "Judge a transaction with no prior knowledge of the contract.", ref: "TxSentinel",      state: "review" },
    { label: "Prevent",    blurb: "Make the contract refuse the attack at execution.",        ref: "SAF",                 state: "review" },
    { label: "Govern",     blurb: "Enforce regulation on tokenized assets, continuously.",    ref: "In progress",         state: "ongoing" }
  ],

  themes: [
    { title: "Runtime security for programmable finance",
      body: "A general layer that decides what a transaction is about to do and enforces that decision before irreversible state changes occur." },
    { title: "Machine learning on execution semantics",
      body: "Representations built from execution traces, bytecode, and control flow, letting models generalize on program behavior instead of surface statistics." },
    { title: "Cryptographic enforcement",
      body: "Signed approvals that bind a detector's verdict to the exact calls it judged, checked on chain with the cryptography Ethereum already runs." },
    { title: "Adversarial robustness",
      body: "The moment a model decides whether a transaction runs, fooling it becomes worth an attacker's time. Robustness then stops being a number in a table and turns into a deployment requirement." },
    { title: "Automated repair with guarantees",
      body: "Reporting a flaw leaves the repair work to someone else. An unchecked patch is only a second guess. I am interested in what a repair should have to prove about itself before anyone deploys it." },
    { title: "Compliance by construction",
      body: "Regulators usually learn about a violation only after it has settled. If the rules exist in machine-readable form, a system may check them before the transaction runs." }
  ],

  /* ---------------------------------------------------------------- */
  opportunities: {
    intro: "I am interested in working with students and collaborators on blockchain and smart contract security, program analysis, and machine learning applied to security problems. Most of my projects sit where a learned model has to produce something a system can act on.",
    directions: [
      "Runtime detection and prevention of malicious transactions on EVM chains.",
      "Automated repair of vulnerable contracts, with the patch verified rather than assumed.",
      "Adversarial robustness for models that gate execution, and machine-checkable regulatory compliance."
    ],
    fit: "Students who do well on these projects tend to be comfortable reading code that was not written for them, careful about evaluation, and willing to reproduce an attack before trying to stop it. Experience with program analysis, deep learning, or Solidity helps. However, I have mentored people who arrived with none of the three.",
    cta: "Discuss research"
  },

  /* ---------------------------------------------------------------- */
  projects: [
    { name: "Provable Smart-Contract Repair", status: "Prototype", tags: ["Repair", "Formal methods"],
      body: "The prototype synthesizes patches automatically and checks each one with an SMT solver. The goal is a fix that provably keeps the contract's intended behavior at a bounded gas cost." },
    { name: "Adversarially Robust Detection for Blockchain ML", status: "In progress", tags: ["Robustness", "Machine learning"],
      body: "Certified-robust embeddings paired with adversarially regularized temporal graph networks, evaluated against evasion rather than assumed to withstand it. The models will ship with an adversarial benchmark, letting other groups attack them too." },
    { name: "Cross-Chain Contagion and Risk Simulation", status: "In progress", tags: ["Simulation", "Systemic risk"],
      body: "A temporal-graph simulator quantifying how exploits propagate across chains and the systemic risk they create." },
    { name: "RWA Tokenization: Security and Regulation Enforcement", status: "In progress", tags: ["Governance", "Compliance"],
      body: "Custody limits, transfer restrictions, and investor eligibility encoded as rules that SAF can enforce. The contract then refuses a non-compliant transfer on the same path that refuses an exploit. Aimed at the virtual-asset regimes now forming across the Gulf." }
  ],

  /* ---------------------------------------------------------------- */
  /* type: conference | journal | review | preprint | thesis           */
  publications: [
    {
      type: "conference", year: 2026, selected: true,
      title: "Where Do Smart Contract Security Analyzers Fall Short?",
      authors: ["Tamer Abdelaziz", "Salma Alsaghir", "Karim Ali"],
      venue: "23rd International Conference on Mining Software Repositories (MSR 2026)",
      note: "A study of how far practitioners can rely on smart contract security analyzers. It runs widely used analyzers on real contracts with known ground truth and surveys practitioners about the tools they use. None of the tested analyzers is reliable across vulnerability classes, and false positives are the first reason practitioners ignore a warning.",
      venueShort: "MSR 2026",
      links: [
        { label: "ACM DL", href: "https://dl.acm.org/doi/10.1145/3793302.3793338" },
        { label: "arXiv",  href: "https://arxiv.org/abs/2603.00890" },
        { label: "Conference", href: "https://2026.msrconf.org/details/msr-2026-technical-papers/5/Where-Do-Smart-Contract-Security-Analyzers-Fall-Short-" },
        { label: "Replication package", href: "https://github.com/blockchain-security-artifacts/sc-developer-study-1" }
      ],
      bibtex:
`@inproceedings{abdelaziz2026analyzers,
  author    = {Tamer Abdelaziz and Salma Alsaghir and Karim Ali},
  title     = {Where Do Smart Contract Security Analyzers Fall Short?},
  booktitle = {23rd International Conference on Mining Software Repositories (MSR)},
  year      = {2026}
}`
    },
    {
      type: "conference", year: 2026, selected: true,
      title: "TxLens: Scalable Real-Time Detection of Malicious Ethereum Transactions",
      authors: ["Tamer Abdelaziz", "Karim Ali"],
      venue: "8th IEEE International Conference on Blockchain and Cryptocurrency (ICBC 2026)",
      note: "Simulates a pending Ethereum transaction and classifies the execution trace it produces, showing that a transaction can be judged before it is mined.",
      venueShort: "IEEE ICBC 2026",
      links: [{ label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/11575464/" }],
      bibtex:
`@inproceedings{abdelaziz2026txlens,
  author    = {Tamer Abdelaziz and Karim Ali},
  title     = {TxLens: Scalable Real-Time Detection of Malicious {Ethereum} Transactions},
  booktitle = {8th IEEE International Conference on Blockchain and Cryptocurrency (ICBC)},
  year      = {2026}
}`
    },
    {
      type: "conference", year: 2023, selected: true,
      title: "Smart Learning to Find Dumb Contracts",
      authors: ["Tamer Abdelaziz", "Aquinas Hobor"],
      venue: "32nd USENIX Security Symposium, pp. 1775–1792",
      venueShort: "USENIX Security 2023",
      note: "Trains neural networks with a static analyzer as the teacher. The models reproduce its judgments directly from EVM bytecode, including for contracts without source code, and answer faster than the teacher and every other analyzer the paper compares it with. The paper releases its datasets and benchmarks publicly.",
      links: [
        { label: "USENIX",   href: "https://www.usenix.org/conference/usenixsecurity23/presentation/abdelaziz" },
        { label: "PDF",      href: "https://www.usenix.org/system/files/usenixsecurity23-abdelaziz.pdf" },
        { label: "Artifact appendix", href: "https://www.usenix.org/system/files/usenixsecurity23-appendix-abdelaziz.pdf" },
        { label: "Extended version",  href: "https://doi.org/10.48550/arXiv.2304.10726" }
      ],
      bibtex:
`@inproceedings{abdelaziz2023dlva,
  author    = {Tamer Abdelaziz and Aquinas Hobor},
  title     = {Smart Learning to Find Dumb Contracts},
  booktitle = {32nd USENIX Security Symposium},
  pages     = {1775--1792},
  year      = {2023}
}`
    },
    {
      type: "preprint", year: 2023,
      title: "Smart Learning to Find Dumb Contracts (Extended Version)",
      authors: ["Tamer Abdelaziz", "Aquinas Hobor"],
      venue: "arXiv:2304.10726", venueShort: "arXiv",
      note: "Extended version of the USENIX Security 2023 paper, with the full evaluation and additional analysis.",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2304.10726" },
        { label: "PDF",   href: "https://arxiv.org/pdf/2304.10726" }
      ],
      bibtex:
`@misc{abdelaziz2023dlvaextended,
  author = {Tamer Abdelaziz and Aquinas Hobor},
  title  = {Smart Learning to Find Dumb Contracts (Extended Version)},
  year   = {2023},
  note   = {arXiv:2304.10726}
}`
    },
    {
      type: "artifact", year: 2023,
      title: "USENIX Security 2023 Artifact Appendix: Smart Learning to Find Dumb Contracts",
      authors: ["Tamer Abdelaziz", "Aquinas Hobor"],
      venue: "Published with the proceedings of the 32nd USENIX Security Symposium",
      venueShort: "USENIX Artifact",
      note: "The artifact carries all three USENIX badges: Available, Functional, and Reproduced.",
      links: [{ label: "Artifact appendix", href: "https://www.usenix.org/system/files/usenixsecurity23-appendix-abdelaziz.pdf" }],
      bibtex: ""
    },
    {
      type: "conference", year: 2023, selected: true,
      title: "Schooling to Exploit Foolish Contracts",
      authors: ["Tamer Abdelaziz", "Aquinas Hobor"],
      venue: "5th International Conference on Blockchain Computing and Applications (BCCA 2023), IEEE, pp. 388–395",
      venueShort: "BCCA 2023",
      note: "Moves the question from whether a contract is vulnerable to whether an attacker can exploit the flaw. SCooLS flags the vulnerable function rather than the whole contract, and its exploit generator succeeds against most of the confirmed flaws.",
      links: [
        { label: "IEEE Xplore", href: "https://ieeexplore.ieee.org/document/10338924" },
        { label: "arXiv", href: "https://arxiv.org/abs/2304.10737" }
      ],
      bibtex:
`@inproceedings{abdelaziz2023schooling,
  author    = {Tamer Abdelaziz and Aquinas Hobor},
  title     = {Schooling to Exploit Foolish Contracts},
  booktitle = {5th International Conference on Blockchain Computing and Applications (BCCA)},
  pages     = {388--395},
  year      = {2023}
}`
    },
    {
      type: "journal", year: 2019,
      title: "Identification and Assessment of Software Design Pattern Violations",
      authors: ["Tamer Abdelaziz", "Aya Sedky Adly", "Bruno Rossi", "Mostafa-Sami M. Mostafa"],
      venue: "FCAI Informatics Bulletin, 1(2):6–13", venueShort: "Informatics Bulletin",
      note: "Automated identification and assessment of software design pattern violations, related to my M.Sc. thesis at Helwan University.",
      links: [{ label: "Journal", href: "https://fcihib.journals.ekb.eg/article_107517.html?lang=en" }],
      bibtex:
`@article{abdelaziz2019patterns,
  author  = {Tamer Abdelaziz and Aya Sedky Adly and Bruno Rossi and Mostafa-Sami M. Mostafa},
  title   = {Identification and Assessment of Software Design Pattern Violations},
  journal = {FCAI Informatics Bulletin},
  volume  = {1}, number = {2}, pages = {6--13}, year = {2019}
}`
    },
    {
      type: "review", year: 2026, selected: true,
      title: "TxBench: Verifying Public Incident Data to Benchmark Smart-Contract Attack Detectors",
      authors: ["Tamer Abdelaziz", "Karim Ali"],
      venue: "Under review, MSR 2027 (Data and Tool Showcase Track)", venueShort: "Under review",
      note: "Most datasets for attack-transaction detectors copy the transactions that public incident databases cite, and the databases never check those citations against execution. TxBench performs that check and pairs the verified attacks with legitimate transactions that perform the same operations. Researchers can then compare detectors on shared, verified ground truth.",
      links: [
        { label: "arXiv",  href: "https://arxiv.org/abs/2611.04411" },
        { label: "Dataset", href: "https://doi.org/10.5281/zenodo.23758032" }
      ],
      bibtex:
`@unpublished{abdelaziz2027txbench,
  author = {Tamer Abdelaziz and Karim Ali},
  title  = {{TxBench}: Verifying Public Incident Data to Benchmark Smart-Contract Attack Detectors},
  year   = {2026},
  note   = {Under review; arXiv:2611.04411}
}`
    },
    {
      type: "review", year: 2026, selected: true,
      title: "Contract-Enforced Security Authorization: Stopping DeFi Exploits Before They Execute",
      authors: ["Tamer Abdelaziz", "Karim Ali"],
      venue: "Under review", venueShort: "Under review",
      note: "Makes a smart contract enforce a detector's verdict. By default, every state-changing function of a protected contract requires an approval. An off-chain gatekeeper simulates a transaction, has a detector judge it, and signs an approval bound to exactly the calls it judged. The contract checks the approval on chain. Therefore, a refused attack reverts however the attacker sends it.",
      links: [], bibtex:
`@unpublished{abdelaziz2026saf,
  author = {Tamer Abdelaziz and Karim Ali},
  title  = {Contract-Enforced Security Authorization: Stopping DeFi Exploits Before They Execute},
  year   = {2026},
  note   = {Under review}
}`
    },
    {
      type: "review", year: 2026, selected: true,
      title: "TxSentinel: Protocol-Agnostic Exploit Detection on EVM Blockchains",
      authors: ["Tamer Abdelaziz", "Karim Ali"],
      venue: "Under review", venueShort: "Under review",
      note: "Judges a transaction from the trace of that transaction alone. TxSentinel needs no advance knowledge of the contract and assumes no catalog of attack types. Therefore, it can judge a transaction on a contract deployed yesterday. One model covers seven EVM chains.",
      links: [], bibtex:
`@unpublished{abdelaziz2026txsentinel,
  author = {Tamer Abdelaziz and Karim Ali},
  title  = {TxSentinel: Protocol-Agnostic Exploit Detection on {EVM} Blockchains},
  year   = {2026},
  note   = {Under review}
}`
    },
    {
      type: "preprint", year: 2026,
      title: "What Ethereum Developers Ask For, and Whether They Get It: Ten Years of Ethereum Stack Exchange",
      authors: ["Tamer Abdelaziz"],
      venue: "Preprint, arXiv:2610.30829", venueShort: "arXiv",
      note: "Surveys and interviews record what developers say when asked. Ethereum Stack Exchange records what they ask for unprompted, and whether anyone resolves it. This study labels a decade of questions by topic. Demand concentrates on writing, deploying, and debugging contracts, while security stays a small share, and fewer answered questions now reach an accepted answer.",
      links: [
        { label: "arXiv",  href: "https://arxiv.org/abs/2610.30829" },
        { label: "Replication package", href: "https://doi.org/10.5281/zenodo.23551228" }
      ],
      bibtex:
`@misc{abdelaziz2026ese,
  author        = {Tamer Abdelaziz},
  title         = {What {Ethereum} Developers Ask For, and Whether They Get It: Ten Years of {Ethereum} {Stack} {Exchange}},
  year          = {2026},
  eprint        = {2610.30829},
  archivePrefix = {arXiv},
  primaryClass  = {cs.SE}
}`
    },
    {
      type: "preprint", year: 2026,
      title: "Smart Contract Security Beyond Detection",
      authors: ["Tamer Abdelaziz"],
      venue: "arXiv:2605.09124", venueShort: "arXiv",
      note: "Frames open research directions as scoped capstone and final-year projects: foundation-model semantics, repair with formal guarantees, adversarial robustness, and real-time exploit detection.",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2605.09124" },
        { label: "PDF",   href: "https://arxiv.org/pdf/2605.09124" }
      ],
      bibtex:
`@misc{abdelaziz2026beyond,
  author = {Tamer Abdelaziz},
  title  = {Smart Contract Security Beyond Detection},
  year   = {2026},
  note   = {arXiv:2605.09124}
}`
    },
    {
      type: "thesis", year: 2023,
      title: "Towards Secure Smart Contracts: A Deep Learning Approach for Detecting Security Threats",
      authors: ["Tamer Abdelaziz"],
      venue: "Ph.D. Thesis, National University of Singapore · ScholarBank@NUS: 10635/247301", venueShort: "Ph.D. Thesis",
      note: "Consolidates the deep-learning approach to detecting smart contract security threats that I developed during the doctorate.",
      links: [{ label: "ScholarBank", href: "https://scholarbank.nus.edu.sg/handle/10635/247301" }],
      bibtex:
`@phdthesis{abdelaziz2023thesis,
  author = {Tamer Abdelaziz},
  title  = {Towards Secure Smart Contracts: A Deep Learning Approach for Detecting Security Threats},
  school = {National University of Singapore},
  year   = {2023}
}`
    }
  ],

  /* ---------------------------------------------------------------- */
  /* ---------------------------------------------------------------- */
  experience: [
    { role: "Postdoctoral Associate", org: "SANAD Lab, New York University Abu Dhabi", where: "Abu Dhabi, UAE", when: "2024 – Present",
      points: [
        "Research on the security of blockchain ecosystems, with Prof. Karim Ali.",
        "Built TxLens (IEEE ICBC 2026), TxSentinel, and SAF; implement TxSentinel and SAF in one service, which keeps the name TxLens (public launch in preparation).",
        "Mentor a Ph.D. student and three undergraduate research assistants; secondary advisor on three or four capstone and graduation projects each year."
      ] },
    { role: "Research Scholar", org: "School of Computing, National University of Singapore", where: "Singapore", when: "2019 – 2023",
      points: ["Thesis work on detecting vulnerabilities in deployed smart contracts, advised by Prof. Aquinas Hobor and Prof. Siau-Cheng Khoo. The core results appeared at USENIX Security 2023."] },
    { role: "Teaching Assistant", org: "Department of Computer Science, Helwan University", where: "Cairo, Egypt", when: "2014 – 2018",
      points: ["Labs, tutorials, and assessment across the undergraduate curriculum; supervised graduation projects."] }
  ],

  education: [
    { degree: "Ph.D. in Computer Science", org: "National University of Singapore", when: "2018 – 2024",
      points: ["Advisors: Prof. Aquinas Hobor and Prof. Siau-Cheng Khoo.", "Core thesis work published at USENIX Security 2023."] },
    { degree: "M.Sc. in Computer Science", org: "Helwan University, Cairo, Egypt", when: "2015 – 2018",
      points: ["Supervisor: Prof. Mostafa-Sami M. Mostafa."] },
    { degree: "Visiting Researcher (Erasmus+)", org: "Faculty of Informatics, Masaryk University, Czech Republic", when: "2017",
      points: ["Advisor: Prof. Bruno Rossi."] },
    { degree: "B.Sc. in Computer Science", org: "Helwan University, Cairo, Egypt", when: "2009 – 2013", points: [] }
  ],

  /* ---------------------------------------------------------------- */
  teaching: [
    { course: "Research mentoring of Salma Alsaghir, Ph.D. student", org: "NYU Abu Dhabi", when: "2025 \u2013 Present", role: "Day-to-day mentor",
      body: "I guide her research on the empirical evaluation of smart contract security analyzers, from study design through to writing. She co-authored \u201CWhere Do Smart Contract Security Analyzers Fall Short?\u201D at MSR 2026, and she has a second manuscript under review." },
    { course: "CS-UH 3260 Static Program Analysis", org: "NYU Abu Dhabi", when: "Spring 2025, Spring 2026", role: "Teaching Assistant",
      body: "Prepared lab materials and practical assignments, in which students work on real-world codebases." },
    { course: "Compiler Design · Programming Languages · Formal Verification · Blockchain Security", org: "National University of Singapore", when: "2019 – 2023", role: "Teaching Assistant",
      body: "Led recitations, designed assignments and exams, and mentored graduate and undergraduate project teams." },
    { course: "Undergraduate CS curriculum", org: "Helwan University", when: "2014 – 2018", role: "Teaching Assistant",
      body: "C, C++, Java, Python, OOP, design patterns, data structures, compilers, software engineering, automated testing." }
  ],

  awards: [
    { year: "2018", title: "Singapore International Graduate Award (SINGA) Scholarship", org: "National University of Singapore" },
    { year: "2017", title: "Erasmus+ Programme Scholarship", org: "Masaryk University, Czech Republic" },
    { year: "2016", title: "Top Graduate Student Award", org: "Helwan University" },
    { year: "2013", title: "Top Undergraduate Student Award", org: "Helwan University" }
  ],

  service: [
    "Program Committee Member (Junior PC), Technical Papers Track, International Conference on Mining Software Repositories (MSR 2027)",
    "Technical Program Committee Member, IEEE International Conference on Blockchain and Cryptocurrency (ICBC 2027)",
    "Internal Reviewer, International Conference on Software Engineering (ICSE 2027)",
    "Artifact Reviewer, ACM SIGPLAN PLDI 2025",
    "Paper Reviewer, ACM Transactions on Software Engineering and Methodology (TOSEM), 2025",
    "Member, IEEE and ACM",
    "Open science: the USENIX Security 2023 artifact (Available, Functional, and Reproduced badges), the MSR 2026 replication package, the TxBench dataset, and the Stack Exchange replication package are public"
  ],

  contact: {
    email: "tamer.m@nyu.edu",
    emailSubject: "Research inquiry",
    office: "A1-182B, SANAD Lab, Computer Science, New York University Abu Dhabi",
    city: "Saadiyat Island, Abu Dhabi, United Arab Emirates",
    blurb: "Student inquiries, collaborations, and protocols you would like a second pair of eyes on are all welcome. I read everything that arrives."
  }
};
