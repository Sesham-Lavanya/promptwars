import { HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { PLAIN_TERMS_GLOSSARY } from '../data/onboardingData';

interface PlainTermProps {
  termKey: keyof typeof PLAIN_TERMS_GLOSSARY;
}

export function PlainTerm({ termKey }: PlainTermProps) {
  const [open, setOpen] = useState(false);
  const entry = PLAIN_TERMS_GLOSSARY[termKey];
  if (!entry) return null;

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-800 underline underline-offset-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700 rounded py-1"
      >
        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
        <span>What does &ldquo;{entry.term}&rdquo; mean?</span>
      </button>
      {open && (
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700 bg-slate-100 border border-slate-200 rounded-lg p-3">
          {entry.meaning}
        </p>
      )}
    </div>
  );
}
