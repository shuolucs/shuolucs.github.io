/* =========================================================
   Personal academic site data — edit this file to update content.
   Rendered by assets/js/main.js
   ========================================================= */
window.SITE = {
  profile: {
    name: "Shuo Lu",
    nameZh: "卢硕",
    tagline: "Agent and Its Environment",
    title: "M.S. Candidate",
    affiliation: "Institute of Automation, Chinese Academy of Sciences",
    affiliationShort: "CASIA",
    location: "Beijing, China",
    email: "shuolucs@gmail.com",
    avatar: "assets/img/avatar.jpg",
    portrait: "assets/img/portrait.jpg",
    github: "https://github.com/shuolucs",
    scholar: "https://scholar.google.com/citations?user=RNrfEfsAAAAJ&hl=zh-CN",
    linkedin: "https://www.linkedin.com/in/%E7%A1%95-%E5%8D%A2-36057a340/",
    cvUrl: "https://www.overleaf.com/project/6a7dfabd4231a36ab8de5b12",
    bio: [
      "I am a master's student at the National Laboratory of Pattern Recognition (NLPR), Institute of Automation, Chinese Academy of Sciences (CASIA), advised by <a href=\"https://scholar.google.com/citations?user=eY8i-mQAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener\">Prof. Jian Liang</a> and <a href=\"https://scholar.google.com/citations?user=ayrg9AUAAAAJ\" target=\"_blank\" rel=\"noopener\">Prof. Ran He</a> (IEEE Fellow).",
      "My research centers on <strong>Agent and Its Environment</strong>:<br>Agent = Harness + Model + Context<br>Environment = World Model<br>Agent + Environment = Agent–World Action Model",
      "I have published <strong>five first-author papers</strong> at ACM Computing Surveys, NeurIPS, ACM Multimedia, EMNLP, and CIKM, and gained research experience at Alibaba Qwen, Xiaomi, JD.com, and Meituan."
    ],
    highlights: []
  },

  research: [
    {
      icon: "fa-diagram-project",
      title: "Agent Harness",
      desc: "Composable, adaptive, and evolvable agent harness frameworks. I led the harness-evolution line of HarnessX, which improved average performance by 14.5% across five benchmarks."
    },
    {
      icon: "fa-robot",
      title: "Model & Context",
      desc: "Making foundation models better agents: RLHF and preference alignment, layout generation, and computer-use / coding capabilities for Qwen-series models."
    },
    {
      icon: "fa-earth-asia",
      title: "World Model & Action",
      desc: "Unifying world modeling and action learning for digital agents, and benchmarking physically grounded 3D world synthesis (WorldCoder-Bench)."
    }
  ],

  experience: [
    {
      type: "education",
      org: "Institute of Automation, Chinese Academy of Sciences (CASIA)",
      role: "M.S. in Pattern Recognition and Intelligent Systems",
      period: "2024.09 – Present",
      location: "Beijing, China",
      notes: [
        "National Laboratory of Pattern Recognition (NLPR).",
        "Advisors: Prof. Ran He (IEEE Fellow) and Prof. Jian Liang.",
        "GPA 3.95 / 4.00 · National Scholarship for Postgraduate Students (2026.11)."
      ]
    },
    {
      type: "education",
      org: "Harbin Institute of Technology (HIT)",
      role: "B.Eng. in Information Security, Honors School",
      period: "2020.09 – 2024.06",
      location: "Harbin, China",
      notes: [
        "GPA 91.37 / 100 · Major ranking 2 / 85 and 1 / 7 in the Honors School.",
        "Outstanding Graduate of Heilongjiang Province; Graduation Representative (3 / 861)."
      ]
    },
    {
      type: "work",
      org: "Alibaba Tongyi Lab — Qwen Team",
      role: "Research Intern · Computer-Use Agents & Coding Agents",
      period: "",
      location: "",
      mentor: "Mentor: Haiyang Xu",
      notes: [
        "Contributed to computer-use and coding capabilities of Qwen3.8 and Qwen4.0 for complex office productivity tasks.",
        "Designed routing mechanisms between GUI-based and code-based solutions, including adaptive XML / Python execution."
      ]
    },
    {
      type: "work",
      org: "Xiaomi — Darwin Agent Team",
      role: "Top Talented Intern · Agent Harnesses & Multi-Agent Systems",
      period: "",
      location: "",
      mentor: "Mentor: Kun Shao",
      notes: [
        "Core contributor and co-first author of HarnessX.",
        "Led research on automated harness evolution (four-stage pipeline), achieving +14.5% average performance across five benchmarks."
      ]
    },
    {
      type: "work",
      org: "JD.com",
      role: "Research Intern · RLHF & Preference Alignment",
      period: "",
      location: "",
      mentor: "",
      notes: [
        "Developed Uni-Layout (ACM MM 2025 Oral) with Layout-HF100K and Dynamic-Margin Preference Optimisation.",
        "Developed One Size, Many Fits (OSMF) and Group-DPO for group-wise preference alignment (CIKM 2026)."
      ]
    },
    {
      type: "project",
      org: "Code2Video Bench",
      role: "Core Member · Benchmark Design & Query Authoring",
      period: "2025.10 – 2025.11",
      location: "",
      mentor: "",
      notes: [
        "Surveyed video-generation workflows (CC / Codex; Python, Three.js) and existing Video Bench setups, focusing on scenes rather than high-polygon assets.",
        "With a senior labmate, defined two Code2Video Bench directions — code for photorealistic video and code-based representation of artworks — and settled on Code2Video.",
        "Prepared query seeds and instructions referencing VBench and VibeVideoBench; reviewed the query authoring kit and wrote a detailed review.",
        "Organized two labmates to join question curation; led the E_Spaces_and_environments review and supplemented scoring rubrics.",
        "Surveyed Agent Value (values) and process-oriented evaluation methods. [Conclusion: pending]"
      ]
    }
  ],

  honors: [
    { title: "National Scholarship, China", detail: "", year: "2026.11" },
    { title: "Pandeng Scholarship", detail: "Institute of Automation, CAS", year: "2026" },
    { title: "Outstanding Student", detail: "Institute of Automation, CAS", year: "2026" },
    { title: "Outstanding Graduate of Heilongjiang Province", detail: "", year: "2024" },
    { title: "Outstanding Graduate", detail: "Harbin Institute of Technology", year: "2024" },
    { title: "Graduation Representative", detail: "HIT Honors School (3 / 861)", year: "2024" },
    { title: "Outstanding Student of Heilongjiang Province", detail: "", year: "2023" },
    { title: "First Prize", detail: "China Undergraduate Mathematical Contest in Modeling", year: "2021" },
    { title: "People's Scholarship & New Talent Scholarship", detail: "Harbin Institute of Technology", year: "2020 – 2023" }
  ],

  projects: [
    {
      name: "Awesome-OpenClaw-Research",
      desc: "Research-oriented collection of papers, analyses and resources on the OpenClaw ecosystem for LLM agents in open deployment.",
      url: "https://github.com/shuolucs/Awesome-OpenClaw-Research",
      tags: ["Survey", "LLM Agents", "OpenClaw"]
    },
    {
      name: "Awesome-Out-Of-Distribution-Detection",
      desc: "Open-source reading list for the ACM Computing Surveys paper on task-oriented OOD detection (ESI Highly Cited).",
      url: "https://github.com/shuolucs/Awesome-Out-Of-Distribution-Detection",
      tags: ["OOD Detection", "Survey", "CSUR 2025"]
    },
    {
      name: "MathSpatial",
      desc: "Do MLLMs Really Understand Space? A mathematical spatial-reasoning evaluation benchmark.",
      url: "https://shuolucs.github.io/MathSpatial/",
      tags: ["MLLM", "Benchmark", "EMNLP 2026"]
    },
    {
      name: "WorldCoder-Bench",
      desc: "Benchmarking physically grounded 3D world synthesis for large models.",
      url: "https://github.com/shuolucs/WorldCoder-Bench",
      tags: ["3D World Synthesis", "Benchmark", "NeurIPS 2026"]
    },
    {
      name: "HarnessX",
      desc: "A composable, adaptive, and evolvable agent harness foundry (co-first author; harness evolution lead).",
      url: "https://arxiv.org/abs/2606.14249",
      tags: ["Agent Harness", "Evolution", "Tech Report"]
    },
    {
      name: "Uni-Layout",
      desc: "Integrating human feedback in unified layout generation and evaluation (ACM MM 2025 Oral).",
      url: "https://github.com/JD-GenX/Uni-Layout",
      tags: ["Layout Generation", "RLHF", "ACM MM 2025"]
    }
  ],

  news: [
    { date: "2026.12", text: "Our <strong>World Intelligence Agent</strong> (co-first author) is accepted by <strong>ICLR 2027</strong>." },
    { date: "2026.11", text: "Awarded the <strong>National Scholarship</strong>, Pandeng Scholarship, and CASIA Outstanding Student." },
    { date: "2026.11", text: "World Intelligence Agent featured by <strong>Synced (Machine Heart)</strong>." },
    { date: "2026.09", text: "WorldCoder-Bench accepted to <strong>NeurIPS 2026</strong>." },
    { date: "2026.09", text: "Agent's Last Exam accepted to <strong>NeurIPS 2026</strong> and ranked <strong>#1 on Hugging Face Daily Papers</strong>." },
    { date: "2026.09", text: "OOD survey selected as <strong>ESI Highly Cited Paper (Top 1%)</strong>." },
    { date: "2025.09", text: "RepoMaster accepted to <strong>NeurIPS 2025 (Spotlight)</strong>." },
    { date: "2025.07", text: "Uni-Layout accepted to <strong>ACM Multimedia 2025 (Oral)</strong>." }
  ],

  service: {
    enabled: false,
    text: "Reviewer for ACM Multimedia 2025, NeurIPS 2025, AAAI 2026, and ACL 2026."
  }
};

