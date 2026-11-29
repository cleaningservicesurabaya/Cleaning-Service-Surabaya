import React from 'react';
import { X, Shield, FileText } from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_ADMINS } from '../data/services';

interface LegalModalProps {
  activeTab: 'privacy' | 'terms' | null;
  onChangeTab: (tab: 'privacy' | 'terms') => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeTab,
  onChangeTab,
  onClose,
}) => {
  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="w-full sm:max-w-2xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('privacy')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Privacy Policy</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('terms')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Terms &amp; Conditions</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Tutup dokumen legal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-5 text-sm text-slate-600 leading-relaxed">
          {activeTab === 'privacy' ? (
            <>
              <div>
                <h3 id="legal-modal-title" className="font-display font-extrabold text-xl text-slate-900">
                  Kebijakan Privasi (Privacy Policy)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Berlaku untuk {BUSINESS_INFO.name} — {BUSINESS_INFO.address}
                </p>
              </div>

              <div className="space-y-4">
                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    1. Informasi yang Kami Kumpulkan
                  </h4>
                  <p>
                    Saat Anda menghubungi kami atau memesan paket layanan melalui WhatsApp Admin (
                    <strong>{WHATSAPP_ADMINS[0].rawPhone}</strong> / <strong>{WHATSAPP_ADMINS[1].rawPhone}</strong>),
                    kami hanya menerima informasi yang Anda berikan secara sukarela seperti nama, nomor telepon/WhatsApp,
                    alamat lokasi pengerjaan di Surabaya &amp; sekitarnya, pilihan paket, fokus pest control, serta jadwal
                    kunjungan.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    2. Penggunaan Informasi
                  </h4>
                  <p>
                    Data pelanggan digunakan sepenuhnya untuk memproses penjadwalan tim kebersihan &amp; pest control,
                    mengirimkan konfirmasi kedatangan petugas, menghitung kebutuhan peralatan/obat hama, serta memberikan
                    layanan purna jual atau pengingat jadwal bagi pelanggan Paket Bulanan/Tahunan.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    3. Perlindungan Privasi &amp; Keamanan Hunian
                  </h4>
                  <p>
                    Kami menjaga kerahasiaan data alamat, nomor kontak, dan privasi hunian Anda. Kami{' '}
                    <strong>tidak pernah</strong> menjual, menyewakan, atau membagikan informasi pribadi Anda kepada pihak
                    ketiga di luar keperluan operasional tim kami. Dokumentasi foto sebelum/sesudah pengerjaan hanya
                    dilakukan atas izin pelanggan.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    4. Penyimpanan Lokal Aplikasi (PWA)
                  </h4>
                  <p>
                    Jika Anda menginstal website ini sebagai aplikasi (PWA), browser hanya menyimpan aset tampilan dasar
                    (cache offline) agar halaman dapat dibuka lebih cepat tanpa menyimpan data sensitif pelanggan.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    5. Pertanyaan Privasi
                  </h4>
                  <p>
                    Jika Anda ingin memperbarui atau menghapus riwayat data pemesanan Anda, silakan hubungi admin resmi
                    kami melalui WhatsApp di <strong>{WHATSAPP_ADMINS[0].rawPhone}</strong> atau datang langsung ke kantor{' '}
                    <strong>{BUSINESS_INFO.address}</strong>.
                  </p>
                </section>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 id="legal-modal-title" className="font-display font-extrabold text-xl text-slate-900">
                  Syarat &amp; Ketentuan (Terms &amp; Conditions)
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Ketentuan penggunaan layanan {BUSINESS_INFO.name} — {BUSINESS_INFO.shortAddress}
                </p>
              </div>

              <div className="space-y-4">
                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    1. Cakupan Paket &amp; Durasi Pengerjaan
                  </h4>
                  <p>
                    Setiap paket memiliki durasi pengerjaan standar (3 Jam atau 4 Jam) sesuai rincian yang tercantum pada
                    daftar harga Paket 1 sampai Paket 7. Penambahan durasi, luas area ekstra besar, atau tambahan layanan
                    khusus di luar cakupan paket akan diinformasikan secara transparan terlebih dahulu sebelum dikerjakan.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    2. Ketentuan Layanan Pest Control
                  </h4>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>
                      Pada <strong>Paket 1, 3, 4, 5, dan 6</strong>, pelanggan dapat memilih fokus penanganan Pest
                      Control (Rayap / Kecoa / Tikus / dll).
                    </li>
                    <li>
                      Pada <strong>Paket 2 (Rp 200rb / 3 Jam)</strong>, layanan Pest Control sudah termasuk obat untuk
                      penanganan Rayap &amp; Kecoa, Tikus, dll.
                    </li>
                    <li>
                      Pada <strong>Paket 7 (Rp 450rb / 3 Jam)</strong>, General Pest Control meliputi Injection, Spraying,
                      Rodent Control, Gel Baiting, serta Lampu Perangkap Nyamuk/Serangga UV.
                    </li>
                    <li>
                      Demi keselamatan bersama, pelanggan diimbau menjaga jarak anak-anak, makanan terbuka, dan hewan
                      peliharaan saat proses penyemprotan atau penempatan umpan berlangsung sesuai arahan teknisi.
                    </li>
                  </ul>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    3. Pemesanan, Reschedule &amp; Pembatalan
                  </h4>
                  <p>
                    Pemesanan dinyatakan terjadwal setelah mendapat konfirmasi dari Admin WhatsApp resmi (
                    <strong>{WHATSAPP_ADMINS[0].rawPhone}</strong> / <strong>{WHATSAPP_ADMINS[1].rawPhone}</strong>).
                    Perubahan jadwal (reschedule) atau pembatalan harap diinformasikan minimal 3 jam sebelum waktu
                    kedatangan tim.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    4. Keamanan Barang Berharga &amp; Kepuasan Layanan
                  </h4>
                  <p>
                    Pelanggan disarankan menyimpan barang berharga (uang tunai, perhiasan, dokumen penting) di tempat
                    aman selama proses pengerjaan. Pelanggan berhak melakukan pengecekan hasil kerja bersama tim sebelum
                    tim meninggalkan lokasi; apabila ada bagian yang terlewat dalam cakupan paket, tim kami akan segera
                    merapikannya.
                  </p>
                </section>

                <section>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1">
                    5. Paket Bulanan / Tahunan
                  </h4>
                  <p>
                    Harga khusus untuk kontrak Paket Bulanan atau Tahunan ditentukan berdasarkan luas bangunan, frekuensi
                    kunjungan, dan jenis layanan kebersihan/pest control yang disepakati bersama admin.
                  </p>
                </section>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold cursor-pointer"
          >
            Saya Mengerti
          </button>
        </div>
      </div>
    </div>
  );
};
