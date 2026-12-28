'use client';

import { useMemo, useState } from 'react';
import {
  Calculator,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardCheck,
  Info,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';

type ToolTab = 'calculator' | 'kyc' | 'policies';
type DepositType = 'fd' | 'rd';

const KYC_ITEMS = [
  {
    id: 'aadhaar',
    title: 'Aadhaar Card (आधार कार्ड)',
    detail: 'Identity & address proof (original + photocopy).',
  },
  {
    id: 'pan',
    title: 'PAN Card or Form 60 (पैन कार्ड)',
    detail: 'Required for opening deposit accounts & tax compliance.',
  },
  {
    id: 'photo',
    title: '2 Passport-Size Photos (फोटो)',
    detail: 'Recent colour photographs for the branch passbook/form.',
  },
  {
    id: 'address',
    title: 'Address Proof (पता प्रमाण)',
    detail: 'Electricity/water bill, ration card, or voter ID if Aadhaar differs.',
  },
  {
    id: 'nominee',
    title: 'Nominee Details (नॉमिनी जानकारी)',
    detail: 'Full name, relation & age of family nominee for easy claim.',
  },
] as const;

const POLICY_ITEMS = [
  {
    id: 'accounts',
    title: 'Savings vs Current Account (बचत बनाम चालू खाता)',
    body: 'Savings accounts are designed for individuals and families to keep daily savings and withdraw anytime. Current accounts are meant for shops, traders, and businesses with frequent daily transactions.',
    marwadiPrompt: 'म्हाने बचत खाता अर चालू खाता रो फर्क बताओ।',
  },
  {
    id: 'min-balance',
    title: 'Minimum Balance & Charges (न्यूनतम बैलेंस नियम)',
    body: 'Regular accounts may require a monthly average minimum balance depending on branch type (rural, semi-urban, or urban). Zero-balance basic savings accounts are also available—confirm exact rules at your branch.',
    marwadiPrompt: 'खाता में कम सूं कम कितना रुपया राखणा पड़ै?',
  },
  {
    id: 'nomination',
    title: 'Nomination Policy (नॉमिनेशन नियम)',
    body: 'Adding a nominee helps your family claim funds smoothly without lengthy legal steps. You can add or update a nominee anytime at the branch or via official banking channels.',
    marwadiPrompt: 'नॉमिनेशन करावणो क्यूं जरूरी है?',
  },
  {
    id: 'safety',
    title: 'UPI, ATM & OTP Safety (सुरक्षा नियम)',
    body: 'Bank staff never call to ask for your OTP, ATM PIN, CVV, password, or remote-access apps. If you suspect fraud or lose your card, immediately freeze the card via official bank helpline.',
    marwadiPrompt: 'ओटीपी अर यूपीआई सुरक्षा बारे में बताओ।',
  },
  {
    id: 'services',
    title: 'Cheque Book, Locker & Passbook (सुविधावां)',
    body: 'Request passbook updates, cheque books, debit cards, or locker availability directly at the Jodhpur branch desk. Locker allotment and fees depend on branch availability.',
    marwadiPrompt: 'चैक बुक अर लॉकर कीकर मिलसी?',
  },
] as const;

function formatINR(value: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function BankToolsPanel({
  compact = false,
  initialTab = 'calculator',
}: {
  compact?: boolean;
  initialTab?: ToolTab;
}) {
  const [activeTab, setActiveTab] = useState<ToolTab>(initialTab);
  const [depositType, setDepositType] = useState<DepositType>('fd');
  const [amount, setAmount] = useState<number>(50000);
  const [rate, setRate] = useState<number>(6.75);
  const [months, setMonths] = useState<number>(24);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [openPolicy, setOpenPolicy] = useState<string>(POLICY_ITEMS[0].id);

  const calc = useMemo(() => {
    const years = months / 12;
    const r = rate / 100;
    if (depositType === 'fd') {
      // Standard Indian bank FD quarterly compounding: A = P * (1 + r/4)^(4*t)
      const maturity = amount * Math.pow(1 + r / 4, 4 * years);
      return {
        invested: amount,
        interest: Math.max(0, maturity - amount),
        maturity,
      };
    }
    // RD compounded quarterly over each monthly installment
    const invested = amount * months;
    let maturity = 0;
    for (let i = 0; i < months; i++) {
      const remYears = (months - i) / 12;
      maturity += amount * Math.pow(1 + r / 4, 4 * remYears);
    }
    return {
      invested,
      interest: Math.max(0, maturity - invested),
      maturity,
    };
  }, [amount, depositType, months, rate]);

  const checkedCount = KYC_ITEMS.filter((item) => checkedDocs[item.id]).length;
  const kycProgress = Math.round((checkedCount / KYC_ITEMS.length) * 100);

  const toggleDepositType = (next: DepositType) => {
    setDepositType(next);
    setAmount(next === 'fd' ? 50000 : 2000);
  };

  return (
    <section
      className={`rounded-2xl border border-border bg-card/90 shadow-sm backdrop-blur ${
        compact ? 'p-4' : 'p-5 md:p-6'
      }`}
      aria-label="Banking tools and policy explorer"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Banking Desk Tools
          </h3>
          <p className="text-xs text-muted-foreground">
            Explore estimates, document checklist &amp; policies while talking to your officer
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-muted/60 p-1">
          {[
            { id: 'calculator' as const, label: 'FD / RD Calc', icon: Calculator },
            { id: 'kyc' as const, label: 'KYC Checklist', icon: ClipboardCheck },
            { id: 'policies' as const, label: 'Policies', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: FD / RD Calculator */}
      {activeTab === 'calculator' && (
        <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="inline-flex w-fit rounded-lg border border-border bg-muted/60 p-1">
              {(['fd', 'rd'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => toggleDepositType(type)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    depositType === type
                      ? 'bg-card text-primary shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {type === 'fd' ? 'Fixed Deposit (FD)' : 'Recurring Deposit (RD)'}
                </button>
              ))}
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="bank-amount" className="font-medium text-foreground">
                  {depositType === 'fd' ? 'Deposit Amount' : 'Monthly Installment'}
                </label>
                <span className="font-semibold text-primary">{formatINR(amount)}</span>
              </div>
              <input
                id="bank-amount"
                type="range"
                min={depositType === 'fd' ? 5000 : 500}
                max={depositType === 'fd' ? 1000000 : 50000}
                step={depositType === 'fd' ? 5000 : 500}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="step-slider mt-2 w-full"
                style={{
                  ['--slider-fill' as string]: `${
                    ((amount - (depositType === 'fd' ? 5000 : 500)) /
                      ((depositType === 'fd' ? 1000000 : 50000) -
                        (depositType === 'fd' ? 5000 : 500))) *
                    100
                  }%`,
                }}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="bank-rate" className="font-medium text-foreground">
                    Illustrative Rate (p.a.)
                  </label>
                  <span className="font-semibold text-primary">{rate.toFixed(2)}%</span>
                </div>
                <input
                  id="bank-rate"
                  type="range"
                  min={3}
                  max={9}
                  step={0.25}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="step-slider mt-2 w-full"
                  style={{
                    ['--slider-fill' as string]: `${((rate - 3) / 6) * 100}%`,
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="bank-tenure" className="font-medium text-foreground">
                    Tenure
                  </label>
                  <span className="font-semibold text-primary">
                    {months} mo ({(months / 12).toFixed(1)} yr)
                  </span>
                </div>
                <input
                  id="bank-tenure"
                  type="range"
                  min={6}
                  max={120}
                  step={6}
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="step-slider mt-2 w-full"
                  style={{
                    ['--slider-fill' as string]: `${((months - 6) / 114) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 p-4 lg:col-span-5">
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Invested</span>
                <span className="font-semibold text-foreground">{formatINR(calc.invested)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Est. Interest</span>
                <span className="font-semibold text-primary">+{formatINR(calc.interest)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-primary/20 pt-2.5">
                <span className="font-semibold text-foreground">Est. Maturity</span>
                <span className="text-lg font-bold text-primary">
                  {formatINR(calc.maturity)}
                </span>
              </div>
            </div>
            <p className="flex items-start gap-1.5 text-[11px] leading-4 text-muted-foreground">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              Indicative estimate only (quarterly compounding). Confirm exact live rates with the branch manager.
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: KYC Checklist */}
      {activeTab === 'kyc' && (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-foreground">
                Readiness: {checkedCount} / {KYC_ITEMS.length} documents
              </span>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                {kycProgress}%
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCheckedDocs({})}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{ width: `${kycProgress}%` }}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {KYC_ITEMS.map((item) => {
              const checked = Boolean(checkedDocs[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setCheckedDocs((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                    checked
                      ? 'border-primary/60 bg-primary/10'
                      : 'border-border bg-background/60 hover:border-primary/35'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-foreground">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-4 text-muted-foreground">
                      {item.detail}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Policy Explorer */}
      {activeTab === 'policies' && (
        <div className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-background/60">
          {POLICY_ITEMS.map((policy) => {
            const isOpen = openPolicy === policy.id;
            return (
              <div key={policy.id}>
                <button
                  type="button"
                  onClick={() => setOpenPolicy(isOpen ? '' : policy.id)}
                  className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition-colors hover:bg-muted/50"
                >
                  <span className="text-xs font-semibold text-foreground sm:text-sm">
                    {policy.title}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border/60 bg-muted/30 px-4 py-3 text-xs leading-5 text-muted-foreground">
                    <p>{policy.body}</p>
                    <p className="mt-2 rounded-lg border border-dashed border-primary/35 bg-primary/5 px-3 py-1.5 text-[11px] font-medium text-foreground">
                      Ask your officer: “{policy.marwadiPrompt}”
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
