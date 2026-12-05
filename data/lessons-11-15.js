window.MINNA_DATA = window.MINNA_DATA || { lessons: [] };

window.MINNA_DATA.lessons.push(
  {
    id: 11,
    title: 'Lượng từ, Số đếm & Khoảng thời gian',
    jpTitle: 'これ、おねがいします',
    summary: 'Toàn bộ từ vựng & 5 mục giải thích ngữ pháp Bài 11 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'かいぎしつに テーブルが ななつ あります。', ro: 'Kaigishitsu ni teeburu ga nanatsu arimasu.', vi: 'Trong phòng họp có 7 cái bàn.' },
      { jp: 'わたしは にほんに 1ねん います。', ro: 'Watashi wa Nihon ni ichinen imasu.', vi: 'Tôi ở Nhật 1 năm.' }
    ],
    vocab: [
      { kana: 'います (こどもが〜)', kanji: '', ro: 'imasu', vi: 'có (con cái / anh chị em)' },
      { kana: 'います (にほんに〜)', kanji: '', ro: 'imasu', vi: 'ở (tại Nhật Bản trong bao lâu)' },
      { kana: 'かかります', kanji: '', ro: 'kakarimasu', vi: 'mất, tốn (thời gian / tiền bạc)' },
      { kana: 'やすみます (かいしゃを〜)', kanji: '休みます', hv: 'HƯU', ro: 'yasumimasu', vi: 'nghỉ (làm/học — dùng trợ từ を)' },
      { kana: 'ひとつ / ふたつ / みっつ / よっつ / いつつ', kanji: '1つ〜5つ', ro: 'hitotsu / futatsu / mittsu / yottsu / itsutsu', vi: '1 / 2 / 3 / 4 / 5 cái (đếm chung)' },
      { kana: 'むっつ / ななつ / やっつ / ここのつ / とお', kanji: '6つ〜10', ro: 'muttsu / nanatsu / yattsu / kokonotsu / too', vi: '6 / 7 / 8 / 9 / 10 cái (đếm chung)' },
      { kana: 'いくつ', kanji: '', ro: 'ikutsu', vi: 'bao nhiêu cái (cũng dùng hỏi tuổi)' },
      { kana: 'ひとり / ふたり / 〜にん', kanji: '一人 / 二人 / 〜人', hv: 'NHÂN', ro: 'hitori / futari / ~nin', vi: '1 người / 2 người / ~ người (4 người: よにん)' },
      { kana: '〜だい', kanji: '〜台', hv: 'ĐÀI', ro: '~dai', vi: '~ chiếc (máy móc, xe cộ)' },
      { kana: '〜まい', kanji: '〜枚', hv: 'MAI', ro: '~mai', vi: '~ tờ, tấm, chiếc (vật mỏng phẳng)' },
      { kana: '〜かい', kanji: '〜回', hv: 'HỒI', ro: '~kai', vi: '~ lần' },
      { kana: 'りんご / みかん', kanji: '', ro: 'ringo / mikan', vi: 'quả táo / quả quýt' },
      { kana: 'サンドイッチ / カレー[ライス] / アイスクリーム', kanji: '', ro: 'sandoicchi / karee[raisu] / aisukuriimu', vi: 'bánh mì kẹp / cơm cà ri / kem' },
      { kana: 'きって / はがき / ふうとう', kanji: '切手 / 葉書 / 封筒', hv: 'THIẾT THỦ / DIỆP THƯ / PHONG ĐỒNG', ro: 'kitte / hagaki / fuutou', vi: 'tem thư / bưu thiếp / phong bì' },
      { kana: 'そくたつ / かきとめ / エアメール(こうくうびん) / ふなびん', kanji: '速達 / 書留 / 航空便 / 船便', hv: 'TỐC ĐẠT / THƯ LƯU / HÀNG KHÔNG / THUYỀN', ro: 'sokutatsu / kakitome / eameeru / funabin', vi: 'chuyển phát nhanh / thư bảo đảm / đường hàng không / đường biển' },
      { kana: 'りょうしん / きょうだい', kanji: '両親 / 兄弟', hv: 'LƯỠNG THÂN / HUYNH ĐỆ', ro: 'ryoushin / kyoudai', vi: 'bố mẹ / anh chị em' },
      { kana: 'あに / おにいさん', kanji: '兄 / お兄さん', hv: 'HUYNH', ro: 'ani / oniisan', vi: 'anh trai (tôi) / anh trai (người khác)' },
      { kana: 'あね / おねえさん', kanji: '姉 / お姉さん', hv: 'TỶ', ro: 'ane / oneesan', vi: 'chị gái (tôi) / chị gái (người khác)' },
      { kana: 'おとうと / おとうとさん', kanji: '弟', hv: 'ĐỆ', ro: 'otouto / otoutosan', vi: 'em trai (tôi) / em trai (người khác)' },
      { kana: 'いもうと / いもうとさん', kanji: '妹', hv: 'MUỘI', ro: 'imouto / imoutosan', vi: 'em gái (tôi) / em gái (người khác)' },
      { kana: 'がいこく', kanji: '外国', hv: 'NGOẠI QUỐC', ro: 'gaikoku', vi: 'nước ngoài' },
      { kana: '〜じかん / 〜しゅうかん / 〜かげつ / 〜ねん', kanji: '〜時間 / 〜週間 / 〜か月 / 〜年', hv: 'THỜI GIAN / CHU GIAN / NGUYỆT / NIÊN', ro: '~jikan / ~shuukan / ~kagetsu / ~nen', vi: '~ tiếng / ~ tuần / ~ tháng / ~ năm' },
      { kana: '〜ぐらい / どのくらい', kanji: '', ro: '~gurai / donokurai', vi: 'khoảng ~ / khoảng bao lâu (bao nhiêu)' },
      { kana: 'ぜんぶで / みんな / 〜だけ', kanji: '全部で', hv: 'TOÀN BỘ', ro: 'zenbu de / minna / ~dake', vi: 'tổng cộng / tất cả / chỉ ~' },
      { kana: 'いらっしゃいませ', kanji: '', ro: 'irasshaimase', vi: 'xin kính chào quý khách!', cat: 'kaiwa' },
      { kana: 'いい [お]てんきですね', kanji: 'いいお天気ですね', hv: 'THIÊN KHÍ', ro: 'ii otenki desu ne', vi: 'trời đẹp quá nhỉ!', cat: 'kaiwa' },
      { kana: 'おでかけですか / ちょっと 〜まで', kanji: 'お出かけですか', hv: 'XUẤT', ro: 'odekake desu ka / chotto ~made', vi: 'anh/chị đi đâu thế? / tôi ra ~ một chút', cat: 'kaiwa' },
      { kana: 'いって いらっしゃい / いって まいります', kanji: '行っていらっしゃい / 行ってまいります', hv: 'HÀNH', ro: 'itte irasshai / itte mairimasu', vi: 'anh/chị đi nhé (người ở nhà) / tôi đi đây (người ra đi)', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. Vị trí và cách dùng Lượng từ (Trợ từ số đếm)',
        meaning: 'Đặt lượng từ ngay trước động từ, KHÔNG kèm trợ từ',
        explain: '• Lượng từ thường đứng ngay trước động từ (hoặc ngay sau tân ngữ/chủ ngữ đã có trợ từ を/が) và KHÔNG thêm trợ từ の hay を sau lượng từ.\n• Lưu ý các hậu tố đếm: 〜つ (vật chung 1–10), 〜にん (người: ひとり, ふたり, よにん), 〜だい (máy móc/xe), 〜まい (vật mỏng), 〜かい (số lần).',
        note: 'Sai phổ biến: りんごを よっつの かいました (SAI) → りんごを よっつ かいました (ĐÚNG).',
        examples: [
          { jp: 'りんごを よっつ かいました。', ro: 'Ringo wo yottsu kaimashita.', vi: 'Tôi đã mua 4 quả táo.' },
          { jp: 'がいこくじんの がくせいが ふたり います。', ro: 'Gaikokujin no gakusei ga futari imasu.', vi: 'Có 2 sinh viên người nước ngoài.' }
        ]
      },
      {
        pattern: '2. Câu hỏi số lượng: いくつ / なん〜 / どのくらい',
        meaning: 'Bao nhiêu cái / Bao nhiêu [đơn vị] / Mất bao lâu?',
        explain: '• 「いくつ」: hỏi đồ vật đếm bằng 〜つ.\n• 「なん + [hậu tố đếm]」: なんにん (mấy người), なんだい (mấy chiếc), なんまい (mấy tờ), なんかい (mấy lần).\n• 「どのくらい」: hỏi độ dài khoảng thời gian hoặc tổng chi phí.',
        note: 'Khoảng thời gian thêm 「ぐらい」 ở sau để nói "khoảng..." (ví dụ: 30ぷんぐらい).',
        examples: [
          { jp: 'みかんを いくつ かいましたか。― やっつ かいました。', ro: 'Mikan wo ikutsu kaimashita ka. — Yattsu kaimashita.', vi: 'Bạn đã mua mấy quả quýt? — Tôi mua 8 quả.' },
          { jp: 'どのくらい にほんごを べんきょうしましたか。― 3かげつ べんきょうしました。', ro: 'Donokurai Nihongo wo benkyoushimashita ka. — Sankagetsu benkyoushimashita.', vi: 'Bạn đã học tiếng Nhật bao lâu rồi? — Tôi đã học 3 tháng.' }
        ]
      },
      {
        pattern: '3. Khoảng thời gian + V / かかります',
        meaning: 'Làm V trong [khoảng thời gian] / Mất [bao nhiêu thời gian/tiền]',
        explain: '• Khoảng thời gian (1じかん, 2しゅうかん, 3かげつ, 1ねん) KHÔNG dùng trợ từ 「に」!\n• Động từ 「かかります」 dùng cho cả thời gian lẫn chi phí (tốn bao nhiêu phút / bao nhiêu yên).',
        note: 'Phân biệt: 「7じに おきます」(mốc thời gian → có に) vs 「7じかん ねます」(khoảng thời gian → KHÔNG có に).',
        examples: [
          { jp: 'くにで 2かげつ にほんごを べんきょうしました。', ro: 'Kuni de nikagetsu Nihongo wo benkyoushimashita.', vi: 'Ở quê nhà tôi đã học tiếng Nhật 2 tháng.' },
          { jp: 'おおさかから とうきょうまで しんかんせんで 2じかんはん かかります。', ro: 'Oosaka kara Toukyou made shinkansen de nijikan han kakarimasu.', vi: 'Từ Osaka đến Tokyo đi tàu Shinkansen mất 2 tiếng rưỡi.' }
        ]
      },
      {
        pattern: '4. [Khoảng thời gian] に [Số lần] V',
        meaning: 'Tần suất làm việc gì đó trong 1 đơn vị thời gian',
        explain: '• Dùng trợ từ 「に」 sau đơn vị thời gian (1にち, 1しゅうかん, 1かげつ, 1ねん) rồi đến số lần (〜かい) + động từ.',
        note: 'Ví dụ: 1かげつに 2かい えいがを みます (Một tháng xem phim 2 lần).',
        examples: [
          { jp: '1かげつに 2かい えいがを みます。', ro: 'Ikkagetsu ni nikai eiga wo mimasu.', vi: 'Một tháng tôi xem phim 2 lần.' }
        ]
      },
      {
        pattern: '5. [Lượng từ / Danh từ] + だけ',
        meaning: 'Chỉ ... (giới hạn số lượng/phạm vi)',
        explain: '• 「だけ」 gắn sau lượng từ hoặc danh từ để giới hạn chỉ có bấy nhiêu thôi (không hơn).',
        note: 'Khi đứng với trợ từ が hoặc を thì だけ thường thay thế cho が/を.',
        examples: [
          { jp: 'パワーでんきに がいこくじんの しゃいんが ひとりだけ います。', ro: 'Pawaa Denki ni gaikokujin no shain ga hitori dake imasu.', vi: 'Ở công ty Điện Power chỉ có duy nhất 1 nhân viên người nước ngoài.' },
          { jp: 'やすみは にちようびだけです。', ro: 'Yasumi wa nichiyoubi dake desu.', vi: 'Ngày nghỉ chỉ có mỗi Chủ Nhật thôi.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'ミラー', jp: 'すみません、この にもつを オーストラリアまで おねがいします。', ro: 'Sumimasen, kono nimotsu wo Oosutoraria made onegaishimasu.', vi: 'Xin lỗi, cho tôi gửi kiện hàng này đi Úc ạ.' },
      { speaker: 'ゆうびんきょくいん', jp: 'ふなびんですか、こうくうびんですか。', ro: 'Funabin desu ka, koukuubin desu ka.', vi: 'Anh gửi đường biển hay đường hàng không ạ?' },
      { speaker: 'ミラー', jp: 'こうくうびんは いくらですか。どのくらい かかりますか。', ro: 'Koukuubin wa ikura desu ka. Donokurai kakarimasu ka.', vi: 'Đường hàng không hết bao nhiêu và mất bao lâu ạ?' },
      { speaker: 'ゆうびんきょくいん', jp: '2,000えんで、1しゅうかんぐらい かかります。', ro: 'Nisen-en de, isshuukan gurai kakarimasu.', vi: '2.000 yên và mất khoảng 1 tuần ạ.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Đơn vị đếm giấy, vé, áo sơ mi, tem thư là gì?', jp: '', options: ['〜まい (枚)', '〜だい (台)', '〜にん (人)', '〜かい (回)'], answer: 0, explain: '〜まい dùng đếm các vật mỏng phẳng.' },
      { type: 'fill', prompt: 'Điền trợ từ chỉ tần suất: "Một tuần tôi học tiếng Nhật 5 lần."', before: '1しゅうかん', after: '5かい にほんごを べんきょうします。', options: ['に', 'で', 'を', 'から'], answer: 'に', explain: '[Khoảng thời gian] に [Số lần] V.' },
      { type: 'mcq', prompt: 'Câu nào ĐÚNG ngữ pháp về khoảng thời gian?', jp: '', options: ['まいにち 2じかん べんきょうします。', 'まいにち 2じかんに べんきょうします。', 'まいにち 2じ べんきょうします。', 'まいにち 2じかんを べんきょうします。'], answer: 0, explain: 'Khoảng thời gian (2じかん) không thêm trợ từ に.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Từ đây đến nhà ga mất 15 phút."', tiles: ['ここから', 'えきまで', '15ふん', 'かかります。'], answer: 'ここから えきまで 15ふん かかります。', explain: 'Từ A đến B + thời gian + かかります.' }
    ],
    listening: [
      { audio: 'わたしの かぞくは よにんです。りょうしんと あねと わたしです。', ro: 'Watashi no kazoku wa yonin desu. Ryoushin to ane to watashi desu.', question: 'Gia đình người nói có mấy người?', options: ['3 người', '4 người', '5 người', '2 người'], answer: 1, vi: 'Gia đình tôi có 4 người: bố mẹ, chị gái và tôi.' }
    ],
    speaking: [
      { jp: 'りんごを みっつ ください。', ro: 'Ringo wo mittsu kudasai.', vi: 'Cho tôi 3 quả táo.' },
      { jp: 'うちから がっこうまで 20ぷん かかります。', ro: 'Uchi kara gakkou made nijuppun kakarimasu.', vi: 'Từ nhà đến trường mất 20 phút.' },
      { roleplay: true, aiJp: 'ごかぞくは なんにんですか。', aiRo: 'Gokazoku wa nannin desu ka.', aiVi: 'Gia đình bạn có mấy người?', hintVi: 'Trả lời mẫu: よにんです。 (4 người)', jp: 'よにんです。', ro: 'Yonin desu.', vi: 'Có 4 người ạ.' }
    ]
  },

  {
    id: 12,
    title: 'Quá khứ Tính từ & Câu So sánh',
    jpTitle: 'おまつりはどうでしたか',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 12 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'きのうは あめでした。', ro: 'Kinou wa ame deshita.', vi: 'Hôm qua trời đã mưa.' },
      { jp: 'きのうは さむかったです。', ro: 'Kinou wa samukatta desu.', vi: 'Hôm qua trời đã lạnh.' },
      { jp: 'ほっかいどうは きゅうしゅうより おおきいです。', ro: 'Hokkaidou wa Kyuushuu yori ookii desu.', vi: 'Hokkaido lớn hơn Kyushu.' },
      { jp: 'わたしは 1ねんで なつが いちばん すきです。', ro: 'Watashi wa ichinen de natsu ga ichiban suki desu.', vi: 'Trong một năm tôi thích mùa hè nhất.' }
    ],
    vocab: [
      { kana: 'かんたん[な]', kanji: '簡単', hv: 'GIẢN ĐƠN', ro: 'kantan', vi: 'đơn giản, dễ' },
      { kana: 'ちかい / とおい', kanji: '近い / 遠い', hv: 'CẬN / VIỄN', ro: 'chikai / tooi', vi: 'gần / xa' },
      { kana: 'はやい / おそい', kanji: '速い・早い / 遅い', hv: 'TỐC・TẢO / TRÌ', ro: 'hayai / osoi', vi: 'nhanh, sớm / chậm, muộn' },
      { kana: 'おおい / すくない', kanji: '多い / 少ない', hv: 'ĐA / THIỂU', ro: 'ooi / sukunai', vi: 'nhiều (người/vật) / ít' },
      { kana: 'あたたかい / すずしい', kanji: '暖かい / 涼しい', hv: 'NOÃN / LƯƠNG', ro: 'atatakai / suzushii', vi: 'ấm áp / mát mẻ' },
      { kana: 'あまい / からい', kanji: '甘い / 辛い', hv: 'CAM / TÂN', ro: 'amai / karai', vi: 'ngọt / cay' },
      { kana: 'おもい / かるい', kanji: '重い / 軽い', hv: 'TRỌNG / KHINH', ro: 'omoi / karui', vi: 'nặng / nhẹ' },
      { kana: 'いい (コーヒーが〜)', kanji: '', ro: 'ii', vi: 'thích, chọn (cà phê)' },
      { kana: 'きせつ', kanji: '季節', hv: 'QUÝ TIẾT', ro: 'kisetsu', vi: 'mùa' },
      { kana: 'はる / なつ / あき / ふゆ', kanji: '春 / 夏 / 秋 / 冬', hv: 'XUÂN / HẠ / THU / ĐÔNG', ro: 'haru / natsu / aki / fuyu', vi: 'mùa xuân / mùa hạ / mùa thu / mùa đông' },
      { kana: 'てんき', kanji: '天気', hv: 'THIÊN KHÍ', ro: 'tenki', vi: 'thời tiết' },
      { kana: 'あめ / ゆき / くもり', kanji: '雨 / 雪 / 曇り', hv: 'VŨ / TUYẾT / ĐÀM', ro: 'ame / yuki / kumori', vi: 'mưa / tuyết / nhiều mây' },
      { kana: 'ホテル / くうこう', kanji: '空港', hv: 'KHÔNG CẢNG', ro: 'hoteru / kuukou', vi: 'khách sạn / sân bay' },
      { kana: 'うみ / せかい', kanji: '海 / 世界', hv: 'HẢI / THẾ GIỚI', ro: 'umi / sekai', vi: 'biển / thế giới' },
      { kana: 'パーティー / [お]まつり', kanji: 'お祭り', hv: 'TẾ', ro: 'paatii / omatsuri', vi: 'bữa tiệc / lễ hội' },
      { kana: 'すきやき / さしみ / [お]すし / てんぷら', kanji: '', ro: 'sukiyaki / sashimi / osushi / tenpura', vi: 'lẩu sukiyaki / sashimi / sushi / tempura' },
      { kana: 'いけばな / もみじ', kanji: '生け花 / 紅葉', hv: 'SINH HOA / HỒNG DIỆP', ro: 'ikebana / momiji', vi: 'nghệ thuật cắm hoa / lá đỏ mùa thu' },
      { kana: 'どちら / どちらも', kanji: '', ro: 'dochira / dochira mo', vi: 'cái nào (trong 2 cái) / cả hai đều...' },
      { kana: 'ずっと / はじめて', kanji: '初めて', hv: 'SƠ', ro: 'zutto / hajimete', vi: 'hơn hẳn, suốt / lần đầu tiên' },
      { kana: 'ただいま / おかえりなさい', kanji: 'お帰りなさい', hv: 'QUY', ro: 'tadaima / okaerinasai', vi: 'tôi đã về rồi đây / mừng anh/chị đã về', cat: 'kaiwa' },
      { kana: 'すごいですね / でも / つかれました', kanji: '疲れました', hv: 'BÌ', ro: 'sugoi desu ne / demo / tsukaremashita', vi: 'ghê quá / nhưng / tôi mệt rồi', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. Thì quá khứ của Danh từ & Tính từ đuôi な',
        meaning: 'Đã là ... / Đã không phải là ...',
        explain: '• Khẳng định quá khứ: 「〜でした」 (ví dụ: きのうは あめでした / しずかでした).\n• Phủ định quá khứ: 「〜じゃ ありませんでした」 (hoặc では ありませんでした).',
        note: 'Danh từ và Tính từ đuôi な chia hoàn toàn giống hệt nhau ở cả 4 thì!',
        examples: [
          { jp: 'きのうは あめでした。', ro: 'Kinou wa ame deshita.', vi: 'Hôm qua trời đã mưa.' },
          { jp: 'きのうの しけんは かんたんじゃ ありませんでした。', ro: 'Kinou no shiken wa kantan ja arimasen deshita.', vi: 'Bài thi hôm qua đã không đơn giản.' }
        ]
      },
      {
        pattern: '2. Thì quá khứ của Tính từ đuôi い',
        meaning: 'Đã [tính từ] / Đã không [tính từ]',
        explain: '• Khẳng định quá khứ: bỏ 「い」 → 「かったです」 (あつい → あつかったです).\n• Phủ định quá khứ: bỏ 「い」 → 「くなかったです」 (あつい → あつくなかったです).\n• Ngoại lệ 「いい」: quá khứ là 「よかったです」 / 「よくなかったです」!',
        note: 'Tuyệt đối KHÔNG nói 「さむいでした」 (sai!) mà phải là 「さむかったです」.',
        examples: [
          { jp: 'きのうは さむかったです。', ro: 'Kinou wa samukatta desu.', vi: 'Hôm qua trời đã lạnh.' },
          { jp: 'りょこうは とても たのしかったです。/ てんきは よくなかったです。', ro: 'Ryokou wa totemo tanoshikatta desu. / Tenki wa yokunakatta desu.', vi: 'Chuyến du lịch đã rất vui. / Thời tiết đã không tốt.' }
        ]
      },
      {
        pattern: '3. N1 は N2 より A です (So sánh hơn)',
        meaning: 'N1 [tính từ] hơn N2',
        explain: '• So sánh mức độ tính chất A giữa N1 và N2. Trợ từ 「より」 đặt sau đối tượng làm mốc so sánh N2.\n• Có thể thêm phó từ 「ずっと」 trước tính từ để nhấn mạnh "hơn hẳn".',
        note: 'Ví dụ: この くるまは あの くるまより ずっと はやいです.',
        examples: [
          { jp: 'この くるまは あの くるまより おおきいです。', ro: 'Kono kuruma wa ano kuruma yori ookii desu.', vi: 'Chiếc xe này to hơn chiếc xe kia.' }
        ]
      },
      {
        pattern: '4. N1 と N2 と どちらが A ですか → N1/N2 の ほうが A です',
        meaning: 'Giữa N1 và N2 thì cái nào A hơn? → N1/N2 hơn',
        explain: '• Dùng để hỏi so sánh giữa HAI đối tượng (luôn dùng 「どちら」, kể cả cho người, vật, địa điểm hay thời gian).\n• Trả lời: 「[Chọn] の ほうが A です」. Nếu cả hai bằng nhau dùng 「どちらも A です」.',
        note: 'Nhớ đủ hai chữ と: 「N1 と N2 と どちらが〜」.',
        examples: [
          { jp: 'サッカーと やきゅうと どちらが おもしろいですか。― サッカーの ほうが おもしろいです。', ro: 'Sakkaa to yakyuu to dochira ga omoshiroi desu ka. — Sakkaa no hou ga omoshiroi desu.', vi: 'Bóng đá và bóng chày môn nào thú vị hơn? — Bóng đá thú vị hơn.' }
        ]
      },
      {
        pattern: '5. N1 [Phạm vi] で [Từ để hỏi] が いちばん A ですか',
        meaning: 'Trong phạm vi N1, cái gì / ai / nơi nào / khi nào A nhất?',
        explain: '• So sánh nhất trong nhóm từ 3 đối tượng trở lên.\n• Chọn từ để hỏi đúng với phạm vi N1: なに (vật/món ăn), だれ (người), どこ (địa điểm), いつ (thời gian/mùa).',
        note: 'Trợ từ sau phạm vi so sánh nhất luôn là 「で」 (ví dụ: 1ねんで, クラスで, にほんりょうりで).',
        examples: [
          { jp: 'にほんりょうりで なにが いちばん おいしいですか。― てんぷらが いちばん おいしいです。', ro: 'Nihon ryouri de nani ga ichiban oishii desu ka. — Tenpura ga ichiban oishii desu.', vi: 'Trong các món ăn Nhật món nào ngon nhất? — Tempura ngon nhất.' }
        ]
      },
      {
        pattern: '6. Lược bỏ danh từ sau tính từ / Sử dụng 「でも」',
        meaning: 'Thay thế & đối lập giữa hai câu độc lập',
        explain: '• 「でも」 đặt ở đầu câu thứ 2 để nối ý đối lập ("Nhưng mà..."), thân mật và tự nhiên hơn 「〜が、〜」 trong hội thoại.\n• Chú ý 「おおい」(nhiều) và 「すくない」(ít) KHÔNG đứng trực tiếp trước danh từ (không nói おおい ひと mà nói ひとが おおいです).',
        note: 'Cực kỳ lưu ý: 「ひとが おおいです」(đúng) vs 「おおい ひと」(sai trong ngữ pháp cơ bản!).',
        examples: [
          { jp: 'おまつりは とても にぎやかでした。でも、あつかったです。', ro: 'Omatsuri wa totemo nigiyaka deshita. Demo, atsukatta desu.', vi: 'Lễ hội đã rất náo nhiệt. Nhưng trời nóng quá.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'さとう', jp: 'ミラーさん、ぎおんまつりは どうでしたか。', ro: 'Miraa-san, Gion Matsuri wa dou deshita ka.', vi: 'Anh Miller, lễ hội Gion thế nào?' },
      { speaker: 'ミラー', jp: 'とても にぎやかでした。でも、あつかったです。', ro: 'Totemo nigiyaka deshita. Demo, atsukatta desu.', vi: 'Rất náo nhiệt. Nhưng trời nóng lắm.' },
      { speaker: 'さとう', jp: 'きょうとと おおさかと どちらが あついですか。', ro: 'Kyouto to Oosaka to dochira ga atsui desu ka.', vi: 'Kyoto và Osaka nơi nào nóng hơn?' },
      { speaker: 'ミラー', jp: 'きょうとの ほうが ずっと あついですよ。', ro: 'Kyouto no hou ga zutto atsui desu yo.', vi: 'Kyoto nóng hơn hẳn đấy.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chia quá khứ của おいしい (ngon → đã ngon):', jp: '', options: ['おいしかったです', 'おいしいでした', 'おいしくなかったです', 'おいしいかったです'], answer: 0, explain: 'Tính từ đuôi い bỏ い thêm かったです.' },
      { type: 'fill', prompt: 'Hoàn thành câu so sánh: "Xe máy nhanh hơn xe đạp."', before: 'バイクは じてんしゃ', after: 'はやいです。', options: ['より', 'から', 'まで', 'のほう'], answer: 'より', explain: 'N1 は N2 より A です.' },
      { type: 'order', prompt: 'Sắp xếp câu so sánh nhất: "Trong gia đình ai cao nhất?"', tiles: ['かぞくで', 'だれが', 'いちばん', 'せが たかいですか。'], answer: 'かぞくで だれが いちばん せが たかいですか。', explain: '[Phạm vi] で + Từ để hỏi が + いちばん + Tính từ.' }
    ],
    listening: [
      { audio: 'きのうは あめでした。とても さむかったです。', ro: 'Kinou wa ame deshita. Totemo samukatta desu.', question: 'Thời tiết hôm qua thế nào?', options: ['Nắng và nóng', 'Mưa và rất lạnh', 'Mát mẻ', 'Có tuyết'], answer: 1, vi: 'Hôm qua trời mưa. Đã rất lạnh.' }
    ],
    speaking: [
      { jp: 'きのうの えいがは とても おもしろかったです。', ro: 'Kinou no eiga wa totemo omoshirokatta desu.', vi: 'Bộ phim hôm qua rất thú vị.' },
      { jp: 'にほんりょうりで すしが いちばん すきです。', ro: 'Nihon ryouri de sushi ga ichiban suki desu.', vi: 'Trong các món Nhật tôi thích sushi nhất.' },
      { roleplay: true, aiJp: 'きせつで いつが いちばん すきですか。', aiRo: 'Kisetsu de itsu ga ichiban suki desu ka.', aiVi: 'Trong các mùa bạn thích mùa nào nhất?', hintVi: 'Trả lời mẫu: あきが いちばん すきです。 (Tôi thích mùa thu nhất.)', jp: 'あきが いちばん すきです。', ro: 'Aki ga ichiban suki desu.', vi: 'Tôi thích mùa thu nhất.' }
    ]
  },

  {
    id: 13,
    title: 'Mong muốn & Mục đích — ほしい・Vたい・に いきます',
    jpTitle: 'べつべつにおねがいします',
    summary: 'Toàn bộ từ vựng & 5 mục giải thích ngữ pháp Bài 13 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'わたしは くるまが ほしいです。', ro: 'Watashi wa kuruma ga hoshii desu.', vi: 'Tôi muốn có ô tô.' },
      { jp: 'わたしは すしを たべたいです。', ro: 'Watashi wa sushi wo tabetai desu.', vi: 'Tôi muốn ăn sushi.' },
      { jp: 'わたしは フランスへ りょうりの べんきょうに いきます。', ro: 'Watashi wa Furansu e ryouri no benkyou ni ikimasu.', vi: 'Tôi đi Pháp để học nấu ăn.' }
    ],
    vocab: [
      { kana: 'あそびます', kanji: '遊びます', hv: 'DU', ro: 'asobimasu', vi: 'chơi' },
      { kana: 'およぎます', kanji: '泳ぎます', hv: 'VỊNH', ro: 'oyogimasu', vi: 'bơi' },
      { kana: 'むかえます', kanji: '迎えます', hv: 'NGHÊNH', ro: 'mukaemasu', vi: 'đón' },
      { kana: 'つかれます', kanji: '疲れます', hv: 'BÌ', ro: 'tsukaremasu', vi: 'mệt mỏi' },
      { kana: 'だします (てがみを〜)', kanji: '出します', hv: 'XUẤT', ro: 'dashimasu', vi: 'gửi (thư)' },
      { kana: 'はいります (きっさてんに〜)', kanji: '入ります', hv: 'NHẬP', ro: 'hairimasu', vi: 'vào (quán cà phê — dùng に)' },
      { kana: 'でます (きっさてんを〜)', kanji: '出ます', hv: 'XUẤT', ro: 'demasu', vi: 'ra khỏi (quán cà phê — dùng を)' },
      { kana: 'けっこんします', kanji: '結婚します', hv: 'KẾT HÔN', ro: 'kekkonshimasu', vi: 'kết hôn' },
      { kana: 'かいものします', kanji: '買い物します', hv: 'MẠI VẬT', ro: 'kaimonoshimasu', vi: 'mua sắm' },
      { kana: 'しょくじします', kanji: '食事します', hv: 'THỰC SỰ', ro: 'shokujishimasu', vi: 'dùng bữa, ăn cơm' },
      { kana: 'さんぽします (こうえんを〜)', kanji: '散歩します', hv: 'TẢN BỘ', ro: 'sanposhimasu', vi: 'đi dạo (trong công viên — dùng を)' },
      { kana: 'たいへん[な]', kanji: '大変', hv: 'ĐẠI BIẾN', ro: 'taihen', vi: 'vất vả, khó khăn' },
      { kana: 'ほしい', kanji: '欲しい', hv: 'DỤC', ro: 'hoshii', vi: 'muốn có (đồ vật)' },
      { kana: 'さびしい', kanji: '寂しい', hv: 'TỊCH', ro: 'sabishii', vi: 'buồn, cô đơn' },
      { kana: 'ひろい / せまい', kanji: '広い / 狭い', hv: 'QUẢNG / HIỆP', ro: 'hiroi / semai', vi: 'rộng / hẹp' },
      { kana: 'しやくしょ / プール / かわ', kanji: '市役所 / 川', hv: 'THỊ DỊCH SỞ / XUYÊN', ro: 'shiyakusho / puuru / kawa', vi: 'tòa thị chính / bể bơi / con sông' },
      { kana: 'けいざい / びじゅつ / つり / スキー', kanji: '経済 / 美術 / 釣り', hv: 'KINH TẾ / MỸ THUẬT / ĐIẾU', ro: 'keizai / bijutsu / tsuri / sukii', vi: 'kinh tế / mỹ thuật / câu cá / trượt tuyết' },
      { kana: 'かいぎ / とうろく', kanji: '会議 / 登録', hv: 'HỘI NGHỊ / ĐĂNG LỤC', ro: 'kaigi / touroku', vi: 'cuộc họp / đăng ký' },
      { kana: 'しゅうまつ / 〜ごろ', kanji: '週末', hv: 'CHU MẠT', ro: 'shuumatsu / ~goro', vi: 'cuối tuần / khoảng ~ (dùng cho mốc thời gian)' },
      { kana: 'なにか / どこか', kanji: '何か / どこか', ro: 'nanika / dokoka', vi: 'cái gì đó / đâu đó' },
      { kana: 'おなかが すきました / いっぱいです', kanji: '', ro: 'onaka ga sukimashita / ippai desu', vi: 'đói bụng rồi / no bụng rồi', cat: 'kaiwa' },
      { kana: 'のどが かわきました / そうですね', kanji: '', ro: 'nodo ga kawakimashita / sou desu ne', vi: 'khát nước rồi / ừ nhỉ, đúng rồi đấy', cat: 'kaiwa' },
      { kana: 'そう しましょう', kanji: '', ro: 'sou shimashou', vi: 'chúng ta làm như vậy đi!', cat: 'kaiwa' },
      { kana: 'ごちゅうもんは？ / ていしょく / ぎゅうどん', kanji: 'ご注文は / 定食 / 牛丼', hv: 'CHÚ VĂN / ĐỊNH THỰC / NGƯU', ro: 'gochuumon wa / teishoku / gyuudon', vi: 'quý khách gọi món gì ạ? / suất cơm phần / cơm thịt bò', cat: 'kaiwa' },
      { kana: '[しょうしょう] おまち ください / べつべつに', kanji: '少々お待ちください / 別々に', hv: 'THIỂU THIỂU ĐÃI / BIỆT BIỆT', ro: 'shoushou omachi kudasai / betsubetsu ni', vi: 'xin vui lòng đợi một chút / trả tiền riêng từng người', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. N が ほしいです (Muốn có đồ vật)',
        meaning: 'Tôi muốn có N',
        explain: '• Biểu thị mong muốn sở hữu một sự vật (hay con người như bạn bè, con cái). Đối tượng đánh dấu bằng trợ từ 「が」.\n• 「ほしい」 là tính từ đuôi い nên chia phủ định/quá khứ như Aい: ほしくないです / ほしかったです / ほしくなかったです.',
        note: 'Chỉ dùng cho mong muốn của NGƯỜI NÓI (ngôi 1) hoặc hỏi người nghe (ngôi 2), không dùng trực tiếp cho ngôi thứ 3.',
        examples: [
          { jp: 'わたしは ともだちが ほしいです。', ro: 'Watashi wa tomodachi ga hoshii desu.', vi: 'Tôi muốn có bạn bè.' },
          { jp: 'いま なにが いちばん ほしいですか。― くるまが ほしいです。', ro: 'Ima nani ga ichiban hoshii desu ka. — Kuruma ga hoshii desu.', vi: 'Bây giờ bạn muốn có gì nhất? — Tôi muốn có ô tô.' }
        ]
      },
      {
        pattern: '2. V(bỏ ます) たいです (Muốn làm hành động)',
        meaning: 'Tôi muốn làm V',
        explain: '• Bỏ 「ます」 của động từ rồi thêm 「たいです」.\n• Trợ từ 「を」 có thể đổi sang 「が」 (các trợ từ khác như へ, に, で giữ nguyên!).\n• Vたい chia giống hệt tính từ đuôi い: Vたくないです / Vたかったです / Vたくなかったです.',
        note: 'KHÔNG dùng 「〜たいですか」 hay 「〜がほしいですか」 để mời người trên uống trà/ăn (hãy dùng 「〜は いかがですか」 cho lịch sự!).',
        examples: [
          { jp: 'わたしは おきなわへ いきたいです。', ro: 'Watashi wa Okinawa e ikitai desu.', vi: 'Tôi muốn đi Okinawa.' },
          { jp: 'おなかが いたいですから、なにも たべたくないです。', ro: 'Onaka ga itai desu kara, nani mo tabetakunai desu.', vi: 'Vì đau bụng nên tôi không muốn ăn gì cả.' }
        ]
      },
      {
        pattern: '3. N(Địa điểm) へ [V(bỏ ます) / N] に いきます / きます / かえります',
        meaning: 'Đi / Đến / Về đâu đó ĐỂ làm gì',
        explain: '• Biểu thị mục đích của sự di chuyển. Trước trợ từ 「に」 có thể là:\n  (a) Động từ bỏ ます (tân ngữ của động từ đó vẫn giữ trợ từ を/に).\n  (b) Danh từ mang ý nghĩa hành động (かいもの, べんきょう, さんぽ, つり, コンサート).',
        note: 'Ví dụ: こうべへ インドりょうりを たべに いきます (Đi Kobe để ăn món Ấn Độ).',
        examples: [
          { jp: 'こうべへ かいものに いきます。', ro: 'Koube e kaimono ni ikimasu.', vi: 'Tôi đi Kobe để mua sắm.' },
          { jp: 'にほんへ びじゅつの べんきょうに きました。', ro: 'Nihon e bijutsu no benkyou ni kimashita.', vi: 'Tôi đã đến Nhật để học mỹ thuật.' }
        ]
      },
      {
        pattern: '4. N に はいります / N を でます / N を さんぽします',
        meaning: 'Trợ từ đặc biệt của các động từ di chuyển không gian',
        explain: '• 「はいります」(vào): dùng 「に」 (きっさてんに はいります).\n• 「でます」(ra khỏi): dùng 「を」 (きっさてんを でます).\n• 「さんぽします」(đi dạo xuyên qua không gian): dùng 「を」 (こうえんを さんぽします).',
        note: 'Rất hay bị bẫy chọn で thay vì を ở câu こうえんを さんぽします!',
        examples: [
          { jp: 'まいあさ こうえんを さんぽします。', ro: 'Maiasa kouen wo sanposhimasu.', vi: 'Mỗi sáng tôi đi dạo trong công viên.' }
        ]
      },
      {
        pattern: '5. どこか / なにか (Đâu đó / Cái gì đó)',
        meaning: 'Bất định từ dùng trong câu khẳng định & câu hỏi',
        explain: '• 「どこか」= một nơi nào đó; 「なにか」= một cái gì đó.\n• Trợ từ 「へ」 và 「を」 đứng sau どこか/なにか thường được LƯỢC BỎ.',
        note: 'Ví dụ: ふゆやすみは どこか[へ] いきましたか (Kỳ nghỉ đông bạn có đi đâu đó không?) / なにか[を] たべたいです (Tôi muốn ăn cái gì đó).',
        examples: [
          { jp: 'のどが かわきましたから、なにか のみたいです。', ro: 'Nodo ga kawakimashita kara, nanika nomitai desu.', vi: 'Vì khát nước nên tôi muốn uống cái gì đó.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'やまだ', jp: 'もう 12じですね。ひるごはんを たべに いきませんか。', ro: 'Mou juuniji desu ne. Hirugohan wo tabe ni ikimasen ka.', vi: 'Đã 12 giờ rồi nhỉ. Đi ăn trưa không anh?' },
      { speaker: 'ミラー', jp: 'ええ、いいですね。おなかが すきました。', ro: 'Ee, ii desu ne. Onaka ga sukimashita.', vi: 'Vâng, hay đấy. Tôi đói bụng rồi.' },
      { speaker: 'やまだ', jp: 'なにが たべたいですか。', ro: 'Nani ga tabetai desu ka.', vi: 'Anh muốn ăn gì?' },
      { speaker: 'ミラー', jp: 'てんぷらが たべたいです。', ro: 'Tenpura ga tabetai desu.', vi: 'Tôi muốn ăn Tempura.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Chia "Tôi muốn uống nước" đúng chuẩn:', jp: '', options: ['みずが のみたいです。', 'みずが のむたいです。', 'みずを のんでたいです。', 'みずが ほしいです。'], answer: 0, explain: 'のみます bỏ ます + たいです → のみたいです.' },
      { type: 'fill', prompt: 'Điền trợ từ chỉ mục đích: "Tôi đi thư viện để mượn sách."', before: 'としょかんへ ほんを かり', after: 'いきます。', options: ['に', 'で', 'を', 'へ'], answer: 'に', explain: 'Động từ bỏ ます + に + いきます (đi để làm gì).' },
      { type: 'fill', prompt: 'Điền trợ từ đúng với động từ さんぽします:', before: 'まいあさ こうえん', after: 'さんぽします。', options: ['を', 'に', 'へ', 'と'], answer: 'を', explain: 'さんぽします (đi dạo qua một không gian) dùng trợ từ を.' },
      { type: 'order', prompt: 'Sắp xếp câu: "Tôi muốn có nhiều thời gian."', tiles: ['たくさん', 'じかんが', 'ほしいです。'], answer: 'たくさん じかんが ほしいです。', explain: 'N が ほしいです.' }
    ],
    listening: [
      { audio: 'しゅうまつ きょうとへ しゃしんを とりに いきます。', ro: 'Shuumatsu Kyouto e shashin wo tori ni ikimasu.', question: 'Cuối tuần người nói đi Kyoto để làm gì?', options: ['Mua sắm', 'Chụp ảnh', 'Gặp bạn', 'Ăn món Nhật'], answer: 1, vi: 'Cuối tuần tôi đi Kyoto để chụp ảnh.' }
    ],
    speaking: [
      { jp: 'わたしは にほんへ いきたいです。', ro: 'Watashi wa Nihon e ikitai desu.', vi: 'Tôi muốn đi Nhật.' },
      { jp: 'あした スーパーへ かいものに いきます。', ro: 'Ashita suupaa e kaimono ni ikimasu.', vi: 'Ngày mai tôi đi siêu thị để mua sắm.' },
      { roleplay: true, aiJp: 'いま いちばん なにが ほしいですか。', aiRo: 'Ima ichiban nani ga hoshii desu ka.', aiVi: 'Bây giờ bạn muốn có gì nhất?', hintVi: 'Trả lời mẫu: おかねが ほしいです。 (hoặc じかんが ほしいです。)', jp: 'おかねが ほしいです。', ro: 'Okane ga hoshii desu.', vi: 'Tôi muốn có tiền.' }
    ]
  },

  {
    id: 14,
    title: 'Thể て (て-form) — てください・ています・ましょうか',
    jpTitle: 'みどりちょうまでおねがいします',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 14 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'ちょっと まって ください。', ro: 'Chotto matte kudasai.', vi: 'Xin hãy đợi một chút.' },
      { jp: 'にもつを もちましょうか。', ro: 'Nimotsu wo mochimashou ka.', vi: 'Để tôi xách hành lý giúp anh/chị nhé?' },
      { jp: 'ミラーさんは いま でんわを かけて います。', ro: 'Miraa-san wa ima denwa wo kakete imasu.', vi: 'Anh Miller hiện đang gọi điện thoại.' }
    ],
    vocab: [
      { kana: 'つけます / けします', kanji: '付けます / 消します', hv: 'PHÓ / TIÊU', ro: 'tsukemasu / keshimasu', vi: 'bật (điện, điều hòa) / tắt' },
      { kana: 'あけます / しめます', kanji: '開けます / 閉めます', hv: 'KHAI / BẾ', ro: 'akemasu / shimemasu', vi: 'mở (cửa) / đóng (cửa)' },
      { kana: 'いそぎます', kanji: '急ぎます', hv: 'CẤP', ro: 'isogimasu', vi: 'vội, gấp' },
      { kana: 'まちます', kanji: '待ちます', hv: 'ĐÃI', ro: 'machimasu', vi: 'đợi, chờ' },
      { kana: 'とめます', kanji: '止めます', hv: 'CHỈ', ro: 'tomemasu', vi: 'dừng lại, đỗ (xe)' },
      { kana: 'まがります (みぎへ〜)', kanji: '曲がります', hv: 'KHÚC', ro: 'magarimasu', vi: 'rẽ, quẹo (sang phải)' },
      { kana: 'もちます', kanji: '持ちます', hv: 'TRÌ', ro: 'mochimasu', vi: 'cầm, mang, sở hữu' },
      { kana: 'とります', kanji: '取ります', hv: 'THỦ', ro: 'torimasu', vi: 'lấy, đưa cho (しおを〜)' },
      { kana: 'てつだいます', kanji: '手伝います', hv: 'THỦ TRUYỀN', ro: 'tetsudaimasu', vi: 'giúp đỡ (làm việc)' },
      { kana: 'よびます', kanji: '呼びます', hv: 'HÔ', ro: 'yobimasu', vi: 'gọi (người, taxi)' },
      { kana: 'はなします', kanji: '話します', hv: 'THOẠI', ro: 'hanashimasu', vi: 'nói chuyện' },
      { kana: 'みせます', kanji: '見せます', hv: 'KIẾN', ro: 'misemasu', vi: 'cho xem' },
      { kana: 'おしえます (じゅうしょを〜)', kanji: '教えます', hv: 'GIÁO', ro: 'oshiemasu', vi: 'cho biết, chỉ (địa chỉ)' },
      { kana: 'はじめます', kanji: '始めます', hv: 'THỦY', ro: 'hajimemasu', vi: 'bắt đầu' },
      { kana: 'ふります (あめが〜)', kanji: '降ります', hv: 'GIÁNG', ro: 'furimasu', vi: 'rơi (mưa, tuyết)' },
      { kana: 'コピーします', kanji: '', ro: 'kopiishimasu', vi: 'sao chép, photocopy' },
      { kana: 'エアコン / パスポート', kanji: '', ro: 'eakon / pasupooto', vi: 'máy điều hòa / hộ chiếu' },
      { kana: 'なまえ / じゅうしょ / ちず', kanji: '名前 / 住所 / 地図', hv: 'DANH TIỀN / TRÚ SỞ / ĐỊA ĐỒ', ro: 'namae / juusho / chizu', vi: 'tên / địa chỉ / bản đồ' },
      { kana: 'しお / さとう', kanji: '塩 / 砂糖', hv: 'DIÊM / SA ĐƯỜNG', ro: 'shio / satou', vi: 'muối / đường' },
      { kana: 'よみかた / 〜かた', kanji: '読み方 / 〜方', hv: 'ĐỘC PHƯƠNG', ro: 'yomikata / ~kata', vi: 'cách đọc / cách làm ~' },
      { kana: 'ゆっくり / すぐ / また / あとで', kanji: '', ro: 'yukkuri / sugu / mata / atode', vi: 'chậm rãi / ngay lập tức / lại, nữa / lát nữa, sau đó' },
      { kana: 'もう すこし / もう〜', kanji: 'もう少し', hv: 'THIỂU', ro: 'mou sukoshi / mou~', vi: 'thêm một chút nữa / thêm ~ nữa' },
      { kana: 'いいですよ / さあ / あれ？', kanji: '', ro: 'ii desu yo / saa / are?', vi: 'được chứ! / nào (thúc giục) / ủa? (ngạc nhiên)', cat: 'kaiwa' },
      { kana: 'しんごうを みぎへ まがって ください', kanji: '信号を右へ曲がってください', hv: 'TÍN HIỆU HỮU KHÚC', ro: 'shingou wo migi e magatte kudasai', vi: 'đến đèn giao thông hãy rẽ phải', cat: 'kaiwa' },
      { kana: 'まっすぐ / これでおねがいします / おつり', kanji: 'お釣り', hv: 'ĐIẾU', ro: 'massugu / kore de onegaishimasu / otsuri', vi: 'đi thẳng / gửi anh tiền này / tiền thừa (tiền thối)', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. Phân loại 3 Nhóm Động từ tiếng Nhật',
        meaning: 'Bước bắt buộc để chia mọi thể động từ (て, ない, từ điển, た)',
        explain: '• Nhóm I: Âm ngay trước 「ます」 thuộc cột 「い」 (かきます, のみます, まちます, かいます...).\n• Nhóm II: Âm ngay trước 「ます」 thuộc cột 「え」 (たべます, ねます, あけます...) + một số từ đặc biệt cột 「い」: おきます, みます, かります, います, できます, あびます, おります.\n• Nhóm III: Chỉ có 「きます」(đến) và 「します」(làm) cùng các động từ ghép 「Danh từ + します」 (べんきょうします, けっこんします...).',
        note: 'Đặc biệt chú ý: かえります (về), きります (cắt), はいります (vào), しります (biết) thuộc Nhóm I dù dễ nhầm!',
        examples: [
          { jp: 'Nhóm I: かきます / のみます | Nhóm II: たべます / みます | Nhóm III: きます / します', ro: 'Group I / II / III', vi: 'Phân nhóm chuẩn trước khi chia thể' }
        ]
      },
      {
        pattern: '2. Quy tắc chia Thể て (て-form)',
        meaning: 'Cách đổi từ Thể ます sang Thể て',
        explain: '• Nhóm I (dựa vào âm trước ます):\n  - い・ち・り → って (かいます→かって, まちます→まって, とります→とって)\n  - み・び・に → んで (のみます→のんで, よびます→よんで, しにます→しんで)\n  - き → いて (かきます→かいて) — NGOẠI LỆ DUY NHẤT: いきます → いって!\n  - ぎ → いで (いそぎます→いそいで, およぎます→およいで)\n  - し → して (はなします→はなして, けします→けして)\n• Nhóm II: Bỏ ます + て (たべます→たべて, みます→みて).\n• Nhóm III: きます→きて | します→して.',
        note: 'Học thuộc bài vè: "I-chi-ri tte, mi-bi-ni nde, ki-ite (ikimasu→itte), gi-ide, shi-shite!"',
        examples: [
          { jp: 'かきます→かいて / のみます→のんで / いそぎます→いそいで / いきます→いって', ro: 'kaite / nonde / isoide / itte', vi: 'viết / uống / vội / đi' }
        ]
      },
      {
        pattern: '3. Vて ください (Xin hãy làm V)',
        meaning: 'Yêu cầu, nhờ vả, chỉ dẫn hoặc mời lịch sự',
        explain: '• Đặt 「ください」 sau Thể て của động từ để nhờ vả, hướng dẫn đường đi hoặc mời người nghe làm gì đó.\n• Khi muốn yêu cầu lịch sự hơn, thêm 「すみませんが、…」 ở đầu câu.',
        note: 'Ví dụ: ここに じゅうしょと なまえを かいて ください (Xin hãy viết địa chỉ và tên vào đây).',
        examples: [
          { jp: 'すみませんが、この かんじの よみかたを おしえて ください。', ro: 'Sumimasen ga, kono kanji no yomikata wo oshiete kudasai.', vi: 'Xin lỗi, hãy chỉ cho tôi cách đọc chữ Kanji này.' },
          { jp: 'どうぞ たくさん たべて ください。', ro: 'Douzo takusan tabete kudasai.', vi: 'Xin mời ăn thật nhiều nhé.' }
        ]
      },
      {
        pattern: '4. Vて います (Thì hiện tại tiếp diễn)',
        meaning: 'Đang làm V ngay lúc nói',
        explain: '• Diễn tả một hành động hoặc hiện tượng đang diễn ra tại thời điểm hiện tại (thường đi với 「いま」).',
        note: 'Ví dụ: あめが ふって います (Trời đang mưa).',
        examples: [
          { jp: 'ミラーさんは いま でんわを かけて います。', ro: 'Miraa-san wa ima denwa wo kakete imasu.', vi: 'Anh Miller hiện đang gọi điện thoại.' },
          { jp: 'いま あめが ふって いますか。― いいえ、ふって いません。', ro: 'Ima ame ga futte imasu ka. — Iie, futte imasen.', vi: 'Bây giờ trời có đang mưa không? — Không, không mưa.' }
        ]
      },
      {
        pattern: '5. Vましょうか (Đề nghị giúp đỡ)',
        meaning: 'Để tôi làm V giúp anh/chị nhé?',
        explain: '• Người nói chủ động đề nghị làm một việc gì đó cho người nghe.\n• Nếu nhận lời: 「すみません、おねがいします。」\n• Nếu từ chối nhẹ: 「いいえ、けっこうです。」',
        note: 'Khác với Vましょう (cùng làm), Vましょうか là "để tôi làm giúp bạn nhé?".',
        examples: [
          { jp: 'にもつを もちましょうか。― すみません、おねがいします。', ro: 'Nimotsu wo mochimashou ka. — Sumimasen, onegaishimasu.', vi: 'Để tôi xách đồ giúp nhé? — Cảm ơn, phiền anh nhé.' },
          { jp: 'えきまで むかえに いきましょうか。― いいえ、けっこうです。タクシーで かえりますから。', ro: 'Eki made mukae ni ikimashou ka. — Iie, kekkou desu. Takushii de kaerimasu kara.', vi: 'Để tôi ra ga đón nhé? — Không cần đâu, tôi về bằng taxi.' }
        ]
      },
      {
        pattern: '6. S1 が、S2 (Mào đầu lịch sự) & N が V (Mô tả hiện tượng)',
        meaning: 'Mở lời xin lỗi / Mô tả hiện tượng tự nhiên trực tiếp',
        explain: '• Cụm 「しつれいですが」「すみませんが」 dùng để mào đầu lịch sự trước khi hỏi hay nhờ vả.\n• Khi mô tả hiện tượng tự nhiên xảy ra trước mắt (trời mưa, tuyết rơi), chủ ngữ dùng trợ từ 「が」.',
        note: 'Ví dụ: すみませんが、しおを とって ください (Xin lỗi, đưa giúp tôi lọ muối với).',
        examples: [
          { jp: 'すみませんが、しおを とって ください。', ro: 'Sumimasen ga, shio wo totte kudasai.', vi: 'Xin lỗi, vui lòng đưa giúp tôi lọ muối.' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'カリナ', jp: 'みどりちょうまで おねがいします。', ro: 'Midorichou made onegaishimasu.', vi: 'Cho tôi đến khu Midoricho nhé.' },
      { speaker: 'うんてんしゅ', jp: 'はい、わかりました。', ro: 'Hai, wakarimashita.', vi: 'Vâng, tôi hiểu rồi.' },
      { speaker: 'カリナ', jp: 'あの しんごうを みぎへ まがって ください。', ro: 'Ano shingou wo migi e magatte kudasai.', vi: 'Đến đèn tín hiệu kia hãy rẽ phải nhé.' },
      { speaker: 'カリナ', jp: 'あの はなやの まえで とめて ください。', ro: 'Ano hanaya no mae de tomete kudasai.', vi: 'Hãy dừng ở phía trước tiệm hoa kia giúp tôi.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Thể て đúng của động từ いきます (đi) là gì?', jp: '', options: ['いって', 'いいて', 'いんで', 'いきて'], answer: 0, explain: 'いきます là ngoại lệ duy nhất của đuôi き: いきます → いって!' },
      { type: 'mcq', prompt: 'Thể て đúng của のみます (uống) là gì?', jp: '', options: ['のんで', 'のって', 'のいて', 'のみて'], answer: 0, explain: 'Đuôi み・び・に chuyển thành んで (のみます → のんで).' },
      { type: 'order', prompt: 'Sắp xếp câu: "Xin hãy viết tên ở đây."', tiles: ['ここに', 'なまえを', 'かいて', 'ください。'], answer: 'ここに なまえを かいて ください。', explain: 'かきます → かいて + ください.' },
      { type: 'mcq', prompt: 'Câu nào có nghĩa "Để tôi mở cửa sổ giúp bạn nhé?"', jp: '', options: ['まどを あけましょうか。', 'まどを あけて ください。', 'まどを あけて います。', 'まどを あけませんでした。'], answer: 0, explain: 'Vましょうか dùng để chủ động đề nghị giúp đỡ người khác.' }
    ],
    listening: [
      { audio: 'ミラーさんは いま でんわを かけて います。', ro: 'Miraa-san wa ima denwa wo kakete imasu.', question: 'Anh Miller hiện đang làm gì?', options: ['Đang ăn cơm', 'Đang gọi điện thoại', 'Đang viết thư', 'Đang đọc sách'], answer: 1, vi: 'Anh Miller hiện đang gọi điện thoại.' }
    ],
    speaking: [
      { jp: 'もう いちど ゆっくり いって ください。', ro: 'Mou ichido yukkuri itte kudasai.', vi: 'Xin hãy nói chậm lại một lần nữa.' },
      { jp: 'てつだいましょうか。', ro: 'Tetsudaimashou ka.', vi: 'Để tôi giúp bạn nhé?' },
      { roleplay: true, aiJp: 'いま なにを して いますか。', aiRo: 'Ima nani wo shite imasu ka.', aiVi: 'Bây giờ bạn đang làm gì vậy?', hintVi: 'Trả lời mẫu: にほんごを べんきょうして います。', jp: 'にほんごを べんきょうして います。', ro: 'Nihongo wo benkyoushite imasu.', vi: 'Tôi đang học tiếng Nhật.' }
    ]
  },

  {
    id: 15,
    title: 'Xin phép, Cấm đoán & Trạng thái — てもいい・てはいけない',
    jpTitle: 'ごかぞくは？',
    summary: 'Toàn bộ từ vựng & 6 mục giải thích ngữ pháp Bài 15 theo cuốn Bản dịch & Giải thích Ngữ pháp Sơ cấp I.',
    bunkei: [
      { jp: 'しゃしんを とっても いいですか。', ro: 'Shashin wo tottemo ii desu ka.', vi: 'Tôi chụp ảnh có được không?' },
      { jp: 'サントスさんは でんしじしょを もって います。', ro: 'Santosu-san wa denshi jisho wo motte imasu.', vi: 'Anh Santos có từ điển điện tử.' }
    ],
    vocab: [
      { kana: 'たちます / すわります', kanji: '立ちます / 座ります', hv: 'LẬP / TỌA', ro: 'tachimasu / suwarimasu', vi: 'đứng lên / ngồi xuống' },
      { kana: 'つかいます', kanji: '使います', hv: 'SỬ', ro: 'tsukaimasu', vi: 'sử dụng, dùng' },
      { kana: 'おきます', kanji: '置きます', hv: 'TRÍ', ro: 'okimasu', vi: 'đặt, để' },
      { kana: 'つくります', kanji: '作ります', hv: 'TÁC', ro: 'tsukurimasu', vi: 'làm, chế tạo, sản xuất, nấu' },
      { kana: 'うります', kanji: '売ります', hv: 'MẠI', ro: 'urimasu', vi: 'bán' },
      { kana: 'しります', kanji: '知ります', hv: 'TRI', ro: 'shirimasu', vi: 'biết (trạng thái: しっています)' },
      { kana: 'すみます', kanji: '住みます', hv: 'TRÚ', ro: 'sumimasu', vi: 'sống, cư trú (すんでいます)' },
      { kana: 'けんきゅうします', kanji: '研究します', hv: 'NGHIÊN CỨU', ro: 'kenkyuushimasu', vi: 'nghiên cứu' },
      { kana: 'しっています / すんでいます', kanji: '知っています / 住んでいます', hv: 'TRI / TRÚ', ro: 'shitte imasu / sunde imasu', vi: 'biết / đang sinh sống tại' },
      { kana: 'しりょう / カタログ / じこくひょう', kanji: '資料 / 時刻表', hv: 'TƯ LIỆU / THỜI KHẮC BIỂU', ro: 'shiryou / katarogu / jikokuhyou', vi: 'tài liệu / ca-ta-lô / bảng giờ tàu chạy' },
      { kana: 'ふく / せいひん / ソフト', kanji: '服 / 製品', hv: 'PHỤC / CHẾ PHẨM', ro: 'fuku / seihin / sofuto', vi: 'quần áo / sản phẩm / phần mềm' },
      { kana: 'せんもん / はいしゃ / とこや / プレイガイド', kanji: '専門 / 歯医者 / 床屋', hv: 'CHUYÊN MÔN / XỈ Y GIẢ / SÀNG ỐC', ro: 'senmon / haisha / tokoya / pureigaido', vi: 'chuyên môn / nha sĩ / tiệm cắt tóc / quầy bán vé' },
      { kana: 'どくしん', kanji: '独身', hv: 'ĐỘC THÂN', ro: 'dokushin', vi: 'độc thân' },
      { kana: 'とくに / おもいだします', kanji: '特に / 思い出します', hv: 'ĐẶC / TƯ XUẤT', ro: 'toku ni / omoidashimasu', vi: 'đặc biệt là / nhớ ra, hồi tưởng lại', cat: 'kaiwa' },
      { kana: 'ごかぞく / いらっしゃいます / こうこう', kanji: 'ご家族 / 高校', hv: 'GIA TỘC / CAO HIỆU', ro: 'gokazoku / irasshaimasu / koukou', vi: 'gia đình (lịch sự) / ở, có (kính ngữ của います) / trường THPT', cat: 'kaiwa' }
    ],
    grammar: [
      {
        pattern: '1. Vても いいです / Vても いいですか (Cho phép & Xin phép)',
        meaning: 'Làm V cũng được / Tôi làm V có được không?',
        explain: '• Chia động từ sang Thể て rồi cộng 「も いいですか」 để xin phép người khác.\n• Đồng ý: 「ええ、いいですよ。」 / 「どうぞ。」\n• Từ chối lịch sự: 「すみません、ちょっと…」 (không nên từ chối gắt với người lớn).',
        note: 'Ví dụ: ここで しゃしんを とっても いいですか (Chụp ảnh ở đây có được không?).',
        examples: [
          { jp: 'ここで しゃしんを とっても いいですか。― ええ、いいですよ。', ro: 'Koko de shashin wo tottemo ii desu ka. — Ee, ii desu yo.', vi: 'Tôi chụp ảnh ở đây được không? — Vâng, được chứ.' }
        ]
      },
      {
        pattern: '2. Vては いけません (Cấm đoán)',
        meaning: 'Không được làm V!',
        explain: '• Chia động từ sang Thể て rồi cộng 「は いけません」 (chú ý は đọc là 「wa」).\n• Dùng để nêu nội quy, quy định, luật lệ hoặc cấm đoán cấp dưới/trẻ em.',
        note: 'Không dùng 「Vては いけません」 để từ chối trực tiếp cấp trên hay khách hàng!',
        examples: [
          { jp: 'ここで たばこを すっては いけません。', ro: 'Koko de tabako wo sutte wa ikemasen.', vi: 'Không được hút thuốc ở đây.' },
          { jp: 'この へやに はいっては いけません。', ro: 'Kono heya ni haitte wa ikemasen.', vi: 'Không được vào căn phòng này.' }
        ]
      },
      {
        pattern: '3. Vて います (Trạng thái là kết quả của một hành động)',
        meaning: 'Đang ở trong tình trạng / sở hữu / cư trú...',
        explain: '• Khác với hành động đang xảy ra ở Bài 14, 「Vて います」 ở Bài 15 diễn tả TRẠNG THÁI kéo dài sau khi hành động xảy ra:\n  - けっこんして います (đã kết hôn / đang có gia đình)\n  - しって います (biết)\n  - すんで います (đang sống ở)\n  - もって います (có, sở hữu)',
        note: 'Lưu ý: けっこんしました (vừa mới làm lễ cưới) vs けっこんして います (tình trạng hôn nhân là đã có gia đình).',
        examples: [
          { jp: 'わたしは けっこんして います。', ro: 'Watashi wa kekkonshite imasu.', vi: 'Tôi đã kết hôn rồi.' },
          { jp: 'わたしは おおさかに すんで います。', ro: 'Watashi wa Oosaka ni sunde imasu.', vi: 'Tôi đang sống ở Osaka.' }
        ]
      },
      {
        pattern: '4. Vて います (Nghề nghiệp, nơi công tác, thói quen lặp lại)',
        meaning: 'Đang làm việc tại / Chuyên bán / Chuyên sản xuất...',
        explain: '• Dùng 「Vて います」 để nói về công việc lâu dài, nghề nghiệp hoặc việc kinh doanh thường xuyên của một cửa hàng/công ty.',
        note: 'Ví dụ: IMCは コンピューターソフトを つくって います (IMC sản xuất phần mềm máy tính).',
        examples: [
          { jp: 'ミラーさんは IMCで はたらいて います。', ro: 'Miraa-san wa IMC de hataraite imasu.', vi: 'Anh Miller đang làm việc tại công ty IMC.' },
          { jp: 'スーパーで フィルムを うって います。', ro: 'Suupaa de firumu wo utte imasu.', vi: 'Siêu thị có bán cuộn phim chụp ảnh.' }
        ]
      },
      {
        pattern: '5. Phủ định đặc biệt: しっています → しりません',
        meaning: 'Biết → Không biết',
        explain: '• Khẳng định "biết" luôn là 「しって います」, NHƯNG phủ định "không biết" BẮT BUỘC là 「しりません」 — TUYỆT ĐỐI KHÔNG dùng 「しって いません」!',
        note: 'Một trong những câu bẫy phổ biến nhất kỳ thi JLPT N5!',
        examples: [
          { jp: 'しやくしょの でんわばんごうを しって いますか。― いいえ、しりません。', ro: 'Shiyakusho no denwabangou wo shitte imasu ka. — Iie, shirimasen.', vi: 'Bạn có biết số điện thoại tòa thị chính không? — Không, tôi không biết.' }
        ]
      },
      {
        pattern: '6. Trợ từ に chỉ vị trí kết quả (おきます・とめます・すわります・はいります)',
        meaning: 'Đặt vào đâu / Đỗ xe ở đâu / Ngồi ở đâu → dùng に',
        explain: '• Với các động từ để lại đồ vật/người ở một vị trí cố định sau khi làm xong (おきます, とめます, すわります, かきます), vị trí đích dùng trợ từ 「に」 (không dùng で).',
        note: 'Ví dụ: ここに くるまを とめては いけません (Không được đỗ xe ở đây).',
        examples: [
          { jp: 'ここに すわっても いいですか。', ro: 'Koko ni suwattemo ii desu ka.', vi: 'Tôi ngồi ở đây có được không?' }
        ]
      }
    ],
    dialogue: [
      { speaker: 'きむら', jp: 'いい えいがでしたね。ミラーさんは けっこんして いますか。', ro: 'Ii eiga deshita ne. Miraa-san wa kekkonshite imasu ka.', vi: 'Phim hay quá nhỉ. Anh Miller đã kết hôn chưa?' },
      { speaker: 'ミラー', jp: 'いいえ、どくしんです。', ro: 'Iie, dokushin desu.', vi: 'Chưa, tôi vẫn độc thân.' },
      { speaker: 'きむら', jp: 'ごかぞくは どちらに すんで いますか。', ro: 'Gokazoku wa dochira ni sunde imasu ka.', vi: 'Gia đình anh đang sống ở đâu?' },
      { speaker: 'ミラー', jp: 'ニューヨークに すんで います。', ro: 'Nyuuyooku ni sunde imasu.', vi: 'Đang sống ở New York ạ.' }
    ],
    exercises: [
      { type: 'mcq', prompt: 'Khi được hỏi 「ミラーさんの じゅうしょを しって いますか。」, cách trả lời "Không, tôi không biết" ĐÚNG là:', jp: '', options: ['いいえ、しりません。', 'いいえ、しって いません。', 'いいえ、しります。', 'いいえ、しらなくて いいです。'], answer: 0, explain: 'Phủ định của しっています luôn là しりません!' },
      { type: 'fill', prompt: 'Hoàn thành câu xin phép: "Tôi ngồi ở đây được không?"', before: 'ここに すわっ', after: 'いいですか。', options: ['ても', 'ては', 'て', 'たら'], answer: 'ても', explain: 'Vても いいですか = làm V có được không?' },
      { type: 'order', prompt: 'Sắp xếp câu cấm đoán: "Không được vào phòng này."', tiles: ['この へやに', 'はいっては', 'いけません。'], answer: 'この へやに はいっては いけません。', explain: 'Vては いけません = cấm làm V.' }
    ],
    listening: [
      { audio: 'びじゅつかんの なかで しゃしんを とっては いけません。', ro: 'Bijutsukan no naka de shashin wo totte wa ikemasen.', question: 'Trong bảo tàng bị cấm làm gì?', options: ['Nói chuyện', 'Chụp ảnh', 'Uống nước', 'Ngồi xuống'], answer: 1, vi: 'Bên trong bảo tàng không được chụp ảnh.' }
    ],
    speaking: [
      { jp: 'ここに くるまを とめても いいですか。', ro: 'Koko ni kuruma wo tometemo ii desu ka.', vi: 'Tôi đỗ xe ở đây có được không?' },
      { jp: 'わたしは ベトナムに すんで います。', ro: 'Watashi wa Betonamu ni sunde imasu.', vi: 'Tôi đang sống ở Việt Nam.' },
      { roleplay: true, aiJp: 'いま どこに すんで いますか。', aiRo: 'Ima doko ni sunde imasu ka.', aiVi: 'Bây giờ bạn đang sống ở đâu?', hintVi: 'Trả lời mẫu: ハノイに すんで います。 (hoặc ホーチミンに すんで います。)', jp: 'ハノイに すんで います。', ro: 'Hanoi ni sunde imasu.', vi: 'Tôi đang sống ở Hà Nội.' }
    ]
  }
);
