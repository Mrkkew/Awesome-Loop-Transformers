'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { categories, categoryZh, lastUpdated, papers, type Category, type Lang } from '../lib/papers';

const notebookUrl = (lang: Lang) => `https://github.com/Mrkkew/Awesome-Loop-Transformers/blob/main/tutorials/loop-transformers${lang === 'zh' ? '.zh-CN' : ''}.ipynb`;
const githubUrl = 'https://github.com/Mrkkew/Awesome-Loop-Transformers';

const copy = {
  en: {
    atlas: 'Bilingual research guide',
    headline: 'Looped', accent: 'Transformers',
    dek: 'Explore how Transformers reuse layers, when extra passes improve reasoning, and what they cost at inference.',
    browse: (count: number) => `Browse ${count} papers`, survey: 'Read the survey', star: 'Star on GitHub',
    tutorial: 'Hands-on tutorial', tutorialTitle: 'Train a Transformer with one shared block.',
    tutorialText: 'Run a small experiment on your CPU, then follow the same ideas through the OpenMythos source code.',
    tutorialCta: 'Start the tutorial', tutorialFiles: 'Tutorial files',
    tutorialSteps: [
      ['01', 'Compare depths', 'Run the same block several times and compare its parameter count with a stack of independent layers.'],
      ['02', 'Learn when to stop', 'Measure when extra passes hurt accuracy, then train a halting head to choose the depth.'],
      ['03', 'Read the source', 'Trace how OpenMythos injects the input, adapts each pass, and decides when to stop.'],
    ],
    tutorialStats: [['205,255', 'parameters'], ['3.25', 'mean passes with ACT'], ['~1 min', 'CPU training']],
    papers: 'papers in the catalog', recent: 'from 2024 onward', tracks: 'research tracks', languages: 'languages',
    visualTitle: 'One block, multiple passes', visualCaption: 'Each pass feeds the updated hidden state back into the same block.',
    input: 'Input tokens', shared: 'Shared core', refine: 'Refine × N', output: 'Output',
    concept: 'CORE MECHANISM', conceptTitle: 'How a loop adds depth',
    conceptText: 'A conventional Transformer passes a hidden state from one layer to the next. A looped Transformer sends it back through the same block, adding computation without storing another copy of the weights.',
    conceptSteps: [
      ['01', 'Share', 'Reuse one learned block across depth.'],
      ['02', 'Refine', 'Update the latent state on every pass.'],
      ['03', 'Adapt', 'Some models also learn how many passes each input needs.'],
    ],
    route: 'Reading guide', routeText: 'Five questions to start with',
    catalog: 'Paper catalog', all: 'All topics', topic: 'Topic', years: 'Year range',
    search: 'Title, author, or arXiv ID', recentOnly: '2024–present', allYears: 'All years',
    results: (count: number) => count === 1 ? '1 result' : count + ' results',
    empty: 'No papers match these filters.', reset: 'Clear filters',
    paper: 'Paper', code: 'Code', project: 'Project', key: 'Key work',
    broaderTitle: 'Why include broader latent reasoning?',
    broaderText: 'Coconut, HRM, TRM, implicit CoT, and related methods do not necessarily use a looped Transformer, but they also extend reasoning through iterative computation in latent states. To keep the scope clear, representative work is collected in a separate “Broader Latent Reasoning” track.',
    method: 'CURATION STANDARD',
    methodText: 'How we select papers',
    methodDetail: 'We aim to cover looped Transformers broadly and select representative papers on related forms of latent reasoning. Dates mark the first public release. Links lead to the original papers and resources from the authors.',
    include: 'Included', includeItems: ['Weight-tied or recurrent-depth Transformer blocks', 'Learned halting, routing, stability, and loop systems', 'Direct analyses and applications of looped models', 'Closely related latent-state reasoning research'],
    exclude: 'Out of scope', excludeItems: ['Agent loops or repeated API calls', 'Ordinary RNNs without a latent-reasoning connection', 'Entries supported only by secondary summaries', 'Unverifiable or mismatched repositories'],
    updated: 'Updated', contribute: 'Found something missing?', contributeText: 'Star the repository to follow updates, or open an issue with a primary-source link and a short note on the method.', suggest: 'Suggest a paper',
  },
  zh: {
    atlas: '双语论文与代码',
    headline: '循环 Transformer', accent: '研究导读',
    dek: '同一组 Transformer 层多算几轮，哪些任务会受益？推理开销会增加多少？',
    browse: (count: number) => `浏览 ${count} 篇论文`, survey: '阅读综述', star: '前往 GitHub 点 Star',
    tutorial: '动手教程', tutorialTitle: '从一个共享模块开始，训练循环 Transformer。',
    tutorialText: '先在 CPU 上完成一组小实验，再对照 OpenMythos 源码，看看真实模型如何实现循环计算。',
    tutorialCta: '打开教程', tutorialFiles: '教程文件',
    tutorialSteps: [
      ['01', '比较不同深度', '让同一个模块重复执行多次，和逐层增加独立模块的模型比较参数量。'],
      ['02', '学习何时停止', '观察多算几轮反而答错的情况，再训练一个停机头，让模型自己选择循环次数。'],
      ['03', '对照源码', '看看 OpenMythos 如何注入输入、调节各轮计算并决定何时停止。'],
    ],
    tutorialStats: [['205,255', '模型参数量'], ['3.25', 'ACT 平均循环次数'], ['约 1 分钟', 'CPU 训练时间']],
    papers: '篇论文', recent: '篇自 2024 年起公开', tracks: '个研究方向', languages: '种语言',
    visualTitle: '同一模块，多轮计算', visualCaption: '把更新后的隐状态送回同一个模块。',
    input: '输入 token', shared: '共享核心', refine: '循环细化 × N', output: '输出',
    concept: '核心机制', conceptTitle: '循环如何增加计算深度？',
    conceptText: '普通 Transformer 把隐状态传给下一层。循环 Transformer 则把输出送回同一个模块，让它继续处理更新后的状态。每多算一轮，都不必再存一份权重。',
    conceptSteps: [
      ['01', '共享', '在不同深度复用同一组权重。'],
      ['02', '细化', '每次循环继续更新隐状态。'],
      ['03', '按需调节', '有些模型还能学会为不同输入分配不同的循环次数。'],
    ],
    route: '阅读路线', routeText: '从五个问题读起',
    catalog: '论文目录', all: '全部主题', topic: '研究方向', years: '年份范围',
    search: '搜索标题、作者或 arXiv 编号', recentOnly: '2024 至今', allYears: '全部年份',
    results: (count: number) => count + ' 篇论文',
    empty: '没有找到符合条件的论文。', reset: '清除筛选条件',
    paper: '论文', code: '代码', project: '主页', key: '重点工作',
    broaderTitle: '为什么收录广义潜在推理？',
    broaderText: 'Coconut、HRM、TRM、隐式 CoT 等方法不一定采用 Loop Transformer，但同样通过隐状态中的迭代计算扩展推理过程。为避免范围混淆，相关工作单列为“广义潜在推理”，仅收录具有代表性的研究。',
    method: '收录原则',
    methodText: '我们如何选论文',
    methodDetail: '核心方向尽量覆盖 Loop Transformer 的主要工作；范围更广的潜在推理则选取代表性研究。日期以首次公开时间为准，链接优先指向论文、代码或项目的官方页面。',
    include: '收录范围', includeItems: ['权重共享或循环深度 Transformer', '停止、路由、稳定性与循环系统研究', '直接分析或应用循环模型的工作', '与主题紧密相关的隐空间推理研究'],
    exclude: '不在范围', excludeItems: ['Agent 循环或重复 API 调用', '与潜在推理无关的普通 RNN', '只有二手介绍、缺少论文原文的工作', '与论文不匹配的代码仓库'],
    updated: '最近更新', contribute: '发现遗漏或错误？', contributeText: '在 GitHub 上 Star 以关注更新，也欢迎通过 Issue 提交论文原始链接和简要说明。', suggest: '推荐论文',
  },
};

