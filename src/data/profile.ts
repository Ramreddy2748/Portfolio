// Single source of truth for the portfolio.
// The page sections and the "Ask my agent" console both read from here,
// so the agent can only answer with facts that also appear on the page.

export const profile = {
  name: 'Venkata Ramireddy Seelam',
  role: 'AI Agent Engineer',
  location: 'San Jose, CA',
  email: 'ramreddyseelam1@gmail.com',
  github: 'https://github.com/Ramreddy2748',
  linkedin: 'https://www.linkedin.com/in/venkata-ramireddy/',
  resume: '/Venkata_Ramireddy_Seelam_Resume.pdf',
};

export type Source = 'resume' | 'project' | 'experience' | 'skills' | 'education' | 'contact';

export interface KnowledgeChunk {
  id: string;
  source: Source;
  title: string;
  /** Text the retriever searches over. */
  text: string;
  /** The grounded answer returned when this chunk wins. */
  answer: string;
  /** Section on the page to cite. */
  anchor: string;
}

export const knowledgeBase: KnowledgeChunk[] = [
  {
    id: 'summary',
    source: 'resume',
    title: 'Profile summary',
    anchor: '#top',
    text: 'who is venkata about summary background introduction tell me yourself engineer years experience overview pitch',
    answer:
      'Venkata is a software engineer with 2+ years of production experience who now focuses on AI agents: agentic RAG, multi-agent orchestration and LLM evaluation. He has shipped Python/FastAPI services handling 10K+ daily requests at ~99.9% uptime, and is finishing an M.S. in Software Engineering (Applied Data Intelligence) at San José State University with a 3.89 GPA.',
  },
  {
    id: 'agentic-rag',
    source: 'project',
    title: 'Agentic RAG for Healthcare Accreditation',
    anchor: '#work',
    text: 'agentic rag retrieval augmented generation healthcare accreditation langchain bge-m3 embedding hybrid retrieval bm25 reranking rerank query routing router corpus page fastapi docker aws hallucination validation validator agent work',
    answer:
      'The Agentic RAG system answers questions over a 40K+ page healthcare-accreditation corpus. A router agent classifies each query, hybrid retrieval (BM25 + BGE-M3 dense embeddings) gathers candidates, and two-stage reranking orders them. A validation step checks the answer against the retrieved evidence before it is returned. It runs as a FastAPI service on AWS, shipped with Docker and CI/CD.',
  },
  {
    id: 'debate',
    source: 'project',
    title: 'Debate-Based Multi-Agent Financial Risk Analysis',
    anchor: '#work',
    text: 'multi agent multiagent debate adversarial financial finance risk analysis verdict finbert lora qlora fine tune qwen phi langgraph critic company orchestration argue capstone airflow volatility contradiction policy audit',
    answer:
      "Venkata's SJSU capstone (team of 4) scores financial risk for 519 S&P 500 and NASDAQ-100 companies. Four specialist agents (fundamental, market, sentiment, macro) each return an evidenced claim; a weighted critic and a LangGraph debate flag contradictions, allow up to two revision rounds and return a verdict with an 8-check evidence trail in 1.75 s. FinBERT reached 0.860 macro F1 on unseen companies, and LoRA lifted Qwen2.5-1.5B from ρ −0.05 to 0.775 on sector-volatility forecasting. Venkata built the critic and debate, the macro-agent LoRA fine-tuning, the FastAPI service and the Risk Console.",
  },
  {
    id: 'fall',
    source: 'project',
    title: 'Multimodal Fall Detection with LLM-as-a-Judge',
    anchor: '#more',
    text: 'multimodal fall detection llm judge computer vision pose estimation cnn video pytorch opencv false positive arbitration evaluation eval',
    answer:
      'The fall-detection pipeline combines CNN pose estimation and motion features with an LLM-as-a-Judge layer that arbitrates ambiguous cases. It cut false positives by 22% across 1,000+ video samples.',
  },
  {
    id: 'upgrad',
    source: 'experience',
    title: 'Software Engineer, upGrad (Aug 2023 – Nov 2024)',
    anchor: '#work',
    text: 'upgrad work experience job software engineer backend infrastructure fastapi async job processing queue video transcript search natural language q&a kubernetes aws elasticsearch kibana observability ci cd jenkins github actions production incident built',
    answer:
      'At upGrad (Aug 2023 – Nov 2024), Venkata built Python/FastAPI services and async job workflows (submitted → queued → running → completed/failed) for a production video-transcript search and natural-language Q&A system, lifting learner engagement by ~30%. He ran containerized services on Kubernetes/AWS at 10K+ daily requests and ~99.9% uptime, built Elasticsearch/Kibana observability that cut incident detection time by ~50%, and automated releases with Jenkins and GitHub Actions.',
  },
  {
    id: 'darwinbox',
    source: 'experience',
    title: 'Software Engineering Intern, Darwinbox (Jan – Jul 2023)',
    anchor: '#experience',
    text: 'darwinbox intern internship java spring boot sql rest api hr platform enterprise code review agile',
    answer:
      'As a Software Engineering Intern at Darwinbox (Jan – Jul 2023), Venkata built and optimized Java/Spring Boot backend services, tuning SQL queries and schemas to speed up REST APIs on a high-volume enterprise HR platform.',
  },
  {
    id: 'streamtide',
    source: 'project',
    title: 'StreamTide – Distributed Data Processing',
    anchor: '#work',
    text: 'streamtide distributed data processing pyspark spark kafka aws emr 660m record bloom filter dgim lsh latency big data',
    answer:
      'StreamTide is a fault-tolerant distributed pipeline that processes 660M+ records with PySpark, Kafka and AWS EMR. Venkata implemented Bloom Filters, DGIM and LSH from scratch, which cut query latency by 50%.',
  },
  {
    id: 'grocify',
    source: 'project',
    title: 'Grocify – Full-Stack Grocery Platform',
    anchor: '#more',
    text: 'grocify grocery full stack react typescript fastapi postgresql redis recommendation engine pantry frontend',
    answer:
      'Grocify is a full-stack grocery platform (React, TypeScript, FastAPI, PostgreSQL, Redis). Its recommendation engine generates 100+ personalized suggestions across 500+ pantry combinations in under 200 ms.',
  },
  {
    id: 'agent-skills',
    source: 'skills',
    title: 'Agent engineering stack',
    anchor: '#skills',
    text: 'skill stack tech technology tool agent framework langchain llm prompt engineering tool use function calling evaluation eval embedding faiss vector hugging face pytorch fine tuning lora',
    answer:
      'Agent stack: LLMs, LangChain, LangGraph, multi-agent orchestration, RAG (hybrid retrieval, BGE-M3, FAISS, reranking), LLM-as-a-Judge and model evaluation, and fine-tuning with LoRA/QLoRA on PyTorch and Hugging Face. Production stack: Python, TypeScript, FastAPI, React, PostgreSQL, Redis, Kafka, Docker, Kubernetes, AWS and CI/CD.',
  },
  {
    id: 'languages',
    source: 'skills',
    title: 'Languages & backend',
    anchor: '#skills',
    text: 'programming language python java c++ javascript typescript sql backend spring boot node microservice system design',
    answer:
      'Languages: Python, Java, C++, JavaScript, TypeScript and SQL. Backend: FastAPI, Spring Boot, Node.js, REST APIs, microservices and system design.',
  },
  {
    id: 'education',
    source: 'education',
    title: 'Education',
    anchor: '#education',
    text: 'education degree university school master ms sjsu san jose state gpa graduate graduation btech bachelor sreenidhi study student',
    answer:
      'Venkata is completing an M.S. in Software Engineering (Applied Data Intelligence) at San José State University (Jan 2025 – Dec 2026, GPA 3.89/4.0). He also holds a B.Tech in Computer Science from Sreenidhi Institute of Science and Technology, Hyderabad (2019 – 2023).',
  },
  {
    id: 'cloudathon',
    source: 'resume',
    title: 'Cloudathon 2026 – Team lead',
    anchor: '#experience',
    text: 'leadership lead hackathon cloudathon team led aws kms s3 encryption aurora graviton migration zero downtime',
    answer:
      'At SJSU Cloudathon 2026, Venkata led a team of 4 that re-encrypted hundreds of S3 objects with AWS KMS and migrated an Aurora database to Graviton2 with zero-downtime failover.',
  },
  {
    id: 'production',
    source: 'resume',
    title: 'Production reliability for agents',
    anchor: '#top',
    text: 'why should need hire pick value bring stand out production reliability reliable scale deploy deployment uptime observability monitoring testing agent role difference strength strong fit',
    answer:
      'Most agent demos break in production. Venkata has run production systems: async job queues, Kubernetes deployments at ~99.9% uptime, observability that halved incident detection time, and CI/CD with tests. He brings the same discipline to agents: routing, grounding, evaluation and guardrails, so their behavior can be measured and trusted.',
  },
  {
    id: 'contact',
    source: 'contact',
    title: 'Contact & availability',
    anchor: '#contact',
    text: 'contact email reach hire hiring available availability open work job opportunity linkedin github resume location relocate',
    answer:
      'Venkata is open to full-time AI Agent, AI Engineer and Software Engineer roles after graduating in Dec 2026. He is based in San Jose, CA. Email ramreddyseelam1@gmail.com, or use the links at the bottom of the page.',
  },
];

export const suggestedQuestions = [
  'How does your agentic RAG system work?',
  'What did you build at upGrad?',
  'Tell me about the multi-agent debate project',
  'What is your agent stack?',
  'Why hire you for an agent role?',
  'Are you open to work?',
];
