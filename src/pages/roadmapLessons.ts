import type { CourseId } from "../content/types";

/** One lesson of a course. Without `href` the course has no public address for it, and only its name is shown. */
export interface Lesson {
  title: string;
  href?: string;
}

/** Lessons of a DeepLearning.AI course: [path after /lesson/, title]. Watching one needs a (free) sign-in. */
const dlai = (course: string, lessons: [string, string][]): Lesson[] =>
  lessons.map(([path, title]) => ({ title, href: `https://learn.deeplearning.ai/courses/${course}/lesson/${path}` }));

/** Lesson files of one module of LLM Zoomcamp: [file, title]. `label` goes before the title when a week mixes modules. */
const zoomcamp = (module: string, lessons: [string, string][], label = ""): Lesson[] =>
  lessons.map(([file, title]) => ({ title: label + title, href: `https://github.com/DataTalksClub/llm-zoomcamp/blob/main/${module}/${file}` }));

/** Lesson folders of AI Agents for Beginners: [folder, title]. */
const agents = (lessons: [string, string][]): Lesson[] =>
  lessons.map(([folder, title]) => ({ title, href: `https://github.com/microsoft/ai-agents-for-beginners/tree/main/${folder}` }));

const at = (base: string, lessons: [string, string][]): Lesson[] => lessons.map(([path, title]) => ({ title, href: base + path }));

/**
 * The lessons to take in each week, by course: a week uses the part of a course that serves its lab, so one
 * course (LLM Zoomcamp) shows different lessons in different weeks. Titles are the ones the course prints.
 * Every address was fetched, or read as a link on a fetched page of the course, on 8 December 2026; quizzes,
 * certificates and lessons whose address did not answer are left out. Which lessons go with which week is this
 * roadmap's own choice, not the courses'.
 */
