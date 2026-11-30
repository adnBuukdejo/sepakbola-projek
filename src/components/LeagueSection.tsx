import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { LEAGUES, type LeagueInfo } from '../data/footballData';
import { SafeImage } from './SafeImage';

const COUNTRY_FILTERS = ['Semua', 'Inggris', 'Spanyol', 'Italia', 'Jerman', 'Prancis'] as const;
type CountryFilter = (typeof COUNTRY_FILTERS)[number];

export function LeagueSection() {
  const [selectedCountry, setSelectedCountry] = useState<CountryFilter>('Semua');
  const [activeLeague, setActiveLeague] = useState<LeagueInfo>(LEAGUES[0]);

  const filteredLeagues =
    selectedCountry === 'Semua'
      ? LEAGUES
      : LEAGUES.filter((league) => league.country === selectedCountry);

  const handleSelectFilter = (country: CountryFilter) => {
    setSelectedCountry(country);
    const nextList =
      country === 'Semua' ? LEAGUES : LEAGUES.filter((l) => l.country === country);
    if (nextList.length > 0 && !nextList.some((l) => l.id === activeLeague.id)) {
      setActiveLeague(nextList[0]);
    }
  };

  return (
    <section id="liga" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700 mb-2">
              01. Kompetisi Domestik Terbaik
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              5 Liga Top Eropa yang Wajib Kamu Tahu
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Setiap negara besar di Eropa punya liga utama dengan gaya main berbeda. Klik salah satu liga di bawah untuk melihat alasan kenapa liga tersebut terkenal.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter negara liga"
          >
            {COUNTRY_FILTERS.map((country) => {
              const isActive = selectedCountry === country;
              return (
                <button
                  key={country}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(country)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {country}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-3">
            {filteredLeagues.map((league) => {
              const isSelected = activeLeague.id === league.id;
              return (
                <button
                  key={league.id}
                  type="button"
                  onClick={() => setActiveLeague(league)}
                  className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-medium mb-1 ${
                        isSelected ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      <span>{league.country}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="tabular-nums">{league.teamsCount} Klub</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="tabular-nums">Berdiri {league.founded}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight truncate">
                      {league.name}
                    </h3>
                    <p
                      className={`text-sm mt-1 line-clamp-2 ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {league.summary}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isSelected ? 'text-emerald-400 translate-x-0.5' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
            <div className="aspect-video w-full overflow-hidden bg-slate-900 relative">
              <SafeImage
                src="/src/assets/images/football_on_pitch_1796022070736.jpg"
                alt="Bola pertandingan resmi di atas rumput stadion malam hari"
                className="w-full h-full object-cover"
                fallbackTitle={activeLeague.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent flex items-end p-6">
                <div>
                  <p className="text-xs font-medium text-emerald-400">
                    {activeLeague.country} · <span className="tabular-nums">{activeLeague.teamsCount} Tim</span>
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mt-0.5">
                    {activeLeague.name}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-1.5">
                  Kenapa Liga Ini Terkenal?
                </h4>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeLeague.whyFamous}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">Gaya Permainan</p>
                  <p className="text-sm font-medium text-slate-900 leading-snug">
                    {activeLeague.playingStyle}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">Pemegang Rekor Juara</p>
                  <p className="text-sm font-medium text-slate-900 leading-snug tabular-nums">
                    {activeLeague.recordChampion}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs font-medium text-slate-500 mb-2">Klub Ikonik</p>
                <p className="text-sm font-semibold text-slate-800">
                  {activeLeague.topClubs.join(' · ')}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <p className="text-xs font-semibold text-emerald-700 mb-1">Fakta Seru</p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeLeague.funFact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
