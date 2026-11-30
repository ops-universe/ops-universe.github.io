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
  { id: 'supplier-onboarding', title: 'Use case: Supplier onboarding', intro: 'An illustrative enterprise copilot for catalog mapping and missing SKU attributes; not a claim of a deployed Ops Universe integration.', sections: [
    ['1. Ingest supplier data', 'dataOps profiles incoming catalogues; documentOps can normalize documents within its supported scope.'],
    ['2. Retrieve distributor requirements', 'ragOps retrieves relevant rules and evidence; contextOps can assemble bounded context.'],
    ['3. Propose attribute mappings', 'workflowOps coordinates tasks and mcpOps governs tool invocation. A model proposes mappings and missing attributes.'],
    ['4. Verify and approve', 'evalOps evaluates suggestions; guardOps and policyOps check permitted actions; humanOps and identityOps support review and authorization boundaries.'],
    ['5. Submit and observe', 'connectorOps defines integration boundaries; traceOps, auditOps and costOps support evidence and usage monitoring. Only approved actions should reach enterprise systems.'],
    ['Other use cases', 'The same architectural pattern can be adapted to procurement, customer support, finance and HR after domain-specific validation.']
  ] },
  { id: 'maturity', title: 'Maturity and roadmap', intro: 'Engineering acceptance is based on evidence, not repository counts or green CI alone.', sections: [
    ['Scaffolded', 'Foundational structure exists; do not infer functional completeness.'],
    ['Functional and scoped acceptance', 'Implemented behavior is tested against documented boundaries. Verified scoped complete does not mean production ready.'],
    ['Integration and production readiness', 'Demonstrate interoperability, performance, operational reliability, security and explicit release authorization.'],
    ['Long-term vision', 'Enable developers to build AI applications faster and organisations to operate them reliably, securely and economically. Measure success with real adoption and validated outcomes.']
  ] }
];

export const examples: Record<string,string> = {
 evalops:'Score proposed SKU mappings against a reviewed reference dataset before accepting a model change.',
 guardops:'Reject an unapproved catalogue write even if the model requests it.',
 ragops:'Retrieve distributor validation rules and attach source citations.',
 traceops:'Inspect spans for retrieval, mapping and validation to diagnose a failed onboarding run.',
 mcpops:'Inventory allowed supplier-system tools and check invocation arguments.',
 workflowops:'Checkpoint ingestion, mapping and validation steps so a failed step can be retried.',
 dataops:'Detect malformed SKU records and leakage between evaluation dataset splits.',
 agentops:'Track a supplier onboarding task from creation through cancellation or completion.',
 harnessops:'Run an agent inside an explicit token, time and action budget.',
 sandboxops:'Constrain a catalogue transformation script to approved files and resources.',
 a2aops:'Delegate a validation task using an explicit inter-agent request envelope.',
 browserops:'Inspect a supplier portal within a bounded browser session and retain action evidence.',
 skillops:'Discover a versioned catalogue-normalization skill with declared inputs.',
 humanops:'Queue an ambiguous attribute mapping for a human reviewer.',
 contextops:'Fit product facts and distributor rules into a bounded context with provenance.',
 memoryops:'Retrieve scoped supplier preferences without leaking another tenant’s records.',
 promptops:'Version a mapping prompt and render validated variables.',
 knowledgeops:'Represent relationships between supplier products and distributor categories.',
 vectorops:'Search product descriptions with similarity and tenant metadata filters.',
 documentops:'Normalize a supplier PDF into structured text and layout information.',
 modelops:'Select an eligible model based on supported capabilities and constraints.',
 inferenceops:'Describe a batch of mapping requests and check serving health.',
 finetuneops:'Record approved training dataset lineage and resulting model artifacts.',
 localops:'Select a local model runtime compatible with the available device resources.',
 edgeops:'Plan a model package rollout to intermittently connected warehouse devices.',
 gpuops:'Describe accelerator availability and workload quota requirements.',
 cacheops:'Reuse a permitted retrieval result with tenant-aware keys and invalidation.',
 securityops:'Record threats and controls for a supplier-facing AI integration.',
 policyops:'Version a policy defining which catalogue updates require approval.',
 identityops:'Associate a tool request with an authorized principal and delegation scope.',
 privacyops:'Classify and redact sensitive supplier data before retention.',
 auditops:'Export integrity-aware records of approved catalogue changes.',
 riskops:'Record the risk and decision evidence for automated product updates.',
 redteamops:'Run authorized adversarial tests against a synthetic supplier document.',
 supplychainops:'Verify dependency provenance and software bill of materials for an AI service.',
 testops:'Reproduce a failed mapping workflow using deterministic fixtures.',
 benchmarkops:'Compare retrieval quality and latency using repeatable workloads.',
 feedbackops:'Categorize reviewer corrections to proposed SKU mappings.',
 learningops:'Propose a prompt improvement from feedback and require evaluation before promotion.',
 simulationops:'Replay supplier onboarding in a synthetic environment without live writes.',
 syntheticops:'Generate fictional product records under explicit data constraints.',
 gatewayops:'Describe routing rules for eligible model endpoints.',
 deployops:'Plan a staged rollout and rollback for an updated copilot.',
 costops:'Estimate model usage cost and flag a budget threshold.',
 paymentops:'Model payment intent and reconciliation evidence without implying live payment authority.',
 registryops:'Track the version and provenance of a reviewed evaluation artifact.',
 marketplaceops:'Discover compatible components using publisher and compatibility metadata.',
 connectorops:'Define a scoped adapter to a distributor catalogue system.',
 codeops:'Propose a validation-code change with tests and review evidence.',
 voiceops:'Define speech input and output boundaries for a voice-assisted onboarding session.',
 multimodalops:'Compose typed product images, descriptions and audio inputs.'
};

export const additionalProjects = [{"name":"automationOps","title":"Recurring automation and deterministic scheduling","summary":"Reduce unnecessary model calls by separating scheduled execution and deterministic tasks from model-assisted decisions. Verify the repository’s actual scheduler and adapters before use."},{"name":"blogOps","title":"Editorial automation","summary":"Coordinate article preparation, validation and publishing workflows. Use reviewed sources and explicit publication controls; do not infer autonomous publishing readiness."}];

export const docsPaths = ['/docs', ...guides.filter(g => g.id !== 'overview').map(g => '/docs/' + g.id), ...catalog.products.map(p => '/docs/products/' + p.id), ...infrastructure.map(p => '/docs/infrastructure/' + p.name), ...additionalProjects.map(p => '/docs/' + p.name)];
