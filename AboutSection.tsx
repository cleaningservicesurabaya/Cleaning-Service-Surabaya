import React from 'react';
import {
  ShieldCheck,
  Sparkles,
  Users,
  MapPin,
  BugOff,
  CheckCircle2,
  Award,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/services';
import { BrandLogoMark } from './BrandLogo';

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang-kami" className="py-16 sm:py-22 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              Tentang Kami (About Us)
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Partner Kebersihan &amp; Pembasmi Hama Terpercaya di Surabaya
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Berlokasi strategis di <strong className="text-slate-800">{BUSINESS_INFO.address}</strong>,{' '}
              <strong className="text-teal-800">Cleaning Service Surabaya</strong> hadir menjawab kebutuhan keluarga,
              pemilik kos, kantor, hingga tempat usaha yang menginginkan rumah bersih total sekaligus terlindungi dari
              gangguan hama.
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Berbeda dari jasa kebersihan biasa, setiap paket kami sudah mengintegrasikan{' '}
              <strong className="text-slate-800">Layanan Kebersihan Menyeluruh + Pest Control</strong> (rayap, kecoa,
              tikus, lalat, dan serangga pengganggu) dengan peralatan modern seperti vacuum cleaner khusus sofa &amp;
              kasur, mesin cuci sofa, mesin poles lantai, hingga perangkat General Pest Control lengkap termasuk lampu
              perangkap UV.
            </p>

            {/* Logo Identity Callout */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-teal-50/70 border border-teal-100">
              <BrandLogoMark className="w-16 h-16 shrink-0" />
              <div>
                <div className="font-display font-bold text-slate-900 text-sm">
                  Filosofi Logo Kami
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  <strong>Rumah &amp; Sapu</strong> melambangkan hunian bersih mengilap, sedangkan{' '}
                  <strong>Lalat Kecil &amp; Tanda Basmi Kecoa</strong> menegaskan komitmen kami menuntaskan hama rumah
                  tangga sampai tuntas.
                </p>
              </div>
            </div>

            {/* Area Layanan Surabaya */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                <MapPin className="w-4 h-4 text-teal-700" />
                Area Jangkauan Layanan:
              </div>
              <div className="flex flex-wrap gap-2">
                {BUSINESS_INFO.coverageAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Dual Visual Showcase */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Card 1: Cleaning & Sofa Care */}
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src="/images/service-sofa.jpg"
                    alt="Layanan Vacuum Cleaner, Cuci Sofa dan Kebersihan Rumah Surabaya"
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 mb-1.5">
                    <Sparkles className="w-4 h-4" />
                    Divisi Kebersihan &amp; Perabot
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-base">
                    General Cleaning, Vacuum &amp; Cuci Sofa, Poles Lantai
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Menjangkau langit-langit, kaca, toilet, dapur, ruang tamu, kamar tidur, teras, hingga pencucian
                    sofa, vacuum tungau kasur, dan poles lantai agar tampak baru.
                  </p>
                </div>
              </div>

              {/* Card 2: Pest Control */}
              <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col">
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src="/images/service-pest.jpg"
                    alt="Layanan Pest Control Rayap, Kecoa, Tikus, Gel Baiting dan Lampu UV"
                    className="w-full h-full object-cover hover:scale-103 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 mb-1.5">
                    <BugOff className="w-4 h-4" />
                    Divisi Pest Control Terpadu
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-base">
                    Basmi Rayap, Kecoa, Tikus, Lalat &amp; Lampu UV
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Menggunakan metode tepat sasaran: Injection, Spraying aman, Rodent Control, Gel Baiting tanpa bau
                    menyengat, serta lampu perangkap nyamuk/serangga UV.
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Core Standards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  icon: Users,
                  title: 'Tim Terlatih & Jujur',
                  desc: 'Petugas berpengalaman, sopan, rapi, dan teliti di setiap sudut rumah.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Aman untuk Keluarga',
                  desc: 'Pengaplikasian obat pest control terukur dan sesuai prosedur keselamatan.',
                },
                {
                  icon: Sparkles,
                  title: 'Peralatan Modern',
                  desc: 'Dilengkapi vacuum sofa/kasur, alat cuci sofa, mesin poles & lampu UV.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
                  >
                    <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
