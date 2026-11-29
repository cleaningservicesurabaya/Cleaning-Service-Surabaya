import React, { useState } from 'react';
import { X } from 'lucide-react';
import { WHATSAPP_ADMINS, buildWhatsAppUrl } from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const [open, setOpen] = useState(false);

  const defaultMsg =
    'Halo Admin Cleaning Service Surabaya, saya ingin pesan layanan kebersihan / pest control.';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-72 bg-white rounded-2xl shadow-2xl border border-emerald-200 overflow-hidden">
          <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-sm">Chat Admin WhatsApp</div>
              <div className="text-[11px] text-emerald-100">Klik nomor untuk langsung chat</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
              aria-label="Tutup pilihan WhatsApp"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-3 space-y-2">
            {WHATSAPP_ADMINS.map((admin) => (
              <a
                key={admin.id}
                href={buildWhatsAppUrl(admin.waNumber, defaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-emerald-800">{admin.name}</div>
                  <div className="font-display font-bold text-slate-900 text-sm tabular-price">
                    {admin.rawPhone}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
        aria-label="Hubungi Admin via WhatsApp"
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-60" />
          <WhatsAppIcon className="relative w-5 h-5" />
        </span>
        <span>WhatsApp Admin</span>
      </button>
    </div>
  );
};
