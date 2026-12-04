export const researchPapers = [
  {
    id: "aq",
    journal: "The Asian Quarterly",
    issue: "Vol. 1, No. 1 · January–March 2025 · pp. 65–78",
    title: "Choosing New Token Embeddings Early and Measuring English Retention in a Small Indic Language Adaptation Study",
    summary: "Comparing three embedding initialisers and English replay while adapting SmolLM2-135M to Hindi, Tamil and Malayalam. The study tracks early method selection, language-specific prediction loss and English retention.",
    finding: "Piece-mean initialisation led the expansion methods, but Hindi still performed better with the original vocabulary.",
    skills: ["Token embeddings", "Continued pretraining", "SmolLM2", "English retention"],
    pdf: "https://drive.google.com/uc?export=download&id=1lRwNtgmpJ5NzJcBjpuJ_MvzKpaX1RWA3",
    url: "https://www.asianquarterly.com/p/jan-mar-2025.html",
  },
  {
    id: "praxis",
    journal: "Praxis International Journal of Social Science and Literature",
    issue: "Vol. 9, No. 9 · September 2026 · pp. 116–129",
    title: "What Does a Balanced Router Learn About Script? A Four-Expert Character Prediction Study",
    summary: "A four-expert character prediction experiment spanning the 22 scheduled Indian languages, English and French. It examines how load balancing changes expert use and whether routing is associated with script or language.",
    finding: "Balancing spread the workload across experts; most measured routing association was with script rather than additional language information.",
    skills: ["Mixture of experts", "Load balancing", "Character models", "Romanisation"],
    pdf: "https://drive.google.com/uc?export=download&id=1OXv7q_UMIKCf0ARP8q0jPtX6BKnWaOp5",
    url: "https://www.pijssl.com/p/september-2026.html",
  },
  {
    id: "anvesha",
    journal: "Anvesha",
    issue: "Vol. 2, No. 2 · September–October 2026 · pp. 60–72",
    title: "Auditing Benchmark Reuse Across Indian Scripts with Known Index Membership and Fresh Answer Codes",
    summary: "Testing duplicate retrieval under spacing, romanisation and Unicode changes across the 22 scheduled Indian languages. A separate BLOOM-560m task checks whether answers follow newly assigned codes.",
    finding: "The audit distinguishes recovering known index members from proving that benchmark text appeared in a model’s training data.",
    skills: ["LLM evaluation", "Unicode normalisation", "Duplicate detection", "BLOOM"],
    pdf: "https://drive.google.com/uc?export=download&id=1hEFEw_SG4mZnfwQsl5CxGohkGjf63c0O",
    url: "https://journal.anvesha.org/p/october-2026.html",
  },
  {
    id: "representations",
    journal: "Praxis International Journal of Social Science and Literature",
    issue: "Vol. 9, No. 1 · January 2026 · pp. 83–96",
    title: "English Vocabulary Affinity and Translation Retrieval Under Script Change in a Multilingual Decoder",
    summary: "Studying how BLOOM-560m retrieves English matches for Hindi, Tamil and Malayalam when queries change from native script to romanised text. The experiments compare token affinity, sentence retrieval and activation interventions.",
    finding: "English token scores, successful translation retrieval and intervention effects measure different aspects of the model and should be interpreted separately.",
    skills: ["Cross-lingual representations", "Interpretability", "BLOOM", "Activation interventions"],
    pdf: "https://drive.google.com/uc?export=download&id=1j4GK4lxWaIfB3yiRjMSNpytjj63bcW2c",
    url: "https://www.pijssl.com/p/january-2026.html",
  },
];

export type ResearchPaper = typeof researchPapers[number];

