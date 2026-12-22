// Single source of truth for the site. Edit this file to update content;
// the home page and /cv both render from it.

export type Link = { label: string; href: string };

export type Entry = {
  title: string;
  org: string;
  location?: string;
  dates: string;
  tags?: string[];
  summary?: string;
  bullets: string[];
  links?: Link[];
  thumbnail?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  url?: string;
};

export const profile = {
  name: "Domenic J. Jernigan",
  shortName: "Domenic Jernigan",
  headline:
    "Cognitive Science student at UC San Diego working on applied machine learning, AI tooling, and systems.",
  about: [
    "I’m an undergrad researcher at UC San Diego studying Cognitive Science—specializing in ML and Neural Computation—alongside a CS minor. Next, I’m heading into ML Engineering to build at the intersection of health and biotech, with a strong focus on neuroscience and drug discovery.",
    "I’m based in San Diego, California, born (in LA) and raised. Outside of work, I pride myself in epitomizing a “jack of all trades, yet master of none” by happily being bad at: Golf, Surfing, Snowboarding, Tennis, Football, Running, Basketball, Cooking, Hiking/Backpacking, Reading, Investing, etc. The list goes on (and is constantly changing).",
    "My path wasn’t linear. I went to California Military Institute for high school, where I got my first real exposure to both leadership and engineering. I’ve also run operations and finances for orgs at UCSD like the Inter-fraternity Council and Blockchain at San Diego. I work in my uni’s Undergraduate Admissions office supporting Triton enrollment as a Data Operations Specialist.",
    "Right now I’m doing applied ML research in Dr. Natasia Courchesne-Krak’s UCSD Psychiatry lab (opioid use disorder, EHR data), serving as Director of Industry Consulting for Data Science Student Society (DS3 @ UCSD), teaching data science as a PLA for COGS 108, and building small ML tooling projects on the side — the most recent one is Sentinel Triage, a Claude-powered log triage agent. Long term I’d like to build an AI/ML company; shorter term I’m looking for ML engineering internships and research opportunities that take me closer to that.",
  ],
  location: "San Diego, CA",
  email: "jernigandomenic@gmail.com",
  links: {
    github: "https://github.com/Domenicj1",
    linkedin: "https://www.linkedin.com/in/domenic-jernigan-249223328/",
  },
  resumePdf: "/resume.pdf",
  photo: "/me.jpg",
};

export const education = {
  school: "University of California, San Diego",
  location: "La Jolla, CA",
  degree: "B.S. Cognitive Science, Specialization in Machine Learning & Neural Computation",
  minor: "Minor in Computer Science",
  dates: "Expected June 2027",
  gpa: "3.6",
  coursework: [
    "COGS 108: Data Science in Practice",
    "CSE 100: Advanced Data Structures",
    "CSE 160: Parallel Computing",
    "COGS 109: Data analysis and Modeling",
    "COGS 185: Advanced ML Algorithms",
    "COGS 181: Neural Networks & Deep Learning",
    "COGS 107B: Systems Neuroscience",
    "Math 180A: Probability and Statistics",
    "COGS 118C: Neural Signal Processing",
    "CSE 29: Systems Programming and Software Tools",
    "COGS 100: Cyborgs Now and in the Future",
  ],
};

export const experience: Entry[] = [
  {
    title: "Pedagogical Learning Apprentice",
    org: "UC San Diego — COGS 108: Data Science in Practice",
    location: "La Jolla, CA",
    dates: "Mar 2026 – Jun 2026",
    bullets: [
      "Competitively selected by course faculty to support instruction in applied machine learning and data science across weekly sections and project reviews.",
      "Mentored students through end-to-end Python pipelines using pandas and scikit-learn: regression, classification, time-series forecasting, and unsupervised clustering.",
      "Debugged student code, held office hours, and advised research-style group projects from problem scoping through model evaluation.",
      "Used the Anthropic API to build a Claude Skill that helps turn the professor's project ideas into course material, and converted class projects from Jupyter notebooks to Otter Grader.",
    ],
  },
  {
    title: "Data Operations Specialist",
    org: "UC San Diego, Office of Undergraduate Admissions",
    location: "La Jolla, CA",
    dates: "May 2025 – Present",
    bullets: [
      "Process high-volume applicant records (transcripts, test scores, correspondence) through scanning, indexing, and validation workflows in Slate CRM and OnBase.",
      "Maintain data integrity and FERPA compliance across Slate, OnBase, and Blade; reconcile discrepancies flagged during peak admissions cycles.",
      "Collaborate with Enrollment Management on workflow improvements for peak-cycle processing.",
    ],
  },
  {
    title: "VP of Finance & Operations",
    org: "Interfraternity Council, UC San Diego",
    location: "La Jolla, CA",
    dates: "Dec 2024 – Jan 2026",
    bullets: [
      "Managed budgets, fund allocation, and expense tracking for a council overseeing 15 fraternity chapters and hundreds of members.",
      "Built financial reports that made dues, reimbursements, and multi-event budgets transparent across the organization.",
      "Partnered with the executive board and chapter leaders on compliance reviews and quarterly financial strategy.",
    ],
  },
];

