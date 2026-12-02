import { useState } from 'react';
import {
  Activity,
  Camera,
  CheckCircle2,
  Clock,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const QUALITYOPS_PHASES = [
  {
    phase: 'Phase 01',
    title: 'Tenant Pre-Processing & Ingestion',
    steps: ['Step 1: Entra ID Auth & Tenant Config', 'Step 2: SqlBulkCopy Staging Sync'],
    duration: '1h 45m',
    status: 'Validated across 10 client schemas',
  },
  {
    phase: 'Phase 02',
    title: '32 HEDIS Measure Execution',
    steps: ['Step 3: C# Worker Measure Engine', 'Step 4: Stored Procedure Aggregation'],
    duration: '5h 10m',
    status: '570,000+ patients processed',
  },
  {
    phase: 'Phase 03',
    title: 'NCQA Audit & Results Delivery',
    steps: ['Step 5: Compliance Gate & Report Dispatch'],
    duration: '1h 35m',
    status: 'Zero manual intervention required',
  },
];

export function QualityOpsPreview() {
  const [activePhase, setActivePhase] = useState(0);
  const [workerRunning, setWorkerRunning] = useState(true);

  const current = QUALITYOPS_PHASES[activePhase];

  return (
    <div className="rounded-xl border border-border bg-card/90 p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'h-2.5 w-2.5 rounded-full',
              workerRunning ? 'animate-pulse bg-emerald-500' : 'bg-amber-500',
            )}
          />
          <span className="font-mono text-xs font-medium text-foreground">
            QualityOps Control Plane
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            <Activity className="h-3 w-3 text-primary" />
            Poll: 5s
          </span>
          <button
            type="button"
            onClick={() => setWorkerRunning((v) => !v)}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
          >
            {workerRunning ? (
              <>
                <Pause className="h-3 w-3" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3" /> Resume
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-1.5">
        {QUALITYOPS_PHASES.map((item, idx) => (
          <button
            key={item.phase}
            type="button"
            onClick={() => setActivePhase(idx)}
            className={cn(
              'rounded-lg border px-2.5 py-2 text-left transition-all',
              activePhase === idx
                ? 'border-primary/70 bg-primary/10 text-foreground'
                : 'border-border/70 bg-muted/30 text-muted-foreground hover:border-border hover:text-foreground',
            )}
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-primary">
              {item.phase}
            </div>
            <div className="mt-0.5 truncate text-xs font-medium">{item.duration}</div>
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border/80 bg-muted/30 p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-foreground">{current.title}</span>
          <span className="font-mono text-[11px] text-primary">{current.duration}</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {current.steps.map((step) => (
            <div
              key={step}
              className="flex items-center gap-2 rounded bg-background/80 px-2.5 py-1.5 font-mono text-[11px] text-foreground"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span>{step}</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
          <span>{current.status}</span>
          <span>{workerRunning ? 'Heartbeat: OK' : 'Paused by Operator'}</span>
        </div>
      </div>
    </div>
  );
}

const STABILITY_TENANTS = [
  { name: 'Tenant-01 · Plan Alpha', ui: 'Pass', api: 'Pass', sql: 'Pass', time: '3m 48s' },
  { name: 'Tenant-02 · Plan Beta', ui: 'Pass', api: 'Pass', sql: 'Pass', time: '4m 05s' },
  { name: 'Tenant-03 · Plan Gamma', ui: 'Captured', api: 'Pass', sql: 'Pass', time: '4m 19s' },
  { name: 'Tenant-04 · Plan Delta', ui: 'Pass', api: 'Pass', sql: 'Pass', time: '3m 54s' },
];

export function StabilityPreview() {
  const [selectedIdx, setSelectedIdx] = useState(2);
  const tenant = STABILITY_TENANTS[selectedIdx];

  return (
    <div className="rounded-xl border border-border bg-card/90 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          <span>Playwright + PyTest Daily Gate</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-primary">
          <Clock className="h-3 w-3" />
          -60% QA Time
        </span>
      </div>

      <div className="space-y-1.5">
        {STABILITY_TENANTS.map((row, idx) => (
          <button
            key={row.name}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={cn(
              'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left font-mono text-xs transition-colors',
              selectedIdx === idx
                ? 'border-accent/60 bg-accent/10 text-foreground'
                : 'border-border/70 bg-muted/25 text-muted-foreground hover:text-foreground',
            )}
          >
            <span className="truncate font-medium">{row.name}</span>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'rounded px-1.5 py-0.5 text-[10px]',
                  row.ui === 'Captured'
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'bg-emerald-500/15 text-emerald-400',
                )}
              >
                UI: {row.ui}
              </span>
              <span className="text-[11px] tabular-nums text-muted-foreground">{row.time}</span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg border border-border/80 bg-muted/30 px-3 py-2 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Camera className="h-3.5 w-3.5 text-accent" />
          <span>
            {tenant.ui === 'Captured'
              ? 'Regression caught pre-prod · selector screenshot saved'
              : `Login, menu, API & MS-SQL checks passed (${tenant.time})`}
          </span>
        </div>
      </div>
    </div>
  );
}

const RBAC_ROLES = [
  {
    role: 'Care Coordinator',
    permissions: [
      { label: 'Bulk Patient Assignment', allowed: true },
      { label: 'Associate Clinical Docs', allowed: true },
      { label: 'Reversible Task Action', allowed: true },
      { label: 'Admin Audit Override', allowed: false },
    ],
    auditEntry: 'TASK #4821 assigned to Care Team · Reversible · Logged by RBAC Guard',
  },
  {
    role: 'Compliance Auditor',
    permissions: [
      { label: 'Bulk Patient Assignment', allowed: false },
      { label: 'Associate Clinical Docs', allowed: true },
      { label: 'Reversible Task Action', allowed: false },
      { label: 'Full Real-Time Audit Trail', allowed: true },
    ],
    auditEntry: 'AUDIT-EXPORT verified · HIPAA read-only scope enforced',
  },
  {
    role: 'Tenant Admin',
    permissions: [
      { label: 'Bulk Patient Assignment', allowed: true },
      { label: 'Associate Clinical Docs', allowed: true },
      { label: 'Reversible Task Action', allowed: true },
      { label: 'Role Policy Customization', allowed: true },
    ],
    auditEntry: 'POLICY UPDATE · Custom user-type permissions persisted to SQL Server',
  },
];

export function ScratchpadPreview() {
  const [roleIdx, setRoleIdx] = useState(0);
  const current = RBAC_ROLES[roleIdx];

  return (
    <div className="rounded-xl border border-border bg-card/90 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          <span>RBAC Permission Matrix</span>
        </div>
        <span className="font-mono text-[11px] text-primary">+40% Security</span>
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {RBAC_ROLES.map((item, idx) => (
          <button
            key={item.role}
            type="button"
            onClick={() => setRoleIdx(idx)}
            className={cn(
              'rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors',
              roleIdx === idx
                ? 'border-primary/70 bg-primary/10 font-semibold text-primary'
                : 'border-border bg-muted/30 text-muted-foreground hover:text-foreground',
            )}
          >
            {item.role}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {current.permissions.map((perm) => (
          <div
            key={perm.label}
            className={cn(
              'flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px]',
              perm.allowed
                ? 'border-primary/30 bg-primary/5 text-foreground'
                : 'border-border/60 bg-muted/20 text-muted-foreground opacity-70',
            )}
          >
            {perm.allowed ? (
              <CheckCircle2 className="h-3 w-3 shrink-0 text-primary" />
            ) : (
              <Lock className="h-3 w-3 shrink-0 text-muted-foreground" />
            )}
            <span className="truncate">{perm.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-lg border border-border/80 bg-muted/30 px-3 py-2 font-mono text-[11px] text-muted-foreground">
        {current.auditEntry}
      </div>
    </div>
  );
}
