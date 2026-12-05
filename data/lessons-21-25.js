window.MINNA_DATA = window.MINNA_DATA || { lessons: [] };

window.MINNA_DATA.lessons.push(
  {
    id: 21,
    title: 'Ý kiến & Trích dẫn — と おもいます・と いいました・でしょう',
    jpTitle: 'わたしもそうおもいます',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 21 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'わたしは あした あめが ふると おもいます。', ro: 'Watashi wa ashita ame ga furu to omoimasu.', vi: 'Tôi nghĩ rằng ngày mai trời sẽ mưa.' },
      { jp: 'わたしは ちちに りゅうがくしたいと いいました。', ro: 'Watashi wa chichi ni ryuugakushitai to iimashita.', vi: 'Tôi đã nói với bố là tôi muốn đi du học.' },
      { jp: 'つかれたでしょう？', ro: 'Tsukareta deshou?', vi: 'Bạn mệt rồi phải không?' }
    ],
    vocab: [
      { kana: 'おもいます', kanji: '思います', hv: 'TƯ', ro: 'omoimasu', vi: 'nghĩ, cho rằng' },
      { kana: 'いいます', kanji: '言います', hv: 'NGÔN', ro: 'iimasu', vi: 'nói, bảo' },
      { kana: 'たります', kanji: '足ります', hv: 'TÚC', ro: 'tarimasu', vi: 'đủ' },
      { kana: 'かちます / まけます', kanji: '勝ちます / 負けます', hv: 'THẮNG / PHỤ', ro: 'kachimasu / makemasu', vi: 'thắng / thua' },
      { kana: 'あります (おまつりが〜)', kanji: '', ro: 'arimasu', vi: 'được tổ chức, diễn ra (lễ hội, cuộc họp)' },
      { kana: 'やくに たちます', kanji: '役に立ちます', hv: 'DỊCH LẬP', ro: 'yaku ni tachimasu', vi: 'có ích, hữu dụng' },
      { kana: 'うごきます', kanji: '動きます', hv: 'ĐỘNG', ro: 'ugokimasu', vi: 'chuyển động, chạy (máy móc)' },
      { kana: 'やめます (かいしゃを〜)', kanji: '辞めます', hv: 'TỪ', ro: 'yamemasu', vi: 'nghỉ việc, từ bỏ' },
      { kana: 'きを つけます', kanji: '気をつけます', hv: 'KHÍ', ro: 'ki wo tsukemasu', vi: 'chú ý, cẩn thận' },
      { kana: 'りゅうがくします', kanji: '留学します', hv: 'LƯU HỌC', ro: 'ryuugakushimasu', vi: 'đi du học' },
      { kana: 'むだ[な] / ふべん[な]', kanji: '無駄 / 不便', hv: 'VÔ ĐÀ / BẤT TIỆN', ro: 'muda / fuben', vi: 'lãng phí / bất tiện' },
      { kana: 'おなじ / すごい', kanji: '同じ', hv: 'ĐỒNG', ro: 'onaji / sugoi', vi: 'giống nhau / tuyệt vời, ghê gớm' },
      { kana: 'しゅしょう / だいとうりょう / せいじ', kanji: '首相 / 大統領 / 政治', hv: 'THỦ TƯỚNG / ĐẠI THỐNG LĨNH / CHÍNH TRỊ', ro: 'shushou / daitouryou / seiji', vi: 'thủ tướng / tổng thống / chính trị' },
      { kana: 'ニュース / スピーチ / しあい / アルバイト', kanji: '試合', hv: 'THÍ HỢP', ro: 'nyuusu / supiichi / shiai / arubaito', vi: 'tin tức / bài phát biểu / trận đấu / việc làm thêm' },
      { kana: 'いけん / [お]はなし / ユーモア / デザイン', kanji: '意見 / お話', hv: 'Ý KIẾN / THOẠI', ro: 'iken / ohanashi / yuumoa / dezain', vi: 'ý kiến / câu chuyện / sự hài hước / thiết kế' },
      { kana: 'こうつう / ラッシュ / さいきん / たぶん / きっと', kanji: '交通 / 最近', hv: 'GIAO THÔNG / TỐI CẬN', ro: 'koutsuu / rasshu / saikin / tabun / kitto', vi: 'giao thông / giờ cao điểm / gần đây / có lẽ / chắc chắn' },
      { kana: 'ほんとうに / そんなに / 〜に ついて', kanji: '本当に', hv: 'BẢN ĐƯƠNG', ro: 'hontou ni / sonna ni / ~ni tsuite', vi: 'thật sự / đến mức đó (+ phủ định) / về vấn đề ~' },
      { kana: 'しかたが ありません', kanji: '', ro: 'shikata ga arimasen', vi: 'đành chịu thôi, không còn cách nào khác', cat: 'kaiwa' },
      { kana: 'しばらくですね / 〜でも のみませんか', kanji: '', ro: 'shibaraku desu ne / ~demo nomimasen ka', vi: 'lâu rồi mới gặp nhỉ / đi uống chút gì đó nhé?', cat: 'kaiwa' },
      { kana: 'みないと… / もちろん', kanji: '', ro: 'minai to... / mochiron', vi: 'tôi phải xem mới được... / dĩ nhiên rồi!', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. [Thể thông thường] と おもいます (Phán đoán & Ý kiến cá nhân)',
        meaning: 'Tôi nghĩ rằng ... / Theo tôi thì ...',
        explain: '• Biểu thị (1) Suy đoán cá nhân về tương lai/sự việc (thường đi với たぶん, きっと), hoặc (2) Quan điểm, nhận xét cá nhân.\n• Mệnh đề trước 「と おもいます」 PHẢI chia ở Thể thông thường (nhớ giữ 「だ」 với Danh từ và Tính từ な: べんりだと おもいます).\n• Phủ định suy đoán: Chia phủ định ở VẾ TRƯỚC 「と おもいます」 (あしたは あめが ふらないと おもいます).',
        note: 'Hỏi ý kiến về chủ đề N: 「N に ついて どう おもいますか。」 (Đáp đồng ý: わたしも そう おもいます / Không đồng ý: わたしは そう おもいません).',
        examples: [
          { jp: 'あしたは あめが ふると おもいます。', ro: 'Ashita wa ame ga furu to omoimasu.', vi: 'Tôi nghĩ ngày mai trời sẽ mưa.' },
          { jp: 'にほんは ぶっかが たかいと おもいます。', ro: 'Nihon wa bukka ga takai to omoimasu.', vi: 'Tôi nghĩ vật giá ở Nhật đắt.' }
        ]
      },
      {
        pattern: '2. 「Câu nguyên văn」/ [Thể thông thường] と いいました',
        meaning: 'Trích dẫn trực tiếp & Trích dẫn gián tiếp lời nói',
        explain: '• Trích dẫn trực tiếp: giữ nguyên câu nói trong ngoặc 「…」 + と いいました (dùng cho lời chào, câu nguyên văn).\n• Trích dẫn gián tiếp: chuyển nội dung lời nói sang Thể thông thường + と いいました (thì của mệnh đề trích dẫn giữ nguyên theo lúc người đó nói).',
        note: 'Ví dụ trực tiếp: ねる まえに「おやすみなさい」と いいます (Trước khi ngủ nói "Chúc ngủ ngon").',
        examples: [
          { jp: 'ミラーさんは らいしゅう とうきょうへ しゅっちょうすると いいました。', ro: 'Miraa-san wa raishuu Toukyou e shucchousuru to iimashita.', vi: 'Anh Miller nói rằng tuần sau anh ấy đi công tác Tokyo.' }
        ]
      },
      {
        pattern: '3. [Thể thông thường (N/Aな bỏ だ)] でしょう？',
        meaning: '... phải không nhỉ? (Tìm kiếm sự đồng tình/xác nhận)',
        explain: '• Dùng khi người nói tin rằng người nghe biết thông tin đó hoặc sẽ đồng tình với mình. Lên giọng nhẹ ở cuối 「でしょう？」.\n• CHÚ Ý: Danh từ và Tính từ đuôi な BẮT BUỘC BỎ 「だ」 trước 「でしょう」!',
        note: 'Sai phổ biến: あした パーティーだでしょう？(SAI) → あした パーティーでしょう？(ĐÚNG).',
        examples: [
          { jp: 'あした パーティーに いくでしょう？― ええ、いきます。', ro: 'Ashita paatii ni iku deshou? — Ee, ikimasu.', vi: 'Ngày mai bạn sẽ đi dự tiệc phải không? — Vâng, tôi đi.' },
          { jp: 'ほっかいどうは さむかったでしょう？― いいえ、そんなに さむくなかったです。', ro: 'Hokkaidou wa samukatta deshou? — Iie, sonna ni samukunakatta desu.', vi: 'Hokkaido chắc lạnh lắm nhỉ? — Không, không lạnh đến thế đâu.' }
        ]
      },
      {
        pattern: '4. N1 (Địa điểm) で N2 (Sự kiện) が あります',
        meaning: 'Ở [Địa điểm N1] có tổ chức / diễn ra [Sự kiện N2]',
        explain: '• Khi 「あります」 mang nghĩa "được tổ chức, diễn ra" (hội nghị, bữa tiệc, trận đấu, lễ hội, động đất), địa điểm dùng trợ từ 「で」 (KHÔNG dùng 「に」 như khi chỉ đồ vật tồn tại!).',
        note: 'Bẫy thi cực nổi tiếng: 「とうきょうで オリンピックが あります」(dùng で vì Olympic là sự kiện!).',
        examples: [
          { jp: 'とうきょうで にほんと ブラジルの サッカーの しあいが あります。', ro: 'Toukyou de Nihon to Burajiru no sakkaa no shiai ga arimasu.', vi: 'Ở Tokyo có trận đấu bóng đá giữa Nhật và Brazil.' }
        ]
      },
      {
        pattern: '5. N でも Vませんか (Gợi ý nhẹ nhàng)',
        meaning: 'Dùng chút gì đó như N nhé?',
        explain: '• 「でも」 đặt sau danh từ khi mời mọc/gợi ý để đưa ra một ví dụ nhẹ nhàng, tạo cảm giác thoải mái cho người nghe.',
        note: 'Ví dụ: ちょっと ビールでも のみませんか (Đi làm vài ly bia hay gì đó không?).',
        examples: [
          { jp: 'ちょっと コーヒーでも のみませんか。', ro: 'Chotto koohii demo nomimasen ka.', vi: 'Đi uống chút cà phê hay gì đó không?' }
        ]
      },
      {
        pattern: '6. Vないと… (Phải làm thôi — rút gọn trong văn nói)',
        meaning: 'Rút gọn của Vなければ なりません trong giao tiếp thân mật',
        explain: '• Trong hội thoại hàng ngày, 「Vなければ なりません」 hay được nói ngắn gọn thành 「Vないと…」 (bỏ vế いけません).',
        note: 'Ví dụ: もう かえらないと… (Tôi phải về thôi...).',
        examples: [
          { jp: 'もう かえらないと…。', ro: 'Mou kaeranai to...', vi: 'Tôi phải về bây giờ thôi...' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'サントス', jp: 'ミラーさん、にほんの けいざいに ついて どう おもいますか。', ro: 'Miraa-san, Nihon no keizai ni tsuite dou omoimasu ka.', vi: 'Anh Miller, anh nghĩ sao về kinh tế Nhật Bản?' },
      { speaker: 'ミラー', jp: 'そうですね… ちょっと きびしいと おもいます。', ro: 'Sou desu ne... Chotto kibishii to omoimasu.', vi: 'Để xem... Tôi nghĩ hơi khó khăn một chút.' },
      { speaker: 'サントス', jp: 'わたしも そう おもいます。でも、ぎじゅつは すごいですね。', ro: 'Watashi mo sou omoimasu. Demo, gijutsu wa sugoi desu ne.', vi: 'Tôi cũng nghĩ vậy. Nhưng công nghệ thì rất tuyệt vời.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chọn câu ĐÚNG cho "Tôi nghĩ chiếc máy này tiện lợi":', jp: '', options: ['この きかいは べんりだと おもいます。', 'この きかいは べんりですと おもいます。', 'この きかいは べんりと おもいます。', 'この きかいは べんりなと おもいます。'], answer: 0, explain: 'Trước と おもいます, tính từ な (べんり) phải ở thể thông thường là べんりだ.' },
      { type: 'fill', prompt: 'Chọn trợ từ cho nơi diễn ra sự kiện: "Ở Osaka có lễ hội lớn."', before: 'おおさか', after: 'おおきい おまつりが あります。', options: ['で', 'に', 'へ', 'を'], answer: 'で', explain: 'Khi あります mang nghĩa "diễn ra sự kiện", nơi chốn dùng trợ từ で.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Tôi nghĩ rằng ngày mai trời sẽ nắng."', tiles: ['あしたは', 'いい てんきだと', 'おもいます。'], answer: 'あしたは いい てんきだと おもいます。', explain: 'Danh từ てんき + だ + と おもいます.' },
      { type: 'fill', prompt: 'Điền trợ từ trích dẫn: "Thầy giáo đã nói là không có bài tập."', before: 'せんせいは しゅくだいが ない', after: 'いいました。', options: ['と', 'を', 'が', 'に'], answer: 'と', explain: 'Trợ từ trích dẫn nội dung luôn là と.' }
    ],
    listening: [
      { audio: 'ミラーさんは もう うちへ かえったと おもいます。', ro: 'Miraa-san wa mou uchi e kaetta to omoimasu.', question: 'Người nói nghĩ anh Miller thế nào rồi?', options: ['Vẫn ở công ty', 'Có lẽ đã về nhà rồi', 'Đang ăn tối', 'Chưa đến công ty'], answer: 1, vi: 'Tôi nghĩ anh Miller đã về nhà rồi.' }
    ],
    speaking: [
      { jp: 'にほんごは おもしろいと おもいます。', ro: 'Nihongo wa omoshiroi to omoimasu.', vi: 'Tôi nghĩ tiếng Nhật rất thú vị.' },
      { jp: 'わたしも そう おもいます。', ro: 'Watashi mo sou omoimasu.', vi: 'Tôi cũng nghĩ như vậy.' },
      { roleplay: true, aiJp: 'にほんの りょうりに ついて どう おもいますか。', aiRo: 'Nihon no ryouri ni tsuite dou omoimasu ka.', aiVi: 'Bạn nghĩ sao về món ăn Nhật?', hintVi: 'Trả lời mẫu: おいしいと おもいます。', jp: 'おいしいと おもいます。', ro: 'Oishii to omoimasu.', vi: 'Tôi nghĩ là rất ngon.' }
    ]
  },

  {
    id: 22,
    title: 'Mệnh đề bổ nghĩa cho Danh từ (Định ngữ)',
    jpTitle: 'どんなアパートがいいですか',
    summary: 'Toàn bộ từ vựng & 5 mục giải thích ngữ pháp Bài 22 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'これは ミラーさんが つくった ケーキです。', ro: 'Kore wa Miraa-san ga tsukutta keeki desu.', vi: 'Đây là chiếc bánh mà anh Miller đã làm.' },
      { jp: 'あそこに いる ひとは ミラーさんです。', ro: 'Asoko ni iru hito wa Miraa-san desu.', vi: 'Người đang ở đằng kia là anh Miller.' },
      { jp: 'きのう ならった ことばを わすれました。', ro: 'Kinou naratta kotoba wo wasuremashita.', vi: 'Tôi đã quên mất từ vựng học hôm qua.' },
      { jp: 'かいものに いく じかんが ありません。', ro: 'Kaimono ni iku jikan ga arimasen.', vi: 'Tôi không có thời gian để đi mua sắm.' }
    ],
    vocab: [
      { kana: 'きます (シャツを〜)', kanji: '着ます', hv: 'TRƯỚC', ro: 'kimasu', vi: 'mặc (áo, đồ thân trên)' },
      { kana: 'はきます (くつを〜)', kanji: '履きます', hv: 'LÝ', ro: 'hakimasu', vi: 'mặc (quần, váy), đi (giày, tất — thân dưới)' },
      { kana: 'かぶります (ぼうしを〜)', kanji: '被ります', hv: 'BỊ', ro: 'kaburimasu', vi: 'đội (mũ, nón)' },
      { kana: 'かけます (めがねを〜)', kanji: '', ro: 'kakemasu', vi: 'đeo (kính mắt)' },
      { kana: 'うまれます', kanji: '生まれます', hv: 'SINH', ro: 'umaremasu', vi: 'được sinh ra' },
      { kana: 'コート / スーツ / セーター', kanji: '', ro: 'kooto / suutsu / seetaa', vi: 'áo khoác ngoài / bộ com-lê / áo len' },
      { kana: 'ぼうし / めがね', kanji: '帽子 / 眼鏡', hv: 'MẠO TỬ / NHÃN KÍNH', ro: 'boushi / megane', vi: 'cái mũ / cặp kính' },
      { kana: 'よく', kanji: '', ro: 'yoku', vi: 'thường xuyên, hay' },
      { kana: 'おめでとう ございます', kanji: '', ro: 'omedetou gozaimasu', vi: 'xin chúc mừng!' },
      { kana: 'こちら / やちん / うーん', kanji: '家賃', hv: 'GIA NHẪM', ro: 'kochira / yachin / uun', vi: 'cái này, chỗ này / tiền thuê nhà / ừm (suy nghĩ)', cat: 'kaiwa' },
      { kana: 'ダイニングキッチン / わしつ / おしいれ / ふとん', kanji: '和室 / 押入れ / 布団', hv: 'HÒA THẤT / ÁP NHẬP / BỐ ĐOÀN', ro: 'dainingu kicchin / washitsu / oshiire / futon', vi: 'phòng bếp ăn / phòng kiểu Nhật / tủ âm tường / chăn nệm Nhật', cat: 'kaiwa' },
      { kana: 'アパート / パリ / ばんりのちょうじょう', kanji: '万里の長城', hv: 'VẠN LÝ TRƯỜNG THÀNH', ro: 'apaato / Pari / Banri no Choujou', vi: 'căn hộ chung cư / Paris / Vạn Lý Trường Thành', cat: 'extra' }
    ],
    grammar: [
      {
        pattern: '1. Nguyên tắc bổ nghĩa Danh từ bằng cả một Mệnh đề',
        meaning: '[Mệnh đề Thể thông thường] + Danh từ (N)',
        explain: '• Trong tiếng Nhật, MỌI thành phần bổ nghĩa luôn đứng TRƯỚC danh từ (ngược hoàn toàn với tiếng Việt!).\n• Động từ/Tính từ trong mệnh đề bổ nghĩa PHẢI chia ở Thể thông thường:\n  - Động từ: Vる / Vない / Vた / Vなかった + N\n  - Tính từ い: Aい + N\n  - Tính từ な: Aな + な + N (KHÔNG dùng だ!)\n  - Danh từ: N1 + の + N2 (KHÔNG dùng だ!).',
        note: 'Ví dụ: きょうとへ いく ひと (người đi Kyoto), きょうとへ いった ひと (người đã đi Kyoto), きょうとへ いかない ひと (người không đi Kyoto).',
        examples: [
          { jp: 'これは ミラーさんが すんで いた うちです。', ro: 'Kore wa Miraa-san ga sunde ita uchi desu.', vi: 'Đây là ngôi nhà mà anh Miller đã từng sống.' },
          { jp: 'あした ともだちに あう やくそくが あります。', ro: 'Ashita tomodachi ni au yakusoku ga arimasu.', vi: 'Ngày mai tôi có hẹn gặp bạn.' }
        ]
      },
      {
        pattern: '2. Chủ ngữ bên trong Mệnh đề định ngữ dùng trợ từ 「が」',
        meaning: 'QUY TẮC VÀNG: Đổi は → が trong mệnh đề bổ nghĩa!',
        explain: '• Khi đưa một câu đơn (ví dụ: ミラーさんは ケーキを つくりました) vào làm mệnh đề bổ nghĩa cho danh từ 「ケーキ」, chủ ngữ của mệnh đề đó PHẢI đổi từ 「は」 sang 「が」!\n  → 「ミラーさんが つくった ケーキ」.',
        note: 'Bẫy thi kinh điển JLPT N5: 「わたしが とった しゃしん」(ĐÚNG) vs 「わたしは とった しゃしん」(SAI!).',
        examples: [
          { jp: 'わたしが うまれた ところは ちいさい まちです。', ro: 'Watashi ga umareta tokoro wa chiisai machi desu.', vi: 'Nơi tôi sinh ra là một thị trấn nhỏ.' }
        ]
      },
      {
        pattern: '3. Cụm danh từ đã được bổ nghĩa đứng ở mọi vị trí trong câu',
        meaning: 'Làm chủ ngữ (は/が), tân ngữ (を), hoặc vị ngữ (です)',
        explain: '• Cả cụm 「[Mệnh đề] + N」 hoạt động như MỘT danh từ duy nhất, nên có thể gắn bất kỳ trợ từ nào (は, が, を, に, で...) phía sau nó.',
        note: 'Mẹo đọc hiểu câu dài: Tìm trợ từ chính は / が / を ở cuối cụm định ngữ để tách khung câu!',
        examples: [
          { jp: 'めがねを かけて いる ひとは ミラーさんです。', ro: 'Megane wo kakete iru hito wa Miraa-san desu.', vi: 'Người đang đeo kính là anh Miller.' },
          { jp: 'ちちが くれた とけいを なくしました。', ro: 'Chichi ga kureta tokei wo nakushimashita.', vi: 'Tôi đã làm mất chiếc đồng hồ bố tặng.' }
        ]
      },
      {
        pattern: '4. Vる じかん / やくそく / ようじ (Thời gian / Hẹn / Việc bận để làm V)',
        meaning: 'Mẫu định ngữ cực thông dụng với 3 danh từ này',
        explain: '• Vる じかんが ありません (Không có thời gian để làm V).\n• Vる やくそくが あります (Có hẹn làm V).\n• Vる ようじが あります (Có việc bận phải làm V).',
        note: 'Động từ trước じかん / やくそく / ようじ luôn để ở Thể từ điển (Vる)!',
        examples: [
          { jp: 'わたしは あさごはんを たべる じかんが ありません。', ro: 'Watashi wa asagohan wo taberu jikan ga arimasen.', vi: 'Tôi không có thời gian ăn sáng.' }
        ]
      },
      {
        pattern: '5. Phân biệt 4 động từ mặc/đeo trang phục (dùng ở thể ている)',
        meaning: 'きます・はきます・かぶります・かけます',
        explain: '• きます: áo, vest, áo khoác, kimono (thân trên/toàn thân).\n• はきます: quần, váy, giày, tất (thân dưới).\n• かぶります: mũ, nón (đội lên đầu).\n• かけます: kính mắt.\n• Khi miêu tả người đang mặc/đeo trên người thì dùng 「Vて いる」!',
        note: 'Ví dụ: あかい シャツを きて いる ひと (Người đang mặc áo sơ mi đỏ).',
        examples: [
          { jp: 'くろい くつを はいて、ぼうしを かぶって いる ひとは だれですか。', ro: 'Kuroi kutsu wo haite, boushi wo kabutte iru hito wa dare desu ka.', vi: 'Người đang đi giày đen và đội mũ là ai vậy?' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ふどうさんや', jp: 'どんな アパートが いいですか。', ro: 'Donna apaato ga ii desu ka.', vi: 'Anh muốn căn hộ như thế nào ạ?' },
      { speaker: 'ワン', jp: 'えきから ちかくて、しずかな アパートが いいです。', ro: 'Eki kara chikakute, shizuka na apaato ga ii desu.', vi: 'Tôi muốn căn hộ gần nhà ga và yên tĩnh.' },
      { speaker: 'ふどうさんや', jp: 'こちらは どうですか。やちんは 7まんえんです。', ro: 'Kochira wa dou desu ka. Yachin wa nanaman-en desu.', vi: 'Căn này thế nào ạ? Tiền thuê là 70.000 yên.' },
      { speaker: 'ワン', jp: 'うーん、ちょっと たかいですね。もう少し やすい へやは ありませんか。', ro: 'Uun, chotto takai desu ne. Mou sukoshi yasui heya wa arimasen ka.', vi: 'Ừm, hơi đắt nhỉ. Có phòng nào rẻ hơn chút không ạ?' }
    ],
    exercises: [
      { type: 'fill', prompt: 'Chọn trợ từ cho chủ ngữ trong mệnh đề bổ nghĩa: "Bức ảnh tôi đã chụp."', before: 'わたし', after: 'とった しゃしんです。', options: ['が', 'は', 'を', 'に'], answer: 'が', explain: 'Chủ ngữ trong mệnh đề bổ nghĩa danh từ phải dùng が (không dùng は).' },
      { type: 'mcq', prompt: 'Chọn câu dịch đúng: "Người mặc áo khoác màu đỏ là anh Yamada."', jp: '', options: ['あかい コートを きて いる ひとは やまださんです。', 'あかい コートを はいて いる ひとは やまださんです。', 'あかい コートを かぶって いる ひとは やまださんです。', 'あかい コートを きます ひとは やまださんです。'], answer: 0, explain: 'Áo khoác dùng động từ きます (mặc phần thân trên), và trước danh từ ひとは dùng thể thông thường きて いる.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Tôi không có thời gian để xem TV."', tiles: ['テレビを', 'みる', 'じかんが', 'ありません。'], answer: 'テレビを みる じかんが ありません。', explain: 'Vる + じかんが ありません (không có thời gian để làm V).' }
    ],
    listening: [
      { audio: 'きのう ともだちに もらった ほんは とても おもしろかったです。', ro: 'Kinou tomodachi ni moratta hon wa totemo omoshirokatta desu.', question: 'Quyển sách thú vị đó có từ đâu?', options: ['Tự mua ở hiệu sách', 'Nhận từ bạn hôm qua', 'Mượn ở thư viện', 'Thầy giáo tặng'], answer: 1, vi: 'Quyển sách nhận được từ bạn hôm qua rất thú vị.' }
    ],
    speaking: [
      { jp: 'これは きのう かった ほんです。', ro: 'Kore wa kinou katta hon desu.', vi: 'Đây là quyển sách tôi đã mua hôm qua.' },
      { jp: 'わたしは あさごはんを たべる じかんが ありません。', ro: 'Watashi wa asagohan wo taberu jikan ga arimasen.', vi: 'Tôi không có thời gian ăn sáng.' },
      { roleplay: true, aiJp: 'どんな うちに すみたいですか。', aiRo: 'Donna uchi ni sumitai desu ka.', aiVi: 'Bạn muốn sống trong ngôi nhà như thế nào?', hintVi: 'Trả lời mẫu: ひろくて、あかるい うちに すみたいです。', jp: 'ひろくて、あかるい うちに すみたいです。', ro: 'Hirokute, akarui uchi ni sumitai desu.', vi: 'Tôi muốn sống trong ngôi nhà rộng và sáng sủa.' }
    ]
  },

  {
    id: 23,
    title: 'Mệnh đề thời gian 〜とき & Điều kiện tất yếu 〜と',
    jpTitle: 'どうやっていきますか',
    summary: 'Toàn bộ từ vựng & 5 mục giải thích ngữ pháp Bài 23 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'としょかんで ほんを かりる とき、カードが いります。', ro: 'Toshokan de hon wo kariru toki, kaado ga irimasu.', vi: 'Khi mượn sách ở thư viện thì cần có thẻ.' },
      { jp: 'この ボタンを おすと、おつりが でます。', ro: 'Kono botan wo osu to, otsuri ga demasu.', vi: 'Hễ bấm nút này thì tiền thừa sẽ ra.' }
    ],
    vocab: [
      { kana: 'ききます (せんせいに〜)', kanji: '聞きます', hv: 'VĂN', ro: 'kikimasu', vi: 'hỏi (thầy giáo, ai đó — dùng に)' },
      { kana: 'まわします', kanji: '回します', hv: 'HỒI', ro: 'mawashimasu', vi: 'vặn, xoay' },
      { kana: 'ひきます', kanji: '引きます', hv: 'DẪN', ro: 'hikimasu', vi: 'kéo' },
      { kana: 'かえます', kanji: '変えます', hv: 'BIẾN', ro: 'kaemasu', vi: 'thay đổi' },
      { kana: 'さわります (ドアに〜)', kanji: '触ります', hv: 'XÚC', ro: 'sawarimasu', vi: 'sờ vào, chạm vào (dùng に)' },
      { kana: 'でます (おつりが〜)', kanji: '出ます', hv: 'XUẤT', ro: 'demasu', vi: 'chạy ra, xuất hiện (tiền thừa)' },
      { kana: 'うごきます (とけいが〜)', kanji: '動きます', hv: 'ĐỘNG', ro: 'ugokimasu', vi: 'chạy, hoạt động (đồng hồ)' },
      { kana: 'あるきます (みちを〜)', kanji: '歩きます', hv: 'BỘ', ro: 'arukimasu', vi: 'đi bộ (trên đường — dùng を)' },
      { kana: 'わたります (はしを〜)', kanji: '渡ります', hv: 'ĐỘ', ro: 'watarimasu', vi: 'băng qua, qua (cầu, đường — dùng を)' },
      { kana: 'きを つけます (くるまに〜)', kanji: '気をつけます', hv: 'KHÍ', ro: 'ki wo tsukemasu', vi: 'chú ý, cẩn thận (xe cộ — dùng に)' },
      { kana: 'ひっこしします', kanji: '引っ越しします', hv: 'DẪN VIỆT', ro: 'hikkoshishimasu', vi: 'chuyển nhà' },
      { kana: 'でんきや / 〜や', kanji: '電気屋 / 〜屋', hv: 'ĐIỆN KHÍ ỐC', ro: 'denkiya / ~ya', vi: 'cửa hàng đồ điện / cửa hàng ~' },
      { kana: 'サイズ / おと / きかい / つまみ', kanji: '音 / 機械', hv: 'ÂM / CƠ GIỚI', ro: 'saizu / oto / kikai / tsumami', vi: 'kích cỡ / âm thanh / máy móc / núm vặn' },
      { kana: 'こしょう / みち / こうさてん / しんごう', kanji: '故障 / 道 / 交差点 / 信号', hv: 'CỐ CHƯỚNG / ĐẠO / GIAO XOA ĐIỂM / TÍN HIỆU', ro: 'koshou / michi / kousaten / shingou', vi: 'hỏng hóc / con đường / ngã tư / đèn tín hiệu' },
      { kana: 'かど / はし / ちゅうしゃじょう', kanji: '角 / 橋 / 駐車場', hv: 'GIÁC / KIỀU / TRÚ XA TRƯỜNG', ro: 'kado / hashi / chuushajou', vi: 'góc đường / cây cầu / bãi đỗ xe' },
      { kana: '〜め / [お]しょうがつ / ごちそうさま[でした]', kanji: '〜目 / お正月', hv: 'MỤC / CHÍNH NGUYỆT', ro: '~me / oshougatsu / gochisousama', vi: 'thứ ~ (2つめの かど = góc đường thứ 2) / Tết dương lịch / cảm ơn bữa ăn', cat: 'kaiwa' },
      { kana: 'たてもの / がいこくじんとうろくしょう', kanji: '建物 / 外国人登録証', hv: 'KIẾN VẬT', ro: 'tatemono / gaikokujin tourokushou', vi: 'tòa nhà / thẻ ngoại kiều', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. [Vる / Vない / Aい / Aな な / N の] とき、...',
        meaning: 'Khi ... thì ... (Cách nối 4 loại từ với とき)',
        explain: '• 「とき」 là một danh từ ("lúc, khi"), nên cách nối giống hệt bổ nghĩa danh từ ở Bài 22:\n  - Động từ: Vる / Vない / Vた + とき\n  - Tính từ い: Aい + とき (ねむい とき)\n  - Tính từ な: Aな + な + とき (ひまな とき)\n  - Danh từ: N + の + とき (かぜの とき, 25さいの とき).',
        note: 'Nếu vế sau ở quá khứ nhưng trạng thái ở vế とき xảy ra đồng thời, thì quá khứ chỉ cần chia ở cuối câu hoặc cả hai (こどもの とき、よく かわで およぎました).',
        examples: [
          { jp: 'つかれた とき、おんがくを ききます。', ro: 'Tsukareta toki, ongaku wo kikimasu.', vi: 'Khi mệt tôi nghe nhạc.' },
          { jp: 'つまが びょうきの とき、かいしゃを やすみました。', ro: 'Tsuma ga byouki no toki, kaisha wo yasumimashita.', vi: 'Khi vợ bị ốm tôi đã xin nghỉ làm.' }
        ]
      },
      {
        pattern: '2. Phân biệt Vる とき (TRƯỚC khi) vs Vた とき (SAU khi)',
        meaning: 'Sự khác biệt cực quan trọng giữa Thể từ điển và Thể た trước とき!',
        explain: '• 「Vる とき」: hành động V CHƯA hoàn thành (trước lúc làm V / đang chuẩn bị làm V).\n• 「Vた とき」: hành động V ĐÃ hoàn thành xong rồi (ngay sau khi xong V).',
        note: 'Ví dụ kinh điển trong sách Minna:\n• くにへ かえる とき、かばんを かいました = Mua cặp (ở Nhật) trước khi về nước.\n• くにへ かえった とき、かばんを かいました = Về đến nước rồi mới mua cặp.',
        examples: [
          { jp: 'くにへ かえる とき、おみやげを かいます。', ro: 'Kuni e kaeru toki, omiyage wo kaimasu.', vi: 'Khi (sắp) về nước tôi sẽ mua quà lưu niệm.' },
          { jp: 'うちへ かえった とき、「ただいま」と いいます。', ro: 'Uchi e kaetta toki, "tadaima" to iimasu.', vi: 'Khi đã về đến nhà thì nói "Tôi đã về".' }
        ]
      },
      {
        pattern: '3. [Vる / Vない] と、... (Điều kiện tất yếu)',
        meaning: 'Hễ làm V thì TẤT YẾU dẫn đến kết quả ...',
        explain: '• Dùng trong 3 ngữ cảnh chính:\n  (1) Hướng dẫn sử dụng máy móc (Bấm nút này thì tiền thừa ra).\n  (2) Quy luật tự nhiên hiển nhiên (Hễ mùa xuân đến thì hoa anh đào nở).\n  (3) Chỉ đường (Rẽ phải thì bên trái có ngân hàng).\n• HẠN CHẾ QUAN TRỌNG: Vế sau của 「と」 KHÔNG ĐƯỢC chứa ý chí, mong muốn, rủ rê hay mệnh lệnh (không dùng たいです, ましょう, てください)!',
        note: 'Khi cần dùng ý chí/mệnh lệnh ở vế sau hãy dùng 「〜たら」(Bài 25).',
        examples: [
          { jp: 'これを まわすと、おとが おおきく なります。', ro: 'Kore wo mawasu to, oto ga ookiku narimasu.', vi: 'Hễ vặn cái này thì âm thanh sẽ to lên.' },
          { jp: 'まっすぐ いくと、みぎに ぎんこうが あります。', ro: 'Massugu iku to, migi ni ginkou ga arimasu.', vi: 'Cứ đi thẳng thì bên phải sẽ thấy ngân hàng.' }
        ]
      },
      {
        pattern: '4. N が A / V (Mô tả trạng thái sự vật/hiện tượng trực tiếp)',
        meaning: 'Chủ ngữ của hiện tượng tự nhiên/trạng thái dùng が',
        explain: '• Khi mô tả hiện tượng hay tình trạng máy móc diễn ra tự nhiên (おとが ちいさいです, でんきが つきます, おつりが でません), chủ ngữ đi với 「が」.',
        note: 'Ví dụ: おとが ちいさいですね (Âm thanh nhỏ quá nhỉ).',
        examples: [
          { jp: 'おとが ちいさいです。/ おつりが でません。', ro: 'Oto ga chiisai desu. / Otsuri ga demasen.', vi: 'Âm thanh nhỏ quá. / Tiền thừa không ra.' }
        ]
      },
      {
        pattern: '5. N (Không gian đi qua) を V (あるきます・わたります・まがります)',
        meaning: 'Đi qua con đường / cây cầu / ngã tư → dùng trợ từ を',
        explain: '• Các động từ di chuyển xuyên qua một địa điểm: みちを あるきます (đi bộ trên đường), はしを わたります (băng qua cầu), こうさてんを まがります (rẽ ở ngã tư) đều dùng trợ từ 「を」.',
        note: 'Mẹo nhớ: "Đi xuyên qua đâu → を" (さんぽします, あるきます, わたります, まがります).',
        examples: [
          { jp: 'あの こうさてんを ひだりへ まがって ください。', ro: 'Ano kousaten wo hidari e magatte kudasai.', vi: 'Hãy rẽ trái ở ngã tư kia.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'すみません、みどりとしょかんは どうやって いきますか。', ro: 'Sumimasen, Midori Toshokan wa douyatte ikimasu ka.', vi: 'Xin lỗi, đi đến thư viện Midori bằng cách nào ạ?' },
      { speaker: 'えきいん', jp: 'えきの まえから 12ばんの バスに のって、としょかんまえで おります。', ro: 'Eki no mae kara juuniban no basu ni notte, Toshokan-mae de orimasu.', vi: 'Từ trước ga bắt xe buýt số 12 rồi xuống ở trạm Toshokan-mae.' },
      { speaker: 'えきいん', jp: 'バスを おりて、しんごうを ひだりへ まがると、みぎに ありますよ。', ro: 'Basu wo orite, shingou wo hidari e magaru to, migi ni arimasu yo.', vi: 'Xuống xe, đến đèn giao thông rẽ trái thì thư viện nằm bên phải nhé.' }
    ],
    exercises: [
      { type: 'fill', prompt: 'Chọn trợ từ thích hợp cho động từ わたります (băng qua):', before: 'あの はし', after: 'わたって ください。', options: ['を', 'に', 'で', 'へ'], answer: 'を', explain: 'Các động từ di chuyển xuyên qua (わたります, あるきます, さんぽします) dùng trợ từ を.' },
      { type: 'mcq', prompt: 'Câu nào mô tả "Hễ vặn nút này sang phải thì âm thanh sẽ to lên"?', jp: '', options: ['これを みぎへ まわすと、おとが おおきく なります。', 'これを みぎへ まわして、おとが おおきい ください。', 'これを みぎへ まわした とき、おとが おおきいです。', 'これを みぎへ まわしますと、おとが おおきく なります。'], answer: 0, explain: 'Trước と là Thể từ điển (まわす + と) diễn tả kết quả tất yếu của máy móc.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Khi bị cảm tôi uống thuốc rồi ngủ."', tiles: ['かぜの とき、', 'くすりを のんで、', 'ねます。'], answer: 'かぜの とき、 くすりを のんで、 ねます。', explain: 'Danh từ + の + とき (khi bị cảm).' }
    ],
    listening: [
      { audio: 'はるに なると、さくらが さきます。', ro: 'Haru ni naru to, sakura ga sakimasu.', question: 'Mùa xuân đến thì điều gì xảy ra?', options: ['Tuyết rơi', 'Hoa anh đào nở', 'Trời rất nóng', 'Lá rụng'], answer: 1, vi: 'Hễ đến mùa xuân thì hoa anh đào nở.' }
    ],
    speaking: [
      { jp: 'いみが わからない とき、じしょで しらべます。', ro: 'Imi ga wakaranai toki, jisho de shirabemasu.', vi: 'Khi không hiểu nghĩa tôi tra bằng từ điển.' },
      { jp: 'あの かどを みぎへ まがると、ゆうびんきょくが あります。', ro: 'Ano kado wo migi e magaru to, yuubinkyoku ga arimasu.', vi: 'Rẽ phải ở góc đường kia sẽ thấy bưu điện.' },
      { roleplay: true, aiJp: 'さびしい とき、なにを しますか。', aiRo: 'Sabishii toki, nani wo shimasu ka.', aiVi: 'Lúc buồn/cô đơn bạn thường làm gì?', hintVi: 'Trả lời mẫu: おんがくを ききます。', jp: 'おんがくを ききます。', ro: 'Ongaku wo kikimasu.', vi: 'Tôi nghe nhạc.' }
    ]
  },

  {
    id: 24,
    title: 'Cho nhận hành động — くれます・てあげます・てもらいます・てくれます',
    jpTitle: 'てつだいにいきましょうか',
    summary: 'Toàn bộ từ vựng & 5 mục giải thích ngữ pháp Bài 24 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'さとうさんは わたしに クリスマスカードを くれました。', ro: 'Satou-san wa watashi ni kurisumasu kaado wo kuremashita.', vi: 'Chị Sato đã tặng thiệp Giáng Sinh cho tôi.' },
      { jp: 'わたしは きむらさんに ほんを かして あげました。', ro: 'Watashi wa Kimura-san ni hon wo kashite agemashita.', vi: 'Tôi đã cho chị Kimura mượn sách.' },
      { jp: 'わたしは やまださんに としょかんの でんわばんごうを おしえて もらいました。', ro: 'Watashi wa Yamada-san ni toshokan no denwabangou wo oshiete moraimashita.', vi: 'Tôi đã được anh Yamada chỉ cho số điện thoại thư viện.' },
      { jp: 'ははは わたしに セーターを おくって くれました。', ro: 'Haha wa watashi ni seetaa wo okutte kuremashita.', vi: 'Mẹ đã gửi áo len cho tôi.' }
    ],
    vocab: [
      { kana: 'くれます', kanji: '', ro: 'kuremasu', vi: 'cho, tặng (cho TÔI hoặc người nhà tôi)' },
      { kana: 'つれて いきます / つれて きます', kanji: '連れて行きます / 来ます', hv: 'LIÊN HÀNH / LAI', ro: 'tsurete ikimasu / tsurete kimasu', vi: 'dẫn đi / dẫn đến (người, động vật)' },
      { kana: 'おくります (ひとを〜)', kanji: '送ります', hv: 'TỐNG', ro: 'okurimasu', vi: 'tiễn, đưa về (người)' },
      { kana: 'しょうかいします', kanji: '紹介します', hv: 'THIỆU GIỚI', ro: 'shoukaishimasu', vi: 'giới thiệu' },
      { kana: 'あんないします', kanji: '案内します', hv: 'ÁN NỘI', ro: 'annaishimasu', vi: 'hướng dẫn tham quan, chỉ đường' },
      { kana: 'せつめいします', kanji: '説明します', hv: 'THUYẾT MINH', ro: 'setsumeishimasu', vi: 'giải thích' },
      { kana: 'いれます (コーヒーを〜)', kanji: '', ro: 'iremasu', vi: 'pha (trà, cà phê)' },
      { kana: 'おじいさん / おじいちゃん', kanji: '', ro: 'ojiisan / ojiichan', vi: 'ông (ngoại, nội)' },
      { kana: 'おばあさん / おばあちゃん', kanji: '', ro: 'obaasan / obaachan', vi: 'bà (ngoại, nội)' },
      { kana: 'じゅんび / いみ / [お]かし', kanji: '準備 / 意味 / お菓子', hv: 'CHUẨN BỊ / Ý VỊ / QUẢ TỬ', ro: 'junbi / imi / okashi', vi: 'sự chuẩn bị / ý nghĩa / bánh kẹo' },
      { kana: 'ぜんぶ / じぶんで', kanji: '全部 / 自分で', hv: 'TOÀN BỘ / TỰ PHẬN', ro: 'zenbu / jibun de', vi: 'toàn bộ, tất cả / tự mình làm' },
      { kana: 'ほかに / ワゴンしゃ / [お]べんとう', kanji: 'お弁当', hv: 'BIỆN ĐƯƠNG', ro: 'hoka ni / wagonsha / obentou', vi: 'ngoài ra, khác / xe bán tải (chở đồ) / cơm hộp', cat: 'kaiwa' },
      { kana: 'ははの ひ', kanji: '母の日', hv: 'MẪU NHẬT', ro: 'haha no hi', vi: 'Ngày của Mẹ', cat: 'extra' }
    ],
    grammar: [
      {
        pattern: '1. くれます (Ai đó cho/tặng TÔI hoặc người nhà tôi)',
        meaning: 'Phân biệt rạch ròi 3 động từ cho nhận: あげます / くれます / もらいます',
        explain: '• 「あげます」: Tôi cho người khác (hoặc người A cho người B — KHÔNG BAO GIỜ dùng khi người nhận là tôi!).\n• 「くれます」: Người khác cho TÔI (hoặc cho thành viên gia đình tôi).\n• 「もらいます」: Tôi (hoặc ai đó) nhận từ người khác.',
        note: 'Mẹo nhớ 1 giây: Nếu thấy 「わたしに」 hoặc 「いもうとに」 ở vị trí người nhận → BẮT BUỘC dùng 「くれます」!',
        examples: [
          { jp: 'さとうさんは わたしに チョコレートを くれました。', ro: 'Satou-san wa watashi ni chokoreeto wo kuremashita.', vi: 'Chị Sato đã tặng sô-cô-la cho tôi.' },
          { jp: 'やまださんは いもうとに おかしを くれました。', ro: 'Yamada-san wa imouto ni okashi wo kuremashita.', vi: 'Anh Yamada đã cho em gái tôi bánh kẹo.' }
        ]
      },
      {
        pattern: '2. Vて あげます (Làm V giúp ai đó)',
        meaning: 'Chủ ngữ làm một hành động tốt bụng giúp người khác',
        explain: '• Biểu thị thiện chí làm giúp ai đó một việc gì.\n• LƯU Ý VĂN HÓA: Tránh nói trực tiếp 「Vて あげましょうか」 với cấp trên hoặc người mới quen (dễ tạo cảm giác kể công); thay bằng 「Vましょうか」 (Bài 14)!',
        note: 'Ví dụ: わたしは きむらさんに ほんを かして あげました (Tôi đã cho chị Kimura mượn sách).',
        examples: [
          { jp: 'わたしは おばあさんの にもつを もって あげました。', ro: 'Watashi wa obaasan no nimotsu wo motte agemashita.', vi: 'Tôi đã xách hành lý giúp bà cụ.' }
        ]
      },
      {
        pattern: '3. Vて もらいます (Nhận được sự giúp đỡ từ ai đó)',
        meaning: 'Chủ ngữ (わたしは) được ai đó (Nに) làm giúp V',
        explain: '• Đứng từ góc nhìn của NGƯỜI NHẬN ơn làm chủ ngữ (わたしは), người giúp đỡ đánh dấu bằng trợ từ 「に」 (hoặc 「から」).\n• Thể hiện lòng biết ơn sâu sắc của người nói.',
        note: 'Nếu động từ đi kèm đã có sẵn 「の」 (ví dụ: わたしの じてんしゃ) thì giữ nguyên cấu trúc: やまださんに じてんしゃを なおして もらいました.',
        examples: [
          { jp: 'わたしは やまださんに じてんしゃを なおして もらいました。', ro: 'Watashi wa Yamada-san ni jitensha wo naoshite moraimashita.', vi: 'Tôi đã được anh Yamada sửa xe đạp giúp.' }
        ]
      },
      {
        pattern: '4. Vて くれます (Ai đó tốt bụng làm giúp TÔI)',
        meaning: 'Chủ ngữ (người giúp) làm V giúp tôi (わたしに — thường lược bỏ)',
        explain: '• Đứng từ góc nhìn NGƯỜI GIÚP làm chủ ngữ, hành động hướng về phía TÔI (hoặc gia đình tôi). Thể hiện lòng biết ơn của người nói đối với hành động chủ động tốt bụng của người kia.',
        note: 'So sánh 2 cách diễn đạt cùng 1 sự việc:\n• わたしは やまださんに なおして もらいました (Tôi được anh Yamada sửa giúp).\n• やまださんは [わたしに] なおして くれました (Anh Yamada đã sửa giúp tôi).',
        examples: [
          { jp: 'カリナさんが にほんごの ほんを かして くれました。', ro: 'Karina-san ga Nihongo no hon wo kashite kuremashita.', vi: 'Chị Karina đã cho tôi mượn sách tiếng Nhật.' }
        ]
      },
      {
        pattern: '5. N (Người) が V (Nhấn mạnh chủ ngữ khi trả lời câu hỏi "Ai?")',
        meaning: 'Dùng trợ từ が (không dùng は) cho thông tin mới là chủ ngữ',
        explain: '• Khi ai đó hỏi 「だれが 〜ましたか」(Ai đã làm...?), câu trả lời phải dùng 「[Tên] が 〜ました」.',
        note: 'Ví dụ: だれが つくりましたか。― ははが つくりました。(Mẹ tôi đã làm).',
        examples: [
          { jp: 'だれが りょうりを つくって くれましたか。― ははが つくって くれました。', ro: 'Dare ga ryouri wo tsukutte kuremashita ka. — Haha ga tsukutte kuremashita.', vi: 'Ai đã nấu món ăn này cho bạn vậy? — Mẹ tôi đã nấu cho tôi.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'ワンさん、どようびの ひっこし、てつだいに いきましょうか。', ro: 'Wan-san, doyoubi no hikkoshi, tetsudai ni ikimashou ka.', vi: 'Anh Wang ơi, thứ Bảy chuyển nhà để tôi đến giúp nhé?' },
      { speaker: 'ワン', jp: 'ありがとう ございます。でも、やまださんが くるまを だして くれますから、だいじょうぶです。', ro: 'Arigatou gozaimasu. Demo, Yamada-san ga kuruma wo dashite kuremasu kara, daijoubu desu.', vi: 'Cảm ơn anh. Nhưng anh Yamada sẽ đánh xe đến giúp tôi nên ổn rồi ạ.' },
      { speaker: 'ミラー', jp: 'そうですか。じゃ、なにか あったら でんわして ください。', ro: 'Sou desu ka. Ja, nanika attara denwashite kudasai.', vi: 'Vậy à. Thế nếu có việc gì cứ gọi điện cho tôi nhé.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chọn câu ĐÚNG cho: "Anh Tanaka đã tặng quà cho tôi."', jp: '', options: ['たなかさんは わたしに プレゼントを くれました。', 'たなかさんは わたしに プレゼントを あげました。', 'わたしは たなかさんに プレゼントを くれました。', 'たなかさんは わたしを プレゼントに くれました。'], answer: 0, explain: 'Người khác cho TÔI phải dùng くれます (không dùng あげます).' },
      { type: 'fill', prompt: 'Điền đúng mẫu: "Tôi đã được thầy giáo sửa bài văn tiếng Nhật giúp."', before: 'わたしは せんせいに さくぶんを なおして ', after: '。', options: ['もらいました', 'あげました', 'くれました', 'しました'], answer: 'もらいました', explain: 'Chủ ngữ là わたしは (tôi nhận sự giúp đỡ từ せんせいに) → Vて もらいました.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Bạn tôi đã dẫn tôi đi tham quan Kyoto."', tiles: ['ともだちが', 'きょうとを', 'あんないして', 'くれました。'], answer: 'ともだちが きょうとを あんないして くれました。', explain: 'Bạn (chủ ngữ) làm gì giúp tôi → Vて くれました.' }
    ],
    listening: [
      { audio: 'あにが えきまで くるまで おくって くれました。', ro: 'Ani ga eki made kuruma de okutte kuremashita.', question: 'Anh trai đã làm gì cho người nói?', options: ['Tặng ô tô', 'Chở ô tô tiễn ra ga', 'Cho mượn tiền đi tàu', 'Đón từ sân bay'], answer: 1, vi: 'Anh trai tôi đã lái ô tô tiễn tôi ra đến nhà ga.' }
    ],
    speaking: [
      { jp: 'ともだちが にほんごを おしえて くれました。', ro: 'Tomodachi ga Nihongo wo oshiete kuremashita.', vi: 'Bạn tôi đã dạy tiếng Nhật cho tôi.' },
      { jp: 'せんせいに かんじの よみかたを おしえて もらいました。', ro: 'Sensei ni kanji no yomikata wo oshiete moraimashita.', vi: 'Tôi đã được thầy giáo chỉ cho cách đọc Kanji.' },
      { roleplay: true, aiJp: 'その すてきな とけい、だれが くれましたか。', aiRo: 'Sono suteki na tokei, dare ga kuremashita ka.', aiVi: 'Chiếc đồng hồ đẹp thế, ai đã tặng bạn vậy?', hintVi: 'Trả lời mẫu: ちちが くれました。 (Bố tôi đã tặng.)', jp: 'ちちが くれました。', ro: 'Chichi ga kuremashita.', vi: 'Bố tôi đã tặng ạ.' }
    ]
  },

  {
    id: 25,
    title: 'Điều kiện 〜たら & Nhượng bộ 〜ても (Hoàn tất Sơ cấp I!)',
    jpTitle: 'いろいろおせわになりました',
    summary: 'Toàn bộ từ vựng & 5 mục giải thích ngữ pháp Bài 25 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'あめが ふったら、いきません。', ro: 'Ame ga futtara, ikimasen.', vi: 'Nếu trời mưa thì tôi sẽ không đi.' },
      { jp: 'あめが ふっても、いきます。', ro: 'Ame ga futtemo, ikimasu.', vi: 'Dù trời có mưa tôi vẫn đi.' }
    ],
    vocab: [
      { kana: 'かんがえます', kanji: '考えます', hv: 'KHẢO', ro: 'kangaemasu', vi: 'suy nghĩ, cân nhắc' },
      { kana: 'つきます (えきに〜)', kanji: '着きます', hv: 'TRƯỚC', ro: 'tsukimasu', vi: 'đến nơi (nhà ga — dùng に)' },
      { kana: 'りゅうがくします', kanji: '留学します', hv: 'LƯU HỌC', ro: 'ryuugakushimasu', vi: 'đi du học' },
      { kana: 'とります (としを〜)', kanji: '取ります', hv: 'THỦ', ro: 'torimasu', vi: 'thêm tuổi, già đi' },
      { kana: 'いなか / たいしかん / グループ', kanji: '田舎 / 大使館', hv: 'ĐIỀN XÁ / ĐẠI SỨ QUÁN', ro: 'inaka / taishikan / guruupu', vi: 'quê hương, nông thôn / đại sứ quán / nhóm' },
      { kana: 'チャンス / おく', kanji: '億', hv: 'ỨC', ro: 'chansu / oku', vi: 'cơ hội / trăm triệu (1おく = 100.000.000)' },
      { kana: 'もし [〜たら]', kanji: '', ro: 'moshi', vi: 'nếu như (nhấn mạnh điều kiện giả định 〜たら)' },
      { kana: 'いくら [〜ても]', kanji: '', ro: 'ikura', vi: 'dù bao nhiêu đi nữa (đi cặp với 〜ても)' },
      { kana: 'てんきん / こと', kanji: '転勤', hv: 'CHUYỂN CẦN', ro: 'tenkin / koto', vi: 'chuyển công tác / chuyện, việc', cat: 'kaiwa' },
      { kana: 'いっぱい のみましょう', kanji: '一杯飲みましょう', hv: 'NHẤT BÔI ẨM', ro: 'ippai nomimashou', vi: 'chúng ta đi làm một chén nhé!', cat: 'kaiwa' },
      { kana: 'いろいろ おせわに なりました', kanji: 'いろいろお世話になりました', hv: 'THẾ THOẠI', ro: 'iroiro osewa ni narimashita', vi: 'cảm ơn vì thời gian qua đã giúp đỡ tôi rất nhiều', cat: 'kaiwa' },
      { kana: 'がんばります / どうぞ おげんきで', kanji: '頑張ります / お元気で', hv: 'NGOAN TRƯƠNG / NGUYÊN KHÍ', ro: 'ganbarimasu / douzo ogenki de', vi: 'tôi sẽ cố gắng hết sức / chúc anh/chị mạnh khỏe (khi chia tay lâu)', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. [Thể quá khứ ngắn] + ら (Điều kiện giả định "Nếu ... thì ...")',
        meaning: 'Cách chia và dùng mẫu điều kiện 〜たら đa năng nhất N5',
        explain: '• Cách chia: Lấy Thể quá khứ thông thường rồi cộng thêm 「ら」!\n  - Động từ: Vた + ら (いったら) / Vなかった + ら (いかなかったら)\n  - Tính từ い: Aかった + ら (やすかったら) / Aくなかった + ら (やすくなかったら)\n  - Tính từ な & Danh từ: Aな/N + だった + ら (ひまだったら / あめだったら) / じゃなかったら.\n• Vế sau của 「〜たら」 dùng được THOẢI MÁI mọi câu ý chí, mong muốn, rủ rê, mệnh lệnh (たいです, てください, ましょう)!',
        note: 'Thường thêm 「もし」 ở đầu câu để nhấn mạnh sắc thái giả định ("Nếu như...").',
        examples: [
          { jp: 'おかねが あったら、りょこうします。', ro: 'Okane ga attara, ryokoushimasu.', vi: 'Nếu có tiền tôi sẽ đi du lịch.' },
          { jp: 'もし 1おくえん あったら、いえを かいたいです。', ro: 'Moshi ichioku-en attara, ie wo kaitai desu.', vi: 'Nếu như có 100 triệu yên, tôi muốn mua nhà.' }
        ]
      },
      {
        pattern: '2. Vたら、... (Khi nào / Sau khi sự việc chắc chắn xảy ra thì ...)',
        meaning: 'Diễn tả hành động sẽ thực hiện ngay sau khi một mốc sự việc hoàn thành',
        explain: '• Dùng cho sự việc CHẮC CHẮN sẽ xảy ra trong tương lai (đến 10 giờ, xong việc, đến nhà ga, về đến nước...).',
        note: 'Ví dụ: 10じに なったら、でかけましょう (Đến 10 giờ thì chúng ta xuất phát nhé).',
        examples: [
          { jp: 'えきに ついたら、でんわして ください。', ro: 'Eki ni tsuitara, denwashite kudasai.', vi: 'Khi nào đến nhà ga thì hãy gọi điện nhé.' },
          { jp: 'うちへ かえったら、すぐ シャワーを あびます。', ro: 'Uchi e kaettara, sugu shawaa wo abimasu.', vi: 'Sau khi về đến nhà tôi tắm vòi sen ngay.' }
        ]
      },
      {
        pattern: '3. [Vて / Vなくて / Aいくて / Aな・N で] + も (Nhượng bộ "Dù ... vẫn ...")',
        meaning: 'Dù có điều kiện vế trước nhưng kết quả vế sau vẫn không đổi',
        explain: '• Cách chia:\n  - Động từ: Vて + も (ふっても) / Vなくて + も (ふらなくても)\n  - Tính từ い: bỏ い → くても (たかくても)\n  - Tính từ な & Danh từ: bỏ な/giữ N + でも (ひまでも / あめでも).',
        note: 'Thường đi cặp với 「いくら」 ở đầu câu để nhấn mạnh ("Dù ... bao nhiêu đi nữa").',
        examples: [
          { jp: 'あめが ふっても、せんたくします。', ro: 'Ame ga futtemo, sentakushimasu.', vi: 'Dù trời có mưa tôi vẫn giặt đồ.' },
          { jp: 'いくら かんがえても、わかりません。', ro: 'Ikura kangaetemo, wakarimasen.', vi: 'Dù nghĩ bao nhiêu đi nữa tôi vẫn không hiểu.' },
          { jp: 'にちようびでも はたらきます。', ro: 'Nichiyoubi demo hatarakimasu.', vi: 'Dù là Chủ Nhật tôi vẫn làm việc.' }
        ]
      },
      {
        pattern: '4. Chủ ngữ trong mệnh đề phụ (〜たら / 〜ても / 〜とき / 〜まえに) dùng 「が」',
        meaning: 'Không dùng 「は」 cho chủ ngữ bên trong mệnh đề phụ!',
        explain: '• Giống mệnh đề bổ nghĩa danh từ (Bài 22), chủ ngữ nằm bên trong mệnh đề điều kiện 〜たら, nhượng bộ 〜ても, thời gian 〜とき đều đánh dấu bằng 「が」 (không dùng 「は」).',
        note: 'Ví dụ: ともだちが くる まえに、へやを そうじします / じかんが あったら、いきます.',
        examples: [
          { jp: 'やまださんが きたら、かいぎを はじめましょう。', ro: 'Yamada-san ga kitara, kaigi wo hajimemashou.', vi: 'Khi anh Yamada đến thì chúng ta bắt đầu họp nhé.' }
        ]
      },
      {
        pattern: '5. Tổng kết cặp phó từ đi kèm (もし〜たら / いくら〜ても)',
        meaning: 'Mẹo làm nhanh đề thi JLPT N5 về phó từ tương ứng',
        explain: '• もし → luôn đi cặp với 〜たら (Nếu như...).\n• いくら → luôn đi cặp với 〜ても (Dù ... bao nhiêu đi nữa).\n• Nhắc lại các cặp phó từ toàn khóa N5: あまり/ぜんぜん/なかなか/いちども + Phủ định; たぶん/きっと + 〜とおもいます.',
        note: 'Chúc mừng bạn đã đi trọn vẹn 25 bài Minna no Nihongo Sơ cấp I — hãy làm Đề thi thử 30 câu ở mục "Ôn tập & Đề thi N5" để kiểm tra ngay trình độ N5 của mình nhé!',
        examples: [
          { jp: 'いくら たかくても、ぜひ かいたいです。', ro: 'Ikura takakutemo, zehi kaitai desu.', vi: 'Dù đắt bao nhiêu đi nữa tôi nhất định muốn mua.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'みなさん、これまで いろいろ おせわに なりました。', ro: 'Minasan, kore made iroiro osewa ni narimashita.', vi: 'Mọi người ơi, thời gian qua cảm ơn đã giúp đỡ tôi rất nhiều.' },
      { speaker: 'やまだ', jp: 'とうきょうへ いっても、おげんきで。ひまが あったら、おおさかへも あそびに きて くださいね。', ro: 'Toukyou e ittemo, ogenki de. Hima ga attara, Oosaka e mo asobi ni kite kudasai ne.', vi: 'Dù đi Tokyo cũng hãy giữ gìn sức khỏe nhé. Nếu có thời gian rảnh hãy ghé Osaka chơi nhé!' },
      { speaker: 'ミラー', jp: 'はい、かならず きます。これからも がんばります！', ro: 'Hai, kanarazu kimasu. Korekara mo ganbarimasu!', vi: 'Vâng, tôi nhất định sẽ đến. Từ nay tôi cũng sẽ cố gắng hết sức!' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chia thể điều kiện 〜たら của たかい (đắt → nếu đắt):', jp: '', options: ['たかかったら', 'たかいら', 'たかいたら', 'たかくたら'], answer: 0, explain: 'Quá khứ của たかい là たかかった → thêm ら thành たかかったら.' },
      { type: 'fill', prompt: 'Điền phó từ đi cặp với 〜ても: "Dù đắt bao nhiêu tôi cũng muốn mua."', before: '', after: 'たかくても、かいたいです。', options: ['いくら', 'もし', 'どうして', 'いつ'], answer: 'いくら', explain: 'いくら đi cặp với 〜ても; もし đi cặp với 〜たら.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Sau khi đến sân bay hãy gọi điện cho tôi."', tiles: ['くうこうに', 'ついたら、', 'でんわして', 'ください。'], answer: 'くうこうに ついたら、 でんわして ください。', explain: 'Vたら dùng chỉ hành động sẽ làm ngay sau khi một mốc sự việc xảy ra.' },
      { type: 'mcq', prompt: 'Câu nào có nghĩa "Dù mưa cũng không nghỉ"?', jp: '', options: ['あめでも やすみません。', 'あめだったら やすみません。', 'あめの とき やすみます。', 'あめだから やすみません。'], answer: 0, explain: 'Danh từ + でも = Dù là N.' }
    ],
    listening: [
      { audio: 'くにへ かえったら、にほんごの せんせいに なりたいです。', ro: 'Kuni e kaettara, Nihongo no sensei ni naritai desu.', question: 'Sau khi về nước người nói muốn làm gì?', options: ['Mở nhà hàng Nhật', 'Trở thành giáo viên tiếng Nhật', 'Làm ở công ty Nhật', 'Đi du học tiếp'], answer: 1, vi: 'Sau khi về nước tôi muốn trở thành giáo viên tiếng Nhật.' }
    ],
    speaking: [
      { jp: 'じかんが あったら、にほんへ りょこうしたいです。', ro: 'Jikan ga attara, Nihon e ryokoushitai desu.', vi: 'Nếu có thời gian tôi muốn đi du lịch Nhật Bản.' },
      { jp: 'むずかしくても、まいにち がんばります。', ro: 'Muzukashikutemo, mainichi ganbarimasu.', vi: 'Dù khó tôi vẫn sẽ cố gắng mỗi ngày.' },
      { roleplay: true, aiJp: 'にほんごが じょうずに なったら、なにを したいですか。', aiRo: 'Nihongo ga jouzu ni nattara, nani wo shitai desu ka.', aiVi: 'Nếu tiếng Nhật giỏi lên, bạn muốn làm gì?', hintVi: 'Trả lời mẫu: にほんの かいしゃで はたらきたいです。', jp: 'にほんの かいしゃで はたらきたいです。', ro: 'Nihon no kaisha de hatarakitai desu.', vi: 'Tôi muốn làm việc ở công ty Nhật.' }
    ]
  }
);