export const LESSONS: Record<string, Partial<Record<CourseId, Lesson[]>>> = {
  "week-1": {
    "hf-llm": at("https://huggingface.co/learn/llm-course/chapter1/", [
      ["1", "Introduction"],
      ["2", "Natural Language Processing and Large Language Models"],
      ["3", "Transformers, what can they do?"],
      ["4", "How do Transformers work?"],
      ["5", "How 🤗 Transformers solve tasks"],
      ["6", "Transformer Architectures"],
      ["8", "Inference with LLMs"],
      ["9", "Bias and limitations"],
      ["10", "Summary"],
    ]),
    "prompt-eng": dlai("chatgpt-prompt-eng", [
      ["dfbds/introduction", "Introduction"],
      ["zi9lz/guidelines", "Guidelines"],
      ["so7ui/iterative", "Iterative"],
      ["px4pd/summarizing", "Summarizing"],
      ["tyucw/inferring", "Inferring"],
      ["ycefn/transforming", "Transforming"],
      ["imsux/expanding", "Expanding"],
      ["jtmdv/chatbot", "Chatbot"],
      ["fam6w/conclusion", "Conclusion"],
    ]),
    vllm: dlai("fast-and-efficient-llm-inference-with-vllm", [
      ["rm60gb/introduction", "Introduction"],
      ["qjrmxz/why-efficient-llm-deployment-matters", "Why Efficient LLM Deployment Matters"],
      ["opk28h/inference-%26-memory-fundamentals", "Inference & Memory Fundamentals"],
      ["46zq5d/llm-optimization-fundamentals", "LLM Optimization Fundamentals"],
      ["gy3s4h/optimizing-a-model-with-llm-compressor", "Optimizing a Model with LLM Compressor"],
      ["cnop96/serving-llms-efficiently-with-vllm---part-i", "Serving LLMs Efficiently with vLLM - Part I"],
      ["2fnalo/serving-llms-efficiently-with-vllm-%E2%80%93-part-ii", "Serving LLMs Efficiently with vLLM – Part II"],
      ["gy3s4f/measuring-what-matters%3A-benchmarking-and-evaluation", "Measuring What Matters: Benchmarking and Evaluation"],
      ["15vtp6/conclusion%3A-putting-it-all-together", "Conclusion: Putting it All Together"],
    ]),
    serving: dlai("efficiently-serving-llms", [
      ["hca7h/introduction", "Introduction"],
      ["jhfqj/text-generation", "Text Generation"],
      ["pek5g/batching", "Batching"],
      ["qab4k/continuous-batching", "Continuous Batching"],
      ["vb72k/quantization", "Quantization"],
      ["hbwd1/low-rank-adaptation", "Low-Rank Adaptation"],
      ["fsdt7/multi-lora-inference", "Multi-LoRA inference"],
      ["i96rg/conclusion", "Conclusion"],
    ]),
  },
  "week-2": {
    "vector-db": dlai("vector-databases-embeddings-applications", [
      ["dqe6y/introduction", "Introduction"],
      ["lkotq/how-to-obtain-vector-representations-of-data", "How to Obtain Vector Representations of Data"],
      ["nw7uo/search-for-similar-vectors", "Search for Similar Vectors"],
      ["a6e28/approximate-nearest-neighbours", "Approximate nearest neighbours"],
      ["g6d1d/vector-databases", "Vector Databases"],
      ["na0r2/sparse%2C-dense%2C-and-hybrid-search", "Sparse, Dense, and Hybrid Search"],
      ["q7012/application---multilingual-search", "Application - Multilingual Search"],
      ["xhvuw/conclusion", "Conclusion"],
    ]),
  },
  "week-3": {
    zoomcamp: [
      ...zoomcamp("01-agentic-rag", [
        ["01-intro.md", "Introduction"],
        ["02-environment.md", "Environment Setup"],
        ["03-rag.md", "What is RAG"],
        ["04-dataset.md", "The Course FAQ Dataset"],
        ["05-search.md", "Search"],
        ["06-building-prompt.md", "Building a Prompt"],
        ["07-llm.md", "RAG Pipeline"],
        ["08-rag-helper.md", "RAG Helper"],
        ["09-data-ingestion.md", "Data Ingestion"],
        ["10-rag-next-steps.md", "Wrap-up of Part 1"],
      ]),
      ...zoomcamp(
        "02-vector-search",
        [
          ["06-rag-vector.md", "RAG with Vector Search"],
          ["08-pgvector.md", "Vector Search with PGVector"],
        ],
        "Module 2: ",
      ),
    ],
  },
  "week-4": {
    zoomcamp: [
      ...zoomcamp("04-evaluation", [
        ["01-intro.md", "Intro"],
        ["02-ground-truth.md", "Generating Ground Truth"],
        ["03-ground-truth-batch.md", "Generating Ground Truth for All Documents"],
        ["04-search-evaluation.md", "Search Evaluation"],
        ["05-search-metrics.md", "Search Evaluation Metrics"],
        ["06-search-tuning.md", "Search Parameter Tuning"],
      ]),
      ...zoomcamp(
        "06-best-practices",
        [
          ["02-hybrid-search.md", "Hybrid Search"],
          ["03-reranking.md", "Document Reranking"],
        ],
        "Module 6: ",
      ),
    ],
  },
  "week-5": {
    "agents-beginners": agents([
      ["01-intro-to-ai-agents", "Intro to AI Agents and Agent Use Cases"],
      ["02-explore-agentic-frameworks", "Exploring AI Agentic Frameworks"],
      ["03-agentic-design-patterns", "Understanding AI Agentic Design Patterns"],
      ["04-tool-use", "Tool Use Design Pattern"],
      ["05-agentic-rag", "Agentic RAG"],
      ["07-planning-design", "Planning Design Pattern"],
      ["08-multi-agent", "Multi-Agent Design Pattern"],
    ]),
    // Coursera gives its modules no public address: names only.
    "agentic-ng": [
      { title: "Introduction to Agentic Workflows" },
      { title: "Reflection Design Pattern" },
      { title: "Tool use" },
      { title: "Practical Tips for Building Agentic AI" },
      { title: "Patterns for Highly Autonomous Agents" },
    ],
  },
  "week-6": {
    "mcp-dlai": dlai("mcp-build-rich-context-ai-apps-with-anthropic", [
      ["fkbhh/introduction", "Introduction"],
      ["ccsd0/why-mcp", "Why MCP"],
      ["xtt6w/mcp-architecture", "MCP Architecture"],
      ["hg6oi/chatbot-example", "Chatbot Example"],
      ["dbabg/creating-an-mcp-server", "Creating an MCP Server"],
      ["pnd5n/creating-an-mcp-client", "Creating an MCP Client"],
      ["k0f9c/connecting-the-mcp-chatbot-to-reference-servers", "Connecting the MCP Chatbot to Reference Servers"],
      ["f2uk7/adding-prompt-and-resource-features", "Adding Prompt and Resource Features"],
      ["l8ms0/configuring-servers-for-claude-desktop", "Configuring Servers for Claude Desktop"],
      ["khdoe/creating-and-deploying-remote-servers", "Creating and Deploying Remote Servers"],
      ["algdo/conclusion", "Conclusion"],
    ]),
    "anthropic-academy": at("https://anthropic.skilljar.com/", [
      ["introduction-to-model-context-protocol", "Introduction to Model Context Protocol"],
      ["model-context-protocol-advanced-topics", "Model Context Protocol: Advanced Topics"],
    ]),
    "hf-mcp": at("https://huggingface.co/learn/mcp-course/", [
      ["unit1/introduction", "Introduction to Model Context Protocol (MCP)"],
      ["unit1/key-concepts", "Key Concepts and Terminology"],
      ["unit1/architectural-components", "Architectural Components"],
      ["unit1/communication-protocol", "The Communication Protocol"],
      ["unit1/capabilities", "Understanding MCP Capabilities"],
      ["unit1/sdk", "MCP SDK"],
      ["unit1/mcp-clients", "MCP Clients"],
      ["unit1/hf-mcp-server", "Hugging Face MCP Server"],
      ["unit2/introduction", "Introduction to Building an MCP Application"],
      ["unit2/gradio-server", "Building the Gradio MCP Server"],
      ["unit2/clients", "Using MCP Clients with Your Application"],
      ["unit2/continue-client", "Using MCP in Your AI Coding Assistant"],
      ["unit2/gradio-client", "Building an MCP Client with Gradio"],
      ["unit2/tiny-agents", "Building Tiny Agents with MCP and the Hugging Face Hub"],
    ]),
  },
  "week-7": {
    // Pages and sections of the Celery documentation; the part after the colon names the section.
    celery: at("https://docs.celeryq.dev/en/stable/", [
      ["getting-started/first-steps-with-celery.html#choosing-a-broker", "First Steps with Celery: choosing a broker"],
      ["getting-started/first-steps-with-celery.html#application", "First Steps with Celery: the application"],
      ["getting-started/first-steps-with-celery.html#calling-the-task", "First Steps with Celery: calling the task"],
      ["getting-started/first-steps-with-celery.html#keeping-results", "First Steps with Celery: keeping results"],
      ["getting-started/next-steps.html", "Next Steps"],
      ["userguide/tasks.html#retrying", "Tasks: retrying"],
      ["userguide/calling.html#retry-policy", "Calling Tasks: retry policy"],
      ["userguide/workers.html", "Workers Guide"],
    ]),
  },
  "week-8": {
    "owasp-llm": at("https://genai.owasp.org/llmrisk/", [
      ["llm01-prompt-injection/", "LLM01:2025 Prompt Injection"],
      ["llm022025-sensitive-information-disclosure/", "LLM02:2025 Sensitive Information Disclosure"],
      ["llm032025-supply-chain/", "LLM03:2025 Supply Chain"],
      ["llm042025-data-and-model-poisoning/", "LLM04:2025 Data and Model Poisoning"],
      ["llm052025-improper-output-handling/", "LLM05:2025 Improper Output Handling"],
      ["llm062025-excessive-agency/", "LLM06:2025 Excessive Agency"],
      ["llm072025-system-prompt-leakage/", "LLM07:2025 System Prompt Leakage"],
      ["llm082025-vector-and-embedding-weaknesses/", "LLM08:2025 Vector and Embedding Weaknesses"],
      ["llm092025-misinformation/", "LLM09:2025 Misinformation"],
      ["llm102025-unbounded-consumption/", "LLM10:2025 Unbounded Consumption"],
    ]),
    "quality-safety": dlai("quality-safety-llm-applications", [
      ["h3o3y/introduction", "Introduction"],
      ["hs357/overview", "Overview"],
      ["svnf6/hallucinations", "Hallucinations"],
      ["mjxkf/data-leakage", "Data Leakage"],
      ["ewaxq/refusals-and-prompt-injections", "Refusals and prompt injections"],
      ["yw3pa/passive-and-active-monitoring", "Passive and active monitoring"],
      ["f9ga8/conclusion", "Conclusion"],
    ]),
  },
  "week-9": {
    "eval-agents": dlai("evaluating-ai-agents", [
      ["sqkza/introduction", "Introduction"],
      ["gz8ys/evaluation-in-the-time-of-llms", "Evaluation in the time of LLMs"],
      ["hvoxa/decomposing-agents", "Decomposing agents"],
      ["pag5y/lab-1%3A-building-your-agent", "Lab 1: Building your agent"],
      ["uymu6/tracing-agents", "Tracing agents"],
      ["njjlv/lab-2%3A-tracing-your-agent", "Lab 2: Tracing your agent"],
      ["x3i1d/adding-router-and-skill-evaluations", "Adding router and skill evaluations"],
      ["yx7uz/lab-3%3A-adding-router-and-skill-evaluations", "Lab 3: Adding router and skill evaluations"],
      ["xdfwr/adding-trajectory-evaluations", "Adding trajectory evaluations"],
      ["an0wh/lab-4%3A-adding-trajectory-evaluations", "Lab 4: Adding trajectory evaluations"],
      ["a2c54/adding-structure-to-your-evaluations", "Adding structure to your evaluations"],
      ["fob86/lab-5%3A-adding-structure-to-your-evaluations", "Lab 5: Adding structure to your evaluations"],
      ["f63n9/improving-your-llm-as-a-judge", "Improving your LLM-as-a-judge"],
      ["y5v5y/monitoring-agents", "Monitoring agents"],
      ["ugje9/conclusion", "Conclusion"],
    ]),
    "llmops-testing": dlai("automated-testing-llmops", [
      ["oy7qu/introduction", "Introduction"],
      ["bpdle/introduction-to-continuous-integration-(ci)", "Introduction to Continuous Integration (CI)"],
      ["n8rhx/overview-of-automated-evals", "Overview of Automated Evals"],
      ["mx191/automating-model-graded-evals", "Automating Model-Graded Evals"],
      ["xexz5/comprehensive-testing-framework", "Comprehensive Testing Framework"],
      ["dj2os/conclusion", "Conclusion"],
    ]),
    llmops: dlai("llmops", [
      ["jupuw/introduction", "Introduction"],
      ["oqpbl/the-fundamentals", "The Fundamentals"],
      ["o4bov/data-preparation", "Data Preparation"],
      ["eqyz4/automation-and-orchestration-with-pipelines", "Automation and Orchestration with Pipelines"],
      ["z8nnt/prediction%2C-prompts%2C-safety", "Prediction, Prompts, Safety"],
      ["yebsu/conclusion", "Conclusion"],
    ]),
    "otel-genai": [
      { title: "Inside the LLM Call: GenAI Observability with OpenTelemetry", href: "https://opentelemetry.io/blog/2026/genai-observability/" },
      { title: "Semantic conventions for generative AI systems", href: "https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/gen-ai/README.md" },
    ],
    "langfuse-otel": at("https://langfuse.com/", [
      ["docs/observability/get-started", "Get Started with Tracing"],
      ["integrations/native/opentelemetry", "OpenTelemetry (OTEL) for LLM Observability"],
      ["self-hosting/deployment/docker-compose", "Docker Compose"],
    ]),
  },
  "week-11": {
    // Recordings of the lectures, linked from the course page.
    berkeley: at("https://www.youtube.com/watch?v=", [
      ["r1qZpYAmqmg", "LLM Agents Overview (Yann Dubois)"],
      ["VfOA2a0dj4w", "Agent Evaluation & Project Overview"],
      ["SrLcGdVOb9w", "Multi-Agent AI (Noam Brown)"],
      ["sfJM4LaiYsM", "Practical Lessons from Deploying Real-World AI Agents (Clay Bavor)"],
    ]),
  },
};
