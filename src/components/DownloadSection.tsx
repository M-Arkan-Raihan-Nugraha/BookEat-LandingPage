import { useEffect, useRef, useState } from 'react';

const DownloadSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('https://bookeat.app/download/v2.1.0.apk').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="download"
      ref={sectionRef}
      className="py-20 lg:py-32 bg-gradient-to-br from-red-50 via-white to-orange-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-pattern opacity-30" />
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-red-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
              📱 Unduh Sekarang
            </span>
          </div>
          <h2 className="reveal delay-100 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Mulai Perjalanan{' '}
            <span className="gradient-text">Kuliner</span>{' '}
            Terbaikmu
          </h2>
          <p className="reveal delay-200 text-gray-600 text-lg leading-relaxed">
            Download aplikasi BookEat sekarang dan nikmati kemudahan reservasi restoran di genggamanmu.
          </p>
        </div>

        {/* Main Download Card - Glassmorphism */}
        <div className="reveal delay-200 max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-900" />
            {/* Glass overlay */}
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            {/* Pattern */}
            <div className="absolute inset-0 bg-pattern opacity-5" />
            {/* Glow orbs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-400/20 rounded-full blur-3xl" />

            <div className="relative z-10 p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Left - Download Info */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-white/15 backdrop-blur rounded-2xl flex items-center justify-center">
                        <AndroidIcon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-extrabold text-xl">BookEat APK</h3>
                        <p className="text-white/60 text-sm">Android Application</p>
                      </div>
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">
                      Download langsung APK BookEat untuk perangkat Android Anda. Tidak perlu Play Store — install langsung dan mulai memesan!
                    </p>
                  </div>

                  {/* Version Info */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Versi', value: 'v2.1.0', icon: '🏷️' },
                      { label: 'Ukuran', value: '24 MB', icon: '📦' },
                      { label: 'Android', value: '7.0+', icon: '🤖' },
                    ].map((info) => (
                      <div key={info.label} className="bg-white/10 rounded-2xl p-3 text-center backdrop-blur-sm border border-white/10">
                        <div className="text-lg">{info.icon}</div>
                        <p className="text-white font-bold text-sm mt-1">{info.value}</p>
                        <p className="text-white/50 text-[10px]">{info.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Changelog */}
                  <div className="bg-white/10 rounded-2xl p-4 border border-white/10 backdrop-blur-sm">
                    <p className="text-white/80 text-xs font-bold mb-2">📋 Pembaruan v2.1.0</p>
                    <ul className="space-y-1">
                      {[
                        'Denah meja interaktif yang lebih responsif',
                        'Fitur pre-order multi-menu baru',
                        'Notifikasi real-time dipercepat 3x',
                        'Perbaikan bug & peningkatan performa',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2 text-white/60 text-[10px]">
                          <svg className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Download Buttons */}
                  <div className="space-y-3">
                    <button className="w-full group bg-white hover:bg-gray-50 text-red-600 px-6 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 shadow-xl shadow-black/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
                      <AndroidIcon className="w-6 h-6" />
                      Download APK Sekarang
                      <svg className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>

                    {/* Copy Link */}
                    <button
                      onClick={handleCopy}
                      className="w-full bg-white/10 hover:bg-white/15 border border-white/20 text-white px-6 py-3 rounded-2xl font-medium text-sm flex items-center justify-center gap-2 transition-all duration-200"
                    >
                      {copied ? (
                        <>
                          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          <span className="text-green-400">Link tersalin!</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Salin Link Download
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right - QR Code */}
                <div className="flex flex-col items-center gap-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 flex flex-col items-center gap-4 w-full max-w-xs mx-auto">
                    <div>
                      <p className="text-white font-bold text-center text-sm mb-1">📷 Scan untuk Download</p>
                      <p className="text-white/50 text-xs text-center">Arahkan kamera ke QR Code</p>
                    </div>

                    {/* QR Code Visual */}
                    <div className="bg-white p-4 rounded-2xl shadow-lg w-48 h-48 flex items-center justify-center relative overflow-hidden">
                      <img
                        src="/images/qr-code.png"
                        alt="QR Code Download BookEat"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.parentElement!.innerHTML = `
                            <div class="w-full h-full flex flex-col items-center justify-center gap-2">
                              ${generateQRPattern()}
                            </div>
                          `;
                        }}
                      />
                    </div>

                    <div className="text-center">
                      <div className="flex items-center gap-1.5 justify-center">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        <p className="text-white/70 text-xs font-medium">bookeat.app/download</p>
                      </div>
                      <p className="text-white/40 text-[10px] mt-1">Berlaku untuk semua perangkat</p>
                    </div>
                  </div>

                  {/* Trusted by */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-white/60 text-xs">Dipercaya 50.000+ pengguna</p>
                    <p className="text-white/40 text-[10px] mt-0.5">Rating 4.9/5.0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Trust Signals */}
        <div className="reveal delay-300 mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { icon: '🔒', title: 'Aman & Terpercaya', desc: 'Terverifikasi & bebas malware' },
            { icon: '⚡', title: 'Gratis Selamanya', desc: 'Tidak ada biaya tersembunyi' },
            { icon: '🔄', title: 'Update Rutin', desc: 'Pembaruan setiap 2 minggu' },
            { icon: '🎧', title: 'Support 24/7', desc: 'Tim siap membantu Anda' },
          ].map((item) => (
            <div key={item.title} className="text-center p-4">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-gray-800 font-bold text-sm">{item.title}</p>
              <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function generateQRPattern(): string {
  return `
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;width:100%;height:100%;padding:8px">
      ${Array.from({ length: 49 }, (_, i) => {
        const row = Math.floor(i / 7);
        const col = i % 7;
        const isCorner = (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
        const isDark = isCorner || Math.random() > 0.5;
        return `<div style="background:${isDark ? '#dc2626' : '#f5f5f5'};border-radius:1px"></div>`;
      }).join('')}
    </div>
  `;
}

const AndroidIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a10.45 10.45 0 00-8.46 0L6.09 5.67c-.19-.29-.54-.38-.83-.22-.3.16-.42.54-.26.85L6.84 9.48A9.96 9.96 0 002 18h20a9.96 9.96 0 00-4.4-8.52zM8 14a1 1 0 110-2 1 1 0 010 2zm8 0a1 1 0 110-2 1 1 0 010 2z"/>
  </svg>
);

export default DownloadSection;