const route = [
  { n: '01', category: 'Foundations & Theory', en: 'Why loop?', zh: '为什么循环？', detailEn: 'Universal Transformers and programmable computation', detailZh: 'Universal Transformer 与可编程计算' },
  { n: '02', category: 'Training & Analysis', en: 'How do loops learn?', zh: '如何训练共享模块？', detailEn: 'Optimization, stability, and learned algorithms', detailZh: '优化方法、训练稳定性与算法学习' },
  { n: '03', category: 'Architectures & Scaling', en: 'Can it scale?', zh: '如何扩大规模？', detailEn: 'Shared layers, mixture of experts, and scaling laws', detailZh: '层共享、混合专家与扩展规律' },
  { n: '04', category: 'Adaptive Compute', en: 'When should it stop?', zh: '何时停止？', detailEn: 'Routing, halting, and compute budgets', detailZh: '路由、停止机制与计算预算' },
  { n: '05', category: 'Systems & Applications', en: 'How fast can it run?', zh: '推理能有多快？', detailEn: 'Parallel decoding, latency, and KV memory', detailZh: '并行解码、延迟与 KV 缓存' },
] as const;

const survey = papers.find((item) => item.id === '2612.21644');
const newestFirst = [...papers].sort((a, b) => b.date.localeCompare(a.date));
const recentCount = papers.filter((item) => item.date >= '2024-01-01').length;
const broaderCount = papers.filter((item) => item.category === 'Broader Latent Reasoning').length;

