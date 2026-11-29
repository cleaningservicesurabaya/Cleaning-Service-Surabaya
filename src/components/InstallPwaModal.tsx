import React, { useState } from 'react';
import { X, Download, Smartphone, Share, PlusSquare, MoreVertical, CheckCircle2, Monitor } from 'lucide-react';
import { BrandLogoMark } from './BrandLogo';

interface InstallPwaModalProps {
  isOpen: boolean;
  onClose: () => void;
  canPromptNatively: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onTriggerNativeInstall: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
}

export const InstallPwaModal: React.FC<InstallPwaModalProps> = ({
  isOpen,
  onClose,
  canPromptNatively,
  isInstalled,
  isIOS,
  onTriggerNativeInstall,
}) => {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [platformTab, setPlatformTab] = useState<'android' | 'ios' | 'desktop'>(isIOS ? 'ios' : 'android');

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    const result = await onTriggerNativeInstall();
    if (result === 'accepted') {
      setStatusMessage('Terima kasih! Aplikasi Cleaning Service Surabaya sedang dipasang ke layar utama Anda.');
    } else if (result === 'dismissed') {
      setStatusMessage('Instalasi dibatalkan. Anda dapat memasangnya kembali kapan saja lewat tombol ini.');
    } else {
      setStatusMessage('Gunakan menu browser di bawah ini untuk menambahkan aplikasi ke layar utama perangkat Anda.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-pwa-title"
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandLogoMark className="w-11 h-11 shrink-0" />
            <div>
              <h3 id="install-pwa-title" className="font-display font-bold text-slate-900 text-base sm:text-lg">
                Install Aplikasi CleanSBY
              </h3>
              <p className="text-xs text-slate-500">Akses cepat harga paket &amp; WhatsApp Admin dari layar utama</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Tutup modal install"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {isInstalled ? (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-emerald-900 text-sm">Aplikasi Sudah Terinstal!</div>
                <p className="text-xs text-emerald-800 mt-1">
                  Anda sedang menggunakan Cleaning Service Surabaya dalam mode aplikasi layar penuh (PWA).
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Benefits */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                {[
                  { title: 'Ringan', desc: 'Hemat memori HP' },
                  { title: '1-Tap WA', desc: 'Cepat pesan admin' },
                  { title: 'Akses Offline', desc: 'Cek paket kapan saja' },
                ].map((b) => (
                  <div key={b.title} className="p-3 rounded-2xl bg-teal-50/70 border border-teal-100">
                    <div className="font-display font-bold text-teal-900 text-xs">{b.title}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{b.desc}</div>
                  </div>
                ))}
              </div>

              {/* Native 1-Click Install Button when browser supports beforeinstallprompt */}
              {canPromptNatively && (
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Install Aplikasi Sekarang (1 Klik)</span>
                </button>
              )}

              {statusMessage && (
                <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 font-medium">
                  {statusMessage}
                </div>
              )}

              {/* Manual Install Guide Tabs */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Panduan Instalasi Manual:
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
                  {[
                    { id: 'android' as const, label: 'Android', icon: Smartphone },
                    { id: 'ios' as const, label: 'iPhone / iPad', icon: Share },
                    { id: 'desktop' as const, label: 'Komputer', icon: Monitor },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = platformTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPlatformTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          active ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {platformTab === 'android' && (
                  <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <span>
                        Buka website ini melalui browser <strong>Google Chrome</strong> di HP Android Anda.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <span>
                        Ketuk ikon titik tiga{' '}
                        <MoreVertical className="w-3.5 h-3.5 inline text-slate-800" /> di pojok kanan atas browser.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <span>
                        Pilih <strong>&ldquo;Install aplikasi&rdquo;</strong> atau{' '}
                        <strong>&ldquo;Tambahkan ke layar utama&rdquo;</strong>, lalu ketuk <strong>Install</strong>.
                      </span>
                    </li>
                  </ol>
                )}

                {platformTab === 'ios' && (
                  <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <span>
                        Buka website ini menggunakan browser <strong>Safari</strong> di iPhone atau iPad.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <span>
                        Ketuk tombol <strong>Bagikan (Share)</strong>{' '}
                        <Share className="w-3.5 h-3.5 inline text-sky-600" /> di bar bawah layar.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <span>
                        Gulir ke bawah lalu pilih <PlusSquare className="w-3.5 h-3.5 inline text-slate-800" />{' '}
                        <strong>&ldquo;Tambahkan ke Layar Utama&rdquo; (Add to Home Screen)</strong> dan ketuk{' '}
                        <strong>Tambah</strong>.
                      </span>
                    </li>
                  </ol>
                )}

                {platformTab === 'desktop' && (
                  <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <span>
                        Buka website ini di <strong>Google Chrome</strong> atau <strong>Microsoft Edge</strong>.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <span>
                        Klik ikon <strong>Install</strong> (monitor dengan tanda panah bawah) di sisi kanan kolom alamat
                        URL.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <span>
                        Klik <strong>Install</strong> untuk membuat shortcut aplikasi langsung di Desktop Anda.
                      </span>
                    </li>
                  </ol>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
