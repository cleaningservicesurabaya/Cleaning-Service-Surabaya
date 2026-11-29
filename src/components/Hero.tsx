import React from 'react';
import { ArrowDown, ShieldCheck, Sparkles, Clock, MapPin, Download, CheckCircle2 } from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BUSINESS_INFO, WHATSAPP_ADMINS, buildWhatsAppUrl } from '../data/services';

interface HeroProps {
  onOpenInstallModal: () => void;
  isInstalled: boolean;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInstallModal, isInstalled }) => {
  const defaultMsg =
    'Halo Admin Cleaning Service Surabaya, saya ingin konsultasi dan pesan paket kebersihan / pest control.';
  const waAdmin1 = buildWhatsAppUrl(WHATSAPP_ADMINS[0].waNumber, defaultMsg);
  const waAdmin2 = buildWhatsAppUrl(WHATSAPP_ADMINS[1].waNumber, defaultMsg);

  return (
    <section id="beranda" className="relative overflow-hidden bg-gradient-to-b from-teal-50/70 via-white to-white">
      {/* Subtle geometric clean dot texture */}
      <div className="absolute inset-0 bg-clean-dots pointer-events-none opacity-60" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 bg-white border border-teal-200/80 shadow-xs rounded-full px-3.5 py-1.5 text-xs font-semibold text-teal-800">
              <span className="inline-flex items-center gap-1 text-teal-700">
                <MapPin className="w-3.5 h-3.5" />
                {BUSINESS_INFO.shortAddress}
              </span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1 text-red-600">
                <span className="w-2 h-2 rounded-full bg-red-600" />
                Kebersihan + Pest Control
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Rumah Bersih Kilap &amp;{' '}
              <span className="text-teal-700">Bebas Hama</span> dalam Satu Paket.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Layanan <strong className="text-slate-800">Cleaning Service Surabaya</strong> profesional mulai{' '}
              <strong className="text-teal-800 tabular-price">Rp 150rb / 3 Jam</strong> — meliputi bersih langit-langit,
              toilet, dapur, ruang tamu, kamar tidur, kaca, teras, nyapu &amp; pel, vacuum/cuci sofa, poles lantai,
              hingga <strong className="text-slate-800">Pest Control</strong> rayap, kecoa, tikus, lalat &amp; lampu UV.
            </p>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#paket"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm sm:text-base shadow-sm transition-all"
              >
                <span>Lihat 7 Paket &amp; Harga</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              {!isInstalled ? (
                <button
                  type="button"
                  onClick={onOpenInstallModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-teal-50 text-teal-800 border border-teal-200 font-semibold text-sm sm:text-base shadow-xs transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Install Aplikasi</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 font-semibold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  <span>Berjalan di Mode Aplikasi</span>
                </span>
              )}
            </div>

            {/* Direct Clickable WhatsApp Admin Strip */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                Klik Nomor WhatsApp — Langsung Terhubung ke Admin:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
                <a
                  href={waAdmin1}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-3 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50/60 shadow-xs transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-emerald-700">WhatsApp Admin 1</div>
                    <div className="font-display font-bold text-slate-900 text-sm sm:text-base tabular-price">
                      085196983095
                    </div>
                  </div>
                </a>

                <a
                  href={waAdmin2}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-3 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50/60 shadow-xs transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-emerald-700">WhatsApp Admin 2</div>
                    <div className="font-display font-bold text-slate-900 text-sm sm:text-base tabular-price">
                      089524262906
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Editorial Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Main Sunlit Clean Home Image */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100 aspect-[4/3]">
                <img
                  src="/images/hero-cleaning.jpg"
                  alt="Ruang tamu bersih dan mengilap hasil layanan Cleaning Service Surabaya"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent" />

                {/* Top-Right Anti-Pest Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md border border-red-100 rounded-2xl px-3.5 py-2 shadow-md flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800">Anti Kecoa, Rayap, Tikus &amp; Lalat</span>
                </div>

                {/* Bottom-Left Signature Logo & Starting Price Glass Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md border border-teal-100 rounded-2xl p-3.5 shadow-lg flex items-center gap-3.5 max-w-sm">
                  <BrandLogoMark className="w-14 h-14 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      Paket Hemat Mulai
                    </div>
                    <div className="font-display font-extrabold text-slate-900 text-lg leading-tight tabular-price">
                      Rp 150.000 <span className="text-xs font-semibold text-slate-500">/ 3 Jam</span>
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Sudah termasuk Layanan Pest Control!
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp 4-Column Trust Highlights Bar */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Sparkles,
              title: 'Bersih Menyeluruh',
              desc: 'Langit-langit, kaca, toilet, dapur, kamar, sofa hingga poles lantai.',
              accent: 'text-teal-700 bg-teal-50',
            },
            {
              icon: ShieldCheck,
              title: 'Gratis / Plus Pest Control',
              desc: 'Setiap paket dilengkapi perlindungan Rayap, Kecoa, Tikus & serangga.',
              accent: 'text-red-600 bg-red-50',
            },
            {
              icon: Clock,
              title: 'Durasi Jelas 3–4 Jam',
              desc: 'Harga transparan tanpa biaya tersembunyi, tersedia paket bulanan/tahunan.',
              accent: 'text-emerald-700 bg-emerald-50',
            },
            {
              icon: MapPin,
              title: 'Lokasi Jelas di Surabaya',
              desc: 'Kantor di Jl. Karanggayam 1 No.54, melayani seluruh area Surabaya.',
              accent: 'text-sky-700 bg-sky-50',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 text-sm">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
