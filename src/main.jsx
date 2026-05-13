import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AreaSeries, createChart, ColorType, CrosshairMode } from 'lightweight-charts';
import {
  Activity,
  BadgeDollarSign,
  BarChart3,
  BriefcaseBusiness,
  CalendarClock,
  ChevronDown,
  CircleDollarSign,
  ExternalLink,
  Factory,
  Gauge,
  Info,
  Landmark,
  LineChart,
  ListFilter,
  Newspaper,
  RadioTower,
  Radar,
  Satellite,
  ShieldAlert,
  Target,
  TrendingDown,
  TrendingUp,
  UsersRound,
  Zap
} from 'lucide-react';
import './styles.css';

const tickers = {
  ASTS: {
    company: 'AST SpaceMobile',
    sector: 'Space-based cellular broadband',
    yahooUrl: 'https://finance.yahoo.com/quote/ASTS',
    price: 74.86,
    change: -0.19,
    changePct: -0.25,
    session: 'After Hours',
    open: 66.75,
    prevClose: 65.34,
    dayRange: [66.11, 75.4],
    volume: '22,530,800',
    avgVolume: '18,811,325',
    marketCap: '$29.12B',
    shortInterest: '16.96%',
    rsi: 44.87,
    ma50: 84.92,
    ma200: 74.07,
    risk: {
      score: 23,
      label: 'LOW',
      dropProbability: 7,
      confidence: 61.9,
      horizon: '1-2 weeks',
      notes: [
        'Risk composite at 23/100 with no major threat detected',
        'Golden cross active across medium-term moving averages',
        'Price is sitting close to the 200-day support band'
      ],
      components: [
        ['Technical', 2],
        ['Volatility', 40],
        ['Momentum', 15],
        ['Price Action', 15],
        ['Sentiment', 15],
        ['Macro', 35],
        ['Insider', 45],
        ['Catalyst', 35]
      ],
      levels: [
        ['84.92', 'MA50', 'resistance', 'MODERATE', '+13.4%'],
        ['98.97', '20d pivot high', 'resistance', 'WEAK', '+32.2%'],
        ['74.07', 'MA200', 'support', 'STRONG', '-1.1%'],
        ['70.00', 'max pain', 'support', 'MODERATE', '-6.5%'],
        ['65.34', 'prev close', 'support', 'WEAK', '-12.7%']
      ]
    },
    mechanics: {
      maxPain: 70,
      callOi: '65,820',
      putOi: '49,572',
      pcRatio: '0.75',
      floor: '$74.07',
      supports: [
        ['$74.07', 'MA200', 'STRONG'],
        ['$71.58', 'volume node', 'MODERATE'],
        ['$63.87', 'pivot', 'WEAK']
      ],
      resistance: [
        ['$84.92', 'MA50', 'MODERATE'],
        ['$98.97', 'pivot', 'WEAK']
      ]
    },
    scoring: [
      ['Technical', 60, 'blue'],
      ['Dilution', 90, 'violet'],
      ['SEC Filings', 65, 'cyan'],
      ['FCC / FUD', 85, 'amber'],
      ['Launch', 65, 'green'],
      ['Insider', 15, 'pink'],
      ['Analyst', 65, 'sky'],
      ['Sentiment', 65, 'lavender'],
      ['World Events', 47, 'orange'],
      ['Earnings', 35, 'teal']
    ],
    options: {
      posture: 'bullish',
      unusual: 3,
      sweeps: 2,
      pcRatio: '0.20',
      callPremium: '$25.0M',
      putPremium: '$5.1M',
      rows: [
        ['CALL', '$70.0', '2026-05-15', '$6.2M', '2.2x', ''],
        ['CALL', '$80.0', '2026-05-15', '$4.5M', '1.1x', ''],
        ['CALL', '$75.0', '2026-05-15', '$3.5M', '0.8x', ''],
        ['CALL', '$73.0', '2026-05-15', '$1.2M', '7.5x', 'SWEEP'],
        ['PUT', '$70.0', '2026-05-15', '$901.3K', '0.4x', ''],
        ['CALL', '$85.0', '2026-05-15', '$803.5K', '0.5x', ''],
        ['CALL', '$90.0', '2026-05-15', '$682.5K', '0.3x', ''],
        ['PUT', '$65.0', '2026-05-15', '$603.3K', '0.6x', '']
      ]
    },
    owners: [
      ['Rakuten Group, Inc.', '31.0M', '$2.3B', '-', '-'],
      ['Vanguard Group Inc', '21.5M', '$1.6B', '-', '-'],
      ['BlackRock Inc.', '11.9M', '$896.5M', '-', '-'],
      ['Alphabet Inc.', '8.9M', '$671.2M', '-', '-'],
      ['Vodafone Ventures Ltd', '5.5M', '$410.7M', '-', '-'],
      ['Morgan Stanley', '4.7M', '$349.8M', '-', '-'],
      ['UBS Group AG', '4.5M', '$341.0M', '-', '-'],
      ['State Street Corporation', '4.0M', '$296.6M', '-', '-']
    ],
    insider: [
      ['MIKITANI HIROSHI', 'Beneficial Owner', '2026-04-15', 'Sale'],
      ['JOHNSON ANDREW MARTIN', 'Chief Financial Officer', '2026-03-24', 'Other'],
      ['AVELLAN ABEL ANTONIO', 'Chief Executive Officer', '2026-03-24', 'Other'],
      ['YAO HUIWEN', 'Chief Technology Officer', '2026-03-23', 'Sale']
    ],
    catalysts: [
      ['May 15', 'Options expiry with elevated call premium'],
      ['Jun 30', 'Next launch window and carrier integration update'],
      ['Aug 12', 'Quarterly report, cash runway, and satellite production readout']
    ],
    jobs: [
      ['1st shift Manufacturing Structural Technician', 'Ops', 'Midland, Texas'],
      ['ASIC Design Engineer', 'Eng', 'Edinburgh, Scotland'],
      ['AI Lab Manager', 'Eng', 'Midland, Texas'],
      ['Accountant', 'Finance', 'Miami, Florida']
    ],
    priceSeries: makeSeries(67.8, 0.08, 72)
  },
  NVDA: {
    company: 'NVIDIA',
    sector: 'AI accelerators and datacenter platforms',
    yahooUrl: 'https://finance.yahoo.com/quote/NVDA',
    price: 182.45,
    change: 2.91,
    changePct: 1.62,
    session: 'Regular',
    open: 178.31,
    prevClose: 179.54,
    dayRange: [177.8, 183.12],
    volume: '38,420,100',
    avgVolume: '45,118,900',
    marketCap: '$4.49T',
    shortInterest: '0.89%',
    rsi: 61.2,
    ma50: 171.04,
    ma200: 139.62,
    risk: {
      score: 36,
      label: 'MODERATE',
      dropProbability: 12,
      confidence: 57.4,
      horizon: '2-3 weeks',
      notes: [
        'Momentum remains strong while valuation risk is elevated',
        'Volatility is normalizing after the last earnings gap',
        'Trend structure remains above the 50-day and 200-day averages'
      ],
      components: [
        ['Technical', 18],
        ['Volatility', 52],
        ['Momentum', 20],
        ['Price Action', 25],
        ['Sentiment', 22],
        ['Macro', 38],
        ['Insider', 41],
        ['Catalyst', 30]
      ],
      levels: [
        ['171.04', 'MA50', 'support', 'STRONG', '-6.3%'],
        ['160.20', 'volume node', 'support', 'MODERATE', '-12.2%'],
        ['194.50', 'pivot high', 'resistance', 'MODERATE', '+6.6%']
      ]
    },
    mechanics: {
      maxPain: 175,
      callOi: '211,402',
      putOi: '185,009',
      pcRatio: '0.88',
      floor: '$171.04',
      supports: [['$171.04', 'MA50', 'STRONG'], ['$160.20', 'volume node', 'MODERATE']],
      resistance: [['$194.50', 'pivot', 'MODERATE'], ['$205.00', 'round number', 'WEAK']]
    },
    scoring: [
      ['Technical', 82, 'blue'],
      ['Valuation', 45, 'violet'],
      ['Earnings', 88, 'cyan'],
      ['Supply Chain', 70, 'amber'],
      ['Datacenter', 94, 'green'],
      ['Insider', 35, 'pink'],
      ['Analyst', 78, 'sky'],
      ['Sentiment', 80, 'lavender'],
      ['World Events', 55, 'orange'],
      ['Cash Flow', 92, 'teal']
    ],
    options: {
      posture: 'bullish',
      unusual: 5,
      sweeps: 4,
      pcRatio: '0.66',
      callPremium: '$118.4M',
      putPremium: '$46.9M',
      rows: [
        ['CALL', '$185.0', '2026-05-15', '$18.2M', '3.1x', 'SWEEP'],
        ['CALL', '$190.0', '2026-05-15', '$14.8M', '2.7x', 'SWEEP'],
        ['PUT', '$175.0', '2026-05-15', '$10.1M', '1.4x', ''],
        ['CALL', '$200.0', '2026-06-19', '$8.7M', '2.2x', '']
      ]
    },
    owners: [
      ['Vanguard Group Inc', '2.2B', '$401.6B', '9.0%', '+1.2%'],
      ['BlackRock Inc.', '1.8B', '$328.4B', '7.4%', '+0.8%'],
      ['Fidelity Management', '714.1M', '$130.3B', '2.9%', '+2.1%'],
      ['State Street Corporation', '883.2M', '$161.2B', '3.6%', '-0.4%']
    ],
    insider: [
      ['HUANG JEN HSUN', 'Chief Executive Officer', '2026-04-22', 'Sale'],
      ['KRESS COLETTE', 'Chief Financial Officer', '2026-03-18', 'Option Exercise']
    ],
    catalysts: [
      ['May 21', 'Earnings and next-gen accelerator demand commentary'],
      ['Jun 09', 'AI infrastructure conference keynote'],
      ['Aug 28', 'Datacenter revenue update']
    ],
    jobs: [
      ['Senior GPU Performance Engineer', 'Eng', 'Santa Clara, CA'],
      ['Datacenter Systems Architect', 'Eng', 'Austin, TX'],
      ['Enterprise AI Product Manager', 'Product', 'Remote']
    ],
    priceSeries: makeSeries(168, 0.18, 72)
  },
  TSLA: {
    company: 'Tesla',
    sector: 'EVs, energy storage, autonomy',
    yahooUrl: 'https://finance.yahoo.com/quote/TSLA',
    price: 246.18,
    change: -4.72,
    changePct: -1.88,
    session: 'Regular',
    open: 252.1,
    prevClose: 250.9,
    dayRange: [243.9, 253.64],
    volume: '92,114,200',
    avgVolume: '83,006,000',
    marketCap: '$785.4B',
    shortInterest: '3.47%',
    rsi: 48.9,
    ma50: 238.74,
    ma200: 221.3,
    risk: {
      score: 58,
      label: 'ELEVATED',
      dropProbability: 21,
      confidence: 54.1,
      horizon: '1-2 weeks',
      notes: [
        'Volatility is elevated with choppy trend confirmation',
        'Price remains above longer support but momentum is mixed',
        'Headline sensitivity is the main short-term risk contributor'
      ],
      components: [
        ['Technical', 45],
        ['Volatility', 72],
        ['Momentum', 52],
        ['Price Action', 48],
        ['Sentiment', 60],
        ['Macro', 42],
        ['Insider', 55],
        ['Catalyst', 64]
      ],
      levels: [
        ['238.74', 'MA50', 'support', 'MODERATE', '-3.0%'],
        ['221.30', 'MA200', 'support', 'STRONG', '-10.1%'],
        ['267.40', 'pivot high', 'resistance', 'MODERATE', '+8.6%']
      ]
    },
    mechanics: {
      maxPain: 245,
      callOi: '388,441',
      putOi: '410,118',
      pcRatio: '1.06',
      floor: '$238.74',
      supports: [['$238.74', 'MA50', 'MODERATE'], ['$221.30', 'MA200', 'STRONG']],
      resistance: [['$267.40', 'pivot', 'MODERATE'], ['$280.00', 'round number', 'WEAK']]
    },
    scoring: [
      ['Technical', 55, 'blue'],
      ['Margins', 42, 'violet'],
      ['Energy', 73, 'cyan'],
      ['Autonomy', 68, 'amber'],
      ['Delivery', 50, 'green'],
      ['Insider', 35, 'pink'],
      ['Analyst', 48, 'sky'],
      ['Sentiment', 58, 'lavender'],
      ['World Events', 62, 'orange'],
      ['Earnings', 44, 'teal']
    ],
    options: {
      posture: 'mixed',
      unusual: 6,
      sweeps: 3,
      pcRatio: '1.08',
      callPremium: '$74.3M',
      putPremium: '$80.8M',
      rows: [
        ['PUT', '$240.0', '2026-05-15', '$13.4M', '2.4x', 'SWEEP'],
        ['CALL', '$260.0', '2026-05-15', '$11.9M', '1.8x', ''],
        ['PUT', '$230.0', '2026-05-15', '$9.2M', '2.1x', ''],
        ['CALL', '$275.0', '2026-06-19', '$7.6M', '1.5x', '']
      ]
    },
    owners: [
      ['Vanguard Group Inc', '242.3M', '$59.6B', '7.6%', '+0.7%'],
      ['BlackRock Inc.', '189.4M', '$46.6B', '5.9%', '+0.2%'],
      ['State Street Corporation', '108.2M', '$26.6B', '3.4%', '-0.1%'],
      ['Geode Capital Management', '62.4M', '$15.4B', '1.9%', '+1.0%']
    ],
    insider: [
      ['MUSK ELON', 'Chief Executive Officer', '2026-03-14', 'Option Exercise'],
      ['DENHOLM ROBYN', 'Chair', '2026-02-28', 'Sale']
    ],
    catalysts: [
      ['Jun 04', 'Shareholder meeting and autonomy roadmap'],
      ['Jul 02', 'Quarterly delivery numbers'],
      ['Jul 23', 'Earnings and margin commentary']
    ],
    jobs: [
      ['Manufacturing Controls Engineer', 'Eng', 'Austin, TX'],
      ['Energy Storage Technical Specialist', 'Ops', 'Fremont, CA'],
      ['Autopilot Validation Engineer', 'Eng', 'Palo Alto, CA']
    ],
    priceSeries: makeSeries(252, -0.06, 72)
  }
};

