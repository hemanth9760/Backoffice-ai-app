import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Bot,
  Check,
  ChevronRight,
  CircleDollarSign,
  Cloud,
  Layers3,
  LineChart,
  ListChecks,
  LockKeyhole,
  Menu,
  MessageSquareText,
  MousePointer2,
  PanelTop,
  Play,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  X,
  type LucideIcon,
} from 'lucide-react';

const logoSrc = '/images/file_0000000027dc81fa8272e3956573e2e3.png';
const bannerSrc = '/images/file_0000000017e08230b16c272bd5cfa1fd.png';

type Feature = {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bullets: string[];
};

const features: Feature[] = [
  {
    id: 'intelligence',
    label: 'Business intelligence',
    title: 'See the signal behind every number.',
    description:
      'OPERIX AI turns scattered operational data into a clear daily view of performance, risk, and opportunity.',
    icon: BarChart3,
    color: 'blue',
    bullets: ['Live performance snapshots', 'Cash-flow forecasting', 'Decision-ready reports'],
  },
  {
    id: 'operations',
    label: 'Operations hub',
    title: 'Move the work forward without the busywork.',
    description:
      'Bring tasks, workflows, customer activity, and approvals together in one calm operating rhythm.',
    icon: Workflow,
    color: 'cyan',
    bullets: ['Automated task routing', 'Team visibility', 'Repeatable workflows'],
  },
  {
    id: 'assistant',
    label: 'AI business assistant',
    title: 'A smarter second pair of eyes.',
    description:
      'Ask natural questions about your business and get practical next steps grounded in your own operational context.',
    icon: Bot,
    color: 'magenta',
    bullets: ['Plain-language answers', 'Priority recommendations', 'Context-aware insights'],
  },
];

const previewTabs = [
  { id: 'overview', label: 'Overview', icon: PanelTop },
  { id: 'analytics', label: 'Analytics', icon: LineChart },
  { id: 'automation', label: 'Automation', icon: Workflow },
] as const;

type PreviewTab = (typeof previewTabs)[number]['id'];

