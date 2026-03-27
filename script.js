
const allCards = [


  {
    cat: "Nouns",         //category (nhóm lớn - nouns/verbs/)
    type: "Noun",
    word: "teenagers",
    phonetic: "/ˈtiːneɪdʒəz/",
    example: "Some <strong>teenagers</strong> do part-time jobs after school."
  },
  //* Đây là 1 flashcard object 
  //! Đang bị hardcoded data


  {
    cat: "Nouns", type: "Noun", word: "skills", phonetic: "/skɪlz/",
    example: "Cooking is one of the useful <strong>skills</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "public transport", phonetic: "/ˈpʌblɪk ˈtrænspɔːt/",
    example: "The bus is a form of <strong>public transport</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "walking", phonetic: "/ˈwɔːkɪŋ/",
    example: "Some students go to school by <strong>walking</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "cycling", phonetic: "/ˈsaɪklɪŋ/",
    example: "<strong>Cycling</strong> is good exercise."
  },
  {
    cat: "Nouns", type: "Noun", word: "relationships", phonetic: "/rɪˈleɪʃənʃɪps/",
    example: "Teenagers should have good <strong>relationships</strong> with others."
  },
  {
    cat: "Nouns", type: "Noun", word: "part-time jobs", phonetic: "/ˈpɑːt taɪm dʒɒbz/",
    example: "Many students do <strong>part-time jobs</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "meals", phonetic: "/miːlz/",
    example: "Families often eat <strong>meals</strong> together."
  },
  {
    cat: "Nouns", type: "Noun", word: "parents", phonetic: "/ˈpeərənts/",
    example: "Teenagers should help their <strong>parents</strong> at home."
  },
  {
    cat: "Nouns", type: "Noun", word: "household chores", phonetic: "/ˈhaʊshəʊld tʃɔːz/",
    example: "Teenagers should do <strong>household chores</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "laundry", phonetic: "/ˈlɔːndri/",
    example: "Teenagers should learn how to do the <strong>laundry</strong>."
  },
  {
    cat: "Nouns", type: "Noun", word: "independence", phonetic: "/ˌɪndɪˈpendəns/",
    example: "Doing chores can develop <strong>independence</strong>."
  },

  // -- VERBS (động từ) --
  {
    cat: "Verbs", type: "Verb", word: "become", phonetic: "/bɪˈkʌm/",
    example: "Many teenagers want to <strong>become</strong> independent."
  },
  {
    cat: "Verbs", type: "Verb", word: "achieve", phonetic: "/əˈtʃiːv/",
    example: "Students work hard to <strong>achieve</strong> their goals."
  },
  {
    cat: "Verbs", type: "Verb", word: "make sure", phonetic: "/meɪk ʃʊə/",
    example: "Parents <strong>make sure</strong> their children are safe."
  },
  {
    cat: "Verbs", type: "Verb", word: "get around", phonetic: "/ɡet əˈraʊnd/",
    example: "Public transport helps people <strong>get around</strong> easily."
  },
  {
    cat: "Verbs", type: "Verb", word: "communicate", phonetic: "/kəˈmjuːnɪkeɪt/",
    example: "Students need to <strong>communicate</strong> with others."
  },
  {
    cat: "Verbs", type: "Verb", word: "develop", phonetic: "/dɪˈveləp/",
    example: "Students <strong>develop</strong> new skills at school."
  },
  {
    cat: "Verbs", type: "Verb", word: "manage", phonetic: "/ˈmænɪdʒ/",
    example: "Teenagers should learn to <strong>manage</strong> money."
  },
  {
    cat: "Verbs", type: "Verb", word: "cook", phonetic: "/kʊk/",
    example: "Students should <strong>cook</strong> healthy food."
  },

  // -- ADJECTIVES (tính từ) --
  {
    cat: "Adjectives", type: "Adjective", word: "independent", phonetic: "/ˌɪndɪˈpendənt/",
    example: "Learning life skills helps students become <strong>independent</strong>."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "necessary", phonetic: "/ˈnesəsəri/",
    example: "Sleep is <strong>necessary</strong> for good health."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "important", phonetic: "/ɪmˈpɔːtnt/",
    example: "Healthy food is <strong>important</strong> for teenagers."
  },
  {
    cat: "Adjectives", type: "Adjective", word: "healthy", phonetic: "/ˈhelθi/",
    example: "Students should eat <strong>healthy</strong> meals."
  },
];

