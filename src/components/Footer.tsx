import React from 'react';
import { MapPin, Clock, Download, Shield, FileText } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { BUSINESS_INFO, WHATSAPP_ADMINS, buildWhatsAppUrl } from '../data/services';

interface FooterProps {
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
  onOpenInstallModal: () => void;
  isInstalled: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenLegal,
  onOpenInstallModal,
  isInstalled,
}) => {
  const defaultMsg = 'Halo Admin Cleaning Service Surabaya, saya ingin bertanya tentang layanan kebersihan & pest control.';

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="md" lightText />
            <p className="text-sm text-slate-400 leading-relaxed">
              Layanan profesional kebersihan rumah, vacuum &amp; cuci sofa, poles lantai, serta pest control (rayap,
              kecoa, tikus, lalat &amp; lampu UV) di Surabaya dan sekitarnya.
            </p>
            <div className="space-y-2 text-xs text-slate-400">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-teal-300 transition-colors"
              >
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </a>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{BUSINESS_INFO.operatingHours}</span>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#beranda" className="hover:text-teal-300 transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-teal-300 transition-colors">
                  Daftar Paket (1–7)
                </a>
              </li>
              <li>
                <a href="#tentang-kami" className="hover:text-teal-300 transition-colors">
                  About Us (Tentang Kami)
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-teal-300 transition-colors">
                  Contact Us (Hubungi Kami)
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & PWA Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              Legal &amp; Aplikasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="inline-flex items-center gap-2 hover:text-teal-300 transition-colors cursor-pointer"
                >
                  <Shield className="w-4 h-4 text-teal-400" />
                  <span>Privacy Policy (Kebijakan Privasi)</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="inline-flex items-center gap-2 hover:text-teal-300 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-teal-400" />
                  <span>Terms &amp; Conditions (Syarat &amp; Ketentuan)</span>
                </button>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onOpenInstallModal}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-800/80 hover:bg-teal-700 text-teal-100 border border-teal-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isInstalled ? 'Mode Aplikasi Aktif' : 'Install Website ke HP / Desktop'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp Admin Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
              WhatsApp Admin (Klik Langsung)
            </h4>
            <div className="space-y-2.5">
              {WHATSAPP_ADMINS.map((admin) => (
                <a
                  key={admin.id}
                  href={buildWhatsAppUrl(admin.waNumber, defaultMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-800 hover:bg-emerald-700 border border-slate-700 hover:border-emerald-500 transition-all group"
                >
                  <span className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-400 group-hover:text-emerald-100">{admin.name}</div>
                    <div className="font-display font-bold text-white text-sm tabular-price">
                      {admin.rawPhone}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} — Jl. Karanggayam 1 No.54, Surabaya. Seluruh hak cipta
            dilindungi.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-teal-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-teal-300 transition-colors cursor-pointer"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
