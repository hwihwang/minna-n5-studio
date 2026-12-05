(function () {
  const synth = window.speechSynthesis;
  let jaVoices = [];
  let selectedVoiceURI = localStorage.getItem('minna_voice_uri') || '';
  let speechRate = parseFloat(localStorage.getItem('minna_speech_rate') || '0.9');
  let sequenceCancelled = false;

  // Build Kanji -> Kana map from all N5 lessons + common N5 kanji compounds
  const COMMON_KANJI_READINGS = [
    ['日本語', 'にほんご'], ['日本人', 'にほんじん'], ['日本', 'にほん'], ['ベトナム人', 'べとなむじん'],
    ['初めまして', 'はじめまして'], ['お願いします', 'おねがいします'], ['ありがとうございます', 'ありがとうございます'],
    ['お名前', 'おなまえ'], ['名前', 'なまえ'], ['私', 'わたし'], ['学生', 'がくせい'], ['先生', 'せんせい'],
    ['会社員', 'かいしゃいん'], ['社員', 'しゃいん'], ['会社', 'かいしゃ'], ['学校', 'がっこう'],
    ['大学', 'だいがく'], ['病院', 'びょういん'], ['銀行', 'ぎんこう'], ['郵便局', 'ゆうびんきょく'],
    ['図書館', 'としょかん'], ['美術館', 'びじゅつかん'], ['公園', 'こうえん'], ['駅', 'えき'],
    ['毎朝', 'まいあさ'], ['毎晩', 'まいばん'], ['毎日', 'まいにち'], ['今週', 'こんしゅう'],
    ['来週', 'らいしゅう'], ['先週', 'せんしゅう'], ['来年', 'らいねん'], ['今年', 'ことし'],
    ['今日', 'きょう'], ['明日', 'あした'], ['昨日', 'きのう'], ['今', 'いま'], ['何時', 'なんじ'],
    ['時間', 'じかん'], ['分', 'ふん'], ['半', 'はん'], ['時', 'じ'], ['円', 'えん'],
    ['電車', 'でんしゃ'], ['自転車', 'じてんしゃ'], ['飛行機', 'ひこうき'], ['車', 'くるま'],
    ['友達', 'ともだち'], ['家族', 'かぞく'], ['一人', 'ひとり'], ['二人', 'ふたり'], ['四人', 'よにん'],
    ['父', 'ちち'], ['母', 'はは'], ['兄', 'あに'], ['姉', 'あね'], ['弟', 'おとうと'], ['妹', 'いもうと'],
    ['朝ご飯', 'あさごはん'], ['昼ご飯', 'ひるごはん'], ['晩ご飯', 'ばんごはん'], ['ご飯', 'ごはん'],
    ['料理', 'りょうり'], ['映画', 'えいが'], ['音楽', 'おんがく'], ['写真', 'しゃしん'], ['手紙', 'てがみ'],
    ['電話', 'でんわ'], ['漢字', 'かんじ'], ['本', 'ほん'], ['辞書', 'じしょ'], ['新聞', 'しんぶん'],
    ['部屋', 'へや'], ['机', 'つくえ'], ['上', 'うえ'], ['下', 'した'], ['中', 'なか'], ['前', 'まえ'],
    ['後ろ', 'うしろ'], ['右', 'みぎ'], ['左', 'ひだり'], ['隣', 'となり'], ['近く', 'ちかく'],
    ['勉強', 'べんきょう'], ['仕事', 'しごと'], ['買い物', 'かいもの'], ['散歩', 'さんぽ'], ['旅行', 'りょこう'],
    ['趣味', 'しゅみ'], ['天気', 'てんき'], ['雨', 'あめ'], ['雪', 'ゆき'], ['春', 'はる'], ['夏', 'なつ'],
    ['秋', 'あき'], ['冬', 'ふゆ'], ['季節', 'きせつ'], ['休み', 'やすみ'], ['国', 'くに'], ['町', 'まち'],
    ['東京', 'とうきょう'], ['京都', 'きょうと'], ['大阪', 'おおさか'], ['富士山', 'ふじさん'],
    ['食べ', 'たべ'], ['飲み', 'のみ'], ['行き', 'いき'], ['行っ', 'いっ'], ['来', 'き'], ['帰り', 'かえり'],
    ['帰っ', 'かえっ'], ['起き', 'おき'], ['寝', 'ね'], ['見', 'み'], ['聞き', 'きき'], ['読み', 'よみ'],
    ['書き', 'かき'], ['買い', 'かい'], ['買っ', 'かっ'], ['撮り', 'とり'], ['会', 'あ'], ['話し', 'はなし'],
    ['住ん', 'すん'], ['知っ', 'しっ'], ['知り', 'しり'], ['作っ', 'つくっ'], ['教え', 'おしえ'],
    ['習い', 'ならい'], ['泳ぎ', 'およぎ'], ['泳ぐ', 'およぐ'], ['歌い', 'うたい'], ['歩き', 'あるき'],
    ['思い', 'おもい'], ['言い', 'いい'], ['言っ', 'いっ'], ['好き', 'すき'], ['上手', 'じょうず'],
    ['元気', 'げんき'], ['便利', 'べんり'], ['静か', 'しずか'], ['綺麗', 'きれい'], ['有名', 'ゆうめい'],
    ['大きい', 'おおきい'], ['小さい', 'ちいさい'], ['新しい', 'あたらしい'], ['古い', 'ふるい'],
    ['高い', 'たかい'], ['安い', 'やすい'], ['難しい', 'むずかしい'], ['楽しい', 'たのしい'],
    ['暑い', 'あつい'], ['寒い', 'さむい'], ['広い', 'ひろい'], ['明るい', 'あかるい'], ['欲しい', 'ほしい'],
    ['一番', 'いちばん'], ['少し', 'すこし'], ['一度', 'いちど'], ['お金', 'おかね'], ['水', 'みず'],
    ['お茶', 'おちゃ'], ['薬', 'くすり'], ['靴', 'くつ'], ['傘', 'かさ'], ['時計', 'とけい'], ['花', 'はな'],
    ['人', 'ひと'], ['何', 'なに'], ['誰', 'だれ'], ['方', 'ほう'], ['前', 'まえ'], ['時', 'とき'],
    ['一', '1'], ['二', '2'], ['三', '3'], ['四', '4'], ['五', '5'], ['六', '6'], ['七', '7'], ['八', '8'], ['九', '9'], ['十', '10']
  ];

  let kanjiPairsCache = null;
  function getKanjiPairs() {
    if (kanjiPairsCache) return kanjiPairsCache;
    const map = new Map();
    COMMON_KANJI_READINGS.forEach(([k, v]) => map.set(k, v));
    if (window.MINNA_DATA && Array.isArray(window.MINNA_DATA.lessons)) {
      window.MINNA_DATA.lessons.forEach(lesson => {
        (lesson.vocab || []).forEach(v => {
          if (v.kanji && v.kana && !v.kanji.includes('/') && !v.kana.includes('/')) {
            const cleanKanji = v.kanji.replace(/\[.*?\]|（.*?）|\(.*?\)|〜/g, '').trim();
            const cleanKana = v.kana.replace(/\[.*?\]|（.*?）|\(.*?\)|〜/g, '').trim();
            if (cleanKanji && cleanKana && cleanKanji !== cleanKana) {
              map.set(cleanKanji, cleanKana);
            }
          }
        });
      });
    }
    kanjiPairsCache = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
    return kanjiPairsCache;
  }

  function kataToHira(str) {
    return str.replace(/[\u30a1-\u30f6]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  }

  function normalizeJapanese(text) {
    if (!text) return '';
    let s = text.trim();
    // Convert full-width digits to half-width
    s = s.replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xfee0));
    // Replace known kanji compounds with kana
    for (const [kanji, kana] of getKanjiPairs()) {
      if (s.includes(kanji)) {
        s = s.split(kanji).join(kana);
      }
    }
    s = kataToHira(s.toLowerCase());
    // Strip punctuation, spaces, symbols
    s = s.replace(/[\s　。、.,!?！？「」『』()（）\[\]・―…ー\-]/g, '');
    return s;
  }

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[m][n];
  }

  function scoreJapaneseSpeech(spoken, expected) {
    const normSpoken = normalizeJapanese(spoken);
    const normExpected = normalizeJapanese(expected);
    if (!normExpected) return { score: 0, normSpoken, normExpected };
    if (!normSpoken) return { score: 0, normSpoken, normExpected };
    const dist = levenshtein(normSpoken, normExpected);
    const maxLen = Math.max(normSpoken.length, normExpected.length);
    const score = Math.max(0, Math.round((1 - dist / maxLen) * 100));
    return { score, normSpoken, normExpected };
  }

  function sanitizeForTTS(text) {
    return String(text || '')
      .replace(/\[.*?\]/g, '')
      .replace(/（.*?）/g, '')
      .replace(/\(.*?\)/g, '')
      .replace(/〜/g, '')
      .replace(/\s*\/\s*/g, '、')
      .replace(/―/g, '、')
      .trim();
  }

  function populateVoices() {
    if (!synth) return;
    const all = synth.getVoices() || [];
    jaVoices = all.filter(v => (v.lang || '').toLowerCase().startsWith('ja'));
    const select = document.getElementById('voiceSelect');
    if (!select) return;
    select.innerHTML = '';

    if (jaVoices.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Mặc định trình duyệt (ja-JP)';
      select.appendChild(opt);
      return;
    }

    // Prefer natural Japanese voices
    const preferred = jaVoices.find(v => /nanami|google|haruka|ayumi|kyoko|otoya/i.test(v.name)) || jaVoices[0];
    if (!selectedVoiceURI || !jaVoices.some(v => v.voiceURI === selectedVoiceURI)) {
      selectedVoiceURI = preferred.voiceURI;
    }

    jaVoices.forEach(v => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${v.name.replace('Microsoft ', '')}`;
      if (v.voiceURI === selectedVoiceURI) opt.selected = true;
      select.appendChild(opt);
    });
  }

  function stop() {
    sequenceCancelled = true;
    if (synth) synth.cancel();
  }

  function speak(text, opts = {}) {
    if (!synth) {
      if (window.showToast) window.showToast('Trình duyệt không hỗ trợ đọc giọng nói.');
      return;
    }
    sequenceCancelled = true;
    synth.cancel();
    const cleaned = sanitizeForTTS(text);
    if (!cleaned) return;

    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = 'ja-JP';
    utter.rate = opts.rate || speechRate;
    const voice = jaVoices.find(v => v.voiceURI === selectedVoiceURI);
    if (voice) utter.voice = voice;
    if (opts.onEnd) utter.onend = opts.onEnd;
    if (opts.onError) utter.onerror = opts.onError;
    synth.speak(utter);
  }

  function speakSequence(lines, onHighlight, onDone) {
    if (!synth || !lines || lines.length === 0) return;
    synth.cancel();
    sequenceCancelled = false;
    let idx = 0;

    function playNext() {
      if (sequenceCancelled || idx >= lines.length) {
        if (onHighlight) onHighlight(-1);
        if (onDone) onDone();
        return;
      }
      const currentIdx = idx;
      if (onHighlight) onHighlight(currentIdx);
      const utter = new SpeechSynthesisUtterance(sanitizeForTTS(lines[currentIdx]));
      utter.lang = 'ja-JP';
      utter.rate = speechRate;
      const voice = jaVoices.find(v => v.voiceURI === selectedVoiceURI);
      if (voice) utter.voice = voice;
      utter.onend = () => {
        idx += 1;
        setTimeout(playNext, 350);
      };
      utter.onerror = () => {
        if (onHighlight) onHighlight(-1);
        if (onDone) onDone();
      };
      synth.speak(utter);
    }
    playNext();
  }

  // Speech Recognition wrapper
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRec = null;

  function isRecognitionSupported() {
    return Boolean(SpeechRec);
  }

  function startRecognition({ onInterim, onResult, onError, onEnd }) {
    if (!SpeechRec) {
      if (onError) onError('Trình duyệt của bạn chưa hỗ trợ nhận diện giọng nói. Hãy mở bằng Chrome hoặc Edge (qua file Mo-Web-Hoc-N5.bat).');
      return null;
    }
    if (activeRec) {
      try { activeRec.abort(); } catch (_) {}
    }
    const rec = new SpeechRec();
    rec.lang = 'ja-JP';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;

    let finalTranscript = '';
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const txt = e.results[i][0].transcript;
        if (e.results[i].isFinal) {
          finalTranscript += txt;
        } else {
          interim += txt;
        }
      }
      if (onInterim) onInterim(finalTranscript || interim);
      if (finalTranscript && onResult) {
        onResult(finalTranscript);
      }
    };
    rec.onerror = (e) => {
      let msg = 'Không nghe rõ giọng nói. Hãy thử lại gần micro hơn.';
      if (e.error === 'not-allowed') msg = 'Bạn chưa cấp quyền Micro cho trình duyệt. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ để cho phép Micro.';
      else if (e.error === 'no-speech') msg = 'Chưa phát hiện âm thanh. Hãy bấm Micro và nói to, rõ ràng bằng tiếng Nhật.';
      else if (e.error === 'network') msg = 'Cần kết nối mạng (hoặc chạy qua http://localhost) để trình duyệt nhận diện tiếng Nhật.';
      if (onError) onError(msg);
    };
    rec.onend = () => {
      activeRec = null;
      if (onEnd) onEnd();
    };

    activeRec = rec;
    try {
      rec.start();
    } catch (err) {
      if (onError) onError('Không thể khởi động Micro: ' + err.message);
    }
    return rec;
  }

  function stopRecognition() {
    if (activeRec) {
      try { activeRec.stop(); } catch (_) {}
      activeRec = null;
    }
  }

  // Self-recording with MediaRecorder (works everywhere!)
  let mediaRecorder = null;
  let audioChunks = [];

  async function toggleAudioRecorder(onReadyBlob, onError) {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      return false; // stopped
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (onError) onError('Trình duyệt không hỗ trợ ghi âm (hãy mở bằng localhost qua Mo-Web-Hoc-N5.bat).');
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        stream.getTracks().forEach(t => t.stop());
        if (onReadyBlob) onReadyBlob(url);
      };
      mediaRecorder.start();
      return true; // started
    } catch (err) {
      if (onError) onError('Không thể truy cập Micro để ghi âm. Hãy cấp quyền Micro trong trình duyệt.');
      return false;
    }
  }

  // Bind UI controls on DOM load
  window.addEventListener('DOMContentLoaded', () => {
    populateVoices();
    if (synth && typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = populateVoices;
    }
    const voiceSelect = document.getElementById('voiceSelect');
    if (voiceSelect) {
      voiceSelect.addEventListener('change', (e) => {
        selectedVoiceURI = e.target.value;
        localStorage.setItem('minna_voice_uri', selectedVoiceURI);
        speak('こんにちは。いっしょに がんばりましょう！');
      });
    }
    const speedRange = document.getElementById('speedRange');
    const speedLabel = document.getElementById('speedLabel');
    if (speedRange && speedLabel) {
      speedRange.value = String(speechRate);
      speedLabel.textContent = speechRate.toFixed(2).replace(/0$/, '') + 'x';
      speedRange.addEventListener('input', (e) => {
        speechRate = parseFloat(e.target.value);
        speedLabel.textContent = speechRate.toFixed(2).replace(/0$/, '') + 'x';
        localStorage.setItem('minna_speech_rate', String(speechRate));
      });
    }
  });

  window.SpeechEngine = {
    speak,
    stop,
    speakSequence,
    isRecognitionSupported,
    startRecognition,
    stopRecognition,
    toggleAudioRecorder,
    scoreJapaneseSpeech,
    normalizeJapanese
  };
})();
