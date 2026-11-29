import React from 'react';
import { Download, Smartphone, CheckCircle2 } from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';

interface InstallAppBannerProps {
  onOpenInstallModal: () => void;
  isInstalled: boolean;
}

export const InstallAppBanner: React.FC<InstallAppBannerProps> = ({
  onOpenInstallModal,
  isInstalled,
}) => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-teal-200 bg-gradient-to-r from-teal-50 via-white to-emerald-50/70 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="p-2 rounded-2xl bg-white border border-teal-100 shadow-sm shrink-0">
              <BrandLogoMark className="w-14 h-14 sm:w-16 sm:h-16" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700">
                <Smartphone className="w-3.5 h-3.5" />
                Bisa Diinstal di HP &amp; Laptop (PWA)
              </div>
              <h3 className="font-display font-extrabold text-slate-900 text-lg sm:text-xl mt-0.5">
                Pasang Aplikasi Cleaning Service Surabaya di Layar Utama
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Lebih praktis pesan ulang, cek daftar harga Paket 1–7 secara cepat, dan langsung chat WhatsApp Admin
                tanpa perlu mencari alamat website lagi.
              </p>
            </div>
          </div>

          <div className="shrink-0 w-full md:w-auto">
            {isInstalled ? (
              <div className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-5 py-3 rounded-xl bg-emerald-100 text-emerald-900 font-bold text-sm border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Aplikasi Sudah Terinstal</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenInstallModal}
                className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Install Aplikasi Gratis</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