// Danh sách tab danh mục (thứ tự hiển thị)
const CATS = ["All", "Nouns", "Verbs", "Adjectives"];

// ─────────────────────────────────────────────────
//TODO  2. TRẠNG THÁI ỨNG DỤNG (APPLICATION STATE)
//!    S là object duy nhất lưu toàn bộ trạng thái của một session .


let S = {
  cat: "All",                 //*điều khiên


  deck: [],                  //* dữ liệu


  idx: 0,                    //* UI


  flipped: false,            //* UI


  known: 0,                 //* kết quả và tiến trình
  again: 0,                 //* kết quả và tiến trình
  againList: [],            //* kết quả và tiến trình
  done: false,              //* kết quả và tiến trình
  reviewMode: false         //* kết quả và tiến trình
};


// ──────────────────────────────────────────────────────────────────────────────────────────
//TODO  3. KHỞI TẠO & LẤY BỘ THẺ

function getDeck(cat) {         //* Hàm này là lấy danh sách card theo category



  const base = cat === "All" ? allCards : allCards.filter(c => c.cat === cat);



  return [...base].sort(() => Math.random() - 0.5);
  //* Cả dòng này là trả về một danh sách card đã được trộn ngẫu nhiên


}

//───────────────────────────────────────────────────────────────────────────────────────
//TODO  TẠO MỘT SESSION MỚI: tạo deck mới + reset toàn bộ trạng thái học


function init(cat, review) {



  const deck = review
    ? [...S.againList].sort(() => Math.random() - 0.5)
    : getDeck(cat);

  //* Nếu review thì học lại từ sai, không thì lấy deck mới theo category



  S = {
    cat,
    deck,
    idx: 0,
    flipped: false,
    known: 0,
    again: 0,
    againList: [],
    done: false,
    reviewMode: !!review
  };


  render();


} //! Thiếu "}" sẽ bị xóa sạch nội dung





// ───────────────────────────────────────────────────────────────────────────────────────────
//TODO 4. TEXT-TO-SPEECH (TTS)


let curUtter = null; // Lưu utterance đang phát để có thể dừng




function speak(text, btnId) {


  if (!window.speechSynthesis) return;


  if (curUtter && window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    //* dừng toàn bộ việc đọc (text-to-speech) ngay lập tức
    // Tức là dừng cái đang đọc trước rồi mới đọc cái mới.

    document.querySelectorAll('.speak-front-btn,.speak-back-btn')


      .forEach(b => b.classList.remove('speaking'));



    if (curUtter._text === text) { curUtter = null; return; }


  }


  const clean = text.replace(/<[^>]+>/g, '').replace(/\(.*?\)/g, '').trim();
  //* xoá tag HTML + xoá phần không cần đọc (nội dung trong ngoặc):



  const u = new SpeechSynthesisUtterance(clean);
  //* tạo một object chứa nội dung sẽ đọc = clean
  u._text = text;       // Lưu lại text gốc để so sánh khi toggle
  u.lang = 'en-GB';    // Giọng Anh-Anh
  u.rate = 0.90;       // Tốc độ đọc hơi chậm để dễ nghe
  u.pitch = 0.9;



  //! Đúng chuẩn: tách data hiển thị vs data xử lý:

  const vs = window.speechSynthesis.getVoices();
  const v = vs.find(v => v.lang.startsWith('en') && v.name.includes('Google'))
    || vs.find(v => v.lang === 'en-GB')
    || vs.find(v => v.lang.startsWith('en'));
  if (v) u.voice = v;

  const btn = document.getElementById(btnId);

  // Thêm/xoá class .speaking để chạy animation pulse
  u.onstart = () => { if (btn) btn.classList.add('speaking'); };
  u.onend = u.onerror = () => {
    document.querySelectorAll('.speak-front-btn,.speak-back-btn')
      .forEach(b => b.classList.remove('speaking'));
    curUtter = null;
  };

  curUtter = u;
  window.speechSynthesis.speak(u);
}

// Hai hàm tiện ích gọi speak() cho từng ngữ cảnh
function speakWord() { const c = S.deck[S.idx]; if (c) speak(c.word, 'speakFront'); }
function speakExample() { const c = S.deck[S.idx]; if (c) speak(c.example, 'speakBack'); }


// ────────────────────────────────────────────────────────────────────────────────────────────
//TODO 5. HÀNH ĐỘNG NGƯỜI DÙNG
// ────────────────────────────────────────────────────────────────────────────────────────────

