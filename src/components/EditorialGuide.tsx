import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface EditorialGuideProps {
  t: TranslationBundle;
}

export function EditorialGuide({ t }: EditorialGuideProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="no-print space-y-8">
      {/* Editorial SEO Guide */}
      <article
        id="guide"
        className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
      >
        <div className="max-w-3xl space-y-6">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">{t.editorialH2Rates}</h2>
            <h3 className="text-base font-semibold text-[#1E40AF]">{t.editorialH3LowVsHigh}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600">{t.editorialP1}</p>
            <p className="text-[15px] leading-relaxed text-slate-600">{t.editorialP2}</p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">{t.editorialH2Fees}</h2>
            <h3 className="text-base font-semibold text-[#1E40AF]">{t.editorialH3NotarMakler}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600">{t.editorialP3}</p>
            <h3 className="pt-1 text-base font-semibold text-[#1E40AF]">{t.editorialH3Grundsteuer}</h3>
            <p className="text-[15px] leading-relaxed text-slate-600">{t.editorialP4}</p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">{t.editorialH2Compare}</h2>
            <p className="text-[15px] leading-relaxed text-slate-600">{t.editorialP5}</p>
          </section>
        </div>
      </article>

      {/* Interactive FAQ */}
      <section
        id="faq"
        className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold text-slate-900">{t.faqTitle}</h2>

        <div className="mt-4 divide-y divide-slate-100">
          {t.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="py-3.5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-start text-sm font-semibold text-slate-900 hover:text-[#1E40AF] cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Transparent Disclaimer */}
      <aside className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-xs leading-relaxed text-slate-600">
        {t.disclaimerText}
      </aside>
    </div>
  );
}
