import { ArrowDown } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { SafeImage } from './components/SafeImage';
import { LeagueSection } from './components/LeagueSection';
import { ClubsPlayersSection } from './components/ClubsPlayersSection';
import { TournamentsSection } from './components/TournamentsSection';
import { QuizSection } from './components/QuizSection';
import { HERO_STATS } from './data/footballData';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar onJumpToQuiz={() => scrollToSection('kuis')} />

      <main className="flex-1">
        <section id="beranda" className="bg-slate-50 pt-10 pb-14 sm:pt-14 sm:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-sm font-semibold text-emerald-700 mb-3">
                  Panduan Sepak Bola Internasional · Bahasa Mudah Dipahami
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.03] text-balance">
                  Kenal Lebih Dekat Dunia Sepak Bola Internasional
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Mulai dari 5 liga top Eropa, klub raksasa, pemain bintang favorit, sampai cara kerja Piala Dunia dan Liga Champions — dirangkum simpel dan seru buat kamu ikuti.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('liga')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] rounded-lg transition-all min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Mulai Jelajahi
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('klub-pemain')}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Lihat Klub & Pemain
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-full min-h-[280px] sm:min-h-[360px] bg-slate-900">
                  <SafeImage
                    src="/src/assets/images/hero_stadium_night_1796022070034.jpg"
                    alt="Stadion sepak bola Eropa megah pada malam hari dengan rumput hijau terang"
                    className="w-full h-full object-cover"
                    fallbackTitle="Stadion Sepak Bola Eropa"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent flex items-end p-6">
                    <p className="text-sm font-medium text-white">
                      Malam pertandingan Liga Champions di stadion berkapasitas puluhan ribu suporter.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl border border-slate-200 p-5"
                >
                  <p className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-slate-800 mt-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <LeagueSection />
        <ClubsPlayersSection />
        <TournamentsSection />
        <QuizSection />
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-display text-xl font-bold text-slate-900">BolaDunia</span>
            <span aria-hidden="true">·</span>
            <span>Panduan Sepak Bola Internasional</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#liga" className="hover:text-slate-900 transition-colors">
              Liga Top
            </a>
            <a href="#klub-pemain" className="hover:text-slate-900 transition-colors">
              Klub & Pemain
            </a>
            <a href="#turnamen" className="hover:text-slate-900 transition-colors">
              Turnamen
            </a>
            <a href="#kuis" className="hover:text-slate-900 transition-colors">
              Kuis Bola
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