function flip() {
  if (S.done) return;                  // Không lật khi đã hoàn thành
  S.flipped = !S.flipped;
  document.getElementById('cardInner')
    .classList.toggle('flipped', S.flipped);
}

function rate(knew) {
  if (knew) {
    S.known++;
  } else {
    S.again++;
    S.againList.push(S.deck[S.idx]);
  }

  S.idx++;

  // Hết bộ thẻ → hiện màn hình complete
  if (S.idx >= S.deck.length) {
    S.done = true;
    render();
    return;
  }

  // Còn thẻ → chuyển sang thẻ tiếp, reset flip
  S.flipped = false;
  cardRender();
  updateStats();
}

// prev() / next(): điều hướng thủ công (không đánh giá)
function prev() {
  if (S.idx <= 0) return;
  S.idx--;
  S.flipped = false;
  cardRender();
  updateStats();
}

function next() {
  if (S.idx >= S.deck.length - 1) return;
  S.idx++;
  S.flipped = false;
  cardRender();
  updateStats();
}


// ─────────────────────────────────────────────────
//TODO 6. RENDER – VẼ GIAO DIỆN
const SPEAKER = `<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>`;
const ROTATE = `<svg viewBox="0 0 24 24"><path d="M12 4V1L8 5l4 4V6a6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6H4a8 8 0 0 0 8 8 8 8 0 0 0 8-8 8 8 0 0 0-8-8z"/></svg>`;


function render() {
  document.getElementById('app').innerHTML = `
    <!-- Header: nhãn Unit, tiêu đề, phụ đề -->
    <div class="header">
      <div class="unit-tag">Unit 8 · Paragraph 1</div>
      <div class="title">Becoming Independent</div>
      <div class="subtitle">${S.deck.length} words · ${S.reviewMode ? "Review mode" : "Study mode"}</div>
    </div>

    <!-- Tabs danh mục — map() biến mảng CATS thành chuỗi HTML nút -->
    <div class="cat-row">
      ${CATS.map(c => `
        <button
          class="cat-btn ${S.cat === c && !S.reviewMode ? 'active' : ''}"
          onclick="init('${c}', false)"
        >${c}</button>
      `).join('')}
    </div>

    <!-- Chips thống kê -->
    <div class="stats-strip">
      <div class="stat-chip"><span>📚</span><span class="val">${S.deck.length}</span><span>cards</span></div>
      <div class="stat-chip"><span>✅</span><span class="val" id="knownCount">${S.known}</span><span>known</span></div>
      <div class="stat-chip"><span>🔁</span><span class="val" id="againCount">${S.again}</span><span>review</span></div>
    </div>

    <!-- Thanh tiến độ -->
    <div class="progress-row">
      <span class="prog-label">Progress</span>
      <div class="prog-bar">
        <div class="prog-fill" id="progFill"
          style="width:${S.deck.length ? S.idx / S.deck.length * 100 : 0}%">
        </div>
      </div>
      <span class="prog-count" id="progCount">${S.idx}/${S.deck.length}</span>
    </div>

    <!-- Vùng thẻ — hiện cardHTML() hoặc completeHTML() -->
    <div id="cardArea">${S.done ? completeHTML() : cardHTML()}</div>
  `;
}

// cardRender(): chỉ cập nhật #cardArea, giữ nguyên phần trên.
//   Gọi sau mỗi lần prev/next/rate (không cần rebuild toàn trang).
function cardRender() {
  const a = document.getElementById('cardArea');
  if (a) a.innerHTML = cardHTML();
  updateStats();
}

