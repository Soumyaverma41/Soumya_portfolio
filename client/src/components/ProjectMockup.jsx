import {
  BarChart3,
  Briefcase,
  CloudSun,
  Film,
  Home,
  MapPin,
  ShoppingCart,
  Sprout,
  Waves,
} from 'lucide-react';

export default function ProjectMockup({ type = 'generic', title = '' }) {
  if (type === 'harvesthub') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1C3334] via-[#254446] to-[#2F4454] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-rosebrand/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-rosebrand-soft">
            <Sprout className="h-3 w-3" /> HarvestHub
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[10px] text-white/85">
            <ShoppingCart className="h-3 w-3 text-rosebrand" /> Marketplace
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {['Fresh Produce', 'Seeds & Care', 'Orders'].map((label, idx) => (
            <div
              key={label}
              className="rounded-xl border border-white/15 bg-white/[0.06] p-2.5 backdrop-blur-sm"
            >
              <div
                className={`mb-2 h-8 rounded-lg ${
                  idx === 0
                    ? 'bg-rosebrand/35'
                    : idx === 1
                    ? 'bg-tealbg-medium/45'
                    : 'bg-maroon/70'
                }`}
              />
              <p className="truncate font-mono text-[9px] text-white/85">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl border border-rosebrand/30 bg-maroon/40 px-3 py-2">
          <span className="font-mono text-[10px] text-white/90">Admin &amp; Payment Flow</span>
          <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-[#DA7B93] to-[#367D8A]" />
        </div>
      </div>
    );
  }

  if (type === 'bluescan') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#162C34] via-[#24414B] to-[#2F4454] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-tealbg-medium/35 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
            <Waves className="h-3 w-3 text-rosebrand" /> BlueScan AI
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/80">
            <MapPin className="h-3 w-3 text-rosebrand" /> Leaflet Map
          </span>
        </div>
        <div className="relative my-3 flex-1 rounded-xl border border-white/15 bg-[radial-gradient(circle_at_30%_45%,rgba(54,125,138,0.45),transparent_50%),radial-gradient(circle_at_72%_60%,rgba(218,123,147,0.35),transparent_52%)] p-3">
          <div className="absolute left-[28%] top-[42%] h-3 w-3 rounded-full bg-rosebrand shadow-[0_0_16px_#DA7B93]" />
          <div className="absolute left-[68%] top-[54%] h-2.5 w-2.5 rounded-full bg-tealbg-medium shadow-[0_0_14px_#367D8A]" />
          <div className="absolute bottom-2 left-2 rounded-md bg-obsidian/45 px-2 py-1 font-mono text-[9px] text-white">
            OpenCV • PyTorch
          </div>
        </div>
      </div>
    );
  }

  if (type === 'codetocareer') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2E151B] via-[#24323D] to-[#1C3334] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-rosebrand/25 px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
            <Briefcase className="h-3 w-3 text-rosebrand" /> CodeToCareer
          </span>
          <span className="font-mono text-[10px] text-white/75">Jobs + DSA</span>
        </div>
        <div className="mt-3 space-y-2">
          {['Job Listings & Tracking', 'DSA Prep Modules', 'Recruiter Dashboard'].map((item, i) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2"
            >
              <span className="font-mono text-[10px] text-white/90">{item}</span>
              <span
                className={`h-2 w-2 rounded-full ${
                  i === 0 ? 'bg-rosebrand' : i === 1 ? 'bg-tealbg-medium' : 'bg-rosebrand-soft'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'weather') {
    return (
      <div className="relative flex h-full w-full items-center justify-between overflow-hidden bg-gradient-to-br from-[#2F4454] via-[#263C45] to-[#1C3334] p-5">
        
        <div>
          
          
          <span className="font-mono text-[10px] uppercase tracking-wider text-rosebrand">Forecast</span>
          <p className="mt-1 font-display text-3xl font-bold text-white">26°C</p>
          <p className="mt-0.5 text-[11px] text-white/80">Clear • Responsive UI</p>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-rosebrand/40 bg-rosebrand/20 text-rosebrand shadow-glow-rose">
          <CloudSun className="h-8 w-8" />
        </div>
      </div>
    );
  }

  if (type === 'powerbi') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2E151B] via-[#2B2B39] to-[#1C3334] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-rosebrand">
            <BarChart3 className="h-3.5 w-3.5" /> Power BI Analytics
          </span>
          <span className="font-mono text-[9px] text-white/70">SQL • KPIs</span>
        </div>
        <div className="mt-4 flex h-20 items-end gap-2">
          {[38, 65, 52, 85, 68, 94, 72].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#376E6F] via-[#367D8A] to-[#DA7B93]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'houseprice') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1C3334] via-[#263C44] to-[#2E151B] p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-white">
            <Home className="h-3.5 w-3.5 text-rosebrand" /> ML Regression
          </span>
          <span className="font-mono text-[9px] text-white/70">Scikit-learn</span>
        </div>
        <svg viewBox="0 0 220 70" className="mt-3 h-16 w-full" aria-hidden="true">
          <path
            d="M 5 60 Q 55 48, 95 36 T 180 18 L 215 10"
            fill="none"
            stroke="url(#mlRoseTeal)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {[
            [25, 54],
            [62, 42],
            [105, 34],
            [148, 26],
            [192, 15],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="3.5" fill="#DA7B93" />
          ))}
          <defs>
            <linearGradient id="mlRoseTeal" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#367D8A" />
              <stop offset="100%" stopColor="#DA7B93" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2E151B] via-[#2F4454] to-[#1C3334] p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-rosebrand">
          <Film className="h-3.5 w-3.5" /> Data Analysis
        </span>
        <span className="font-mono text-[9px] text-white/70">Pandas • Matplotlib</span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2">
        {[58, 82, 46, 70].map((val, i) => (
          <div key={i} className="rounded-lg border border-white/15 bg-white/[0.06] p-2">
            <div className="flex h-10 w-full items-end overflow-hidden rounded bg-white/10">
              <div
                style={{ height: `${val}%` }}
                className="w-full bg-gradient-to-t from-[#367D8A] to-[#DA7B93]"
              />
            </div>
          </div>
        ))}
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}
