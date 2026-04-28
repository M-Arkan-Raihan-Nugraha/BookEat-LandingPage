import { useEffect, useRef } from 'react';

const merchantFeatures = [
  {
    icon: '📊',
    title: 'Dashboard Analytics',
    desc: 'Pantau performa restoran, pendapatan, dan tren pelanggan dalam satu layar.',
  },
  {
    icon: '📅',
    title: 'Manajemen Reservasi',
    desc: 'Kelola booking, konfirmasi, dan pembatalan reservasi dengan mudah dan cepat.',
  },
  {
    icon: '🍴',
    title: 'Menu Management',
    desc: 'Update menu, harga, dan ketersediaan item secara real-time kapan saja.',
  },
  {
    icon: '🔔',
    title: 'Notifikasi Instan',
    desc: 'Terima notifikasi real-time untuk setiap reservasi dan pre-order yang masuk.',
  },
  {
    icon: '📍',
    title: 'Denah Meja Digital',
    desc: 'Atur layout meja restoran secara digital dan kelola kapasitas dengan presisi.',
  },
  {
    icon: '💳',
    title: 'Laporan Keuangan',
    desc: 'Laporan harian, mingguan, dan bulanan secara otomatis dan terstruktur.',
  },
];

const MerchantSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      id="merchant"
      ref={sectionRef}
      className="py-20 lg:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a0a0a 0%, #2d0a0a 30%, #1a1a2e 70%, #0f0f1e 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-pattern opacity-5" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-900/5 rounded-full blur-3xl" />

      {/* Floating particles */}
      <div className="absolute top-20 left-10 w-1 h-1 bg-red-400 rounded-full opacity-60 animate-float-slow" />
      <div className="absolute top-40 right-20 w-1.5 h-1.5 bg-orange-400 rounded-full opacity-40 animate-float-slow delay-300" />
      <div className="absolute bottom-32 left-1/4 w-1 h-1 bg-red-300 rounded-full opacity-50 animate-float-slow delay-500" />
      <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-red-500 rounded-full opacity-30 animate-float-slow delay-200" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Dashboard Mockup */}
          <div className="reveal-left order-2 lg:order-1">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-red-500/20 to-orange-500/10 rounded-3xl blur-xl" />

              {/* Dashboard Card */}
              <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
                <img src="/images/merchant_dashboard.jpg" alt="Merchant Dashboard" className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="reveal-right order-1 lg:order-2 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                🏪 Untuk Pemilik Restoran
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Kelola Restoran Lebih{' '}
                <span className="text-red-400">Cerdas</span>{' '}
                & Efisien
              </h2>
              <p className="text-white/60 mt-4 text-lg leading-relaxed">
                Bergabunglah dengan ratusan pemilik restoran yang telah menggunakan BookEat Merchant untuk meningkatkan pengalaman pelanggan dan pendapatan bisnis.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {merchantFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-red-500/30 rounded-2xl p-4 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-xl mb-2">{feat.icon}</div>
                  <h4 className="text-white font-bold text-sm mb-1">{feat.title}</h4>
                  <p className="text-white/50 text-xs leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>



            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                '✅ Gratis 3 Bulan Pertama',
                '🔒 Data Aman & Terenkripsi',
                '🎯 Dukungan 24/7',
              ].map((badge) => (
                <span key={badge} className="text-white/50 text-xs font-medium bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MerchantSection;
