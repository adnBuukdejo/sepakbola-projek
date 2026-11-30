import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CLUBS, PLAYERS, type ClubInfo, type PlayerInfo } from '../data/footballData';

type ActiveTab = 'klub' | 'pemain';
type PositionFilter = 'Semua' | 'Penyerang' | 'Gelandang';

export function ClubsPlayersSection() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('klub');
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState<PositionFilter>('Semua');
  const [selectedClub, setSelectedClub] = useState<ClubInfo | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerInfo | null>(null);

  const [compareLeftId, setCompareLeftId] = useState<string>(PLAYERS[0].id);
  const [compareRightId, setCompareRightId] = useState<string>(PLAYERS[3].id);

  const filteredClubs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CLUBS;
    return CLUBS.filter(
      (club) =>
        club.name.toLowerCase().includes(q) ||
        club.country.toLowerCase().includes(q) ||
        club.league.toLowerCase().includes(q) ||
        club.nickname.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredPlayers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PLAYERS.filter((player) => {
      const matchesPos = positionFilter === 'Semua' || player.position === positionFilter;
      const matchesQuery =
        !q ||
        player.name.toLowerCase().includes(q) ||
        player.club.toLowerCase().includes(q) ||
        player.nationality.toLowerCase().includes(q);
      return matchesPos && matchesQuery;
    });
  }, [searchQuery, positionFilter]);

  const compareLeft = PLAYERS.find((p) => p.id === compareLeftId) || PLAYERS[0];
  const compareRight = PLAYERS.find((p) => p.id === compareRightId) || PLAYERS[1];

  return (
    <section id="klub-pemain" className="py-16 sm:py-20 border-t border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700 mb-2">
              02. Klub & Bintang Lapangan
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Klub Raksasa & Pemain Paling Terkenal
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Pilih tab untuk melihat klub-klub top Eropa atau profil pemain bintang dunia. Klik kartu mana saja untuk membaca info lengkapnya.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Pilih kategori klub atau pemain"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'klub'}
              onClick={() => setActiveTab('klub')}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                activeTab === 'klub'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Klub Raksasa ({CLUBS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pemain'}
              onClick={() => setActiveTab('pemain')}
              className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                activeTab === 'pemain'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pemain Bintang ({PLAYERS.length})
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'klub'
                  ? 'Cari klub, negara, atau liga...'
                  : 'Cari nama pemain, klub, atau negara...'
              }
              aria-label="Cari klub atau pemain"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 min-h-[44px]"
            />
          </div>

          {activeTab === 'pemain' && (
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
              {(['Semua', 'Penyerang', 'Gelandang'] as PositionFilter[]).map((pos) => {
                const isActive = positionFilter === pos;
                return (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setPositionFilter(pos)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {pos}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {activeTab === 'klub' ? (
          filteredClubs.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-xl border border-slate-200">
              <p className="text-slate-700 font-medium">
                Tidak ada klub yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 px-4 py-2 text-sm font-semibold text-emerald-700 hover:underline cursor-pointer"
              >
                Tampilkan semua klub
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredClubs.map((club) => (
                <button
                  key={club.id}
                  type="button"
                  onClick={() => setSelectedClub(club)}
                  className="text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-400 transition-all flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium text-slate-500">
                        {club.country} · {club.league}
                      </span>
                      <span
                        className="w-3 h-3 rounded-sm shrink-0"
                        style={{ backgroundColor: club.accentHex }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                      {club.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Julukan: {club.nickname}</p>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed line-clamp-3">
                      {club.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono tabular-nums font-semibold text-slate-800">
                      {club.uclTitles} UCL · {club.leagueTitles} Liga
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      Detail <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-10">
            {filteredPlayers.length === 0 ? (
              <div className="p-10 text-center bg-white rounded-xl border border-slate-200">
                <p className="text-slate-700 font-medium">
                  Tidak ada pemain yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setPositionFilter('Semua');
                  }}
                  className="mt-3 px-4 py-2 text-sm font-semibold text-emerald-700 hover:underline cursor-pointer"
                >
                  Reset filter pemain
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredPlayers.map((player) => (
                  <button
                    key={player.id}
                    type="button"
                    onClick={() => setSelectedPlayer(player)}
                    className="text-left bg-white rounded-xl border border-slate-200 p-5 hover:border-slate-400 transition-all flex flex-col justify-between group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs font-medium text-slate-500">
                          {player.nationality} · {player.position}
                        </span>
                        <span className="font-display text-2xl font-bold text-slate-300 tabular-nums leading-none">
                          #{player.jerseyNumber}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight group-hover:text-emerald-700 transition-colors">
                        {player.name}
                      </h3>
                      <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                        {player.club}
                      </p>
                      <p className="text-sm text-slate-600 mt-3 leading-relaxed line-clamp-3">
                        {player.whyCool}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono tabular-nums font-semibold text-slate-800">
                        {player.careerGoals}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        Profil <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Bandingkan 2 Pemain Bintang
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    Pilih dua pemain favoritmu untuk melihat perbandingan kemampuan utamanya.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <select
                    aria-label="Pilih pemain pertama"
                    value={compareLeftId}
                    onChange={(e) => setCompareLeftId(e.target.value)}
                    className="px-3 py-2 text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 min-h-[42px] cursor-pointer"
                  >
                    {PLAYERS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.club})
                      </option>
                    ))}
                  </select>
                  <span className="text-xs font-semibold text-slate-400 text-center">vs</span>
                  <select
                    aria-label="Pilih pemain kedua"
                    value={compareRightId}
                    onChange={(e) => setCompareRightId(e.target.value)}
                    className="px-3 py-2 text-sm font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-900 min-h-[42px] cursor-pointer"
                  >
                    {PLAYERS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.club})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                {[
                  { label: 'Kecepatan (Pace)', a: compareLeft.paceScore, b: compareRight.paceScore },
                  { label: 'Akurasi Tembakan', a: compareLeft.shootingScore, b: compareRight.shootingScore },
                  { label: 'Kelincahan Dribel', a: compareLeft.dribblingScore, b: compareRight.dribblingScore },
                  { label: 'Umpan & Visi', a: compareLeft.passingScore, b: compareRight.passingScore },
                ].map((stat) => (
                  <div key={stat.label} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span className="font-mono tabular-nums text-emerald-700">{stat.a}</span>
                      <span>{stat.label}</span>
                      <span className="font-mono tabular-nums text-slate-900">{stat.b}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden flex justify-end">
                        <div
                          className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                          style={{ width: `${stat.a}%` }}
                        />
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-slate-900 rounded-full transition-all duration-300"
                          style={{ width: `${stat.b}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span>{compareLeft.name}</span>
                      <span>{compareRight.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedClub && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="club-modal-title"
          onClick={() => setSelectedClub(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-7 border-b border-slate-100 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {selectedClub.country} · {selectedClub.league}
                </p>
                <h3
                  id="club-modal-title"
                  className="font-display text-3xl font-bold text-slate-900 mt-1"
                >
                  {selectedClub.name}
                </h3>
                <p className="text-sm text-emerald-700 font-medium">
                  Julukan: {selectedClub.nickname}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClub(null)}
                aria-label="Tutup detail klub"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {selectedClub.summary}
              </p>

              <div className="grid grid-cols-3 gap-3 py-4 border-y border-slate-100 text-center">
                <div>
                  <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    {selectedClub.uclTitles}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Liga Champions</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    {selectedClub.leagueTitles}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Juara Liga</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    {selectedClub.capacity}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Kapasitas Stadion</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-slate-900">Stadion Kandang: </span>
                  <span className="text-slate-600">{selectedClub.stadium}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Ciri Khas Main: </span>
                  <span className="text-slate-600">{selectedClub.signatureStyle}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-emerald-700 mb-1">Fakta Menarik</p>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedClub.funFact}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedPlayer && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="player-modal-title"
          onClick={() => setSelectedPlayer(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 sm:p-7 border-b border-slate-100 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {selectedPlayer.nationality} · {selectedPlayer.position} · Nomor #{selectedPlayer.jerseyNumber}
                </p>
                <h3
                  id="player-modal-title"
                  className="font-display text-3xl font-bold text-slate-900 mt-1"
                >
                  {selectedPlayer.name}
                </h3>
                <p className="text-sm text-emerald-700 font-medium">{selectedPlayer.club}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlayer(null)}
                aria-label="Tutup profil pemain"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div className="grid grid-cols-2 gap-4 py-4 border-b border-slate-100">
                <div>
                  <p className="text-xs text-slate-500">Total Gol Karier</p>
                  <p className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {selectedPlayer.careerGoals}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Trofi Utama</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1 leading-snug">
                    {selectedPlayer.majorTrophies}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-semibold text-slate-900">Kelebihan Utama: </span>
                  <span className="text-slate-600">{selectedPlayer.mainStrength}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-emerald-700 mb-1">Kenapa Wajib Kamu Tau?</p>
                <p className="text-sm text-slate-700 leading-relaxed">{selectedPlayer.whyCool}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
