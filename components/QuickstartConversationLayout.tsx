'use client';

import { useState, type ReactNode } from 'react';
import { Calculator, Lock, PhoneOff, Volume2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROLE_META, type RoleId } from '@/lib/agent-persona';
import { BankToolsPanel } from './BankToolsPanel';
import { CharacterAvatar, type CharacterVisualState } from './CharacterAvatar';
import { RoleIcon } from './RoleSwitcher';

type QuickstartConversationLayoutProps = {
  role: RoleId;
  visualState: CharacterVisualState;
  latestSpeech: string;
  statusPanel: ReactNode;
  pipelineMetrics: ReactNode;
  transcriptPanel: ReactNode;
  visualizer: ReactNode;
  controls: ReactNode;
  onEndConversation: () => void;
};

const STATE_LABEL: Record<CharacterVisualState, string> = {
  speaking: 'Speaking...',
  listening: 'Listening to you',
  thinking: 'Thinking...',
  idle: 'Connected & ready',
};

export function QuickstartConversationLayout({
  role,
  visualState,
  latestSpeech,
  statusPanel,
  pipelineMetrics,
  transcriptPanel,
  visualizer,
  controls,
  onEndConversation,
}: QuickstartConversationLayoutProps) {
  const meta = ROLE_META[role];
  const [showTools, setShowTools] = useState(false);

  return (
    <div className="relative flex min-h-0 flex-1 flex-col text-left">
      {/* Header bar */}
      <header className="flex shrink-0 flex-col gap-3 border-b border-border bg-card/85 px-4 py-3 backdrop-blur-md md:h-[76px] md:flex-row md:items-center md:justify-between md:px-6 md:py-0">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <RoleIcon role={role} className="h-5 w-5" />
          </div>
          <div className="flex min-w-0 flex-col justify-center gap-1">
            <div className="flex items-center gap-2">
              <span className="truncate text-base font-bold leading-none tracking-[-0.02em] text-foreground md:text-lg">
                {meta.brand}
              </span>
              <span className="hidden rounded-full border border-accent/40 bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent-foreground dark:text-accent sm:inline-flex">
                {meta.deskLabel}
              </span>
            </div>
            {pipelineMetrics}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 md:pr-1">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 rounded-lg border-primary/40 bg-primary/10 px-3 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => setShowTools((open) => !open)}
            aria-expanded={showTools}
          >
            <Calculator className="h-3.5 w-3.5" />
            {showTools ? 'Hide Tools' : 'Bank Tools'}
          </Button>
          {statusPanel}
          <Button
            variant="destructive"
            size="sm"
            className="h-8 gap-1.5 rounded-lg border border-destructive/60 bg-destructive/10 px-3 text-xs font-semibold text-destructive hover:bg-destructive hover:text-destructive-foreground"
            onClick={onEndConversation}
            aria-label={`End call with ${meta.name}`}
            title="End call"
          >
            <PhoneOff className="h-3.5 w-3.5" />
            End Call
          </Button>
        </div>
      </header>

      {/* Main call workspace */}
      <div className="flex min-h-0 w-full flex-1 flex-col gap-4 px-4 pb-14 pt-4 md:px-6 lg:flex-row lg:gap-5">
        {/* Left: Live transcript */}
        <aside className="order-2 h-64 min-h-0 w-full shrink-0 lg:order-1 lg:h-full lg:w-[24rem]">
          {transcriptPanel}
        </aside>

        {/* Center/Right: Living Character Call Stage */}
        <main className="order-1 flex min-h-0 flex-1 flex-col overflow-y-auto rounded-2xl border border-border bg-card/65 px-4 py-4 shadow-sm backdrop-blur lg:order-2 lg:px-6 lg:py-5">
          {/* Top officer bar */}
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                <span
                  className={`h-2 w-2 rounded-full ${
                    visualState === 'speaking'
                      ? 'animate-ping bg-primary'
                      : visualState === 'listening'
                        ? 'bg-emerald-400'
                        : visualState === 'thinking'
                          ? 'animate-pulse bg-accent'
                          : 'bg-muted-foreground'
                  }`}
                />
                {STATE_LABEL[visualState]}
              </span>
              <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:inline-flex">
                <Volume2 className="h-3.5 w-3.5" />
                {meta.voice}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/70 px-2.5 py-1 text-[11px] text-muted-foreground">
              <Lock className="h-3 w-3 text-primary" />
              Never share OTP, PIN, or CVV
            </div>
          </div>

          {/* Character portrait + live speech bubble + waveform */}
          <div className="flex min-h-[18rem] flex-1 flex-col items-center justify-center gap-4 py-4">
            <CharacterAvatar role={role} size="xl" state={visualState} />

            <div className="text-center">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {meta.name}{' '}
                <span className="text-base font-medium text-muted-foreground">
                  ({meta.hindiName})
                </span>
              </h2>
              <p className="text-xs font-medium text-primary">
                {meta.roleTitle} · {meta.specialty}
              </p>
            </div>

            {/* Live speech bubble */}
            <div className="w-full max-w-xl rounded-2xl border border-accent/40 bg-accent/10 px-4 py-3 text-center text-sm leading-relaxed text-foreground shadow-sm">
              “{latestSpeech || meta.greeting}”
            </div>

            {/* Compact live audio waveform */}
            <div className="flex h-16 w-full max-w-md items-center justify-center overflow-hidden">
              {visualizer}
            </div>
          </div>

          {/* Helpful Marwadi phrase chips */}
          <div className="mb-3 hidden shrink-0 flex-wrap items-center justify-center gap-2 sm:flex">
            {meta.quickPrompts.map((prompt) => (
              <span
                key={prompt}
                className="rounded-full border border-border bg-background/80 px-3 py-1 text-[11px] text-muted-foreground"
              >
                “{prompt}”
              </span>
            ))}
          </div>

          {/* Mic & selector controls dock */}
          <div className="shrink-0">{controls}</div>
        </main>
      </div>

      {/* Slide-over Banking Tools drawer */}
      {showTools && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
          onClick={() => setShowTools(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Banking Tools"
        >
          <div
            className="flex h-full w-full max-w-2xl flex-col gap-3 overflow-y-auto border-l border-border bg-background p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-foreground">
                Marudhar Bank · Quick Reference
              </h2>
              <button
                type="button"
                onClick={() => setShowTools(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground hover:text-foreground"
                aria-label="Close banking tools"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <BankToolsPanel compact initialTab={meta.defaultToolTab} />
          </div>
        </div>
      )}
    </div>
  );
}