window.SITE.publications = [
  {
    title: "Out-of-Distribution Detection: A Task-Oriented Survey of Recent Advances",
    venue: "ACM Computing Surveys (CSUR)",
    year: "2025",
    type: "journal",
    area: "Model & Context",
    role: "First Author",
    badges: ["ESI Highly Cited (Top 1%, 2026)", "SCI Q1 · IF 30.4"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2409.11884" },
      { label: "GitHub", url: "https://github.com/shuolucs/Awesome-Out-Of-Distribution-Detection" }
    ]
  },
  {
    title: "WorldCoder-Bench: Benchmarking Physically Grounded 3D World Synthesis",
    venue: "NeurIPS",
    year: "2026",
    type: "conference",
    area: "World Model & Action",
    role: "First Author",
    badges: [],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2606.01869" },
      { label: "Code", url: "https://anonymous.4open.science/r/WorldCoder-Bench/" }
    ]
  },
  {
    title: "Uni-Layout: Integrating Human Feedback in Unified Layout Generation and Evaluation",
    venue: "ACM Multimedia",
    year: "2025",
    type: "conference",
    area: "Model & Context",
    role: "First Author",
    badges: ["Oral"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2508.02374" },
      { label: "GitHub", url: "https://github.com/JD-GenX/Uni-Layout" }
    ]
  },
  {
    title: "Do MLLMs Really Understand Space? A Mathematical Reasoning Evaluation",
    venue: "EMNLP",
    year: "2026",
    type: "conference",
    area: "Model & Context",
    role: "First Author",
    badges: [],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2602.11635" },
      { label: "GitHub", url: "https://github.com/shuolucs/MathSpatial" }
    ]
  },
  {
    title: "One Size, Many Fits: Aligning Diverse Group-Wise Click Preferences in Large-Scale Advertising Image Generation",
    venue: "CIKM",
    year: "2026",
    type: "conference",
    area: "Model & Context",
    role: "First Author",
    badges: [],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2602.02033" },
      { label: "GitHub", url: "https://github.com/JD-GenX/OSMF" }
    ]
  },
  {
    title: "World Intelligence Agent: Unifying World Modeling and Action Learning for Digital Agents",
    venue: "ICLR",
    year: "2027",
    type: "conference",
    area: "World Model & Action",
    role: "Co-first Author",
    badges: ["Featured by Synced (Machine Heart)"],
    links: [
      { label: "Project", url: "https://darwin-agent.github.io/WIA/" },
      { label: "Paper", url: "https://www.alphaxiv.org/abs/2611.world-intelligence-agent-world-modeling" },
      { label: "GitHub", url: "https://github.com/Darwin-Agent/WIA" }
    ]
  },
  {
    title: "GitTaskBench: A Benchmark for Code Agents Solving Real-World Tasks Through Code Repository Leveraging",
    venue: "AAAI",
    year: "2026",
    type: "conference",
    area: "Agent Harness",
    role: "Core Contributor",
    badges: ["Oral", "Featured by Synced (Machine Heart)"],
    links: [
      { label: "Paper", url: "https://ojs.aaai.org/index.php/AAAI/article/view/40533/44494" },
      { label: "GitHub", url: "https://github.com/QuantaAlpha/GitTaskBench" }
    ]
  }
];

