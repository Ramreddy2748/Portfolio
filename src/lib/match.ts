// Job-description fit check. Runs in the browser; the pasted text is never sent anywhere.
// Each skill maps to evidence already on the page. Skills I don't have are reported as gaps.

export type Strength = 'production' | 'project' | 'skill';

interface Skill {
  label: string;
  re: RegExp;
  strength: Strength;
  evidence: string;
  source: string;
  anchor: string;
}

const UPGRAD = { source: 'upGrad', anchor: '#work' };
const DARWINBOX = { source: 'Darwinbox', anchor: '#experience' };
const DEBATE = { source: 'Debate capstone', anchor: '#work' };
const RAG = { source: 'Agentic RAG', anchor: '#work' };
const STREAMTIDE = { source: 'StreamTide', anchor: '#work' };
const FALL = { source: 'Fall Detection', anchor: '#more' };
const GROCIFY = { source: 'Grocify', anchor: '#more' };
const AIRBNB = { source: 'Airbnb Microservices', anchor: '#more' };
const HEALTH = { source: 'Healthcare Cost Analytics', anchor: '#more' };
const CLOUDATHON = { source: 'Cloudathon', anchor: '#experience' };
const SKILLS = { source: 'Skills', anchor: '#skills' };

const prod = (label: string, re: RegExp, evidence: string, at = UPGRAD): Skill => ({ label, re, evidence, strength: 'production', ...at });
const proj = (label: string, re: RegExp, evidence: string, at: { source: string; anchor: string }): Skill => ({ label, re, evidence, strength: 'project', ...at });
const listed = (label: string, re: RegExp, evidence: string): Skill => ({ label, re, evidence, strength: 'skill', ...SKILLS });

