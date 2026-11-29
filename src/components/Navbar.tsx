import React, { useState } from 'react';
import { Menu, X, Download, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BUSINESS_INFO, WHATSAPP_ADMINS, buildWhatsAppUrl } from '../data/services';

interface NavbarProps {
  onOpenInstallModal: () => void;
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
  isInstalled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenInstallModal,
  onOpenLegal,
  isInstalled,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const defaultWaMsg = 'Halo Admin Cleaning Service Surabaya, saya ingin bertanya tentang paket kebersihan & pest control.';
  const admin1Url = buildWhatsAppUrl(WHATSAPP_ADMINS[0].waNumber, defaultWaMsg);
  const admin2Url = buildWhatsAppUrl(WHATSAPP_ADMINS[1].waNumber, defaultWaMsg);

  const navItems = [
    { label: 'Beranda', href: '#beranda' },
    { label: 'Harga Paket', href: '#paket' },
    { label: 'Tentang Kami', href: '#tentang-kami' },
    { label: 'Hubungi Kami', href: '#kontak' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Top Utility Strip with Direct Clickable WhatsApp Numbers */}
      <div className="bg-teal-900 text-teal-50 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 min-w-0">
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <MapPin className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span className="truncate font-medium">{BUSINESS_INFO.shortAddress}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-teal-200">
              <Clock className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              {BUSINESS_INFO.operatingHours}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <span className="hidden sm:inline text-teal-200 font-medium">Telp / WA Admin:</span>
            <a
              href={admin1Url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white bg-emerald-600/90 hover:bg-emerald-500 px-2.5 py-0.5 rounded-full transition-colors"
              title="Chat WhatsApp Admin 1"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>085196983095</span>
            </a>
            <a
              href={admin2Url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-white bg-emerald-600/90 hover:bg-emerald-500 px-2.5 py-0.5 rounded-full transition-colors"
              title="Chat WhatsApp Admin 2"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>089524262906</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation */}
      <nav className="bg-white/92 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-18 flex items-center justify-between gap-4">
            <a href="#beranda" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xl">
              <BrandLogo size="md" />
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-7">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-slate-600 hover:text-teal-700 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2.5">
              {isInstalled ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-2 rounded-xl">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Aplikasi Terinstal
                </span>
              ) : (
                <button
                  type="button"
                  onClick={onOpenInstallModal}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Install App</span>
                </button>
              )}

              <a
                href={admin1Url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl shadow-xs transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Pesan WhatsApp</span>
              </a>
            </div>

            {/* Mobile Install + Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={onOpenInstallModal}
                  className="md:hidden inline-flex items-center gap-1 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-1.5 rounded-lg"
                  aria-label="Install Aplikasi"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Install</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-4 shadow-lg">
            <div className="grid grid-cols-1 gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-4 px-3 pt-2 text-xs font-medium text-slate-500">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenLegal('privacy');
                  }}
                  className="hover:text-teal-700 underline underline-offset-2"
                >
                  Kebijakan Privasi
                </button>
                <span>•</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenLegal('terms');
                  }}
                  className="hover:text-teal-700 underline underline-offset-2"
                >
                  Syarat &amp; Ketentuan
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-1">
                Hubungi Admin via WhatsApp
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={admin1Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-semibold text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Admin 1: 085196983095</span>
                </a>
                <a
                  href={admin2Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-700 text-white font-semibold text-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Admin 2: 089524262906</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
