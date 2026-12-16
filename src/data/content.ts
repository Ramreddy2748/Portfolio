// Page content. Facts come from the resume and the capstone final report.

export type Track = 'ai' | 'backend';

export interface Metric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  track: Track;
  kicker: string;
  title: string;
  oneLiner: string;
  problem: string;
  architecture: string[];
  tradeoffs: [string, string][];
  evaluation: string[];
  metrics: Metric[];
  stack: string[];
  code?: string;
  shots?: { label: string; src: string }[];
  role?: string[];
  footnote?: string;
}

export const heroStats: Metric[] = [
  { value: '10K+', label: 'requests/day at ~99.9% uptime' },
  { value: '660M+', label: 'records in a distributed pipeline' },
  { value: '519', label: 'companies scored by a multi-agent system' },
  { value: '40K+', label: 'pages behind an agentic RAG system' },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'debate',
    track: 'ai',
    kicker: 'Multi-agent system · SJSU capstone',
    title: 'Debate-Based Multi-Agent Financial Risk',
    oneLiner:
      'Four specialist agents argue over company risk; a critic and a LangGraph debate turn their disagreement into an auditable verdict.',
    problem:
      'A single composite risk score hides the evidence behind it. Analysts need to see which signals agree, which contradict, and why the final call was made, for every one of 519 S&P 500 and NASDAQ-100 companies.',
    architecture: [
      'Bronze → Silver → Gold data (6 Airflow DAGs)',
      '4 specialist agents: fundamental, market, sentiment, macro',
      'Weighted critic (0.35 / 0.25 / 0.25 / 0.15)',
      'LangGraph debate: collect → critique → revise (≤ 2) → synthesize',
      'Verdict + Policy A–H evidence trail via FastAPI',
    ],
    tradeoffs: [
      ['Specialist agents over one big prompt', 'Each signal is produced and scored separately, so contradictions are visible instead of averaged away.'],
      ['Small LoRA models over a large general model', 'Qwen2.5-1.5B fine-tuned in 6 minutes on one A100 beat the zero-shot model and classical baselines on the macro task.'],
      ['Debate capped at two revision rounds', 'Bounded latency and cost per verdict, with every round recorded in the trail.'],
      ['Self-healing mode with disclosed fallbacks', 'When data is missing an agent falls back to neutral and says so, rather than failing the run silently.'],
    ],
    evaluation: [
      'FinBERT fundamental agent: 0.873 accuracy, 0.860 macro F1 on 244 filings from unseen companies.',
      'Macro agent, Spearman ρ on sector volatility: LoRA Qwen 0.775, LoRA Phi 0.761, gradient boosting 0.759, VIX baseline 0.595, zero-shot Qwen −0.054.',
      'System: 519 / 519 runs completed; 83.9% of verdicts on complete data flagged agent disagreement.',
      'Honest limit: end-to-end macro F1 is 0.322. Missing data forced most agents to neutral fallbacks, and the debate changed no final label. It adds auditability, not accuracy yet.',
    ],
    metrics: [
      { value: '0.775', label: 'ρ after LoRA (from −0.05)' },
      { value: '0.860', label: 'FinBERT macro F1' },
      { value: '1.75 s', label: 'per verdict' },
      { value: '519', label: 'companies' },
    ],
    stack: ['LangGraph', 'FinBERT', 'LoRA / QLoRA', 'Qwen2.5', 'Phi-4-mini', 'FastAPI', 'Airflow', 'AWS', 'GCP'],
    code: 'https://github.com/Ramreddy2748/Multi-Agent-Debate-Financial-Risk-Analysis',
    shots: [
      { label: 'Risk Console', src: '/projects/debate/risk-console.jpg' },
      { label: 'Agent scorecards', src: '/projects/debate/agent-scorecards.jpg' },
      { label: 'Evidence trail', src: '/projects/debate/policy-trail.jpg' },
      { label: 'LoRA results', src: '/projects/debate/spearman.jpg' },
    ],
    role: [
      'Critic agent and the LangGraph debate state machine',
      'Macro agent LoRA fine-tuning (Qwen2.5-1.5B, Phi-4-mini)',
      'FastAPI service (16 routes) and the Risk Console',
      'Market and fundamental agents, RAG integration, self-healing mode',
    ],
    footnote: 'Team of 4 with Harshitha Boinepally, Venkata Siddarth Gullipalli and Kalyan Mamidi.',
  },
  {
    id: 'rag',
    track: 'ai',
    kicker: 'Agentic RAG · Healthcare',
    title: 'Agentic RAG for Healthcare Accreditation',
    oneLiner:
      'Question answering over a 40K+ page accreditation corpus, with routing, hybrid retrieval, reranking and answer validation.',
    problem:
      'Accreditation standards span tens of thousands of pages. Answers have to be precise and grounded in the governing text, and an unsupported answer is worse than no answer.',
    architecture: [
      'Router agent classifies the query',
      'Hybrid retrieval: BM25 + BGE-M3 dense embeddings',
      'Two-stage reranking',
      'Validation step checks the answer against the evidence',
      'FastAPI service on AWS, shipped with Docker and CI/CD',
    ],
    tradeoffs: [
      ['Hybrid over dense-only retrieval', 'Exact standard codes and terms match lexically through BM25; paraphrased questions match semantically through BGE-M3.'],
      ['Two-stage reranking', 'A cheap first pass keeps recall high; the second pass spends compute only on the shortlist.'],
      ['Validate before answering', 'Answers the retrieved evidence does not support are stopped before they reach the user.'],
    ],
    evaluation: ['A validation step checks every answer against the retrieved evidence before it is returned.'],
    metrics: [
      { value: '40K+', label: 'pages indexed' },
      { value: '2-stage', label: 'reranking' },
      { value: 'Hybrid', label: 'BM25 + BGE-M3' },
    ],
    stack: ['LangChain', 'BGE-M3', 'BM25', 'FastAPI', 'Docker', 'AWS'],
  },
  {
    id: 'upgrad',
    track: 'backend',
    kicker: 'Production backend · upGrad',
    title: 'Video-Transcript Search & Q&A Backend',
    oneLiner: 'The services, async job pipeline and observability behind a production search and natural-language Q&A product.',
    problem:
      'Learners needed to search inside lecture videos and ask questions about them. Transcript processing is slow and can fail, but the product had to stay responsive and available.',
    architecture: [
      'FastAPI services + REST APIs',
      'Async job pipeline: submitted → queued → running → completed / failed',
      'Containerized services on Kubernetes (AWS)',
      'Elasticsearch + Kibana observability',
      'Jenkins / GitHub Actions: test → build → deploy → validate',
    ],
    tradeoffs: [
      ['Async jobs over synchronous requests', 'Long transcript work runs in the background with explicit states, so the API stays fast and failures are visible.'],
      ['Centralized logs over per-service debugging', 'One place to search across services cut the time to notice and locate incidents.'],
      ['Automated release pipeline', 'Every release runs tests and a post-deploy validation step instead of manual checks.'],
    ],
    evaluation: ['Unit and integration tests in the release pipeline.', 'Owned production debugging and incident response.'],
    metrics: [
      { value: '10K+', label: 'requests / day' },
      { value: '~99.9%', label: 'uptime' },
      { value: '~50%', label: 'faster incident detection' },
      { value: '~30%', label: 'higher learner engagement' },
    ],
    stack: ['Python', 'FastAPI', 'Kubernetes', 'Docker', 'AWS', 'Elasticsearch', 'Kibana', 'Jenkins', 'GitHub Actions'],
  },
  {
    id: 'streamtide',
    track: 'backend',
    kicker: 'Distributed data processing',
    title: 'StreamTide: Distributed Stream Processing',
    oneLiner: 'A fault-tolerant pipeline over 660M+ records, with streaming algorithms implemented from scratch.',
    problem: 'Exact queries over hundreds of millions of streaming records are too slow and memory-hungry to answer interactively.',
    architecture: [
      'Kafka event ingestion',
      'PySpark on AWS EMR',
      'Bloom filter, DGIM and LSH, implemented from scratch',
      'SQL + Airflow for batch work and orchestration',
    ],
    tradeoffs: [
      ['Probabilistic structures over exact scans', 'Bloom filters, DGIM and LSH trade a bounded error for large savings in memory and query time.'],
      ['Kafka in front of Spark', 'Decouples ingestion from processing so each side can scale on its own.'],
    ],
    evaluation: ['Query latency measured before and after adding the streaming algorithms.'],
    metrics: [
      { value: '660M+', label: 'records processed' },
      { value: '50%', label: 'lower query latency' },
    ],
    stack: ['Python', 'C++', 'PySpark', 'Kafka', 'AWS EMR', 'SQL', 'Airflow'],
    code: 'https://github.com/Ramreddy2748/Data228_project',
  },
];

