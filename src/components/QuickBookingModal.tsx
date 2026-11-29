import React, { useState, useEffect } from 'react';
import { X, Clock, ShieldCheck } from 'lucide-react';
import {
  ServicePackage,
  PEST_FOCUS_OPTIONS,
  WHATSAPP_ADMINS,
  buildPackageWhatsAppMessage,
  buildWhatsAppUrl,
} from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

interface QuickBookingModalProps {
  pkg: ServicePackage | null;
  initialPestFocus: string;
  onClose: () => void;
}

export const QuickBookingModal: React.FC<QuickBookingModalProps> = ({
  pkg,
  initialPestFocus,
  onClose,
}) => {
  const [pestFocus, setPestFocus] = useState(initialPestFocus);
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');

  useEffect(() => {
    setPestFocus(initialPestFocus);
  }, [initialPestFocus, pkg]);

  if (!pkg) return null;

  const message = buildPackageWhatsAppMessage(pkg, pestFocus, {
    customerName: customerName.trim() || undefined,
    address: address.trim() || undefined,
    date: date || undefined,
    time: time ? `${time} WIB` : undefined,
  });

  const waUrl1 = buildWhatsAppUrl(WHATSAPP_ADMINS[0].waNumber, message);
  const waUrl2 = buildWhatsAppUrl(WHATSAPP_ADMINS[1].waNumber, message);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-booking-title"
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3 rounded-t-3xl">
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
              {pkg.numberLabel}
            </span>
            <h3 id="quick-booking-title" className="font-display font-bold text-slate-900 text-lg mt-0.5">
              Konfirmasi Pesan via WhatsApp
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Tutup jendela pemesanan"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Selected Package Summary */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="font-display font-bold text-slate-900 text-sm sm:text-base">{pkg.title}</div>
              <div className="text-xs text-slate-600 mt-0.5 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-teal-600" />
                Durasi {pkg.duration}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-display font-extrabold text-teal-800 text-lg sm:text-xl tabular-price">
                {pkg.priceFull}
              </div>
              <div className="text-[11px] text-slate-500">/ {pkg.duration}</div>
            </div>
          </div>

          {/* Pest focus */}
          {pkg.allowPestFocusChoice && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Fokus Layanan Pest Control {pkg.includesChemical ? '(Obat Sudah Termasuk)' : ''}:
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(pkg.includesChemical
                  ? ['Rayap & Kecoa, Tikus', ...PEST_FOCUS_OPTIONS]
                  : PEST_FOCUS_OPTIONS
                ).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setPestFocus(option)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      pestFocus === option
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-red-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Optional Fast Fields */}
          <div className="space-y-3">
            <div className="text-xs font-semibold text-slate-500">
              Lengkapi data singkat di bawah (opsional — bisa juga langsung klik WhatsApp):
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama Anda"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Alamat / Wilayah Surabaya"
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                {['07:30', '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(
                  (slot) => (
                    <option key={slot} value={slot}>
                      {slot} WIB
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {/* Direct WhatsApp Buttons */}
          <div className="space-y-2.5 pt-1">
            <a
              href={waUrl1}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Kirim ke WhatsApp Admin 1 (085196983095)</span>
            </a>

            <a
              href={waUrl2}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Kirim ke WhatsApp Admin 2 (089524262906)</span>
            </a>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>Pembayaran transparan setelah konfirmasi jadwal dengan admin.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
