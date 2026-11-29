import React, { useState } from 'react';
import { MapPin, Phone, Clock, ExternalLink, Send, Calendar } from 'lucide-react';
import {
  BUSINESS_INFO,
  WHATSAPP_ADMINS,
  SERVICE_PACKAGES,
  PEST_FOCUS_OPTIONS,
  buildWhatsAppUrl,
} from '../data/services';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [selectedPackageId, setSelectedPackageId] = useState('paket-1');
  const [pestFocus, setPestFocus] = useState('Kecoa');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [notes, setNotes] = useState('');

  const selectedPkg = SERVICE_PACKAGES.find((p) => p.id === selectedPackageId);

  const buildOrderMessage = () => {
    const lines = [
      'Halo Admin Cleaning Service Surabaya, saya ingin memesan / konsultasi layanan:',
      '',
    ];

    if (selectedPackageId === 'paket-bulanan-tahunan') {
      lines.push('*Paket:* Paket Bulanan / Tahunan (Harga Khusus)');
    } else if (selectedPkg) {
      lines.push(`*Paket:* ${selectedPkg.numberLabel} - ${selectedPkg.title}`);
      lines.push(`*Harga & Durasi:* ${selectedPkg.priceFull} / ${selectedPkg.duration}`);
      if (selectedPkg.allowPestFocusChoice) {
        lines.push(
          `*Fokus Pest Control:* ${pestFocus}${selectedPkg.includesChemical ? ' (Obat Termasuk)' : ''}`
        );
      }
    }

    if (name.trim()) lines.push(`*Nama:* ${name.trim()}`);
    if (address.trim()) lines.push(`*Alamat Surabaya:* ${address.trim()}`);
    if (date || time) {
      lines.push(`*Rencana Jadwal:* ${[date, time ? `${time} WIB` : ''].filter(Boolean).join(' pukul ')}`);
    }
    if (notes.trim()) lines.push(`*Catatan:* ${notes.trim()}`);

    lines.push('', 'Mohon konfirmasi ketersediaan timnya. Terima kasih.');
    return lines.join('\n');
  };

  const handleOpenWhatsApp = (waNumber: string) => {
    const url = buildWhatsAppUrl(waNumber, buildOrderMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directChatMsg =
    'Halo Admin Cleaning Service Surabaya, saya ingin tanya jadwal & paket layanan kebersihan / pest control.';

  return (
    <section id="kontak" className="py-16 sm:py-22 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Phone className="w-3.5 h-3.5" />
            Hubungi Kami (Contact Us)
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pesan Jadwal &amp; Konsultasi Langsung
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Klik langsung salah satu nomor WhatsApp admin kami di bawah ini, atau isi formulir singkat agar detail
            pesanan Anda otomatis terkirim rapi ke WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct WhatsApp Admin Cards + Office Location & Map */}
          <div className="lg:col-span-5 space-y-5">
            {/* Clickable WhatsApp Admin Cards */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-slate-900 text-lg">
                  No. Telp / WhatsApp Admin
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Online
                </span>
              </div>

              <div className="space-y-3">
                {WHATSAPP_ADMINS.map((admin) => (
                  <div
                    key={admin.id}
                    className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-emerald-800">{admin.name}</div>
                        <div className="text-[11px] text-slate-600">{admin.role}</div>
                      </div>
                      <a
                        href={`tel:${admin.rawPhone}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-teal-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200"
                        title={`Telepon ${admin.rawPhone}`}
                      >
                        <Phone className="w-3 h-3" />
                        <span>Telp</span>
                      </a>
                    </div>

                    <a
                      href={buildWhatsAppUrl(admin.waNumber, directChatMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <WhatsAppIcon className="w-5 h-5 shrink-0" />
                        <span className="text-base tracking-wide tabular-price">{admin.rawPhone}</span>
                      </span>
                      <span className="text-xs font-semibold bg-white/20 px-2.5 py-1 rounded-lg">
                        Chat WA →
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Office Address & Embedded Map */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-slate-900 text-base">Alamat Kantor</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{BUSINESS_INFO.address}</p>
                    <a
                      href={BUSINESS_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900"
                    >
                      <span>Buka di Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">Jam Operasional</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{BUSINESS_INFO.operatingHours}</p>
                  </div>
                </div>
              </div>

              {/* Clean Google Maps Embed */}
              <div className="h-52 w-full bg-slate-100 border-t border-slate-200">
                <iframe
                  title="Lokasi Cleaning Service Surabaya Jl Karanggayam 1 No 54"
                  src={`https://maps.google.com/maps?q=${BUSINESS_INFO.mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Quick WhatsApp Order Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 mb-1">
                <Send className="w-3.5 h-3.5" />
                Formulir Booking Otomatis ke WhatsApp
              </div>
              <h3 className="font-display font-bold text-slate-900 text-xl sm:text-2xl">
                Isi Detail Pemesanan Layanan
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Data Anda langsung disiapkan menjadi pesan WhatsApp tanpa perlu mengetik ulang.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleOpenWhatsApp(WHATSAPP_ADMINS[0].waNumber);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Ibu Rina / Pak Budi"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  />
                </div>

                <div>
                  <label htmlFor="booking-package" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Pilih Paket Layanan
                  </label>
                  <select
                    id="booking-package"
                    value={selectedPackageId}
                    onChange={(e) => setSelectedPackageId(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  >
                    {SERVICE_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.numberLabel} — {pkg.priceShort}/{pkg.duration} ({pkg.title})
                      </option>
                    ))}
                    <option value="paket-bulanan-tahunan">
                      Paket Bulanan / Tahunan — Harga Khusus
                    </option>
                  </select>
                </div>
              </div>

              {/* Pest focus selector when applicable */}
              {selectedPkg?.allowPestFocusChoice && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Pilih Fokus Pest Control {selectedPkg.includesChemical ? '(Obat Sudah Termasuk)' : ''}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {(selectedPkg.includesChemical
                      ? ['Rayap & Kecoa, Tikus', ...PEST_FOCUS_OPTIONS]
                      : PEST_FOCUS_OPTIONS
                    ).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPestFocus(option)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          pestFocus === option
                            ? 'bg-red-600 text-white border-red-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-red-300'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="booking-address" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Alamat Lengkap di Surabaya
                </label>
                <input
                  id="booking-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Contoh: Jl. Dharmahusada No. 12, Surabaya Timur"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-date" className="block text-xs font-bold text-slate-700 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-teal-700" />
                      Tanggal Kunjungan
                    </span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  />
                </div>
                <div>
                  <label htmlFor="booking-time" className="block text-xs font-bold text-slate-700 mb-1.5">
                    Jam Kedatangan (WIB)
                  </label>
                  <select
                    id="booking-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                  >
                    {['07:30', '08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(
                      (slot) => (
                        <option key={slot} value={slot}>
                          Pukul {slot} WIB
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="booking-notes" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Catatan Tambahan (Opsional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: rumah 2 lantai, fokus kecoa di dapur & cuci sofa 3 seater..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />
              </div>

              <div className="pt-2 space-y-2.5">
                <div className="text-xs font-semibold text-slate-500">
                  Pilih Admin WhatsApp tujuan pengiriman pesanan:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Kirim ke WA Admin 1 (085196983095)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenWhatsApp(WHATSAPP_ADMINS[1].waNumber)}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Kirim ke WA Admin 2 (089524262906)</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
