'use client';

import { useState } from 'react';
import { Check, Landmark, ShieldCheck, Sparkles, Volume2 } from 'lucide-react';
import { ROLE_IDS, ROLE_META, type RoleId } from '@/lib/agent-persona';

export function RoleIcon({
  role,
  className = 'h-5 w-5',
}: {
  role: RoleId;
  className?: string;
}) {
  if (role === 'raju') return <ShieldCheck className={className} />;
  if (role === 'gauri') return <Sparkles className={className} />;
  return <Landmark className={className} />;
}

function CharacterCardImage({ role }: { role: RoleId }) {
  const meta = ROLE_META[role];
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${meta.accentClass} text-4xl font-bold text-primary`}
      >
        {meta.initials}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={meta.avatar}
      alt={`${meta.name} (${meta.hindiName})`}
      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  );
}

export function RoleSwitcher({
  value,
  onChange,
  disabled = false,
}: {
  value: RoleId;
  onChange: (role: RoleId) => void;
  disabled?: boolean;
}) {
  return (
    <div
      className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
      role="radiogroup"
      aria-label="Choose a Marudhar Bank character to talk with in Marwadi"
    >
      {ROLE_IDS.map((roleId) => {
        const meta = ROLE_META[roleId];
        const isActive = value === roleId;
        return (
          <button
            key={roleId}
            type="button"
            role="radio"
            aria-checked={isActive}
            disabled={disabled}
            onClick={() => onChange(roleId)}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${
              isActive
                ? 'border-primary bg-card shadow-[0_12px_30px_hsl(var(--primary)/0.2)] ring-2 ring-primary/40 -translate-y-0.5'
                : 'border-border bg-card/80 hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-md'
            }`}
          >
            {/* Portrait area */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <CharacterCardImage role={roleId} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

              {/* Selected pill */}
              <div className="absolute right-2.5 top-2.5">
                {isActive ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow">
                    <Check className="h-3 w-3" />
                    Selected
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur">
                    <Volume2 className="h-3 w-3" />
                    {meta.voice}
                  </span>
                )}
              </div>

              {/* Name overlay */}
              <div className="absolute bottom-2.5 left-3 right-3">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-base font-bold text-white drop-shadow">
                    {meta.name}
                  </p>
                  <span className="shrink-0 rounded-full bg-accent/90 px-2 py-0.5 text-[10px] font-semibold text-black">
                    {meta.hindiName}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-white/85">
                  {meta.roleTitle}
                </p>
              </div>
            </div>

            {/* Specialty footer */}
            <div className="flex flex-1 flex-col justify-between gap-1.5 p-3">
              <p className="text-xs font-semibold text-primary">
                {meta.specialty}
              </p>
              <p className="text-[11px] leading-4 text-muted-foreground">
                {meta.tagline}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