const statCards = [
  { label: 'Revenue this month', value: '$48,290', change: '+18.6%', icon: CircleDollarSign, tone: 'green' },
  { label: 'Active workflows', value: '24', change: '+4 this week', icon: Workflow, tone: 'blue' },
  { label: 'Team productivity', value: '92.4%', change: '+8.2%', icon: TrendingUp, tone: 'purple' },
];

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<string>('intelligence');
  const [previewTab, setPreviewTab] = useState<PreviewTab>('overview');
  const [demoOpen, setDemoOpen] = useState(false);

  const activeFeature = features.find((feature) => feature.id === selectedFeature) ?? features[0];
  const ActiveFeatureIcon = activeFeature.icon;

  const navigateTo = (id: string): void => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-lockup" href="#top" aria-label="OPERIX AI home">
            <span className="brand-mark">
              <img src={logoSrc} alt="OPERIX AI logo" />
            </span>
            <span className="brand-copy">
              <strong>OPERIX <em>AI</em></strong>
              <small>SMART BUSINESS MANAGEMENT</small>
            </span>
          </a>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
            <button type="button" onClick={() => navigateTo('platform')}>Platform</button>
            <button type="button" onClick={() => navigateTo('capabilities')}>Capabilities</button>
            <button type="button" onClick={() => navigateTo('workspace')}>Workspace preview</button>
            <button type="button" onClick={() => navigateTo('about')}>About</button>
            <button className="nav-cta" type="button" onClick={() => setDemoOpen(true)}>
              Request a demo <ArrowRight size={15} />
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> AI-POWERED BUSINESS MANAGEMENT</div>
              <h1>Every operation.<br /><span>One intelligence.</span></h1>
              <p className="hero-lead">
                OPERIX AI brings your people, processes, and performance into one intelligent command center built to help modern businesses move with clarity.
              </p>
              <div className="hero-actions">
                <button className="button button-primary" type="button" onClick={() => navigateTo('workspace')}>
                  Explore the workspace <ArrowRight size={17} />
                </button>
                <button className="button button-quiet" type="button" onClick={() => setDemoOpen(true)}>
                  <span className="play-icon"><Play size={13} fill="currentColor" /></span>
                  See how it works
                </button>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true"><span>JM</span><span>AK</span><span>SR</span><span>+</span></div>
                <div><strong>Built for ambitious teams</strong><small>One platform for the work that matters.</small></div>
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-art-frame">
                <img src={bannerSrc} alt="OPERIX AI smart business management platform" />
              </div>
              <div className="floating-note note-top"><Sparkles size={15} /><span>AI insight ready</span><strong>98%</strong></div>
              <div className="floating-note note-bottom"><Activity size={15} /><span>Operations health</span><strong>Excellent</strong></div>
            </div>
          </div>
          <div className="hero-scroll"><span /> Scroll to explore</div>
        </section>

        <section className="trust-strip" aria-label="OPERIX AI capabilities">
          <div className="page-width trust-inner">
            <span>Designed for the way businesses actually operate</span>
            <div className="trust-items">
              <span><ShieldCheck size={16} /> Secure by design</span>
              <span><Cloud size={16} /> Connected everywhere</span>
              <span><BadgeCheck size={16} /> Built to scale</span>
            </div>
          </div>
        </section>

        <section className="section section-platform" id="platform">
          <div className="page-width">
            <div className="section-heading centered">
              <div className="eyebrow dark"><span className="eyebrow-dot" /> THE OPERIX AI ADVANTAGE</div>
              <h2>Your business, finally in sync.</h2>
              <p>Replace scattered tools and guesswork with one connected intelligence layer for the whole business.</p>
            </div>
            <div className="advantage-grid">
              <article className="advantage-card advantage-featured">
                <div className="advantage-visual visual-orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-core"><Bot size={28} /></div><span className="orbit-label label-one">AI</span><span className="orbit-label label-two">DATA</span><span className="orbit-label label-three">ACTION</span></div>
                <div><span className="card-kicker">One intelligent layer</span><h3>From information to momentum.</h3><p>Give every decision the context it deserves, from the first conversation to the final report.</p></div>
                <button className="text-link" type="button" onClick={() => navigateTo('capabilities')}>Discover the difference <ArrowRight size={15} /></button>
              </article>
              <article className="advantage-card">
                <div className="icon-tile tile-cyan"><Layers3 size={22} /></div><span className="card-kicker">Unified workspace</span><h3>Everything has a place.</h3><p>Keep customers, tasks, finances, and teams aligned in a workspace that feels effortless.</p><div className="mini-metric"><span>Workspaces connected</span><strong>12 <small>modules</small></strong></div>
              </article>
              <article className="advantage-card">
                <div className="icon-tile tile-blue"><Target size={22} /></div><span className="card-kicker">Clear next steps</span><h3>Know what to do next.</h3><p>OPERIX AI highlights opportunities and risks before they become distractions.</p><div className="mini-progress"><div><span>Operational clarity</span><strong>87%</strong></div><i><b /></i></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section capabilities-section" id="capabilities">
          <div className="page-width">
            <div className="section-heading split-heading"><div><div className="eyebrow dark"><span className="eyebrow-dot" /> BUILT AROUND YOUR BUSINESS</div><h2>Powerful where it counts.<br /><span>Simple everywhere else.</span></h2></div><p>Move through the capabilities that make OPERIX AI your most valuable business partner.</p></div>
            <div className="capabilities-layout">
              <div className="feature-menu">
                {features.map((feature) => {
                  const FeatureIcon = feature.icon;
                  return <button key={feature.id} className={`feature-menu-item ${selectedFeature === feature.id ? 'is-active' : ''}`} type="button" onClick={() => setSelectedFeature(feature.id)}><span className={`feature-menu-icon ${feature.color}`}><FeatureIcon size={20} /></span><span><strong>{feature.label}</strong><small>{feature.title}</small></span><ChevronRight size={17} className="feature-chevron" /></button>;
                })}
              </div>
              <div className={`feature-detail detail-${activeFeature.color}`}>
                <div className="detail-topline"><span className="detail-number">0{features.findIndex((feature) => feature.id === activeFeature.id) + 1}</span><span>{activeFeature.label}</span></div>
                <div className="detail-icon"><ActiveFeatureIcon size={25} /></div>
                <h3>{activeFeature.title}</h3><p>{activeFeature.description}</p>
                <ul>{activeFeature.bullets.map((bullet) => <li key={bullet}><Check size={16} />{bullet}</li>)}</ul>
                <button className="button button-dark" type="button" onClick={() => navigateTo('workspace')}>View it in action <ArrowRight size={16} /></button>
                <div className="detail-glow" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="section workspace-section" id="workspace">
          <div className="page-width">
            <div className="workspace-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> A CLEARER WAY TO RUN THE DAY</div><h2>The command center<br /><span>for your next move.</span></h2></div><div className="workspace-copy"><p>A focused workspace that keeps your team informed, your priorities visible, and your decisions grounded in what is happening right now.</p><button className="text-link light-link" type="button" onClick={() => setDemoOpen(true)}>Request a guided tour <ArrowRight size={15} /></button></div></div>
            <div className="dashboard-window">
              <div className="dashboard-sidebar">
                <div className="dashboard-brand"><img src={logoSrc} alt="" /><span>OPERIX <b>AI</b></span></div>
                <div className="sidebar-label">WORKSPACE</div>
                {['Overview', 'Customers', 'Operations', 'Analytics'].map((item, index) => <button key={item} type="button" className={index === 0 ? 'active' : ''}><span className="sidebar-dot" />{item}<ChevronRight size={13} /></button>)}
                <div className="sidebar-spacer" /><div className="sidebar-label">SYSTEM</div><button type="button"><Settings2 size={14} />Settings</button><div className="dashboard-profile"><span>HC</span><div><strong>Hemanth Cole</strong><small>Administrator</small></div></div>
              </div>
              <div className="dashboard-main">
                <div className="dashboard-topbar"><div><small>MONDAY, OCTOBER 21, 2026</small><h3>Good morning, Hemanth</h3></div><div className="dashboard-tools"><button type="button" aria-label="Search"><Search size={17} /></button><button type="button" aria-label="Notifications"><Bell size={17} /><i /></button><div className="dashboard-avatar">HC</div></div></div>
                <div className="preview-tab-bar">{previewTabs.map((tab) => { const TabIcon = tab.icon; return <button key={tab.id} type="button" className={previewTab === tab.id ? 'active' : ''} onClick={() => setPreviewTab(tab.id)}><TabIcon size={15} />{tab.label}</button>; })}</div>
                {previewTab === 'overview' && <><div className="dashboard-stats">{statCards.map((stat) => { const StatIcon = stat.icon; return <div className="dashboard-stat" key={stat.label}><span className={`stat-icon ${stat.tone}`}><StatIcon size={17} /></span><small>{stat.label}</small><strong>{stat.value}</strong><em>{stat.change}</em></div>; })}</div><div className="dashboard-grid"><div className="chart-card"><div className="chart-card-head"><div><strong>Performance overview</strong><small>Revenue and operational output</small></div><button type="button">Last 6 months <ChevronRight size={13} /></button></div><div className="chart-area"><div className="chart-y-labels"><span>$60k</span><span>$40k</span><span>$20k</span><span>$0</span></div><div className="line-chart"><div className="chart-gridlines"><i /><i /><i /><i /></div><svg viewBox="0 0 500 180" preserveAspectRatio="none" aria-label="Performance chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#2f8cff" stopOpacity=".32" /><stop offset="100%" stopColor="#2f8cff" stopOpacity="0" /></linearGradient></defs><path d="M0 145 C45 140 58 120 100 124 S150 98 190 110 S235 70 275 83 S330 48 365 61 S420 27 500 35 L500 180 L0 180Z" fill="url(#chartFill)" /><path d="M0 145 C45 140 58 120 100 124 S150 98 190 110 S235 70 275 83 S330 48 365 61 S420 27 500 35" fill="none" stroke="#42b7ff" strokeWidth="3" strokeLinecap="round" /></svg><div className="chart-labels"><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div></div></div></div><div className="activity-card"><div className="chart-card-head"><div><strong>Recent activity</strong><small>Across your workspace</small></div><button type="button" className="round-plus"><Plus size={15} /></button></div><div className="activity-list"><div><span className="activity-icon green"><CircleDollarSign size={14} /></span><p><strong>New payment received</strong><small>Northstar Studio · $4,800</small></p><time>8m</time></div><div><span className="activity-icon blue"><ListChecks size={14} /></span><p><strong>Workflow completed</strong><small>Client onboarding sequence</small></p><time>42m</time></div><div><span className="activity-icon magenta"><MessageSquareText size={14} /></span><p><strong>AI insight generated</strong><small>Monthly retention trend</small></p><time>2h</time></div></div></div></div></>}
                {previewTab === 'analytics' && <div className="preview-empty-state"><div className="detail-icon"><LineChart size={27} /></div><h3>Make the numbers useful.</h3><p>See the patterns that shape your next decision, with connected analytics across revenue, operations, and customer health.</p><div className="analytics-pills"><span>Revenue health <b>+18.6%</b></span><span>Customer retention <b>94%</b></span><span>Forecast confidence <b>87%</b></span></div></div>}
                {previewTab === 'automation' && <div className="preview-empty-state"><div className="detail-icon"><Workflow size={27} /></div><h3>Let the system carry the repeatable work.</h3><p>Automate handoffs, reminders, and follow-up workflows while keeping your team in control.</p><div className="automation-list"><span><Check size={15} /> New lead follow-up <b>Active</b></span><span><Check size={15} /> Invoice reminder sequence <b>Active</b></span><span><Check size={15} /> Weekly performance digest <b>Scheduled</b></span></div></div>}
              </div>
            </div>
          </div>
        </section>

        <section className="section outcomes-section" id="about">
          <div className="page-width outcomes-layout"><div className="outcomes-copy"><div className="eyebrow dark"><span className="eyebrow-dot" /> THE OPERIX AI STANDARD</div><h2>More control.<br /><span>Less friction.</span></h2><p>OPERIX AI is designed for teams that want the confidence of a well-run business without adding another layer of complexity.</p><div className="outcome-list"><div><span><Activity size={17} /></span><p><strong>Make time for the work that matters.</strong><small>Automate the routine so your team can stay focused on progress.</small></p></div><div><span><MousePointer2 size={17} /></span><p><strong>Make decisions with confidence.</strong><small>Turn real-time context into clear, measurable action.</small></p></div><div><span><LockKeyhole size={17} /></span><p><strong>Keep your business protected.</strong><small>Enterprise-minded controls wrapped in an intuitive experience.</small></p></div></div></div><div className="outcomes-card"><div className="outcomes-card-top"><img src={logoSrc} alt="OPERIX AI logo" /><span>OPERIX AI</span></div><div className="outcomes-quote">“The best operating system is the one that gives your team more confidence to move.”</div><div className="outcomes-line" /><div className="outcomes-signature"><span>OPERIX AI</span><small>AI-Powered Business Management</small></div><div className="outcomes-orb orb-a" /><div className="outcomes-orb orb-b" /></div></div>
        </section>

        <section className="cta-section"><div className="page-width cta-inner"><div className="cta-symbol"><Sparkles size={25} /></div><div><div className="eyebrow"><span className="eyebrow-dot" /> READY WHEN YOU ARE</div><h2>Run your business<br /><span>with more intelligence.</span></h2><p>Make OPERIX AI the clearest part of your next chapter.</p></div><button className="button button-primary" type="button" onClick={() => setDemoOpen(true)}>Start a conversation <ArrowRight size={17} /></button></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-inner"><a className="brand-lockup" href="#top"><span className="brand-mark"><img src={logoSrc} alt="OPERIX AI logo" /></span><span className="brand-copy"><strong>OPERIX <em>AI</em></strong><small>AI-POWERED BUSINESS MANAGEMENT</small></span></a><p>© 2026 OPERIX AI. Smarter operations. Better momentum.</p><div className="footer-links"><button type="button" onClick={() => navigateTo('platform')}>Platform</button><button type="button" onClick={() => navigateTo('capabilities')}>Capabilities</button><button type="button" onClick={() => setDemoOpen(true)}>Contact</button></div></div></footer>

      {demoOpen && <div className="modal-backdrop" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setDemoOpen(false); }}><div className="demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-title"><button className="modal-close" type="button" onClick={() => setDemoOpen(false)} aria-label="Close dialog"><X size={19} /></button><div className="modal-logo"><img src={logoSrc} alt="OPERIX AI logo" /></div><div className="eyebrow dark"><span className="eyebrow-dot" /> OPERIX AI DEMO</div><h2 id="demo-title">See your business<br /><span>in a clearer light.</span></h2><p>Tell us where your operation feels most complex and we’ll show you how OPERIX AI can bring it into focus.</p><form onSubmit={(event) => { event.preventDefault(); setDemoOpen(false); }}><label htmlFor="demo-email">Work email</label><div className="modal-input"><input id="demo-email" type="email" placeholder="you@company.com" required /><button className="button button-primary" type="submit">Request demo <ArrowRight size={15} /></button></div></form><small className="modal-note"><ShieldCheck size={14} /> Your information stays private.</small></div></div>}
    </div>
  );
}


export default App;