const SKILL_MAP: Skill[] = [
  // Shipped in production
  prod('Python', /\bpython\b/i, 'Python/FastAPI services at 10K+ requests/day'),
  prod('FastAPI', /\bfast ?api\b/i, 'Production FastAPI services; 16-route API on the capstone'),
  prod('REST APIs', /\brest(ful)?\b|\bapis?\b/i, 'REST APIs at upGrad and Darwinbox'),
  prod('Backend services', /\bback-?end\b/i, 'Backend & infrastructure engineer at upGrad'),
  prod('Microservices', /\bmicro-?services?\b/i, 'Containerized services on Kubernetes; Airbnb microservices project'),
  prod('Kubernetes', /\bkubernetes\b|\bk8s\b/i, 'Ran services on Kubernetes at ~99.9% uptime'),
  prod('Docker', /\bdocker\b|\bcontaineri[sz]/i, 'Containerized production services'),
  prod('AWS', /\baws\b|amazon web services/i, 'Kubernetes on AWS at upGrad; EMR for StreamTide; KMS and Aurora at Cloudathon'),
  prod('CI/CD', /\bci ?\/ ?cd\b|continuous (integration|delivery|deployment)/i, 'Automated test → build → deploy → validate releases'),
  prod('Jenkins', /\bjenkins\b/i, 'Release pipelines in Jenkins'),
  prod('GitHub Actions', /github actions/i, 'Release pipelines in GitHub Actions'),
  prod('Elasticsearch / Kibana', /elasticsearch|kibana|\belk\b/i, 'Centralized logs in Elasticsearch and Kibana'),
  prod('Observability', /observability|monitoring|alerting|\blogging\b/i, 'Observability that cut incident detection ~50%'),
  prod('Async jobs & queues', /\basync(hronous)?\b|\bqueues?\b|background jobs?|job processing/i, 'Job pipeline: submitted → queued → running → completed / failed'),
  prod('Reliability & scale', /reliab|uptime|\bsla\b|high[- ]availability|scalab/i, '~99.9% uptime at 10K+ requests/day'),
  prod('Incident response', /incident|on-?call|production (support|debugging|issues)/i, 'Owned production debugging and incident response'),
  prod('Testing', /unit tests?|integration tests?|\btesting\b|test automation/i, 'Unit and integration tests in the release pipeline'),
  prod('Search', /\bsearch\b|information retrieval/i, 'Video-transcript search in production; hybrid retrieval in Agentic RAG'),
  prod('Java', /\bjava\b/i, 'Java/Spring Boot services on an enterprise HR platform', DARWINBOX),
  prod('Spring Boot', /spring ?boot|spring framework/i, 'Spring Boot backend services', DARWINBOX),
  prod('SQL', /\bsql\b/i, 'Tuned SQL queries and schemas to speed up REST APIs', DARWINBOX),

  // Built in projects
  proj('LLMs', /\bllms?\b|large language models?|generative ai|\bgen ?ai\b/i, 'Multi-agent debate system, agentic RAG, LLM-as-a-Judge', DEBATE),
  proj('AI agents', /\bagent(s|ic)?\b|multi-?agent/i, '4 specialist agents + critic scoring 519 companies', DEBATE),
  proj('LangGraph', /langgraph/i, 'Debate state machine: collect → critique → revise → synthesize', DEBATE),
  proj('LangChain', /langchain/i, 'Agentic RAG pipeline over 40K+ pages', RAG),
  proj('RAG', /\brag\b|retrieval[- ]augmented/i, 'Router, hybrid BM25 + BGE-M3 retrieval, reranking, validation', RAG),
  proj('Embeddings & vector search', /embedding|vector (search|database|db|store)|semantic search|\bfaiss\b/i, 'BGE-M3 dense embeddings in hybrid retrieval', RAG),
  proj('Reranking', /re-?rank/i, 'Two-stage reranking over a 40K+ page corpus', RAG),
  proj('Fine-tuning', /fine-?tun|\blora\b|\bqlora\b|\bpeft\b/i, 'LoRA lifted Qwen2.5-1.5B from ρ −0.05 to 0.775', DEBATE),
  proj('Model evaluation', /\bevals?\b|evaluation|benchmark/i, 'FinBERT 0.860 macro F1 on unseen companies; 40-case eval on this site', DEBATE),
  proj('LLM-as-a-Judge', /llm[- ]as[- ]a[- ]judge|llm judge/i, 'Judge layer cut false positives 22% over 1,000+ videos', FALL),
  proj('NLP & Transformers', /\bnlp\b|natural language|transformers?\b|\bbert\b|hugging ?face/i, 'FinBERT fundamental agent; natural-language Q&A at upGrad', DEBATE),
  proj('Machine learning', /machine learning|\bml\b|deep learning/i, 'LoRA models, FinBERT, CNN pose estimation', DEBATE),
  proj('PyTorch', /pytorch/i, 'Fine-tuning and CNN models in PyTorch', DEBATE),
  proj('Computer vision', /computer vision|\bcnns?\b|pose estimation/i, 'CNN pose estimation + motion features', FALL),
  proj('Kafka', /\bkafka\b/i, 'Kafka ingestion in front of Spark', STREAMTIDE),
  proj('Spark', /\b(py)?spark\b/i, 'PySpark on AWS EMR over 660M+ records', STREAMTIDE),
  proj('Distributed systems', /distributed (systems?|computing|processing)/i, 'Fault-tolerant pipeline over 660M+ records', STREAMTIDE),
  proj('Algorithms', /algorithms|data structures/i, 'Bloom filter, DGIM and LSH implemented from scratch', STREAMTIDE),
  proj('C++', /c\+\+/i, 'Streaming algorithms in StreamTide', STREAMTIDE),
  proj('Airflow', /airflow/i, '6 Airflow DAGs for the Bronze → Silver → Gold pipeline', DEBATE),
  proj('Data pipelines / ETL', /\betl\b|\belt\b|data pipelines?|data engineering/i, 'AWS Glue + Redshift pipeline over 50K+ records', HEALTH),
  proj('Redshift', /redshift/i, 'Warehouse for the healthcare cost pipeline', HEALTH),
  proj('AWS Glue', /aws glue/i, 'ETL jobs for the healthcare cost pipeline', HEALTH),
  proj('GCP', /\bgcp\b|google cloud/i, 'Capstone ran across AWS and GCP', DEBATE),
  proj('PostgreSQL', /postgres/i, 'Grocify data layer', GROCIFY),
  proj('Redis', /\bredis\b/i, 'Grocify: 100+ recommendations in under 200 ms', GROCIFY),
  proj('MySQL', /mysql/i, 'Airbnb microservices data layer', AIRBNB),
  proj('React', /\breact(\.?js)?\b/i, 'Grocify, the Risk Console and this site', GROCIFY),
  proj('TypeScript', /typescript/i, 'Grocify and this site', GROCIFY),
  proj('JavaScript / Node.js', /javascript|\bnode(\.?js)?\b|\bexpress(\.?js)?\b/i, 'Express services in the Airbnb project', AIRBNB),
  proj('Full-stack', /full[- ]?stack/i, 'React + FastAPI grocery platform', GROCIFY),
  proj('Leadership', /leadership|mentor|team lead/i, 'Led 4 engineers through a zero-downtime Aurora migration', CLOUDATHON),
  proj('Finance', /financ|fintech/i, 'Risk scoring for 519 S&P 500 and NASDAQ-100 companies', DEBATE),
  proj('Healthcare', /health ?care|clinical|medical/i, 'Accreditation RAG and ICU cost analytics', RAG),

  // Listed skills without a showcase project
  listed('Terraform / IaC', /terraform|infrastructure as code|\biac\b/i, 'Listed in infrastructure skills'),
  listed('MongoDB', /mongo/i, 'Listed in backend skills'),
  listed('NoSQL', /nosql/i, 'MongoDB and Redis'),
  listed('BigQuery', /bigquery/i, 'Listed in data-engineering skills'),
  listed('MLflow', /mlflow|mlops/i, 'Listed in ML skills'),
  listed('System design', /system design/i, 'Listed in backend skills'),
  listed('Prompt engineering', /prompt(ing| engineering)/i, 'Part of the agent stack'),
];

