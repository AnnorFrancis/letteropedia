import { useState } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import styles from './Admin.module.css';

const REV_7D = [
  { d: 'Mon', v: 3200 },
  { d: 'Tue', v: 4800 },
  { d: 'Wed', v: 5600 },
  { d: 'Thu', v: 7400 },
  { d: 'Fri', v: 9200 },
  { d: 'Sat', v: 6100 },
  { d: 'Sun', v: 5300 },
];

const CAT_MIX = [
  { name: 'Papers & Assignments', value: 48, color: '#E8641E' },
  { name: 'Letters & Applications', value: 22, color: '#2E7D82' },
  { name: 'Exams & Tests',        value: 14, color: '#1B1D28' },
  { name: 'Analysis & Research',  value: 10, color: '#C9B79B' },
  { name: 'Business & Extras',    value: 6,  color: '#6C7285' },
];

const ORDERS = [
  { id: 'LP-2841', name: 'Adwoa M.',    subject: 'Thesis · Chapter 3', pages: 12, due: '4d',   status: 'In progress', accent: 'brass', writer: 'K. Yeboah' },
  { id: 'LP-2840', name: 'Kwesi O.',    subject: 'SOP · MSc Data Sci',  pages: 2,  due: '18h',  status: 'Review',      accent: 'brass', writer: 'A. Mensah' },
  { id: 'LP-2839', name: 'Rita A.',     subject: 'PICOT · Nursing',     pages: 3,  due: '6h',   status: 'Urgent',      accent: 'red',   writer: 'M. Owusu' },
  { id: 'LP-2838', name: 'Nii-K. B.',   subject: 'Research paper',      pages: 8,  due: 'today',status: 'Delivered',   accent: 'ok',    writer: 'K. Yeboah' },
  { id: 'LP-2837', name: 'Ama D.',      subject: 'Cover letter',        pages: 1,  due: '3d',   status: 'Assigned',    accent: 'muted', writer: 'A. Mensah' },
  { id: 'LP-2836', name: 'Jake T. (UK)',subject: 'Business plan',       pages: 22, due: '5d',   status: 'In progress', accent: 'brass', writer: 'S. Boateng' },
  { id: 'LP-2835', name: 'Yaa P.',      subject: 'Book review',         pages: 4,  due: 'today',status: 'Delivered',   accent: 'ok',    writer: 'M. Owusu' },
];

const TOP_SERVICES = [
  { p: 'Essay',            revenue: 12400 },
  { p: 'Research Paper',   revenue: 18700 },
  { p: 'Thesis (Master\'s)', revenue: 26200 },
  { p: 'SOP',              revenue: 8900 },
  { p: 'Data Analysis',    revenue: 15400 },
];

const KPIS = [
  { label: 'Revenue · 7d',     value: 'GH₵ 41,600', delta: '+22%', up: true },
  { label: 'Active orders',    value: '38',        delta: '+6',   up: true },
  { label: 'Avg. delivery',    value: '18 hrs',    delta: '-2h',  up: true },
  { label: 'Client retention', value: '84%',       delta: '+3%',  up: true },
];

