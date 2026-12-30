import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Project } from "@/content/projects";
import { CurtainLink } from "@/components/chrome/Curtain";
import { EnterOnView } from "@/components/ui/EnterOnView";
import { enterStep } from "@/components/ui/enterStep";
import { MetaList, type MetaGroup } from "@/components/ui/MetaList";
import { projectDetail } from "@/components/work/slides";
import { labItems, matStyle } from "./items";
import { machines } from "./machines";
import { Model } from "./Model";
import { ModelApart } from "./ModelApart";
import { ModelTurn } from "./ModelTurn";
import { Name } from "./Name";
import { ProjectDock } from "./ProjectDock";
import { labCopy, type VariantId } from "./variants";
import lab from "./lab.module.css";
import styles from "./case.module.css";

interface Props {
  locale: Locale;
  variant: VariantId;
  project: Project;
}

/**
 * A project's page: its machine at full size on its colour, the figures, the text beside the
 * technical data, the machine taken apart with a numbered legend, and the next project.
 */
export function CaseStudy({ locale, variant, project }: Props) {
  const t = getDictionary(locale);
  const copy = labCopy[locale];
  const items = labItems(locale, variant);
  const index = items.findIndex((item) => item.slug === project.slug);
  const item = items[index]!;
  const next = items[(index + 1) % items.length]!;
  const detail = projectDetail(project, locale);
  const { parts } = machines[project.slug]!;

  const meta: MetaGroup[] = [
    { label: t.work.role, values: detail.role },
    { label: t.work.stack, values: detail.stack },
    { label: t.work.launchShort, values: [detail.launch] },
    { label: t.work.status, values: [detail.status] },
    ...(detail.links.length > 0 ? [{ label: t.work.links, values: detail.links }] : []),
  ];

  return (
    <article className={styles.case} style={matStyle(item)}>
      <EnterOnView />
      <ModelTurn />
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kind}>{`${item.category} · ${item.status}`}</p>
          <h1 className={`${lab.display} ${styles.name}`}>
            <Name>{item.name}</Name>
          </h1>
          <p className={styles.summary}>{item.summary}</p>
        </div>
        <div data-case-cover className={styles.heroArt}>
          <Model slug={item.slug} alt={item.alt} priority />
        </div>
      </header>

      <ul aria-label={t.work.numbers} className={styles.numbers}>
        {item.numbers.map((number, step) => (
          <li key={number.label} data-enter-view style={enterStep(step)}>
            <span className={`${lab.display} ${styles.value}`}>{number.value}</span>
            <span className={styles.label}>{number.label}</span>
          </li>
        ))}
      </ul>

      <section className={styles.about}>
        <div data-enter-view className={styles.meta}>
          <MetaList groups={meta} />
        </div>
        <div data-enter-view style={enterStep(1)} className={styles.body}>
          <h2 className="sr-only">{t.work.about}</h2>
          {detail.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section aria-labelledby="apart-title" className={styles.apart}>
        <ModelApart slug={item.slug} alt={item.alt} parts={parts.map(({ part }) => part)} />
        <div className={styles.legend}>
          <h2 id="apart-title" className={`${lab.display} ${styles.legendTitle}`}>
            {copy.apart}
          </h2>
          <ol>
            {parts.map(({ part, title, text }, order) => (
              <li key={part} data-line={order + 1}>
                <span aria-hidden className={styles.number}>
                  {order + 1}
                </span>
                <div>
                  <h3>{title[locale]}</h3>
                  <p>{text[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div data-item className={styles.next} style={matStyle(next)}>
        <p>{copy.next}</p>
        <CurtainLink href={next.href} label={next.name} className={`${lab.display} ${styles.nextName}`}>
          <Name>{next.name}</Name> <span aria-hidden>→</span>
        </CurtainLink>
        <div className={styles.nextArt}>
          <Model slug={next.slug} alt="" sizes="(min-width: 64rem) 45vw, 100vw" />
        </div>
      </div>
      <ProjectDock items={items} label={copy.projects} current={item.slug} />
    </article>
  );
}