window.SITE.publications.push(
  {
    title: "RepoMaster: Autonomous Exploration and Understanding of GitHub Repositories for Complex Task Solving",
    venue: "NeurIPS",
    year: "2025",
    type: "conference",
    area: "Agent Harness",
    role: "Second Author",
    badges: ["Spotlight"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2505.21577" },
      { label: "GitHub", url: "https://github.com/QuantaAlpha/RepoMaster" }
    ]
  },
  {
    title: "Agent's Last Exam",
    venue: "NeurIPS",
    year: "2026",
    type: "conference",
    area: "Agent Harness",
    role: "Contributor",
    badges: ["Ranked #1 on Hugging Face Daily Papers", "Featured by Synced"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2606.05405" },
      { label: "GitHub", url: "https://github.com/rdi-berkeley/agents-last-exam" }
    ]
  },
  {
    title: "ECHO-2: A Large-Scale Distributed Rollout Framework for Cost-efficient Reinforcement Learning",
    venue: "NeurIPS",
    year: "2026",
    type: "conference",
    area: "Agent Harness",
    role: "Contributor",
    badges: [],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2602.02192" }
    ]
  },
  {
    title: "HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry",
    venue: "Technical Report",
    year: "2026",
    type: "preprint",
    area: "Agent Harness",
    role: "Co-first Author · Core Contributor",
    badges: ["Harness Evolution Lead"],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2606.14249" }
    ]
  },
  {
    title: "OpenClaw Research: A Systematic Survey of Large Language Model Agents in Open Deployment",
    venue: "Preprint",
    year: "2026",
    type: "preprint",
    area: "Agent Harness",
    role: "First Author · Project Leader",
    badges: ["Featured by AI Era"],
    links: [
      { label: "Paper", url: "https://openreview.net/forum?id=5PMzjzEy6J" },
      { label: "GitHub", url: "https://github.com/shuolucs/Awesome-OpenClaw-Research" }
    ]
  },
  {
    title: "Topological Collapse of Higher-Order Interactions Bottlenecks Collective Intelligence in AI Agent Societies",
    venue: "Under Review at Nature Human Behaviour",
    year: "2026",
    type: "preprint",
    area: "Agent Harness",
    role: "First Author",
    badges: [],
    links: []
  },
  {
    title: "Evidence Slicing: The Missing Piece of Agentic Search",
    venue: "Under Review at TMLR",
    year: "2026",
    type: "preprint",
    area: "Agent Harness",
    role: "First Author",
    badges: [],
    links: [
      { label: "Paper", url: "https://arxiv.org/abs/2601.03261" }
    ]
  }
);
