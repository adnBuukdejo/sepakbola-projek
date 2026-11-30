import { useState } from 'react';
import { TOURNAMENTS } from '../data/footballData';
import { SafeImage } from './SafeImage';

export function TournamentsSection() {
  const [expandedId, setExpandedId] = useState<string>(TOURNAMENTS[0].id);

  return (
    <section id="turnamen" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-emerald-700 mb-2">
            03. Panggung Paling Bergengsi
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Turnamen & Penghargaan Terbesar di Dunia
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Biar makin paham saat nonton bareng atau ngobrol bola, ini dia empat ajang paling bergengsi di dunia sepak bola internasional.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-slate-200 relative flex-1 min-h-[240px]">
              <SafeImage
                src="/src/assets/images/championship_night_pitch_1796022071188.jpg"
                alt="Perayaan malam final kejuaraan sepak bola internasional dengan konfeti di stadion"
                className="w-full h-full object-cover"
                fallbackTitle="Final Turnamen Internasional"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex items-end p-6">
                <div>
                  <p className="text-xs font-medium text-emerald-400">
                    Piala Dunia · Liga Champions · Euro
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-1">
                    Mimpi Setiap Pemain & Suporter
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 relative aspect-4/3">
              <SafeImage
                src="/src/assets/images/players_action_match_1796022071576.jpg"
                alt="Dua pemain sepak bola berebut bola di lapangan hijau malam hari"
                className="w-full h-full object-cover"
                fallbackTitle="Aksi Laga Internasional"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-5">
                <p className="text-sm font-medium text-slate-100">
                  Persaingan level tertinggi mempertemukan pemain terbaik dari seluruh dunia.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {TOURNAMENTS.map((tournament) => {
              const isOpen = expandedId === tournament.id;
              return (
                <div
                  key={tournament.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(tournament.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-6 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-2xl"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`text-xs font-medium ${
                          isOpen ? 'text-emerald-400' : 'text-slate-500'
                        }`}
                      >
                        {tournament.shortTag}
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isOpen ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        Rekor: {tournament.recordHolder}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                      {tournament.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm sm:text-base leading-relaxed ${
                        isOpen ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {tournament.summary}
                    </p>

                    {isOpen && (
                      <div className="mt-5 pt-5 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-xs font-medium text-slate-400 mb-1">
                            Jadwal & Peserta
                          </p>
                          <p className="text-slate-200 leading-snug">
                            {tournament.schedule} · {tournament.participants}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-400 mb-1">
                            Cara Kerjanya
                          </p>
                          <p className="text-slate-200 leading-snug">{tournament.howItWorks}</p>
                        </div>
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