export const research: Entry[] = [
  {
    title: "Research Assistant",
    thumbnail: "/projects/courchesne-krak-lab.svg",
    org: "Dr. Natasia Courchesne-Krak Lab — UC San Diego, Department of Psychiatry",
    location: "La Jolla, CA",
    dates: "Oct 2026 – Present",
    tags: ["Clinical research", "EHR data", "R", "SQL", "Python"],
    summary:
      "ML and statistical research on opioid use disorder (OUD) in a UCSD Psychiatry lab, working on a 200,000-patient IRB-approved sub-cohort of electronic health record and survey data.",
    bullets: [
      "Analyze EHR and survey data from a 200,000-patient IRB-approved sub-cohort in R, SQL, and Python to support machine learning and statistical research on OUD.",
      "Build and maintain data pipelines that clean, transform, and aggregate high-volume clinical data, with validation checks for reproducibility.",
      "Run exploratory data analysis, feature engineering, and sensitivity analyses; turn research questions into cohort definitions with lab researchers.",
      "Completed CITI training (HIPAA for Researchers, Responsible Conduct of Research) required for EHR data access.",
    ],
  },
  {
    title: "Is Bitcoin a Financial Instrument? An ML Study of Crypto Market Behavior",
    thumbnail: "/projects/bitcoin-ml-study.svg",
    org: "ML Research Project Lead — COGS 108, UC San Diego",
    dates: "Jan 2026 – Mar 2026",
    tags: ["Python", "scikit-learn", "Time series"],
    summary:
      "Led a peer team extending peer-reviewed literature on cryptocurrency markets by testing how Bitcoin behaves relative to traditional asset classes.",
    bullets: [
      "Found Bitcoin's correlation with the S&P 500 reached roughly 0.60–0.70 around the COVID era.",
      "Engineered features and trained regression, classification, and clustering models; used time-series forecasting to benchmark Bitcoin against equities, commodities, and currency indices.",
      "Owned scoping, delegation, and experiment design across the 10-week project; authored the final report and presentation (course grade: A).",
    ],
    links: [{ label: "Code", href: "https://github.com/Domenicj1/cogs108_WI26_project" }],
  },
  {
    title: "Are cheap EEG/sEMG BCIs decoding the brain, or artifacts?",
    thumbnail: "/projects/emg-bci-workshop.svg",
    org: "Triton Neurotech Research Project — UC San Diego",
    location: "La Jolla, CA",
    dates: "Oct 2026 – Present",
    tags: ["Python", "EEG", "sEMG", "Motor imagery", "Signal processing", "BCI"],
    summary:
      "Research project team benchmarking low-cost consumer BCI headsets — asking whether what they report during motor-imagery tasks actually reflects cortical activity or is dominated by muscle and ocular artifacts.",
    bullets: [
      "Designing a study to benchmark low-cost EEG systems on SSVEP and P300 paradigms, testing whether classifiers decode neural responses or artifacts (EOG, facial sEMG, head motion).",
      "Planning comparisons of EEG-only, artifact-only, and combined models with channel and frequency ablations and same-session vs. cross-session evaluation, in Python and scikit-learn.",
      "Completed the Triton Neurotech Fall 2026 workshop series (EMG & BCIs, EEG, Deep Learning) as foundational training for the project.",
    ],
    links: [
      { label: "Code", href: "https://github.com/Sid6154/TNT-Ceiling-Benchmark.git" },
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "AI Credit Memo Tool for JPMorgan",
    thumbnail: "/projects/jpm-ai-credit-memo.svg",
    org: "DS3 AI/ML Consulting — UC San Diego",
    location: "San Diego, CA",
    dates: "Oct 2026 – Present",
    tags: ["Python", "RAG", "SEC EDGAR", "LLM", "Credit analysis"],
    summary:
      "Reputation and Risk Data Engineer on a 5-student team building an AI credit memo tool for a JPMorgan banking analyst on the Innovation Economy team.",
    bullets: [
      "Own the reputation and risk-signal module (reputation.py): pulls litigation and legal disclosures from SEC 10-K filings and public news into a reputation flag, tagged headlines, and a summary that feed the team’s 2-page credit summary.",
      "The team’s API-based retrieval-augmented generation (RAG) pipeline cuts memo prep from 60–90 minutes to about 15 — a 75–83% reduction.",
    ],
    links: [{ label: "Team repo", href: "https://github.com/Robert-ech/AI-Slide-Deck" }],
  },
  {
    title: "Predicting Hospital Readmission for Diabetes Patients + Patient-Leakage Analysis",
    thumbnail: "/projects/diabetes-readmission.svg",
    org: "COGS 109 Group ML Project — UC San Diego",
    location: "La Jolla, CA",
    dates: "Oct 2026 – Dec 2026",
    tags: ["Python", "LightGBM", "scikit-learn", "Leakage analysis"],
    summary:
      "On ~100,000 inpatient encounters from UCI’s Diabetes 130-US Hospitals dataset, built and compared models to predict readmission for patients with diabetes — and audited the group’s own data split for patient-level leakage.",
    bullets: [
      "Tuned LightGBM reached AUC 0.700 on unseen patients (vs. 0.522 majority baseline and AUC 0.688 for elastic-net logistic regression); strongest predictor was number of inpatient visits in the past year, consistent across models.",
      "Flagged that a random row-wise split put 42% of test encounters in the hands of patients already seen during training; led the team to adopt a patient-grouped split (GroupShuffleSplit + StratifiedGroupKFold).",
      "Measured the leakage effect across 10 random splits — inflated AUC by only 0.002–0.003 on this dataset.",
    ],
    links: [{ label: "Code", href: "https://github.com/Domenicj1/diabetes-readmission-prediction" }],
  },
  {
    title: "Clinical Regression Modeling of Hospital Lab Utilization",
    thumbnail: "/projects/cogs109-regression.svg",
    org: "COGS 109 Group Project — UC San Diego",
    location: "La Jolla, CA",
    dates: "Oct 2026 – Dec 2026",
    tags: ["Python", "pandas", "scikit-learn", "Regression", "Feature selection"],
    summary:
      "Three-person group project building and comparing multiple linear regression (MLR) models to predict lab procedure counts per inpatient encounter on the UCI Diabetes 130-US Hospitals dataset.",
    bullets: [
      "Built and compared 3 MLR models across ~100,000 inpatient encounters, using feature selection and error analysis in pandas and scikit-learn.",
      "The cleaned dataset and patient-grouped splits from this group work became the foundation for my individual extension above (LightGBM readmission classification + patient-leakage analysis).",
    ],
  },
  {
    title: "AI Log Triage Agent",
    thumbnail: "/projects/sentinel-triage.svg",
    org: "Personal project",
    dates: "Apr 2026 – Present",
    tags: ["Python", "Anthropic API", "LLM evals"],
    summary:
      "A command-line tool that uses Claude to summarize incidents in application logs and propose likely root causes.",
    bullets: [
      "A regex-based clustering layer collapses repeated log lines before they reach the model, cutting input tokens by 80–90% on synthetic logs.",
      "Validated against a 20-case hand-labeled eval set: 87% agreement on severity classification.",
      "About 150 lines of code; processes 10,000-line logs in under 8 seconds for about $0.005 per run.",
    ],
    links: [{ label: "Code", href: "https://github.com/Domenicj1/sentinel-triage" }],
  },
  {
    title: "Pioneer Shell",
    thumbnail: "/projects/pioneer-shell.svg",
    org: "Systems programming",
    dates: "Mar 2025",
    tags: ["C", "Unix"],
    bullets: [
      "A Unix-like shell supporting command execution, piping, and I/O redirection.",
    ],
    links: [{ label: "Code", href: "https://github.com/Domenicj1/pioneer-shell" }],
  },
  {
    title: "Virtual Memory Allocator",
    thumbnail: "/projects/vmem-allocator.svg",
    org: "Systems programming",
    dates: "Feb 2025",
    tags: ["C"],
    bullets: [
      "A custom malloc/free implementation with explicit free-list management.",
    ],
    links: [{ label: "Code", href: "https://github.com/Domenicj1/virtual-memory-allocator" }],
  },
];

export const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "Java", "C", "JavaScript", "TypeScript", "SQL", "R"] },
  {
    label: "ML & Data",
    items: ["pandas", "NumPy", "scikit-learn", "Jupyter", "Tableau", "SQL Workbench", "Excel"],
  },
  {
    label: "Tools",
    items: ["Git/GitHub", "GDB", "Valgrind", "Bash", "Vim", "React", "Next.js", "Vercel", "Anthropic API", "Google API"],
  },
];

export const certifications: Certification[] = [
  { name: "HIPAA for Researchers", issuer: "CITI Program", date: "Nov 2026", url: "https://www.citiprogram.org/verify/?w273120dd-1576-4475-8a11-5a528d8f40f6-80822264" },
  { name: "Responsible Conduct of Research (RCR)", issuer: "CITI Program", date: "Nov 2026", url: "https://www.citiprogram.org/verify/?wec1add7e-adb0-4bb9-82b8-b9698f4b213c-80822265" },
  { name: "Drug Development Product Management", issuer: "UCSD Coursera", date: "Dec 2026"},
  { name: "IBM Machine Learning", issuer: "UCSD Coursera", date: "Jan 2027"}
];
