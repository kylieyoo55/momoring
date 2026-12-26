// Indonesian, UKBI exam track: 30 chapters.
// Each chapter has 6 words and 8 sentences, using the same layout as the general course.
// Sections: listening (1–6), grammar (7–12), reading (13–18), writing (19–24), speaking and review (25–30).
import type { Unit } from '../content';
import ukbiPack from '../packs/ukbi.json';
import { type Spec, unitOf } from './id';

const UKBI_SPECS: Spec[] = [
  /* ===== Listening ===== */
  {
    en: "Greetings and introductions", ko: "인사와 자기소개", ch: "Salam dan Perkenalan",
    words: [["halo", "hello", "안녕하세요"], ["selamat siang", "good afternoon", "좋은 오후예요"], ["nama", "name", "이름"], ["asal", "origin", "출신"], ["senang", "glad", "반가운"], ["kenal", "know", "알다"]],
    s: [
      ["Halo, nama saya Ani.", "Hello, my name is Ani.", "안녕하세요, 제 이름은 아니예요."],
      ["Saya berasal dari Jakarta.", "I come from Jakarta.", "저는 자카르타 출신이에요."],
      ["Senang berkenalan dengan Anda.", "Nice to meet you.", "만나서 반갑습니다."],
      ["Selamat siang, Pak Budi.", "Good afternoon, Mr. Budi.", "안녕하세요, 부디 씨."],
      ["Halo juga, Ani.", "Hello to you too, Ani.", "아니 씨도 안녕하세요."],
      ["Apa kabar?", "How are you?", "잘 지내세요?"],
      ["Kabar baik, terima kasih.", "I am well, thank you.", "잘 지내요, 고맙습니다."],
      ["Sampai jumpa lagi.", "See you again.", "또 만나요."],
    ],
    blanks: [1],
  },
  {
    en: "Numbers and prices", ko: "숫자와 가격", ch: "Angka dan Harga",
    words: [["berapa", "how much", "얼마"], ["harga", "price", "가격"], ["murah", "cheap", "싼"], ["mahal", "expensive", "비싼"], ["ribu", "thousand", "천"], ["seratus", "one hundred", "백"]],
    s: [
      ["Harga bakso dua puluh ribu rupiah.", "The meatball soup costs 20,000 rupiah.", "바소 가격은 2만 루피아예요."],
      ["Nasi goreng itu lima belas ribu.", "Fried rice is 15,000.", "볶음밥은 1만 5천이에요."],
      ["Harganya murah sekali.", "It is very cheap.", "가격이 아주 싸요."],
      ["Tiga ratus ribu untuk satu kamar.", "300,000 for one room.", "방 하나에 30만 루피아예요."],
      ["Berapa harga tiket ini?", "How much is this ticket?", "이 표는 얼마예요?"],
      ["Harganya seratus lima puluh ribu.", "It is 150,000.", "15만 루피아예요."],
      ["Itu terlalu mahal, Bu.", "That is too expensive.", "너무 비싸요."],
      ["Baik, saya beli yang seratus ribu.", "OK, I will buy the 100,000 one.", "좋아요, 10만 루피아짜리로 살게요."],
    ],
    blanks: [1],
  },
  {
    en: "Time and schedules", ko: "시간과 일정", ch: "Waktu dan Jadwal",
    words: [["jam", "hour, clock", "시간, 시계"], ["pukul", "at (a time)", "~시에"], ["pagi", "morning", "아침"], ["malam", "night", "밤"], ["setengah", "half", "반"], ["jadwal", "schedule", "일정"]],
    s: [
      ["Sekarang jam sembilan pagi.", "It is 9 a.m. now.", "지금은 오전 9시예요."],
      ["Kereta berangkat pukul sepuluh.", "The train leaves at 10.", "기차는 10시에 떠나요."],
      ["Jadwal kelas mulai pukul delapan.", "Class starts at 8.", "수업은 8시에 시작해요."],
      ["Kantor tutup pukul lima sore.", "The office closes at 5 p.m.", "사무실은 오후 5시에 닫아요."],
      ["Jam berapa kita bertemu?", "What time shall we meet?", "우리 몇 시에 만나요?"],
      ["Kita bertemu pukul setengah dua.", "Let's meet at 1:30.", "1시 반에 만나요."],
      ["Oke, saya tunggu di depan.", "OK, I will wait in front.", "좋아요, 앞에서 기다릴게요."],
      ["Jangan terlambat, ya.", "Please don't be late.", "늦지 마세요."],
    ],
    blanks: [1],
  },
  {
    en: "Station announcements", ko: "역 안내 방송", ch: "Pengumuman di Stasiun",
    words: [["stasiun", "station", "역"], ["kereta", "train", "기차"], ["peron", "platform", "승강장"], ["tujuan", "destination", "목적지"], ["tiket", "ticket", "표"], ["naik", "board", "타다"]],
    s: [
      ["Perhatian, kereta tujuan Bandung segera tiba.", "Attention, the train to Bandung is arriving soon.", "주목해 주세요, 반둥행 기차가 곧 도착합니다."],
      ["Kereta akan berangkat dari peron tiga.", "The train will leave from platform 3.", "기차는 3번 승강장에서 출발합니다."],
      ["Harap menunggu di belakang garis kuning.", "Please wait behind the yellow line.", "노란 선 뒤에서 기다려 주세요."],
      ["Tiket Anda harus ditunjukkan saat naik.", "Show your ticket when you board.", "탑승할 때 표를 보여 주세요."],
      ["Stasiun ini di mana?", "Where is this station?", "이 역은 어디예요?"],
      ["Anda ada di stasiun Gambir.", "You are at Gambir station.", "여기는 감비르 역이에요."],
      ["Terima kasih, saya mau ke peron tiga.", "Thank you, I want to go to platform 3.", "고마워요, 3번 승강장에 가고 싶어요."],
      ["Silakan lewat sini.", "Please go this way.", "이쪽으로 가세요."],
    ],
    blanks: [1],
  },
  {
    en: "Weather and seasons", ko: "날씨와 계절", ch: "Cuaca dan Musim",
    words: [["cuaca", "weather", "날씨"], ["hujan", "rain", "비"], ["panas", "hot", "더운"], ["dingin", "cold", "추운"], ["cerah", "sunny, clear", "맑은"], ["mendung", "cloudy", "흐린"]],
    s: [
      ["Hari ini cuacanya cerah.", "The weather is sunny today.", "오늘 날씨는 맑아요."],
      ["Besok akan turun hujan.", "It will rain tomorrow.", "내일 비가 올 거예요."],
      ["Di Jakarta sangat panas.", "It is very hot in Jakarta.", "자카르타는 매우 더워요."],
      ["Pagi ini agak dingin.", "It is a bit cold this morning.", "오늘 아침은 조금 추워요."],
      ["Cuaca hari ini bagaimana?", "How is the weather today?", "오늘 날씨 어때요?"],
      ["Sepertinya akan mendung sore nanti.", "It looks like it will be cloudy this afternoon.", "오후에는 흐릴 것 같아요."],
      ["Bawa payung, ya.", "Bring an umbrella, OK?", "우산 가져가세요."],
      ["Terima kasih, saya bawa jaket juga.", "Thank you, I will bring a jacket too.", "고마워요, 재킷도 가져갈게요."],
    ],
    blanks: [1],
  },
  {
    en: "Phone messages", ko: "전화 메시지", ch: "Pesan Telepon",
    words: [["telepon", "phone call", "전화"], ["pesan", "message", "메시지"], ["kembali", "return, call back", "다시"], ["sibuk", "busy", "바쁜"], ["nanti", "later", "나중에"], ["sampaikan", "convey", "전달하다"]],
    s: [
      ["Maaf, Pak Hadi sedang sibuk.", "Sorry, Mr. Hadi is busy.", "죄송하지만 하디 씨는 지금 바쁘세요."],
      ["Boleh saya tinggalkan pesan?", "May I leave a message?", "메시지를 남겨도 될까요?"],
      ["Tolong sampaikan bahwa saya akan telepon nanti.", "Please tell him I will call later.", "나중에 다시 전화하겠다고 전해 주세요."],
      ["Dia akan kembali pukul tiga.", "He will be back at 3.", "3시에 돌아올 거예요."],
      ["Telepon ini untuk siapa?", "Who is this call for?", "이 전화는 누구를 찾는 거예요?"],
      ["Untuk Pak Hadi, dari Ani.", "It is for Mr. Hadi, from Ani.", "하디 씨께 드리는 전화예요, 아니예요."],
      ["Baik, saya sampaikan pesannya.", "OK, I will pass on the message.", "네, 메시지 전달할게요."],
      ["Terima kasih banyak.", "Thank you very much.", "정말 고맙습니다."],
    ],
    blanks: [1],
  },
  /* ===== Grammar ===== */
  {
    en: "Pronouns", ko: "대명사", ch: "Kata Ganti",
    words: [["saya", "I, me", "저, 나"], ["kamu", "you", "너, 당신"], ["dia", "he, she", "그, 그녀"], ["kami", "we (not you)", "우리(당신 제외)"], ["kita", "we (including you)", "우리(당신 포함)"], ["mereka", "they", "그들"]],
    s: [
      ["Saya guru dan dia murid.", "I am a teacher and he is a student.", "저는 선생님이고 그는 학생이에요."],
      ["Kami pergi ke pasar hari ini.", "We go to the market today.", "우리는 오늘 시장에 가요."],
      ["Mereka tinggal di Bandung.", "They live in Bandung.", "그들은 반둥에 살아요."],
      ["Kamu dari mana?", "Where are you from?", "당신은 어디서 왔어요?"],
      ["Saya dari Korea.", "I am from Korea.", "저는 한국에서 왔어요."],
      ["Kita bisa makan bersama nanti.", "We can eat together later.", "우리 나중에 같이 먹을 수 있어요."],
      ["Dia juga ikut, ya?", "He is coming along too, right?", "그 사람도 같이 가요?"],
      ["Tentu, kami senang sekali.", "Of course, we are very happy.", "물론이죠, 우리는 정말 기뻐요."],
    ],
    blanks: [1],
  },
  {
    en: "Verbs with me-", ko: "me- 동사", ch: "Kata Kerja me-",
    words: [["membaca", "to read", "읽다"], ["menulis", "to write", "쓰다"], ["memasak", "to cook", "요리하다"], ["mendengar", "to hear", "듣다"], ["membeli", "to buy", "사다"], ["mencari", "to look for", "찾다"]],
    s: [
      ["Ibu saya memasak nasi goreng.", "My mother cooks fried rice.", "우리 엄마는 볶음밥을 요리해요."],
      ["Adik membeli buku baru.", "My younger sibling buys a new book.", "동생이 새 책을 사요."],
      ["Saya menulis surat untuk teman.", "I write a letter to a friend.", "저는 친구에게 편지를 써요."],
      ["Kakak perempuan mendengar musik setiap pagi.", "My older sister listens to music every morning.", "누나가 매일 아침 음악을 들어요."],
      ["Saya membaca buku itu malam ini.", "I will read that book tonight.", "저는 오늘 밤 그 책을 읽을 거예요."],
      ["Kamu mencari apa?", "What are you looking for?", "무엇을 찾고 있어요?"],
      ["Saya mencari kunci saya.", "I am looking for my key.", "제 열쇠를 찾고 있어요."],
      ["Nanti saya bantu mencari.", "I will help you look later.", "나중에 같이 찾아볼게요."],
    ],
    blanks: [1],
  },
  {
    en: "Verbs with ber-", ko: "ber- 동사", ch: "Kata Kerja ber-",
    words: [["berjalan", "to walk", "걷다"], ["bekerja", "to work", "일하다"], ["belajar", "to study", "공부하다"], ["berbicara", "to speak", "말하다"], ["berenang", "to swim", "수영하다"], ["bermain", "to play", "놀다"]],
    s: [
      ["Saya bekerja di kantor setiap hari.", "I work at the office every day.", "저는 매일 사무실에서 일해요."],
      ["Adik belajar bahasa Indonesia.", "My younger sibling studies Indonesian.", "동생은 인도네시아어를 공부해요."],
      ["Kami berenang di laut.", "We swim in the sea.", "우리는 바다에서 수영해요."],
      ["Dia berbicara dengan pelan.", "He speaks softly.", "그는 조용히 말해요."],
      ["Kita berjalan kaki ke sekolah.", "We walk to school.", "우리는 학교까지 걸어서 가요."],
      ["Jaraknya tidak jauh.", "It is not far.", "멀지 않아요."],
      ["Anak-anak bermain di taman.", "The children play in the park.", "아이들이 공원에서 놀아요."],
      ["Mereka senang berjalan di sore hari.", "They enjoy walking in the afternoon.", "그들은 오후에 산책하는 걸 좋아해요."],
    ],
    blanks: [1],
  },
  {
    en: "Adjectives and degree", ko: "형용사와 정도", ch: "Kata Sifat dan Tingkat",
    words: [["sangat", "very", "매우"], ["lebih", "more", "더"], ["paling", "most", "가장"], ["besar", "big", "큰"], ["kecil", "small", "작은"], ["cepat", "fast", "빠른"]],
    s: [
      ["Rumah saya besar sekali.", "My house is very big.", "우리 집은 아주 커요."],
      ["Kamar ini lebih kecil.", "This room is smaller.", "이 방은 더 작아요."],
      ["Mobil itu paling cepat.", "That car is the fastest.", "저 차가 가장 빨라요."],
      ["Makanan ini enak sekali.", "This food is very tasty.", "이 음식은 정말 맛있어요."],
      ["Kopi ini sangat pahit.", "This coffee is very bitter.", "이 커피는 매우 써요."],
      ["Apakah ada yang lebih manis?", "Is there something sweeter?", "더 달콤한 것이 있나요?"],
      ["Ada teh yang paling manis.", "There is a tea that is the sweetest.", "가장 단 차가 있어요."],
      ["Saya pilih itu saja.", "I will choose that one.", "그걸로 할게요."],
    ],
    blanks: [1],
  },
  {
    en: "Question words", ko: "의문사", ch: "Kata Tanya",
    words: [["apa", "what", "무엇"], ["siapa", "who", "누구"], ["di mana", "where", "어디"], ["kapan", "when", "언제"], ["mengapa", "why", "왜"], ["bagaimana", "how", "어떻게"]],
    s: [
      ["Ini apa?", "What is this?", "이건 뭐예요?"],
      ["Siapa namamu?", "What is your name?", "이름이 뭐예요?"],
      ["Rumahmu di mana?", "Where is your house?", "집이 어디예요?"],
      ["Kapan kamu datang?", "When did you come?", "언제 왔어요?"],
      ["Apa yang kamu mau?", "What do you want?", "무엇을 원해요?"],
      ["Mengapa kamu terlambat?", "Why are you late?", "왜 늦었어요?"],
      ["Bagaimana caranya ke stasiun?", "How do I get to the station?", "역에 어떻게 가요?"],
      ["Naik bus saja, lalu jalan kaki.", "Just take a bus, then walk.", "버스를 타고 가다가 걸어가면 돼요."],
    ],
    blanks: [1],
  },
  {
    en: "Linking words", ko: "접속사", ch: "Kata Penghubung",
    words: [["karena", "because", "~때문에"], ["tetapi", "but", "하지만"], ["jadi", "so", "그래서"], ["atau", "or", "또는"], ["dan", "and", "그리고"], ["supaya", "so that", "~하도록"]],
    s: [
      ["Saya tidak datang karena hujan.", "I did not come because of the rain.", "비 때문에 못 갔어요."],
      ["Dia lelah, tetapi tetap bekerja.", "He is tired, but still works.", "그는 피곤하지만 계속 일해요."],
      ["Kami makan nasi atau mie.", "We eat rice or noodles.", "우리는 밥이나 면을 먹어요."],
      ["Hari ini libur, jadi saya santai.", "Today is a holiday, so I am relaxing.", "오늘은 쉬는 날이라 편하게 쉬어요."],
      ["Karena itu, kamu harus istirahat.", "That is why you should rest.", "그래서 당신은 쉬어야 해요."],
      ["Saya bawa payung supaya tidak basah.", "I bring an umbrella so I don't get wet.", "젖지 않도록 우산을 가져가요."],
      ["Kamu mau teh atau kopi?", "Do you want tea or coffee?", "차 드릴까요, 아니면 커피 드릴까요?"],
      ["Saya mau kopi, dan kamu?", "I want coffee, and you?", "저는 커피요, 당신은요?"],
    ],
    blanks: [1],
  },
  /* ===== Reading ===== */
  {
    en: "School notice board", ko: "학교 게시판", ch: "Papan Pengumuman Sekolah",
    words: [["sekolah", "school", "학교"], ["libur", "holiday", "휴일"], ["ujian", "exam", "시험"], ["pendaftaran", "registration", "등록"], ["kelas", "class", "수업"], ["wajib", "mandatory", "필수"]],
    s: [
      ["Pendaftaran kelas dibuka sampai Jumat.", "Class registration is open until Friday.", "수업 등록은 금요일까지 받아요."],
      ["Ujian tengah semester minggu depan.", "Midterm exams are next week.", "중간고사는 다음 주예요."],
      ["Hari Senin sekolah libur.", "School is closed on Monday.", "월요일은 학교가 쉬어요."],
      ["Kehadiran wajib untuk semua siswa.", "Attendance is mandatory for all students.", "모든 학생은 출석이 필수예요."],
      ["Sekolah ini buka jam berapa?", "What time does this school open?", "이 학교는 몇 시에 열어요?"],
      ["Sekolah buka pukul tujuh pagi.", "The school opens at 7 a.m.", "학교는 아침 7시에 열어요."],
      ["Apakah ada kelas bahasa?", "Are there language classes?", "언어 수업이 있어요?"],
      ["Ada, kelas bahasa Indonesia setiap Rabu.", "Yes, Indonesian classes every Wednesday.", "네, 인도네시아어 수업은 매주 수요일이에요."],
    ],
    blanks: [1],
  },
  {
    en: "Restaurant menu", ko: "식당 메뉴", ch: "Menu Restoran",
    words: [["menu", "menu", "메뉴"], ["pesan", "order", "주문하다"], ["minuman", "drink", "음료"], ["pedas", "spicy", "매운"], ["porsi", "portion", "1인분"], ["tagihan", "bill", "계산서"]],
    s: [
      ["Ini menu hari ini.", "This is today's menu.", "오늘의 메뉴예요."],
      ["Saya mau pesan nasi goreng.", "I would like to order fried rice.", "볶음밥 주문할게요."],
      ["Minumannya apa?", "What drinks are there?", "음료는 뭐가 있어요?"],
      ["Porsinya besar sekali.", "The portion is very big.", "1인분이 아주 많아요."],
      ["Ada menu vegetarian?", "Is there a vegetarian menu?", "채식 메뉴 있어요?"],
      ["Ada, di halaman dua.", "Yes, on page two.", "네, 2페이지에 있어요."],
      ["Pedas atau tidak pedas?", "Spicy or not spicy?", "맵게 드릴까요, 안 맵게 드릴까요?"],
      ["Tolong tidak pedas, dan tagihannya nanti.", "Please not spicy, and the bill later.", "안 맵게 주시고, 계산은 나중에 해주세요."],
    ],
    blanks: [1],
  },
  {
    en: "Advertisements and brochures", ko: "광고와 안내 책자", ch: "Iklan dan Brosur",
    words: [["diskon", "discount", "할인"], ["promo", "promotion", "프로모션"], ["gratis", "free", "무료"], ["produk", "product", "제품"], ["baru", "new", "새로운"], ["terbatas", "limited", "한정"]],
    s: [
      ["Ada diskon besar untuk produk baru.", "There is a big discount on new products.", "신제품 큰 할인이 있어요."],
      ["Promo ini berlaku sampai akhir bulan.", "This promotion lasts until the end of the month.", "이 프로모션은 월말까지예요."],
      ["Gratis ongkos kirim untuk pembelian di atas seratus ribu.", "Free shipping for purchases over 100,000.", "10만 루피아 이상 구매 시 배송비 무료예요."],
      ["Stok terbatas, segera beli.", "Stock is limited, buy now.", "재고가 한정되어 있으니 서두르세요."],
      ["Diskonnya berapa persen?", "What is the discount percentage?", "할인율이 몇 퍼센트예요?"],
      ["Diskonnya dua puluh persen.", "The discount is 20 percent.", "20% 할인이에요."],
      ["Produk ini bagus sekali.", "This product is very good.", "이 제품 아주 좋아요."],
      ["Saya coba beli satu, ya.", "I will try buying one.", "하나 사 볼게요."],
    ],
    blanks: [1],
  },
  {
    en: "Invitation letter", ko: "초대장", ch: "Surat Undangan",
    words: [["undangan", "invitation", "초대장"], ["acara", "event", "행사"], ["hadir", "attend", "참석하다"], ["tanggal", "date", "날짜"], ["tempat", "place", "장소"], ["pukul", "at (a time)", "~시에"]],
    s: [
      ["Kami mengundang Bapak untuk hadir.", "We invite you to attend.", "참석해 주시기를 초대합니다."],
      ["Acara ini dilaksanakan pada tanggal lima.", "This event will take place on the 5th.", "이 행사는 5일에 열려요."],
      ["Tempatnya di aula sekolah.", "The place is the school hall.", "장소는 학교 강당이에요."],
      ["Acara dimulai pukul sembilan pagi.", "The event starts at 9 a.m.", "행사는 오전 9시에 시작해요."],
      ["Undangan ini untuk siapa?", "Who is this invitation for?", "이 초대장은 누구를 위한 거예요?"],
      ["Undangan ini untuk semua guru.", "This invitation is for all teachers.", "이 초대장은 모든 선생님께 드리는 거예요."],
      ["Apakah saya perlu konfirmasi?", "Do I need to confirm?", "참석 확인이 필요해요?"],
      ["Ya, mohon konfirmasi sebelum tanggal lima.", "Yes, please confirm before the 5th.", "네, 5일 전에 확인해 주세요."],
    ],
    blanks: [1],
  },
  {
    en: "Short news", ko: "짧은 뉴스", ch: "Berita Pendek",
    words: [["berita", "news", "뉴스"], ["warga", "residents", "주민"], ["kota", "city", "도시"], ["banjir", "flood", "홍수"], ["bantuan", "aid", "도움"], ["resmi", "official", "공식의"]],
    s: [
      ["Berita hari ini dari kota Surabaya.", "Today's news is from the city of Surabaya.", "오늘 뉴스는 수라바야 시에서 왔어요."],
      ["Banjir terjadi di beberapa wilayah.", "Floods occurred in several areas.", "여러 지역에 홍수가 났어요."],
      ["Warga diminta tetap waspada.", "Residents are asked to stay alert.", "주민들은 계속 주의하라는 요청을 받았어요."],
      ["Pemerintah memberi bantuan.", "The government gives aid.", "정부가 지원을 제공해요."],
      ["Berita ini resmi dari mana?", "Where is this news officially from?", "이 뉴스는 공식적으로 어디에서 나온 거예요?"],
      ["Berita ini dari kantor pemerintah.", "This news is from the government office.", "정부 기관에서 나온 소식이에요."],
      ["Apakah warga sudah dapat bantuan?", "Have residents already received aid?", "주민들이 벌써 도움을 받았어요?"],
      ["Ya, bantuan sudah mulai dibagikan.", "Yes, aid has started to be distributed.", "네, 도움 물품 배분이 시작됐어요."],
    ],
    blanks: [1],
  },
  {
    en: "Instructions", ko: "사용 안내", ch: "Petunjuk Penggunaan",
    words: [["petunjuk", "instruction", "안내"], ["gunakan", "use", "사용하다"], ["simpan", "store", "보관하다"], ["cuci", "wash", "씻다"], ["tutup", "close", "닫다"], ["hati-hati", "careful", "주의"]],
    s: [
      ["Gunakan obat ini sesudah makan.", "Use this medicine after eating.", "이 약은 식후에 드세요."],
      ["Simpan di tempat yang sejuk.", "Store in a cool place.", "서늘한 곳에 보관하세요."],
      ["Cuci tangan sebelum memakai.", "Wash your hands before use.", "사용 전에 손을 씻으세요."],
      ["Hati-hati, produk ini mudah pecah.", "Be careful, this product breaks easily.", "주의하세요, 쉽게 깨질 수 있어요."],
      ["Petunjuk ini untuk apa?", "What is this instruction for?", "이 안내문은 무엇을 위한 거예요?"],
      ["Ini petunjuk cara memakai alat ini.", "These are instructions for using this tool.", "이 기구 사용법 안내예요."],
      ["Apakah alat ini aman?", "Is this tool safe?", "이 기구는 안전해요?"],
      ["Aman, asal ditutup rapat setelah dipakai.", "It is safe, as long as it is closed tightly after use.", "사용 후 꽉 닫아 두면 안전해요."],
    ],
    blanks: [1],
  },
  /* ===== Writing ===== */
  {
    en: "Short messages", ko: "짧은 메시지", ch: "Pesan Singkat",
    words: [["pesan", "message", "메시지"], ["singkat", "short", "짧은"], ["balas", "reply", "답장하다"], ["segera", "right away", "곧"], ["maaf", "sorry", "미안"], ["terlambat", "late", "늦은"]],
    s: [
      ["Saya terlambat sepuluh menit.", "I am ten minutes late.", "10분 늦을 것 같아요."],
      ["Maaf, saya akan segera datang.", "Sorry, I will come right away.", "미안해요, 곧 갈게요."],
      ["Tolong balas pesan ini.", "Please reply to this message.", "이 메시지에 답장해 주세요."],
      ["Saya akan membalas nanti sore.", "I will reply this afternoon.", "오늘 오후에 답장할게요."],
      ["Pesan singkat ini dari siapa?", "Who sent this short message?", "이 짧은 메시지는 누구한테서 왔어요?"],
      ["Dari Rina, dia sedang di jalan.", "From Rina, she is on the way.", "리나가 보낸 거예요, 지금 가는 중이래요."],
      ["Oke, saya tunggu di kafe.", "OK, I will wait at the cafe.", "알았어요, 카페에서 기다릴게요."],
      ["Terima kasih atas pesannya.", "Thank you for the message.", "메시지 고마워요."],
    ],
    blanks: [1],
  },
  {
    en: "Personal letter", ko: "개인 편지", ch: "Surat Pribadi",
    words: [["surat", "letter", "편지"], ["rindu", "miss", "그리워하다"], ["kabar", "news", "소식"], ["keluarga", "family", "가족"], ["sehat", "healthy", "건강한"], ["salam", "regards", "안부"]],
    s: [
      ["Saya menulis surat ini untuk memberi kabar.", "I am writing this letter to share news.", "소식을 전하려고 편지를 써요."],
      ["Apa kabar keluarga di rumah?", "How is your family at home?", "집에 있는 가족들은 잘 지내요?"],
      ["Saya rindu sekali dengan kalian.", "I miss you all very much.", "여러분이 정말 보고 싶어요."],
      ["Semoga kalian semua sehat.", "I hope you are all healthy.", "모두 건강하기를 바라요."],
      ["Surat ini untuk siapa?", "Who is this letter for?", "이 편지는 누구에게 쓴 거예요?"],
      ["Surat ini untuk ibu di Korea.", "This letter is for my mother in Korea.", "이 편지는 한국에 계신 엄마께 쓴 거예요."],
      ["Kirim salam untuk ayah juga.", "Please send regards to Dad too.", "아빠께도 안부 전해 주세요."],
      ["Baik, saya akan kirim suratnya besok.", "OK, I will send the letter tomorrow.", "좋아요, 편지는 내일 보낼게요."],
    ],
    blanks: [1],
  },
  {
    en: "Work email", ko: "업무 이메일", ch: "Email Kerja",
    words: [["email", "email", "이메일"], ["lampiran", "attachment", "첨부 파일"], ["rapat", "meeting", "회의"], ["laporan", "report", "보고서"], ["kirim", "send", "보내다"], ["mohon", "please (formal)", "부디"]],
    s: [
      ["Mohon kirim laporan hari ini.", "Please send the report today.", "오늘 보고서를 보내 주세요."],
      ["Lampiran sudah saya kirim bersama email ini.", "The attachment is sent with this email.", "첨부 파일을 이 이메일과 함께 보냈어요."],
      ["Rapat akan dimulai pukul dua siang.", "The meeting will start at 2 p.m.", "회의는 오후 2시에 시작해요."],
      ["Terima kasih atas perhatiannya.", "Thank you for your attention.", "관심 가져 주셔서 감사합니다."],
      ["Email ini dari siapa?", "Who is this email from?", "이 이메일은 누구한테서 왔어요?"],
      ["Email ini dari kantor pusat.", "This email is from the head office.", "본사에서 온 이메일이에요."],
      ["Apakah lampirannya sudah lengkap?", "Is the attachment complete?", "첨부 파일은 다 됐어요?"],
      ["Sudah, laporannya saya kirim tadi.", "Yes, I sent the report earlier.", "네, 보고서는 아까 보냈어요."],
    ],
    blanks: [1],
  },
  {
    en: "Shopping list", ko: "장보기 목록", ch: "Daftar Belanja",
    words: [["daftar", "list", "목록"], ["beli", "buy", "사다"], ["sayur", "vegetables", "채소"], ["buah", "fruit", "과일"], ["susu", "milk", "우유"], ["telur", "egg", "달걀"]],
    s: [
      ["Saya mau beli sayur dan buah.", "I want to buy vegetables and fruit.", "채소와 과일을 사고 싶어요."],
      ["Jangan lupa beli susu.", "Don't forget to buy milk.", "우유 사는 것 잊지 마세요."],
      ["Telur ada tiga butir.", "There are three eggs.", "달걀은 세 개 있어요."],
      ["Harganya tidak terlalu mahal.", "The price is not too expensive.", "가격이 그리 비싸지 않아요."],
      ["Daftar belanjanya mana?", "Where is the shopping list?", "장보기 목록 어디 있어요?"],
      ["Ini daftarnya, ada di meja.", "Here is the list, it is on the table.", "여기 있어요, 탁자 위에 있어요."],
      ["Apa lagi yang perlu dibeli?", "What else do we need to buy?", "또 뭐 사야 해요?"],
      ["Tambah beras dan gula juga.", "Add rice and sugar too.", "쌀과 설탕도 추가해요."],
    ],
    blanks: [1],
  },
  {
    en: "Describing a place", ko: "장소 묘사하기", ch: "Deskripsi Tempat",
    words: [["tempat", "place", "장소"], ["tenang", "quiet", "조용한"], ["ramai", "busy, crowded", "북적이는"], ["indah", "beautiful", "아름다운"], ["dekat", "near", "가까운"], ["bersih", "clean", "깨끗한"]],
    s: [
      ["Tempat ini sangat tenang.", "This place is very quiet.", "이곳은 아주 조용해요."],
      ["Pasarnya ramai sekali pada pagi hari.", "The market is very busy in the morning.", "시장은 아침에 아주 북적여요."],
      ["Pantainya indah dan bersih.", "The beach is beautiful and clean.", "해변이 아름답고 깨끗해요."],
      ["Rumah saya dekat dari stasiun.", "My house is near the station.", "우리 집은 역에서 가까워요."],
      ["Tempat ini bagaimana?", "How is this place?", "이곳은 어때요?"],
      ["Tempat ini bersih dan nyaman.", "This place is clean and comfortable.", "이곳은 깨끗하고 편해요."],
      ["Apakah dekat dengan pantai?", "Is it near the beach?", "해변에서 가까워요?"],
      ["Iya, hanya lima menit jalan kaki.", "Yes, just five minutes on foot.", "네, 걸어서 5분이면 돼요."],
    ],
    blanks: [1],
  },
  {
    en: "Introducing yourself in writing", ko: "글로 자기소개하기", ch: "Ceritakan Diri",
    words: [["pengalaman", "experience", "경험"], ["pekerjaan", "job", "직업"], ["pendidikan", "education", "교육"], ["hobi", "hobby", "취미"], ["tinggal", "live", "살다"], ["sejak", "since", "~부터"]],
    s: [
      ["Saya bekerja sebagai perawat.", "I work as a nurse.", "저는 간호사로 일해요."],
      ["Pendidikan saya di Seoul.", "My education was in Seoul.", "저는 서울에서 공부했어요."],
      ["Hobi saya membaca dan berenang.", "My hobbies are reading and swimming.", "제 취미는 독서와 수영이에요."],
      ["Saya tinggal di Jakarta sejak tahun lalu.", "I have lived in Jakarta since last year.", "작년부터 자카르타에 살고 있어요."],
      ["Pengalamanmu apa?", "What is your experience?", "어떤 경험이 있어요?"],
      ["Saya pernah bekerja di rumah sakit.", "I have worked at a hospital before.", "병원에서 일한 적이 있어요."],
      ["Pekerjaanmu sekarang apa?", "What is your job now?", "지금은 무슨 일을 하세요?"],
      ["Saya sekarang bekerja di kantor.", "I now work in an office.", "지금은 사무실에서 일해요."],
    ],
    blanks: [1],
  },
  /* ===== Speaking and review ===== */
  {
    en: "Asking for permission", ko: "허락 구하기", ch: "Meminta Izin",
    words: [["izin", "permission", "허락"], ["boleh", "may", "~해도 된다"], ["silakan", "please go ahead", "편하게 하세요"], ["masuk", "enter", "들어가다"], ["duduk", "sit", "앉다"], ["pinjam", "borrow", "빌리다"]],
    s: [
      ["Boleh saya masuk?", "May I come in?", "들어가도 될까요?"],
      ["Silakan duduk di sini.", "Please sit here.", "여기 앉으세요."],
      ["Saya minta izin pulang lebih awal.", "I would like permission to leave early.", "일찍 퇴근해도 될까요?"],
      ["Boleh pinjam pulpen?", "May I borrow a pen?", "펜 좀 빌려도 될까요?"],
      ["Izin ini untuk apa?", "What is this permission for?", "이 허가는 무엇을 위한 거예요?"],
      ["Izin untuk keluar sebentar.", "Permission to step out for a moment.", "잠깐 나가도 되는지 허락을 받는 거예요."],
      ["Boleh, tapi harap kembali segera.", "Yes, but please come back soon.", "좋아요, 하지만 빨리 돌아와 주세요."],
      ["Baik, saya akan kembali lima menit lagi.", "OK, I will be back in five minutes.", "알겠어요, 5분 뒤에 돌아올게요."],
    ],
    blanks: [1],
  },
  {
    en: "Giving advice", ko: "조언하기", ch: "Memberi Saran",
    words: [["saran", "advice", "조언"], ["sebaiknya", "it is better to", "~하는 게 좋다"], ["istirahat", "rest", "쉬다"], ["coba", "try", "해 보다"], ["minum", "drink", "마시다"], ["obat", "medicine", "약"]],
    s: [
      ["Sebaiknya kamu istirahat dulu.", "You should rest first.", "먼저 쉬는 게 좋겠어요."],
      ["Coba minum air hangat.", "Try drinking warm water.", "따뜻한 물을 마셔 보세요."],
      ["Minum obat setelah makan.", "Take the medicine after eating.", "식후에 약을 드세요."],
      ["Jangan terlalu lelah, ya.", "Please don't get too tired.", "너무 무리하지 마세요."],
      ["Ada saran lain?", "Any other advice?", "다른 조언은 없어요?"],
      ["Coba istirahat di rumah saja.", "Just try resting at home.", "집에서 쉬어 보세요."],
      ["Terima kasih saranmu.", "Thank you for your advice.", "조언 고마워요."],
      ["Sama-sama, semoga cepat sembuh.", "You are welcome, I hope you get well soon.", "천만에요, 빨리 나으시길 바라요."],
    ],
    blanks: [1],
  },
  {
    en: "Stating an opinion", ko: "의견 말하기", ch: "Menyatakan Pendapat",
    words: [["pendapat", "opinion", "의견"], ["setuju", "agree", "동의하다"], ["menurut", "according to", "~에 따르면"], ["yakin", "sure", "확신하는"], ["alasan", "reason", "이유"], ["tidak setuju", "disagree", "동의하지 않다"]],
    s: [
      ["Menurut saya, ini ide yang bagus.", "In my opinion, this is a good idea.", "제 생각에는 좋은 아이디어예요."],
      ["Saya setuju dengan Anda.", "I agree with you.", "당신 의견에 동의해요."],
      ["Saya tidak setuju, karena terlalu mahal.", "I disagree, because it is too expensive.", "너무 비싸서 동의하지 않아요."],
      ["Saya yakin ini akan berhasil.", "I am sure this will work.", "이게 성공할 거라고 확신해요."],
      ["Pendapatmu bagaimana?", "What is your opinion?", "당신 의견은 어때요?"],
      ["Menurut saya, lebih baik kita tunggu.", "In my opinion, it is better if we wait.", "제 생각엔 기다리는 게 더 좋아요."],
      ["Apa alasannya?", "What is the reason?", "이유가 뭐예요?"],
      ["Karena waktunya belum tepat.", "Because the timing is not right yet.", "아직 시기가 맞지 않아서요."],
    ],
    blanks: [1],
  },
  {
    en: "Describing a route", ko: "길 설명하기", ch: "Menjelaskan Rute",
    words: [["rute", "route", "경로"], ["belok", "turn", "돌다"], ["kiri", "left", "왼쪽"], ["kanan", "right", "오른쪽"], ["lurus", "straight", "직진"], ["jembatan", "bridge", "다리"]],
    s: [
      ["Jalan lurus, lalu belok kiri.", "Go straight, then turn left.", "직진한 다음 왼쪽으로 도세요."],
      ["Kantornya ada di sebelah kanan.", "The office is on the right.", "사무실은 오른쪽에 있어요."],
      ["Lewat jembatan itu, lalu ke kiri.", "Cross that bridge, then go left.", "저 다리를 건너서 왼쪽으로 가세요."],
      ["Rutenya cukup dekat.", "The route is quite short.", "경로는 꽤 가까워요."],
      ["Rute ini ke mana?", "Where does this route go?", "이 길은 어디로 가요?"],
      ["Rute ini ke pusat kota.", "This route goes to the city center.", "이 길은 시내 중심으로 가요."],
      ["Berapa lama jalannya?", "How long is the walk?", "걸어서 얼마나 걸려요?"],
      ["Sekitar sepuluh menit saja.", "About ten minutes only.", "10분 정도예요."],
    ],
    blanks: [1],
  },
  {
    en: "At the office", ko: "사무실에서", ch: "Di Kantor",
    words: [["kantor", "office", "사무실"], ["atasan", "boss", "상사"], ["rekan", "colleague", "동료"], ["tugas", "task", "업무"], ["selesai", "finished", "끝난"], ["proyek", "project", "프로젝트"]],
    s: [
      ["Tugas ini harus selesai hari ini.", "This task must be finished today.", "이 업무는 오늘 끝내야 해요."],
      ["Atasan saya meminta laporan.", "My boss asked for a report.", "상사가 보고서를 요청했어요."],
      ["Rekan kerja saya sangat membantu.", "My colleague is very helpful.", "동료가 많이 도와줘요."],
      ["Proyek ini sudah hampir selesai.", "This project is almost finished.", "이 프로젝트는 거의 끝났어요."],
      ["Kantor ini punya berapa karyawan?", "How many employees does this office have?", "이 사무실에는 직원이 몇 명이에요?"],
      ["Ada sekitar dua puluh karyawan.", "There are about twenty employees.", "직원이 20명쯤 있어요."],
      ["Apakah tugasmu sudah selesai?", "Is your task finished?", "업무는 다 끝났어요?"],
      ["Belum, saya masih mengerjakannya.", "Not yet, I am still working on it.", "아직이요, 아직 하고 있어요."],
    ],
    blanks: [1],
  },
  {
    en: "Mock exam review", ko: "모의고사 복습", ch: "Simulasi Ujian",
    words: [["ujian", "exam", "시험"], ["nilai", "score", "점수"], ["soal", "question", "문제"], ["jawaban", "answer", "답"], ["benar", "correct", "맞는"], ["salah", "wrong", "틀린"]],
    s: [
      ["Soal ujian ini sulit sekali.", "This exam question is very hard.", "이 시험 문제는 정말 어려워요."],
      ["Saya harus menjawab dengan benar.", "I must answer correctly.", "맞게 대답해야 해요."],
      ["Jawabanmu sudah benar.", "Your answer is already correct.", "답이 맞아요."],
      ["Nilai ujian saya akan keluar besok.", "My exam score will come out tomorrow.", "시험 점수는 내일 나와요."],
      ["Ujian ini dilakukan hari apa?", "What day is this exam held?", "이 시험은 무슨 요일에 치르나요?"],
      ["Ujiannya hari Sabtu, pukul sembilan.", "The exam is on Saturday at nine.", "토요일 9시에 봐요."],
      ["Apakah jawabanku salah?", "Is my answer wrong?", "제 답이 틀렸어요?"],
      ["Tidak, kamu hanya perlu lebih teliti.", "No, you only need to be more careful.", "아니요, 조금만 더 꼼꼼하게 보세요."],
    ],
    blanks: [1],
  },
];

