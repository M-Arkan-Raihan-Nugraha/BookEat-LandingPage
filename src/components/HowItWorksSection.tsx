import { useEffect, useRef } from 'react';

const steps = [
  {
    number: '01',
    icon: '🔍',
    title: 'Cari Restoran',
    description: 'Temukan restoran favorit dari 500+ pilihan di seluruh kota. Filter berdasarkan lokasi, jenis masakan, atau rating.',
    color: 'from-red-500 to-rose-600',
  },
  {
    number: '02',
    icon: '🪑',
    title: 'Pilih Meja',
    description: 'Pilih meja secara visual dari denah interaktif. Lihat posisi, kapasitas, dan ketersediaan meja secara real-time.',
    color: 'from-orange-500 to-amber-600',
  },
  {
    number: '03',
    icon: '🍽️',
    title: 'Pre-Order Menu',
    description: 'Pesan makanan favoritmu sebelum tiba di restoran. Pilih dari menu lengkap dan kustomisasi sesuai selera.',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    number: '04',
    icon: '✅',
    title: 'Nikmati!',
    description: 'Tiba di restoran, duduk, dan makanan siap disajikan. Pengalaman makan tanpa menunggu, langsung menikmati!',
    color: 'from-green-500 to-emerald-600',
  },
];



const HowItWorksSection = () => {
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
    <>
      {/* How It Works */}
      <section ref={sectionRef} className="py-20 lg:py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-200 to-transparent" />
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-red-50 rounded-full blur-3xl -translate-y-1/2 opacity-60" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="reveal">
              <span className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                🚀 Cara Kerja
              </span>
            </div>
            <h2 className="reveal delay-100 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Hanya <span className="gradient-text">4 Langkah</span> Mudah
            </h2>
            <p className="reveal delay-200 text-gray-600 text-lg">
              Dari download hingga makan di restoran, prosesnya sangat mudah dan cepat.
            </p>
          </div>

          {/* Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="reveal feature-card relative bg-white rounded-3xl p-6 border border-gray-100 shadow-sm text-center"
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-3 w-6 z-10">
                    <svg viewBox="0 0 24 12" fill="none" className="w-full">
                      <path d="M0 6h20M16 2l4 4-4 4" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 2" opacity="0.5" />
                    </svg>
                  </div>
                )}

                {/* Number Badge */}
                <div className="relative inline-flex mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white rounded-full flex items-center justify-center text-[9px] font-extrabold shadow-md">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-gray-900 font-extrabold text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
};

export default HowItWorksSection;