function makeSeries(start, drift, count) {
  const base = Date.UTC(2026, 4, 12, 7, 30) / 1000;
  return Array.from({ length: count }, (_, index) => {
    const wave = Math.sin(index / 5) * 1.5 + Math.cos(index / 9) * 0.8;
    const morningDip = index < 18 ? -index * 0.04 : 0;
    const value = start + index * drift + wave + morningDip;
    return {
      time: base + index * 300,
      value: Number(value.toFixed(2))
    };
  });
}

function currency(value) {
  return `$${Number(value).toFixed(2)}`;
}

function deltaClass(value) {
  if (Number(value) > 0) return 'positive';
  if (Number(value) < 0) return 'negative';
  return 'neutral';
}

function App() {
  const [symbol, setSymbol] = useState('ASTS');
  const [range, setRange] = useState('1D');
  const stock = tickers[symbol];
  const riskTone = stock.risk.score < 35 ? 'good' : stock.risk.score < 55 ? 'watch' : 'bad';
  const score = useMemo(
    () => stock.scoring.reduce((sum, [, value]) => sum + value, 0) / stock.scoring.length,
    [stock]
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand"><Radar size={24} /> Signal Deck</div>
          <p>Static research dashboard for watchlist stocks.</p>
        </div>

        <div className="ticker-list">
          {Object.entries(tickers).map(([ticker, item]) => (
            <button
              className={`ticker-button ${ticker === symbol ? 'active' : ''}`}
              key={ticker}
              onClick={() => setSymbol(ticker)}
            >
              <span>{ticker}</span>
              <small>{item.company}</small>
              <strong className={deltaClass(item.change)}>{item.changePct > 0 ? '+' : ''}{item.changePct}%</strong>
              <a href={item.yahooUrl} target="_blank" rel="noreferrer" aria-label={`Open ${ticker} on Yahoo Finance`} onClick={(event) => event.stopPropagation()}>
                <ExternalLink size={14} />
              </a>
            </button>
          ))}
        </div>

        <div className="sidebar-card">
          <span><ListFilter size={16} /> Data Mode</span>
          <strong>Static demo</strong>
          <small>No runtime API calls. Replace the objects in <code>tickers</code> with curated data or generated build-time snapshots.</small>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Market Intelligence</p>
            <h1>{stock.company}</h1>
            <span>{symbol} · {stock.sector}</span>
          </div>
          <div className="actions">
            <a href={stock.yahooUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={18} /> Yahoo Finance
            </a>
            <button><Satellite size={18} /> Research</button>
            <button><Newspaper size={18} /> Filings</button>
            <button><ChevronDown size={18} /> Export</button>
          </div>
        </header>

        <div className="section-title">
          <span>Market Analysis</span>
          <i />
        </div>

        <div className="dashboard-grid">
          <Card className="technicals wide" icon={Activity} title="Technicals" subtitle="Price action, RSI, moving averages & short interest">
            <div className="quote-row">
              <strong>{currency(stock.price)}</strong>
              <span className={deltaClass(stock.changePct)}>{stock.changePct > 0 ? '+' : ''}{stock.changePct}%</span>
              <em>{stock.session}</em>
              {stock.changePct > 0 ? <TrendingUp className="positive" /> : <TrendingDown className="negative" />}
            </div>

            <div className="stat-grid compact">
              <Metric label="Today&apos;s Close" value={currency(stock.price + Math.abs(stock.change))} tone="positive" />
              <Metric label="Prev Close" value={currency(stock.prevClose)} />
              <Metric label={stock.session} value={currency(stock.price)} tone={deltaClass(stock.changePct)} />
              <Metric label="Ext. $ Change" value={`${stock.change > 0 ? '+' : ''}${currency(stock.change)}`} tone={deltaClass(stock.change)} />
            </div>

            <div className="range-tabs">
              {['1D', '5D', '1M', '6M', '1Y', '5Y', 'MAX'].map((item) => (
                <button className={range === item ? 'active' : ''} key={item} onClick={() => setRange(item)}>
                  {item}
                </button>
              ))}
            </div>

            <PriceChart data={stock.priceSeries} tone={stock.changePct >= 0 ? 'up' : 'down'} />

            <div className="stat-grid">
              <Metric label="RSI(14)" value={stock.rsi} badge={stock.rsi > 60 ? 'Bullish' : stock.rsi < 40 ? 'Weak' : 'Neutral'} />
              <Metric label="Day Range" value={`${currency(stock.dayRange[0])} – ${currency(stock.dayRange[1])}`} />
              <Metric label="MA 50/200" value={`${stock.ma50} / ${stock.ma200}`} />
              <Metric label="Short Interest" value={stock.shortInterest} />
              <Metric label="Volume" value={stock.volume} />
              <Metric label="Avg Volume" value={stock.avgVolume} />
              <Metric label="Market Cap" value={stock.marketCap} />
              <Metric label="Open" value={currency(stock.open)} />
            </div>
          </Card>

          <Card icon={ShieldAlert} title="Swing Trade Risk" subtitle="Loss protection & entry/exit signals">
            <div className="risk-head">
              <div>
                <strong>{stock.risk.score}</strong><span>/ 100</span>
                <p className={`pill ${riskTone}`}>{stock.risk.label}</p>
              </div>
              <div>
                <b>{stock.risk.dropProbability}%</b>
                <span>5-Day Drop Probability</span>
              </div>
            </div>
            <div className="signal-box">
              <span className="pill good">HOLD</span>
              <span className="pill good">{stock.risk.label}</span>
              <small>{stock.risk.confidence}% conf</small>
              <p><CalendarClock size={16} /> {stock.risk.horizon}</p>
              {stock.risk.notes.map((note) => <p key={note}>· {note}</p>)}
            </div>
            <h3>Key Levels</h3>
            <div className="levels">
              {stock.risk.levels.map(([price, name, type, strength, distance]) => (
                <div key={`${price}-${name}`}>
                  <span className={type}>{type === 'support' ? '↓' : '↑'}</span>
                  <strong>${price}</strong>
                  <small>{name}</small>
                  <em className={`tag ${strength.toLowerCase()}`}>{strength}</em>
                  <b className={distance.startsWith('+') ? 'positive' : 'negative'}>{distance}</b>
                </div>
              ))}
            </div>
            <h3>Risk Components</h3>
            <Bars rows={stock.risk.components} />
          </Card>

          <Card icon={Target} title="Market Mechanics" subtitle="Max pain, support/resistance & price floor analysis">
            <div className="mechanics-head">
              <Metric label="Max Pain" value={currency(stock.mechanics.maxPain)} />
              <strong className={stock.mechanics.maxPain < stock.price ? 'negative' : 'positive'}>
                {(((stock.mechanics.maxPain - stock.price) / stock.price) * 100).toFixed(1)}% from current
              </strong>
            </div>
            <div className="stat-grid three">
              <Metric label="Call OI" value={stock.mechanics.callOi} />
              <Metric label="Put OI" value={stock.mechanics.putOi} />
              <Metric label="P/C Ratio" value={stock.mechanics.pcRatio} />
            </div>
            <hr />
            <p className="floor">↓ Floor <strong>{stock.mechanics.floor}</strong></p>
            <LevelList title="Support Levels" tone="positive" rows={stock.mechanics.supports} />
            <LevelList title="Resistance Levels" tone="negative" rows={stock.mechanics.resistance} />
          </Card>

          <Card icon={BarChart3} title="Analyst Ratings & Targets" subtitle="Consensus price targets & rating changes">
            <div className="analyst">
              <strong className="positive">Buy</strong>
              <span>8 analysts</span>
            </div>
            <div className="sentiment-track"><i style={{ left: '65%' }} /></div>
            <div className="legend"><span className="dot green" /> Buy 4 <span className="dot amber" /> Hold 4 <span className="dot red" /> Sell 0</div>
            <hr />
            <p className="consensus"><Target size={18} /> Yahoo Finance Consensus</p>
            <h2>Hold <span className="positive">+12.1% upside</span></h2>
            <div className="stat-grid">
              <Metric label="Consensus Target" value="$83.90" />
              <Metric label="Avg Upside" value="11.79%" />
              <Metric label="High" value="$117.00" tone="positive" />
              <Metric label="Low" value="$41.20" tone="negative" />
            </div>
          </Card>

          <Card icon={Gauge} title="Scoring Breakdown" subtitle="Multi-factor composite score across 10 dimensions">
            <div className="score">{score.toFixed(1)} <span>/ 100</span></div>
            <Bars rows={stock.scoring} colored />
          </Card>

          <Card icon={BadgeDollarSign} title="Dilution Risk" subtitle="Cash runway, burn rate & dilution probability">
            <div className="dilution">
              <div>
                <span><ClockIcon /> Runway</span>
                <strong>98.0 mo</strong>
                <i />
                <p className="pill good">LOW RISK</p>
              </div>
              <div>
                <strong>10%</strong>
                <span>Dilution Prob.</span>
              </div>
            </div>
            <div className="stat-grid">
              <Metric label="Cash" value="$2.34B" />
              <Metric label="Qtr. Burn" value="$71.5M" />
              <Metric label="Mo. Burn" value="$23.8M" />
              <Metric label="Conv. Notes" value="0" />
            </div>
          </Card>

          <Card className="wide" icon={Zap} title="Options Flow" subtitle="Unusual options activity & sweep detection">
            <div className="flow-head">
              <span className={`pill ${stock.options.posture === 'bullish' ? 'good' : 'watch'}`}>{stock.options.posture}</span>
              <b>Unusual: <em>{stock.options.unusual}</em></b>
              <b>Sweeps: <em>{stock.options.sweeps}</em></b>
              <b>P/C Ratio: {stock.options.pcRatio}</b>
            </div>
            <div className="premium-row">
              <div>Call Premium <strong className="positive">{stock.options.callPremium}</strong></div>
              <div>Put Premium <strong className="negative">{stock.options.putPremium}</strong></div>
            </div>
            <DataTable headers={['Type', 'Strike', 'Expiry', 'Premium', 'Vol/OI', 'Flags']} rows={stock.options.rows} />
          </Card>

          <div className="section-title full">
            <span>Market & Macro</span>
            <i />
          </div>

          <Card icon={Landmark} title="Institutional Ownership" subtitle="13F filings — top institutional holders">
            <div className="flow-head">
              <span className="pill good">Accumulating</span>
              <b>Holders: {stock.owners.length}</b>
            </div>
            <DataTable headers={['Holder', 'Shares', 'Value', '% Float', 'Change']} rows={stock.owners} />
          </Card>

          <Card icon={UsersRound} title="Insider Activity" subtitle="Executive & director stock transactions from SEC filings">
            <div className="flow-head">
              <span className="pill bad">Bearish</span>
              <b>Buys: <em className="positive">0</em></b>
              <b>Sells: <em className="negative">2</em></b>
            </div>
            <DataTable headers={['Name', 'Title', 'Date', 'Type']} rows={stock.insider} />
          </Card>

          <Card icon={RadioTower} title="Catalysts" subtitle="Upcoming events and research checkpoints">
            <div className="timeline">
              {stock.catalysts.map(([date, event]) => (
                <div key={date}>
                  <span>{date}</span>
                  <p>{event}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card icon={BriefcaseBusiness} title="Job Postings" subtitle={`${stock.company} hiring activity`}>
            <div className="flow-head">
              <span className="pill good">Expanding</span>
              <b>Openings: 208</b>
              <b>Engineering: <em>94</em></b>
            </div>
            <DataTable headers={['Title', 'Dept', 'Location', 'Link']} rows={stock.jobs.map((row) => [...row, <ExternalLink size={16} />])} />
          </Card>
        </div>
      </section>
    </main>
  );
}

function Card({ title, subtitle, icon: Icon = Info, className = '', children }) {
  return (
    <article className={`card ${className}`}>
      <div className="card-header">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <span><Info size={18} /><Icon size={25} /></span>
      </div>
      {children}
    </article>
  );
}

function Metric({ label, value, tone, badge }) {
  return (
    <div className="metric">
      <span dangerouslySetInnerHTML={{ __html: label }} />
      <strong className={tone}>{value}</strong>
      {badge && <em>{badge}</em>}
    </div>
  );
}

function PriceChart({ data, tone }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const chart = createChart(el, {
      width: el.clientWidth,
      height: 310,
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: '#94a3b8'
      },
      grid: {
        vertLines: { color: 'rgba(148, 163, 184, 0.12)' },
        horzLines: { color: 'rgba(148, 163, 184, 0.12)' }
      },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: 'rgba(148, 163, 184, 0.28)' },
      timeScale: { borderColor: 'rgba(148, 163, 184, 0.28)', timeVisible: true }
    });

    const area = chart.addSeries(AreaSeries, {
      lineColor: tone === 'up' ? '#00d26a' : '#ff5068',
      topColor: tone === 'up' ? 'rgba(0, 210, 106, 0.28)' : 'rgba(255, 80, 104, 0.28)',
      bottomColor: 'rgba(15, 23, 42, 0.02)',
      lineWidth: 3,
      priceLineVisible: false
    });
    area.setData(data);
    chart.timeScale().fitContent();

    const resize = () => chart.applyOptions({ width: el.clientWidth });
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      chart.remove();
    };
  }, [data, tone]);

  return <div className="chart-wrap" ref={containerRef} />;
}

function Bars({ rows, colored = false }) {
  return (
    <div className="bars">
      {rows.map(([label, value, color = 'green']) => (
        <div className="bar-row" key={label}>
          <span>{label}</span>
          <i><b className={colored ? color : value > 40 ? 'amber' : 'green'} style={{ width: `${value}%` }} /></i>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

function LevelList({ title, tone, rows }) {
  return (
    <div className="level-list">
      <h3 className={tone}>{tone === 'positive' ? '↓' : '↑'} {title}</h3>
      {rows.map(([price, label, strength]) => (
        <p key={`${price}-${label}`}>
          <strong>{price}</strong>
          <span>{label}</span>
          <em className={`tag ${strength.toLowerCase()}`}>{strength}</em>
        </p>
      ))}
    </div>
  );
}

function DataTable({ headers, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, index) => (
                <td key={`${headers[index]}-${rowIndex}`} className={cell === 'CALL' ? 'call' : cell === 'PUT' ? 'put' : cell === 'SWEEP' ? 'sweep' : ''}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ClockIcon() {
  return <CircleDollarSign size={18} />;
}

createRoot(document.getElementById('root')).render(<App />);
