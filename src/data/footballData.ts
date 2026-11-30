export interface LeagueInfo {
  id: string;
  name: string;
  country: 'Inggris' | 'Spanyol' | 'Italia' | 'Jerman' | 'Prancis';
  teamsCount: number;
  founded: number;
  playingStyle: string;
  summary: string;
  whyFamous: string;
  topClubs: string[];
  recordChampion: string;
  funFact: string;
}

export interface ClubInfo {
  id: string;
  name: string;
  nickname: string;
  country: string;
  league: string;
  stadium: string;
  capacity: string;
  uclTitles: number;
  leagueTitles: number;
  summary: string;
  signatureStyle: string;
  funFact: string;
  accentHex: string;
}

export interface PlayerInfo {
  id: string;
  name: string;
  nationality: string;
  club: string;
  position: 'Penyerang' | 'Gelandang' | 'Bek';
  jerseyNumber: number;
  age: number;
  mainStrength: string;
  careerGoals: string;
  majorTrophies: string;
  whyCool: string;
  paceScore: number;
  shootingScore: number;
  dribblingScore: number;
  passingScore: number;
}

export interface TournamentInfo {
  id: string;
  name: string;
  shortTag: string;
  schedule: string;
  participants: string;
  recordHolder: string;
  summary: string;
  howItWorks: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const HERO_STATS = [
  { value: '5', label: 'Liga Top Eropa', detail: 'Kompetisi paling sering ditonton' },
  { value: '15', label: 'Trofi UCL Real Madrid', detail: 'Rekor terbanyak sepanjang masa' },
  { value: '211', label: 'Negara Anggota FIFA', detail: 'Lebih banyak dari anggota PBB' },
  { value: '4 Thn', label: 'Jadwal Piala Dunia', detail: 'Turnamen terbesar antar negara' },
];

export const LEAGUES: LeagueInfo[] = [
  {
    id: 'premier-league',
    name: 'Premier League',
    country: 'Inggris',
    teamsCount: 20,
    founded: 1992,
    playingStyle: 'Cepat, fisik kuat, dan penuh drama sampai menit akhir',
    summary:
      'Liga paling populer di dunia dengan intensitas pertandingan yang tinggi dari awal sampai akhir musim.',
    whyFamous:
      'Hampir setiap pekan ada pertandingan besar antar tim papan atas, stadionnya selalu penuh, dan tim papan bawah pun sering mengejutkan tim raksasa.',
    topClubs: ['Manchester City', 'Arsenal', 'Liverpool', 'Manchester United', 'Chelsea'],
    recordChampion: 'Manchester United (20 gelar liga Inggris)',
    funFact: 'Ditonton di lebih dari 180 negara setiap akhir pekan.',
  },
  {
    id: 'la-liga',
    name: 'La Liga',
    country: 'Spanyol',
    teamsCount: 20,
    founded: 1929,
    playingStyle: 'Teknik tinggi, umpan pendek rapi, dan skill individu',
    summary:
      'Rumah bagi dua klub paling terkenal di dunia: Real Madrid dan Barcelona, lengkap dengan laga panas El Clásico.',
    whyFamous:
      'Klub-klub Spanyol paling sering mendominasi trofi Eropa dalam dua dekade terakhir dan sering melahirkan pemenang Ballon d’Or.',
    topClubs: ['Real Madrid', 'Barcelona', 'Atlético Madrid', 'Athletic Bilbao'],
    recordChampion: 'Real Madrid (36 gelar La Liga)',
    funFact: 'Pertandingan Real Madrid vs Barcelona disebut El Clásico dan ditonton ratusan juta orang.',
  },
  {
    id: 'serie-a',
    name: 'Serie A',
    country: 'Italia',
    teamsCount: 20,
    founded: 1898,
    playingStyle: 'Taktik cerdas, pertahanan disiplin, dan serangan balik tajam',
    summary:
      'Liga klasik penuh sejarah dengan klub legendaris asal Milan, Turin, dan Roma yang terkenal jago strategi.',
    whyFamous:
      'Banyak pelatih top dan bek legendaris dunia lahir di sini. Persaingan juara beberapa musim terakhir juga makin ketat.',
    topClubs: ['AC Milan', 'Inter Milan', 'Juventus', 'Napoli', 'AS Roma'],
    recordChampion: 'Juventus (36 gelar Scudetto)',
    funFact: 'Trofi juara Serie A punya sebutan keren: Scudetto (perisai kecil bendera Italia di jersey).',
  },
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    country: 'Jerman',
    teamsCount: 18,
    founded: 1963,
    playingStyle: 'Menyerang total, tempo tinggi, dan banyak gol',
    summary:
      'Liga dengan rata-rata penonton stadion tertinggi di dunia dan paling banyak memberi kesempatan main ke pemain muda.',
    whyFamous:
      'Suasana stadion di Jerman super meriah, harga tiket lebih ramah suporter, dan rata-rata gol per pertandingannya sangat tinggi.',
    topClubs: ['Bayern Munich', 'Borussia Dortmund', 'Bayer Leverkusen', 'RB Leipzig'],
    recordChampion: 'Bayern Munich (33 gelar Bundesliga)',
    funFact: 'Tribun selatan stadion Dortmund bisa menampung hampir 25.000 suporter berdiri sekaligus.',
  },
  {
    id: 'ligue-1',
    name: 'Ligue 1',
    country: 'Prancis',
    teamsCount: 18,
    founded: 1932,
    playingStyle: 'Atletis, cepat, dan penuh talenta muda berbakat',
    summary:
      'Liga utama Prancis yang terkenal sebagai tempat berkembangnya banyak bintang muda sebelum mendunia.',
    whyFamous:
      'Banyak pemain top Timnas Prancis dan bintang dunia memulai karier profesionalnya di sini sebelum pindah ke liga lain.',
    topClubs: ['Paris Saint-Germain', 'AS Monaco', 'Olympique Marseille', 'Lille'],
    recordChampion: 'Paris Saint-Germain (12 gelar Ligue 1)',
    funFact: 'Akademi klub-klub Prancis termasuk yang paling produktif mencetak pemain Piala Dunia.',
  },
];