export default function Admin() {
  const [range, setRange] = useState('7d');

  return (
    <div className={styles.wrap}>
      <aside className={styles.side}>
        <div className={styles.sideHead}>
          <span className={styles.logo}><span className={styles.logoL}>L</span>etteropedia</span>
          <span className={styles.subLogo}>Dashboard</span>
        </div>
        <nav className={styles.sideNav}>
          {['Overview', 'Orders', 'Writers', 'Clients', 'Marketing', 'Payments', 'Reports', 'Settings'].map((l, i) => (
            <button key={l} className={`${styles.sideLink} ${i === 0 ? styles.sideLinkOn : ''}`}>
              <span className={styles.dot}></span>
              {l}
              {i === 1 && <span className={styles.badge}>12</span>}
            </button>
          ))}
        </nav>
        <div className={styles.sideFoot}>
          <div className={styles.avatar}>L</div>
          <div>
            <div className={styles.sfName}>Letteropedia Team</div>
            <div className={styles.sfRole}>Admin</div>
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <div className={styles.topbar}>
          <div>
            <div className={styles.hi}>Good afternoon</div>
            <h1 className={styles.h1}>38 orders in progress today</h1>
          </div>
          <div className={styles.topRight}>
            <div className={styles.ranges}>
              {['24h', '7d', '30d', 'YTD'].map(r => (
                <button key={r} onClick={() => setRange(r)}
                  className={`${styles.range} ${range === r ? styles.rangeOn : ''}`}
                >{r}</button>
              ))}
            </div>
            <button className={styles.newBtn}>+ New order</button>
          </div>
        </div>

        <div className={styles.kpis}>
          {KPIS.map((k, i) => (
            <motion.div key={k.label} className={styles.kpi}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <span className={styles.kpiLabel}>{k.label}</span>
              <div className={styles.kpiValue}>{k.value}</div>
              <span className={`${styles.kpiDelta} ${k.up ? styles.kpiUp : ''}`}>{k.delta}</span>
              <svg className={styles.kpiSpark} viewBox="0 0 100 30" preserveAspectRatio="none">
                <path d="M0 22 Q 20 24 30 17 T 60 13 T 100 6" fill="none" stroke="#E8641E" strokeWidth="1.4"/>
                <path d="M0 22 Q 20 24 30 17 T 60 13 T 100 6 L 100 30 L 0 30 Z" fill="#E8641E" opacity="0.14"/>
              </svg>
            </motion.div>
          ))}
        </div>

        <div className={styles.rowA}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div>
                <span className="eyebrow">Revenue</span>
                <h3>Last 7 days</h3>
              </div>
              <div className={styles.legend}>
                <span><span style={{ background: '#E8641E' }}></span>Revenue</span>
              </div>
            </div>
            <div style={{ height: 260 }}>
              <ResponsiveContainer>
                <AreaChart data={REV_7D} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E8641E" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#E8641E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(27,29,40,0.08)" vertical={false} />
                  <XAxis dataKey="d" axisLine={false} tickLine={false} stroke="#6C7285" style={{ fontSize: 11, fontWeight: 600 }} />
                  <YAxis axisLine={false} tickLine={false} stroke="#6C7285" style={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#FBF7F0', border: '1px solid rgba(27,29,40,0.14)', fontSize: 12, color: '#1B1D28', borderRadius: 6 }} />
                  <Area type="monotone" dataKey="v" stroke="#E8641E" strokeWidth={2.2} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div>
                <span className="eyebrow">Service mix</span>
                <h3>Where revenue comes from</h3>
              </div>
            </div>
            <div className={styles.pieWrap}>
              <div style={{ height: 200, width: 200 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={CAT_MIX} innerRadius={58} outerRadius={94} paddingAngle={2} dataKey="value">
                      {CAT_MIX.map((c, i) => <Cell key={i} fill={c.color} stroke="none" />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#FBF7F0', border: '1px solid rgba(27,29,40,0.14)', fontSize: 12, color: '#1B1D28', borderRadius: 6 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className={styles.pieLegend}>
                {CAT_MIX.map(c => (
                  <li key={c.name}>
                    <span className={styles.pieDot} style={{ background: c.color }}></span>
                    <span>{c.name}</span>
                    <em>{c.value}%</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.rowB}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div>
                <span className="eyebrow">Live orders</span>
                <h3>Auto-refreshing every 30s</h3>
              </div>
              <button className={styles.linkBtn}>View all →</button>
            </div>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Order</th><th>Client</th><th>Subject</th><th>Pages</th><th>Due</th><th>Writer</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {ORDERS.map(o => (
                  <tr key={o.id}>
                    <td>{o.id}</td>
                    <td>{o.name}</td>
                    <td>{o.subject}</td>
                    <td>{o.pages}</td>
                    <td>{o.due}</td>
                    <td>{o.writer}</td>
                    <td><span className={`${styles.pill} ${styles[`pill_${o.accent}`]}`}>{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div>
                <span className="eyebrow">Top services</span>
                <h3>By revenue · 7d</h3>
              </div>
            </div>
            <div style={{ height: 250 }}>
              <ResponsiveContainer>
                <BarChart data={TOP_SERVICES} layout="vertical" margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(27,29,40,0.08)" horizontal={false} />
                  <XAxis type="number" axisLine={false} tickLine={false} stroke="#6C7285" style={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="p" width={140} axisLine={false} tickLine={false} stroke="#3E4356" style={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#FBF7F0', border: '1px solid rgba(27,29,40,0.14)', fontSize: 12, color: '#1B1D28', borderRadius: 6 }} />
                  <Bar dataKey="revenue" fill="#2E7D82" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className={styles.rowC}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div>
                <span className="eyebrow">Automations</span>
                <h3>Running quietly</h3>
              </div>
              <button className={styles.linkBtn}>+ New rule</button>
            </div>
            <div className={styles.automations}>
              {[
                { t: 'Deadline alert',       s: '4 hours before due · Notify writer + team', on: true },
                { t: 'New order routing',    s: 'Auto-assign to writer by subject expertise', on: true },
                { t: 'Turnitin auto-check',  s: 'Run report before every delivery',           on: true },
                { t: 'Weekly digest',        s: 'Sundays 8pm · Owner recap by email',        on: false },
              ].map(a => (
                <div key={a.t} className={styles.auto}>
                  <div>
                    <div className={styles.autoT}>{a.t}</div>
                    <div className={styles.autoS}>{a.s}</div>
                  </div>
                  <label className={styles.switch}>
                    <input type="checkbox" defaultChecked={a.on} />
                    <span></span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHead}>
              <div>
                <span className="eyebrow">Writer roster</span>
                <h3>Availability today</h3>
              </div>
            </div>
            <div className={styles.stockList}>
              {[
                { name: 'K. Yeboah · Business & Marketing', stock: '3 active · Available', warn: false },
                { name: 'A. Mensah · Nursing & Health',     stock: '2 active · Available', warn: false },
                { name: 'M. Owusu · Sciences',              stock: '4 active · Nearly full', warn: true },
                { name: 'S. Boateng · Law & Public Policy', stock: '5 active · Full',      warn: true },
                { name: 'D. Adjei · Humanities',            stock: '1 active · Available', warn: false },
              ].map(s => (
                <div key={s.name} className={styles.stock}>
                  <span>{s.name}</span>
                  <span className={`${styles.stockN} ${s.warn ? styles.stockWarn : ''}`}>{s.stock}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
