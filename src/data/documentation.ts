import { catalog, infrastructure } from '@/data/projects';

export const guides = [
  { id: 'overview', title: 'What is Ops Universe?', intro: 'An open-source ecosystem for building reliable, observable, secure and governable AI applications and agents.', sections: [
    ['The problem', 'Connecting a model is only the beginning. Production AI also needs retrieval, evaluation, authorization, execution boundaries, observability and cost controls. Rebuilding these capabilities for every application creates duplication.'],
    ['Our approach', 'Ops Universe develops modular engineering components with bounded contracts, reproducible evidence, secure defaults and vendor independence. Adopt individual products or combine them as their integration maturity permits.'],
    ['What we are implementing', 'The canonical catalog covers 51 products in eight domains, spanning the AI lifecycle from data and models through execution, security, quality and delivery. Shared standards, tooling and UI support the ecosystem.'],
    ['Market positioning', 'Ops Universe is an AI engineering platform, not a model or a replacement for every agent framework. It aims to complement tools such as LangGraph, LlamaIndex, OpenTelemetry and existing deployment systems.'],
    ['Maturity and availability', 'A scaffold is not a production release. Scoped engineering acceptance is distinct from cross-product interoperability, operational readiness, public availability and enterprise adoption. Consult each product’s evidence and non-goals.']
  ] },
  { id: 'architecture', title: 'Ecosystem architecture', intro: 'A modular engineering foundation between business applications and underlying models, data and infrastructure.', sections: [
    ['Application layer', 'Enterprise copilots, assistants and autonomous workflows own business logic and user experience.'],
    ['Engineering layer', 'Core AI engineering handles retrieval, evaluation and workflows; execution components constrain actions; context components manage knowledge; security components govern authority; quality and delivery components verify and operate the system.'],
    ['Infrastructure layer', 'Models, databases, cloud or local runtimes and external services remain replaceable behind explicit interfaces where supported.'],
    ['Design principles', 'Prefer deterministic authorization, least privilege, explicit approvals, bounded execution and evidence-based release gates. Model output must not grant authority.']
  ] },
  { id: 'developers', title: 'Benefits for AI developers', intro: 'Focus on business logic rather than repeatedly implementing AI infrastructure.', sections: [
    ['Faster development', 'Reuse evaluated components for retrieval, tool invocation, orchestration and memory instead of starting from scratch.'],
    ['Reliability and debugging', 'Use evaluations and regression checks to catch quality problems, and traces to diagnose execution.'],
    ['Modular adoption', 'Choose only the components you need, with explicit contracts and provider independence as design goals.'],
    ['Cost and learning', 'Budget signals and bounded execution can support cost management. Open source provides practical examples of AI engineering, harness engineering and production practices.'],
    ['Getting started', 'Choose a business problem, inspect the relevant product scope and repository instructions, run its documented examples and tests, then validate compatibility before integrating.']
  ] },
  { id: 'organisations', title: 'Benefits for organisations', intro: 'Build shared engineering capabilities instead of duplicating controls across AI teams.', sections: [
    ['Delivery efficiency', 'Common interfaces and reusable components can reduce repeated work and help teams deliver faster.'],
    ['Governance and security', 'Shared policies, identity boundaries, approval evidence and privacy controls can support consistent oversight.'],
    ['Auditability and quality', 'Traceable decisions, evaluation gates and reproducible tests support investigation and regression prevention.'],
    ['Economics and scale', 'Usage metering, budget signals and infrastructure flexibility can help control operating costs as adoption grows.'],
    ['Adoption requirements', 'Validate integration, security, performance, operational ownership and applicable compliance requirements before production use. Benefits are intended outcomes, not measured customer results.']
  ] },
  {
    "id": "real-world-ai-applications",
    "title": "Real-world AI applications",
    "intro": "Practical application patterns across industries. These are illustrative architectures for real business problems, not claims that Ops Universe has been deployed by named customers or that cross-product integration is verified.",
    "sections": [
      [
        "Customer support and IT helpdesk",
        "Retrieve current help articles with ragOps, assemble authorized context with contextOps, evaluate grounded answers with evalOps, and trace tool calls with traceOps. Use guardOps and humanOps for sensitive requests and escalation. Success measures: grounded-answer accuracy, escalation quality and response latency."
      ],
      [
        "Finance and accounts payable",
        "Use documentOps to normalize invoices, dataOps to validate fields and workflowOps to coordinate duplicate detection and exception review. policyOps and identityOps constrain approval authority; auditOps records evidence. Success measures: extraction accuracy, duplicate detection and review turnaround. No autonomous payment authorization is assumed."
      ],
      [
        "Healthcare administration",
        "Use documentOps to process administrative forms, privacyOps to classify and redact sensitive information, ragOps to retrieve approved administrative guidance, and humanOps for exceptions. Success measures: field accuracy, privacy-control tests and review completeness. This is not clinical diagnosis or treatment guidance."
      ],
      [
        "Software engineering and IT operations",
        "Use codeOps for proposed changes, sandboxOps for isolated execution, testOps for reproducible tests, supplyChainOps for dependency evidence, and deployOps for rollout plans. Success measures: regression pass rate, reproducibility and rollback readiness. Production changes require appropriate authorization."
      ],
      [
        "Manufacturing and logistics",
        "Use multimodalOps for typed inspection inputs, edgeOps for device rollout plans, simulationOps for fictional disruption scenarios, and traceOps for diagnostics. Success measures: inspection quality, latency, resource limits and recovery behavior. Physical actions remain outside unverified execution authority."
      ],
      [
        "Education and research",
        "Use memoryOps for scoped learning preferences, promptOps for versioned instructional templates, ragOps for cited source retrieval, and evalOps for explanation quality. Success measures: citation accuracy, factual consistency and learner feedback; avoid treating generated assessment as authoritative without review."
      ],
      [
        "Travel and commerce",
        "Use agentOps and workflowOps for research and planning, connectorOps for scoped service interfaces, costOps for usage budgets, and guardOps for confirmation gates before reservations or purchases. Success measures: itinerary validity, duplicate-action prevention and approval integrity."
      ],
      [
        "How to validate an application",
        "Start with synthetic fixtures and documented product contracts. Verify interoperability, authorization, privacy and performance before connecting live systems. Record measured outcomes; do not present these scenarios as existing deployments."
      ]
    ]
  },
  { id: 'maturity', title: 'Maturity and roadmap', intro: 'Engineering acceptance is based on evidence, not repository counts or green CI alone.', sections: [
    ['Scaffolded', 'Foundational structure exists; do not infer functional completeness.'],
    ['Functional and scoped acceptance', 'Implemented behavior is tested against documented boundaries. Verified scoped complete does not mean production ready.'],
    ['Integration and production readiness', 'Demonstrate interoperability, performance, operational reliability, security and explicit release authorization.'],
    ['Long-term vision', 'Enable developers to build AI applications faster and organisations to operate them reliably, securely and economically. Measure success with real adoption and validated outcomes.']
  ] }
];

