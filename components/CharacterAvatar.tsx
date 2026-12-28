'use client';

import { useState } from 'react';
import { ROLE_META, type RoleId } from '@/lib/agent-persona';

export type CharacterVisualState =
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'speaking';

export function CharacterAvatar({
  role,
  size = 'md',
  state = 'idle',
  className = '',
}: {
  role: RoleId;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  state?: CharacterVisualState;
  className?: string;
}) {
  const meta = ROLE_META[role];
  const [imgError, setImgError] = useState(false);

  const dims = {
    sm: 'h-10 w-10 text-sm',
    md: 'h-16 w-16 text-lg',
    lg: 'h-28 w-28 text-3xl',
    xl: 'h-48 w-48 text-5xl sm:h-56 sm:w-56',
  }[size];

  const isSpeaking = state === 'speaking';
  const isListening = state === 'listening';
  const isThinking = state === 'thinking';

  const ringColor = isSpeaking
    ? 'border-primary ring-4 ring-primary/35 shadow-[0_0_40px_hsl(var(--primary)/0.38)]'
    : isListening
      ? 'border-emerald-400 ring-4 ring-emerald-400/25 shadow-[0_0_28px_rgba(52,211,153,0.28)]'
      : isThinking
        ? 'border-accent ring-4 ring-accent/30 shadow-[0_0_28px_hsl(var(--accent)/0.28)]'
        : 'border-border shadow-md';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Animated pulse rings when talking/listening */}
      {isSpeaking && (
        <>
          <span
            aria-hidden="true"
            className="animate-speak-ring absolute inset-0 rounded-full border-2 border-primary/70"
          />
          <span
            aria-hidden="true"
            className="animate-speak-ring absolute inset-0 rounded-full border-2 border-accent/50"
            style={{ animationDelay: '0.55s' }}
          />
        </>
      )}

      {isListening && (
        <span
          aria-hidden="true"
          className="absolute -inset-2 rounded-full border border-primary/35 animate-pulse"
        />
      )}

      <div
        className={`relative overflow-hidden rounded-full border-2 bg-gradient-to-br from-primary/25 to-accent/20 transition-all duration-300 ${dims} ${ringColor} ${
          isSpeaking ? 'animate-speak-bob' : size === 'xl' ? 'animate-char-float' : ''
        }`}
      >
        {!imgError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={meta.avatar}
            alt={`${meta.name} (${meta.hindiName}) — ${meta.roleTitle}`}
            className="h-full w-full object-cover object-top"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary to-primary/70 font-bold text-primary-foreground">
            {meta.initials}
          </div>
        )}
      </div>
    </div>
  );
}