export const notes = [
  {
    tag: 'Evaluation',
    title: 'We caught our own target leakage',
    body: 'A Mistral-7B run on the debate project scored perfectly, and that was the warning sign. The inputs still contained gold_* label fields. We discarded the result and made the evaluator reject any dataset containing them.',
  },
  {
    tag: 'Models',
    title: 'Fine-tuning beat prompting in 6 minutes',
    body: 'Zero-shot Qwen2.5-1.5B scored ρ −0.05 on sector volatility. LoRA on 1,434 sector-months, 6 minutes on one A100, reached 0.775: ahead of gradient boosting (0.759) and a VIX baseline (0.595).',
  },
  {
    tag: 'Reliability',
    title: 'Observability halved incident detection',
    body: 'At upGrad, centralizing logs in Elasticsearch and Kibana gave one place to search across services. Time to detect incidents dropped by about half, on services handling 10K+ requests a day.',
  },
];

export const experience = [
  {
    role: 'Software Engineer, Backend & Infrastructure',
    org: 'upGrad',
    dates: 'Aug 2023 – Nov 2024',
    points: [
      'Built FastAPI services and an async job pipeline for video-transcript search and natural-language Q&A, lifting learner engagement ~30%.',
      'Ran containerized services on Kubernetes and AWS at 10K+ requests/day and ~99.9% uptime; Elasticsearch/Kibana observability cut incident detection ~50%.',
      'Automated releases with Jenkins and GitHub Actions and owned production debugging.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    org: 'Darwinbox',
    dates: 'Jan – Jul 2023',
    points: ['Built Java/Spring Boot services and tuned SQL for a high-volume enterprise HR platform.'],
  },
  {
    role: 'Team Lead, Cloudathon',
    org: 'San José State University',
    dates: '2026',
    points: ['Led 4 engineers to re-encrypt S3 objects with KMS and migrate Aurora to Graviton2 with zero-downtime failover.'],
  },
];

export const moreProjects: { title: string; note: string; track: Track; code?: string }[] = [
  { title: 'Multimodal Fall Detection', note: 'CNN pose estimation + LLM-as-a-Judge; −22% false positives across 1,000+ videos', track: 'ai' },
  { title: 'Grocify', note: 'React + FastAPI grocery platform; 100+ recommendations in under 200 ms', track: 'backend' },
  { title: 'Healthcare Cost Analytics', note: 'AWS Glue + Redshift pipeline over 50K+ ICU and cost records', track: 'backend', code: 'https://github.com/shra012/mimic-iv-datawarehouse' },
  { title: 'Airbnb Microservices', note: 'React, Express and MySQL services in Docker', track: 'backend', code: 'https://github.com/Ramreddy2748/Airbnb' },
];

export const skills = [
  ['Languages', 'Python, Java, C++, JavaScript, TypeScript, SQL'],
  ['Agents', 'LangGraph, LangChain, multi-agent systems, agentic RAG, hybrid retrieval, reranking, LLM-as-a-Judge, evals'],
  ['ML & Deep Learning', 'PyTorch, Hugging Face, LLM fine-tuning (LoRA/QLoRA), Transformers (BERT, FinBERT), CNNs, computer vision, BGE-M3, FAISS, MLflow'],
  ['Data Engineering', 'ETL/ELT pipelines, Spark/PySpark, Kafka, Airflow, AWS Glue, AWS EMR, Redshift, BigQuery'],
  ['Backend', 'FastAPI, Spring Boot, REST APIs, microservices, React, PostgreSQL, MySQL, MongoDB, Redis'],
  ['Infra', 'AWS, GCP, Docker, Kubernetes, Terraform, CI/CD (GitHub Actions, Jenkins)'],
];

export const education = [
  { school: 'San José State University', degree: 'M.S. Software Engineering, Applied Data Intelligence · GPA 3.89', dates: 'Jan 2025 – Dec 2026' },
  { school: 'Sreenidhi Institute of Science and Technology', degree: 'B.Tech, Computer Science', dates: '2019 – 2023' },
];