export const examples: Record<string,string> = {
  "evalops": "Customer support: evaluate answer correctness, grounded citations and escalation decisions against a reviewed set of support tickets before changing models.",
  "guardops": "Travel booking assistant: reject a reservation or cancellation that lacks explicit user approval, even when requested by the model.",
  "ragops": "IT helpdesk assistant: retrieve current troubleshooting runbooks and cite the relevant passages rather than inventing instructions.",
  "traceops": "Insurance claims assistant: trace document extraction, retrieval and model calls to identify the cause of an incorrect draft summary.",
  "mcpops": "IT operations assistant: inventory approved incident-management tools and validate ticket-creation arguments before invocation.",
  "workflowops": "Invoice processing assistant: checkpoint extraction, duplicate detection and review so a failed step can be retried without duplicating records.",
  "dataops": "Fraud investigation assistant: profile anonymized transaction datasets and detect overlap between training and evaluation splits.",
  "agentops": "Travel research agent: track a multi-step itinerary research task from initiation through cancellation or completion.",
  "harnessops": "Research assistant: enforce explicit token, time and tool-call budgets while collecting evidence for a report.",
  "sandboxops": "Data analysis assistant: execute a generated CSV analysis script within approved filesystem and resource limits.",
  "a2aops": "Logistics planning: delegate delivery-delay analysis from a dispatch agent to a weather-information agent through a scoped request envelope.",
  "browserops": "Accessibility assistant: inspect an authorized public website in a bounded browser session and retain evidence of observed issues.",
  "skillops": "Legal research assistant: discover a versioned citation-checking skill with declared input and output contracts.",
  "humanops": "Insurance claims processing: queue an ambiguous extraction or proposed exception for review by an authorized claims specialist.",
  "contextops": "Customer support assistant: assemble the relevant conversation, account permissions and current help articles within a bounded context.",
  "memoryops": "Personal tutoring assistant: retrieve a learner’s authorized lesson preferences and expire obsolete records without mixing accounts.",
  "promptops": "Multilingual support assistant: version a response template and render validated language and tone variables.",
  "knowledgeops": "Scientific literature assistant: represent relationships among publications, authors and research concepts with source lineage.",
  "vectorops": "Enterprise search assistant: retrieve semantically similar internal documents while applying team and access-scope filters.",
  "documentops": "Accounts payable assistant: normalize invoices into text and layout information for downstream extraction and review.",
  "modelops": "Multilingual contact center: select a model that meets language, modality and data-handling constraints.",
  "inferenceops": "Retail demand forecasting assistant: describe batched inference requests and monitor serving health before accepting results.",
  "finetuneops": "Document classification: record approved training dataset provenance, job configuration and resulting model artifacts.",
  "localops": "Offline transcription assistant: select a local runtime compatible with a laptop’s memory and compute resources.",
  "edgeops": "Manufacturing inspection: plan a versioned vision-model rollout and rollback for intermittently connected factory devices.",
  "gpuops": "Image analysis service: describe accelerator inventory and workload quotas before scheduling inference jobs.",
  "cacheops": "Public information assistant: reuse permitted retrieval results with version-aware invalidation and isolated tenant keys.",
  "securityops": "Financial research assistant: document threats, trust boundaries and controls for external market-data integrations.",
  "policyops": "Expense management assistant: version rules defining which reimbursements require human review.",
  "identityops": "Enterprise HR assistant: associate a personnel-record lookup with a verified principal and delegated permission scope.",
  "privacyops": "Healthcare administration assistant: classify and redact sensitive personal information before approved retention.",
  "auditops": "Banking operations assistant: export integrity-aware evidence of reviewed account-service requests and their authorization.",
  "riskops": "Loan application assistant: record risk classifications and human decision evidence without delegating lending authority to the model.",
  "redteamops": "Customer support assistant: run authorized prompt-injection and data-isolation tests against fictional tickets.",
  "supplychainops": "Enterprise coding assistant: verify dependency provenance, software bills of materials and artifact integrity.",
  "testops": "Travel assistant: reproduce a failed itinerary-planning workflow with deterministic API fixtures.",
  "benchmarkops": "Enterprise search assistant: compare retrieval relevance, latency and resource consumption on repeatable queries.",
  "feedbackops": "Language learning assistant: categorize instructor corrections to generated explanations for review.",
  "learningops": "Customer support assistant: propose response-template improvements from reviewed feedback and require regression evaluation before promotion.",
  "simulationops": "Emergency logistics planning: replay fictional disruption scenarios without dispatching real resources.",
  "syntheticops": "Document extraction: generate fictional receipts with known fields and edge cases for reproducible evaluation.",
  "gatewayops": "Contact center assistant: describe model endpoint routing by approved region, capability and service-health constraints.",
  "deployops": "Enterprise search assistant: plan staged rollout and rollback of a reviewed retrieval configuration.",
  "costops": "Research assistant: estimate usage costs for a batch of document summaries and flag a configured budget threshold.",
  "paymentops": "Commerce assistant: model a checkout payment intent and reconcile sandbox transaction evidence without granting live payment authority.",
  "registryops": "Document classification: track versions and provenance of reviewed model and evaluation artifacts.",
  "marketplaceops": "Enterprise AI platform: discover compatible document processing components using publisher and compatibility metadata.",
  "connectorops": "IT helpdesk assistant: define a scoped adapter to an incident-management service with validated request and response schemas.",
  "codeops": "Software maintenance assistant: propose a bug fix, capture automated test evidence and hand it to a human reviewer.",
  "voiceops": "Contact center assistant: define speech input, output and consent-aware session boundaries for a voice interaction.",
  "multimodalops": "Manufacturing inspection assistant: combine equipment images, written maintenance notes and audio observations through typed inputs."
};

export const additionalProjects = [{"name":"automationOps","title":"Recurring automation and deterministic scheduling","summary":"Reduce unnecessary model calls by separating scheduled execution and deterministic tasks from model-assisted decisions. Verify the repository’s actual scheduler and adapters before use."},{"name":"blogOps","title":"Editorial automation","summary":"Coordinate article preparation, validation and publishing workflows. Use reviewed sources and explicit publication controls; do not infer autonomous publishing readiness."}];

export const docsPaths = ['/docs', ...guides.filter(g => g.id !== 'overview').map(g => '/docs/' + g.id), ...catalog.products.map(p => '/docs/products/' + p.id), ...infrastructure.map(p => '/docs/infrastructure/' + p.name), ...additionalProjects.map(p => '/docs/' + p.name)];
