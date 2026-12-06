import { Container } from "@xdev-asia/ui";
import type { Content } from "../content/types";
import { hrefFor, type Lang } from "../routes";
import { More } from "../ui";
import { DATASET_URL } from "./XEdgeModel";

/*
  The dataset browser, at /apps/xedge/model/dataset/: every training conversation and the test set of the model
  fine-tuned for xEdge. This page prints the frame (tabs, filters, pager, the words) and src/dataset.ts fills it
  from one JSON file on this site. It is the one page that needs script: 3,000 conversations do not fit in the
  HTML, so without script the page says where the same files can be read.
*/

/** Built by scripts/build_site.py in xdev-asia/xedge-model; copy the new file here when the data changes. */
const DATA = "/assets/apps/xedge/model/data.json";

export function XEdgeDataset({ c, lang }: { c: Content; lang: Lang }) {
  const b = c.xedgeModel.browser;
  return (
    <section className="xs-section xs-page-top" aria-labelledby="dataset-h">
      <Container>
        <header className="xs-head">
          <p className="xs-kicker">{c.xedgeModel.kicker}</p>
          <h1 id="dataset-h">{b.title}</h1>
          <p className="xs-lede">{b.lead}</p>
        </header>

        <noscript>
          <p className="xs-note">{b.noscript}</p>
        </noscript>

        <div className="xs-data" data-dataset data-src={DATA} data-labels={JSON.stringify(b)}>
          <div className="xs-data__tabs" role="tablist">
            <button type="button" role="tab" data-tab="train" aria-selected="true">
              {b.tabTrain}
            </button>
            <button type="button" role="tab" data-tab="test" aria-selected="false">
              {b.tabTest}
            </button>
          </div>

          <div className="xs-data__layout" data-view="train">
            <div className="xs-data__filters">
              <label>
                <span className="xs-kicker">{b.search}</span>
                <input type="search" data-search placeholder={b.searchHint} />
              </label>
              <label>
                <span className="xs-kicker">{b.language}</span>
                <select data-lang>
                  <option value="">{b.all}</option>
                  <option value="vi">{b.vietnamese}</option>
                  <option value="en">{b.english}</option>
                </select>
              </label>
              <div>
                <h2 className="xs-kicker">{b.tool}</h2>
                <div className="xs-data__tools" data-tools />
              </div>
            </div>
            <div>
              <div className="xs-data__bar">
                <p data-count aria-live="polite">
                  {b.loading}
                </p>
                <div className="xs-data__pager">
                  <button type="button" data-prev disabled>
                    {b.prev}
                  </button>
                  <span data-page />
                  <button type="button" data-next disabled>
                    {b.next}
                  </button>
                </div>
              </div>
              <div data-list />
            </div>
          </div>

          <div data-view="test" hidden>
            <p className="xs-note xs-data__note">{b.testNote}</p>
            <div className="xs-scroll">
              <table className="xs-table" data-cases />
            </div>
          </div>
        </div>

        <p className="xs-links">
          <More href={hrefFor("xedge-model", lang)}>{b.back}</More>
          <More href={DATASET_URL} external>
            {c.xedgeModel.links.dataset}
          </More>
        </p>
      </Container>
    </section>
  );
}
