import { Button, Container } from "@xdev-asia/ui";
import type { Content } from "../content/types";
import { hrefFor, type Lang } from "../routes";
import { Checks, More, Section } from "../ui";

/*
  The page of the model fine-tuned for xEdge, at /apps/xedge/model/. In order: what it is and where the files
  are; the test results with what they do not show; how it was made; two sample conversations from the training
  data; what is not done yet. Figures come from eval/results in xdev-asia/xedge-model (one run each, 2026-12-06).
*/

export const MODEL_URL = "https://huggingface.co/xdev-asia/xedge-e2b-v1-litert-lm";
export const DATASET_URL = "https://huggingface.co/datasets/xdev-asia/xedge-tool-calls-vi";
export const CODE_URL = "https://github.com/xdev-asia/xedge-model";

/** Out of 61 requests: right tool, right tool and arguments, seconds for the whole set. In the order of `results.setups`. */
const RESULTS: { tool: number; args: number; seconds: number; ours?: boolean }[] = [
  { tool: 42, args: 41, seconds: 71 },
  { tool: 51, args: 49, seconds: 69 },
  { tool: 58, args: 57, seconds: 509 },
  { tool: 61, args: 59, seconds: 60, ours: true },
];
const CASES = 61;

/** Two conversations from the training data, as generated (conversations 24 and 13). They are Vietnamese in both languages of the page. */
const SAMPLES: { user: string; tool: string; args: string; result: string; reply: string }[] = [
  {
    user: "nhắc em gọi cho mẹ lúc 09:00 ngày mai",
    tool: "set_reminder",
    args: 'title: "Gọi cho mẹ", time: "09:00", date: "tomorrow"',
    result: '{"scheduled":true,"id":45,"title":"Gọi cho mẹ","when":"2027-01-30 09:00"}',
    reply: 'Đã hẹn nhắc "Gọi cho mẹ" lúc 09:00 ngày mai.',
  },
  {
    user: "nhớ giúp em giờ đón con ở trường là 16:45",
    tool: "save_note",
    args: 'text: "Giờ đón con ở trường là 16:45"',
    result: '{"saved":true,"id":31}',
    reply: "Đã lưu ghi chú: Giờ đón con ở trường là 16:45.",
  },
];

const share = (n: number) => `${n} / ${CASES} (${Math.round((n / CASES) * 100)}%)`;

export function XEdgeModel({ c, lang }: { c: Content; lang: Lang }) {
  const m = c.xedgeModel;
  const browse = hrefFor("xedge-dataset", lang);
  return (
    <>
      <section className="xs-section xs-page-top" aria-labelledby="model-h">
        <Container>
          <header className="xs-head">
            <p className="xs-kicker">{m.kicker}</p>
            <h1 id="model-h">{m.title}</h1>
            <p className="xs-lede">{m.lead}</p>
          </header>
          <ul className="xs-chips">
            {m.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <div className="xs-actions-row xs-model__actions">
            <Button href={MODEL_URL} variant="primary" rel="noopener">
              {m.links.model}
            </Button>
            <Button href={browse} variant="secondary">
              {m.links.browse}
            </Button>
          </div>
        </Container>
      </section>

      <Section id="results" title={m.results.title} lede={m.results.body} tone="panel">
        <div className="xs-scroll">
          <table className="xs-table">
            <thead>
              <tr>
                <th scope="col">{m.results.columns[0]}</th>
                <th scope="col" className="xs-num">
                  {m.results.columns[1]}
                </th>
                <th scope="col" className="xs-num">
                  {m.results.columns[2]}
                </th>
                <th scope="col" className="xs-num">
                  {m.results.columns[3]}
                </th>
              </tr>
            </thead>
            <tbody>
              {RESULTS.map((r, i) => (
                <tr key={i} data-ours={r.ours ? "" : undefined}>
                  <th scope="row">{m.results.setups[i]}</th>
                  <td className="xs-num">{share(r.tool)}</td>
                  <td className="xs-num">{share(r.args)}</td>
                  <td className="xs-num">{r.seconds} s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="xs-model__caveats">
          <Checks items={m.results.caveats} />
        </div>
      </Section>

      <Section id="how" title={m.how.title} lede={m.how.body}>
        <ul className="xs-facts">
          {m.how.items.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="samples" title={m.samples.title} lede={m.samples.body} tone="panel">
        <div className="xs-samples">
          {SAMPLES.map((s) => (
            <article key={s.user} className="xs-chat" lang="vi">
              <p className="xs-chat__msg" data-from="user">
                <span>{s.user}</span>
              </p>
              <div className="xs-chat__call">
                <p className="xs-kicker" lang={lang}>
                  {m.browser.toolCall}
                </p>
                <p>
                  <b>{s.tool}</b>({s.args})
                </p>
                <p className="xs-kicker" lang={lang}>
                  {m.browser.result}
                </p>
                <p className="xs-chat__result">{s.result}</p>
              </div>
              <p className="xs-chat__msg" data-from="model">
                <span>{s.reply}</span>
              </p>
            </article>
          ))}
        </div>
        <p className="xs-links">
          <More href={browse}>{m.links.browse}</More>
          <More href={DATASET_URL} external>
            {m.links.dataset}
          </More>
        </p>
      </Section>

      <Section id="limits" title={m.limits.title} lede={m.limits.body}>
        <Checks items={m.limits.points} />
        <p className="xs-links">
          <More href={MODEL_URL} external>
            {m.links.model}
          </More>
          <More href={CODE_URL} external>
            {m.links.code}
          </More>
          <More href={hrefFor("xedge", lang)}>xEdge</More>
        </p>
      </Section>
    </>
  );
}
