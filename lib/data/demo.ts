import type { Plugin } from '@/lib/types';

const now = '2026-08-23T10:00:00.000Z';

export const demoPlugins: Plugin[] = [
  {
    id: 'demo-1', githubId: 120001, name: 'dsh-browser-use', slug: 'dsh-browser-use', fullName: 'deepseek-community/dsh-browser-use', owner: 'deepseek-community',
    description: 'Give DeepSeek Harness a reliable browser operator with page understanding, safe actions, and structured extraction.', category: 'Browser', url: 'https://github.com/deepseek-community/dsh-browser-use',
    stars: 2840, forks: 226, openIssues: 18, language: 'TypeScript', license: 'MIT', topics: ['dsh-plugin', 'browser', 'automation'], createdAt: '2026-03-18T00:00:00Z', updatedAt: now, pushedAt: '2026-08-23T08:20:00Z', pluginDetectedAt: '2026-03-19T00:00:00Z',
    installCommand: 'dsh plugin add deepseek-community/dsh-browser-use', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-23T02:00:00Z', harnessScore: 94, momentumScore: 97, growth7d: 32.4, growth30d: 118.6, documentationScore: 96, communityScore: 91, completenessScore: 95, securityScore: 88,
    summary: 'A production-minded browser automation plugin that lets Harness navigate, inspect, and extract information from modern web pages.', features: ['Semantic page inspection', 'Guarded click and form actions', 'Structured data extraction', 'Session and cookie reuse'], pros: ['Clear setup guide', 'Active release cadence', 'Typed action results'], cons: ['Browser runtime adds install size', 'Some sites still require manual verification'], targetUsers: 'Agent builders who need dependable web interaction and research workflows.',
  },
  {
    id: 'demo-2', githubId: 120002, name: 'harness-memory', slug: 'harness-memory', fullName: 'context-labs/harness-memory', owner: 'context-labs',
    description: 'Long-term, searchable memory for agents with local-first storage and configurable retention policies.', category: 'Memory', url: 'https://github.com/context-labs/harness-memory',
    stars: 1642, forks: 118, openIssues: 12, language: 'Python', license: 'Apache-2.0', topics: ['dsh-plugin', 'memory', 'rag'], createdAt: '2026-04-02T00:00:00Z', updatedAt: now, pushedAt: '2026-08-22T18:10:00Z', pluginDetectedAt: '2026-04-07T00:00:00Z',
    installCommand: 'pip install harness-memory', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-23T02:10:00Z', harnessScore: 92, momentumScore: 93, growth7d: 27.8, growth30d: 89.4, documentationScore: 93, communityScore: 86, completenessScore: 94, securityScore: 91,
    summary: 'A durable memory layer for Harness agents that combines semantic retrieval with explicit retention controls.', features: ['Semantic recall', 'Per-agent namespaces', 'Retention policies', 'Local and hosted backends'], pros: ['Local-first defaults', 'Good migration docs', 'Useful observability hooks'], cons: ['Embedding provider required for semantic search'], targetUsers: 'Teams building assistants that need continuity across tasks and sessions.',
  },
  {
    id: 'demo-3', githubId: 120003, name: 'research-scout', slug: 'research-scout', fullName: 'open-agents/research-scout', owner: 'open-agents',
    description: 'Search papers, validate citations, and assemble source-grounded research briefs directly inside Harness.', category: 'Research', url: 'https://github.com/open-agents/research-scout',
    stars: 984, forks: 74, openIssues: 9, language: 'Python', license: 'MIT', topics: ['dsh-plugin', 'research', 'papers'], createdAt: '2026-06-11T00:00:00Z', updatedAt: now, pushedAt: '2026-08-22T11:00:00Z', pluginDetectedAt: '2026-06-12T00:00:00Z',
    installCommand: 'dsh plugin add open-agents/research-scout', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-22T02:00:00Z', harnessScore: 89, momentumScore: 90, growth7d: 19.2, growth30d: 76.1, documentationScore: 91, communityScore: 80, completenessScore: 88, securityScore: 86,
    summary: 'A research workflow plugin for finding scholarly sources and producing citation-aware evidence briefs.', features: ['Multi-index paper search', 'DOI and citation validation', 'Evidence table generation', 'BibTeX export'], pros: ['Strong source provenance', 'Useful structured output'], cons: ['Coverage varies by connected index', 'Rate limits can slow broad searches'], targetUsers: 'Researchers, analysts, and technical writers who need auditable source discovery.',
  },
  {
    id: 'demo-4', githubId: 120004, name: 'code-review-pilot', slug: 'code-review-pilot', fullName: 'shipshape-ai/code-review-pilot', owner: 'shipshape-ai',
    description: 'Repository-aware code review workflows with change-risk scoring and focused regression checks.', category: 'Coding', url: 'https://github.com/shipshape-ai/code-review-pilot',
    stars: 4210, forks: 311, openIssues: 31, language: 'TypeScript', license: 'MIT', topics: ['dsh-plugin', 'coding', 'code-review'], createdAt: '2025-11-20T00:00:00Z', updatedAt: now, pushedAt: '2026-08-21T16:20:00Z', pluginDetectedAt: '2026-02-10T00:00:00Z',
    installCommand: 'dsh plugin add shipshape-ai/code-review-pilot', compatibilityStatus: 'previous', harnessVersion: '1.7.2', lastVerifiedAt: '2026-08-19T02:00:00Z', harnessScore: 87, momentumScore: 81, growth7d: 8.4, growth30d: 31.2, documentationScore: 95, communityScore: 94, completenessScore: 90, securityScore: 90,
    summary: 'A repository-aware reviewer that prioritizes risky diffs and proposes targeted verification steps.', features: ['Diff risk scoring', 'Repository context map', 'Regression test suggestions'], pros: ['Mature codebase', 'Helpful review templates'], cons: ['Latest Harness compatibility is pending'], targetUsers: 'Engineering teams that want faster, more consistent pull-request review.',
  },
  {
    id: 'demo-5', githubId: 120005, name: 'vision-inspector', slug: 'vision-inspector', fullName: 'pixel-forge/vision-inspector', owner: 'pixel-forge',
    description: 'Inspect screenshots and visual assets with OCR, region analysis, and structured UI observations.', category: 'Vision', url: 'https://github.com/pixel-forge/vision-inspector',
    stars: 756, forks: 51, openIssues: 7, language: 'Python', license: 'BSD-3-Clause', topics: ['dsh-plugin', 'vision', 'ocr'], createdAt: '2026-07-03T00:00:00Z', updatedAt: now, pushedAt: '2026-08-23T04:00:00Z', pluginDetectedAt: '2026-07-04T00:00:00Z',
    installCommand: 'pip install vision-inspector-dsh', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-23T02:30:00Z', harnessScore: 86, momentumScore: 88, growth7d: 17.1, growth30d: 64.8, documentationScore: 84, communityScore: 72, completenessScore: 86, securityScore: 84,
    summary: 'A compact visual inspection toolkit for OCR, layout regions, and screenshot understanding.', features: ['OCR with bounding boxes', 'UI region analysis', 'Image metadata extraction'], pros: ['Simple API', 'Fast local path'], cons: ['Advanced models require optional downloads'], targetUsers: 'UI automation and QA agents that work from screenshots.',
  },
  {
    id: 'demo-6', githubId: 120006, name: 'flow-orchestrator', slug: 'flow-orchestrator', fullName: 'relay-stack/flow-orchestrator', owner: 'relay-stack',
    description: 'Compose repeatable multi-step Harness workflows with retries, approvals, and observable state.', category: 'Workflow', url: 'https://github.com/relay-stack/flow-orchestrator',
    stars: 3304, forks: 278, openIssues: 22, language: 'TypeScript', license: 'Apache-2.0', topics: ['dsh-plugin', 'workflow', 'orchestration'], createdAt: '2025-12-07T00:00:00Z', updatedAt: now, pushedAt: '2026-08-20T10:00:00Z', pluginDetectedAt: '2026-01-15T00:00:00Z',
    installCommand: 'npm i @relay-stack/flow-orchestrator', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-22T02:00:00Z', harnessScore: 91, momentumScore: 84, growth7d: 9.6, growth30d: 38.5, documentationScore: 97, communityScore: 92, completenessScore: 96, securityScore: 92,
    summary: 'A workflow layer for making long-running Harness jobs repeatable, recoverable, and observable.', features: ['Durable workflow steps', 'Retry and approval gates', 'Structured run logs'], pros: ['Comprehensive docs', 'Strong failure handling'], cons: ['More configuration than lightweight task runners'], targetUsers: 'Teams operating multi-step agent workflows in production.',
  },
  {
    id: 'demo-7', githubId: 120007, name: 'model-router', slug: 'model-router', fullName: 'inference-kit/model-router', owner: 'inference-kit',
    description: 'Route Harness calls across models by latency, cost, capability, and fallback policy.', category: 'Models', url: 'https://github.com/inference-kit/model-router',
    stars: 2270, forks: 184, openIssues: 15, language: 'Go', license: 'MIT', topics: ['dsh-plugin', 'models', 'routing'], createdAt: '2026-01-18T00:00:00Z', updatedAt: now, pushedAt: '2026-08-18T09:00:00Z', pluginDetectedAt: '2026-02-03T00:00:00Z',
    installCommand: 'dsh plugin add inference-kit/model-router', compatibilityStatus: 'unknown', harnessVersion: null, lastVerifiedAt: null, harnessScore: 82, momentumScore: 74, growth7d: 5.3, growth30d: 24.7, documentationScore: 88, communityScore: 85, completenessScore: 83, securityScore: 89,
    summary: 'Policy-based routing across model providers with measurable cost and latency trade-offs.', features: ['Capability-aware routing', 'Fallback chains', 'Usage telemetry'], pros: ['Provider-neutral design', 'Good policy examples'], cons: ['Not yet tested against the latest Harness release'], targetUsers: 'Platform teams balancing inference reliability, speed, and cost.',
  },
  {
    id: 'demo-8', githubId: 120008, name: 'agent-swarm-kit', slug: 'agent-swarm-kit', fullName: 'collective-ai/agent-swarm-kit', owner: 'collective-ai',
    description: 'Coordinate specialized Harness agents with bounded delegation, shared context, and result synthesis.', category: 'Agent', url: 'https://github.com/collective-ai/agent-swarm-kit',
    stars: 5108, forks: 440, openIssues: 46, language: 'Python', license: 'MIT', topics: ['dsh-plugin', 'agents', 'multi-agent'], createdAt: '2025-10-04T00:00:00Z', updatedAt: now, pushedAt: '2026-08-16T12:00:00Z', pluginDetectedAt: '2026-01-09T00:00:00Z',
    installCommand: 'pip install agent-swarm-kit', compatibilityStatus: 'failed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-21T02:00:00Z', harnessScore: 73, momentumScore: 63, growth7d: 3.8, growth30d: 18.2, documentationScore: 90, communityScore: 96, completenessScore: 87, securityScore: 82,
    summary: 'A multi-agent coordination toolkit with delegation limits and shared execution context.', features: ['Role-based agent teams', 'Delegation budgets', 'Shared context channels'], pros: ['Large community', 'Many examples'], cons: ['Current release fails the Harness 1.8 smoke test'], targetUsers: 'Experimenters building coordinated groups of specialist agents.',
  },
  {
    id: 'demo-9', githubId: 120009, name: 'toolbox-core', slug: 'toolbox-core', fullName: 'harness-foundry/toolbox-core', owner: 'harness-foundry',
    description: 'A pragmatic collection of filesystem, process, JSON, HTTP, and transformation tools for Harness.', category: 'Tools', url: 'https://github.com/harness-foundry/toolbox-core',
    stars: 1890, forks: 133, openIssues: 8, language: 'Rust', license: 'MIT', topics: ['dsh-plugin', 'tools', 'utilities'], createdAt: '2026-02-14T00:00:00Z', updatedAt: now, pushedAt: '2026-08-22T07:00:00Z', pluginDetectedAt: '2026-02-14T00:00:00Z',
    installCommand: 'dsh plugin add harness-foundry/toolbox-core', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-23T03:00:00Z', harnessScore: 88, momentumScore: 79, growth7d: 7.2, growth30d: 28.4, documentationScore: 89, communityScore: 83, completenessScore: 93, securityScore: 94,
    summary: 'A fast, carefully bounded utility pack for common agent filesystem and data operations.', features: ['Filesystem operations', 'HTTP client', 'JSON transforms', 'Process execution policies'], pros: ['Small runtime footprint', 'Conservative permissions'], cons: ['Deliberately excludes high-level integrations'], targetUsers: 'Plugin authors who need dependable low-level tools.',
  },
  {
    id: 'demo-10', githubId: 120010, name: 'canvas-ui', slug: 'canvas-ui', fullName: 'agent-interface/canvas-ui', owner: 'agent-interface',
    description: 'Render interactive panels, forms, and progress views from structured Harness output.', category: 'UI', url: 'https://github.com/agent-interface/canvas-ui',
    stars: 612, forks: 43, openIssues: 14, language: 'TypeScript', license: 'MPL-2.0', topics: ['dsh-plugin', 'ui', 'components'], createdAt: '2026-07-27T00:00:00Z', updatedAt: now, pushedAt: '2026-08-21T15:00:00Z', pluginDetectedAt: '2026-07-28T00:00:00Z',
    installCommand: 'npm i @agent-interface/canvas-ui', compatibilityStatus: 'unknown', harnessVersion: null, lastVerifiedAt: null, harnessScore: 78, momentumScore: 82, growth7d: 14.3, growth30d: 48.9, documentationScore: 82, communityScore: 64, completenessScore: 80, securityScore: 85,
    summary: 'A schema-driven UI renderer for turning Harness results into useful interactive surfaces.', features: ['Schema-driven panels', 'Accessible form controls', 'Streaming progress views'], pros: ['Polished defaults', 'Composable component API'], cons: ['Young project', 'Compatibility verification pending'], targetUsers: 'Developers creating human-in-the-loop agent experiences.',
  },
  {
    id: 'demo-11', githubId: 120011, name: 'vision-workbench', slug: 'vision-workbench', fullName: 'multimodal-labs/vision-workbench', owner: 'multimodal-labs',
    description: 'Multimodal evaluation and batch image workflows for DeepSeek Harness.', category: 'Vision', url: 'https://github.com/multimodal-labs/vision-workbench',
    stars: 1154, forks: 96, openIssues: 17, language: 'Python', license: 'Apache-2.0', topics: ['dsh-plugin', 'vision', 'evaluation'], createdAt: '2026-05-06T00:00:00Z', updatedAt: now, pushedAt: '2026-08-15T00:00:00Z', pluginDetectedAt: '2026-05-08T00:00:00Z',
    installCommand: 'pip install vision-workbench', compatibilityStatus: 'previous', harnessVersion: '1.7.2', lastVerifiedAt: '2026-08-17T00:00:00Z', harnessScore: 80, momentumScore: 69, growth7d: 4.1, growth30d: 20.3, documentationScore: 86, communityScore: 76, completenessScore: 82, securityScore: 81,
    summary: 'Batch image processing and evaluation workflows for multimodal Harness applications.', features: ['Batch pipelines', 'Vision model evaluation', 'Dataset exports'], pros: ['Flexible pipeline definitions'], cons: ['Latest compatibility check is pending'], targetUsers: 'Teams evaluating and operating multimodal workflows.',
  },
  {
    id: 'demo-12', githubId: 120012, name: 'prompt-toolkit', slug: 'prompt-toolkit', fullName: 'harness-cookbook/prompt-toolkit', owner: 'harness-cookbook',
    description: 'Version, test, and compose reusable prompts and tool instructions for Harness projects.', category: 'Other', url: 'https://github.com/harness-cookbook/prompt-toolkit',
    stars: 438, forks: 29, openIssues: 4, language: 'TypeScript', license: 'MIT', topics: ['dsh-plugin', 'prompts', 'testing'], createdAt: '2026-08-01T00:00:00Z', updatedAt: now, pushedAt: '2026-08-22T00:00:00Z', pluginDetectedAt: '2026-08-01T00:00:00Z',
    installCommand: 'npm i @harness-cookbook/prompt-toolkit', compatibilityStatus: 'passed', harnessVersion: '1.8.0', lastVerifiedAt: '2026-08-23T00:00:00Z', harnessScore: 81, momentumScore: 86, growth7d: 16.5, growth30d: 55.2, documentationScore: 90, communityScore: 61, completenessScore: 84, securityScore: 88,
    summary: 'A lightweight prompt versioning and evaluation toolkit tailored to Harness projects.', features: ['Prompt composition', 'Fixture-based tests', 'Version metadata'], pros: ['Easy adoption', 'Good starter examples'], cons: ['Limited collaboration features'], targetUsers: 'Plugin authors who want repeatable prompt development without a hosted platform.',
  },
];