type RawExamUnit = Unit & { level?: string };
const PACK_UKBI = ((ukbiPack as unknown as { lessons?: RawExamUnit[] }).lessons ?? []) as RawExamUnit[];
const FALLBACK_UKBI = UKBI_SPECS.map((sp, i) => unitOf(sp, i + 1, "id_u", "Chapter"));

export const ID_UKBI: Unit[] = PACK_UKBI.length ? PACK_UKBI : FALLBACK_UKBI;

const UKBI_ORDER = [
  'UKBI 1 · Terbatas',
  'UKBI 2 · Marjinal',
  'UKBI 3 · Semenjana',
  'UKBI 4 · Madya',
  'UKBI 5 · Unggul',
  'UKBI 6 · Sangat Unggul',
  'UKBI 7 · Istimewa',
];

function buildUkbiLevels(): { label: string; from: number; to: number }[] {
  if (!PACK_UKBI.length) {
    return [
      { label: 'UKBI 1 · Terbatas', from: 0, to: 5 },
      { label: 'UKBI 2 · Marjinal', from: 6, to: 11 },
      { label: 'UKBI 3 · Semenjana', from: 12, to: 17 },
      { label: 'UKBI 4 · Madya', from: 18, to: 23 },
      { label: 'UKBI 5 · Unggul', from: 24, to: 29 },
    ];
  }
  const out: { label: string; from: number; to: number }[] = [];
  for (const label of UKBI_ORDER) {
    const code = label.split(' · ')[0];
    const from = PACK_UKBI.findIndex((u) => (u.level ?? u.label).startsWith(code));
    if (from < 0) continue;
    let to = from;
    for (let i = from; i < PACK_UKBI.length; i++) if ((PACK_UKBI[i].level ?? PACK_UKBI[i].label).startsWith(code)) to = i;
    out.push({ label, from, to });
  }
  return out.length ? out : [{ label: 'UKBI 1 · Terbatas', from: 0, to: Math.max(0, ID_UKBI.length - 1) }];
}

export const UKBI_LEVELS = buildUkbiLevels();
export const ukbiStartIndex = (band: number) => UKBI_LEVELS[Math.max(0, Math.min(band - 1, UKBI_LEVELS.length - 1))]?.from ?? 0;
