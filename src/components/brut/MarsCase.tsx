import Image from 'next/image';
import type { Locale } from '@/lib/i18n/types';
import { marsCopy, marsRepository, marsPlayUrl } from '@/data/mars';
import BackToWork from './BackToWork';
import MarsVideo from './MarsVideo';
import s from './MarsCase.module.css';

const root = '/cases/mars-last-stand';

function Frame({
  file, caption, width = 1280, height = 720, priority = false, className = '',
}: {
  file: string; caption: string; width?: number; height?: number;
  priority?: boolean; className?: string;
}) {
  const src = `${root}/${file}`;
  return <figure className={`${s.frame} ${className}`}>
    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={caption} className={s.imageLink}>
      <Image src={src} alt={caption} width={width} height={height} priority={priority} sizes="(max-width: 800px) 100vw, (max-width: 1440px) 85vw, 1400px" className={s.image} />
      <span className={s.inspect} aria-hidden="true">↗</span>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}

export default function MarsCase({ locale }: { locale: Locale }) {
  const c = marsCopy[locale];
  const video = (key: keyof typeof c.footage, file: string, options: { className?: string; priority?: boolean; id?: string } = {}) => <MarsVideo
    file={`${file}.mp4?v=20261031-r3`} poster={`${file}-poster-r3.webp`} title={c.footage[key][0]} caption={c.footage[key][1]}
    label={c.footageLabel} playLabel={c.playVideo} fullscreenLabel={c.fullscreenVideo} errorLabel={c.videoError}
    {...options}
  />;
  return <article className={s.case}>
    <div className={s.topline}>
      <BackToWork locale={locale} slug="mars-last-stand">← {c.back}</BackToWork>
      <span className={s.toplineMeta}>2026 / MARS: LAST STAND</span>
    </div>

    <header className={s.hero}>
      <div className={s.heroCopy}>
        <p className={s.eyebrow}>— {c.stage}</p>
        <h1><span>MARS:</span><br />LAST STAND</h1>
        <p className={s.heroThesis}>{c.subtitle}</p>
        <p className={s.heroLead}>{c.lead}</p>
        <div className={s.heroActions}>
          {marsPlayUrl && <a className={s.watchAction} href={marsPlayUrl} target="_blank" rel="noopener noreferrer">{c.play} ↗</a>}
          <a className={s.sourceAction} href={marsRepository.url} target="_blank" rel="noopener noreferrer">{c.source} ↗</a>
          <a className={s.sourceAction} href="#gameplay">▶ <span>{c.watch}</span> <span aria-hidden="true">↘</span></a>
        </div>
        {marsRepository.visibility === 'private' && <p className={s.repositoryAccess}>{c.repositoryAccess}</p>}
        <div className={s.heroRole}><span>{c.role}</span><span>{c.browserGame}</span></div>
      </div>
      {video('showcase', 'mars-gameplay-showcase', { id: 'gameplay', priority: true, className: s.heroFrame })}
    </header>

    <nav className={s.nav} aria-label={c.caseFile}>
      <span>{c.caseFile}</span>
      <div>{c.nav.map((label, i) => <a key={label} href={`#${['challenge', 'systems', 'art-direction', 'status'][i]}`}>{label}</a>)}</div>
    </nav>

    <section className={s.scope} aria-label={c.scopeLabel}>
      <div className={s.scopeHeading}><span className={s.eyebrow}>{c.scopeLabel}</span><p>{c.scopeNote}</p></div>
      {c.scope.map((item, i) => <div className={s.scopeItem} key={item}><strong>{String(i + 1).padStart(2, '0')}</strong><span>{item}</span></div>)}
    </section>

    <section id="challenge" className={`${s.section} ${s.challenge}`}>
      <div className={s.sectionIntro}><p className={s.eyebrow}>{c.challengeLabel}</p><h2>{c.challengeTitle}</h2><p>{c.challengeText}</p></div>
      <div className={s.stateLine} aria-label={c.decisionLine.join(', ')}>
        {c.decisionLine.map((item, i) => <span key={item}>{String(i + 1).padStart(2, '0')} / {item}{i < 2 && <b aria-hidden="true"> → </b>}</span>)}
      </div>
    </section>

    <div id="systems" className={s.systems}>
      <section className={s.section}>
        <div className={s.sectionIntro}><p className={s.eyebrow}>{c.threatLabel}</p><h2>{c.threatTitle}</h2><p>{c.threatText}</p></div>
        <Frame file="10-character-lineup.webp" caption={c.castCaption} width={960} height={720} />
        <ol className={s.roleGrid}>{c.roles.map(([name, behavior], i) => <li key={name}><span>{String(i + 1).padStart(2, '0')}</span><strong>{name}</strong><small>{behavior}</small></li>)}</ol>
      </section>

      <section className={`${s.section} ${s.splitSection}`}>
        <div className={s.sectionIntro}><p className={s.eyebrow}>{c.pacingLabel}</p><h2>{c.pacingTitle}</h2><p>{c.pacingText}</p><ol className={s.flow}>{c.flow.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol></div>
        <Frame file="09-upgrade-ui.webp" caption={c.upgradeCaption} />
      </section>

      <section className={`${s.section} ${s.splitSection} ${s.world}`}>
        {video('destruction', 'mars-environment-destruction', { className: s.destructionVideo })}
        <div className={s.sectionIntro}><p className={s.eyebrow}>{c.worldLabel}</p><h2>{c.worldTitle}</h2><p>{c.worldText}</p></div>
      </section>

      <section className={s.section}>
        <div className={s.sectionIntro}><p className={s.eyebrow}>{c.bossLabel}</p><h2>{c.bossTitle}</h2><p>{c.bossText}</p></div>
        <div className={s.bossGrid}>
          {video('hive', 'mars-hive-tyrant-boss')}
          <Frame file="04-multiple-bosses.webp" caption={c.multiCaption} />
        </div>
      </section>

      <section className={`${s.section} ${s.splitSection} ${s.blackout}`}>
        <div className={s.sectionIntro}><p className={s.eyebrow}>{c.blackoutLabel}</p><h2>{c.blackoutTitle}</h2><p>{c.blackoutText}</p></div>
        {video('blackout', 'mars-blackout-protocol')}
      </section>

      <section className={`${s.section} ${s.blackoutBoss}`}>
        <div className={s.sectionIntro}><p className={s.eyebrow}>{c.blackoutBossLabel}</p><h2>{c.blackoutBossTitle}</h2><p>{c.blackoutBossText}</p></div>
        {video('blackoutBoss', 'mars-blackout-boss')}
      </section>
    </div>

    <section id="art-direction" className={`${s.section} ${s.art}`}>
      <div className={s.sectionIntro}><p className={s.eyebrow}>{c.artLabel}</p><h2>{c.artTitle}</h2><p>{c.artText}</p></div>
      <Frame file="01-hero-art.webp" caption={c.illustrationCaption} width={1672} height={941} />
      <Frame file="02-main-menu.webp" caption={c.menuCaption} />
    </section>

    <section className={`${s.section} ${s.ownership}`}>
      <div className={s.sectionIntro}><p className={s.eyebrow}>{c.roleLabel}</p><h2>{c.roleTitle}</h2><p>{c.roleText}</p></div>
      <aside>{c.authorship}</aside>
    </section>

    <section id="status" className={`${s.section} ${s.status}`}>
      <div className={s.sectionIntro}><p className={s.eyebrow}>{c.statusLabel}</p><h2>{c.statusTitle}</h2><p>{c.statusText}</p></div>
      <div className={s.statusGrid}><p>{c.validation}</p><p>{c.limitation}</p></div>
      <p className={s.rights}>{c.rights}</p>
    </section>

    <footer className={s.footer}><span>MARS: LAST STAND / 2026</span><BackToWork locale={locale} slug="mars-last-stand">{c.close} ↗</BackToWork></footer>
  </article>;
}
