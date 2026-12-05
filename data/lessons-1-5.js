window.MINNA_DATA = window.MINNA_DATA || { lessons: [] };

window.MINNA_DATA.lessons.push(
  {
    id: 1,
    title: 'Giới thiệu bản thân — N1 は N2 です',
    jpTitle: 'はじめまして',
    summary: 'Toàn bộ từ vựng & 7 mục giải thích ngữ pháp Bài 1 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    localAudio: [
      { title: 'Bài 1 — 問題 1 (Mondai 1)', src: 'audio/b1-mondai1.mp3' },
      { title: 'Bài 1 — 問題 2 (Mondai 2)', src: 'audio/b1-mondai2.mp3' }
    ],
    bunkei: [
      { jp: 'わたしは マイク・ミラーです。', ro: 'Watashi wa Maiku Miraa desu.', vi: 'Tôi là Mike Miller.' },
      { jp: 'サントスさんは がくせいじゃ ありません。', ro: 'Santosu-san wa gakusei ja arimasen.', vi: 'Anh Santos không phải là sinh viên.' },
      { jp: 'ミラーさんは かいしゃいんですか。', ro: 'Miraa-san wa kaishain desu ka.', vi: 'Anh Miller có phải là nhân viên công ty không?' },
      { jp: 'サントスさんも かいしゃいんです。', ro: 'Santosu-san mo kaishain desu.', vi: 'Anh Santos cũng là nhân viên công ty.' }
    ],
    vocab: [
      { kana: 'わたし', kanji: '私', hv: 'TƯ', ro: 'watashi', vi: 'tôi' },
      { kana: 'わたしたち', kanji: '私たち', hv: 'TƯ', ro: 'watashitachi', vi: 'chúng tôi, chúng ta' },
      { kana: 'あなた', kanji: '', ro: 'anata', vi: 'anh/chị, ông/bà, bạn (ngôi thứ hai)' },
      { kana: 'あのひと', kanji: 'あの人', hv: 'NHÂN', ro: 'ano hito', vi: 'người kia, người đó' },
      { kana: 'あのかた', kanji: 'あの方', hv: 'PHƯƠNG', ro: 'ano kata', vi: 'vị kia (cách nói lịch sự của あのひと)' },
      { kana: 'みなさん', kanji: '皆さん', hv: 'GIAI', ro: 'minasan', vi: 'các anh chị, các ông bà, quý vị' },
      { kana: '〜さん', kanji: '', ro: '~san', vi: 'anh, chị, ông, bà (gắn sau tên người khác)' },
      { kana: '〜ちゃん', kanji: '', ro: '~chan', vi: 'bé ~ (gắn sau tên trẻ em, gọi thân mật)' },
      { kana: '〜くん', kanji: '〜君', hv: 'QUÂN', ro: '~kun', vi: 'cậu ~ (gắn sau tên bé trai/bạn nam thân)' },
      { kana: '〜じん', kanji: '〜人', hv: 'NHÂN', ro: '~jin', vi: 'người (nước) ~ (ví dụ: アメリカじん, ベトナムじん)' },
      { kana: 'せんせい', kanji: '先生', hv: 'TIÊN SINH', ro: 'sensei', vi: 'thầy/cô giáo (không dùng khi tự giới thiệu nghề mình)' },
      { kana: 'きょうし', kanji: '教師', hv: 'GIÁO SƯ', ro: 'kyoushi', vi: 'giáo viên (dùng nói nghề nghiệp của bản thân)' },
      { kana: 'がくせい', kanji: '学生', hv: 'HỌC SINH', ro: 'gakusei', vi: 'học sinh, sinh viên' },
      { kana: 'かいしゃいん', kanji: '会社員', hv: 'HỘI XÃ VIÊN', ro: 'kaishain', vi: 'nhân viên công ty' },
      { kana: 'しゃいん', kanji: '社員', hv: 'XÃ VIÊN', ro: 'shain', vi: 'nhân viên của công ty ~ (ví dụ: IMCのしゃいん)' },
      { kana: 'ぎんこういん', kanji: '銀行員', hv: 'NGÂN HÀNH VIÊN', ro: 'ginkouin', vi: 'nhân viên ngân hàng' },
      { kana: 'いしゃ', kanji: '医者', hv: 'Y GIẢ', ro: 'isha', vi: 'bác sĩ' },
      { kana: 'けんきゅうしゃ', kanji: '研究者', hv: 'NGHIÊN CỨU GIẢ', ro: 'kenkyuusha', vi: 'nhà nghiên cứu' },
      { kana: 'エンジニア', kanji: '', ro: 'enjinia', vi: 'kỹ sư' },
      { kana: 'だいがく', kanji: '大学', hv: 'ĐẠI HỌC', ro: 'daigaku', vi: 'trường đại học' },
      { kana: 'びょういん', kanji: '病院', hv: 'BỆNH VIỆN', ro: 'byouin', vi: 'bệnh viện' },
      { kana: 'でんき', kanji: '電気', hv: 'ĐIỆN KHÍ', ro: 'denki', vi: 'điện, đèn điện' },
      { kana: 'だれ', kanji: '', ro: 'dare', vi: 'ai' },
      { kana: 'どなた', kanji: '', ro: 'donata', vi: 'vị nào (cách nói lịch sự của だれ)' },
      { kana: '〜さい', kanji: '〜歳', hv: 'TUẾ', ro: '~sai', vi: '~ tuổi' },
      { kana: 'なんさい', kanji: '何歳', hv: 'HÀ TUẾ', ro: 'nansai', vi: 'mấy tuổi' },
      { kana: 'おいくつ', kanji: '', ro: 'oikutsu', vi: 'bao nhiêu tuổi (lịch sự của なんさい)' },
      { kana: 'はい', kanji: '', ro: 'hai', vi: 'vâng, dạ' },
      { kana: 'いいえ', kanji: '', ro: 'iie', vi: 'không' },
      { kana: 'しつれいですが', kanji: '失礼ですが', hv: 'THẤT LỄ', ro: 'shitsurei desu ga', vi: 'xin lỗi,... (dùng khi muốn hỏi thông tin cá nhân)', cat: 'kaiwa' },
      { kana: 'おなまえは？', kanji: 'お名前は？', hv: 'DANH TIỀN', ro: 'onamae wa?', vi: 'Tên anh/chị là gì ạ?', cat: 'kaiwa' },
      { kana: 'はじめまして。', kanji: '初めまして。', hv: 'SƠ', ro: 'hajimemashite', vi: 'Rất hân hạnh được gặp anh/chị (lần đầu gặp)', cat: 'kaiwa' },
      { kana: 'どうぞ よろしく おねがいします。', kanji: '', ro: 'douzo yoroshiku onegaishimasu', vi: 'Rất mong nhận được sự giúp đỡ của anh/chị', cat: 'kaiwa' },
      { kana: 'こちらは 〜さんです。', kanji: '', ro: 'kochira wa ~san desu', vi: 'Đây là anh/chị ~', cat: 'kaiwa' },
      { kana: '〜から きました。', kanji: '〜から 来ました。', hv: 'LAI', ro: '~kara kimashita', vi: 'Tôi đến từ (đất nước/nơi) ~', cat: 'kaiwa' },
      { kana: 'アメリカ / イギリス / インド', kanji: '', ro: 'Amerika / Igirisu / Indo', vi: 'Mỹ / Anh / Ấn Độ', cat: 'extra' },
      { kana: 'インドネシア / かんこく / タイ', kanji: '韓国', hv: 'HÀN QUỐC', ro: 'Indoneshia / Kankoku / Tai', vi: 'Indonesia / Hàn Quốc / Thái Lan', cat: 'extra' },
      { kana: 'ちゅうごく / ドイツ / にほん', kanji: '中国 / 日本', hv: 'TRUNG QUỐC / NHẬT BẢN', ro: 'Chuugoku / Doitsu / Nihon', vi: 'Trung Quốc / Đức / Nhật Bản', cat: 'extra' },
      { kana: 'フランス / ブラジル / ベトナム', kanji: '', ro: 'Furansu / Burajiru / Betonamu', vi: 'Pháp / Brazil / Việt Nam', cat: 'extra' }
    ],
    grammar: [
      {
        pattern: '1. N1 は N2 です',
        meaning: 'N1 là N2 (Câu khẳng định danh từ)',
        explain: '• Trợ từ 「は」 biểu thị rằng danh từ N1 đứng trước nó là chủ đề của câu. Khi làm trợ từ, 「は」 viết là は nhưng đọc là 「wa」.\n• 「です」 đặt ở cuối câu khẳng định danh từ để biểu thị sự phán đoán/khẳng định và thái độ lịch sự đối với người nghe.',
        note: 'Trong tiếng Nhật, nếu chủ ngữ 「わたしは」 đã rõ trong ngữ cảnh thì thường được lược bỏ.',
        examples: [
          { jp: 'わたしは マイク・ミラーです。', ro: 'Watashi wa Maiku Miraa desu.', vi: 'Tôi là Mike Miller.' },
          { jp: 'わたしは かいしゃいんです。', ro: 'Watashi wa kaishain desu.', vi: 'Tôi là nhân viên công ty.' }
        ]
      },
      {
        pattern: '2. N1 は N2 じゃ ありません (では ありません)',
        meaning: 'N1 không phải là N2 (Câu phủ định danh từ)',
        explain: '• 「じゃ ありません」 là dạng phủ định của 「です」, dùng rộng rãi trong giao tiếp hàng ngày.\n• 「では ありません」 mang sắc thái trang trọng hơn, hay dùng trong bài phát biểu hoặc văn viết. (Chú ý 「は」 trong では đọc là 「wa」).',
        note: 'Không dùng 「ですじゃありません」 mà thay hẳn 「です」 bằng 「じゃ ありません」.',
        examples: [
          { jp: 'サントスさんは がくせいじゃ ありません。', ro: 'Santosu-san wa gakusei ja arimasen.', vi: 'Anh Santos không phải là sinh viên.' },
          { jp: 'わたしは せんせいでは ありません。', ro: 'Watashi wa sensei dewa arimasen.', vi: 'Tôi không phải là giáo viên.' }
        ]
      },
      {
        pattern: '3. Câu nghi vấn: 〜か',
        meaning: 'Câu hỏi xác nhận & Câu hỏi có từ để hỏi',
        explain: '• Thêm trợ từ 「か」 vào cuối câu và lên giọng nhẹ ở cuối câu để tạo câu hỏi.\n• (a) Câu hỏi xác nhận (có/không): Trả lời bắt đầu bằng 「はい」(vâng/đúng) hoặc 「いいえ」(không).\n• (b) Câu hỏi có từ để hỏi (だれ / どなた / なんさい / おいくつ): Đặt từ để hỏi ngay vào vị trí thành phần cần hỏi, cuối câu thêm 「か」.',
        note: 'Trong tiếng Nhật chuẩn sách giáo khoa, cuối câu hỏi dùng dấu chấm tròn 「。」 chứ không bắt buộc dấu 「?」.',
        examples: [
          { jp: 'ミラーさんは アメリカじんですか。― はい、アメリカじんです。', ro: 'Miraa-san wa Amerika-jin desu ka. — Hai, Amerika-jin desu.', vi: 'Anh Miller là người Mỹ phải không? — Vâng, là người Mỹ.' },
          { jp: 'あのかたは どなたですか。― [あのかたは] ミラーさんです。', ro: 'Ano kata wa donata desu ka. — Miraa-san desu.', vi: 'Vị kia là ai ạ? — Vị kia là anh Miller.' }
        ]
      },
      {
        pattern: '4. N も (Trợ từ も)',
        meaning: 'N cũng ...',
        explain: '• Dùng 「も」 thay thế cho 「は」 khi danh từ chủ đề có cùng đặc điểm/tính chất giống với câu nói trước đó.',
        note: 'Tuyệt đối không viết 「はも」 — luôn thay hẳn 「は」 bằng 「も」.',
        examples: [
          { jp: 'ミラーさんは かいしゃいんです。グプタさんも かいしゃいんです。', ro: 'Miraa-san wa kaishain desu. Guputa-san mo kaishain desu.', vi: 'Anh Miller là nhân viên công ty. Anh Gupta cũng là nhân viên công ty.' }
        ]
      },
      {
        pattern: '5. N1 の N2 (Trợ từ の)',
        meaning: 'N2 thuộc tổ chức / của N1',
        explain: '• Trợ từ 「の」 nối hai danh từ với nhau, trong đó N1 đứng trước bổ nghĩa cho N2 đứng sau. Trong Bài 1, N1 chỉ tổ chức/nhóm mà N2 trực thuộc.',
        note: 'Thứ tự ngược với tiếng Việt: "Nhân viên của IMC" → 「IMC の しゃいん」.',
        examples: [
          { jp: 'ミラーさんは IMCの しゃいんです。', ro: 'Miraa-san wa IMC no shain desu.', vi: 'Anh Miller là nhân viên của công ty IMC.' },
          { jp: 'カリナさんは ふじだいがくの がくせいです。', ro: 'Karina-san wa Fuji Daigaku no gakusei desu.', vi: 'Chị Karina là sinh viên trường Đại học Fuji.' }
        ]
      },
      {
        pattern: '6. 〜さん / 〜ちゃん / 〜くん / 〜じん',
        meaning: 'Cách xưng hô và nói quốc tịch',
        explain: '• 「〜さん」 gắn sau họ hoặc tên người nghe/người thứ ba để tỏ lòng kính trọng. KHÔNG BAO GIỜ gắn 「さん」 sau tên của chính mình!\n• 「〜ちゃん」 dùng cho trẻ em (đặc biệt bé gái); 「〜くん」 cho bé trai/bạn nam thân.\n• 「[Tên nước] + じん」: người nước đó (にほんじん, ベトナムじん).',
        note: 'Người Nhật hạn chế dùng 「あなた」 khi đã biết tên người đối diện; hãy gọi bằng 「[Họ/Tên] + さん」.',
        examples: [
          { jp: 'あのかたは ミラーさんです。', ro: 'Ano kata wa Miraa-san desu.', vi: 'Vị kia là anh Miller.' },
          { jp: 'タワポンさんは タイじんです。', ro: 'Tawapon-san wa Tai-jin desu.', vi: 'Anh Thawaphon là người Thái Lan.' }
        ]
      },
      {
        pattern: '7. Cách nói & hỏi tuổi: 〜さい / なんさい / おいくつ',
        meaning: '... tuổi / Mấy tuổi?',
        explain: '• Ghép số đếm + 「さい」. Chú ý biến âm đặc biệt: 1さい (いっさい), 8さい (はっさい), 10さい (じゅっさい), và 20 tuổi đọc đặc biệt là 「はたち」!\n• Hỏi tuổi: 「なんさいですか」 (thông thường) hoặc 「おいくつですか」 (lịch sự).',
        note: 'Trước khi hỏi tuổi hay tên người mới gặp nên mở đầu bằng 「しつれいですが、…」 (Xin lỗi cho tôi hỏi...).',
        examples: [
          { jp: 'テレサちゃんは なんさいですか。― 9さいです。', ro: 'Teresa-chan wa nansai desu ka. — Kyuusai desu.', vi: 'Bé Teresa mấy tuổi rồi? — 9 tuổi ạ.' },
          { jp: 'しつれいですが、おいくつですか。― はたちです。', ro: 'Shitsurei desu ga, oikutsu desu ka. — Hatachi desu.', vi: 'Xin lỗi cho hỏi bạn bao nhiêu tuổi? — Tôi 20 tuổi.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'さとう', jp: 'おはようございます。', ro: 'Ohayou gozaimasu.', vi: 'Chào buổi sáng.' },
      { speaker: 'やまだ', jp: 'おはようございます。さとうさん、こちらは マイク・ミラーさんです。', ro: 'Ohayou gozaimasu. Satou-san, kochira wa Maiku Miraa-san desu.', vi: 'Chào buổi sáng. Chị Sato, đây là anh Mike Miller.' },
      { speaker: 'ミラー', jp: 'はじめまして。マイク・ミラーです。アメリカから きました。どうぞ よろしく。', ro: 'Hajimemashite. Maiku Miraa desu. Amerika kara kimashita. Douzo yoroshiku.', vi: 'Xin chào lần đầu gặp. Tôi là Mike Miller. Tôi đến từ Mỹ. Rất mong được giúp đỡ.' },
      { speaker: 'さとう', jp: 'さとう けいこです。どうぞ よろしく おねがいします。', ro: 'Satou Keiko desu. Douzo yoroshiku onegaishimasu.', vi: 'Tôi là Sato Keiko. Rất hân hạnh được làm quen.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chọn câu dịch đúng: "Tôi là sinh viên."', jp: '', options: ['わたしは がくせいです。', 'わたしは せんせいです。', 'わたしは がくせいじゃ ありません。', 'わたしの がくせいです。'], answer: 0, explain: 'がくせい = sinh viên. Cấu trúc khẳng định: N1 は N2 です.' },
      { type: 'fill', prompt: 'Điền trợ từ thích hợp: "Tôi cũng là người Việt Nam."', before: 'わたし', after: 'ベトナムじんです。', options: ['は', 'も', 'の', 'か'], answer: 'も', explain: 'Trợ từ も có nghĩa là "cũng", thay thế trực tiếp cho は.' },
      { type: 'order', prompt: 'Sắp xếp thành câu: "Anh Yamada không phải là bác sĩ."', tiles: ['やまださんは', 'いしゃ', 'じゃ', 'ありません。'], answer: 'やまださんは いしゃ じゃ ありません。', explain: 'Phủ định danh từ: N1 は N2 じゃ ありません。' },
      { type: 'fill', prompt: 'Điền trợ từ thích hợp: "Nhân viên của công ty IMC."', before: 'IMC', after: 'しゃいんです。', options: ['は', 'の', 'も', 'に'], answer: 'の', explain: 'N1 の N2 biểu thị N2 thuộc về tổ chức N1.' },
      { type: 'mcq', prompt: '20 tuổi trong tiếng Nhật đọc đặc biệt là gì?', jp: '20歳', options: ['はたち', 'にじゅうさい', 'にじゅっさい', 'はっさい'], answer: 0, explain: '20 tuổi có cách đọc riêng đặc biệt là はたち (hatachi).' }
    ],
    listening: [
      { audio: 'わたしは IMCの しゃいんです。', ro: 'Watashi wa IMC no shain desu.', question: 'Người nói làm ở đâu?', options: ['Công ty IMC', 'Bệnh viện Kobe', 'Đại học Sakura', 'Ngân hàng'], answer: 0, vi: 'Tôi là nhân viên của công ty IMC.' },
      { audio: 'あのひとは にほんじんじゃ ありません。ベトナムじんです。', ro: 'Ano hito wa Nihonjin ja arimasen. Betonamu-jin desu.', question: 'Người kia là người nước nào?', options: ['Người Nhật', 'Người Việt Nam', 'Người Mỹ', 'Người Hàn Quốc'], answer: 1, vi: 'Người kia không phải người Nhật. Là người Việt Nam.' },
      { audio: 'タワポンさんは 28さいです。', ro: 'Tawapon-san wa nijuu-hassai desu.', question: 'Anh Thawaphon bao nhiêu tuổi?', options: ['18 tuổi', '20 tuổi', '28 tuổi', '38 tuổi'], answer: 2, vi: 'Anh Thawaphon 28 tuổi.' }
    ],
    speaking: [
      { jp: 'はじめまして。わたしは がくせいです。', ro: 'Hajimemashite. Watashi wa gakusei desu.', vi: 'Rất vui được gặp. Tôi là sinh viên.' },
      { jp: 'わたしは ベトナムじんです。よろしく おねがいします。', ro: 'Watashi wa Betonamu-jin desu. Yoroshiku onegaishimasu.', vi: 'Tôi là người Việt Nam. Rất mong được giúp đỡ.' },
      { roleplay: true, aiJp: 'おなまえは なんですか。', aiRo: 'Onamae wa nan desu ka.', aiVi: 'Tên bạn là gì?', hintVi: 'Hãy trả lời theo mẫu: わたしは ミラーです。', jp: 'わたしは ミラーです。', ro: 'Watashi wa Miraa desu.', vi: 'Tôi là Miller.' },
      { roleplay: true, aiJp: 'あなたは がくせいですか。', aiRo: 'Anata wa gakusei desu ka.', aiVi: 'Bạn có phải là sinh viên không?', hintVi: 'Trả lời khẳng định: はい、がくせいです。', jp: 'はい、がくせいです。', ro: 'Hai, gakusei desu.', vi: 'Vâng, tôi là sinh viên.' }
    ]
  },

  {
    id: 2,
    title: 'Chỉ thị đồ vật — これ・それ・あれ',
    jpTitle: 'ほんのきもちです',
    summary: 'Toàn bộ từ vựng & 7 mục giải thích ngữ pháp Bài 2 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'これは じしょです。', ro: 'Kore wa jisho desu.', vi: 'Cái này là quyển từ điển.' },
      { jp: 'これは コンピューターの ほんです。', ro: 'Kore wa konpyuutaa no hon desu.', vi: 'Đây là quyển sách về máy vi tính.' },
      { jp: 'それは わたしの かさです。', ro: 'Sore wa watashi no kasa desu.', vi: 'Cái đó là cái ô của tôi.' },
      { jp: 'この かさは わたしのです。', ro: 'Kono kasa wa watashi no desu.', vi: 'Cái ô này là của tôi.' }
    ],
    vocab: [
      { kana: 'これ', kanji: '', ro: 'kore', vi: 'cái này (vật ở gần người nói)' },
      { kana: 'それ', kanji: '', ro: 'sore', vi: 'cái đó (vật ở gần người nghe)' },
      { kana: 'あれ', kanji: '', ro: 'are', vi: 'cái kia (vật ở xa cả hai người)' },
      { kana: 'この〜', kanji: '', ro: 'kono~', vi: '~ này (bắt buộc kèm danh từ)' },
      { kana: 'その〜', kanji: '', ro: 'sono~', vi: '~ đó (bắt buộc kèm danh từ)' },
      { kana: 'あの〜', kanji: '', ro: 'ano~', vi: '~ kia (bắt buộc kèm danh từ)' },
      { kana: 'ほん', kanji: '本', hv: 'BẢN', ro: 'hon', vi: 'sách' },
      { kana: 'じしょ', kanji: '辞書', hv: 'TỪ THƯ', ro: 'jisho', vi: 'từ điển' },
      { kana: 'ざっし', kanji: '雑誌', hv: 'TẠP CHÍ', ro: 'zasshi', vi: 'tạp chí' },
      { kana: 'しんぶん', kanji: '新聞', hv: 'TÂN VĂN', ro: 'shinbun', vi: 'báo' },
      { kana: 'ノート', kanji: '', ro: 'nooto', vi: 'vở ghi chép' },
      { kana: 'てちょう', kanji: '手帳', hv: 'THỦ TRƯỚNG', ro: 'techou', vi: 'sổ tay' },
      { kana: 'めいし', kanji: '名刺', hv: 'DANH THÍCH', ro: 'meishi', vi: 'danh thiếp' },
      { kana: 'カード', kanji: '', ro: 'kaado', vi: 'thẻ, thiệp' },
      { kana: 'テレホンカード', kanji: '', ro: 'terehonkaado', vi: 'thẻ điện thoại' },
      { kana: 'えんぴつ', kanji: '鉛筆', hv: 'DUYÊN BÚT', ro: 'enpitsu', vi: 'bút chì' },
      { kana: 'ボールペン', kanji: '', ro: 'boorupen', vi: 'bút bi' },
      { kana: 'シャープペンシル', kanji: '', ro: 'shaapupenshiru', vi: 'bút chì kim' },
      { kana: 'かぎ', kanji: '鍵', hv: 'KIỆN', ro: 'kagi', vi: 'chìa khóa' },
      { kana: 'とけい', kanji: '時計', hv: 'THỜI KẾ', ro: 'tokei', vi: 'đồng hồ' },
      { kana: 'かさ', kanji: '傘', hv: 'TẢN', ro: 'kasa', vi: 'cái ô (dù)' },
      { kana: 'かばん', kanji: '', ro: 'kaban', vi: 'cặp sách, túi xách' },
      { kana: 'カセットテープ', kanji: '', ro: 'kasetto teepu', vi: 'băng cát-xét' },
      { kana: 'テープレコーダー', kanji: '', ro: 'teepu rekoodaa', vi: 'máy ghi âm' },
      { kana: 'テレビ', kanji: '', ro: 'terebi', vi: 'tivi' },
      { kana: 'ラジオ', kanji: '', ro: 'rajio', vi: 'đài radio' },
      { kana: 'カメラ', kanji: '', ro: 'kamera', vi: 'máy ảnh' },
      { kana: 'コンピューター', kanji: '', ro: 'konpyuutaa', vi: 'máy vi tính' },
      { kana: 'じどうしゃ', kanji: '自動車', hv: 'TỰ ĐỘNG XA', ro: 'jidousha', vi: 'ô tô' },
      { kana: 'つくえ', kanji: '机', hv: 'KỶ', ro: 'tsukue', vi: 'cái bàn' },
      { kana: 'いす', kanji: '椅子', hv: 'Ỷ TỬ', ro: 'isu', vi: 'cái ghế' },
      { kana: 'チョコレート', kanji: '', ro: 'chokoreeto', vi: 'sô-cô-la' },
      { kana: 'コーヒー', kanji: '', ro: 'koohii', vi: 'cà phê' },
      { kana: 'えいご', kanji: '英語', hv: 'ANH NGỮ', ro: 'eigo', vi: 'tiếng Anh' },
      { kana: 'にほんご', kanji: '日本語', hv: 'NHẬT BẢN NGỮ', ro: 'nihongo', vi: 'tiếng Nhật' },
      { kana: '〜ご', kanji: '〜語', hv: 'NGỮ', ro: '~go', vi: 'tiếng ~ (ngôn ngữ)' },
      { kana: 'なん', kanji: '何', hv: 'HÀ', ro: 'nan', vi: 'cái gì' },
      { kana: 'そう', kanji: '', ro: 'sou', vi: 'đúng vậy, như vậy' },
      { kana: 'ちがいます', kanji: '違います', hv: 'VI', ro: 'chigaimasu', vi: 'không phải, sai rồi' },
      { kana: 'そうですか', kanji: '', ro: 'sou desu ka', vi: 'thế à, vậy à (tỏ ý đã hiểu thông tin mới)', cat: 'kaiwa' },
      { kana: 'あのう', kanji: '', ro: 'anou', vi: 'à, ờ (tiếng đệm khi mở lời ngập ngừng)', cat: 'kaiwa' },
      { kana: 'ほんの きもちです', kanji: 'ほんの気持ちです', hv: 'KHÍ TRÌ', ro: 'honno kimochi desu', vi: 'đây là chút lòng thành / chút quà mọn', cat: 'kaiwa' },
      { kana: 'どうぞ', kanji: '', ro: 'douzo', vi: 'xin mời', cat: 'kaiwa' },
      { kana: 'どうも', kanji: '', ro: 'doumo', vi: 'cảm ơn', cat: 'kaiwa' },
      { kana: 'どうも ありがとう ございます', kanji: '', ro: 'doumo arigatou gozaimasu', vi: 'xin chân thành cảm ơn', cat: 'kaiwa' },
      { kana: 'これから おせわに なります', kanji: 'これからお世話になります', hv: 'THẾ THOẠI', ro: 'korekara osewa ni narimasu', vi: 'từ nay rất mong được anh/chị giúp đỡ', cat: 'kaiwa' },
      { kana: 'こちらこそ よろしく', kanji: '', ro: 'kochirakoso yoroshiku', vi: 'chính tôi mới mong được anh/chị giúp đỡ', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. これ / それ / あれ (Đại từ chỉ thị vật)',
        meaning: 'Cái này / Cái đó / Cái kia',
        explain: '• Đứng độc lập như một danh từ (không đi kèm danh từ ngay sau).\n• 「これ」: vật ở gần người nói.\n• 「それ」: vật ở gần người nghe.\n• 「あれ」: vật ở xa cả người nói và người nghe.',
        note: 'Khi hỏi "Cái đó là cái gì?" dùng 「それは なんですか」, người trả lời đổi thành 「これは 〜です」.',
        examples: [
          { jp: 'それは じしょですか。― はい、これは じしょです。', ro: 'Sore wa jisho desu ka. — Hai, kore wa jisho desu.', vi: 'Cái đó là từ điển phải không? — Vâng, cái này là từ điển.' },
          { jp: 'あれは なんですか。― あれは カメラです。', ro: 'Are wa nan desu ka. — Are wa kamera desu.', vi: 'Cái kia là gì vậy? — Cái kia là máy ảnh.' }
        ]
      },
      {
        pattern: '2. この N / その N / あの N',
        meaning: 'N này / N đó / N kia',
        explain: '• Bổ nghĩa trực tiếp cho danh từ N đứng ngay phía sau. Phạm vi khoảng cách giống hệt これ/それ/あれ.\n• Dùng được cho cả vật lẫn người (ví dụ: あの ひと = người kia).',
        note: 'Không được viết 「このは ほんです」 mà phải có danh từ đi kèm: 「この ほんは…」.',
        examples: [
          { jp: 'この ほんは わたしのです。', ro: 'Kono hon wa watashi no desu.', vi: 'Quyển sách này là của tôi.' },
          { jp: 'あのかたは どなたですか。', ro: 'Ano kata wa donata desu ka.', vi: 'Vị kia là ai vậy?' }
        ]
      },
      {
        pattern: '3. そうです / そうじゃ ありません (ちがいます)',
        meaning: 'Đúng vậy / Không phải vậy',
        explain: '• Dùng để trả lời ngắn gọn câu hỏi xác nhận danh từ thay vì lặp lại danh từ.\n• Khi phủ định có thể dùng 「いいえ、そうじゃ ありません」 hoặc 「いいえ、ちがいます」(Không, sai rồi) rồi nêu đáp án đúng.',
        note: '「そうです」 chỉ dùng cho câu danh từ (Nですか), không dùng trả lời câu động từ hay tính từ!',
        examples: [
          { jp: 'それは テレホンカードですか。― はい、そうです。', ro: 'Sore wa terehonkaado desu ka. — Hai, sou desu.', vi: 'Đó là thẻ điện thoại phải không? — Vâng, đúng vậy.' },
          { jp: 'それは ボールペンですか。― いいえ、ちがいます。シャープペンシルです。', ro: 'Sore wa boorupen desu ka. — Iie, chigaimasu. Shaapupenshiru desu.', vi: 'Đó là bút bi phải không? — Không phải, là bút chì kim.' }
        ]
      },
      {
        pattern: '4. Câu hỏi lựa chọn: S1か、S2か',
        meaning: 'Là S1 hay là S2?',
        explain: '• Đặt hai (hoặc nhiều) phương án hỏi cạnh nhau để người nghe chọn một đáp án đúng.\n• Khi trả lời KHÔNG dùng 「はい」 hay 「いいえ」 mà nêu trực tiếp đáp án.',
        note: 'Rất thường gặp trong phần nghe phân biệt chữ số, đồ vật của JLPT N5.',
        examples: [
          { jp: 'これは 「9」ですか、「7」ですか。― 「9」です。', ro: 'Kore wa "9" desu ka, "7" desu ka. — "9" desu.', vi: 'Đây là số 9 hay số 7? — Là số 9.' }
        ]
      },
      {
        pattern: '5. N1 の N2 (Chỉ nội dung, sở hữu & Lược bỏ N2)',
        meaning: 'N2 về N1 / N2 của N1',
        explain: '• Nghĩa 1 (Nội dung): N1 giải thích chủ đề/nội dung của N2 (Ví dụ: コンピューターの ほん = sách về máy tính).\n• Nghĩa 2 (Sở hữu): N1 là chủ sở hữu của N2 (Ví dụ: わたしの ほん = sách của tôi).\n• Lược bỏ N2: Khi N2 đã nhắc trước đó và là đồ vật, có thể lược bỏ N2 chỉ giữ lại 「N1 の」 (KHÔNG lược bỏ khi N2 chỉ người!).',
        note: 'Ví dụ lược bỏ: あれは だれの かばんですか。― さとうさんの[かばん]です。',
        examples: [
          { jp: 'これは にほんごの ざっしです。', ro: 'Kore wa Nihongo no zasshi desu.', vi: 'Đây là tạp chí tiếng Nhật.' },
          { jp: 'この かばんは あなたのですか。― いいえ、わたしのじゃ ありません。', ro: 'Kono kaban wa anata no desu ka. — Iie, watashi no ja arimasen.', vi: 'Cái cặp này của bạn phải không? — Không, không phải của tôi.' }
        ]
      },
      {
        pattern: '6. そうですか (Tiếp nhận thông tin mới)',
        meaning: 'Thế à / Vậy ạ',
        explain: '• Dùng khi người nghe tiếp nhận một thông tin mới và tỏ ý đã hiểu. Phát âm xuống giọng ở cuối 「か」 (khác với câu hỏi lên giọng).',
        note: 'Không dịch là "Đúng không?", mà dịch là "Thế à / Ra là vậy".',
        examples: [
          { jp: 'この かさは あなたのですか。― いいえ、ちがいます。シュミットさんのです。― そうですか。', ro: 'Kono kasa wa anata no desu ka. — Iie, chigaimasu. Shumitto-san no desu. — Sou desu ka.', vi: 'Cái ô này của bạn phải không? — Không, của anh Schmidt. — À, thế à.' }
        ]
      },
      {
        pattern: '7. Tiền tố lịch sự お〜',
        meaning: 'Tạo sắc thái lịch sự cho danh từ',
        explain: '• Thêm 「お」 trước một số danh từ thông dụng để làm câu nói mềm mại, lịch sự hơn: おなまえ (tên), おくに (đất nước), おみやげ (quà lưu niệm), おさけ (rượu), おちゃ (trà).',
        note: 'Một số từ đã cố định luôn đi kèm お trong giao tiếp hàng ngày như おちゃ, おかね.',
        examples: [
          { jp: 'おみやげは チョコレートです。', ro: 'Omiyage wa chokoreeto desu.', vi: 'Quà lưu niệm là sô-cô-la.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'これから おせわに なります。これ、ほんの きもちです。', ro: 'Korekara osewa ni narimasu. Kore, honno kimochi desu.', vi: 'Từ nay mong được anh giúp đỡ. Đây là chút quà mọn ạ.' },
      { speaker: 'やまだ', jp: 'あ、どうも。なんですか。', ro: 'A, doumo. Nan desu ka.', vi: 'Ồ, cảm ơn anh. Cái gì vậy ạ?' },
      { speaker: 'ミラー', jp: 'コーヒーです。どうぞ。', ro: 'Koohii desu. Douzo.', vi: 'Là cà phê ạ. Xin mời anh.' },
      { speaker: 'やまだ', jp: 'どうも ありがとう ございます。', ro: 'Doumo arigatou gozaimasu.', vi: 'Xin chân thành cảm ơn anh.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chọn cách dùng đúng cho "Quyển sách này của tôi":', jp: '', options: ['この ほんは わたしのです。', 'これ ほんは わたしのです。', 'このは わたしの ほんです。', 'これは ほん わたしのです。'], answer: 0, explain: 'Trước danh từ ほん phải dùng この, không dùng これ.' },
      { type: 'fill', prompt: 'Điền từ để hỏi: "Cái cặp đó là của ai?"', before: 'その かばんは ', after: 'のですか。', options: ['だれ', 'なん', 'どこ', 'いつ'], answer: 'だれ', explain: 'だれの = của ai.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Cái này là sách tiếng Nhật."', tiles: ['これは', 'にほんごの', 'ほん', 'です。'], answer: 'これは にほんごの ほん です。', explain: 'N1 の N2 dùng chỉ nội dung: にほんごの ほん (sách về tiếng Nhật).' },
      { type: 'mcq', prompt: 'Khi được hỏi 「これは ボールペンですか、シャープペンシルですか。」, cách trả lời đúng là:', jp: '', options: ['ボールペンです。', 'はい、ボールペンです。', 'いいえ、そうです。', 'はい、そうです。'], answer: 0, explain: 'Câu hỏi lựa chọn (A hay B) không trả lời はい/いいえ.' }
    ],
    listening: [
      { audio: 'これは にほんごの じしょです。', ro: 'Kore wa Nihongo no jisho desu.', question: 'Cái này là gì?', options: ['Từ điển tiếng Nhật', 'Tạp chí tiếng Anh', 'Sách máy tính', 'Báo tiếng Nhật'], answer: 0, vi: 'Cái này là từ điển tiếng Nhật.' },
      { audio: 'あの かさは ミラーさんのです。', ro: 'Ano kasa wa Miraa-san no desu.', question: 'Cái ô kia của ai?', options: ['Của chị Sato', 'Của anh Miller', 'Của anh Yamada', 'Của tôi'], answer: 1, vi: 'Cái ô kia là của anh Miller.' }
    ],
    speaking: [
      { jp: 'これは わたしの ノートです。', ro: 'Kore wa watashi no nooto desu.', vi: 'Đây là quyển vở của tôi.' },
      { jp: 'その かぎは だれのですか。', ro: 'Sono kagi wa dare no desu ka.', vi: 'Chìa khóa đó là của ai vậy?' },
      { roleplay: true, aiJp: 'それは なんの ほんですか。', aiRo: 'Sore wa nan no hon desu ka.', aiVi: 'Đó là sách về cái gì vậy?', hintVi: 'Trả lời: にほんごの ほんです。 (Sách tiếng Nhật)', jp: 'にほんごの ほんです。', ro: 'Nihongo no hon desu.', vi: 'Là sách tiếng Nhật.' }
    ]
  },

  {
    id: 3,
    title: 'Địa điểm & Hỏi giá — ここ・そこ・あそこ',
    jpTitle: 'これをください',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 3 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'ここは しょくどうです。', ro: 'Koko wa shokudou desu.', vi: 'Đây là nhà ăn.' },
      { jp: 'でんわは あそこです。', ro: 'Denwa wa asoko desu.', vi: 'Điện thoại ở đằng kia.' },
      { jp: 'エレベーターは あちらです。', ro: 'Erebeetaa wa achira desu.', vi: 'Thang máy ở phía đằng kia.' }
    ],
    vocab: [
      { kana: 'ここ', kanji: '', ro: 'koko', vi: 'chỗ này, đây' },
      { kana: 'そこ', kanji: '', ro: 'soko', vi: 'chỗ đó, đó' },
      { kana: 'あそこ', kanji: '', ro: 'asoko', vi: 'chỗ kia, kia' },
      { kana: 'どこ', kanji: '', ro: 'doko', vi: 'ở đâu, chỗ nào' },
      { kana: 'こちら', kanji: '', ro: 'kochira', vi: 'phía này, chỗ này (lịch sự của ここ)' },
      { kana: 'そちら', kanji: '', ro: 'sochira', vi: 'phía đó, chỗ đó (lịch sự của そこ)' },
      { kana: 'あちら', kanji: '', ro: 'achira', vi: 'phía kia, chỗ kia (lịch sự của あそこ)' },
      { kana: 'どちら', kanji: '', ro: 'dochira', vi: 'phía nào, ở đâu (lịch sự của どこ)' },
      { kana: 'きょうしつ', kanji: '教室', hv: 'GIÁO THẤT', ro: 'kyoushitsu', vi: 'phòng học, lớp học' },
      { kana: 'しょくどう', kanji: '食堂', hv: 'THỰC ĐƯỜNG', ro: 'shokudou', vi: 'nhà ăn, phòng ăn' },
      { kana: 'じむしょ', kanji: '事務所', hv: 'SỰ VỤ SỞ', ro: 'jimusho', vi: 'văn phòng' },
      { kana: 'かいぎしつ', kanji: '会議室', hv: 'HỘI NGHỊ THẤT', ro: 'kaigishitsu', vi: 'phòng họp' },
      { kana: 'うけつけ', kanji: '受付', hv: 'THỤ PHÓ', ro: 'uketsuke', vi: 'quầy lễ tân, bộ phận tiếp tân' },
      { kana: 'ロビー', kanji: '', ro: 'robii', vi: 'hành lang, đại sảnh' },
      { kana: 'へや', kanji: '部屋', hv: 'BỘ ỐC', ro: 'heya', vi: 'căn phòng' },
      { kana: 'トイレ (おてあらい)', kanji: 'お手洗い', hv: 'THỦ TẨY', ro: 'toire (otearai)', vi: 'nhà vệ sinh (lịch sự: おてあらい)' },
      { kana: 'かいだん', kanji: '階段', hv: 'GIAI ĐOẠN', ro: 'kaidan', vi: 'cầu thang bộ' },
      { kana: 'エレベーター', kanji: '', ro: 'erebeetaa', vi: 'thang máy' },
      { kana: 'エスカレーター', kanji: '', ro: 'esukareetaa', vi: 'thang cuốn' },
      { kana: 'おくに', kanji: 'お国', hv: 'QUỐC', ro: 'okuni', vi: 'đất nước (của anh/chị)' },
      { kana: 'かいしゃ', kanji: '会社', hv: 'HỘI XÃ', ro: 'kaisha', vi: 'công ty' },
      { kana: 'うち', kanji: '', ro: 'uchi', vi: 'nhà' },
      { kana: 'でんわ', kanji: '電話', hv: 'ĐIỆN THOẠI', ro: 'denwa', vi: 'điện thoại, máy điện thoại' },
      { kana: 'くつ', kanji: '靴', hv: 'NGOA', ro: 'kutsu', vi: 'giày' },
      { kana: 'ネクタイ', kanji: '', ro: 'nekutai', vi: 'cà vạt' },
      { kana: 'ワイン', kanji: '', ro: 'wain', vi: 'rượu vang' },
      { kana: 'たばこ', kanji: '', ro: 'tabako', vi: 'thuốc lá' },
      { kana: 'うりば', kanji: '売り場', hv: 'MẠI TRƯỜNG', ro: 'uriba', vi: 'quầy bán (trong bách hóa)' },
      { kana: 'ちか', kanji: '地下', hv: 'ĐỊA HẠ', ro: 'chika', vi: 'tầng hầm' },
      { kana: '〜かい (〜がい)', kanji: '〜階', hv: 'GIAI', ro: '~kai (~gai)', vi: 'tầng thứ ~ (3がい, なんがい)' },
      { kana: 'なんがい', kanji: '何階', hv: 'HÀ GIAI', ro: 'nangai', vi: 'tầng mấy' },
      { kana: '〜えん', kanji: '〜円', hv: 'VIÊN', ro: '~en', vi: '~ Yên (đơn vị tiền Nhật)' },
      { kana: 'いくら', kanji: '', ro: 'ikura', vi: 'bao nhiêu tiền' },
      { kana: 'ひゃく / せん / まん', kanji: '百 / 千 / 万', hv: 'BÁCH / THIÊN / VẠN', ro: 'hyaku / sen / man', vi: '100 / 1.000 / 10.000 (1 vạn)' },
      { kana: 'すみません', kanji: '', ro: 'sumimasen', vi: 'xin lỗi (khi bắt chuyện hoặc nhờ vả)', cat: 'kaiwa' },
      { kana: '〜で ございます', kanji: '', ro: '~de gozaimasu', vi: 'là ~ (cách nói cực lịch sự của です)', cat: 'kaiwa' },
      { kana: '[〜を] みせて ください', kanji: '見せてください', hv: 'KIẾN', ro: '~wo misete kudasai', vi: 'xin cho tôi xem ~', cat: 'kaiwa' },
      { kana: 'じゃ', kanji: '', ro: 'ja', vi: 'thế thì, vậy thì', cat: 'kaiwa' },
      { kana: '[〜を] ください', kanji: '', ro: '~wo kudasai', vi: 'cho tôi lấy / mua ~', cat: 'kaiwa' },
      { kana: 'イタリア / スイス', kanji: '', ro: 'Itaria / Suisu', vi: 'Ý / Thụy Sĩ', cat: 'extra' }
    ],
    grammar: [
      {
        pattern: '1. ここ / そこ / あそこ / こちら / そちら / あちら',
        meaning: 'Đại từ chỉ thị địa điểm & phương hướng',
        explain: '• 「ここ」: nơi người nói đang ở; 「そこ」: nơi người nghe đang ở; 「あそこ」: nơi xa cả hai.\n• 「こちら・そちら・あちら」 vốn chỉ phương hướng (phía này/đó/kia) nhưng còn dùng thay cho ここ/そこ/あそこ với sắc thái lịch sự hơn.',
        note: 'Nếu người nói và người nghe đứng cùng một chỗ thì chỗ đó là 「ここ」, hơi xa một chút là 「そこ」, xa hẳn là 「あそこ」.',
        examples: [
          { jp: 'ここは しょくどうです。', ro: 'Koko wa shokudou desu.', vi: 'Đây là nhà ăn.' },
          { jp: 'うけつけは こちらです。', ro: 'Uketsuke wa kochira desu.', vi: 'Quầy lễ tân ở phía này ạ.' }
        ]
      },
      {
        pattern: '2. N1 は N2 (Địa điểm) です',
        meaning: 'N1 (người / vật / nơi chốn) ở tại N2',
        explain: '• Dùng để nói vị trí tồn tại của đồ vật, địa điểm hoặc người một cách ngắn gọn.',
        note: 'Câu hỏi tương ứng: 「N1 は どこ(どちら)ですか。」',
        examples: [
          { jp: 'おてあらいは あそこです。', ro: 'Otearai wa asoko desu.', vi: 'Nhà vệ sinh ở đằng kia.' },
          { jp: 'やまださんは じむしょです。', ro: 'Yamada-san wa jimusho desu.', vi: 'Anh Yamada đang ở trong văn phòng.' }
        ]
      },
      {
        pattern: '3. どこ / どちら (Hỏi đất nước, công ty, trường học)',
        meaning: 'Ở đâu / Là (nước, công ty, trường) nào?',
        explain: '• Ngoài việc hỏi vị trí, 「どこ」 và dạng lịch sự 「どちら」 được dùng để hỏi tên quốc gia, công ty, trường học, tổ chức mà ai đó thuộc về.\n• KHÔNG dùng 「なんですか」 để hỏi tên đất nước hay công ty!',
        note: 'Mẫu hay thi: おくには どちらですか。(Đất nước bạn là ở đâu?) / かいしゃは どちらですか。(Bạn làm ở công ty nào?).',
        examples: [
          { jp: 'がっこうは どこですか。― さくらだいがくです。', ro: 'Gakkou wa doko desu ka. — Sakura Daigaku desu.', vi: 'Bạn học ở trường nào? — Đại học Sakura.' },
          { jp: 'おくには どちらですか。― ベトナムです。', ro: 'Okuni wa dochira desu ka. — Betonamu desu.', vi: 'Đất nước bạn là ở đâu? — Là Việt Nam.' }
        ]
      },
      {
        pattern: '4. N1 の N2 (Xuất xứ, hãng sản xuất)',
        meaning: 'N2 sản xuất tại nước N1 / của hãng N1',
        explain: '• Khi N1 là tên quốc gia hoặc tên công ty, N2 là sản phẩm thì 「N1 の N2」 chỉ xuất xứ hoặc thương hiệu.\n• Câu hỏi: 「これは どこの N2 ですか。」',
        note: 'Ví dụ: にほんの くるま (ô tô Nhật), IMCの コンピューター (máy tính của hãng IMC).',
        examples: [
          { jp: 'これは どこの コンピューターですか。― にほんの コンピューターです。', ro: 'Kore wa doko no konpyuutaa desu ka. — Nihon no konpyuutaa desu.', vi: 'Đây là máy tính của nước nào? — Máy tính của Nhật.' }
        ]
      },
      {
        pattern: '5. Hệ thống đại từ chỉ thị こ・そ・あ・ど',
        meaning: 'Tổng hợp quy luật 4 nhóm chỉ thị trong tiếng Nhật',
        explain: '• Nhóm こ (gần người nói): これ / このN / ここ / こちら.\n• Nhóm そ (gần người nghe): それ / そのN / そこ / そちら.\n• Nhóm あ (xa cả hai): あれ / あのN / あそこ / あちら.\n• Nhóm ど (nghi vấn): どれ / どのN / どこ / どちら.',
        note: 'Ghi nhớ bảng こ・そ・あ・ど giúp bạn làm chủ toàn bộ đại từ chỉ thị N5–N3.',
        examples: [
          { jp: 'エレベーターは どちらですか。― あちらです。', ro: 'Erebeetaa wa dochira desu ka. — Achira desu.', vi: 'Thang máy ở phía nào ạ? — Ở phía kia ạ.' }
        ]
      },
      {
        pattern: '6. Cách hỏi giá いくらですか & Đếm tầng 〜かい / Tiền 〜えん',
        meaning: 'Bao nhiêu tiền? / Tầng mấy?',
        explain: '• Hỏi giá: 「N は いくらですか。」\n• Lưu ý biến âm tầng lầu: 1かい (いっかい), 3がい (さんがい), 6かい (ろっかい), 8かい (はっかい), 10かい (じゅっかい), なんがい (tầng mấy).\n• Biến âm hàng trăm/nghìn: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3000 (さんぜん), 8000 (はっせん).',
        note: 'Tiếng Nhật đếm theo đơn vị 4 chữ số: 10.000 = いちまん (1 vạn), không nói じゅうせん!',
        examples: [
          { jp: 'この ネクタイは いくらですか。― 1,500えんです。', ro: 'Kono nekutai wa ikura desu ka. — Sen gohyaku-en desu.', vi: 'Chiếc cà vạt này bao nhiêu tiền? — 1.500 yên.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'マリア', jp: 'すみません。ワインうりばは どこですか。', ro: 'Sumimasen. Wain uriba wa doko desu ka.', vi: 'Xin lỗi, quầy bán rượu vang ở đâu ạ?' },
      { speaker: 'てんいん', jp: 'ちか 1かいで ございます。', ro: 'Chika ikkai de gozaimasu.', vi: 'Ở tầng hầm B1 ạ.' },
      { speaker: 'マリア', jp: 'すみません、その ワインを みせて ください。いくらですか。', ro: 'Sumimasen, sono wain wo misete kudasai. Ikura desu ka.', vi: 'Xin lỗi, cho tôi xem chai rượu đó. Bao nhiêu tiền ạ?' },
      { speaker: 'てんいん', jp: '2,500えんです。', ro: 'Nisen gohyaku-en desu.', vi: '2.500 yên ạ.' },
      { speaker: 'マリア', jp: 'じゃ、これを ください。', ro: 'Ja, kore wo kudasai.', vi: 'Vậy cho tôi lấy chai này.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Hỏi "Nhà vệ sinh ở đâu ạ?" bằng tiếng Nhật:', jp: '', options: ['トイレは どこですか。', 'トイレは だれですか。', 'トイレは いくらですか。', 'トイレは なんさいですか。'], answer: 0, explain: 'どこですか dùng để hỏi vị trí địa điểm.' },
      { type: 'fill', prompt: 'Hỏi xuất xứ sản phẩm: "Chiếc đồng hồ này của nước nào?"', before: 'この とけいは ', after: 'の とけいですか。', options: ['どこ', 'だれ', 'いくら', 'いつ'], answer: 'どこ', explain: 'どこの N dùng để hỏi hãng sản xuất hoặc nước sản xuất.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Cái cà vạt này 1.500 yên."', tiles: ['この', 'ネクタイは', '1,500えん', 'です。'], answer: 'この ネクタイは 1,500えん です。', explain: 'Chủ ngữ (この ネクタイは) + giá tiền + です.' },
      { type: 'mcq', prompt: 'Tầng 3 đọc đúng theo biến âm tiếng Nhật là gì?', jp: '3階', options: ['さんがい', 'さんかい', 'みっかい', 'さんっかい'], answer: 0, explain: 'Tầng 3 biến âm thành さんがい (sangai), tương tự なんがい (tầng mấy).' }
    ],
    listening: [
      { audio: 'かいぎしつは 2かいです。', ro: 'Kaigishitsu wa nikai desu.', question: 'Phòng họp ở tầng mấy?', options: ['Tầng 1', 'Tầng 2', 'Tầng 3', 'Tầng hầm'], answer: 1, vi: 'Phòng họp ở tầng 2.' },
      { audio: 'この かばんは 7,800えんです。', ro: 'Kono kaban wa nanasen happyaku-en desu.', question: 'Cái cặp giá bao nhiêu?', options: ['7.800 yên', '7.300 yên', '8.700 yên', '4.800 yên'], answer: 0, vi: 'Cái cặp này giá 7.800 yên.' }
    ],
    speaking: [
      { jp: 'すみません、おてあらいは どこですか。', ro: 'Sumimasen, otearai wa doko desu ka.', vi: 'Xin lỗi, nhà vệ sinh ở đâu ạ?' },
      { jp: 'じゃ、これを ください。', ro: 'Ja, kore wo kudasai.', vi: 'Vậy cho tôi lấy cái này.' },
      { roleplay: true, aiJp: 'おくには どちらですか。', aiRo: 'Okuni wa dochira desu ka.', aiVi: 'Đất nước của bạn là ở đâu?', hintVi: 'Trả lời: ベトナムです。', jp: 'ベトナムです。', ro: 'Betonamu desu.', vi: 'Là Việt Nam.' }
    ]
  },

  {
    id: 4,
    title: 'Thời gian & Động từ thể ます',
    jpTitle: 'いまなんじですか',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 4 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'いま 4じ 5ふんです。', ro: 'Ima yoji gofun desu.', vi: 'Bây giờ là 4 giờ 5 phút.' },
      { jp: 'わたしは まいあさ 6じに おきます。', ro: 'Watashi wa maiasa rokuji ni okimasu.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
      { jp: 'わたしは きのう べんきょうしました。', ro: 'Watashi wa kinou benkyoushimashita.', vi: 'Hôm qua tôi đã học bài.' }
    ],
    vocab: [
      { kana: 'おきます', kanji: '起きます', hv: 'KHỞI', ro: 'okimasu', vi: 'thức dậy' },
      { kana: 'ねます', kanji: '寝ます', hv: 'TẨM', ro: 'nemasu', vi: 'ngủ, đi ngủ' },
      { kana: 'はたらきます', kanji: '働きます', hv: 'ĐỘNG', ro: 'hatarakimasu', vi: 'làm việc' },
      { kana: 'やすみます', kanji: '休みます', hv: 'HƯU', ro: 'yasumimasu', vi: 'nghỉ ngơi, nghỉ (làm/học)' },
      { kana: 'べんきょうします', kanji: '勉強します', hv: 'MIỄN CƯỜNG', ro: 'benkyoushimasu', vi: 'học bài' },
      { kana: 'おわります', kanji: '終わります', hv: 'CHUNG', ro: 'owarimasu', vi: 'kết thúc, xong' },
      { kana: 'デパート', kanji: '', ro: 'depaato', vi: 'bách hóa, trung tâm thương mại' },
      { kana: 'ぎんこう', kanji: '銀行', hv: 'NGÂN HÀNH', ro: 'ginkou', vi: 'ngân hàng' },
      { kana: 'ゆうびんきょく', kanji: '郵便局', hv: 'BƯU TIỆN CỤC', ro: 'yuubinkyoku', vi: 'bưu điện' },
      { kana: 'としょかん', kanji: '図書館', hv: 'ĐỒ THƯ QUÁN', ro: 'toshokan', vi: 'thư viện' },
      { kana: 'びじゅつかん', kanji: '美術館', hv: 'MỸ THUẬT QUÁN', ro: 'bijutsukan', vi: 'bảo tàng mỹ thuật' },
      { kana: 'いま', kanji: '今', hv: 'KIM', ro: 'ima', vi: 'bây giờ' },
      { kana: '〜じ / 〜ふん(ぷん)', kanji: '〜時 / 〜分', hv: 'THỜI / PHÂN', ro: '~ji / ~fun(pun)', vi: '~ giờ / ~ phút' },
      { kana: 'はん', kanji: '半', hv: 'BÁN', ro: 'han', vi: 'rưỡi (30 phút)' },
      { kana: 'なんじ / なんぷん', kanji: '何時 / 何分', hv: 'HÀ THỜI / HÀ PHÂN', ro: 'nanji / nanpun', vi: 'mấy giờ / mấy phút' },
      { kana: 'ごぜん / ごご', kanji: '午前 / 午後', hv: 'NGỌ TIỀN / NGỌ HẬU', ro: 'gozen / gogo', vi: 'buổi sáng (AM) / buổi chiều (PM)' },
      { kana: 'あさ / ひる / ばん(よる)', kanji: '朝 / 昼 / 晩(夜)', hv: 'TRIÊU / TRÚ / VÃN(DẠ)', ro: 'asa / hiru / ban(yoru)', vi: 'sáng / trưa / tối (đêm)' },
      { kana: 'おととい / きのう / きょう', kanji: '昨日 / 今日', hv: 'TẠC NHẬT / KIM NHẬT', ro: 'ototoi / kinou / kyou', vi: 'hôm kia / hôm qua / hôm nay' },
      { kana: 'あした / あさって', kanji: '明日', hv: 'MINH NHẬT', ro: 'ashita / asatte', vi: 'ngày mai / ngày kia' },
      { kana: 'けさ / こんばん', kanji: '今朝 / 今晩', hv: 'KIM TRIÊU / KIM VÃN', ro: 'kesa / konban', vi: 'sáng nay / tối nay' },
      { kana: 'やすみ', kanji: '休み', hv: 'HƯU', ro: 'yasumi', vi: 'ngày nghỉ, nghỉ giải lao' },
      { kana: 'ひるやすみ', kanji: '昼休み', hv: 'TRÚ HƯU', ro: 'hiruyasumi', vi: 'nghỉ trưa' },
      { kana: 'しけん', kanji: '試験', hv: 'THÍ NGHIỆM', ro: 'shiken', vi: 'kỳ thi, bài kiểm tra' },
      { kana: 'かいぎ', kanji: '会議', hv: 'HỘI NGHỊ', ro: 'kaigi', vi: 'cuộc họp' },
      { kana: 'えいが', kanji: '映画', hv: 'ÁNH HỌA', ro: 'eiga', vi: 'phim điện ảnh' },
      { kana: 'まいあさ / まいばん / まいにち', kanji: '毎朝 / 毎晩 / 毎日', hv: 'MỖI TRIÊU / VÃN / NHẬT', ro: 'maiasa / maiban / mainichi', vi: 'mỗi sáng / mỗi tối / mỗi ngày' },
      { kana: 'げつようび / かようび / すいようび', kanji: '月・火・水曜日', hv: 'NGUYỆT・HỎA・THỦY', ro: 'getsu / ka / suiyoubi', vi: 'Thứ Hai / Thứ Ba / Thứ Tư' },
      { kana: 'もくようび / きんようび / どようび / にちようび', kanji: '木・金・土・日曜日', hv: 'MỘC・KIM・THỔ・NHẬT', ro: 'moku / kin / do / nichiyoubi', vi: 'Thứ Năm / Thứ Sáu / Thứ Bảy / Chủ Nhật' },
      { kana: 'なんようび', kanji: '何曜日', hv: 'HÀ DIỆU NHẬT', ro: 'nanyoubi', vi: 'thứ mấy' },
      { kana: 'ばんごう', kanji: '番号', hv: 'PHIÊN HIỆU', ro: 'bangou', vi: 'số (số điện thoại, số phòng)' },
      { kana: 'なんばん', kanji: '何番', hv: 'HÀ PHIÊN', ro: 'nanban', vi: 'số mấy' },
      { kana: '〜から / 〜まで', kanji: '', ro: '~kara / ~made', vi: 'từ ~ / đến ~' },
      { kana: '〜と 〜', kanji: '', ro: '~to ~', vi: '~ và ~ (nối hai danh từ)' },
      { kana: 'たいへんですね', kanji: '大変ですね', hv: 'ĐẠI BIẾN', ro: 'taihen desu ne', vi: 'vất vả quá nhỉ!', cat: 'kaiwa' },
      { kana: 'えーと', kanji: '', ro: 'eeto', vi: 'ừm, để xem nào...', cat: 'kaiwa' },
      { kana: 'おねがいします', kanji: 'お願いします', hv: 'NGUYỆN', ro: 'onegaishimasu', vi: 'xin nhờ anh/chị', cat: 'kaiwa' },
      { kana: 'かしこまりました', kanji: '', ro: 'kashikomarimashita', vi: 'tôi đã rõ / vâng ạ (rất lịch sự)', cat: 'kaiwa' },
      { kana: 'おといあわせの ばんごう', kanji: 'お問い合わせの番号', hv: 'VẤN HỢP', ro: 'otoiawase no bangou', vi: 'số điện thoại mà quý khách hỏi', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. いま 〜じ 〜ふんです (Cách nói giờ, phút)',
        meaning: 'Bây giờ là ... giờ ... phút',
        explain: '• Giờ đặc biệt cần thuộc: 4じ (よじ), 7じ (しちじ), 9じ (くじ).\n• Phút biến âm: 1ぷん (いっぷん), 3ぷん (さんぷん), 4ぷん (よんぷん), 6ぷん (ろっぷん), 8ぷん (はっぷん), 10ぷん (じゅっぷん).\n• 30 phút nói là 「はん」 (ví dụ: 7じはん = 7 giờ rưỡi).',
        note: 'Hỏi giờ ở một thành phố khác: 「ニューヨークは いま なんじですか。」',
        examples: [
          { jp: 'いま 4じ 5ふんです。', ro: 'Ima yoji gofun desu.', vi: 'Bây giờ là 4 giờ 5 phút.' },
          { jp: 'ペキンは いま ごぜん 9じはんです。', ro: 'Pekin wa ima gozen kuji han desu.', vi: 'Bắc Kinh bây giờ là 9 giờ rưỡi sáng.' }
        ]
      },
      {
        pattern: '2. Vます / Vません / Vました / Vませんでした',
        meaning: '4 dạng chia thì của Động từ lịch sự',
        explain: '• Vます: Hiện tại, thói quen hàng ngày hoặc tương lai.\n• Vません: Phủ định hiện tại/tương lai.\n• Vました: Quá khứ khẳng định (đã làm).\n• Vませんでした: Quá khứ phủ định (đã không làm).',
        note: 'Câu hỏi về hành động: 「まいばん なんじに ねますか。」 (Mỗi tối bạn ngủ lúc mấy giờ?).',
        examples: [
          { jp: 'まいあさ 6じに おきます。', ro: 'Maiasa rokuji ni okimasu.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
          { jp: 'きのう べんきょうしましたか。― いいえ、べんきょうしませんでした。', ro: 'Kinou benkyoushimashita ka. — Iie, benkyoushimasen deshita.', vi: 'Hôm qua bạn có học không? — Không, tôi đã không học.' }
        ]
      },
      {
        pattern: '3. N (Thời điểm) に V',
        meaning: 'Làm hành động V vào lúc [thời điểm cụ thể]',
        explain: '• Dùng trợ từ 「に」 sau danh từ chỉ thời gian có CON SỐ cụ thể (giờ, ngày, tháng, năm).\n• KHÔNG dùng 「に」 với các từ không có con số cụ thể như: きょう, あした, きのう, まいにち, けさ, こんばん, こんしゅう.\n• Với thứ trong tuần (にちようび) có thể dùng 「に」 hoặc bỏ đi đều đúng.',
        note: 'Bẫy hay gặp: 「あしたに べんきょうします」 là SAI → phải bỏ に: 「あした べんきょうします」.',
        examples: [
          { jp: '6じはんに おきます。', ro: 'Rokuji han ni okimasu.', vi: 'Tôi thức dậy lúc 6 giờ rưỡi.' },
          { jp: '7がつ 2かに にほんへ きました。', ro: 'Shichigatsu futsuka ni Nihon e kimashita.', vi: 'Tôi đã đến Nhật vào ngày 2 tháng 7.' }
        ]
      },
      {
        pattern: '4. N1 から N2 まで',
        meaning: 'Từ N1 đến N2 (thời gian hoặc địa điểm)',
        explain: '• 「から」 chỉ điểm khởi đầu, 「まで」 chỉ điểm kết thúc.\n• Có thể dùng độc lập riêng から hoặc riêng まで, và có thể kết thúc câu bằng 「〜から 〜までです」.',
        note: 'Có thể ghép với động từ: 9じから 5じまで はたらきます (Làm việc từ 9 giờ đến 5 giờ).',
        examples: [
          { jp: 'ぎんこうは 9じから 3じまでです。', ro: 'Ginkou wa kuji kara sanji made desu.', vi: 'Ngân hàng làm việc từ 9 giờ đến 3 giờ.' },
          { jp: 'ひるやすみは 12じからです。', ro: 'Hiruyasumi wa juuniji kara desu.', vi: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.' }
        ]
      },
      {
        pattern: '5. N1 と N2',
        meaning: 'N1 và N2',
        explain: '• Trợ từ 「と」 dùng để nối hai danh từ ngang hàng nhau (CHỈ nối danh từ, không dùng để nối hai câu hay hai động từ!).',
        note: 'Ví dụ: ぎんこうの やすみは どようびと にちようびです。',
        examples: [
          { jp: 'ぎんこうの やすみは どようびと にちようびです。', ro: 'Ginkou no yasumi wa doyoubi to nichiyoubi desu.', vi: 'Ngày nghỉ của ngân hàng là thứ Bảy và Chủ Nhật.' }
        ]
      },
      {
        pattern: '6. Trợ từ cuối câu 〜ね',
        meaning: '... nhỉ! (Đồng cảm hoặc xác nhận lại thông tin)',
        explain: '• Đặt ở cuối câu để bày tỏ sự cảm thông, đồng tình của người nói với người nghe, hoặc xác nhận lại thông tin vừa nghe.',
        note: 'Rất quan trọng để nói tiếng Nhật tự nhiên như người bản xứ.',
        examples: [
          { jp: 'まいにち 10じごろまで べんきょうします。― たいへんですね。', ro: 'Mainichi juuji goro made benkyoushimasu. — Taihen desu ne.', vi: 'Mỗi ngày tôi học đến khoảng 10 giờ. — Vất vả quá nhỉ!' },
          { jp: 'やまださんの でんわばんごうは 871の 6813ですね。', ro: 'Yamada-san no denwabangou wa 871 no 6813 desu ne.', vi: 'Số điện thoại của anh Yamada là 871-6813 đúng không ạ?' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'もしもし、やまとびじゅつかんですか。なんじから なんじまでですか。', ro: 'Moshimoshi, Yamato Bijutsukan desu ka. Nanji kara nanji made desu ka.', vi: 'A lô, bảo tàng mỹ thuật Yamato phải không ạ? Mở cửa từ mấy giờ đến mấy giờ ạ?' },
      { speaker: 'かかりいん', jp: '9じから 4じまでです。', ro: 'Kuji kara yoji made desu.', vi: 'Từ 9 giờ đến 4 giờ ạ.' },
      { speaker: 'ミラー', jp: 'やすみは なんようびですか。', ro: 'Yasumi wa nanyoubi desu ka.', vi: 'Ngày nghỉ là thứ mấy ạ?' },
      { speaker: 'かかりいん', jp: 'げつようびです。', ro: 'Getsuyoubi desu.', vi: 'Thứ Hai ạ.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chia quá khứ phủ định của べんきょうします (đã không học):', jp: '', options: ['べんきょうしませんでした', 'べんきょうしました', 'べんきょうしません', 'べんきょうじゃありませんでした'], answer: 0, explain: 'Quá khứ phủ định của động từ luôn là 〜ませんでした.' },
      { type: 'fill', prompt: 'Chọn trợ từ đúng: "Tôi dậy lúc 6 giờ sáng."', before: 'まいあさ 6じ', after: 'おきます。', options: ['に', 'で', 'を', 'へ'], answer: 'に', explain: 'Thời điểm có con số cụ thể (6じ) đi với trợ từ に.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Tôi làm việc từ 9 giờ đến 5 giờ."', tiles: ['9じから', '5じまで', 'はたらきます。'], answer: '9じから 5じまで はたらきます。', explain: 'から (từ) ... まで (đến) + động từ.' },
      { type: 'mcq', prompt: 'Từ nào KHÔNG được thêm trợ từ に?', jp: '', options: ['きのう (hôm qua)', '7じ (7 giờ)', '3がつ (tháng 3)', '10じはん (10 giờ rưỡi)'], answer: 0, explain: 'Các từ chỉ thời gian tương đối như きのう, きょう, あした, まいにち không đi với に.' }
    ],
    listening: [
      { audio: 'わたしは まいばん 11じはんに ねます。', ro: 'Watashi wa maiban juuichiji han ni nemasu.', question: 'Mỗi tối người nói ngủ lúc mấy giờ?', options: ['10 giờ rưỡi', '11 giờ', '11 giờ rưỡi', '12 giờ'], answer: 2, vi: 'Mỗi tối tôi đi ngủ lúc 11 giờ rưỡi.' },
      { audio: 'ゆうびんきょくは 9じから 5じまでです。', ro: 'Yuubinkyoku wa kuji kara goji made desu.', question: 'Bưu điện mở cửa đến mấy giờ?', options: ['3 giờ', '4 giờ', '5 giờ', '6 giờ'], answer: 2, vi: 'Bưu điện làm việc từ 9 giờ đến 5 giờ.' }
    ],
    speaking: [
      { jp: 'まいあさ 6じに おきます。', ro: 'Maiasa rokuji ni okimasu.', vi: 'Mỗi sáng tôi dậy lúc 6 giờ.' },
      { jp: 'きのう 8じから 10じまで べんきょうしました。', ro: 'Kinou hachiji kara juuji made benkyoushimashita.', vi: 'Hôm qua tôi đã học bài từ 8 giờ đến 10 giờ.' },
      { roleplay: true, aiJp: 'まいにち なんじに おきますか。', aiRo: 'Mainichi nanji ni okimasu ka.', aiVi: 'Mỗi ngày bạn dậy lúc mấy giờ?', hintVi: 'Trả lời mẫu: 6じに おきます。', jp: '6じに おきます。', ro: 'Rokuji ni okimasu.', vi: 'Tôi dậy lúc 6 giờ.' }
    ]
  },

  {
    id: 5,
    title: 'Di chuyển & Phương tiện — いきます・きます・かえります',
    jpTitle: 'こうしえんへいきますか',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 5 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'わたしは きょうとへ いきます。', ro: 'Watashi wa Kyouto e ikimasu.', vi: 'Tôi đi Kyoto.' },
      { jp: 'わたしは タクシーで うちへ かえります。', ro: 'Watashi wa takushii de uchi e kaerimasu.', vi: 'Tôi về nhà bằng taxi.' },
      { jp: 'わたしは かぞくと にほんへ きました。', ro: 'Watashi wa kazoku to Nihon e kimashita.', vi: 'Tôi đã đến Nhật cùng với gia đình.' }
    ],
    vocab: [
      { kana: 'いきます', kanji: '行きます', hv: 'HÀNH', ro: 'ikimasu', vi: 'đi' },
      { kana: 'きます', kanji: '来ます', hv: 'LAI', ro: 'kimasu', vi: 'đến' },
      { kana: 'かえります', kanji: '帰ります', hv: 'QUY', ro: 'kaerimasu', vi: 'về (nhà, quê hương)' },
      { kana: 'がっこう', kanji: '学校', hv: 'HỌC HIỆU', ro: 'gakkou', vi: 'trường học' },
      { kana: 'スーパー', kanji: '', ro: 'suupaa', vi: 'siêu thị' },
      { kana: 'えき', kanji: '駅', hv: 'DỊCH', ro: 'eki', vi: 'nhà ga' },
      { kana: 'ひこうき', kanji: '飛行機', hv: 'PHI HÀNH CƠ', ro: 'hikouki', vi: 'máy bay' },
      { kana: 'ふね', kanji: '船', hv: 'THUYỀN', ro: 'fune', vi: 'tàu thủy' },
      { kana: 'でんしゃ', kanji: '電車', hv: 'ĐIỆN XA', ro: 'densha', vi: 'tàu điện' },
      { kana: 'ちかてつ', kanji: '地下鉄', hv: 'ĐỊA HẠ THIẾT', ro: 'chikatetsu', vi: 'tàu điện ngầm' },
      { kana: 'しんかんせん', kanji: '新幹線', hv: 'TÂN CÁN TUYẾN', ro: 'shinkansen', vi: 'tàu cao tốc Shinkansen' },
      { kana: 'バス', kanji: '', ro: 'basu', vi: 'xe buýt' },
      { kana: 'タクシー', kanji: '', ro: 'takushii', vi: 'xe taxi' },
      { kana: 'じてんしゃ', kanji: '自転車', hv: 'TỰ CHUYỂN XA', ro: 'jitensha', vi: 'xe đạp' },
      { kana: 'あるいて', kanji: '歩いて', hv: 'BỘ', ro: 'aruite', vi: 'đi bộ (không thêm trợ từ で)' },
      { kana: 'ひと', kanji: '人', hv: 'NHÂN', ro: 'hito', vi: 'người' },
      { kana: 'ともだち', kanji: '友達', hv: 'HỮU ĐẠT', ro: 'tomodachi', vi: 'bạn, bạn bè' },
      { kana: 'かれ / かのじょ', kanji: '彼 / 彼女', hv: 'BỈ / BỈ NỮ', ro: 'kare / kanojo', vi: 'anh ấy, bạn trai / cô ấy, bạn gái' },
      { kana: 'かぞく', kanji: '家族', hv: 'GIA TỘC', ro: 'kazoku', vi: 'gia đình' },
      { kana: 'ひとりで', kanji: '一人で', hv: 'NHẤT NHÂN', ro: 'hitori de', vi: 'một mình' },
      { kana: 'せんしゅう / こんしゅう / らいしゅう', kanji: '先週 / 今週 / 来週', hv: 'TIÊN / KIM / LAI CHU', ro: 'senshuu / konshuu / raishuu', vi: 'tuần trước / tuần này / tuần sau' },
      { kana: 'せんげつ / こんげつ / らいげつ', kanji: '先月 / 今月 / 来月', hv: 'TIÊN / KIM / LAI NGUYỆT', ro: 'sengetsu / kongetsu / raigetsu', vi: 'tháng trước / tháng này / tháng sau' },
      { kana: 'きょねん / ことし / らいねん', kanji: '去年 / 今年 / 来年', hv: 'KHỨ / KIM / LAI NIÊN', ro: 'kyonen / kotoshi / rainen', vi: 'năm ngoái / năm nay / năm sau' },
      { kana: '〜がつ / なんがつ', kanji: '〜月 / 何月', hv: 'NGUYỆT', ro: '~gatsu / nangatsu', vi: 'tháng ~ / tháng mấy' },
      { kana: 'ついたち / ふつか / みっか / よっか / いつか', kanji: '1日〜5日', ro: 'tsuitachi / futsuka / mikka / yokka / itsuka', vi: 'ngày 1 / 2 / 3 / 4 / 5' },
      { kana: 'むいか / なのか / ようか / ここのか / とおか', kanji: '6日〜10日', ro: 'muika / nanoka / youka / kokonoka / tooka', vi: 'ngày 6 / 7 / 8 / 9 / 10' },
      { kana: 'じゅうよっか / はつか / にじゅうよっか', kanji: '14日 / 20日 / 24日', ro: 'juuyokka / hatsuka / nijuuyokka', vi: 'ngày 14 / ngày 20 / ngày 24 (đọc đặc biệt)' },
      { kana: 'なんにち', kanji: '何日', hv: 'HÀ NHẬT', ro: 'nannichi', vi: 'ngày mùng mấy / bao nhiêu ngày' },
      { kana: 'いつ', kanji: '', ro: 'itsu', vi: 'khi nào, bao giờ' },
      { kana: 'たんじょうび', kanji: '誕生日', hv: 'ĐẢN SINH NHẬT', ro: 'tanjoubi', vi: 'ngày sinh nhật' },
      { kana: 'ふつう / きゅうこう / とっきゅう', kanji: '普通 / 急行 / 特急', hv: 'PHỔ THÔNG / CẤP HÀNH / ĐẶC CẤP', ro: 'futsuu / kyuukou / tokkyuu', vi: 'tàu thường / tàu nhanh / tàu tốc hành đặc biệt', cat: 'kaiwa' },
      { kana: 'つぎの', kanji: '次の', hv: 'THỨ', ro: 'tsugi no', vi: 'tiếp theo, kế tiếp', cat: 'kaiwa' },
      { kana: 'どう いたしまして', kanji: '', ro: 'dou itashimashita', vi: 'không có gì (đáp lại lời cảm ơn)', cat: 'kaiwa' },
      { kana: '〜ばんせん', kanji: '〜番線', hv: 'PHIÊN TUYẾN', ro: '~bansen', vi: 'sân ga số ~', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. N (Địa điểm) へ いきます / きます / かえります',
        meaning: 'Đi / Đến / Về [Địa điểm]',
        explain: '• Khi dùng động từ di chuyển, trợ từ 「へ」(viết へ, đọc là 「e」) được đặt sau danh từ địa điểm để chỉ hướng di chuyển.',
        note: '「かえります」 chỉ dùng khi trở về nơi thuộc về mình (nhà, quê hương, đất nước).',
        examples: [
          { jp: 'きょうとへ いきます。', ro: 'Kyouto e ikimasu.', vi: 'Tôi đi Kyoto.' },
          { jp: 'にほんへ きました。', ro: 'Nihon e kimashita.', vi: 'Tôi đã đến Nhật Bản.' },
          { jp: 'うちへ かえります。', ro: 'Uchi e kaerimasu.', vi: 'Tôi về nhà.' }
        ]
      },
      {
        pattern: '2. どこ[へ]も いきません / いきませんでした',
        meaning: 'Không đi đâu cả / Đã không đi đâu cả',
        explain: '• Công thức phủ định hoàn toàn: [Từ nghi vấn] + 「も」 + [Động từ thể phủ định].\n• Với 「どこへも」, có thể lược bỏ 「へ」 thành 「どこも」.',
        note: 'Mẫu này mở rộng ra suốt N5: だれも いません (không có ai), なにも たべません (không ăn gì cả).',
        examples: [
          { jp: 'どこ[へ]も いきませんでした。', ro: 'Doko [e] mo ikimasen deshita.', vi: 'Tôi đã không đi đâu cả.' }
        ]
      },
      {
        pattern: '3. N (Phương tiện) で いきます / きます / かえります',
        meaning: 'Di chuyển bằng phương tiện N',
        explain: '• Trợ từ 「で」 đặt sau danh từ chỉ phương tiện giao thông.\n• Riêng "đi bộ" dùng cụm cố định 「あるいて」 — KHÔNG dùng trợ từ 「で」!',
        note: 'Câu hỏi phương tiện: 「なんで いきますか。」 (Đi bằng phương tiện gì?).',
        examples: [
          { jp: 'でんしゃで いきます。', ro: 'Densha de ikimasu.', vi: 'Tôi đi bằng tàu điện.' },
          { jp: 'えきから あるいて かえりました。', ro: 'Eki kara aruite kaerimashita.', vi: 'Tôi đã đi bộ từ nhà ga về nhà.' }
        ]
      },
      {
        pattern: '4. N (Người / Động vật) と V',
        meaning: 'Làm hành động cùng với ai (hoặc làm một mình: ひとりで)',
        explain: '• Trợ từ 「と」 biểu thị người (hoặc động vật) cùng thực hiện hành động.\n• Nếu làm một mình dùng 「ひとりで」 (KHÔNG dùng 「と」).',
        note: 'Hỏi đi với ai: 「だれと いきますか。」',
        examples: [
          { jp: 'かぞくと にほんへ きました。', ro: 'Kazoku to Nihon e kimashita.', vi: 'Tôi đã đến Nhật cùng gia đình.' },
          { jp: 'ひとりで とうきょうへ いきます。', ro: 'Hitori de Toukyou e ikimasu.', vi: 'Tôi đi Tokyo một mình.' }
        ]
      },
      {
        pattern: '5. いつ (Hỏi thời gian)',
        meaning: 'Khi nào?',
        explain: '• Khi muốn hỏi thời gian nói chung (không giới hạn giờ/thứ/ngày) thì dùng 「いつ」.\n• 「いつ」 KHÔNG đi kèm trợ từ 「に」!',
        note: 'Phân biệt: なんがつ なんにちに きましたか (có に) vs いつ きましたか (KHÔNG có に).',
        examples: [
          { jp: 'いつ にほんへ きましたか。― 3がつ 25にちに きました。', ro: 'Itsu Nihon e kimashita ka. — Sangatsu nijuugonichi ni kimashita.', vi: 'Bạn đến Nhật khi nào? — Tôi đến vào ngày 25 tháng 3.' }
        ]
      },
      {
        pattern: '6. Trợ từ cuối câu 〜よ',
        meaning: '... đấy / ... nhé (Thông báo điều người nghe chưa biết)',
        explain: '• Đặt ở cuối câu khi người nói truyền đạt thông tin mới mà người nghe chưa biết, hoặc nhấn mạnh ý kiến/khẳng định của mình.',
        note: 'So sánh: 「ね」 = cả hai cùng biết (đồng cảm) vs 「よ」 = chỉ người nói biết (thông báo/nhắc nhở).',
        examples: [
          { jp: 'この でんしゃは こうしえんへ いきますか。― いいえ、いきません。つぎの ふつうですよ。', ro: 'Kono densha wa Koushien e ikimasu ka. — Iie, ikimasen. Tsugi no futsuu desu yo.', vi: 'Tàu này có đi Koshien không? — Không đâu. Chuyến tàu thường tiếp theo cơ.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'すみません。こうしえんまで いくらですか。', ro: 'Sumimasen. Koushien made ikura desu ka.', vi: 'Xin lỗi, đi đến Koshien hết bao nhiêu tiền ạ?' },
      { speaker: 'おんなのひと', jp: '350えんです。', ro: 'Sanbyaku gojuu-en desu.', vi: '350 yên ạ.' },
      { speaker: 'ミラー', jp: 'あのう、この でんしゃは こうしえんへ いきますか。', ro: 'Anou, kono densha wa Koushien e ikimasu ka.', vi: 'À, chuyến tàu này có đi đến Koshien không ạ?' },
      { speaker: 'おとこ', jp: 'いいえ、つぎの 「ふつう」ですよ。', ro: 'Iie, tsugi no "futsuu" desu yo.', vi: 'Không, phải đi chuyến tàu thường kế tiếp cơ.' }
    ],
    exercises: [
      { type: 'fill', prompt: 'Chọn trợ từ phương tiện: "Tôi đi Tokyo bằng máy bay."', before: 'ひこうき', after: 'とうきょうへ いきます。', options: ['で', 'に', 'と', 'を'], answer: 'で', explain: 'Phương tiện giao thông luôn đi với trợ từ で.' },
      { type: 'mcq', prompt: 'Cách nói đúng cho "Đi bộ đến trường":', jp: '', options: ['あるいて がっこうへ いきます。', 'あるいてで がっこうへ いきます。', 'あるくで がっこうへ いきます。', 'あるいてと がっこうへ いきます。'], answer: 0, explain: 'あるいて (đi bộ) không bao giờ thêm trợ từ で.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Tôi đi siêu thị cùng với bạn."', tiles: ['ともだちと', 'スーパーへ', 'いきます。'], answer: 'ともだちと スーパーへ いきます。', explain: 'Người + と + Địa điểm + へ + Động từ di chuyển.' },
      { type: 'fill', prompt: 'Điền trợ từ: "Chủ nhật tôi đã không đi đâu cả."', before: 'にちようび どこへ', after: 'いきませんでした。', options: ['も', 'は', 'が', 'に'], answer: 'も', explain: 'Từ để hỏi (どこ) + も + phủ định = phủ định hoàn toàn (không đâu cả).' }
    ],
    listening: [
      { audio: 'まいにち じてんしゃで かいしゃへ いきます。', ro: 'Mainichi jitensha de kaisha e ikimasu.', question: 'Mỗi ngày người nói đi làm bằng gì?', options: ['Tàu điện', 'Xe đạp', 'Xe buýt', 'Đi bộ'], answer: 1, vi: 'Mỗi ngày tôi đi đến công ty bằng xe đạp.' },
      { audio: 'らいしゅう ともだちと きょうとへ いきます。', ro: 'Raishuu tomodachi to Kyouto e ikimasu.', question: 'Tuần sau người nói đi Kyoto với ai?', options: ['Một mình', 'Gia đình', 'Bạn bè', 'Người yêu'], answer: 2, vi: 'Tuần sau tôi sẽ đi Kyoto cùng bạn.' }
    ],
    speaking: [
      { jp: 'まいにち バスで がっこうへ いきます。', ro: 'Mainichi basu de gakkou e ikimasu.', vi: 'Mỗi ngày tôi đi học bằng xe buýt.' },
      { jp: 'らいねん かぞくと にほんへ いきます。', ro: 'Rainen kazoku to Nihon e ikimasu.', vi: 'Năm sau tôi sẽ đi Nhật cùng gia đình.' },
      { roleplay: true, aiJp: 'なんで かいしゃへ いきますか。', aiRo: 'Nande kaisha e ikimasu ka.', aiVi: 'Bạn đi đến công ty bằng phương tiện gì?', hintVi: 'Trả lời mẫu: でんしゃで いきます。', jp: 'でんしゃで いきます。', ro: 'Densha de ikimasu.', vi: 'Tôi đi bằng tàu điện.' }
    ]
  }
);