export const CLUBS: ClubInfo[] = [
  {
    id: 'real-madrid',
    name: 'Real Madrid',
    nickname: 'Los Blancos',
    country: 'Spanyol',
    league: 'La Liga',
    stadium: 'Santiago Bernabéu',
    capacity: '85.000',
    uclTitles: 15,
    leagueTitles: 36,
    summary:
      'Klub tersukses di Liga Champions Eropa dengan mental juara yang sering membalikkan keadaan di menit akhir.',
    signatureStyle: 'Transisi cepat, pemain bintang di setiap lini, dan mental pantang menyerah.',
    funFact: 'Pernah menjuarai Liga Champions 3 kali berturut-turut (2016, 2017, 2018).',
    accentHex: '#1E3A8A',
  },
  {
    id: 'man-city',
    name: 'Manchester City',
    nickname: 'The Citizens',
    country: 'Inggris',
    league: 'Premier League',
    stadium: 'Etihad Stadium',
    capacity: '53.400',
    uclTitles: 1,
    leagueTitles: 10,
    summary:
      'Klub paling dominan di Inggris dalam beberapa tahun terakhir lewat permainan penguasaan bola yang sangat rapi.',
    signatureStyle: 'Umpan pendek sabar, menekan lawan sejak garis depan, dan pergerakan terstruktur.',
    funFact: 'Meraih Treble Winners (Premier League, FA Cup, dan Liga Champions) pada tahun 2023.',
    accentHex: '#0284C7',
  },
  {
    id: 'barcelona',
    name: 'FC Barcelona',
    nickname: 'Blaugrana',
    country: 'Spanyol',
    league: 'La Liga',
    stadium: 'Spotify Camp Nou',
    capacity: '99.354',
    uclTitles: 5,
    leagueTitles: 27,
    summary:
      'Klub ikonik yang terkenal dengan akademi La Masia, tempat lahirnya legenda seperti Lionel Messi hingga Lamine Yamal.',
    signatureStyle: 'Permainan operan cepat (Tiki-Taka) dan mengandalkan talenta muda akademi.',
    funFact: 'Stadion Camp Nou adalah stadion sepak bola terbesar di Eropa.',
    accentHex: '#991B1B',
  },
  {
    id: 'liverpool',
    name: 'Liverpool',
    nickname: 'The Reds',
    country: 'Inggris',
    league: 'Premier League',
    stadium: 'Anfield',
    capacity: '61.276',
    uclTitles: 6,
    leagueTitles: 19,
    summary:
      'Klub tersukses Inggris di kompetisi Eropa dengan atmosfer stadion Anfield yang terkenal bikin lawan tertekan.',
    signatureStyle: 'Pressing agresif dan serangan balik kilat dari sisi sayap.',
    funFact: 'Lagu kebangsaan suporternya "You’ll Never Walk Alone" dinyanyikan sebelum setiap laga kandang.',
    accentHex: '#DC2626',
  },
  {
    id: 'bayern-munich',
    name: 'Bayern Munich',
    nickname: 'Die Roten',
    country: 'Jerman',
    league: 'Bundesliga',
    stadium: 'Allianz Arena',
    capacity: '75.024',
    uclTitles: 6,
    leagueTitles: 33,
    summary:
      'Raksasa Jerman yang sangat konsisten meraih trofi domestik maupun tampil tajam di Liga Champions.',
    signatureStyle: 'Disiplin tinggi, serangan sayap berbahaya, dan efisiensi mencetak gol.',
    funFact: 'Bagian luar stadion Allianz Arena bisa menyala berubah warna sesuai tim yang bertanding.',
    accentHex: '#B91C1C',
  },
  {
    id: 'arsenal',
    name: 'Arsenal',
    nickname: 'The Gunners',
    country: 'Inggris',
    league: 'Premier League',
    stadium: 'Emirates Stadium',
    capacity: '60.704',
    uclTitles: 0,
    leagueTitles: 13,
    summary:
      'Klub London Utara yang terkenal dengan permainan atraktif dan skuad muda berenergi tinggi.',
    signatureStyle: 'Kombinasi umpan cepat, pertahanan solid, dan eksekusi bola mati yang mematikan.',
    funFact: 'Satu-satunya klub Premier League yang juara tanpa kalah semusim penuh (musim 2003/2004).',
    accentHex: '#E11D48',
  },
  {
    id: 'ac-milan',
    name: 'AC Milan',
    nickname: 'Rossoneri',
    country: 'Italia',
    league: 'Serie A',
    stadium: 'San Siro',
    capacity: '75.817',
    uclTitles: 7,
    leagueTitles: 19,
    summary:
      'Klub penuh sejarah dari Italia yang menempati posisi kedua sebagai peraih gelar Liga Champions terbanyak.',
    signatureStyle: 'Serangan cepat berpadu tradisi pertahanan tangguh khas Italia.',
    funFact: 'Berbagi stadion ikonik San Siro bersama rival sekotanya, Inter Milan.',
    accentHex: '#9F1239',
  },
  {
    id: 'psg',
    name: 'Paris Saint-Germain',
    nickname: 'Les Parisiens',
    country: 'Prancis',
    league: 'Ligue 1',
    stadium: 'Parc des Princes',
    capacity: '47.929',
    uclTitles: 0,
    leagueTitles: 12,
    summary:
      'Klub paling dominan di Prancis dari kota Paris yang selalu diisi pemain cepat dan penuh trik.',
    signatureStyle: 'Kecepatan di lini sayap dan dominasi penguasaan bola di liga domestik.',
    funFact: 'Sering berkolaborasi dengan merek olahraga dan fashion sehingga jersey-nya populer di kalangan remaja.',
    accentHex: '#1D4ED8',
  },
];

