import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const scrollToDownload = () => {
    const el = document.querySelector('#download');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-red-50/30 to-orange-50/20 pt-16"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-pattern opacity-40" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-red-100/40 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl animate-blob delay-400" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-rose-100/30 rounded-full blur-2xl" />

      {/* Floating food emoji decorations */}
      <div className="absolute top-32 left-8 text-3xl opacity-20 animate-float-slow delay-100 hidden lg:block">🍽️</div>
      <div className="absolute top-48 right-16 text-2xl opacity-20 animate-float-slow delay-300 hidden lg:block">🥗</div>
      <div className="absolute bottom-40 left-20 text-3xl opacity-20 animate-float-slow delay-500 hidden lg:block">☕</div>
      <div className="absolute bottom-32 right-24 text-2xl opacity-20 animate-float-slow delay-200 hidden lg:block">🍜</div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-4rem)]">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
            {/* Badge */}

            {/* Headline */}
            <div className="reveal delay-100">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
                Pesan Meja &{' '}
                <span className="gradient-text">Pre-Order</span>{' '}
                Makanan dalam Satu{' '}
                <span className="relative inline-block">
                  Genggaman
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                    <path d="M2 10 C50 4, 150 4, 198 10" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <div className="reveal delay-200">
              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Pilih meja favorit, pesan makanan sebelum tiba, dan nikmati pengalaman makan tanpa menunggu.
                Lebih dari <strong className="text-gray-900">500+ restoran</strong> siap melayani Anda.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="reveal delay-300 flex flex-col sm:flex-row gap-4">
              <a
                href="https://github.com/zielabs/BookEat/releases/latest/download/BookEat.apk"
                className="btn-shimmer text-white px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 shadow-xl shadow-red-200/60"
              >
                Download
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>

            {/* Social Proof */}
            <div className="reveal delay-400 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pt-2">
              <div className="flex -space-x-3">
                {['🧑‍💼', '👩‍🍳', '🧑‍💻', '👩‍🦰', '🧑'].map((emoji, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-red-400 to-orange-400 border-2 border-white flex items-center justify-center text-sm shadow-md"
                  >
                    {emoji}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                  <span className="text-sm font-bold text-gray-800 ml-1">4.9</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Dipercaya 50.000+ pengguna aktif</p>
              </div>

              <div className="hidden sm:block w-px h-10 bg-gray-200" />

              <div className="flex gap-4">
                <div className="stat-card pl-3 py-1">
                  <p className="text-xl font-extrabold text-gray-900">500+</p>
                  <p className="text-xs text-gray-500">Restoran</p>
                </div>
                <div className="stat-card pl-3 py-1">
                  <p className="text-xl font-extrabold text-gray-900">50K+</p>
                  <p className="text-xs text-gray-500">Pengguna</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Phone Mockup */}
          <div className="reveal-right delay-200 relative flex items-center justify-center lg:justify-end">
            <div className="relative">
              {/* Glow circle behind phone */}
              <div className="absolute inset-0 scale-90 bg-gradient-to-br from-red-400/20 to-orange-300/20 rounded-full blur-3xl" />

              {/* Decorative ring */}
              <div className="absolute -inset-6 border-2 border-red-100/50 rounded-full animate-spin-slow opacity-50 hidden lg:block" />
              <div className="absolute -inset-12 border border-red-50 rounded-full animate-spin-slow opacity-30 hidden lg:block" style={{ animationDirection: 'reverse', animationDuration: '12s' }} />

              {/* Phone Container */}
              <div className="animate-float relative">
                {/* Flutter App Mockup - Custom SVG Phone */}
                <div className="relative w-[280px] sm:w-[320px] lg:w-[360px]">
                  <img 
                    src="/images/home_page.png" 
                    alt="BookEat Application" 
                    className="w-full h-auto drop-shadow-2xl"
                  />
                </div>

                </div>
              </div>
            </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-gray-400 font-medium">Scroll</span>
        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
