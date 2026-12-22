import { useId, useState } from "react";
import { Calculator, BadgeCheck, Info } from "lucide-react";
import {
  META_WA_RATES_INR,
  TYPICAL_COMPETITOR_MARKUP,
} from "@/config/messagingRates";

function inr(n: number): string {
  return n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

interface VolumeInputProps {
  label: string;
  hint: string;
  value: number;
  onChange: (v: number) => void;
  max: number;
}

function VolumeInput({ label, hint, value, onChange, max }: VolumeInputProps) {
  const inputId = useId();
  const hintId = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <label htmlFor={inputId} className="text-sm font-semibold text-gray-900">{label}</label>
        <span className="text-sm font-semibold text-primary-600">{inr(value)}/mo</span>
      </div>
      <input
        id={inputId}
        type="range"
        min={0}
        max={max}
        step={max / 100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-describedby={hintId}
        className="w-full accent-primary-600"
      />
      <p id={hintId} className="text-xs text-gray-500 mt-1">{hint}</p>
    </div>
  );
}

/**
 * Message-cost transparency calculator.
 *
 * The wedge: SmartSeyali passes Meta's per-message rates through at 0% markup
 * (customers pay Meta directly). Most Indian platforms quietly add 10–25% per
 * message — this makes the difference concrete.
 */
export function MessagingCostCalculator() {
  const [marketing, setMarketing] = useState(5000);
  const [utility, setUtility] = useState(3000);
  const [inWindowShare, setInWindowShare] = useState(50);
  const inWindowId = useId();
  const inWindowHintId = useId();

  const rates = META_WA_RATES_INR;

  const billableUtility = utility * (1 - inWindowShare / 100);
  const metaCost = marketing * rates.marketing + billableUtility * rates.utility;
  const competitorCost = metaCost * (1 + TYPICAL_COMPETITOR_MARKUP);
  const yearlySavings = (competitorCost - metaCost) * 12;

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">
            Message cost calculator
          </span>
          <h2 className="text-3xl font-bold text-gray-900">
            0% markup on WhatsApp messages. Ever.
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
            You pay Meta directly at their published India rates — marketing ₹{rates.marketing}/msg,
            utility ₹{rates.utility}/msg, service replies free. Most platforms quietly add 10–25% on
            every message. We add nothing, and we publish the rates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Inputs */}
          <div className="rounded-2xl border border-gray-200 p-6 space-y-6">
            <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm">
              <Calculator className="w-4 h-4 text-primary-600" />
              Your monthly WhatsApp volume
            </div>
            <VolumeInput
              label="Marketing messages"
              hint="Broadcasts, offers, re-engagement campaigns"
              value={marketing}
              onChange={setMarketing}
              max={100000}
            />
            <VolumeInput
              label="Utility messages"
              hint="Order updates, delivery alerts, reminders"
              value={utility}
              onChange={setUtility}
              max={100000}
            />
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor={inWindowId} className="text-sm font-semibold text-gray-900">
                  Utility sent inside the 24h window
                </label>
                <span className="text-sm font-semibold text-emerald-700">{inWindowShare}% — free</span>
              </div>
              <input
                id={inWindowId}
                type="range"
                min={0}
                max={100}
                step={5}
                value={inWindowShare}
                onChange={(e) => setInWindowShare(Number(e.target.value))}
                aria-describedby={inWindowHintId}
                className="w-full accent-emerald-600"
              />
              <p id={inWindowHintId} className="text-xs text-gray-500 mt-1">
                Meta made in-window utility messages free — we route them there automatically.
              </p>
            </div>
          </div>

          {/* Output */}
          <div className="rounded-2xl border border-gray-200 overflow-hidden">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Meta message cost (what you pay Meta)</span>
                <span className="text-lg font-bold text-gray-900">₹{inr(metaCost)}/mo</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">SmartSeyali markup</span>
                <span className="text-lg font-bold text-emerald-700">₹0</span>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <span className="text-sm text-gray-600">
                  Typical platform with hidden ~{Math.round(TYPICAL_COMPETITOR_MARKUP * 100)}% markup
                </span>
                <span className="text-lg font-semibold text-gray-500 line-through decoration-red-400">
                  ₹{inr(competitorCost)}/mo
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">You keep every year</span>
                <span className="text-2xl font-bold text-primary-600">₹{inr(yearlySavings)}</span>
              </div>
            </div>
            <div className="bg-emerald-50 border-t border-emerald-100 px-6 py-3 flex items-start gap-2">
              <BadgeCheck className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-emerald-800 leading-relaxed">
                Instagram automation has no per-message fee at all — comments, story replies, and DMs
                are included in your plan.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500 flex items-center justify-center gap-1.5">
          <Info className="w-3.5 h-3.5" />
          Meta rates for India excl. GST, verified {META_WA_RATES_INR.lastVerified}. Authentication
          messages ₹{rates.authentication}/msg. Volume discounts on utility/auth apply at scale.
        </p>
      </div>
    </section>
  );
}
