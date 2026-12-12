import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  FolderGit2,
  MailCheck,
  MapPin,
  Play,
  Shield,
  Terminal,
  Users,
} from 'lucide-react';
import { FlagshipPreviewKind } from '../../types/portfolio';

/* 1. GetSubMate Interactive Germany Sublet UI Mockup */
const GetSubMatePreview: React.FC = () => {
  const [anmeldungOnly, setAnmeldungOnly] = useState(true);

  const rooms = [
    {
      id: 'pb-1',
      title: 'Sunny WG Room · Near Uni Paderborn',
      district: 'Warburger Str. · Paderborn',
      rent: '€360/mo',
      anmeldung: true,
      daysLeft: 24,
      dates: 'Nov – Feb',
    },
    {
      id: 'pb-2',
      title: 'Studio Sublet · City Center',
      district: 'Kamp · Paderborn',
      rent: '€445/mo',
      anmeldung: true,
      daysLeft: 18,
      dates: 'Dec – Mar',
    },
    {
      id: 'pb-3',
      title: 'Short-Term Exam Stay · Südstadt',
      district: 'Südstadt · Paderborn',
      rent: '€290/mo',
      anmeldung: false,
      daysLeft: 9,
      dates: '4 Weeks',
    },
  ];

  const visible = anmeldungOnly ? rooms.filter((r) => r.anmeldung) : rooms;

  return (
    <div className="w-full h-full rounded-xl bg-[#070911]/95 border border-white/[0.1] overflow-hidden flex flex-col">
      {/* Window Chrome */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="px-3 py-0.5 rounded-md bg-white/[0.05] font-mono text-[10px] text-zinc-400">
          getsubmate.com/paderborn
        </div>
        <span className="font-mono text-[10px] text-emerald-400">EDGE</span>
      </div>

      {/* Interactive Filter Header */}
      <div className="p-3.5 space-y-3 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            <span>Paderborn Student Sublets</span>
          </div>

          <button
            onClick={() => setAnmeldungOnly((v) => !v)}
            data-cursor="FILTER"
            className={`px-2.5 py-1 rounded-full font-mono text-[10px] transition-all border ${
              anmeldungOnly
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                : 'bg-white/[0.04] border-white/10 text-zinc-400 hover:text-white'
            }`}
          >
            {anmeldungOnly ? '✓ Anmeldung Only' : 'All Listings'}
          </button>
        </div>

        {/* Listing Cards */}
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {visible.map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
                className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] hover:border-accent/35 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-white">{room.title}</div>
                    <div className="font-mono text-[10px] text-zinc-400 mt-0.5">
                      {room.district} · {room.dates}
                    </div>
                  </div>
                  <div className="font-mono text-xs font-semibold text-accent shrink-0">
                    {room.rent}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-2.5">
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[9px] border ${
                      room.anmeldung
                        ? 'bg-emerald-500/10 border-emerald-400/25 text-emerald-300'
                        : 'bg-zinc-500/10 border-zinc-500/25 text-zinc-400'
                    }`}
                  >
                    {room.anmeldung ? 'Anmeldung ✓' : 'No Anmeldung'}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent/10 border border-accent/20 font-mono text-[9px] text-accent">
                    <MailCheck className="w-2.5 h-2.5" /> Email-Verified Host
                  </span>
                  <span className="inline-flex items-center gap-1 ml-auto font-mono text-[9px] text-zinc-500">
                    <Clock className="w-2.5 h-2.5" /> Auto-expires in {room.daysLeft}d
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* 2. Projectly Interactive Storefront & Razorpay Demo */
const ProjectlyPreview: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'MERN' | 'Next.js'>('All');
  const [checkoutState, setCheckoutState] = useState<'idle' | 'verifying' | 'done'>('idle');

  const catalog = [
    { name: 'SaaS Analytics Suite', stack: 'MERN', level: 'Advanced', price: '₹499' },
    { name: 'AI Classroom Portal', stack: 'Next.js', level: 'Intermediate', price: '₹399' },
    { name: 'Realtime Ride Engine', stack: 'MERN', level: 'Advanced', price: '₹449' },
  ];

  const items = filter === 'All' ? catalog : catalog.filter((c) => c.stack === filter);

  const simulatePayment = () => {
    if (checkoutState === 'verifying') return;
    setCheckoutState('verifying');
    window.setTimeout(() => {
      setCheckoutState('done');
      window.setTimeout(() => setCheckoutState('idle'), 2600);
    }, 900);
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#070911]/95 border border-white/[0.1] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
        </div>
        <div className="px-3 py-0.5 rounded-md bg-white/[0.05] font-mono text-[10px] text-zinc-400">
          projectly.cc · 100+ peak/day
        </div>
        <span className="font-mono text-[10px] text-accent">RAZORPAY</span>
      </div>

      <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2.5">
          {/* Multi-axis filter pills */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(['All', 'MERN', 'Next.js'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-2.5 py-1 rounded-md font-mono text-[10px] transition-colors ${
                    filter === tab
                      ? 'bg-accent/20 text-accent border border-accent/40'
                      : 'bg-white/[0.04] text-zinc-400 border border-white/[0.06] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] text-zinc-500">Live Demos ✓</span>
          </div>

          {/* Storefront items */}
          <div className="space-y-1.5">
            {items.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]"
              >
                <div>
                  <div className="text-xs font-medium text-white">{item.name}</div>
                  <div className="font-mono text-[10px] text-zinc-500">
                    {item.stack} · {item.level} · Full Source
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-white">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Simulated Razorpay Flow */}
        <button
          onClick={simulatePayment}
          data-cursor="TEST PAY"
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-mono text-[11px] transition-all border ${
            checkoutState === 'done'
              ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
              : 'bg-white/[0.05] hover:bg-white/[0.09] border-white/[0.12] text-zinc-200'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {checkoutState === 'done' ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <CreditCard className="w-3.5 h-3.5 text-accent" />
            )}
            {checkoutState === 'idle' && 'Simulate Razorpay Instant Delivery'}
            {checkoutState === 'verifying' && 'Verifying HMAC Signature...'}
            {checkoutState === 'done' && 'Payment Confirmed · Source Unlocked!'}
          </span>
          <span className="text-[10px] text-accent">
            {checkoutState === 'idle' ? 'RUN →' : checkoutState === 'verifying' ? '...' : '200 OK'}
          </span>
        </button>
      </div>
    </div>
  );
};

/* 3. Jack Technologies Interactive Browser IDE + RBAC Mockup */
const JackTechPreview: React.FC = () => {
  const [tab, setTab] = useState<'py' | 'sql'>('py');
  const [role, setRole] = useState<'Student' | 'Staff' | 'Admin'>('Student');
  const [ran, setRan] = useState(false);

  const snippets = {
    py: {
      filename: 'two_sum.py',
      code: [
        'def two_sum(nums, target):',
        '    seen = {}',
        '    for i, x in enumerate(nums):',
        '        if target - x in seen:',
        '            return [seen[target - x], i]',
        '        seen[x] = i',
      ],
      output: '▶ Output: [0, 1]  ·  Runtime: 0.04ms  ·  O(n)',
    },
    sql: {
      filename: 'attendance.sql',
      code: [
        'SELECT batch, COUNT(*) AS active_students',
        'FROM jack_portal_sessions',
        "WHERE session_date = CURRENT_DATE",
        'GROUP BY batch',
        'ORDER BY active_students DESC;',
      ],
      output: '▶ Rows: MERN (24) · Python (19) · SQL (14)  [57 active]',
    },
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#06080f]/95 border border-white/[0.1] overflow-hidden flex flex-col">
      {/* IDE Header */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.08] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          {(['py', 'sql'] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                setTab(k);
                setRan(false);
              }}
              className={`px-2.5 py-1 rounded-md font-mono text-[10px] transition-colors ${
                tab === k
                  ? 'bg-accent/20 text-accent border border-accent/35'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {snippets[k].filename}
            </button>
          ))}
        </div>

        <button
          onClick={() => setRan(true)}
          data-cursor="RUN"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/35 font-mono text-[10px] text-emerald-300 hover:bg-emerald-500/30 transition-colors"
        >
          <Play className="w-2.5 h-2.5 fill-current" /> Run
        </button>
      </div>

      {/* Code Body */}
      <div className="p-3.5 font-mono text-[11px] leading-relaxed flex-1 space-y-1 bg-[#04060b]/60">
        {snippets[tab].code.map((line, i) => (
          <div key={i} className="flex gap-3">
            <span className="text-zinc-600 select-none w-3 text-right">{i + 1}</span>
            <span className="text-zinc-200 whitespace-pre overflow-x-auto">{line}</span>
          </div>
        ))}
      </div>

      {/* Output & Role Switcher Bar */}
      <div className="px-3.5 py-2.5 border-t border-white/[0.08] bg-white/[0.02] space-y-2">
        <div className="font-mono text-[10px] text-emerald-400 truncate">
          {ran ? snippets[tab].output : '▶ Ready · Click Run to execute inside browser sandbox'}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/[0.06]">
          <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
            <Shield className="w-3 h-3 text-accent" />
            <span>RBAC:</span>
          </div>
          <div className="flex items-center gap-1">
            {(['Admin', 'Staff', 'Student'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-2 py-0.5 rounded font-mono text-[9px] transition-colors ${
                  role === r
                    ? 'bg-white/15 text-white'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400">
            <Users className="w-3 h-3 text-accent" /> 50+/day
          </span>
        </div>
      </div>
    </div>
  );
};

/* 4. Developer Tooling Suite Interactive CLI & Extension Card */
const DevToolsPreview: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<'vscode' | 'npm' | 'merger'>('vscode');

  const toolViews = {
    vscode: {
      badge: 'VS Code Marketplace · 30+ Devs',
      cmd: '> MERN Start: Launch Full-Stack Workspace',
      lines: [
        '[mern-start] Booting Express API on :5000 ...',
        '[mern-start] Booting React Vite client on :5173 ...',
        '✓ Dual-terminal workspace live in 1 click',
      ],
    },
    npm: {
      badge: 'npm Registry · 3 Published Packages',
      cmd: '$ npx mern-scaffold-cli init my-saas-app',
      lines: [
        '+ Created /server (Express, MongoDB, JWT, dotenv)',
        '+ Created /client (React, Tailwind, Router)',
        '✓ Scaffolding complete in 0.8s',
      ],
    },
    merger: {
      badge: 'Python Desktop · macOS & Windows',
      cmd: '$ python video_merger.py --course "Python_37h"',
      lines: [
        '• Scanning 42 raw lecture segments (1080p60)',
        '• Lossless offline concatenation · 0 re-encode lag',
        '✓ Exported course_master.mp4 for YouTube & Portal',
      ],
    },
  };

  return (
    <div className="w-full h-full rounded-xl bg-[#070911]/95 border border-white/[0.1] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-accent" />
          <span className="font-mono text-[10px] text-zinc-300">krish-0510 / devtools</span>
        </div>
        <FolderGit2 className="w-3.5 h-3.5 text-zinc-500" />
      </div>

      <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: 'vscode', label: 'MERN Start' },
            { id: 'npm', label: '3 npm CLIs' },
            { id: 'merger', label: 'Video Merger' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTool(t.id as 'vscode' | 'npm' | 'merger')}
              className={`py-2 px-2 rounded-lg font-mono text-[10px] transition-all border ${
                selectedTool === t.id
                  ? 'bg-accent/15 border-accent/40 text-accent'
                  : 'bg-white/[0.03] border-white/[0.06] text-zinc-400 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-[#04060b] border border-white/[0.08] p-3.5 font-mono text-[11px] space-y-2 flex-1">
          <div className="text-[10px] text-accent">{toolViews[selectedTool].badge}</div>
          <div className="text-white">{toolViews[selectedTool].cmd}</div>
          <div className="space-y-1 pt-1">
            {toolViews[selectedTool].lines.map((line) => (
              <div
                key={line}
                className={line.startsWith('✓') ? 'text-emerald-400' : 'text-zinc-400'}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const FlagshipInteractivePreview: React.FC<{ kind: FlagshipPreviewKind }> = ({ kind }) => {
  switch (kind) {
    case 'getsubmate':
      return <GetSubMatePreview />;
    case 'projectly':
      return <ProjectlyPreview />;
    case 'jacktech':
      return <JackTechPreview />;
    case 'devtools':
      return <DevToolsPreview />;
  }
};
