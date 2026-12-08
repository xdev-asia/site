import { Container } from "@xdev-asia/ui";
import type { Content, CourseId } from "../content/types";
import { Inline } from "../Rich";
import { LESSONS } from "./roadmapLessons";

/**
 * The free courses of the roadmap: a course's name and maker are proper names, the same in both languages.
 * Addresses and free terms were checked on 8 December 2026 (see the page's notes).
 */
const COURSES: Record<CourseId, { name: string; by: string; short: string; href: string }> = {
  "intro-llm": { name: "Intro to Large Language Models", by: "Andrej Karpathy · YouTube", short: "Karpathy", href: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
  "hf-llm": { name: "LLM Course, chapter 1", by: "Hugging Face", short: "HF LLM Course", href: "https://huggingface.co/learn/llm-course/chapter1/1" },
  "prompt-eng": { name: "ChatGPT Prompt Engineering for Developers", by: "DeepLearning.AI", short: "Prompt Engineering", href: "https://www.deeplearning.ai/courses/chatgpt-prompt-eng" },
  vllm: { name: "Fast and Efficient LLM Inference with vLLM", by: "DeepLearning.AI", short: "vLLM", href: "https://www.deeplearning.ai/short-courses/fast-and-efficient-llm-inference-with-vllm/" },
  serving: { name: "Efficiently Serving LLMs", by: "DeepLearning.AI", short: "Serving LLMs", href: "https://learn.deeplearning.ai/courses/efficiently-serving-llms" },
  "vector-db": { name: "Vector Databases: from Embeddings to Applications", by: "DeepLearning.AI", short: "Vector Databases", href: "https://www.deeplearning.ai/courses/vector-databases-embeddings-applications" },
  zoomcamp: { name: "LLM Zoomcamp", by: "DataTalksClub · GitHub", short: "LLM Zoomcamp", href: "https://github.com/DataTalksClub/llm-zoomcamp" },
  "agents-beginners": { name: "AI Agents for Beginners", by: "Microsoft · GitHub", short: "AI Agents for Beginners", href: "https://github.com/microsoft/ai-agents-for-beginners" },
  "agentic-ng": { name: "Agentic AI", by: "DeepLearning.AI · Coursera", short: "Agentic AI", href: "https://www.coursera.org/learn/dlai-agentic-ai" },
  "mcp-dlai": { name: "MCP: Build Rich-Context AI Apps with Anthropic", by: "DeepLearning.AI", short: "MCP", href: "https://www.deeplearning.ai/short-courses/mcp-build-rich-context-ai-apps-with-anthropic/" },
  "anthropic-academy": { name: "Anthropic Academy", by: "Anthropic", short: "Anthropic Academy", href: "https://anthropic.skilljar.com/" },
  "hf-mcp": { name: "MCP Course", by: "Hugging Face", short: "HF MCP Course", href: "https://huggingface.co/learn/mcp-course" },
  celery: { name: "First steps with Celery", by: "Celery documentation", short: "Celery", href: "https://docs.celeryq.dev/en/stable/getting-started/first-steps-with-celery.html" },
  "owasp-llm": { name: "OWASP Top 10 for LLM Applications 2025", by: "OWASP GenAI Security Project", short: "OWASP LLM Top 10", href: "https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/" },
  "quality-safety": { name: "Quality and Safety for LLM Applications", by: "DeepLearning.AI", short: "Quality and Safety", href: "https://www.deeplearning.ai/short-courses/quality-safety-llm-applications/" },
  "eval-agents": { name: "Evaluating AI Agents", by: "DeepLearning.AI", short: "Evaluating AI Agents", href: "https://www.deeplearning.ai/short-courses/evaluating-ai-agents/" },
  "llmops-testing": { name: "Automated Testing for LLMOps", by: "DeepLearning.AI", short: "Testing for LLMOps", href: "https://www.deeplearning.ai/short-courses/automated-testing-llmops/" },
  llmops: { name: "LLMOps", by: "DeepLearning.AI", short: "LLMOps", href: "https://www.deeplearning.ai/short-courses/llmops/" },
  "otel-genai": { name: "Inside the LLM Call: GenAI Observability with OpenTelemetry", by: "OpenTelemetry blog", short: "OpenTelemetry GenAI", href: "https://opentelemetry.io/blog/2026/genai-observability/" },
  "langfuse-otel": { name: "OpenTelemetry integration", by: "Langfuse docs", short: "Langfuse", href: "https://langfuse.com/integrations/native/opentelemetry" },
  berkeley: { name: "CS294/194-196 Agentic AI, Fall 2025", by: "UC Berkeley RDI", short: "Berkeley Agentic AI", href: "https://rdi.berkeley.edu/agentic-ai/f25" },
};

/** A week's courses and, under each, the lessons of it to take that week: closed until asked for, plain HTML. */
function CourseList({ ids, week, labels, optional }: { ids: CourseId[]; week: string; labels: Content["roadmap"]["labels"]; optional?: boolean }) {
  return (
    <ul className="xs-courses">
      {ids.map((id) => {
        const course = COURSES[id];
        const lessons = LESSONS[week]?.[id];
        return (
          <li key={id}>
            <a href={course.href} rel="noopener">
              {course.name}
            </a>
            <span className="xs-courses__by">{course.by}</span>
            {optional ? <span className="xs-courses__tag">{labels.optional}</span> : null}
            {lessons ? (
              <details className="xs-lessons">
                <summary>{labels.lessons.replace("{n}", String(lessons.length))}</summary>
                {lessons.some((lesson) => lesson.href) ? null : <p>{labels.lessonsPlain}</p>}
                <ol>
                  {lessons.map((lesson) => (
                    <li key={lesson.title}>
                      {lesson.href ? (
                        <a href={lesson.href} rel="noopener">
                          {lesson.title}
                        </a>
                      ) : (
                        lesson.title
                      )}
                    </li>
                  ))}
                </ol>
              </details>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * AI Research: a free 12-week self-study roadmap for LLM, RAG and agents. The long-text layout of DocPage
 * (contents beside one readable column), with the weeks drawn as a map and, per week, its courses, a lab
 * checklist and the test that ends it. The cover's picture is decoration (empty alt).
 *
 * The map: weeks run down a spine, grouped in phases; a week's courses branch to one side (a dashed one is
 * optional) and its lab's result to the other. Every node is a link, so the map works without script: a week or
 * its result goes to that week's section below, a course to the course's own page. The checkboxes are plain HTML
 * too. With script, main.tsx opens a week in a drawer instead (the same section, moved there and back), keeps
 * which lab tasks are ticked in this browser (localStorage, never sent), fills the counts and marks a week whose
 * lab is done, on its card and on the map.
 *
 * What ties the weeks together: under a course, the lessons of it to take that week (roadmapLessons.ts); a line
 * on what the week reuses from earlier weeks; links to the week before and after. A link to another week that
 * is followed inside the drawer swaps the week shown there.
 */
export function Roadmap({ c }: { c: Content }) {
  const r = c.roadmap;
  const contents = [
    { id: "how", title: r.how.title },
    { id: "overview", title: r.overview.title },
    ...r.weeks.map((w) => ({ id: w.id, title: `${r.labels.week} ${w.week} · ${w.title}` })),
    { id: "notes", title: r.notes.title },
  ];
  return (
    <section className="xs-doc xs-roadmap" aria-labelledby="doc-h">
      <div className="xs-progress" aria-hidden="true" />
      <Container className="xs-doc__grid" size="lg">
        <nav className="xs-toc" aria-label={c.nav.contents}>
          <details>
            <summary>{c.nav.contents}</summary>
            <ol>
              {contents.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </details>
        </nav>
        <article className="xs-doc__body">
          <header className="xs-doc__head xs-cover">
            <img
              className="xs-cover__art"
              src="/assets/art/steps-1536.webp"
              srcSet="/assets/art/steps-768.webp 768w, /assets/art/steps-1536.webp 1536w"
              sizes="(min-width: 960px) 46rem, 100vw"
              alt=""
              width={1536}
              height={1024}
              decoding="async"
            />
            <p className="xs-kicker">{r.kicker}</p>
            <h1 id="doc-h">{r.title}</h1>
            <p className="xs-doc__stamp">{r.stamp}</p>
            <p className="xs-doc__summary">{r.summary}</p>
          </header>

          <div className="xs-taskbar" data-task-state>
            <span className="xs-taskbar__count" data-task-count data-template={r.labels.progress} role="status" />
            <span className="xs-taskbar__meter" aria-hidden="true">
              <span />
            </span>
            <button type="button" data-task-reset>
              {r.labels.reset}
            </button>
          </div>

          <section id="how" aria-labelledby="how-h">
            <h2 id="how-h">{r.how.title}</h2>
            <ul>
              {r.how.points.map((p, i) => (
                <li key={i}>
                  <Inline text={p} />
                </li>
              ))}
            </ul>
          </section>

          <section id="overview" aria-labelledby="overview-h">
            <h2 id="overview-h">{r.overview.title}</h2>
            <p className="xs-map__lede">{r.overview.lede}</p>
            <ul className="xs-map__legend">
              <li>
                <span className="xs-map__key" aria-hidden="true" />
                {r.overview.legend.required}
              </li>
              <li>
                <span className="xs-map__key xs-map__key--optional" aria-hidden="true" />
                {r.labels.optional}
              </li>
              <li>
                <span className="xs-map__key xs-map__key--done" aria-hidden="true" />
                {r.overview.legend.done}
              </li>
            </ul>
            <p className="xs-map__heads" aria-hidden="true">
              {r.overview.heads.map((head) => (
                <span key={head}>{head}</span>
              ))}
            </p>
            <ol className="xs-map">
              {r.overview.phases.map((phase) => (
                <li key={phase.title} className="xs-map__phase">
                  <h3>{phase.title}</h3>
                  <ol>
                    {r.weeks
                      .filter((w) => phase.weeks.includes(w.id))
                      .map((w) => (
                        <li key={w.id} className="xs-map__row" data-map-week={w.id}>
                          <a className="xs-node xs-node--week" href={`#${w.id}`} data-open={w.id}>
                            <span className="xs-node__k">
                              {r.labels.week} {w.week}
                            </span>
                            <span className="xs-node__t">{w.title}</span>
                          </a>
                          {w.courses.length || w.optional?.length ? (
                            <ul className="xs-map__in">
                              {w.courses.map((id) => (
                                <li key={id}>
                                  <a className="xs-node xs-node--course" href={COURSES[id].href} rel="noopener">
                                    {COURSES[id].short}
                                  </a>
                                </li>
                              ))}
                              {w.optional?.map((id) => (
                                <li key={id} className="is-optional">
                                  <a className="xs-node xs-node--course" href={COURSES[id].href} rel="noopener" title={r.labels.optional}>
                                    {COURSES[id].short}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                          <a className="xs-node xs-node--out" href={`#${w.id}-lab`} data-open={w.id}>
                            <span className="xs-node__k" data-map-count data-template={r.labels.mapCount}>
                              {r.labels.mapLab.replace("{total}", String(w.lab.length))}
                            </span>
                            <span className="xs-node__t">{w.output}</span>
                          </a>
                        </li>
                      ))}
                  </ol>
                </li>
              ))}
            </ol>
          </section>

          {r.weeks.map((w, n) => (
            <section key={w.id} id={w.id} className="xs-week" aria-labelledby={`${w.id}-h`}>
              <h2 id={`${w.id}-h`}>
                <span className="xs-week__num">
                  {r.labels.week} <span className="xs-week__n">{w.week}</span>
                </span>{" "}
                {w.title}
              </h2>
              <p>{w.goal}</p>
              {w.from ? (
                <p className="xs-week__from">
                  <strong>{r.labels.from}:</strong> <Inline text={w.from} />
                </p>
              ) : null}
              {w.video ? (
                <p className="xs-week__video">
                  <a href={w.video} rel="noopener">
                    {r.labels.video}
                  </a>
                </p>
              ) : null}

              <h3>{r.labels.courses}</h3>
              {w.courses.length ? <CourseList ids={w.courses} week={w.id} labels={r.labels} /> : <p className="xs-week__none">{r.labels.none}</p>}
              {w.optional?.length ? <CourseList ids={w.optional} week={w.id} labels={r.labels} optional /> : null}

              <h3 id={`${w.id}-lab`}>{r.labels.lab}</h3>
              <ul className="xs-tasks">
                {w.lab.map((task, i) => (
                  <li key={i}>
                    <label>
                      <input type="checkbox" data-task={`${w.id}-${i}`} />
                      <span>
                        <Inline text={task} />
                      </span>
                    </label>
                  </li>
                ))}
              </ul>

              <p className="xs-week__done">
                <strong>{r.labels.done}:</strong> {w.done}
              </p>

              <div className="xs-week__nav">
                {(["prev", "next"] as const).map((side) => {
                  const to = r.weeks[side === "prev" ? n - 1 : n + 1];
                  return to ? (
                    <a key={side} className={`xs-week__to xs-week__to--${side}`} href={`#${to.id}`}>
                      <span className="xs-week__to-k">{r.labels[side]}</span>
                      <span className="xs-week__to-t">
                        {r.labels.week} {to.week}: {to.title}
                      </span>
                    </a>
                  ) : null;
                })}
              </div>
            </section>
          ))}

          <section id="notes" aria-labelledby="notes-h">
            <h2 id="notes-h">{r.notes.title}</h2>
            <ul>
              {r.notes.points.map((p, i) => (
                <li key={i}>
                  <Inline text={p} />
                </li>
              ))}
            </ul>
          </section>

          {/* A week opened from the map is shown here by main.tsx: its own section, moved in and back. */}
          <dialog className="xs-drawer" data-drawer>
            <form method="dialog" className="xs-drawer__bar">
              <button type="submit">{r.labels.close}</button>
            </form>
            <div className="xs-drawer__body" data-drawer-body />
          </dialog>
        </article>
      </Container>
    </section>
  );
}
