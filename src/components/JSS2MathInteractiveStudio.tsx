import React, { useState } from 'react';
import {
  Presentation,
  BookOpen,
  ClipboardCheck,
  ChevronLeft,
  ChevronRight,
  Calculator,
  CheckCircle2,
  Eye,
  EyeOff,
  Sliders,
  Sparkles,
  Printer,
  FileText,
  Send,
  MonitorPlay,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import {
  JSS2_SECOND_TERM_WEEKS,
  JSS2_SECOND_TERM_SCHEDULE_OVERVIEW,
  JSS2_SECOND_TERM_SOURCE_PATH,
  JSS2SecondTermWeek,
} from '../data/jss2SecondTermMath';
import { EducatorVoicePresenter } from './EducatorVoicePresenter';
import { AITransparencyPanel } from './AITransparencyPanel';
import { generateContent } from '../services/api';

interface JSS2MathInteractiveStudioProps {
  studentName?: string;
  onLaunchCBT?: (examId?: string) => void;
  onAssignToClass?: (weekTopic: string) => void;
}

type StudioTab = 'presentation' | 'notes' | 'classwork_assignments';

const SUBMISSIONS_STORAGE_KEY = 'ilearnit_jss2_math_t2_submissions_v1';

interface SavedSubmission {
  classworkResponse: string;
  assignmentResponse: string;
  submittedAt: string;
}

function loadSubmissions(): Record<number, SavedSubmission> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<number, SavedSubmission>) : {};
  } catch {
    return {};
  }
}