// cardHTML(): trả về chuỗi HTML thẻ hiện tại.
//   Gồm: card-scene (flip 3D), rate-row, nav-row.
function cardHTML() {
  const c = S.deck[S.idx]; // Thẻ hiện tại

  return `
  <!-- Vùng thẻ 3D — click vào sẽ gọi flip() -->
  <div class="card-scene" onclick="flip()">
    <div class="card-inner" id="cardInner" ${S.flipped ? 'class="flipped"' : ''}>

      <!-- MẶT TRƯỚC: từ + phiên âm + nút loa -->
      <div class="card-face card-front-face">
        <div class="card-type-badge">${c.type}</div>
        <div class="card-num">${S.idx + 1} / ${S.deck.length}</div>
        <div class="card-word">${c.word}</div>
        ${c.phonetic ? `<div class="card-phonetic">${c.phonetic}</div>` : ''}
        <!-- event.stopPropagation() ngăn click nút lan lên card-scene (không flip) -->
        <button class="speak-front-btn" id="speakFront"
          onclick="event.stopPropagation(); speakWord()" title="Hear pronunciation">
          ${SPEAKER}
        </button>
        <div class="flip-hint">${ROTATE} Tap to see example</div>
      </div>

      <!-- MẶT SAU: câu ví dụ + nút loa -->
      <div class="card-face card-back-face">
        <div class="card-type-badge" style="background:#e8efe8; color:var(--accent2)">${c.type}</div>
        <div class="card-num" style="color:var(--muted)">${S.idx + 1} / ${S.deck.length}</div>
        <div class="back-example">${c.example}</div>
        <button class="speak-back-btn" id="speakBack"
          onclick="event.stopPropagation(); speakExample()" title="Hear example">
          ${SPEAKER}
        </button>
        <div class="back-flip-hint">${ROTATE} Tap to flip back</div>
      </div>

    </div>
  </div>

  <!-- Nút đánh giá (chỉ có tác dụng sau khi lật thẻ) -->
  <div class="rate-row">
    <button class="rate-btn again" onclick="rate(false)">🔁 Study again</button>
    <button class="rate-btn know"  onclick="rate(true)">✅ Got it!</button>
  </div>

  <!-- Nút điều hướng -->
  <div class="nav-row">
    <button class="nav-btn" onclick="prev()" ${S.idx === 0 ? 'disabled' : ''}>← Prev</button>
    <button class="nav-btn" onclick="next()" ${S.idx >= S.deck.length - 1 ? 'disabled' : ''}>Next →</button>
  </div>`;
}

// completeHTML(): màn hình kết thúc.
//   Tính % đúng, chọn emoji và thông điệp tương ứng,
//   hiện lưới kết quả và các nút hành động tiếp theo.
function completeHTML() {
  const pct = S.deck.length ? Math.round(S.known / S.deck.length * 100) : 0;

  // Chọn emoji theo ngưỡng %
  const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '⭐' : pct >= 50 ? '📖' : '💪';

  // Thông điệp khuyến khích theo ngưỡng %
  const msg = pct >= 90 ? "Outstanding! You know all the words!"
    : pct >= 70 ? "Great job! A little more review and you'll nail it!"
      : pct >= 50 ? "Good effort! Review the ones you missed."
        : "Keep going! Practice makes perfect.";

  return `
  <div class="complete-card">
    <span class="complete-icon">${emoji}</span>
    <div class="complete-title">${pct >= 80 ? 'Well done!' : 'Round complete!'}</div>
    <div class="complete-sub">${msg}</div>

    <!-- Lưới kết quả: known / review -->
    <div class="result-grid">
      <div class="result-box green">
        <div class="rb-val">${S.known}</div>
        <div class="rb-label">✅ Known</div>
      </div>
      <div class="result-box orange">
        <div class="rb-val">${S.again}</div>
        <div class="rb-label">🔁 Review</div>
      </div>
    </div>

    <!-- Nút hành động — nút "Review X cards" chỉ hiện khi có thẻ cần ôn -->
    <div class="action-row">
      ${S.again > 0
      ? `<button class="action-btn primary" onclick="init('${S.cat}', true)">🔁 Review ${S.again} cards</button>`
      : ''}
      <button class="action-btn secondary" onclick="init('${S.cat}', false)">🔄 Shuffle & restart</button>
      <button class="action-btn secondary" onclick="init('All', false)">📚 All words</button>
    </div>
  </div>`;
}

// updateStats(): cập nhật nhẹ các element stats mà không render lại toàn trang.
//   Chỉ chạm đúng 4 element cần thay đổi.
function updateStats() {
  const pf = document.getElementById('progFill');
  const pc = document.getElementById('progCount');
  const kc = document.getElementById('knownCount');
  const ac = document.getElementById('againCount');

  if (pf) pf.style.width = (S.deck.length ? S.idx / S.deck.length * 100 : 0) + '%';
  if (pc) pc.textContent = `${S.idx}/${S.deck.length}`;
  if (kc) kc.textContent = S.known;
  if (ac) ac.textContent = S.again;
}


// ─────────────────────────────────────────────────
//TODO 7. KHỞI CHẠY ỨNG DỤNG (BOOT)

window.speechSynthesis.getVoices();
window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
init("All", false);