export const PLAYERS: PlayerInfo[] = [
  {
    id: 'mbappe',
    name: 'Kylian Mbappé',
    nationality: 'Prancis',
    club: 'Real Madrid',
    position: 'Penyerang',
    jerseyNumber: 9,
    age: 27,
    mainStrength: 'Kecepatan lari eksplosif dan penyelesaian akhir tajam',
    careerGoals: '330+ Gol',
    majorTrophies: 'Piala Dunia 2018, Nations League',
    whyCool:
      'Juara Piala Dunia saat masih berumur 19 tahun dan mencetak hat-trick di final Piala Dunia 2022.',
    paceScore: 97,
    shootingScore: 90,
    dribblingScore: 92,
    passingScore: 81,
  },
  {
    id: 'bellingham',
    name: 'Jude Bellingham',
    nationality: 'Inggris',
    club: 'Real Madrid',
    position: 'Gelandang',
    jerseyNumber: 5,
    age: 23,
    mainStrength: 'Gelandang serba bisa yang rajin mencetak gol penentu',
    careerGoals: '90+ Gol',
    majorTrophies: 'Liga Champions 2024, La Liga',
    whyCool:
      'Sudah jadi kapten di usia sangat muda dan terkenal dengan selebrasi merentangkan kedua tangan.',
    paceScore: 82,
    shootingScore: 87,
    dribblingScore: 90,
    passingScore: 86,
  },
  {
    id: 'yamal',
    name: 'Lamine Yamal',
    nationality: 'Spanyol',
    club: 'Barcelona',
    position: 'Penyerang',
    jerseyNumber: 19,
    age: 19,
    mainStrength: 'Dribel kaki kiri lincah dan visi umpan luar biasa',
    careerGoals: '35+ Gol',
    majorTrophies: 'Piala Eropa (Euro) 2024',
    whyCool:
      'Menjuarai Euro 2024 bersama Spanyol saat baru berulang tahun ke-17 dan jadi inspirasi anak muda se-dunia.',
    paceScore: 89,
    shootingScore: 81,
    dribblingScore: 93,
    passingScore: 87,
  },
  {
    id: 'haaland',
    name: 'Erling Haaland',
    nationality: 'Norwegia',
    club: 'Manchester City',
    position: 'Penyerang',
    jerseyNumber: 9,
    age: 26,
    mainStrength: 'Kekuatan fisik besar, sundulan kuat, dan mesin gol kotak penalti',
    careerGoals: '280+ Gol',
    majorTrophies: 'Liga Champions 2023, Premier League',
    whyCool:
      'Memegang rekor gol terbanyak dalam satu musim Premier League (36 gol) di musim pertamanya.',
    paceScore: 89,
    shootingScore: 94,
    dribblingScore: 80,
    passingScore: 68,
  },
  {
    id: 'vinicius',
    name: 'Vinícius Jr.',
    nationality: 'Brasil',
    club: 'Real Madrid',
    position: 'Penyerang',
    jerseyNumber: 7,
    age: 26,
    mainStrength: 'Skill dribel satu lawan satu dan akselerasi di sisi kiri',
    careerGoals: '120+ Gol',
    majorTrophies: '2x Liga Champions, La Liga',
    whyCool:
      'Pemain spesialis laga besar yang dua kali mencetak gol di partai final Liga Champions.',
    paceScore: 95,
    shootingScore: 85,
    dribblingScore: 94,
    passingScore: 82,
  },
  {
    id: 'saka',
    name: 'Bukayo Saka',
    nationality: 'Inggris',
    club: 'Arsenal',
    position: 'Penyerang',
    jerseyNumber: 7,
    age: 25,
    mainStrength: 'Kontrol bola rapat, umpan silang akurat, dan tendangan melengkung',
    careerGoals: '85+ Gol',
    majorTrophies: 'FA Cup, Community Shield',
    whyCool:
      'Lulusan akademi Arsenal yang jadi tumpuan serangan klub sekaligus Timnas Inggris dengan sikap rendah hati.',
    paceScore: 87,
    shootingScore: 84,
    dribblingScore: 89,
    passingScore: 86,
  },
  {
    id: 'messi',
    name: 'Lionel Messi',
    nationality: 'Argentina',
    club: 'Inter Miami',
    position: 'Penyerang',
    jerseyNumber: 10,
    age: 39,
    mainStrength: 'Dribel lengket di kaki, tendangan bebas akurat, dan visi kelas dunia',
    careerGoals: '850+ Gol',
    majorTrophies: 'Piala Dunia 2022, 4x Liga Champions, 8x Ballon d’Or',
    whyCool:
      'Pemain dengan koleksi trofi dan Ballon d’Or terbanyak sepanjang sejarah sepak bola.',
    paceScore: 79,
    shootingScore: 89,
    dribblingScore: 94,
    passingScore: 91,
  },
  {
    id: 'ronaldo',
    name: 'Cristiano Ronaldo',
    nationality: 'Portugal',
    club: 'Al-Nassr',
    position: 'Penyerang',
    jerseyNumber: 7,
    age: 41,
    mainStrength: 'Lompatan sundulan sangat tinggi dan tembakan keras dua kaki',
    careerGoals: '900+ Gol',
    majorTrophies: 'Euro 2016, 5x Liga Champions, 5x Ballon d’Or',
    whyCool:
      'Pencetak gol resmi terbanyak sepanjang sejarah sepak bola profesional dan terkenal dengan etos latihan super keras.',
    paceScore: 78,
    shootingScore: 91,
    dribblingScore: 83,
    passingScore: 78,
  },
];