// =====================================================================
// INTERACTIVE MATHEMATICAL SVG VISUALIZER SANDBOX (Per-Week Dynamic Lab)
// =====================================================================
const InteractiveMathVisualizer: React.FC<{ week: JSS2SecondTermWeek }> = ({ week }) => {
  // 1. Simple Equations & Algebra state
  const [eqA, setEqA] = useState(3);
  const [eqB, setEqB] = useState(5);
  const [eqX, setEqX] = useState(5);

  // 2. Number Line Inequality state
  const [ineqOp, setIneqOp] = useState<'<' | '>' | '≤' | '≥'>('>');
  const [ineqVal, setIneqVal] = useState<number>(2);
  const [negateFlipped, setNegateFlipped] = useState<boolean>(false);

  // 3. Cartesian Graph y = mx + c
  const [slopeM, setSlopeM] = useState<number>(2);
  const [interceptC, setInterceptC] = useState<number>(1);

  // 4. Real-life Taxi Graph state
  const [taxiDist, setTaxiDist] = useState<number>(3.5);

  // 5. Plane Shapes state
  const [activeShape, setActiveShape] = useState<'square' | 'rectangle' | 'parallelogram' | 'rhombus' | 'kite'>('rhombus');
  const [dim1, setDim1] = useState<number>(10);
  const [dim2, setDim2] = useState<number>(6);

  // 6. Scale Drawing state
  const [scaleDenom, setScaleDenom] = useState<number>(50000);
  const [mapCm, setMapCm] = useState<number>(4.5);

  // 7. Quantitative Aptitude Tiling & Fencing state
  const [floorL, setFloorL] = useState<number>(5);
  const [floorW, setFloorW] = useState<number>(4);
  const [tileSideCm, setTileSideCm] = useState<number>(50);

  // 8. Week 12 Revision checklist state
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true });

  const kind = week.interactiveLab;

  // Render Algebra / Simple Equations Interactive Balance Scale
  if (kind === 'algebra_balance' || kind === 'simple_equations') {
    const rhs = eqA * eqX + eqB;
    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600 dark:text-amber-300" aria-hidden="true" />
            <span>{week.interactiveLabTitle}</span>
          </h4>
          <span className="font-mono text-xs font-bold text-[#0B1D3A] dark:text-amber-300 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-lg">
            {eqA}x {eqB >= 0 ? `+ ${eqB}` : `− ${Math.abs(eqB)}`} = {rhs}
          </span>
        </div>

        <svg viewBox="0 0 420 145" className="w-full max-w-lg mx-auto bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-2" role="img" aria-label="Interactive equation balance scale showing left and right expressions balanced">
          <polygon points="195,128 225,128 210,96" fill="#0B1D3A" />
          <line x1="75" y1="88" x2="345" y2="88" stroke="#2F6FE0" strokeWidth="5" strokeLinecap="round" />
          <line x1="95" y1="88" x2="95" y2="108" stroke="#64748B" strokeWidth="2" />
          <line x1="325" y1="88" x2="325" y2="108" stroke="#64748B" strokeWidth="2" />
          <rect x="40" y="34" width="128" height="44" rx="8" fill="#EFF6FF" stroke="#2F6FE0" strokeWidth="2" />
          <text x="104" y="61" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0B1D3A">
            {eqA}x {eqB >= 0 ? `+ ${eqB}` : `− ${Math.abs(eqB)}`}
          </text>
          <rect x="252" y="34" width="128" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="316" y="61" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350F">
            {rhs}
          </text>
          <text x="210" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
            Balanced Solution: x = {eqX}
          </text>
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block">Coefficient a = {eqA}</span>
            <input type="range" min={1} max={6} value={eqA} onChange={(e) => setEqA(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block">Constant b = {eqB}</span>
            <input type="range" min={-8} max={10} value={eqB} onChange={(e) => setEqB(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block">Target Root x = {eqX}</span>
            <input type="range" min={1} max={12} value={eqX} onChange={(e) => setEqX(Number(e.target.value))} className="w-full accent-emerald-600" />
          </label>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <strong>Balance Steps:</strong> {eqA}x {eqB >= 0 ? `+ ${eqB}` : `− ${Math.abs(eqB)}`} = {rhs} → Undo {eqB >= 0 ? `+ ${eqB}` : `− ${Math.abs(eqB)}`} on both sides: {eqA}x = {rhs - eqB} → Divide by {eqA}: <strong>x = {eqX}</strong>.
        </p>
      </div>
    );
  }

  // Render Number Line Inequality Grapher (Weeks 3 & 4)
  if (kind === 'number_line' || kind === 'word_inequality') {
    const flipMap: Record<'<' | '>' | '≤' | '≥', '<' | '>' | '≤' | '≥'> = {
      '<': '>',
      '>': '<',
      '≤': '≥',
      '≥': '≤',
    };
    const effectiveOp = negateFlipped ? flipMap[ineqOp] : ineqOp;
    const effectiveVal = negateFlipped ? -ineqVal : ineqVal;
    const isClosed = effectiveOp === '≤' || effectiveOp === '≥';
    const shadesRight = effectiveOp === '>' || effectiveOp === '≥';
    const xToSvg = (v: number) => 210 + v * 28;
    const circleX = xToSvg(effectiveVal);

    const integerSolutions: number[] = [];
    for (let i = -6; i <= 6; i++) {
      if (effectiveOp === '<' && i < effectiveVal) integerSolutions.push(i);
      if (effectiveOp === '>' && i > effectiveVal) integerSolutions.push(i);
      if (effectiveOp === '≤' && i <= effectiveVal) integerSolutions.push(i);
      if (effectiveOp === '≥' && i >= effectiveVal) integerSolutions.push(i);
    }

    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600 dark:text-amber-300" aria-hidden="true" />
            <span>{week.interactiveLabTitle}</span>
          </h4>
          <span className="font-mono text-xs font-bold bg-[#0B1D3A] text-amber-300 px-3 py-1 rounded-lg">
            {negateFlipped ? `−x ${ineqOp} ${ineqVal} ⇒ ` : ''}x {effectiveOp} {effectiveVal}
          </span>
        </div>

        <svg viewBox="0 0 420 110" className="w-full max-w-xl mx-auto bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800" role="img" aria-label={`Number line graph of x ${effectiveOp} ${effectiveVal}`}>
          {/* Base axis */}
          <line x1="25" y1="62" x2="395" y2="62" stroke="#94A3B8" strokeWidth="2.5" />
          {/* Ticks -6 to 6 */}
          {Array.from({ length: 13 }, (_, idx) => idx - 6).map((num) => {
            const x = xToSvg(num);
            return (
              <g key={num}>
                <line x1={x} y1="56" x2={x} y2="68" stroke="#64748B" strokeWidth="1.5" />
                <text x={x} y="85" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                  {num}
                </text>
              </g>
            );
          })}
          {/* Shaded ray */}
          <line
            x1={circleX}
            y1="38"
            x2={shadesRight ? 392 : 28}
            y2="38"
            stroke="#2F6FE0"
            strokeWidth="4.5"
          />
          {shadesRight ? (
            <polygon points="396,38 384,32 384,44" fill="#2F6FE0" />
          ) : (
            <polygon points="24,38 36,32 36,44" fill="#2F6FE0" />
          )}
          <line x1={circleX} y1="38" x2={circleX} y2="62" stroke="#2F6FE0" strokeDasharray="3 3" strokeWidth="1.5" />
          <circle
            cx={circleX}
            cy="38"
            r="7"
            fill={isClosed ? '#2F6FE0' : '#FFFFFF'}
            stroke="#2F6FE0"
            strokeWidth="3"
          />
          <text x={circleX} y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0B1D3A">
            {isClosed ? '● Included' : '○ Excluded'} ({effectiveVal})
          </text>
        </svg>

        <div className="flex flex-wrap items-center gap-2">
          {(['<', '>', '≤', '≥'] as const).map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => setIneqOp(sym)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${
                ineqOp === sym
                  ? 'bg-[#0B1D3A] text-amber-300 border-[#0B1D3A]'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-700'
              }`}
            >
              {sym}
            </button>
          ))}
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 ml-2">
            <span>Value k = {ineqVal}</span>
            <input type="range" min={-5} max={5} value={ineqVal} onChange={(e) => setIneqVal(Number(e.target.value))} className="accent-[#0B1D3A]" />
          </label>
          <button
            type="button"
            onClick={() => setNegateFlipped((p) => !p)}
            aria-pressed={negateFlipped}
            className={`ml-auto px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
              negateFlipped
                ? 'bg-amber-400 text-[#0B1D3A] border-amber-500'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {negateFlipped ? 'Sign Flipped (× −1): ON' : 'Test × (−1) Sign Flip'}
          </button>
        </div>

        <p className="text-xs text-slate-700 dark:text-slate-300">
          <strong>Circle Type:</strong> {isClosed ? 'Closed circle (●) — boundary IS included' : 'Open circle (○) — boundary is NOT included'} |{' '}
          <strong>Integers in [-6, 6]:</strong>{' '}
          <span className="font-mono font-bold">{integerSolutions.length > 0 ? integerSolutions.join(', ') : 'None in range'}</span>
        </p>
      </div>
    );
  }

  // Render Cartesian Linear Grapher (Week 6)
  if (kind === 'cartesian_graph') {
    const cx = 160;
    const cy = 140;
    const scale = 22;
    const toSvgX = (x: number) => cx + x * scale;
    const toSvgY = (y: number) => cy - y * scale;
    const pts = [-3, -2, -1, 0, 1, 2, 3].map((x) => ({ x, y: slopeM * x + interceptC }));
    const xInt = slopeM !== 0 ? Number((-interceptC / slopeM).toFixed(2)) : null;

    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600 dark:text-amber-300" aria-hidden="true" />
            <span>{week.interactiveLabTitle}</span>
          </h4>
          <span className="font-mono text-xs font-bold bg-[#0B1D3A] text-amber-300 px-3 py-1 rounded-lg">
            y = {slopeM}x {interceptC >= 0 ? `+ ${interceptC}` : `− ${Math.abs(interceptC)}`}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 320 280" className="w-full max-w-xs mx-auto bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800" role="img" aria-label={`Cartesian graph of y = ${slopeM}x + ${interceptC}`}>
            {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((g) => (
              <g key={g}>
                <line x1={toSvgX(g)} y1="15" x2={toSvgX(g)} y2="265" stroke="#E2E8F0" strokeWidth="1" />
                <line x1="20" y1={toSvgY(g)} x2="300" y2={toSvgY(g)} stroke="#E2E8F0" strokeWidth="1" />
              </g>
            ))}
            <line x1="20" y1={cy} x2="300" y2={cy} stroke="#334155" strokeWidth="2" />
            <line x1={cx} y1="15" x2={cx} y2="265" stroke="#334155" strokeWidth="2" />
            <text x="292" y={cy - 6} fontSize="10" fontWeight="700" fill="#334155">x</text>
            <text x={cx + 6} y="24" fontSize="10" fontWeight="700" fill="#334155">y</text>
            <text x="245" y="42" fontSize="10" fill="#64748B" fontWeight="700">Q I (+,+)</text>
            <text x="35" y="42" fontSize="10" fill="#64748B" fontWeight="700">Q II (−,+)</text>
            <text x="35" y="250" fontSize="10" fill="#64748B" fontWeight="700">Q III (−,−)</text>
            <text x="235" y="250" fontSize="10" fill="#64748B" fontWeight="700">Q IV (+,−)</text>
            <line
              x1={toSvgX(-5)}
              y1={toSvgY(slopeM * -5 + interceptC)}
              x2={toSvgX(5)}
              y2={toSvgY(slopeM * 5 + interceptC)}
              stroke="#2F6FE0"
              strokeWidth="3"
            />
            {pts.map((pt) => (
              <circle key={pt.x} cx={toSvgX(pt.x)} cy={toSvgY(pt.y)} r="4" fill="#F59E0B" stroke="#0B1D3A" strokeWidth="1.5" />
            ))}
          </svg>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-200">Slope m = {slopeM}</span>
              <input type="range" min={-3} max={3} value={slopeM} onChange={(e) => setSlopeM(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
            </label>
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-200">y-Intercept c = {interceptC}</span>
              <input type="range" min={-4} max={4} value={interceptC} onChange={(e) => setInterceptC(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
            </label>
            <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-1.5">
              <div><strong>y-intercept (x = 0):</strong> <span className="font-mono">(0, {interceptC})</span></div>
              <div><strong>x-intercept (y = 0):</strong> <span className="font-mono">{xInt !== null ? `(${xInt}, 0)` : 'Horizontal line (none unless c=0)'}</span></div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-center border-collapse text-[11px] font-mono">
                <thead>
                  <tr className="bg-[#0B1D3A] text-white">
                    <th className="p-1.5 border border-slate-300">x</th>
                    {pts.map((p) => <th key={p.x} className="p-1.5 border border-slate-300">{p.x}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white dark:bg-slate-950">
                    <td className="p-1.5 border border-slate-300 font-bold">y</td>
                    {pts.map((p) => <td key={p.x} className="p-1.5 border border-slate-300">{p.y}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Real-Life Taxi & Breakeven Graph (Week 8)
  if (kind === 'real_life_graph') {
    const fareA = 100 * taxiDist + 300;
    const fareB = 150 * taxiDist;
    const xMap = (d: number) => 48 + d * 40;
    const yMap = (c: number) => 205 - (c / 1200) * 175;

    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600 dark:text-amber-300" aria-hidden="true" />
            <span>{week.interactiveLabTitle}</span>
          </h4>
          <span className="font-mono text-xs font-bold bg-[#0B1D3A] text-amber-300 px-3 py-1 rounded-lg">
            Distance d = {taxiDist} km
          </span>
        </div>

        <svg viewBox="0 0 400 230" className="w-full max-w-xl mx-auto bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800" role="img" aria-label="Real-life taxi fare comparison graph comparing Company A and Company B">
          <line x1="48" y1="205" x2="380" y2="205" stroke="#334155" strokeWidth="2" />
          <line x1="48" y1="20" x2="48" y2="205" stroke="#334155" strokeWidth="2" />
          {[0, 300, 600, 900, 1200].map((val) => (
            <g key={val}>
              <line x1="44" y1={yMap(val)} x2="380" y2={yMap(val)} stroke="#E2E8F0" strokeWidth="1" />
              <text x="40" y={yMap(val) + 3} textAnchor="end" fontSize="9" fontWeight="700" fill="#475569">₦{val}</text>
            </g>
          ))}
          {[0, 2, 4, 6, 8].map((d) => (
            <text key={d} x={xMap(d)} y="220" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">{d} km</text>
          ))}
          {/* Company A: C = 100d + 300 */}
          <line x1={xMap(0)} y1={yMap(300)} x2={xMap(8)} y2={yMap(1100)} stroke="#2F6FE0" strokeWidth="3" />
          {/* Company B: C = 150d */}
          <line x1={xMap(0)} y1={yMap(0)} x2={xMap(8)} y2={yMap(1200)} stroke="#D97706" strokeWidth="3" strokeDasharray="5 3" />
          {/* Breakeven marker (6, 900) */}
          <circle cx={xMap(6)} cy={yMap(900)} r="5.5" fill="#10B981" stroke="#0B1D3A" strokeWidth="1.5" />
          <text x={xMap(6)} y={yMap(900) - 10} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#065F46">Breakeven (6 km, ₦900)</text>
          {/* Current read line */}
          <line x1={xMap(taxiDist)} y1="25" x2={xMap(taxiDist)} y2="205" stroke="#94A3B8" strokeDasharray="3 3" />
          <circle cx={xMap(taxiDist)} cy={yMap(fareA)} r="4.5" fill="#2F6FE0" />
          <circle cx={xMap(taxiDist)} cy={yMap(fareB)} r="4.5" fill="#D97706" />
        </svg>

        <label className="block space-y-1 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-200">Slide Distance d: {taxiDist} km</span>
          <input type="range" min={0} max={8} step={0.5} value={taxiDist} onChange={(e) => setTaxiDist(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-[#0B1D3A] dark:text-blue-100">
            <strong>Company A (C = 100d + 300):</strong> ₦{fareA.toLocaleString()}
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-950 dark:text-amber-100">
            <strong>Company B (C = 150d):</strong> ₦{fareB.toLocaleString()}
          </div>
        </div>
      </div>
    );
  }

  // Render Plane Shapes Explorer (Week 9)
  if (kind === 'plane_shapes') {
    const computeMetrics = () => {
      switch (activeShape) {
        case 'square':
          return {
            formulaP: '4a',
            formulaA: 'a²',
            p: `${4 * dim1} cm`,
            a: `${dim1 * dim1} cm²`,
            prop: 'All 4 sides equal, all 4 angles 90°, diagonals equal & bisect at 90°.',
          };
        case 'rectangle':
          return {
            formulaP: '2(l + w)',
            formulaA: 'l × w',
            p: `${2 * (dim1 + dim2)} cm`,
            a: `${dim1 * dim2} cm²`,
            prop: 'Opposite sides equal & parallel, 4 right angles (90°), equal bisecting diagonals.',
          };
        case 'parallelogram':
          return {
            formulaP: 'sum of sides',
            formulaA: 'base × perpendicular height',
            p: `2 × (${dim1} + slant)`,
            a: `${dim1 * dim2} cm²`,
            prop: 'Opposite sides equal & parallel, opposite angles equal, diagonals bisect each other.',
          };
        case 'rhombus':
          return {
            formulaP: '4 × side',
            formulaA: '½ × d₁ × d₂',
            p: '4 × side (equal sides)',
            a: `${0.5 * dim1 * dim2} cm²`,
            prop: 'All 4 sides equal, opposite sides parallel, diagonals bisect each other at 90°.',
          };
        case 'kite':
          return {
            formulaP: 'sum of sides',
            formulaA: '½ × d₁ × d₂',
            p: '2 pairs adjacent equal sides',
            a: `${0.5 * dim1 * dim2} cm²`,
            prop: '2 pairs of adjacent sides equal; one diagonal bisects the other at 90°.',
          };
      }
    };
    const m = computeMetrics();

    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white">{week.interactiveLabTitle}</h4>
          <div className="flex flex-wrap gap-1.5">
            {(['square', 'rectangle', 'parallelogram', 'rhombus', 'kite'] as const).map((sh) => (
              <button
                key={sh}
                type="button"
                onClick={() => setActiveShape(sh)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize border transition cursor-pointer ${
                  activeShape === sh
                    ? 'bg-[#0B1D3A] text-amber-300 border-[#0B1D3A]'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                {sh}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 240 160" className="w-full max-w-xs mx-auto bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800" role="img" aria-label={`${activeShape} diagram`}>
            {activeShape === 'square' && <rect x="65" y="25" width="110" height="110" fill="#DBEAFE" stroke="#2F6FE0" strokeWidth="3" />}
            {activeShape === 'rectangle' && <rect x="40" y="38" width="160" height="84" fill="#DBEAFE" stroke="#2F6FE0" strokeWidth="3" />}
            {activeShape === 'parallelogram' && <polygon points="65,38 205,38 175,122 35,122" fill="#DBEAFE" stroke="#2F6FE0" strokeWidth="3" />}
            {activeShape === 'rhombus' && (
              <g>
                <polygon points="120,20 195,80 120,140 45,80" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
                <line x1="120" y1="20" x2="120" y2="140" stroke="#0B1D3A" strokeDasharray="4 3" />
                <line x1="45" y1="80" x2="195" y2="80" stroke="#0B1D3A" strokeDasharray="4 3" />
              </g>
            )}
            {activeShape === 'kite' && (
              <g>
                <polygon points="120,16 178,58 120,146 62,58" fill="#DCFCE7" stroke="#15803D" strokeWidth="3" />
                <line x1="120" y1="16" x2="120" y2="146" stroke="#0B1D3A" strokeDasharray="4 3" />
                <line x1="62" y1="58" x2="178" y2="58" stroke="#0B1D3A" strokeDasharray="4 3" />
              </g>
            )}
          </svg>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {activeShape === 'square' ? `Side a = ${dim1} cm` : activeShape === 'rectangle' ? `Length l = ${dim1} cm` : activeShape === 'parallelogram' ? `Base b = ${dim1} cm` : `Diagonal d₁ = ${dim1} cm`}
              </span>
              <input type="range" min={2} max={20} value={dim1} onChange={(e) => setDim1(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
            </label>
            {activeShape !== 'square' && (
              <label className="block space-y-1">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  {activeShape === 'rectangle' ? `Width w = ${dim2} cm` : activeShape === 'parallelogram' ? `Height h = ${dim2} cm` : `Diagonal d₂ = ${dim2} cm`}
                </span>
                <input type="range" min={2} max={20} value={dim2} onChange={(e) => setDim2(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
              </label>
            )}
            <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
              <div><strong>Area ({m.formulaA}):</strong> <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">{m.a}</span></div>
              <div><strong>Perimeter ({m.formulaP}):</strong> <span className="font-mono font-bold">{m.p}</span></div>
              <p className="text-slate-600 dark:text-slate-300 pt-1">{m.prop}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Scale Drawing Converter (Week 10)
  if (kind === 'scale_drawing') {
    const realCm = mapCm * scaleDenom;
    const realMeters = realCm / 100;
    const realKm = realCm / 100000;
    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white">{week.interactiveLabTitle}</h4>
          <span className="font-mono text-xs font-bold bg-[#0B1D3A] text-amber-300 px-3 py-1 rounded-lg">
            Scale 1 : {scaleDenom.toLocaleString()}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[500, 50000, 150000, 200000, 250000].map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScaleDenom(sc)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${
                scaleDenom === sc
                  ? 'bg-[#0B1D3A] text-amber-300 border-[#0B1D3A]'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              1:{sc.toLocaleString()}
            </button>
          ))}
        </div>
        <label className="block space-y-1 text-xs">
          <span className="font-semibold text-slate-700 dark:text-slate-200">Map / Drawing Length: {mapCm} cm</span>
          <input type="range" min={1} max={12} step={0.5} value={mapCm} onChange={(e) => setMapCm(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-slate-500">Drawn × Ratio</div>
            <div className="font-bold text-[#0B1D3A] dark:text-white mt-0.5">{realCm.toLocaleString()} cm</div>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-slate-500">In Metres (÷ 100)</div>
            <div className="font-bold text-[#0B1D3A] dark:text-white mt-0.5">{realMeters.toLocaleString()} m</div>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-700">
            <div className="text-emerald-700 dark:text-emerald-300">In Kilometres (÷ 100,000)</div>
            <div className="font-bold text-emerald-900 dark:text-emerald-200 mt-0.5">{realKm} km</div>
          </div>
        </div>
      </div>
    );
  }

  // Render Quantitative Aptitude Tiling & Fencing Calculator (Week 11)
  if (kind === 'quant_aptitude') {
    const floorAreaCm2 = floorL * 100 * (floorW * 100);
    const tileAreaCm2 = tileSideCm * tileSideCm;
    const tileCount = Math.ceil(floorAreaCm2 / tileAreaCm2);
    const perimeterM = 2 * (floorL + floorW);
    const fencingCost = perimeterM * 2500;
    return (
      <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-4">
        <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white">{week.interactiveLabTitle}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block">Room Length: {floorL} m</span>
            <input type="range" min={3} max={60} value={floorL} onChange={(e) => setFloorL(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block">Room Width: {floorW} m</span>
            <input type="range" min={2} max={35} value={floorW} onChange={(e) => setFloorW(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
          </label>
          <label className="space-y-1">
            <span className="font-semibold text-slate-700 dark:text-slate-200 block">Square Tile Side: {tileSideCm} cm</span>
            <input type="range" min={20} max={100} step={10} value={tileSideCm} onChange={(e) => setTileSideCm(Number(e.target.value))} className="w-full accent-[#0B1D3A]" />
          </label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div><strong>Floor Area:</strong> {floorL * floorW} m² = {floorAreaCm2.toLocaleString()} cm²</div>
            <div><strong>Square Tiles Needed ({tileSideCm}cm × {tileSideCm}cm):</strong> <span className="font-mono font-bold text-blue-700 dark:text-amber-300">{tileCount} tiles</span></div>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div><strong>Perimeter:</strong> {perimeterM} m</div>
            <div><strong>Fencing @ ₦2,500/m:</strong> <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300">₦{fencingCost.toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    );
  }

  // Week 12 Interactive Revision Checklist
  const checklist = week.sections[0]?.bullets || [];
  const completedCount = checklist.filter((_, idx) => checkedItems[idx]).length;
  return (
    <div className="bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-blue-900/50 rounded-2xl p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-sora font-bold text-[#0B1D3A] dark:text-white">{week.interactiveLabTitle}</h4>
        <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
          {completedCount} / {checklist.length} Ready
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {checklist.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCheckedItems((p) => ({ ...p, [idx]: !p[idx] }))}
            className={`text-left p-2.5 rounded-xl border text-xs flex items-start gap-2.5 transition cursor-pointer ${
              checkedItems[idx]
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-950 dark:text-emerald-100'
                : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${checkedItems[idx] ? 'text-emerald-600' : 'text-slate-400'}`} aria-hidden="true" />
            <span>{item}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// =====================================================================
// MAIN JSS2 MATHEMATICS INTERACTIVE STUDIO COMPONENT
// =====================================================================
export const JSS2MathInteractiveStudio: React.FC<JSS2MathInteractiveStudioProps> = ({
  studentName = 'Learner',
  onLaunchCBT,
  onAssignToClass,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>('presentation');
  const [selectedWeekNum, setSelectedWeekNum] = useState<number>(1);
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [showScheduleDrawer, setShowScheduleDrawer] = useState<boolean>(false);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});
  const [quickChoices, setQuickChoices] = useState<Record<string, number>>({});

  // Classwork & Assignment Submission State
  const [submissions, setSubmissions] = useState<Record<number, SavedSubmission>>(() => loadSubmissions());
  const [classworkDraft, setClassworkDraft] = useState<string>('');
  const [assignmentDraft, setAssignmentDraft] = useState<string>('');
  const [aiBreakdown, setAiBreakdown] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [submissionNotice, setSubmissionNotice] = useState<string | null>(null);

  const activeWeek =
    JSS2_SECOND_TERM_WEEKS.find((w) => w.weekNumber === selectedWeekNum) || JSS2_SECOND_TERM_WEEKS[0];
  const slides = activeWeek.presentationSlides;
  const activeSlide = slides[slideIdx] || slides[0];

  const handleSelectWeek = (wk: number) => {
    setSelectedWeekNum(wk);
    setSlideIdx(0);
    setAiBreakdown('');
    const existing = submissions[wk];
    setClassworkDraft(existing?.classworkResponse || '');
    setAssignmentDraft(existing?.assignmentResponse || '');
  };

  const handleSaveSubmission = () => {
    const updated: Record<number, SavedSubmission> = {
      ...submissions,
      [activeWeek.weekNumber]: {
        classworkResponse: classworkDraft.trim(),
        assignmentResponse: assignmentDraft.trim(),
        submittedAt: new Date().toLocaleString('en-NG'),
      },
    };
    setSubmissions(updated);
    try {
      window.localStorage.setItem(SUBMISSIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {}
    setSubmissionNotice(`Saved Week ${activeWeek.weekNumber} Classwork & Assignment locally!`);
    setTimeout(() => setSubmissionNotice(null), 3500);
  };

  const handleAskAITutor = async () => {
    setAiLoading(true);
    try {
      const res = await generateContent({
        prompt: `Provide a step-by-step Nigerian JSS2 Second Term teaching explanation for Week ${activeWeek.weekNumber}: ${activeWeek.topic}.
Key objective: ${activeWeek.learningObjective}
Key formulas: ${activeWeek.keyFormulas.join('; ')}
Highlight common student mistakes (e.g., forgetting negative sign reversal or cm² to m² conversions) and solve one sample problem cleanly.`,
        systemInstruction:
          'You are an experienced Nigerian JSS2 Mathematics teacher. Keep explanations concise, step-by-step, and directly aligned with the JSS2 Second Term Scheme of Work.',
        temperature: 0.4,
      });
      setAiBreakdown(res.text);
    } catch {
      setAiBreakdown(
        `Week ${activeWeek.weekNumber} (${activeWeek.topic}) Step-by-Step Guide:\n1. Core Rule: ${activeWeek.keyFormulas[0]}\n2. Always check units and signs carefully.\n3. Verify final values by substituting back into the problem.`
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handlePrintWeekPack = () => {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <html><head><title>JSS2 Math Term 2 - Week ${activeWeek.weekNumber}</title>
      <style>body{font-family:sans-serif;padding:36px;color:#0F172A;line-height:1.5}h1{color:#0B1D3A;border-bottom:2px solid #0B1D3A;padding-bottom:8px}.box{background:#F8FAFC;border:1px solid #CBD5E1;padding:14px;border-radius:8px;margin:14px 0}</style>
      </head><body>
      <h1>JSS2 Mathematics (Second Term) — Week ${activeWeek.weekNumber}: ${activeWeek.topic}</h1>
      <p><strong>Objective:</strong> ${activeWeek.learningObjective}</p>
      <div class="box"><strong>Key Formulas:</strong><br/>${activeWeek.keyFormulas.map((f) => `• ${f}`).join('<br/>')}</div>
      <div class="box"><strong>Classwork (${activeWeek.classwork.durationMinutes} mins):</strong><br/>${activeWeek.classwork.tasks.map((t, i) => `${i + 1}. ${t}`).join('<br/>')}</div>
      <div class="box"><strong>Assignment (${activeWeek.assignment.dueLabel}):</strong><br/>${activeWeek.assignment.prompts.map((p, i) => `${i + 1}. ${p}`).join('<br/>')}</div>
      <h3>Practice Questions &amp; Answers</h3>
      ${activeWeek.practiceQuestions.map((q) => `<p><strong>${q.number}.</strong> ${q.question}<br/><em>Answer:</em> ${q.answer}</p>`).join('')}
      </body></html>
    `);
    win.document.close();
    win.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Studio Header */}
      <section className="bg-[#0B1D3A] text-slate-100 rounded-3xl p-6 sm:p-7 border border-blue-800/70 shadow-xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
              JSS2 Mathematics · Second Term Complete Course Studio (Weeks 1–12)
            </div>
            <h1 className="text-2xl sm:text-3xl font-sora font-extrabold text-white">
              Interactive Presentation, Classworks &amp; Second Term CBT
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Synced directly with your Second Term Course Notes &amp; Questions pack — interactive visualizers, teacher voice deck, classworks, assignments, and TestDriller CBT.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={JSS2_SECOND_TERM_SOURCE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
            >
              <FileText className="w-4 h-4 text-amber-300" aria-hidden="true" />
              <span>View Source Notes (.md)</span>
            </a>

            <button
              type="button"
              onClick={() => setShowScheduleDrawer((p) => !p)}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>{showScheduleDrawer ? 'Hide Term Table' : 'Full Weeks 1–13 Table'}</span>
            </button>

            {onLaunchCBT && (
              <button
                type="button"
                onClick={() => onLaunchCBT('jss2-math-second-term-master')}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B1D3A] text-xs font-sora font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Launch TestDriller CBT</span>
              </button>
            )}
          </div>
        </div>

        {/* Weeks 1-13 Master Schedule Collapsible Table */}
        {showScheduleDrawer && (
          <div className="bg-slate-950/60 border border-blue-800/60 rounded-2xl p-4 overflow-x-auto">
            <p className="text-xs text-amber-300 font-semibold mb-2">
              Official JSS2 Second Term Scheme Overview (Weeks 5 Midterm Exam, 7 Midterm Break, and 13 Closing have no new teaching content):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
              {JSS2_SECOND_TERM_SCHEDULE_OVERVIEW.map((row) => (
                <div
                  key={row.week}
                  className={`p-2.5 rounded-xl border ${
                    row.type === 'instructional'
                      ? 'bg-[#0F274D] border-blue-700/60 text-slate-100'
                      : 'bg-slate-900/80 border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="font-mono font-bold text-amber-300">Week {row.week}: {row.topic}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{row.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructional Week Selector Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/15">
          {JSS2_SECOND_TERM_WEEKS.map((wk) => {
            const active = wk.weekNumber === activeWeek.weekNumber;
            const done = Boolean(submissions[wk.weekNumber]?.classworkResponse || submissions[wk.weekNumber]?.assignmentResponse);
            return (
              <button
                key={wk.weekNumber}
                type="button"
                onClick={() => handleSelectWeek(wk.weekNumber)}
                className={`px-3 py-2 rounded-xl text-xs font-sora font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-blue-600 text-white ring-1 ring-blue-300'
                    : 'bg-white/10 text-slate-100 hover:bg-white/20'
                }`}
              >
                <span>Wk {wk.weekNumber}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Primary Studio Workspace Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="JSS2 Mathematics workspace views">
          {[
            { id: 'presentation' as StudioTab, label: 'Interactive Course Presentation', icon: Presentation },
            { id: 'notes' as StudioTab, label: 'Course Notes & Practice Qs', icon: BookOpen },
            { id: 'classwork_assignments' as StudioTab, label: 'Classworks & Assignments Lab', icon: ClipboardCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-sora font-bold border transition cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[#0B1D3A] text-white border-[#0B1D3A] shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-amber-300' : 'text-blue-600 dark:text-blue-400'}`} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrintWeekPack}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-400 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print Week {activeWeek.weekNumber} Worksheet</span>
          </button>

          {onAssignToClass && (
            <button
              type="button"
              onClick={() => onAssignToClass(`JSS2 Math Term 2 Week ${activeWeek.weekNumber}: ${activeWeek.topic}`)}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Assign to Class</span>
            </button>
          )}
        </div>
      </div>

      {/* VIEW 1: INTERACTIVE COURSE PRESENTATION MODE */}
      {activeTab === 'presentation' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-blue-900/50 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            {/* Slide Deck Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <div className="text-xs font-mono font-bold text-blue-700 dark:text-amber-300 uppercase">
                  {activeWeek.statusLabel} · Slide {activeSlide.slideNumber} of {slides.length}
                </div>
                <h2 className="text-xl sm:text-2xl font-sora font-extrabold text-[#0B1D3A] dark:text-white mt-0.5">
                  {activeSlide.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{activeSlide.subtitle}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={slideIdx === 0}
                  onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev Slide
                </button>
                <button
                  type="button"
                  disabled={slideIdx >= slides.length - 1}
                  onClick={() => setSlideIdx((i) => Math.min(slides.length - 1, i + 1))}
                  className="px-3 py-2 rounded-xl bg-[#0B1D3A] text-white text-xs font-bold disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
                >
                  Next Slide <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Slide Progress Dots */}
            <div className="flex items-center gap-2">
              {slides.map((sl, i) => (
                <button
                  key={sl.slideNumber}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  className={`h-2.5 flex-1 rounded-lg transition cursor-pointer ${
                    i === slideIdx ? 'bg-[#0B1D3A] dark:bg-amber-400' : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300'
                  }`}
                  aria-label={`Jump to Slide ${sl.slideNumber}: ${sl.title}`}
                />
              ))}
            </div>

            {/* Educator Voice Presentation for Active Slide */}
            <EducatorVoicePresenter
              moduleName={`JSS2 Math Second Term Week ${activeWeek.weekNumber}`}
              topicTitle={`${activeSlide.title} — ${activeSlide.subtitle}`}
              overviewSpeech={activeSlide.speakerScript}
              keyPoints={activeSlide.keyPoints}
              studentName={studentName}
              compact
            />

            {/* Slide Content Bullets & Formula Highlight */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-xs font-sora font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Core Slide Takeaways
                </h3>
                <ul className="space-y-2.5">
                  {activeSlide.keyPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-100 flex items-start gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-md bg-[#0B1D3A] text-amber-300 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                {activeSlide.formulaHighlight && (
                  <div className="p-4 rounded-xl bg-[#0B1D3A] text-amber-300 font-mono text-sm font-bold">
                    Formula Focus: {activeSlide.formulaHighlight}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-3">
                {activeSlide.workedStepDemo ? (
                  <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 space-y-2.5">
                    <div className="text-xs font-sora font-bold text-[#0B1D3A] dark:text-amber-300 flex items-center gap-1.5">
                      <MonitorPlay className="w-4 h-4" aria-hidden="true" />
                      <span>Worked Demonstration</span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{activeSlide.workedStepDemo.prompt}</p>
                    <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700 dark:text-slate-200 font-mono">
                      {activeSlide.workedStepDemo.steps.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                    <div className="pt-2 border-t border-blue-200 dark:border-blue-800 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      Result: {activeSlide.workedStepDemo.answer}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                    <div className="text-xs font-sora font-bold text-[#0B1D3A] dark:text-white">Key Formulas for Week {activeWeek.weekNumber}</div>
                    <ul className="space-y-1.5 text-xs font-mono text-slate-700 dark:text-slate-300">
                      {activeWeek.keyFormulas.map((f, i) => (
                        <li key={i}>• {f}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive SVG Lab Embedded Directly Inside Presentation */}
            <InteractiveMathVisualizer week={activeWeek} />
          </div>
        </div>
      )}

      {/* VIEW 2: COURSE NOTES & PRACTICE QUESTIONS */}
      {activeTab === 'notes' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-blue-900/50 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-blue-700 dark:text-amber-300 uppercase">
                Week {activeWeek.weekNumber} Course Notes
              </span>
              <h2 className="text-2xl font-sora font-extrabold text-[#0B1D3A] dark:text-white mt-0.5">
                {activeWeek.topic}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{activeWeek.learningObjective}</p>
            </div>

            {/* Sections */}
            <div className="space-y-5">
              {activeWeek.sections.map((sec) => (
                <article
                  key={sec.id}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="text-xs font-mono font-bold text-blue-700 dark:text-amber-300 uppercase">
                    {sec.partLabel}
                  </div>
                  <h3 className="text-lg font-sora font-bold text-[#0B1D3A] dark:text-white">{sec.heading}</h3>
                  {sec.content.map((p, idx) => (
                    <p key={idx} className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 pl-4 list-disc">
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.table && (
                    <div className="overflow-x-auto pt-1">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#0B1D3A] text-white">
                            {sec.table.headers.map((h, i) => (
                              <th key={i} className="p-2.5 border border-slate-300 font-sora font-bold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, ri) => (
                            <tr key={ri} className="bg-white dark:bg-slate-950">
                              {row.map((cell, ci) => (
                                <td key={ci} className="p-2.5 border border-slate-200 dark:border-slate-800 font-mono text-slate-800 dark:text-slate-200">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {sec.workedExamples && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                      {sec.workedExamples.map((ex, i) => (
                        <div key={i} className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                          <div className="text-xs font-sora font-bold text-blue-700 dark:text-amber-300">{ex.title}</div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">{ex.problem}</div>
                          <ul className="space-y-1 text-xs font-mono text-slate-700 dark:text-slate-300">
                            {ex.steps.map((st, si) => <li key={si}>• {st}</li>)}
                          </ul>
                          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300 pt-1">
                            Answer: {ex.finalAnswer}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Interactive Practice Questions with Reveal & Quick Auto-Check */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-sora font-bold text-[#0B1D3A] dark:text-white">
                  Week {activeWeek.weekNumber} Practice Questions ({activeWeek.practiceQuestions.length})
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    const next: Record<string, boolean> = {};
                    activeWeek.practiceQuestions.forEach((pq) => {
                      next[`${activeWeek.weekNumber}-${pq.number}`] = true;
                    });
                    setRevealedAnswers((p) => ({ ...p, ...next }));
                  }}
                  className="text-xs font-bold text-blue-700 dark:text-amber-300 hover:underline cursor-pointer"
                >
                  Reveal All Answers
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeWeek.practiceQuestions.map((pq) => {
                  const key = `${activeWeek.weekNumber}-${pq.number}`;
                  const revealed = Boolean(revealedAnswers[key]);
                  const chosen = quickChoices[key];

                  return (
                    <div
                      key={key}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="text-sm font-semibold text-[#0B1D3A] dark:text-white">
                          <span className="font-mono text-blue-700 dark:text-amber-300 mr-1.5">Q{pq.number}.</span>
                          {pq.question}
                        </div>

                        {pq.quickOptions && (
                          <div className="grid grid-cols-2 gap-1.5 pt-1">
                            {pq.quickOptions.map((opt, oi) => {
                              const isPicked = chosen === oi;
                              const isCorrect = oi === (pq.correctIndex ?? 0);
                              return (
                                <button
                                  key={oi}
                                  type="button"
                                  onClick={() => {
                                    setQuickChoices((p) => ({ ...p, [key]: oi }));
                                    setRevealedAnswers((p) => ({ ...p, [key]: true }));
                                  }}
                                  className={`text-left px-2.5 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                                    isPicked
                                      ? isCorrect
                                        ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-950 dark:text-emerald-100 font-bold'
                                        : 'bg-rose-100 dark:bg-rose-950 border-rose-500 text-rose-950 dark:text-rose-100 font-bold'
                                      : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setRevealedAnswers((p) => ({ ...p, [key]: !p[key] }))}
                          className="text-xs font-bold text-[#0B1D3A] dark:text-amber-300 inline-flex items-center gap-1 cursor-pointer"
                        >
                          {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>{revealed ? 'Hide Solution' : 'Check Answer'}</span>
                        </button>
                        {revealed && (
                          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 text-right">
                            {pq.answer}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: CLASSWORKS & ASSIGNMENTS LAB */}
      {activeTab === 'classwork_assignments' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Classwork Box */}
            <div className="bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-blue-900/50 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono font-bold text-blue-700 dark:text-amber-300 uppercase">
                    In-Class Practice · {activeWeek.classwork.durationMinutes} Mins
                  </span>
                  <h3 className="text-lg font-sora font-extrabold text-[#0B1D3A] dark:text-white mt-0.5">
                    {activeWeek.classwork.title}
                  </h3>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{activeWeek.classwork.instructions}</p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                {activeWeek.classwork.tasks.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ol>

              <label className="block space-y-1.5 text-xs">
                <span className="font-bold text-[#0B1D3A] dark:text-white">Your Classwork Solutions</span>
                <textarea
                  rows={4}
                  value={classworkDraft}
                  onChange={(e) => setClassworkDraft(e.target.value)}
                  placeholder="Write your step-by-step classwork answers here..."
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>

            {/* Assignment Box */}
            <div className="bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-blue-900/50 rounded-3xl p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300 uppercase">
                    Take-Home Assignment · Due {activeWeek.assignment.dueLabel} · {activeWeek.assignment.maxScore} Marks
                  </span>
                  <h3 className="text-lg font-sora font-extrabold text-[#0B1D3A] dark:text-white mt-0.5">
                    {activeWeek.assignment.title}
                  </h3>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{activeWeek.assignment.instructions}</p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                {activeWeek.assignment.prompts.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ol>

              <label className="block space-y-1.5 text-xs">
                <span className="font-bold text-[#0B1D3A] dark:text-white">Your Assignment Submission</span>
                <textarea
                  rows={4}
                  value={assignmentDraft}
                  onChange={(e) => setAssignmentDraft(e.target.value)}
                  placeholder="Write your assignment working and final answers here..."
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-3 text-sm text-slate-900 dark:text-slate-100"
                />
              </label>
            </div>
          </div>

          {/* Submit + AI Step Helper Bar */}
          <div className="bg-white dark:bg-[#0F1E36] border border-slate-200 dark:border-blue-900/50 rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSaveSubmission}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1D3A] hover:bg-blue-950 text-white text-xs font-sora font-bold cursor-pointer inline-flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span>Save &amp; Submit Week {activeWeek.weekNumber} Work</span>
                </button>

                <button
                  type="button"
                  onClick={handleAskAITutor}
                  disabled={aiLoading}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-sora font-bold cursor-pointer inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span>{aiLoading ? 'Generating Step Guide...' : 'Get AI Step-by-Step Guide'}</span>
                </button>
              </div>

              {onLaunchCBT && (
                <button
                  type="button"
                  onClick={() => onLaunchCBT('jss2-math-second-term-master')}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-blue-700 text-xs font-bold text-[#0B1D3A] dark:text-amber-300 hover:bg-slate-50 dark:hover:bg-blue-950/60 cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>Take JSS2 Second Term TestDriller CBT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {submissionNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 text-xs font-bold text-emerald-800 dark:text-emerald-200">
                {submissionNotice}
              </div>
            )}

            {submissions[activeWeek.weekNumber] && (
              <div className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <RotateCcw className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>Last saved locally: {submissions[activeWeek.weekNumber].submittedAt}</span>
              </div>
            )}

            {aiBreakdown && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="text-sm text-slate-800 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                  {aiBreakdown}
                </div>
                <AITransparencyPanel
                  contextKey={`jss2-math-t2-w${activeWeek.weekNumber}`}
                  sourceFeature="AI Study Tutor"
                  subject="JSS2 Mathematics (Second Term)"
                  promptSummary={`Week ${activeWeek.weekNumber}: ${activeWeek.topic}`}
                  aiResponse={aiBreakdown}
                  methodology="Structured into equation setup, operation reversal/conversion rules, and answer verification using the JSS2 Second Term Scheme."
                  groundingSources={[
                    'JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md',
                    `Week ${activeWeek.weekNumber}: ${activeWeek.topic}`,
                  ]}
                  createdByUser={studentName}
                  compact
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
