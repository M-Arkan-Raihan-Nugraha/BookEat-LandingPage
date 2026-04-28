import { useEffect, useRef } from 'react';

const features = [
  {
    icon: '🗺️',
    emoji_bg: 'from-red-400 to-rose-500',
    title: 'Visual Table Selection',
    subtitle: 'Pilih Meja Favoritmu',
    description:
      'Pilih meja langsung dari denah interaktif restoran. Lihat posisi meja, kapasitas, dan ketersediaan secara real-time sebelum memesan.',
    highlights: ['Denah interaktif 2D', 'Status real-time', 'Filter kapasitas meja'],
    color: 'red',
  },
  {
    icon: '🍽️',
    emoji_bg: 'from-orange-400 to-amber-500',
    title: 'Pre-Order Menu',
    subtitle: 'Pesan Sebelum Tiba',
    description:
      'Pesan makanan favorit sebelum sampai di restoran. Hindari antrean panjang dan nikmati makan langsung saat duduk.',
    highlights: ['Browse menu lengkap', 'Kustomisasi pesanan', 'Estimasi waktu saji'],
    color: 'orange',
  },
  {
    icon: '⚡',
    emoji_bg: 'from-green-400 to-emerald-500',
    title: 'Realtime Confirmation',
    subtitle: 'Status Langsung Update',
    description:
      'Status reservasi dan pre-order Anda langsung terupdate secara real-time. Dapatkan notifikasi push untuk setiap perubahan status.',
    highlights: ['Notifikasi push instant', 'Status tracking live', 'Konfirmasi otomatis'],
    color: 'green',
  },
];

const FeaturesSection = () => {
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

  const badgeMap: Record<string, string> = {
    red: 'bg-red-100 text-red-700',
    orange: 'bg-orange-100 text-orange-700',
    green: 'bg-green-100 text-green-700',
  };

  return (
    <section id="fitur" ref={sectionRef} className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/4 left-0 w-48 h-48 bg-orange-50 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
              ✨ Fitur Unggulan
            </span>
          </div>
          <h2 className="reveal delay-100 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Semua yang Kamu Butuhkan dalam{' '}
            <span className="gradient-text">Satu Aplikasi</span>
          </h2>
          <p className="reveal delay-200 text-lg text-gray-600 leading-relaxed">
            Dari memilih meja hingga pre-order makanan, BookEat menghadirkan pengalaman kuliner yang seamless dan menyenangkan.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`reveal feature-card bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="mb-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.emoji_bg} flex items-center justify-center text-2xl shadow-lg`}>
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <div className="mb-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${badgeMap[feature.color]}`}>
                  {feature.subtitle}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mt-3 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{feature.description}</p>

              {/* Highlights */}
              <div className="space-y-1.5 mb-4">
                {feature.highlights.map((hl) => (
                  <div key={hl} className="flex items-center gap-2 text-sm text-gray-700">
                    <svg className={`w-4 h-4 flex-shrink-0 ${feature.color === 'red' ? 'text-red-500' : feature.color === 'orange' ? 'text-orange-500' : 'text-green-500'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {hl}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom stats row */}
        <div className="reveal delay-300 mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '500+', label: 'Restoran Partner', icon: '🏪' },
            { value: '50K+', label: 'Pengguna Aktif', icon: '👥' },
            { value: '200K+', label: 'Reservasi Berhasil', icon: '✅' },
            { value: '4.9⭐', label: 'Rating App Store', icon: '⭐' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-4 text-center border border-red-100/50"
            >
              <div className="text-2xl mb-1">{stat.icon}</div>
              <p className="text-2xl lg:text-3xl font-extrabold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