export const TOURNAMENTS: TournamentInfo[] = [
  {
    id: 'world-cup',
    name: 'Piala Dunia FIFA',
    shortTag: 'Antar Negara · 4 Tahun Sekali',
    schedule: 'Setiap 4 tahun (Edisi berikutnya: 2026)',
    participants: '48 tim nasional dari seluruh dunia (mulai 2026)',
    recordHolder: 'Brasil (5 gelar juara)',
    summary:
      'Turnamen sepak bola paling bergengsi di planet ini. Semua negara berlomba membawa pulang trofi emas untuk negaranya.',
    howItWorks:
      'Tim melewati fase kualifikasi di benuanya masing-masing, lalu bertanding di fase grup hingga babak gugur sampai final.',
  },
  {
    id: 'champions-league',
    name: 'Liga Champions UEFA',
    shortTag: 'Antar Klub Eropa · Setiap Musim',
    schedule: 'September hingga akhir Mei setiap musim',
    participants: '36 klub terbaik dari liga-liga top Eropa',
    recordHolder: 'Real Madrid (15 gelar juara)',
    summary:
      'Kompetisi klub level tertinggi di dunia. Lagu temanya yang megah selalu jadi momen ikonik sebelum kick-off malam hari.',
    howItWorks:
      'Klub papan atas dari liga domestik bertarung di fase liga lalu lanjut ke babak gugur dua leg (kandang & tandang) hingga final.',
  },
  {
    id: 'euro',
    name: 'UEFA Euro (Piala Eropa)',
    shortTag: 'Antar Negara Eropa · 4 Tahun Sekali',
    schedule: 'Setiap 4 tahun (selang 2 tahun dari Piala Dunia)',
    participants: '24 tim nasional terbaik di benua Eropa',
    recordHolder: 'Spanyol (4 gelar juara)',
    summary:
      'Turnamen antar negara terkuat di Eropa yang sering disebut "Piala Dunia mini" karena tingkat persaingannya sangat ketat.',
    howItWorks:
      'Dibagi ke dalam 6 grup berisi 4 negara, lalu dua tim teratas plus peringkat tiga terbaik melaju ke babak 16 besar.',
  },
  {
    id: 'ballon-dor',
    name: 'Ballon d’Or',
    shortTag: 'Penghargaan Individu · Tahunan',
    schedule: 'Diumumkan setiap tahun sekitar Oktober',
    participants: 'Pemain terbaik dunia dalam satu musim terakhir',
    recordHolder: 'Lionel Messi (8 trofi)',
    summary:
      'Penghargaan individu paling bergengsi bagi pesepak bola terbaik dunia berdasarkan performa, trofi, dan sportivitas.',
    howItWorks:
      'Dipilih lewat voting jurnalis sepak bola dari negara-negara peringkat atas FIFA berdasarkan performa selama satu musim.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Klub mana yang memegang rekor juara Liga Champions UEFA terbanyak sepanjang masa?',
    options: ['Barcelona', 'AC Milan', 'Real Madrid', 'Liverpool'],
    correctIndex: 2,
    explanation: 'Real Madrid adalah raja Liga Champions dengan koleksi 15 trofi Eropa!',
  },
  {
    id: 2,
    question: 'Pertandingan panas antara Real Madrid dan Barcelona di Liga Spanyol disebut apa?',
    options: ['Derby London', 'El Clásico', 'Derby della Madonnina', 'Der Klassiker'],
    correctIndex: 1,
    explanation: 'El Clásico adalah sebutan resmi untuk duel klasik antara Real Madrid melawan Barcelona.',
  },
  {
    id: 3,
    question: 'Negara mana yang paling banyak menjuarai Piala Dunia FIFA (5 kali)?',
    options: ['Argentina', 'Jerman', 'Prancis', 'Brasil'],
    correctIndex: 3,
    explanation: 'Brasil menjadi negara tersukses di Piala Dunia dengan 5 gelar juara (1958, 1962, 1970, 1994, 2002).',
  },
  {
    id: 4,
    question: 'Siapa pemain muda Spanyol yang ikut menjuarai Euro 2024 saat berusia 17 tahun?',
    options: ['Lamine Yamal', 'Jude Bellingham', 'Bukayo Saka', 'Erling Haaland'],
    correctIndex: 0,
    explanation: 'Lamine Yamal mencuri perhatian dunia bersama Timnas Spanyol dan menjadi salah satu bintang muda paling bersinar.',
  },
  {
    id: 5,
    question: 'Apa nama julukan trofi juara Liga Italia (Serie A) yang berbentuk perisai kecil?',
    options: ['Trofi Liga', 'Scudetto', 'Ballon d’Or', 'Golden Boot'],
    correctIndex: 1,
    explanation: 'Scudetto berarti "perisai kecil" dalam bahasa Italia, yang dipasang di dada jersey tim juara bertahan Serie A.',
  },
  {
    id: 6,
    question: 'Mulai edisi Piala Dunia 2026, berapa total tim nasional yang ikut bertanding?',
    options: ['32 negara', '40 negara', '48 negara', '64 negara'],
    correctIndex: 2,
    explanation: 'Format baru Piala Dunia 2026 diikuti 48 negara, naik dari format lama 32 negara.',
  },
];
