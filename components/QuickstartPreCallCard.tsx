'use client';

import { useState } from 'react';
import {
  Briefcase,
  FileCheck2,
  Landmark,
  Loader2,
  Lock,
  PhoneCall,
  PiggyBank,
  ShieldCheck,
  Volume2,
  Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BankToolsPanel } from './BankToolsPanel';
import { CharacterAvatar } from './CharacterAvatar';
import { ModelSelect } from './ModelSelect';
import { RoleSwitcher } from './RoleSwitcher';
import { ThinkingLevelChoice } from './ThinkingLevelChoice';
import { ROLE_META, type RoleId } from '@/lib/agent-persona';
import {
  MODEL_OPTIONS,
  supportsThinkingLevel,
  type SupportedModel,
  type ThinkingLevel,
} from '@/lib/gemini-live-models';

type QuickstartPreCallCardProps = {
  isLoading: boolean;
  error: string | null;
  onStartConversation: () => void;
  model: SupportedModel;
  onModelChange: (model: SupportedModel) => void;
  thinkingLevel: ThinkingLevel | undefined;
  onThinkingLevelChange: (level: ThinkingLevel | undefined) => void;
  role: RoleId;
  onRoleChange: (role: RoleId) => void;
};

const TOPIC_ICONS = [Wallet, Briefcase, PiggyBank, FileCheck2] as const;

export function QuickstartPreCallCard({
  isLoading,
  error,
  onStartConversation,
  model,
  onModelChange,
  thinkingLevel,
  onThinkingLevelChange,
  role,
  onRoleChange,
}: QuickstartPreCallCardProps) {
  const meta = ROLE_META[role];
  const [selectedTopicId, setSelectedTopicId] = useState<string>(meta.topics[0].id);
  const activeTopic =
    meta.topics.find((t) => t.id === selectedTopicId) ?? meta.topics[0];

  const handleRoleChange = (nextRole: RoleId) => {
    onRoleChange(nextRole);
    setSelectedTopicId(ROLE_META[nextRole].topics[0].id);
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl animate-fade-up flex-col gap-6 px-4 py-6 pb-20 text-left md:py-8">
      {/* Top bank brand strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                Marudhar Bank
              </h1>
              <span className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent-foreground dark:text-accent">
                मारुधर बैंक
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Choose a bank officer character &amp; talk in Marwadi about accounts &amp; policies
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Jodhpur Branch · 4 Officers Online
        </div>
      </div>

      {/* Step 1: Character portrait selection gallery */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Step 1 · Select your character
            </p>
            <h2 className="text-xl font-semibold text-foreground">
              Who would you like to talk with today?
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Each character speaks Marwadi with their own voice &amp; specialty
          </p>
        </div>

        <RoleSwitcher value={role} onChange={handleRoleChange} disabled={isLoading} />
      </section>

      {/* Step 2: Selected character spotlight + voice call console */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Character spotlight with avatar + speech bubble + topics */}
        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card/90 p-5 shadow-sm backdrop-blur sm:p-6 lg:col-span-7">
          <div>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CharacterAvatar role={role} size="lg" state="idle" className="shrink-0" />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {meta.badgeText}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    <Volume2 className="h-3 w-3" />
                    {meta.voiceLabel} ({meta.voice})
                  </span>
                </div>

                <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
                  {meta.name}{' '}
                  <span className="text-base font-medium text-muted-foreground">
                    ({meta.hindiName})
                  </span>
                </h3>

                {/* Speech bubble greeting */}
                <div className="relative mt-2.5 rounded-2xl rounded-tl-sm border border-accent/40 bg-accent/10 px-4 py-3 text-sm leading-relaxed text-foreground">
                  “{meta.greeting}”
                </div>
              </div>
            </div>

            {/* Interactive topic cards */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {meta.topics.map((topic, index) => {
                const Icon = TOPIC_ICONS[index % TOPIC_ICONS.length];
                const isActive = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all ${
                      isActive
                        ? 'border-primary bg-primary/10 shadow-sm'
                        : 'border-border bg-background/60 hover:border-primary/40 hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          isActive
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {topic.hindi}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-semibold text-foreground">
                      {topic.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                      {topic.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-primary/35 bg-primary/5 px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Try asking {meta.name} · {activeTopic.title}
            </p>
            <p className="mt-1 text-sm font-medium text-foreground">
              “{activeTopic.sample}”
            </p>
          </div>
        </section>

        {/* Right: Step 2 Voice call console */}
        <section className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-md sm:p-6 lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Step 2 · Start your voice call
            </p>
            <h3 className="mt-1 text-lg font-bold text-foreground">
              Talk with {meta.name} in Marwadi
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Allow microphone access when prompted. {meta.name} listens in Marwadi, Hindi, or English and replies in easy Marwadi.
            </p>

            <ModelSelect
              label="Voice Model"
              options={MODEL_OPTIONS}
              value={model}
              onChange={onModelChange}
              disabled={isLoading}
            />

            {supportsThinkingLevel(model) && (
              <ThinkingLevelChoice
                thinkingLevel={thinkingLevel}
                onThinkingLevelChange={onThinkingLevelChange}
                disabled={isLoading}
              />
            )}

            <Button
              onClick={onStartConversation}
              disabled={isLoading}
              className="mt-6 h-12 w-full gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-md transition hover:opacity-90"
              aria-label={
                isLoading
                  ? `Connecting to ${meta.name}`
                  : `Talk to ${meta.name} in Marwadi`
              }
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Calling {meta.name}...
                </>
              ) : (
                <>
                  <PhoneCall className="h-4 w-4" />
                  Call {meta.name} in Marwadi
                </>
              )}
            </Button>

            {error && (
              <p className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                {error}
              </p>
            )}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <p>
              <strong className="font-semibold text-foreground">
                {meta.safetyNoteTitle}
              </strong>{' '}
              {meta.safetyNoteBody}
            </p>
          </div>
        </section>
      </div>

      {/* Interactive banking reference tools (default tab adapts to selected character) */}
      <BankToolsPanel key={role} initialTab={meta.defaultToolTab} />
    </div>
  );
}
