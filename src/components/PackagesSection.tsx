import React, { useState } from 'react';
import {
  Check,
  Clock,
  ShieldAlert,
  Sparkles,
  CalendarRange,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
} from 'lucide-react';
import {
  SERVICE_PACKAGES,
  SUBSCRIPTION_PACKAGE,
  PEST_FOCUS_OPTIONS,
  WHATSAPP_ADMINS,
  ServicePackage,
  PackageCategory,
  buildPackageWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PackagesSectionProps {
  onSelectPackageForBooking: (pkg: ServicePackage, selectedPestFocus: string) => void;
}

type FilterOption = 'all' | PackageCategory;

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onSelectPackageForBooking,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedFocusByPkg, setSelectedFocusByPkg] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    SERVICE_PACKAGES.forEach((pkg) => {
      initial[pkg.id] = pkg.includesChemical ? 'Rayap & Kecoa, Tikus' : 'Kecoa';
    });
    return initial;
  });
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const filteredPackages =
    activeFilter === 'all'
      ? SERVICE_PACKAGES
      : SERVICE_PACKAGES.filter((pkg) => pkg.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const subscriptionMessage =
    'Halo Admin Cleaning Service Surabaya, saya tertarik dengan Paket Bulanan / Tahunan Harga Khusus. Mohon informasi penawaran dan jadwal surveinya. Terima kasih.';

  return (
    <section id="paket" className="py-16 sm:py-22 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100/80 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Daftar Harga Paket Resmi
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pilih Paket Kebersihan &amp; Pest Control
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Harga jelas dan transparan mulai <strong className="text-teal-800">Rp 150rb / 3 Jam</strong>. Setiap paket
            sudah termasuk layanan Pest Control — Anda dapat langsung memilih fokus hama di kartu paket lalu pesan via
            WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all' as FilterOption, label: 'Semua Paket (7)' },
            { id: 'cleaning' as FilterOption, label: 'Kebersihan + Pest Control' },
            { id: 'sofa-poles' as FilterOption, label: 'Vacuum Sofa & Poles Lantai' },
            { id: 'pest-control' as FilterOption, label: 'General Pest Control' },
          ].map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-300 hover:text-teal-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Packages Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => {
            const currentFocus = selectedFocusByPkg[pkg.id] || 'Kecoa';
            const isExpanded = Boolean(expandedCards[pkg.id]);
            const visibleItems = isExpanded ? pkg.cleaningItems : pkg.cleaningItems.slice(0, 5);
            const hasMoreItems = pkg.cleaningItems.length > 5;
            const isPestOnly = pkg.category === 'pest-control';

            const directMsg = buildPackageWhatsAppMessage(pkg, currentFocus);
            const waUrl1 = buildWhatsAppUrl(WHATSAPP_ADMINS[0].waNumber, directMsg);
            const waUrl2 = buildWhatsAppUrl(WHATSAPP_ADMINS[1].waNumber, directMsg);

            return (
              <article
                key={pkg.id}
                className={`relative flex flex-col rounded-3xl bg-white transition-all duration-200 ${
                  pkg.featured
                    ? 'border-2 border-teal-600 shadow-lg ring-4 ring-teal-50'
                    : isPestOnly
                    ? 'border-2 border-red-200 shadow-md'
                    : 'border border-slate-200 hover:border-teal-300 shadow-xs hover:shadow-md'
                }`}
              >
                {/* Card Header */}
                <div className="p-6 pb-5 border-b border-slate-100">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                        isPestOnly
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-teal-50 text-teal-800 border border-teal-200'
                      }`}
                    >
                      {pkg.numberLabel}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {pkg.badge && (
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            pkg.featured
                              ? 'bg-teal-700 text-white'
                              : pkg.includesChemical && !isPestOnly
                              ? 'bg-emerald-100 text-emerald-800'
                              : isPestOnly
                              ? 'bg-red-600 text-white'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{pkg.subtitle}</p>

                  {/* Price & Duration Row */}
                  <div className="mt-4 flex items-baseline justify-between gap-3 bg-slate-50 rounded-2xl px-4 py-3 border border-slate-100">
                    <div>
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-price">
                        {pkg.priceFull}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-800 bg-white border border-teal-200 px-2.5 py-1 rounded-lg shrink-0">
                      <Clock className="w-3.5 h-3.5 text-teal-600" />
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                {/* Card Body: Checklist & Pest Control Focus */}
                <div className="p-6 pt-5 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                      {isPestOnly ? 'Metode General Pest Control:' : 'Cakupan Layanan Meliputi:'}
                    </div>
                    <ul className="space-y-2.5">
                      {visibleItems.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-snug">
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                              isPestOnly ? 'bg-red-100 text-red-700' : 'bg-teal-100 text-teal-700'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {hasMoreItems && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(pkg.id)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-900 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <span>Sembunyikan sebagian rincian</span>
                            <ChevronUp className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <span>Lihat semua ({pkg.cleaningItems.length} poin layanan)</span>
                            <ChevronDown className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Pest Control Inclusion Highlight Box */}
                  <div
                    className={`rounded-2xl p-3.5 border ${
                      pkg.includesChemical
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-red-50/60 border-red-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {pkg.includesChemical ? (
                        <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                      )}
                      <span
                        className={`text-xs font-bold ${
                          pkg.includesChemical ? 'text-emerald-900' : 'text-red-900'
                        }`}
                      >
                        {pkg.pestControlTitle}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{pkg.pestControlNote}</p>

                    {pkg.allowPestFocusChoice && (
                      <div className="mt-2.5">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                          Pilih Fokus Pest Control:
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(pkg.includesChemical
                            ? ['Rayap & Kecoa, Tikus', ...PEST_FOCUS_OPTIONS]
                            : PEST_FOCUS_OPTIONS
                          ).map((focus) => {
                            const selected = currentFocus === focus;
                            return (
                              <button
                                key={focus}
                                type="button"
                                onClick={() =>
                                  setSelectedFocusByPkg((prev) => ({
                                    ...prev,
                                    [pkg.id]: focus,
                                  }))
                                }
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-red-600 text-white shadow-xs'
                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-red-300'
                                }`}
                              >
                                {focus}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer CTAs */}
                <div className="p-6 pt-0 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectPackageForBooking(pkg, currentFocus)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm shadow-xs transition-all cursor-pointer ${
                      pkg.featured
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : isPestOnly
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-teal-700 hover:bg-teal-800 text-white'
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Pesan {pkg.numberLabel} via WhatsApp</span>
                  </button>

                  {/* Direct 1-click WA links to Admin 1 & Admin 2 */}
                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <a
                      href={waUrl1}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>085196983095</span>
                    </a>
                    <a
                      href={waUrl2}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>089524262906</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Paket Bulanan / Tahunan Harga Khusus Banner */}
        <div className="mt-10 rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 text-white p-7 sm:p-10 shadow-xl overflow-hidden relative">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-teal-400/10 blur-2xl pointer-events-none" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-700/80 border border-teal-500/40 text-teal-100 text-xs font-bold uppercase tracking-wider">
                <CalendarRange className="w-3.5 h-3.5" />
                {SUBSCRIPTION_PACKAGE.badge}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                {SUBSCRIPTION_PACKAGE.title}
              </h3>
              <p className="text-teal-100/90 text-sm sm:text-base leading-relaxed">
                {SUBSCRIPTION_PACKAGE.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {SUBSCRIPTION_PACKAGE.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2 text-xs sm:text-sm text-teal-50">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                  Penawaran Langganan
                </div>
                <div className="font-display text-2xl font-extrabold text-white mt-0.5">
                  Harga Khusus &amp; Negosiabel
                </div>
                <p className="text-xs text-teal-100 mt-1">
                  Hubungi langsung admin kami untuk jadwal survei &amp; hitung estimasi biaya kontrak bulanan/tahunan.
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_ADMINS[0].waNumber, subscriptionMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WA Admin 1: 085196983095</span>
                </a>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_ADMINS[1].waNumber, subscriptionMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WA Admin 2: 089524262906</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