export default function Home() {
  const [lang, setLang] = useState<Lang>('en');
  const [category, setCategory] = useState<'All' | Category>('All');
  const [query, setQuery] = useState('');
  const [recentOnly, setRecentOnly] = useState(false);
  const t = copy[lang];
  const tutorialUrl = notebookUrl(lang);

  function showTopic(topic: Category | 'All') {
    setCategory(topic);
    setQuery('');
    setRecentOnly(false);
  }

  function revealResults() {
    const catalog = document.getElementById('catalog');
    if (catalog && catalog.getBoundingClientRect().top < 0) {
      catalog.scrollIntoView({ behavior: 'instant' });
    }
  }

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase()
      .replace(/^(?:arxiv:\s*|https?:\/\/arxiv\.org\/(?:abs|pdf)\/)/, '')
      .replace(/^(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/, '$1');
    return newestFirst.filter((item) => {
      if (recentOnly && item.date < '2024-01-01') return false;
      if (!term) return true;
      return [item.id, item.paper, item.title, item.authors, item.venue, item.category, categoryZh[item.category],
        item.summary.en, item.summary.zh, ...item.tags].some((value) => value.toLowerCase().includes(term));
    });
  }, [query, recentOnly]);
  const filtered = category === 'All' ? matches : matches.filter((item) => item.category === category);
  const topics = categories.map((item) => ({
    id: item,
    name: lang === 'en' ? item : categoryZh[item],
    count: matches.filter((paper) => paper.category === item).length,
  }));

  return (
    <main lang={lang === 'en' ? 'en' : 'zh-CN'}>
      <nav className="nav-shell">
        <a className="wordmark" href="#top"><span className="loop-mark">∞</span><span>Awesome Loop Transformers</span></a>
        <div className="nav-links"><a href="#tutorial">{lang === 'en' ? 'Tutorial' : '动手教程'}</a><a href="#route">{lang === 'en' ? 'Reading route' : '阅读路线'}</a><a href="#catalog">{lang === 'en' ? 'Catalog' : '论文目录'}</a><a href="#method">{lang === 'en' ? 'Method' : '收录原则'}</a></div>
        <div className="nav-actions">
          <button className="language-pill" onClick={() => setLang(lang === 'en' ? 'zh' : 'en')} aria-label={lang === 'en' ? 'Switch to Chinese' : '切换到英文'}>{lang === 'en' ? '中文' : 'EN'}</button>
          <a className="github-link" href={githubUrl} target="_blank" rel="noreferrer">★ GitHub</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" />{t.atlas}</p>
          <h1>{t.headline} <em>{t.accent}</em></h1>
          <p className="dek">{t.dek}</p>
          <div className="hero-actions">
            <a className="star-button" href="#catalog" onClick={() => showTopic('All')}>{t.browse(papers.length)}</a>
            <a className="secondary-button" href={tutorialUrl} target="_blank" rel="noreferrer">{t.tutorialCta}</a>
          </div>
          <div className="hero-proof">
            {survey && <a className="hero-text-link" href={survey.paper} target="_blank" rel="noreferrer">{t.survey}</a>}
            <span>{t.updated} <time dateTime={lastUpdated}>{lastUpdated}</time></span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-heading"><h2>{t.visualTitle}</h2><p>{t.visualCaption}</p></div>
          <div className="visual-frame">
            <Image src="/loop-architecture.jpg" alt={lang === 'en' ? 'A shared neural block repeatedly refining a latent state' : '共享神经模块在循环中反复更新隐状态'} width={1536} height={1024} priority />
            <div className="visual-glow" />
          </div>
          <div className="visual-legend"><span><b>01</b>{t.input}</span><span><b>02</b>{t.shared}</span><span><b>03</b>{t.refine}</span><span><b>04</b>{t.output}</span></div>
        </div>
      </section>

      <section className="proof-strip" aria-label={lang === 'en' ? 'Catalog statistics' : '目录统计'}>
        <div><strong>{papers.length}</strong><span>{t.papers}</span></div>
        <div><strong>{recentCount}</strong><span>{t.recent}</span></div>
        <div><strong>{categories.length}</strong><span>{t.tracks}</span></div>
        <div><strong>2</strong><span>{t.languages}</span></div>
        <a href={githubUrl} target="_blank" rel="noreferrer"><span>{lang === 'en' ? 'Follow the project' : '关注项目更新'}</span><strong>GitHub ↗</strong></a>
      </section>

      <section className="tutorial-band" id="tutorial">
        <div className="tutorial-lead">
          <p className="eyebrow"><span className="tutorial-dot" />{t.tutorial}</p>
          <h2>{t.tutorialTitle}</h2>
          <p className="tutorial-dek">{t.tutorialText}</p>
          <div className="tutorial-actions">
            <a className="tutorial-button" href={tutorialUrl} target="_blank" rel="noreferrer">{t.tutorialCta}</a>
            <a className="tutorial-ghost" href={`${githubUrl}/tree/main/tutorials`} target="_blank" rel="noreferrer">{t.tutorialFiles}</a>
            <a className="tutorial-ghost" href={`https://colab.research.google.com/github/Mrkkew/Awesome-Loop-Transformers/blob/main/tutorials/loop-transformers${lang === 'zh' ? '.zh-CN' : ''}.ipynb`} target="_blank" rel="noreferrer">Colab ↗</a>
          </div>
          <ul className="tutorial-stats">
            {t.tutorialStats.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
          </ul>
        </div>
        <div className="tutorial-cards">
          {t.tutorialSteps.map(([number, title, detail]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}
        </div>
      </section>

      <section className="thesis-section">
        <div className="thesis-intro"><p className="eyebrow">{t.concept}</p><h2>{t.conceptTitle}</h2><p>{t.conceptText}</p></div>
        <div className="concept-flow">
          {t.conceptSteps.map(([number, title, detail]) => <div className="concept-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{detail}</p></div></div>)}
        </div>
      </section>

      <section className="route-section" id="route">
        <div className="section-heading"><div><p className="eyebrow">{t.route}</p><h2>{t.routeText}</h2></div><span className="section-number">01—05</span></div>
        <div className="route-list">
          {route.map((item) => (
            <a className="route-item" key={item.n} href="#catalog" onClick={() => showTopic(item.category)}>
              <span>{item.n}</span><h3>{item[lang]}</h3>
              <p>{lang === 'en' ? item.detailEn : item.detailZh}</p>
              <b>{lang === 'en' ? item.category : categoryZh[item.category]}</b>
            </a>
          ))}
        </div>
      </section>

      <section className="broader-note">
        <div className="broader-number">{broaderCount}<span>{t.papers}</span></div><div><p className="eyebrow">{lang === 'en' ? 'EXTENDED SCOPE' : '扩展范围'}</p><h2>{t.broaderTitle}</h2><p>{t.broaderText}</p></div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading catalog-heading">
          <h2>{t.catalog}</h2>
          <span className="result-count" role="status">{t.results(filtered.length)}</span>
        </div>
        <div className="catalog-tools" onChange={revealResults}>
          <label className="search-box">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
            </svg>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} />
          </label>
          <select className="topic-select" aria-label={t.topic} value={category} onChange={(event) => setCategory(event.target.value as Category | 'All')}>
            <option value="All">{t.all} ({matches.length})</option>
            {topics.map(({ id, name, count }) => <option key={id} value={id}>{name} ({count})</option>)}
          </select>
          <select aria-label={t.years} value={recentOnly ? 'recent' : 'all'} onChange={(event) => setRecentOnly(event.target.value === 'recent')}>
            <option value="all">{t.allYears}</option>
            <option value="recent">{t.recentOnly}</option>
          </select>
        </div>
        <div className="category-tabs" role="group" aria-label={t.topic}>
          <button aria-pressed={category === 'All'} onClick={() => setCategory('All')}>{t.all}<span>{matches.length}</span></button>
          {topics.map(({ id, name, count }) => (
            <button key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>{name}<span>{count}</span></button>
          ))}
        </div>
        <div className="paper-list">
          {filtered.length === 0 && (
            <div className="empty-results">
              <p>{t.empty}</p>
              <button onClick={() => showTopic('All')}>{t.reset}</button>
            </div>
          )}
          {filtered.map((item, index) => (
            <article className="paper-row" key={item.id}>
              <div className="paper-index">{String(index + 1).padStart(2, '0')}</div>
              <div className="paper-main">
                <div className="paper-meta"><time>{item.date}</time><span>{item.venue}</span>{item.foundation && <b>{t.key}</b>}<i>{lang === 'en' ? item.category : categoryZh[item.category]}</i></div>
                <h3><a href={item.paper} target="_blank" rel="noreferrer">{item.title}</a></h3>
                <p className="authors">{item.authors}</p><p className="summary">{item.summary[lang]}</p>
                <div className="tag-list">{item.tags.filter(tag => tag !== 'broader-scope').map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <div className="paper-links"><a href={item.paper} target="_blank" rel="noreferrer">{t.paper} ↗</a>{item.code && <a href={item.code} target="_blank" rel="noreferrer">{t.code} ↗</a>}{item.project && <a href={item.project} target="_blank" rel="noreferrer">{t.project} ↗</a>}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="method-section" id="method">
        <div className="method-intro"><p className="eyebrow">{t.method}</p><h2>{t.methodText}</h2><p>{t.methodDetail}</p></div>
        <div className="method-columns"><div><h3>✓ {t.include}</h3>{t.includeItems.map(item => <p key={item}>{item}</p>)}</div><div><h3>× {t.exclude}</h3>{t.excludeItems.map(item => <p key={item}>{item}</p>)}</div></div>
      </section>

      <section className="contribute-section">
        <div><p className="eyebrow">{lang === 'en' ? 'Contribute' : '参与贡献'}</p><h2>{t.contribute}</h2><p>{t.contributeText}</p></div>
        <div className="contribute-actions"><a className="star-button light" href={githubUrl} target="_blank" rel="noreferrer">★ {t.star}</a><a className="text-link" href={`${githubUrl}/issues/new?template=paper-suggestion.yml`} target="_blank" rel="noreferrer">{t.suggest} ↗</a></div>
      </section>
      <footer><a className="wordmark" href="#top"><span className="loop-mark">∞</span><span>Awesome Loop Transformers</span></a><p>{lang === 'en' ? 'A bilingual map of recurrent depth and latent reasoning.' : '循环深度与潜在推理双语研究图谱。'}</p><a href={githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a></footer>
    </main>
  );
}