// Common requirements I can't back with evidence. Shown honestly as gaps.
const GAPS: [string, RegExp][] = [
  ['Go', /\bgolang\b|\bGo\b(?!-)/],
  ['Rust', /\brust\b/i],
  ['Kotlin', /\bkotlin\b/i],
  ['Swift', /\bSwift\b/],
  ['Scala', /\bscala\b/i],
  ['Ruby / Rails', /\bRuby\b|\brails\b/],
  ['PHP', /\bphp\b/i],
  ['C# / .NET', /c#|\.net\b/i],
  ['Azure', /\bazure\b/i],
  ['GraphQL', /graphql/i],
  ['gRPC', /\bgrpc\b/i],
  ['Snowflake', /snowflake/i],
  ['dbt', /\bdbt\b/i],
  ['Flink', /\bflink\b/i],
  ['Hadoop', /hadoop/i],
  ['Cassandra', /cassandra/i],
  ['DynamoDB', /dynamo ?db/i],
  ['TensorFlow', /tensorflow/i],
  ['Angular', /angular/i],
  ['Vue', /\bvue(\.?js)?\b/i],
  ['iOS', /\bios\b/i],
  ['Android', /\bandroid\b/i],
  ['Tableau', /tableau/i],
  ['Power BI', /power ?bi/i],
];

export interface Match {
  label: string;
  strength: Strength;
  evidence: string;
  source: string;
  anchor: string;
}

export interface MatchResult {
  matches: Match[];
  gaps: string[];
  coverage: number;
}

export const MAX_JD_LENGTH = 8000;

export function matchJob(text: string): MatchResult {
  const jd = text.slice(0, MAX_JD_LENGTH);
  const matches = SKILL_MAP.filter((s) => s.re.test(jd)).map(({ label, strength, evidence, source, anchor }) => ({
    label,
    strength,
    evidence,
    source,
    anchor,
  }));
  const gaps = GAPS.filter(([, re]) => re.test(jd)).map(([label]) => label);
  const total = matches.length + gaps.length;
  return { matches, gaps, coverage: total ? matches.length / total : 0 };
}

export const SAMPLE_JD = `Software Engineer, AI Platform

We're hiring an engineer to build and run the backend for our LLM products.

What you'll do
- Design and ship backend services and REST APIs in Python or Go
- Build RAG pipelines and AI agents, with evaluation for every release
- Deploy and operate services on AWS with Docker and Kubernetes
- Own CI/CD, observability and on-call for production systems

Nice to have
- Kafka, Spark or other distributed data tools
- PostgreSQL and Redis
- Terraform, GraphQL`;
