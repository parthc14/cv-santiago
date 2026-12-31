PARTH CHITRODA
AI & Backend Engineer | Distributed Systems | Microservices
Seattle, WA - parthchitroda@gmail.com - linkedin.com/in/parth-chitroda - ctrlaltparth.tech
CAREER SUMMARY
Software Engineer with 5+ years of experience designing, building, and shipping scalable microservices and AI-powered automation using Java, Spring
Boot, Kafka, and Python. Skilled in test-driven development, CI/CD pipelines, and cloud platforms including AWS and Azure. Hands-on with PostgreSQL,
ElastiCache, Docker, Kubernetes, event-driven architectures, and LLM-driven tooling.
WORK EXPERIENCE
AMAZON WW GROCERY Seattle, WA
Software Dev. Engineer II Oct 2023 – Present
AI Ticket Auto-Investigator
- Designed and built an event-driven AI ticket investigator on AWS infrastructure that picks up operational tickets, pulls production evidence, and posts
ranked root-cause findings at ~$0.30 per ticket.
- Cut first-pass investigation from 30-60 minutes to about 60 seconds per ticket, recovering ~7 hours of engineering time per on-call rotation. Leading a
developer and driving adoption across 3 teams.
- Wired the investigation flow as a LangGraph state machine: deterministic nodes handle classification, OCR, and PII redaction before handing off to
a bounded Bedrock Claude tool-use loop with schema-validated output. Sev-2+ tickets trigger a Slack notification so the on-call engineer can review
findings before anything reaches the customer.
- Evaluated root-cause accuracy against a 136-ticket labeled golden set, improving precision from 62% to 89% through iterative prompt tuning and RAG
retrieval over a curated S3 knowledge base of runbooks and past incident patterns.
Barcode Linked to Multiple ASINs
- Drove design and implementation across 3 partner teams, mentoring 5+ junior engineers to build a system that automatically transfers on-hand inventory
from a discontinued product to its replacement across 600+ stores, projected to save $1.55M annually.
- Built an event-driven pipeline using AWS SNS and SQS to ingest catalog merge signals and DynamoDB to track each merge through completion,
cutting reconciliation from thousands of hours to under 24 hours.
- Ran a scheduled AWS Batch job that re-checks inventory on a cadence and moves stock until it fully clears, using S3 snapshots for lookups and
DynamoDB TTL for automatic cleanup.
Omnichannel Store Inventory Accounting
- Implemented the design that brought SOP changes to enable real-time unit-level tracking of previously untracked customer-facing shelf stock, driving
approximately $1M of unaccounted inventory across 15 planned US sites into accurate financial reporting.
- Designed the inventory-accounting foundation for a new store format that unifies in-store retail and online fulfillment, recording every inventory
movement across 15+ associate tools into the Amazon financial ledger.
- Designed the online-availability model that reserves a portion of shelf stock for walk-in customers, preventing the store from overselling online what in-
store shoppers are actively buying.
Grocery Identification Microservice
- Designed a near real-time event processing layer consuming 10K-100K inventory updates/day using Kafka-style queue-based messaging to distinguish
grocery items from Amazon Core Inventory.
- Built scalable queue-based infrastructure using serverless compute to deliver reliable processing and retries, enabling 6+ dependent services to
consume grocery only events with zero code changes.
- Led a team of 3 engineers through system design reviews, implementation, automated testing, deployment, monitoring, and production support.
AMAZON PHYSICAL STORES Seattle, WA
SDE to SDE II Jul 2021 – Oct 2023
Tool Modernization & Performance
- Led migration of 3+ tools from AngularJS to React, designing incremental rollout with feature flags and automated test strategies for safe, reversible
deployments.
- Optimized application performance by 49% through profiling and dependency optimization, saving $68 per user; saved $63K/month through workflow
automation.
EDUCATION
UNIVERSITY OF FLORIDA Gainesville, FL
M.S., Computer and Information Sciences Aug 2019 – May 2021
SKILLS
TECH STACK
Languages: Java, Kotlin, Python, JavaScript, TypeScript, SQL
Backend: Spring Boot, Kafka, RESTful APIs, Microservices, Event-Driven, Distributed Systems, Reliability, ElastiCache
Cloud & Infra: AWS, Azure, Lambda, API Gateway, SQS, SageMaker, EC2, S3, DynamoDB, MySQL, PostgreSQL, Docker, Kubernetes
AI/ML: Amazon Bedrock, Claude, LangGraph, RAG, Guardrails, LLM Integration, Prompt Engineering
Practices: CI/CD, Jenkins, GitHub, TDD, Code Reviews, Agile/XP
