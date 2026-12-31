import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { projects, type Project } from "@/content/projects";
import { shots } from "@/content/shots";
import { CurtainLink } from "@/components/chrome/Curtain";
import { EnterOnView } from "@/components/ui/EnterOnView";
import { enterStep } from "@/components/ui/enterStep";
import { MetaList, type MetaGroup } from "@/components/ui/MetaList";
import { machines } from "@/components/machine/machines";
import { Machine } from "@/components/machine/Machine";
import { MachineApart } from "@/components/machine/MachineApart";
import { MachineLook } from "@/components/machine/MachineLook";
import { Screen } from "@/components/shots/Screen";
import { matStyle, projectItems } from "./items";
import { Name } from "./Name";
import { ProjectDock } from "./ProjectDock";
import styles from "./case.module.css";

interface Props {
  locale: Locale;
  project: Project;
}

/**
 * A project's page: its machine at full size on its colour, its real screens, the story beside the
 * technical data, the figures, the machine taken apart with a numbered legend, and the next project.
 */
export function CaseStudy({ locale, project }: Props) {
  const t = getDictionary(locale);
  const items = projectItems(locale);
  const index = projects.indexOf(project);
  const item = items[index]!;
  const next = items[(index + 1) % items.length]!;
  const { parts } = machines[project.slug]!;
  const [main, ...others] = shots[project.slug] ?? [];
  const story = project.story?.[locale];

  const meta: MetaGroup[] = [
    { label: t.work.role, values: project.role[locale] },
    { label: t.work.stack, values: project.stack },
    { label: t.work.launch, values: [item.launch] },
    { label: t.work.status, values: [item.status] },
    ...(project.links ? [{ label: t.work.links, values: project.links }] : []),
  ];

  return (
    <article className={styles.case} style={matStyle(item)}>
      <EnterOnView />
      <MachineLook />
      <header className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.kind}>{`${item.category} · ${item.status}`}</p>
          <h1 className={`type-display ${styles.name}`}>
            <Name>{item.name}</Name>
          </h1>
          <p className={styles.summary}>{item.summary}</p>
        </div>
        <div data-case-cover className={styles.heroArt}>
          <Machine slug={item.slug} alt={item.alt} />
        </div>
      </header>

      {main && (
        <section aria-labelledby="screens-title" className={styles.screens}>
          <div className={styles.screensHead}>
            <h2 id="screens-title" className={`type-display ${styles.legendTitle}`}>
              {t.work.screens}
            </h2>
            <p>{t.work.sample}</p>
          </div>
          <figure className={styles.main}>
            <Screen
              shot={main}
              locale={locale}
              sizes="(min-width: 80rem) 76rem, (min-width: 48rem) 100vw, 170vw"
              square
            />
            <figcaption>{main.caption[locale]}</figcaption>
          </figure>
          <div className={styles.others} data-count={others.length}>
            {others.map((shot) => (
              <figure key={shot.alt.en}>
                <Screen
                  shot={shot}
                  locale={locale}
                  sizes="(min-width: 64rem) 31vw, (min-width: 48rem) 100vw, 170vw"
                  square
                />
                <figcaption>{shot.caption[locale]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className={styles.about}>
        <div data-enter-view className={styles.meta}>
          <MetaList groups={meta} />
        </div>
        <div data-enter-view style={enterStep(1)} className={styles.body}>
          {story ? (
            <>
              {(["problem", "did", "changes"] as const).map((part) => (
                <div key={part} className={styles.part}>
                  <h2 className={`type-display ${styles.partTitle}`}>{t.work[part]}</h2>
                  {story[part].map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ))}
            </>
          ) : (
            <>
              <h2 className="sr-only">{t.work.about}</h2>
              {project.body?.[locale].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </>
          )}
        </div>
      </section>

      <ul aria-label={t.work.numbers} className={styles.numbers}>
        {item.numbers.map((number, step) => (
          <li key={number.label} data-enter-view style={enterStep(step)}>
            <span className={`type-display ${styles.value}`}>{number.value}</span>
            <span className={styles.label}>{number.label}</span>
          </li>
        ))}
      </ul>

      <section aria-labelledby="apart-title" className={styles.apart}>
        <MachineApart slug={item.slug} alt={item.alt} />
        <div className={styles.legend}>
          <h2 id="apart-title" className={`type-display ${styles.legendTitle}`}>
            {t.work.apart}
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
        <p>{t.work.next}</p>
        <CurtainLink href={next.href} label={next.name} className={`type-display ${styles.nextName}`}>
          <Name>{next.name}</Name> <span aria-hidden>→</span>
        </CurtainLink>
        <div className={styles.nextArt}>
          <Machine slug={next.slug} alt="" />
        </div>
      </div>
      <ProjectDock items={items} label={t.work.title} current={item.slug} />
    </article>
  );
}
