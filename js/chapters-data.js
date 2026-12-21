/**
 * Complete 10-Chapter Curriculum Data (Kurikulum Merdeka - Fase A - Kelas 1 SD)
 * Bilingual (Indonesian instructions + English vocabulary & audio)
 */

const CHAPTERS_DATA = [
  {
    id: 1,
    slug: 'greetings',
    titleEn: 'Greetings',
    titleId: 'Menyapa Teman & Guru',
    badge: '☀️',
    color: '#ff922b',
    bgSoft: '#fff4e6',
    image: 'assets/images/bab1.jpg',
    goal: 'Anak dapat menyapa teman dan guru sesuai waktu (pagi, siang, sore, malam) serta berpamitan dengan sopan.',
    dialogue: [
      { speaker: 'Budi', avatar: 'kid_boy', en: 'Good morning, Siti! How are you?', id: 'Selamat pagi, Siti! Apa kabarmu?' },
      { speaker: 'Siti', avatar: 'kid_girl', en: 'Good morning, Budi! I am fine, thank you!', id: 'Selamat pagi, Budi! Aku baik-baik saja, terima kasih!' }
    ],
    vocab: [
      { en: 'Hello!', read: 'he-lo', id: 'Halo!', icon: 'wave_hello' },
      { en: 'Good morning', read: 'gud mor-ning', id: 'Selamat pagi', icon: 'sun_morning' },
      { en: 'Good afternoon', read: 'gud af-ter-nun', id: 'Selamat siang', icon: 'sun_afternoon' },
      { en: 'Good evening', read: 'gud iv-ning', id: 'Selamat sore/petang', icon: 'sunset_evening' },
      { en: 'Good night', read: 'gud nait', id: 'Selamat tidur/malam', icon: 'moon_night' },
      { en: 'Good bye!', read: 'gud bai', id: 'Sampai jumpa!', icon: 'bye_hand' }
    ],
    game: {
      type: 'time_greeter',
      title: 'Permainan Langit & Sapaan!',
      instruction: 'Ketuk tombol waktu di bawah ini untuk melihat langit berubah dan dengarkan sapaan Bahasa Inggrisnya!'
    },
    quiz: [
      {
        q: 'Matahari baru terbit di pagi hari! Sapaan apa yang tepat?',
        promptIcon: 'sun_morning',
        options: [
          { label: 'Good morning', icon: 'sun_morning', correct: true },
          { label: 'Good night', icon: 'moon_night', correct: false },
          { label: 'Good bye', icon: 'bye_hand', correct: false }
        ]
      },
      {
        q: 'Saat bulan dan bintang bersinar sebelum tidur, kita ucapkan...',
        promptIcon: 'moon_night',
        options: [
          { label: 'Good afternoon', icon: 'sun_afternoon', correct: false },
          { label: 'Good night', icon: 'moon_night', correct: true },
          { label: 'Hello!', icon: 'wave_hello', correct: false }
        ]
      },
      {
        q: 'Mana gambar yang cocok untuk ucapan "Good bye!"?',
        promptSpeak: 'Good bye!',
        options: [
          { label: 'Good morning', icon: 'sun_morning', correct: false },
          { label: 'Good bye!', icon: 'bye_hand', correct: true },
          { label: 'Good evening', icon: 'sunset_evening', correct: false }
        ]
      },
      {
        q: 'Saat bertemu teman di siang hari yang cerah, kita menyapa...',
        promptIcon: 'sun_afternoon',
        options: [
          { label: 'Good night', icon: 'moon_night', correct: false },
          { label: 'Good afternoon', icon: 'sun_afternoon', correct: true },
          { label: 'Good bye', icon: 'bye_hand', correct: false }
        ]
      }
    ]
  },

  {
    id: 2,
    slug: 'introducing-self',
    titleEn: 'Introducing Self',
    titleId: 'Memperkenalkan Diri',
    badge: '🪪',
    color: '#7950f2',
    bgSoft: '#f3f0ff',
    image: 'assets/images/bab2.jpg',
    goal: 'Anak dapat menyebutkan nama, umur, dan kelasnya secara sederhana dalam Bahasa Inggris.',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'Hello! My name is Rina. I am seven years old.', id: 'Halo! Namaku Rina. Umurku tujuh tahun.' },
      { speaker: 'Dito', avatar: 'kid_boy', en: 'Nice to meet you, Rina! I am Dito. I am in grade one.', id: 'Senang bertemu denganmu, Rina! Aku Dito. Aku kelas satu.' }
    ],
    vocab: [
      { en: 'My name is ...', read: 'mai neim iz', id: 'Namaku adalah ...', icon: 'name_card' },
      { en: 'I am a boy', read: 'ai em e boi', id: 'Aku anak laki-laki', icon: 'kid_boy' },
      { en: 'I am a girl', read: 'ai em e gerl', id: 'Aku anak perempuan', icon: 'kid_girl' },
      { en: 'I am seven years old', read: 'ai em se-ven yirs old', id: 'Umurku 7 tahun', icon: 'birthday_cake' },
      { en: 'I am in grade one', read: 'ai em in greid wan', id: 'Aku kelas 1 SD', icon: 'school_house' },
      { en: 'Nice to meet you', read: 'nais tu mit yu', id: 'Senang bertemu denganmu', icon: 'wave_hello' }
    ],
    game: {
      type: 'id_card_maker',
      title: 'Buat Kartu Nama Lucuku!',
      instruction: 'Pilih gambarmu, ketik namamu dan umurmu, lalu klik tombol "Perkenalkan Aku!" untuk mendengarnya!'
    },
    quiz: [
      {
        q: 'Jika kamu ingin menyebutkan namamu, kalimat apa yang dipakai?',
        promptIcon: 'name_card',
        options: [
          { label: 'My name is ...', icon: 'name_card', correct: true },
          { label: 'Good night', icon: 'moon_night', correct: false },
          { label: 'I am hungry', icon: 'fruit_apple', correct: false }
        ]
      },
      {
        q: 'Lihat gambar ini! Manakah yang artinya "I am a girl"?',
        promptSpeak: 'I am a girl',
        options: [
          { label: 'Boy', icon: 'kid_boy', correct: false },
          { label: 'Girl', icon: 'kid_girl', correct: true },
          { label: 'School', icon: 'school_house', correct: false }
        ]
      },
      {
        q: 'Gambar kue ulang tahun ini untuk menceritakan tentang...',
        promptIcon: 'birthday_cake',
        options: [
          { label: 'I am seven years old', icon: 'birthday_cake', correct: true },
          { label: 'Good morning', icon: 'sun_morning', correct: false },
          { label: 'My bag', icon: 'thing_bag', correct: false }
        ]
      },
      {
        q: 'Manakah gambar yang menunjukkan "I am a boy"?',
        promptSpeak: 'I am a boy',
        options: [
          { label: 'Girl', icon: 'kid_girl', correct: false },
          { label: 'Boy', icon: 'kid_boy', correct: true },
          { label: 'Name Card', icon: 'name_card', correct: false }
        ]
      }
    ]
  },

  {
    id: 3,
    slug: 'numbers',
    titleEn: 'Numbers (1–10)',
    titleId: 'Berhitung Angka 1–10',
    badge: '🔢',
    color: '#339af0',
    bgSoft: '#e7f5ff',
    image: 'assets/images/bab3.jpg',
    goal: 'Anak dapat mengenal, melafalkan, dan menghitung benda dari angka 1 (One) sampai 10 (Ten).',
    dialogue: [
      { speaker: 'Siti', avatar: 'kid_girl', en: 'How many apples are there?', id: 'Ada berapa banyak apel di sana?' },
      { speaker: 'Budi', avatar: 'kid_boy', en: 'One, two, three! There are three apples!', id: 'Satu, dua, tiga! Ada tiga apel!' }
    ],
    vocab: [
      { en: 'One', read: 'wan', id: '1 (Satu)', num: 1, bg: '#ff6b6b' },
      { en: 'Two', read: 'tu', id: '2 (Dua)', num: 2, bg: '#ffa94d' },
      { en: 'Three', read: 'thri', id: '3 (Tiga)', num: 3, bg: '#ffd43b' },
      { en: 'Four', read: 'for', id: '4 (Empat)', num: 4, bg: '#51cf66' },
      { en: 'Five', read: 'faiv', id: '5 (Lima)', num: 5, bg: '#20c997' },
      { en: 'Six', read: 'siks', id: '6 (Enam)', num: 6, bg: '#339af0' },
      { en: 'Seven', read: 'se-ven', id: '7 (Tujuh)', num: 7, bg: '#5c7cfa' },
      { en: 'Eight', read: 'eit', id: '8 (Delapan)', num: 8, bg: '#9775fa' },
      { en: 'Nine', read: 'nain', id: '9 (Sembilan)', num: 9, bg: '#f06595' },
      { en: 'Ten', read: 'ten', id: '10 (Sepuluh)', num: 10, bg: '#ff8787' }
    ],
    game: {
      type: 'counting_basket',
      title: 'Ayo Hitung Bintang & Apel!',
      instruction: 'Ketuk tombol (+ Tambah) untuk memasukkan apel ke keranjang dan dengarkan hitungannya dari 1 sampai 10!'
    },
    quiz: [
      {
        q: 'Hitung jumlah apel lucu di bawah ini! Ada berapa?',
        countItems: { icon: 'fruit_apple', count: 3 },
        options: [
          { label: 'Two (2)', num: 2, bg: '#ffa94d', correct: false },
          { label: 'Three (3)', num: 3, bg: '#ffd43b', correct: true },
          { label: 'Five (5)', num: 5, bg: '#20c997', correct: false }
        ]
      },
      {
        q: 'Hitung jumlah bintang ceria ini! Ada berapa?',
        countItems: { icon: 'star_item', count: 5 },
        options: [
          { label: 'Four (4)', num: 4, bg: '#51cf66', correct: false },
          { label: 'Five (5)', num: 5, bg: '#20c997', correct: true },
          { label: 'Six (6)', num: 6, bg: '#339af0', correct: false }
        ]
      },
      {
        q: 'Manakah angka "Seven"?',
        promptSpeak: 'Seven',
        options: [
          { label: 'Six', num: 6, bg: '#339af0', correct: false },
          { label: 'Seven', num: 7, bg: '#5c7cfa', correct: true },
          { label: 'Nine', num: 9, bg: '#f06595', correct: false }
        ]
      },
      {
        q: 'Hitung ada berapa bebek kuning di bawah ini?',
        countItems: { icon: 'animal_duck', count: 4 },
        options: [
          { label: 'Four (4)', num: 4, bg: '#51cf66', correct: true },
          { label: 'Two (2)', num: 2, bg: '#ffa94d', correct: false },
          { label: 'Eight (8)', num: 8, bg: '#9775fa', correct: false }
        ]
      }
    ]
  },

  {
    id: 4,
    slug: 'colours',
    titleEn: 'Colours',
    titleId: 'Mengenal Warna',
    badge: '🎨',
    color: '#f06595',
    bgSoft: '#fff0f6',
    image: 'assets/images/bab4.jpg',
    goal: 'Anak dapat mengenali dan menyebutkan warna-warna dasar dalam Bahasa Inggris.',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'What colour is the apple?', id: 'Apa warna buah apel itu?' },
      { speaker: 'Dito', avatar: 'kid_boy', en: 'It is red! And the banana is yellow!', id: 'Warnanya merah! Dan pisang warnanya kuning!' }
    ],
    vocab: [
      { en: 'Red', read: 'red', id: 'Merah', colorHex: '#ff4d4f' },
      { en: 'Blue', read: 'blu', id: 'Biru', colorHex: '#339af0' },
      { en: 'Yellow', read: 'ye-lo', id: 'Kuning', colorHex: '#ffd43b' },
      { en: 'Green', read: 'grin', id: 'Hijau', colorHex: '#40c057' },
      { en: 'Orange', read: 'o-renj', id: 'Jingga / Oranye', colorHex: '#ff922b' },
      { en: 'Purple', read: 'per-pel', id: 'Ungu', colorHex: '#9c36b5' },
      { en: 'Pink', read: 'pingk', id: 'Merah Muda', colorHex: '#f783ac' },
      { en: 'White', read: 'wait', id: 'Putih', colorHex: '#f8f9fa' }
    ],
    game: {
      type: 'color_painter',
      title: 'Studio Mewarnai Kuas Ajaib!',
      instruction: 'Pilih ember cat warna di bawah, lalu ketuk balon, bintang, atau bunga untuk mewarnainya!'
    },
    quiz: [
      {
        q: 'Warna apakah buah apel ini?',
        promptIcon: 'fruit_apple',
        options: [
          { label: 'Red', colorHex: '#ff4d4f', correct: true },
          { label: 'Blue', colorHex: '#339af0', correct: false },
          { label: 'Purple', colorHex: '#9c36b5', correct: false }
        ]
      },
      {
        q: 'Pilih warna "Yellow"!',
        promptSpeak: 'Yellow',
        options: [
          { label: 'Green', colorHex: '#40c057', correct: false },
          { label: 'Yellow', colorHex: '#ffd43b', correct: true },
          { label: 'Orange', colorHex: '#ff922b', correct: false }
        ]
      },
      {
        q: 'Warna apakah buah anggur lucu ini?',
        promptIcon: 'fruit_grapes',
        options: [
          { label: 'Pink', colorHex: '#f783ac', correct: false },
          { label: 'Red', colorHex: '#ff4d4f', correct: false },
          { label: 'Purple', colorHex: '#9c36b5', correct: true }
        ]
      },
      {
        q: 'Pilih warna "Green" seperti daun!',
        promptSpeak: 'Green',
        options: [
          { label: 'Green', colorHex: '#40c057', correct: true },
          { label: 'Blue', colorHex: '#339af0', correct: false },
          { label: 'Yellow', colorHex: '#ffd43b', correct: false }
        ]
      }
    ]
  },

  {
    id: 5,
    slug: 'shapes',
    titleEn: 'Shapes',
    titleId: 'Mengenal Bentuk',
    badge: '🔷',
    color: '#20c997',
    bgSoft: '#e6fcf5',
    image: 'assets/images/bab5.jpg',
    goal: 'Anak dapat mengenali dan menyebutkan bentuk-bentuk geometri sederhana di sekitar kita.',
    dialogue: [
      { speaker: 'Budi', avatar: 'kid_boy', en: 'Look! My robot has a square head!', id: 'Lihat! Robotku punya kepala berbentuk kotak!' },
      { speaker: 'Siti', avatar: 'kid_girl', en: 'Wow! And the wheels are circles!', id: 'Wah! Dan rodanya berbentuk lingkaran!' }
    ],
    vocab: [
      { en: 'Circle', read: 'ser-kel', id: 'Lingkaran', icon: 'shape_circle' },
      { en: 'Square', read: 'skwer', id: 'Persegi / Kotak', icon: 'shape_square' },
      { en: 'Triangle', read: 'trai-eng-gel', id: 'Segitiga', icon: 'shape_triangle' },
      { en: 'Rectangle', read: 'rek-teng-gel', id: 'Persegi Panjang', icon: 'shape_rectangle' },
      { en: 'Star', read: 'star', id: 'Bintang', icon: 'shape_star' },
      { en: 'Heart', read: 'hart', id: 'Hati', icon: 'shape_heart' }
    ],
    game: {
      type: 'shape_matcher',
      title: 'Tebak & Tempel Bentuk Lucu!',
      instruction: 'Lihat bentuk yang diminta di kotak misi, lalu ketuk gambar bentuk yang sama!'
    },
    quiz: [
      {
        q: 'Bentuk apakah gambar ini?',
        promptIcon: 'shape_triangle',
        options: [
          { label: 'Circle', icon: 'shape_circle', correct: false },
          { label: 'Triangle', icon: 'shape_triangle', correct: true },
          { label: 'Square', icon: 'shape_square', correct: false }
        ]
      },
      {
        q: 'Manakah bentuk "Circle"?',
        promptSpeak: 'Circle',
        options: [
          { label: 'Circle', icon: 'shape_circle', correct: true },
          { label: 'Star', icon: 'shape_star', correct: false },
          { label: 'Heart', icon: 'shape_heart', correct: false }
        ]
      },
      {
        q: 'Bentuk apakah gambar yang bersinar ini?',
        promptIcon: 'shape_star',
        options: [
          { label: 'Rectangle', icon: 'shape_rectangle', correct: false },
          { label: 'Star', icon: 'shape_star', correct: true },
          { label: 'Square', icon: 'shape_square', correct: false }
        ]
      },
      {
        q: 'Manakah bentuk "Square" (Persegi)?',
        promptSpeak: 'Square',
        options: [
          { label: 'Heart', icon: 'shape_heart', correct: false },
          { label: 'Triangle', icon: 'shape_triangle', correct: false },
          { label: 'Square', icon: 'shape_square', correct: true }
        ]
      }
    ]
  },

  {
    id: 6,
    slug: 'things-around',
    titleEn: 'Things Around Us',
    titleId: 'Benda di Sekitar Kita',
    badge: '🎒',
    color: '#fab005',
    bgSoft: '#fff9db',
    sceneKey: 'bab6',
    goal: 'Anak dapat menyebutkan nama benda-benda yang sering ditemui di dalam kelas dan tas sekolah.',
    dialogue: [
      { speaker: 'Siti', avatar: 'kid_girl', en: 'What is in your bag, Budi?', id: 'Apa yang ada di dalam tasmu, Budi?' },
      { speaker: 'Budi', avatar: 'kid_boy', en: 'I have a book, a pencil, and a ruler!', id: 'Aku punya sebuah buku, pensil, dan penggaris!' }
    ],
    vocab: [
      { en: 'Book', read: 'buk', id: 'Buku', icon: 'thing_book' },
      { en: 'Pencil', read: 'pen-sil', id: 'Pensil', icon: 'thing_pencil' },
      { en: 'Bag', read: 'beg', id: 'Tas Sekolah', icon: 'thing_bag' },
      { en: 'Eraser', read: 'i-rei-ser', id: 'Penghapus', icon: 'thing_eraser' },
      { en: 'Ruler', read: 'ru-ler', id: 'Penggaris', icon: 'thing_ruler' },
      { en: 'Chair', read: 'cer', id: 'Kursi', icon: 'thing_chair' }
    ],
    game: {
      type: 'pack_school_bag',
      title: 'Ayo Rapikan Tas Sekolah!',
      instruction: 'Ketuk benda-benda di meja untuk memasukkannya ke dalam tas sekolah sambil mendengar namanya!'
    },
    quiz: [
      {
        q: 'Benda apakah ini yang dipakai untuk menulis?',
        promptIcon: 'thing_pencil',
        options: [
          { label: 'Pencil', icon: 'thing_pencil', correct: true },
          { label: 'Chair', icon: 'thing_chair', correct: false },
          { label: 'Bag', icon: 'thing_bag', correct: false }
        ]
      },
      {
        q: 'Manakah gambar "Book"?',
        promptSpeak: 'Book',
        options: [
          { label: 'Ruler', icon: 'thing_ruler', correct: false },
          { label: 'Book', icon: 'thing_book', correct: true },
          { label: 'Eraser', icon: 'thing_eraser', correct: false }
        ]
      },
      {
        q: 'Benda apakah ini untuk menghapus tulisan?',
        promptIcon: 'thing_eraser',
        options: [
          { label: 'Bag', icon: 'thing_bag', correct: false },
          { label: 'Eraser', icon: 'thing_eraser', correct: true },
          { label: 'Book', icon: 'thing_book', correct: false }
        ]
      },
      {
        q: 'Manakah gambar "Bag" (Tas)?',
        promptSpeak: 'Bag',
        options: [
          { label: 'Chair', icon: 'thing_chair', correct: false },
          { label: 'Pencil', icon: 'thing_pencil', correct: false },
          { label: 'Bag', icon: 'thing_bag', correct: true }
        ]
      }
    ]
  },

  {
    id: 7,
    slug: 'animals',
    titleEn: 'Cute Animals',
    titleId: 'Hewan-Hewan Lucu',
    badge: '🐾',
    color: '#40c057',
    bgSoft: '#ebfbee',
    sceneKey: 'bab7',
    goal: 'Anak dapat mengenali dan menyebutkan nama hewan-hewan yang akrab di lingkungan sekitar.',
    dialogue: [
      { speaker: 'Dito', avatar: 'kid_boy', en: 'I have a cute cat! Meow!', id: 'Aku punya seekor kucing lucu! Meong!' },
      { speaker: 'Rina', avatar: 'kid_girl', en: 'I like rabbits and yellow ducks!', id: 'Aku suka kelinci dan bebek kuning!' }
    ],
    vocab: [
      { en: 'Cat', read: 'ket', id: 'Kucing', icon: 'animal_cat', sound: 'Meow! Meow!' },
      { en: 'Dog', read: 'dog', id: 'Anjing', icon: 'animal_dog', sound: 'Woof! Woof!' },
      { en: 'Duck', read: 'dak', id: 'Bebek', icon: 'animal_duck', sound: 'Quack! Quack!' },
      { en: 'Rabbit', read: 're-bit', id: 'Kelinci', icon: 'animal_rabbit', sound: 'Hop! Hop!' },
      { en: 'Bird', read: 'berd', id: 'Burung', icon: 'animal_bird', sound: 'Tweet! Tweet!' },
      { en: 'Fish', read: 'fish', id: 'Ikan', icon: 'animal_fish', sound: 'Blub! Blub!' },
      { en: 'Cow', read: 'kau', id: 'Sapi', icon: 'animal_cow', sound: 'Moo! Moo!' },
      { en: 'Elephant', read: 'e-le-fen', id: 'Gajah', icon: 'animal_elephant', sound: 'Toot! Toot!' }
    ],
    game: {
      type: 'animal_park',
      title: 'Taman Suara Hewan Lucu!',
      instruction: 'Ketuk setiap hewan di taman untuk melihatnya melompat gembira dan mendengar suara lucunya!'
    },
    quiz: [
      {
        q: 'Hewan apakah yang bertelinga panjang ini?',
        promptIcon: 'animal_rabbit',
        options: [
          { label: 'Cat', icon: 'animal_cat', correct: false },
          { label: 'Rabbit', icon: 'animal_rabbit', correct: true },
          { label: 'Fish', icon: 'animal_fish', correct: false }
        ]
      },
      {
        q: 'Manakah gambar "Duck" (Bebek)?',
        promptSpeak: 'Duck',
        options: [
          { label: 'Duck', icon: 'animal_duck', correct: true },
          { label: 'Bird', icon: 'animal_bird', correct: false },
          { label: 'Cow', icon: 'animal_cow', correct: false }
        ]
      },
      {
        q: 'Hewan besar berbelalai panjang ini disebut...',
        promptIcon: 'animal_elephant',
        options: [
          { label: 'Dog', icon: 'animal_dog', correct: false },
          { label: 'Elephant', icon: 'animal_elephant', correct: true },
          { label: 'Cat', icon: 'animal_cat', correct: false }
        ]
      },
      {
        q: 'Manakah hewan yang berenang di air ("Fish")?',
        promptSpeak: 'Fish',
        options: [
          { label: 'Cow', icon: 'animal_cow', correct: false },
          { label: 'Rabbit', icon: 'animal_rabbit', correct: false },
          { label: 'Fish', icon: 'animal_fish', correct: true }
        ]
      }
    ]
  },

  {
    id: 8,
    slug: 'describe-friends',
    titleEn: 'Describe Friends',
    titleId: 'Mengenal Ciri Teman',
    badge: '🤝',
    color: '#15aabf',
    bgSoft: '#e3fafc',
    image: 'assets/images/bab8.jpg',
    goal: 'Anak dapat mendeskripsikan ciri fisik dan perasaan teman secara sederhana dan penuh kasih sayang.',
    dialogue: [
      { speaker: 'Rina', avatar: 'kid_girl', en: 'Look at Edo! He is tall and happy!', id: 'Lihat Edo! Dia tinggi dan ceria!' },
      { speaker: 'Budi', avatar: 'kid_boy', en: 'And Lina has curly hair and glasses!', id: 'Dan Lina berambut keriting serta berkacamata!' }
    ],
    vocab: [
      { en: 'Tall', read: 'tol', id: 'Tinggi', icon: 'desc_tall' },
      { en: 'Short', read: 'short', id: 'Pendek', icon: 'desc_short' },
      { en: 'Happy', read: 'he-pi', id: 'Senang / Ceria', icon: 'desc_happy' },
      { en: 'Sad', read: 'sed', id: 'Sedih', icon: 'desc_sad' },
      { en: 'Curly hair', read: 'ker-li her', id: 'Rambut keriting', icon: 'desc_curly' },
      { en: 'Glasses', read: 'gla-siz', id: 'Berkacamata', icon: 'desc_glasses' }
    ],
    game: {
      type: 'friend_builder',
      title: 'Ayo Dandani Karakter Teman!',
      instruction: 'Ketuk tombol ciri-ciri di bawah untuk mengubah ekspresi, rambut, dan kacamata temanmu!'
    },
    quiz: [
      {
        q: 'Teman ini tersenyum lebar! Perasaan apa itu?',
        promptIcon: 'desc_happy',
        options: [
          { label: 'Happy', icon: 'desc_happy', correct: true },
          { label: 'Sad', icon: 'desc_sad', correct: false },
          { label: 'Short', icon: 'desc_short', correct: false }
        ]
      },
      {
        q: 'Manakah gambar yang menunjukkan "Curly hair"?',
        promptSpeak: 'Curly hair',
        options: [
          { label: 'Glasses', icon: 'desc_glasses', correct: false },
          { label: 'Curly hair', icon: 'desc_curly', correct: true },
          { label: 'Tall', icon: 'desc_tall', correct: false }
        ]
      },
      {
        q: 'Teman ini memakai kacamata. Dalam Bahasa Inggris disebut...',
        promptIcon: 'desc_glasses',
        options: [
          { label: 'Sad', icon: 'desc_sad', correct: false },
          { label: 'Glasses', icon: 'desc_glasses', correct: true },
          { label: 'Short', icon: 'desc_short', correct: false }
        ]
      },
      {
        q: 'Lawan kata dari "Short" (pendek) adalah...',
        promptIcon: 'desc_tall',
        options: [
          { label: 'Tall', icon: 'desc_tall', correct: true },
          { label: 'Sad', icon: 'desc_sad', correct: false },
          { label: 'Curly hair', icon: 'desc_curly', correct: false }
        ]
      }
    ]
  },

  {
    id: 9,
    slug: 'family',
    titleEn: 'My Family',
    titleId: 'Keluargaku Tercinta',
    badge: '👨‍👩‍👧‍👦',
    color: '#e64980',
    bgSoft: '#fff0f6',
    sceneKey: 'bab9',
    goal: 'Anak dapat mengenali dan memperkenalkan anggota keluarga inti dan kakek-nenek dalam Bahasa Inggris.',
    dialogue: [
      { speaker: 'Siti', avatar: 'kid_girl', en: 'This is my father and this is my mother.', id: 'Ini ayahku dan ini ibuku.' },
      { speaker: 'Dito', avatar: 'kid_boy', en: 'I love my family very much!', id: 'Aku sangat menyayangi keluargaku!' }
    ],
    vocab: [
      { en: 'Father', read: 'fa-dher', id: 'Ayah', icon: 'fam_father' },
      { en: 'Mother', read: 'ma-dher', id: 'Ibu', icon: 'fam_mother' },
      { en: 'Brother', read: 'bra-dher', id: 'Saudara Laki-laki', icon: 'fam_brother' },
      { en: 'Sister', read: 'sis-ter', id: 'Saudara Perempuan', icon: 'fam_sister' },
      { en: 'Grandfather', read: 'gren-fa-dher', id: 'Kakek', icon: 'fam_grandpa' },
      { en: 'Grandmother', read: 'gren-ma-dher', id: 'Nenek', icon: 'fam_grandma' }
    ],
    game: {
      type: 'family_tree',
      title: 'Pohon Keluarga Bahagia!',
      instruction: 'Ketuk setiap bingkai foto di pohon keluarga untuk menyapa dan mengenal mereka!'
    },
    quiz: [
      {
        q: 'Siapakah anggota keluarga pada gambar ini?',
        promptIcon: 'fam_mother',
        options: [
          { label: 'Father', icon: 'fam_father', correct: false },
          { label: 'Mother', icon: 'fam_mother', correct: true },
          { label: 'Brother', icon: 'fam_brother', correct: false }
        ]
      },
      {
        q: 'Manakah gambar "Grandfather" (Kakek)?',
        promptSpeak: 'Grandfather',
        options: [
          { label: 'Grandfather', icon: 'fam_grandpa', correct: true },
          { label: 'Grandmother', icon: 'fam_grandma', correct: false },
          { label: 'Sister', icon: 'fam_sister', correct: false }
        ]
      },
      {
        q: 'Gambar ini adalah "Father". Artinya dalam Bahasa Indonesia adalah...',
        promptIcon: 'fam_father',
        options: [
          { label: 'Ayah (Father)', icon: 'fam_father', correct: true },
          { label: 'Nenek (Grandmother)', icon: 'fam_grandma', correct: false },
          { label: 'Ibu (Mother)', icon: 'fam_mother', correct: false }
        ]
      },
      {
        q: 'Manakah gambar "Sister" (Saudara Perempuan)?',
        promptSpeak: 'Sister',
        options: [
          { label: 'Brother', icon: 'fam_brother', correct: false },
          { label: 'Father', icon: 'fam_father', correct: false },
          { label: 'Sister', icon: 'fam_sister', correct: true }
        ]
      }
    ]
  },

  {
    id: 10,
    slug: 'fruits',
    titleEn: 'Yummy Fruits',
    titleId: 'Buah-Buahan Segar',
    badge: '🍓',
    color: '#fa5252',
    bgSoft: '#fff5f5',
    image: 'assets/images/bab10.jpg',
    goal: 'Anak dapat menyebutkan nama buah-buahan yang disukai menggunakan kalimat sederhana "I like ...".',
    dialogue: [
      { speaker: 'Budi', avatar: 'kid_boy', en: 'Do you like apples, Rina?', id: 'Apakah kamu suka apel, Rina?' },
      { speaker: 'Rina', avatar: 'kid_girl', en: 'Yes, I do! I like apples and strawberries!', id: 'Ya, aku suka! Aku suka apel dan stroberi!' }
    ],
    vocab: [
      { en: 'Apple', read: 'e-pel', id: 'Apel', icon: 'fruit_apple' },
      { en: 'Banana', read: 'ba-na-na', id: 'Pisang', icon: 'fruit_banana' },
      { en: 'Orange', read: 'o-renj', id: 'Jeruk', icon: 'fruit_orange' },
      { en: 'Mango', read: 'meng-go', id: 'Mangga', icon: 'fruit_mango' },
      { en: 'Grapes', read: 'greips', id: 'Anggur', icon: 'fruit_grapes' },
      { en: 'Watermelon', read: 'wo-ter-me-len', id: 'Semangka', icon: 'fruit_watermelon' },
      { en: 'Strawberry', read: 'stro-be-ri', id: 'Stroberi', icon: 'fruit_strawberry' }
    ],
    game: {
      type: 'fruit_basket',
      title: 'Keranjang Piknik Buah Segar!',
      instruction: 'Lihat buah yang diminta untuk piknik, lalu ketuk buah yang benar untuk memasukkannya ke keranjang!'
    },
    quiz: [
      {
        q: 'Buah kuning melengkung yang disukai monyet ini adalah...',
        promptIcon: 'fruit_banana',
        options: [
          { label: 'Banana', icon: 'fruit_banana', correct: true },
          { label: 'Apple', icon: 'fruit_apple', correct: false },
          { label: 'Grapes', icon: 'fruit_grapes', correct: false }
        ]
      },
      {
        q: 'Manakah gambar buah "Watermelon" (Semangka)?',
        promptSpeak: 'Watermelon',
        options: [
          { label: 'Orange', icon: 'fruit_orange', correct: false },
          { label: 'Watermelon', icon: 'fruit_watermelon', correct: true },
          { label: 'Mango', icon: 'fruit_mango', correct: false }
        ]
      },
      {
        q: 'Buah merah mungil bertopi hijau ini adalah...',
        promptIcon: 'fruit_strawberry',
        options: [
          { label: 'Strawberry', icon: 'fruit_strawberry', correct: true },
          { label: 'Banana', icon: 'fruit_banana', correct: false },
          { label: 'Grapes', icon: 'fruit_grapes', correct: false }
        ]
      },
      {
        q: 'Manakah buah "Orange" (Jeruk)?',
        promptSpeak: 'Orange',
        options: [
          { label: 'Apple', icon: 'fruit_apple', correct: false },
          { label: 'Orange', icon: 'fruit_orange', correct: true },
          { label: 'Strawberry', icon: 'fruit_strawberry', correct: false }
        ]
      }
    ]
  }
];
