/**
 * 10 Interactive Kid-Friendly Object Mini-Games (one unique game per chapter)
 */

const ChapterGames = (() => {
  function renderGame(container, chapter, onEarnStar) {
    const type = chapter.game.type;
    container.innerHTML = '';

    switch (type) {
      case 'time_greeter':
        renderTimeGreeter(container, onEarnStar);
        break;
      case 'id_card_maker':
        renderIdCardMaker(container, onEarnStar);
        break;
      case 'counting_basket':
        renderCountingBasket(container, onEarnStar);
        break;
      case 'color_painter':
        renderColorPainter(container, onEarnStar);
        break;
      case 'shape_matcher':
        renderShapeMatcher(container, onEarnStar);
        break;
      case 'pack_school_bag':
        renderPackSchoolBag(container, onEarnStar);
        break;
      case 'animal_park':
        renderAnimalPark(container, onEarnStar);
        break;
      case 'friend_builder':
        renderFriendBuilder(container, onEarnStar);
        break;
      case 'family_tree':
        renderFamilyTree(container, onEarnStar);
        break;
      case 'fruit_basket':
        renderFruitBasket(container, onEarnStar);
        break;
      default:
        container.innerHTML = '<p>Ayo bermain!</p>';
    }
  }

  // BAB 1: Interactive Sky & Greeting
  function renderTimeGreeter(container, onEarnStar) {
    const times = [
      { id: 'morning', label: 'Pagi 🌅', en: 'Good morning!', desc: 'Matahari terbit, ayo berangkat sekolah!', bg: 'linear-gradient(180deg, #74c0fc 0%, #fff3bf 100%)', icon: 'sun_morning' },
      { id: 'afternoon', label: 'Siang ☀️', en: 'Good afternoon!', desc: 'Matahari bersinar cerah di siang hari!', bg: 'linear-gradient(180deg, #339af0 0%, #ffe066 100%)', icon: 'sun_afternoon' },
      { id: 'evening', label: 'Sore 🌇', en: 'Good evening!', desc: 'Langit berwarna jingga menjelang malam!', bg: 'linear-gradient(180deg, #ff8787 0%, #748ffc 100%)', icon: 'sunset_evening' },
      { id: 'night', label: 'Malam 🌙', en: 'Good night!', desc: 'Bulan dan bintang bersinar, waktunya tidur!', bg: 'linear-gradient(180deg, #1c1e4a 0%, #3b5bdb 100%)', icon: 'moon_night' }
    ];
    const visited = new Set();

    container.innerHTML = `
      <div class="sky-stage" id="sky-stage" style="background:${times[0].bg}">
        <div class="sky-celestial bounce-pop" id="sky-icon">${CuteSVG.get('sun_morning')}</div>
        <div class="sky-speech">
          <div class="sky-en" id="sky-en">Good morning!</div>
          <div class="sky-id" id="sky-id">Matahari terbit, ayo berangkat sekolah!</div>
        </div>
      </div>
      <div class="game-btn-row">
        ${times.map(t => `<button class="play-pill-btn" data-tid="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="game-status" id="time-status">Coba ketuk semua 4 waktu untuk mendapat bintang! (0/4)</div>
    `;

    container.querySelectorAll('.play-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = times.find(x => x.id === btn.dataset.tid);
        const stage = container.querySelector('#sky-stage');
        const iconEl = container.querySelector('#sky-icon');
        stage.style.background = t.bg;
        iconEl.innerHTML = CuteSVG.get(t.icon);
        iconEl.classList.remove('bounce-pop');
        void iconEl.offsetWidth;
        iconEl.classList.add('bounce-pop');
        container.querySelector('#sky-en').textContent = t.en;
        container.querySelector('#sky-id').textContent = t.desc;
        BookAudio.playPop();
        BookAudio.speak(t.en);

        visited.add(t.id);
        const st = container.querySelector('#time-status');
        if (visited.size === 4) {
          st.textContent = '🎉 Hebat! Kamu sudah mencoba semua sapaan! (+1 Bintang)';
          onEarnStar();
        } else {
          st.textContent = `Bagus! Coba ketuk waktu lainnya ya! (${visited.size}/4)`;
        }
      });
    });
  }

  // BAB 2: Interactive Name Card Maker
  function renderIdCardMaker(container, onEarnStar) {
    let avatar = 'kid_girl';
    let earned = false;

    container.innerHTML = `
      <div class="id-maker-wrap">
        <div class="id-controls">
          <label>1. Pilih Karakter Lucu:</label>
          <div class="avatar-picker">
            <button class="avatar-opt active" data-av="kid_girl">${CuteSVG.get('kid_girl')}<span>Perempuan (Girl)</span></button>
            <button class="avatar-opt" data-av="kid_boy">${CuteSVG.get('kid_boy')}<span>Laki-laki (Boy)</span></button>
          </div>
          <label for="kid-name-input">2. Ketik Namamu:</label>
          <input id="kid-name-input" type="text" class="kid-input" placeholder="Contoh: Rina / Budi" maxlength="18" value="Budi"/>
          <label for="kid-age-input">3. Pilih Umurmu:</label>
          <div class="age-pills">
            ${[6, 7, 8].map(a => `<button class="age-btn ${a === 7 ? 'active' : ''}" data-age="${a}">${a} tahun</button>`).join('')}
          </div>
          <button class="big-action-btn" id="speak-intro-btn">🔊 Perkenalkan Aku!</button>
        </div>
        <div class="id-preview-card" id="id-preview-card">
          <div class="id-card-header">MY STUDENT CARD ⭐</div>
          <div class="id-card-body">
            <div class="id-avatar-box" id="id-avatar-box">${CuteSVG.get('kid_girl')}</div>
            <div class="id-card-lines">
              <div class="id-hello">Hello!</div>
              <div class="id-line">My name is <strong id="prev-name">Budi</strong>.</div>
              <div class="id-line">I am <strong id="prev-age">7</strong> years old.</div>
              <div class="id-line">I am in <strong>grade one</strong>!</div>
            </div>
          </div>
        </div>
      </div>
    `;

    let age = 7;
    const nameInput = container.querySelector('#kid-name-input');
    const prevName = container.querySelector('#prev-name');
    const prevAge = container.querySelector('#prev-age');
    const avBox = container.querySelector('#id-avatar-box');

    nameInput.addEventListener('input', () => {
      prevName.textContent = nameInput.value.trim() || 'Friend';
    });

    container.querySelectorAll('.avatar-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.avatar-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        avatar = btn.dataset.av;
        avBox.innerHTML = CuteSVG.get(avatar);
        BookAudio.playPop();
      });
    });

    container.querySelectorAll('.age-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.age-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        age = Number(btn.dataset.age);
        prevAge.textContent = age;
        BookAudio.playPop();
      });
    });

    container.querySelector('#speak-intro-btn').addEventListener('click', () => {
      const nm = nameInput.value.trim() || 'Friend';
      const genderWord = avatar === 'kid_girl' ? 'girl' : 'boy';
      const sentence = `Hello! My name is ${nm}. I am a ${genderWord}. I am ${age} years old. I am in grade one!`;
      BookAudio.playCorrect();
      BookAudio.speak(sentence);
      if (!earned) {
        earned = true;
        onEarnStar();
      }
    });
  }

  // BAB 3: Counting Basket (1-10)
  function renderCountingBasket(container, onEarnStar) {
    const words = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
    let count = 1;
    let itemType = 'fruit_apple';
    let earned = false;

    container.innerHTML = `
      <div class="count-controls">
        <button class="play-pill-btn active" data-item="fruit_apple">🍎 Apel</button>
        <button class="play-pill-btn" data-item="star_item">⭐ Bintang</button>
        <button class="play-pill-btn" data-item="animal_duck">🦆 Bebek</button>
      </div>
      <div class="count-stage" id="count-stage"></div>
      <div class="count-readout">
        <span class="count-big-num" id="count-big-num">1</span>
        <span class="count-big-word" id="count-big-word">One</span>
      </div>
      <div class="game-btn-row">
        <button class="big-action-btn secondary" id="btn-minus">➖ Kurangi</button>
        <button class="big-action-btn" id="btn-plus">➕ Tambah (+1)</button>
        <button class="big-action-btn warn" id="btn-reset">🔄 Ulangi</button>
      </div>
      <div class="game-status" id="count-status">Ayo hitung sampai 10 (Ten) untuk mendapat bintang!</div>
    `;

    function update() {
      const stage = container.querySelector('#count-stage');
      let html = '';
      for (let i = 0; i < count; i++) {
        html += `<div class="count-obj bounce-pop">${CuteSVG.get(itemType)}</div>`;
      }
      stage.innerHTML = html;
      container.querySelector('#count-big-num').textContent = count;
      container.querySelector('#count-big-word').textContent = words[count];
      if (count === 10 && !earned) {
        earned = true;
        container.querySelector('#count-status').textContent = '🎉 Yeay! Kamu berhasil berhitung sampai Ten (10)! (+1 Bintang)';
        BookAudio.playFanfare();
        onEarnStar();
      }
    }

    container.querySelectorAll('.count-controls .play-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.count-controls .play-pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        itemType = btn.dataset.item;
        BookAudio.playPop();
        update();
      });
    });

    container.querySelector('#btn-plus').addEventListener('click', () => {
      if (count < 10) {
        count++;
        BookAudio.playPop();
        BookAudio.speak(words[count]);
        update();
      } else {
        BookAudio.speak('Ten! Good job!');
      }
    });

    container.querySelector('#btn-minus').addEventListener('click', () => {
      if (count > 1) {
        count--;
        BookAudio.playPop();
        BookAudio.speak(words[count]);
        update();
      }
    });

    container.querySelector('#btn-reset').addEventListener('click', () => {
      count = 1;
      BookAudio.playPop();
      BookAudio.speak('One');
      update();
    });

    update();
  }

  // BAB 4: Magic Color Painter
  function renderColorPainter(container, onEarnStar) {
    const palette = [
      { name: 'Red', hex: '#ff4d4f' },
      { name: 'Blue', hex: '#339af0' },
      { name: 'Yellow', hex: '#ffd43b' },
      { name: 'Green', hex: '#40c057' },
      { name: 'Orange', hex: '#ff922b' },
      { name: 'Purple', hex: '#9c36b5' },
      { name: 'Pink', hex: '#f783ac' }
    ];
    let current = palette[0];
    const painted = new Set();

    container.innerHTML = `
      <div class="paint-palette">
        ${palette.map((c, idx) => `
          <button class="paint-swatch ${idx === 0 ? 'active' : ''}" data-hex="${c.hex}" data-name="${c.name}" style="background:${c.hex}">
            <span>${c.name}</span>
          </button>`).join('')}
      </div>
      <div class="paint-canvas">
        <div class="paint-target" data-part="balloon" title="Ketuk untuk mewarnai Balon!">
          <svg viewBox="0 0 120 140" class="paint-svg">
            <path d="M60 105 Q60 125 52 136" fill="none" stroke="#868e96" stroke-width="3"/>
            <ellipse class="colorable" cx="60" cy="56" rx="40" ry="48" fill="#ffffff" stroke="#495057" stroke-width="3.5"/>
            <circle cx="46" cy="50" r="4" fill="#3b2820"/><circle cx="74" cy="50" r="4" fill="#3b2820"/>
            <path d="M52 62 Q60 70 68 62" fill="none" stroke="#3b2820" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="paint-caption">Balon</div>
        </div>
        <div class="paint-target" data-part="star" title="Ketuk untuk mewarnai Bintang!">
          <svg viewBox="0 0 120 140" class="paint-svg">
            <polygon class="colorable" points="60,12 75,46 112,50 84,74 92,110 60,92 28,110 36,74 8,50 45,46" fill="#ffffff" stroke="#495057" stroke-width="3.5" stroke-linejoin="round"/>
            <circle cx="48" cy="60" r="4" fill="#3b2820"/><circle cx="72" cy="60" r="4" fill="#3b2820"/>
            <path d="M53 72 Q60 78 67 72" fill="none" stroke="#3b2820" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="paint-caption">Bintang</div>
        </div>
        <div class="paint-target" data-part="heart" title="Ketuk untuk mewarnai Hati!">
          <svg viewBox="0 0 120 140" class="paint-svg">
            <path class="colorable" d="M60 110 C22 84 10 58 16 38 C22 20 42 16 56 32 L60 36 L64 32 C78 16 98 20 104 38 C110 58 98 84 60 110 Z" fill="#ffffff" stroke="#495057" stroke-width="3.5"/>
            <circle cx="46" cy="56" r="4" fill="#3b2820"/><circle cx="74" cy="56" r="4" fill="#3b2820"/>
            <path d="M52 68 Q60 75 68 68" fill="none" stroke="#3b2820" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="paint-caption">Hati</div>
        </div>
      </div>
      <div class="game-status" id="paint-status">Warnai ketiga gambar lucu di atas! (0/3)</div>
    `;

    container.querySelectorAll('.paint-swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.paint-swatch').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        current = { name: btn.dataset.name, hex: btn.dataset.hex };
        BookAudio.playPop();
        BookAudio.speak(current.name);
      });
    });

    container.querySelectorAll('.paint-target').forEach(t => {
      t.addEventListener('click', () => {
        const shape = t.querySelector('.colorable');
        shape.setAttribute('fill', current.hex);
        t.classList.remove('bounce-pop');
        void t.offsetWidth;
        t.classList.add('bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(`It is ${current.name}!`);
        painted.add(t.dataset.part);
        const st = container.querySelector('#paint-status');
        if (painted.size === 3) {
          st.textContent = '🎨 Keren sekali! Semua gambar sudah berwarna cerah! (+1 Bintang)';
          onEarnStar();
        } else {
          st.textContent = `Cantik! Warnai gambar lainnya juga ya! (${painted.size}/3)`;
        }
      });
    });
  }

  // BAB 5: Shape Matcher
  function renderShapeMatcher(container, onEarnStar) {
    const shapes = [
      { id: 'shape_circle', name: 'Circle' },
      { id: 'shape_square', name: 'Square' },
      { id: 'shape_triangle', name: 'Triangle' },
      { id: 'shape_star', name: 'Star' },
      { id: 'shape_heart', name: 'Heart' },
      { id: 'shape_rectangle', name: 'Rectangle' }
    ];
    let targetIdx = 0;
    let score = 0;

    function renderRound() {
      const target = shapes[targetIdx];
      container.innerHTML = `
        <div class="mission-banner">
          <span>🎯 Cari bentuk: <strong>${target.name}</strong>!</span>
          <button class="mini-speak-btn" id="speak-shape-mission">🔊 Dengar</button>
        </div>
        <div class="object-play-grid">
          ${shapes.map(s => `
            <button class="play-obj-card" data-sid="${s.id}" data-sname="${s.name}">
              ${CuteSVG.get(s.id)}
              <span>${s.name}</span>
            </button>`).join('')}
        </div>
        <div class="game-status" id="shape-status">Skor cocokkan bentuk: ${score} / 4</div>
      `;

      container.querySelector('#speak-shape-mission').addEventListener('click', () => BookAudio.speak(`Find the ${target.name}`));
      container.querySelectorAll('.play-obj-card').forEach(card => {
        card.addEventListener('click', () => {
          if (card.dataset.sid === target.id) {
            score++;
            BookAudio.playCorrect();
            BookAudio.speak(`Yes! ${target.name}!`);
            if (score >= 4) {
              container.querySelector('#shape-status').textContent = '🎉 Hore! Kamu jago mengenal bentuk! (+1 Bintang)';
              onEarnStar();
              score = 0;
            }
            targetIdx = (targetIdx + 1) % shapes.length;
            setTimeout(renderRound, 700);
          } else {
            BookAudio.playWrong();
            card.classList.add('shake-wrong');
            setTimeout(() => card.classList.remove('shake-wrong'), 450);
          }
        });
      });
    }
    renderRound();
  }

  // BAB 6: Pack the School Bag
  function renderPackSchoolBag(container, onEarnStar) {
    const items = [
      { id: 'thing_book', name: 'Book' },
      { id: 'thing_pencil', name: 'Pencil' },
      { id: 'thing_eraser', name: 'Eraser' },
      { id: 'thing_ruler', name: 'Ruler' }
    ];
    const packed = new Set();

    container.innerHTML = `
      <div class="bag-game-wrap">
        <div class="desk-items" id="desk-items">
          ${items.map(it => `
            <button class="play-obj-card" data-it="${it.id}" data-name="${it.name}">
              ${CuteSVG.get(it.id)}
              <span>${it.name}</span>
            </button>`).join('')}
        </div>
        <div class="bag-drop-zone">
          <div class="bag-hero">${CuteSVG.get('thing_bag')}</div>
          <div class="bag-counter" id="bag-counter">Isi Tas: 0 / 4 benda</div>
          <div class="bag-packed-list" id="bag-packed-list"></div>
        </div>
      </div>
      <div class="game-status" id="bag-status">Ketuk semua benda di meja untuk dimasukkan ke tas sekolah!</div>
    `;

    container.querySelectorAll('.play-obj-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.it;
        const name = btn.dataset.name;
        if (packed.has(id)) return;
        packed.add(id);
        btn.classList.add('packed-done');
        BookAudio.playCorrect();
        BookAudio.speak(`Put the ${name} in the bag!`);

        container.querySelector('#bag-counter').textContent = `Isi Tas: ${packed.size} / 4 benda`;
        const chip = document.createElement('span');
        chip.className = 'packed-chip bounce-pop';
        chip.textContent = `✓ ${name}`;
        container.querySelector('#bag-packed-list').appendChild(chip);

        if (packed.size === 4) {
          container.querySelector('#bag-status').textContent = '🎒 Tas sekolahmu sudah rapi dan siap berangkat! (+1 Bintang)';
          BookAudio.playFanfare();
          onEarnStar();
        }
      });
    });
  }

  // BAB 7: Animal Sound Park
  function renderAnimalPark(container, onEarnStar) {
    const animals = [
      { id: 'animal_cat', name: 'Cat', sound: 'Meow! Meow!' },
      { id: 'animal_dog', name: 'Dog', sound: 'Woof! Woof!' },
      { id: 'animal_duck', name: 'Duck', sound: 'Quack! Quack!' },
      { id: 'animal_cow', name: 'Cow', sound: 'Moo! Moo!' },
      { id: 'animal_bird', name: 'Bird', sound: 'Tweet! Tweet!' },
      { id: 'animal_rabbit', name: 'Rabbit', sound: 'Hop! Hop!' }
    ];
    const tapped = new Set();

    container.innerHTML = `
      <div class="animal-bubble-bar" id="animal-bubble">🐾 Ketuk hewan lucu di bawah untuk mendengar suaranya!</div>
      <div class="object-play-grid">
        ${animals.map(a => `
          <button class="play-obj-card" data-aid="${a.id}" data-name="${a.name}" data-sound="${a.sound}">
            ${CuteSVG.get(a.id)}
            <span>${a.name}</span>
          </button>`).join('')}
      </div>
      <div class="game-status" id="animal-status">Hewan yang sudah disapa: 0 / 6</div>
    `;

    container.querySelectorAll('.play-obj-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const sound = btn.dataset.sound;
        btn.classList.remove('bounce-pop');
        void btn.offsetWidth;
        btn.classList.add('bounce-pop');
        container.querySelector('#animal-bubble').textContent = `✨ ${name} says: "${sound}"`;
        BookAudio.playPop();
        BookAudio.speak(`${name}! ${sound}`);

        tapped.add(btn.dataset.aid);
        const st = container.querySelector('#animal-status');
        if (tapped.size === animals.length) {
          st.textContent = '🎉 Wah, semua hewan di taman sudah kamu sapa! (+1 Bintang)';
          onEarnStar();
        } else {
          st.textContent = `Hewan yang sudah disapa: ${tapped.size} / ${animals.length}`;
        }
      });
    });
  }

  // BAB 8: Friend Builder
  function renderFriendBuilder(container, onEarnStar) {
    const traits = [
      { id: 'desc_happy', label: 'Happy 😊', sentence: 'My friend is happy!' },
      { id: 'desc_sad', label: 'Sad 😢', sentence: 'Oh no, my friend is sad.' },
      { id: 'desc_tall', label: 'Tall ⬆️', sentence: 'My friend is tall!' },
      { id: 'desc_short', label: 'Short ⬇️', sentence: 'My friend is short!' },
      { id: 'desc_curly', label: 'Curly Hair 🌀', sentence: 'My friend has curly hair!' },
      { id: 'desc_glasses', label: 'Glasses 👓', sentence: 'My friend wears glasses!' }
    ];
    const tried = new Set();

    container.innerHTML = `
      <div class="friend-stage">
        <div class="friend-avatar-big bounce-pop" id="friend-big-svg">${CuteSVG.get('desc_happy')}</div>
        <div class="friend-caption" id="friend-caption">My friend is happy!</div>
      </div>
      <div class="game-btn-row">
        ${traits.map(t => `<button class="play-pill-btn" data-id="${t.id}" data-sen="${t.sentence}">${t.label}</button>`).join('')}
      </div>
      <div class="game-status" id="friend-status">Coba ketuk minimal 4 ciri teman untuk mendapat bintang! (0/4)</div>
    `;

    container.querySelectorAll('.play-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const big = container.querySelector('#friend-big-svg');
        big.innerHTML = CuteSVG.get(btn.dataset.id);
        big.classList.remove('bounce-pop');
        void big.offsetWidth;
        big.classList.add('bounce-pop');
        container.querySelector('#friend-caption').textContent = btn.dataset.sen;
        BookAudio.playPop();
        BookAudio.speak(btn.dataset.sen);

        tried.add(btn.dataset.id);
        const st = container.querySelector('#friend-status');
        if (tried.size >= 4) {
          st.textContent = '🌟 Keren! Kamu sudah bisa mendeskripsikan teman dengan baik! (+1 Bintang)';
          onEarnStar();
        } else {
          st.textContent = `Coba ketuk ciri teman lainnya! (${tried.size}/4)`;
        }
      });
    });
  }

  // BAB 9: Happy Family Tree
  function renderFamilyTree(container, onEarnStar) {
    const members = [
      { id: 'fam_grandpa', en: 'Grandfather', idName: 'Kakek' },
      { id: 'fam_grandma', en: 'Grandmother', idName: 'Nenek' },
      { id: 'fam_father', en: 'Father', idName: 'Ayah' },
      { id: 'fam_mother', en: 'Mother', idName: 'Ibu' },
      { id: 'fam_brother', en: 'Brother', idName: 'Kakak/Adik Laki-laki' },
      { id: 'fam_sister', en: 'Sister', idName: 'Kakak/Adik Perempuan' }
    ];
    const met = new Set();

    container.innerHTML = `
      <div class="family-tree-box">
        <div class="tree-tier">
          ${members.slice(0, 2).map(m => `
            <button class="family-frame" data-fid="${m.id}" data-en="${m.en}" data-idn="${m.idName}">
              ${CuteSVG.get(m.id)}<strong>${m.en}</strong><small>${m.idName}</small>
            </button>`).join('')}
        </div>
        <div class="tree-connector">▼</div>
        <div class="tree-tier">
          ${members.slice(2, 4).map(m => `
            <button class="family-frame" data-fid="${m.id}" data-en="${m.en}" data-idn="${m.idName}">
              ${CuteSVG.get(m.id)}<strong>${m.en}</strong><small>${m.idName}</small>
            </button>`).join('')}
        </div>
        <div class="tree-connector">▼</div>
        <div class="tree-tier">
          ${members.slice(4, 6).map(m => `
            <button class="family-frame" data-fid="${m.id}" data-en="${m.en}" data-idn="${m.idName}">
              ${CuteSVG.get(m.id)}<strong>${m.en}</strong><small>${m.idName}</small>
            </button>`).join('')}
        </div>
      </div>
      <div class="game-status" id="family-status">Ketuk semua 6 foto keluarga untuk memperkenalkan mereka! (0/6)</div>
    `;

    container.querySelectorAll('.family-frame').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.classList.add('met-member', 'bounce-pop');
        BookAudio.playCorrect();
        BookAudio.speak(`This is my ${btn.dataset.en}!`);
        met.add(btn.dataset.fid);
        const st = container.querySelector('#family-status');
        if (met.size === 6) {
          st.textContent = '💖 Hebat! Kamu sudah memperkenalkan seluruh keluargamu! (+1 Bintang)';
          onEarnStar();
        } else {
          st.textContent = `Bagus! Ketuk foto anggota keluarga lainnya ya! (${met.size}/6)`;
        }
      });
    });
  }

  // BAB 10: Fresh Fruit Basket
  function renderFruitBasket(container, onEarnStar) {
    const fruits = [
      { id: 'fruit_apple', name: 'Apple' },
      { id: 'fruit_banana', name: 'Banana' },
      { id: 'fruit_orange', name: 'Orange' },
      { id: 'fruit_mango', name: 'Mango' },
      { id: 'fruit_grapes', name: 'Grapes' },
      { id: 'fruit_watermelon', name: 'Watermelon' },
      { id: 'fruit_strawberry', name: 'Strawberry' }
    ];
    let targetIdx = 0;
    let collected = 0;

    function renderRound() {
      const target = fruits[targetIdx];
      container.innerHTML = `
        <div class="mission-banner">
          <span>🧺 Ayo masukkan buah: <strong>${target.name}</strong> ke keranjang!</span>
          <button class="mini-speak-btn" id="speak-fruit-mission">🔊 Dengar</button>
        </div>
        <div class="object-play-grid">
          ${fruits.map(f => `
            <button class="play-obj-card" data-fid="${f.id}" data-name="${f.name}">
              ${CuteSVG.get(f.id)}
              <span>${f.name}</span>
            </button>`).join('')}
        </div>
        <div class="game-status" id="fruit-status">Buah di keranjang piknik: ${collected} / 4</div>
      `;

      container.querySelector('#speak-fruit-mission').addEventListener('click', () => BookAudio.speak(`I like ${target.name}!`));
      container.querySelectorAll('.play-obj-card').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.dataset.fid === target.id) {
            collected++;
            BookAudio.playCorrect();
            BookAudio.speak(`Yummy! I like ${target.name}!`);
            if (collected >= 4) {
              container.querySelector('#fruit-status').textContent = '🍓 Yummy! Keranjang piknik buahmu sudah penuh! (+1 Bintang)';
              BookAudio.playFanfare();
              onEarnStar();
              collected = 0;
            }
            targetIdx = (targetIdx + 1) % fruits.length;
            setTimeout(renderRound, 750);
          } else {
            BookAudio.playWrong();
            btn.classList.add('shake-wrong');
            setTimeout(() => btn.classList.remove('shake-wrong'), 450);
          }
        });
      });
    }
    renderRound();
  }

  return { renderGame };
})();
