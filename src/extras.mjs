// Bộ công cụ: kiểm tra 12 câu, kế hoạch 12 tuần, buổi học mẫu,
// 4 bước bật âm, 10 kỹ thuật, bảng từ, bài tập cơ miệng, từ vựng, cẩm nang xử lý.

export const screener = {
  intro:
    'Trả lời 12 câu hỏi về những gì con làm được NGAY LÚC NÀY (không phải những gì con “thỉnh thoảng” làm được). Kết quả sẽ gợi ý chặng nên bắt đầu — đây chỉ là gợi ý định hướng, không phải chẩn đoán y khoa.',
  instruction: 'Chọn “Có” hoặc “Chưa” cho từng câu. Kết quả hiện ngay bên dưới.',
  questions: [
    { id: 'q1', level: 0, domain: 'Nền tảng', text: 'Bé có thường nhìn vào mắt ba mẹ khi chơi, khi được gọi hay khi được cho đồ không?' },
    { id: 'q2', level: 0, domain: 'Nền tảng', text: 'Khi được gọi tên, bé có quay lại / tìm về phía người gọi không?' },
    { id: 'q3', level: 0, domain: 'Nền tảng', text: 'Bé có dõi theo khi ba mẹ chỉ hoặc nhìn sang một đồ vật bên cạnh không?' },
    { id: 'q4', level: 0, domain: 'Nền tảng', text: 'Bé có bắt chước động tác của người lớn (vỗ tay, giơ tay, đập bàn, lắc đầu…) không?' },
    { id: 'q5', level: 0, domain: 'Nền tảng', text: 'Bé có dùng ngón trỏ để chỉ đồ vật mình muốn (hoặc để “khoe” với ba mẹ) không?' },
    { id: 'q6', level: 1, domain: 'Từ đầu tiên', text: 'Bé đã nói được từ đơn có nghĩa đầu tiên (ba, mẹ, cá, gà, xe…) chưa?' },
    { id: 'q7', level: 2, domain: 'Giao tiếp chức năng', text: 'Bé có làm theo mệnh lệnh đơn giản 1 bước mà không cần ba mẹ chỉ tay (ví dụ: “lấy cốc cho mẹ”, “ngồi xuống”) không?' },
    { id: 'q8', level: 2, domain: 'Giao tiếp chức năng', text: 'Khi muốn thứ gì, bé có chủ động yêu cầu bằng lời hoặc cử chỉ (nhìn mẹ, chỉ, nói từ) thay vì chỉ khóc / giật lấy không?' },
    { id: 'q9', level: 2, domain: 'Giao tiếp chức năng', text: 'Bé có biết từ chối (lắc đầu, nói “không”) và gật đầu khi đồng ý không?' },
    { id: 'q10', level: 3, domain: 'Cụm từ & câu', text: 'Bé có nói được cụm 2 tiếng hoặc câu ngắn (“mẹ bế”, “cho con”, “cá bơi”, “con ăn cơm”) không?' },
    { id: 'q11', level: 3, domain: 'Cụm từ & câu', text: 'Bé có trả lời được câu hỏi đơn giản (“Cái gì đây?”, “Ai vậy?”, “Ở đâu?”) không?' },
    { id: 'q12', level: 3, domain: 'Cụm từ & câu', text: 'Bé có chủ động đặt câu hỏi (“Cái gì đây?”, “Đâu rồi?”, “Ai vậy?”) không?' },
  ],
  results: {
    0: {
      title: 'Bắt đầu từ Chặng 0 – Nền tảng kết nối',
      summary:
        'Con còn thiếu một vài viên gạch nền móng (nhìn mắt, quay lại khi gọi tên, dõi theo, bắt chước hoặc chỉ ngón trỏ). Hãy xây nền thật chắc trước khi dạy nói — điều này sẽ làm các chặng sau nhẹ đi rất nhiều.',
      first: ['0.1 Giao tiếp mắt', '0.2 Phản ứng tên gọi', '0.4 Bắt chước vận động'],
      plan: 'Xem Kế hoạch 12 tuần – Giai đoạn 1 (Tuần 1–3) và bắt đầu từ 2–3 bài đầu tiên của Chặng 0.',
    },
    1: {
      title: 'Bắt đầu từ Chặng 1 – Bật âm & từ đầu tiên',
      summary:
        'Con đã có nền tảng kết nối khá tốt nhưng chưa bật ra từ đơn có nghĩa. Đây là lúc luyện cơ miệng – hơi thở, dạy bắt chước âm, chọn đúng từ dễ bật và kiên trì chờ đợi sau mỗi lần mẫu.',
      first: ['1.1 Luyện cơ phát âm & hút ống hút', '1.3 Chọn từ dễ bật âm', '1.4 10 kỹ thuật kích âm'],
      plan: 'Xem Kế hoạch 12 tuần – Giai đoạn 2 (Tuần 4–6) và bắt đầu từ bài 1.1, 1.2, 1.3.',
    },
    2: {
      title: 'Bắt đầu từ Chặng 2 – Từ đơn & giao tiếp chức năng',
      summary:
        'Con đã nói được từ đơn nhưng chưa dùng từ để “làm việc”: nghe hiểu mệnh lệnh, chủ động yêu cầu, từ chối hay trả lời. Hãy biến vốn từ của con thành công cụ giao tiếp hằng ngày.',
      first: ['2.1 Mở rộng vốn từ theo chủ đề', '2.2 Nghe hiểu mệnh lệnh 1 bước', '2.3 Chủ động yêu cầu'],
      plan: 'Xem Kế hoạch 12 tuần – Giai đoạn 3 (Tuần 7–9) và bắt đầu từ bài 2.1 – 2.4.',
    },
    3: {
      title: 'Bắt đầu từ Chặng 3 – Cụm từ & câu đơn',
      summary:
        'Con đã dùng được từ đơn linh hoạt. Giờ là lúc kéo con lên cụm từ 2 tiếng rồi câu ngắn, hệ thống mẫu câu yêu cầu, đặt câu hỏi và kể lại sự việc đơn giản.',
      first: ['3.1 Từ đơn → cụm từ', '3.2 Cụm từ → câu đơn & thơ vuốt đuôi', '3.3 Hệ thống mẫu câu yêu cầu'],
      plan: 'Xem Kế hoạch 12 tuần – Giai đoạn 4 (Tuần 10–12) và bắt đầu từ bài 3.1 – 3.3.',
    },
    4: {
      title: 'Con đã sẵn sàng cho Chặng 4 – Hội thoại & xã hội',
      summary:
        'Con đã vượt qua các nền tảng và câu đơn cơ bản. Hãy chuyển sang luyện hội thoại 2 lượt, chơi với bạn, bày tỏ cảm xúc – tự bảo vệ, kể chuyện có trình tự, nề nếp lớp học và tự lập. Chặng 5 là phần mở rộng để đồng hành lâu dài.',
      first: ['4.1 Hội thoại 2 lượt', '4.2 Chơi với bạn', '4.3 Nhu cầu, cảm xúc & tự bảo vệ'],
      plan: 'Bắt đầu Chặng 4, đồng thời xem trước Chặng 5 để chọn 1–2 kỹ năng gần với con nhất. Đừng quên ôn lại Chặng 2–3 mỗi ngày vài phút.',
    },
  },
};

export const plan12Weeks = {
  intro:
    'Kế hoạch 12 tuần khởi động, mỗi ngày chỉ 10–15 phút học – chơi cùng con (có thể chia thành 2–3 buổi nhỏ 5 phút). Kế hoạch này đi theo 4 giai đoạn × 3 tuần. Nếu bài kiểm tra 12 câu gợi ý con bắt đầu từ Chặng 2 hay 3, hãy dùng các giai đoạn tương ứng làm khung và lùi lại ôn nền tảng mỗi ngày 5 phút.',
  principles: [
    'Mỗi ngày chỉ chọn 1–2 mục tiêu; không ôm đồm nhiều bài trong một buổi.',
    'Kết thúc khi con còn thích — thà 8 phút vui vẻ hơn 20 phút cãi nhau.',
    'Mỗi tối 1 phút ghi lại: con làm được gì, thích gì, khó ở đâu.',
    'Cuối mỗi tuần, đánh dấu các bài đã chạm tới trong Lộ trình và xem lại mục tiêu tuần sau.',
  ],
  phases: [
    {
      num: 1,
      weeks: 'Tuần 1–3',
      title: 'Gieo kết nối',
      levelId: 0,
      color: '#E4573D',
      soft: '#FCE6DF',
      ink: '#8F2A16',
      goal: 'Con nhìn vào mắt, quay lại khi gọi tên, biết dõi theo, bắt chước động tác và chịu chơi đổi lượt cùng ba mẹ.',
      modules: ['0.1', '0.2', '0.3', '0.4', '0.5'],
      weekly: [
        { week: 'Tuần 1', focus: '0.1 – 0.2', detail: 'Giao tiếp mắt và phản ứng tên gọi. Mỗi ngày chơi 3–5 lần, mỗi lần 2 phút: ú òa, bong bóng, trốn tìm gọi tên.' },
        { week: 'Tuần 2', focus: '0.3 – 0.4', detail: 'Chú ý chung (đèn pin, con rối, tìm bóng) và bắt chước vận động (vỗ tay, đập bàn, gõ thìa, dậm chân).' },
        { week: 'Tuần 3', focus: '0.5 + ôn tập', detail: 'Chơi tương tác đổi lượt: ú òa, xe chạy – xe dừng, lăn bóng. Ôn lại 0.1–0.4 và ghi lại tiến bộ.' },
      ],
      milestone: 'Con chủ động nhìn mắt 3–5 lần/10 phút chơi, quay lại khi gọi tên 7/10 lần, bắt chước được ít nhất 3 động tác.',
      note: 'Đừng vội dạy nói trong 3 tuần này. Mỗi lần con nhìn mắt hay quay lại, hãy “trả lương” bằng một nụ cười thật tươi và lời khen.',
    },
    {
      num: 2,
      weeks: 'Tuần 4–6',
      title: 'Bật âm đầu tiên',
      levelId: 1,
      color: '#E89B1C',
      soft: '#FCEFD4',
      ink: '#7A4B00',
      goal: 'Con luyện cơ miệng – hơi thở, bắt chước được vài âm/tượng thanh, biết chỉ ngón trỏ và bật ra những từ đơn đầu tiên (ba, bà, cá, gà, xe…).',
      modules: ['0.6', '0.7', '0.8', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6'],
      weekly: [
        { week: 'Tuần 4', focus: '0.6 + 1.1', detail: 'Tập ngồi góc học 3–5 phút; luyện thổi bong bóng, thổi nến, chu miệng và tập hút ống hút mỗi giờ uống sữa.' },
        { week: 'Tuần 5', focus: '0.7 – 0.8 + 1.2 – 1.3', detail: 'Chỉ ngón trỏ cấp 1 rồi cấp 2; bắt chước âm “bụp”, “phù”, “meo”, “gâu”; chọn 2–3 từ dễ bật âm và dán lên tường.' },
        { week: 'Tuần 6', focus: '1.4 – 1.6', detail: 'Áp dụng 10 kỹ thuật kích âm (nhất là chờ 5 giây và khen ngợi); dạy từ đơn theo 4 bước Nghe → Hiểu → Bắt chước → Thực hành; tập “ạ” với vòng tay – cúi đầu.' },
      ],
      milestone: 'Con thổi được bong bóng/nến, bắt chước 3–5 âm, chỉ ngón trỏ đúng 5 lần/ngày và nói được ít nhất 1–3 từ đơn có nghĩa.',
      note: 'Sau mỗi lần mẫu, hãy đếm thầm đến 5 trước khi lặp lại. Đây là kỹ thuật bị nhiều ba mẹ quên nhất nhưng lại quan trọng bậc nhất.',
    },
    {
      num: 3,
      weeks: 'Tuần 7–9',
      title: 'Từ đơn thành công cụ',
      levelId: 2,
      color: '#6E9B3A',
      soft: '#E7F1DB',
      ink: '#36551A',
      goal: 'Con dùng từ để xin, từ chối, chào hỏi, trả lời câu hỏi; hiểu mệnh lệnh 1 bước và giảm dần nhại lời; bắt đầu ghép cụm 2 tiếng.',
      modules: ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '3.1'],
      weekly: [
        { week: 'Tuần 7', focus: '2.1 – 2.2', detail: 'Mở rộng vốn từ theo 1 chủ đề (con vật hoặc đồ vật quanh nhà); luyện nghe hiểu mệnh lệnh 1 bước trong sinh hoạt (lấy cốc, đưa mẹ, cất dép).' },
        { week: 'Tuần 8', focus: '2.3 – 2.4', detail: 'Tạo nhu cầu để con chủ động yêu cầu (để đồ xa tầm với, chia phần nhỏ); dạy gật – lắc đầu và nói “không”.' },
        { week: 'Tuần 9', focus: '2.5 – 2.6 + 3.1', detail: 'Chào – cảm ơn – xin; luyện trả lời câu hỏi “Cái gì? Con gì? Ai?” và giảm nhại lời; bắt đầu ghép cụm 2 tiếng (Mẹ ơi, Cá bơi, Ăn cơm).' },
      ],
      milestone: 'Con nói được ít nhất 20 từ đơn, chủ động yêu cầu 5–10 lần/ngày, gật/lắc đúng, làm theo mệnh lệnh 1 bước không cần chỉ tay và nói được 3–5 cụm 2 tiếng.',
      note: 'Đừng đoán hết ý con. Hãy “lì” hơn con một chút để con có cơ hội nói; nhưng khi con đã cố gắng yêu cầu, hãy đáp ứng ngay và khen lớn.',
    },
    {
      num: 4,
      weeks: 'Tuần 10–12',
      title: 'Cụm từ & câu đầu tiên',
      levelId: 3,
      color: '#2E8B8B',
      soft: '#D9EEEE',
      ink: '#0F4C48',
      goal: 'Con nói câu ngắn 3–5 từ, dùng hệ thống mẫu câu yêu cầu, biết hỏi “đâu rồi?”, kể lại việc trong ngày và nói câu lễ phép, bắt đầu truyền tin đơn giản.',
      modules: ['3.2', '3.3', '3.4', '3.5', '3.6', '3.7'],
      weekly: [
        { week: 'Tuần 10', focus: '3.2 – 3.3', detail: 'Đọc thơ vuốt đuôi 3–4 từ mỗi ngày; dạy câu đơn theo cụm có nghĩa; tạo 2–3 tình huống yêu cầu mỗi ngày theo mẫu “Mẹ ơi, cho con…”.' },
        { week: 'Tuần 11', focus: '3.4 – 3.5', detail: 'Giấu đồ để con hỏi “đâu rồi?”; dạy hỏi “Ai vậy?”, “Cái gì đây?”; tối hỏi lại con “Hôm nay ăn gì / làm gì?” với ảnh hoặc hình vẽ gợi ý.' },
        { week: 'Tuần 12', focus: '3.6 – 3.7 + tổng kết', detail: 'Luyện câu chào – cảm ơn – xin phép trong sinh hoạt; chơi “người đưa thư” truyền tin ngắn; làm lại bài kiểm tra 12 câu và đánh dấu lộ trình.' },
      ],
      milestone: 'Con nói được ít nhất 5 câu ngắn, chủ động hỏi “đâu rồi?” vài lần/ngày, kể lại được 2 việc trong ngày với gợi ý và truyền được tin nhắn 2–4 từ cho người ở gần.',
      note: 'Sau 12 tuần, đừng dừng lại: quay lại bài kiểm tra 12 câu, chọn chặng tiếp theo (Chặng 4 hoặc ôn chặng còn yếu) và tiếp tục mỗi ngày 10–15 phút.',
    },
  ],
};

export const sampleSession = {
  title: 'Buổi học mẫu 10–15 phút',
  intro:
    'Một buổi học lý tưởng không phải là ngồi yên 30 phút, mà là 10–15 phút vui vẻ, có nhịp: khởi động → ôn bài → học mới → chơi củng cố → khen thưởng. Hãy lặp lại cùng một “kịch bản” mỗi ngày để con biết trước và hợp tác.',
  parts: [
    {
      time: '2 phút',
      name: 'Khởi động',
      text: 'Làm “nghi thức vào học” quen thuộc để con chuyển từ chơi tự do sang giờ học: vỗ tay 3 cái, hát một câu, lật thẻ “Học nào!”, cùng ngồi vào thảm/góc học.',
      example: 'Vỗ tay “bốp bốp bốp – học nào!”, hát “Con gà trống gáy ò ó o…”',
    },
    {
      time: '2–3 phút',
      name: 'Ôn bài cũ',
      text: 'Lấy 2–3 thẻ từ/ đồ vật đã học tuần trước, chơi nhanh: “Đâu rồi?”, “Chỉ cho mẹ”, “Lấy cho mẹ”. Con làm đúng thì khen và đập tay — tạo đà thành công cho buổi học.',
      example: '“Con gà đâu rồi? A, con gà! Con gà gáy ò ó o!”',
    },
    {
      time: '4–5 phút',
      name: 'Học mới',
      text: 'Chỉ 1 từ mới hoặc 1 kỹ thuật mới. Đi theo quy trình Nghe → Hiểu → Bắt chước → Thực hành: mẹ nói mẫu rõ khẩu hình, nhấn giọng, chờ con 5 giây, lặp lại 2–3 lần rồi chuyển sang trò chơi nhỏ.',
      example: 'Từ “CÁ”: đưa tranh cá → “Cá!” + động tác bơi → hỏi “Cá đâu?” → mẹ nói “Cá… ơi” chờ con nói → khen lớn.',
    },
    {
      time: '3–4 phút',
      name: 'Chơi củng cố',
      text: 'Dùng trò chơi vận động lồng từ đang học: bong bóng, xe chạy, thổi nến, xếp khối, gấp quần áo, ú òa. Tạo nhu cầu để con phải nói/chỉ trước khi được chơi tiếp.',
      example: 'Bong bóng vỡ “bụp!”, xe chạy “brừm brừm”, cá bơi “cá bơi bơi”.',
    },
    {
      time: '1–2 phút',
      name: 'Kết thúc & khen thưởng',
      text: 'Kết thúc khi con còn muốn chơi tiếp. Khen cụ thể điều con vừa làm được, đập tay/ ôm siết, dán sticker lên bảng, hẹn “mai mình học tiếp nhé!”.',
      example: '“Hôm nay con nói ‘cá’ giỏi quá! Mình đập tay nào! Mai mình chơi cá bơi tiếp nhé!”',
    },
  ],
  exampleTitle: 'Ví dụ buổi học 12 phút với từ “CÁ” (Chặng 1)',
  example: [
    'Phút 0–2: Vỗ tay 3 cái, hát “Một con vịt”, cùng ngồi vào thảm.',
    'Phút 2–4: Ôn “gà”, “vịt”: con chỉ tranh đúng, mẹ khen, đập tay.',
    'Phút 4–9: Từ mới “CÁ”: xem tranh cá + cá đồ chơi; mẹ nói “Cá!” thật to, tay làm động tác bơi; cho con sờ cá, đặt tay lên cổ họng mẹ cảm nhận rung; chờ con 5 giây sau mỗi lần mẫu; thử giấu cá sau lưng: “Cá đâu rồi?”.',
    'Phút 9–12: Chơi “cá bơi”: mẹ và con cầm cá bơi trong chậu nước, mỗi lần cá ngoi lên nói “cá!”; kết thúc bằng đập tay, dán sticker, hẹn mai chơi tiếp.',
  ],
  notes: [
    'Nếu con mệt hoặc không hợp tác: rút ngắn còn 3–5 phút, ôm con, hát một bài rồi kết thúc nhẹ nhàng — không kéo dài thành cuộc chiến.',
    'Không dùng TV, điện thoại trong giờ học; cất hết đồ chơi không dùng tới.',
    'Luôn kết thúc bằng một điều con làm tốt để con nhớ “học là vui”.',
  ],
};

export const fourSteps = {
  title: '4 bước dạy trẻ bật âm',
  intro:
    'Tóm tắt từ cuốn HDPH L2 (tr. 101–106). Chuẩn bị: 1 quyển tập ô li, 1 bút xanh, 1 bút đỏ để ghi lại các từ dạy con và các lưu ý trong quá trình dạy.',
  steps: [
    {
      num: 1,
      title: 'Chọn từ',
      text: 'Nguyên tắc: dễ phát âm, dễ dạy, thường xuyên áp dụng vào cuộc sống. Chọn từ nào trước, từ nào sau, trộn các từ ra sao cho hiệu quả.',
      bullets: [
        'Từ mẫu đã được kiểm nghiệm: ốồ, ông, ong, ba, bà, cô, dù, đi, xe, cá, gà, ò ó o, cạp, gâu, meo…',
        'Các từ lặp đi lặp lại nhiều lần trong ngày, mỗi buổi chỉ 2–3 từ.',
      ],
    },
    {
      num: 2,
      title: 'Chuẩn bị đồ dùng học tập',
      text: 'Không khuyến khích mua nhiều đồ chơi (tốn kém và gây nhiễu). Chỉ cần những thứ cơ bản, đủ dùng.',
      bullets: [
        'Tập ô li, bút lông màu, bút sáp để vẽ hình ảnh sinh động; 1 bộ thẻ học/ flashcard theo chủ đề.',
        'Đồ thổi bong bóng, đồ xỏ hạt, quả bóng, mô hình con vật/ củ quả, vài xe chuyển động được, đồ chơi phát ra âm thanh, đồ chơi lắp ráp.',
        'Điện thoại chụp hình tình huống thật; vật thật; sách dạy con học nói theo độ tuổi.',
        'Môi trường ít gây phân tán: hạn chế tiếng ồn, cất đồ chơi không dùng tới lên cao.',
      ],
    },
    {
      num: 3,
      title: 'Tiến hành dạy bằng các kỹ thuật đặc biệt',
      text: 'Mỗi từ dạy theo đúng quy trình 4 bước: Nghe → Hiểu → Bắt chước → Thực hành; kết hợp 10 kỹ thuật kích âm (xem tab “10 kỹ thuật”).',
      bullets: [
        'Nghe: cho con nghe từ nhiều lần qua hình vẽ, thẻ học, mô hình bị giấu rồi lộ ra, vật thật.',
        'Hiểu: cho con chỉ tranh, lấy thẻ, đi tìm mô hình đúng theo yêu cầu.',
        'Bắt chước: mẹ phát âm rõ khẩu hình, nhấn giọng, chờ 5 giây; con nói theo.',
        'Thực hành: đưa từ vào tình huống thật mọi lúc mọi nơi.',
      ],
    },
    {
      num: 4,
      title: 'Cho con thực hành',
      text: 'Tạo cơ hội để con vận dụng các từ đã học ở nhiều tình huống khác nhau — trong bữa ăn, lúc tắm, khi đi dạo, khi chơi.',
      bullets: [
        'Tập trung vào các từ đang dạy, không dạy lan man để đạt kết quả cao.',
        'Ví dụ với từ “cá”: ra hồ cá hỏi “Đây là con gì?”; bữa ăn có cá hỏi “Cá đâu?”; tắm cùng cá đồ chơi vừa bơi vừa gọi “cá”.',
      ],
    },
  ],
};

export const tenTechniques = [
  {
    num: 1,
    title: 'Chọn đúng từ kích thích con',
    text: 'Quan trọng nhất trong tất cả các kỹ thuật. Khi chọn đúng từ, các kỹ thuật khác chỉ còn là bổ trợ để con bật ra từ đó.',
    example: 'Chọn “cá, gà, bò, chì, vịt, xe, a-chì, cô, ông, ong, ba, bà…” — dễ phát âm, dễ hình dung, có hành động đi kèm.',
  },
  {
    num: 2,
    title: 'Giúp con cảm nhận độ rung âm thanh',
    text: 'Đặt tay thuận của con lên vùng cổ họng mình khi mẹ phát âm, đúng vị trí và tập trung vào từ đang dạy.',
    example: 'Có bé chỉ nói đúng khẩu hình mà không ra tiếng; sau khi luyện cảm nhận độ rung, con bật âm tốt hơn rõ rệt.',
  },
  {
    num: 3,
    title: 'Khẩu hình miệng rõ ràng, đơn giản',
    text: 'Giúp con bắt chước khẩu hình để nhanh phát âm. Mẹ phát âm thật chuẩn, có thể kéo dài âm cho con dễ nhìn.',
    example: '“Cô”: chu tròn miệng như chữ Ô (có thể kéo “cô…ô…ô”); “A”: há to miệng; “Ông”: há to rồi ngậm, phồng má; “Gà”: há to dần, dứt khoát (“gà…à…à”).',
  },
  {
    num: 4,
    title: 'Kiên trì và chờ đợi',
    text: 'Sau mỗi lần dạy con phát âm, mẹ đếm thầm đến 5 rồi mới lặp lại từ đó. Không có sự chờ đợi, kết quả nhận lại rất thấp.',
    example: '“Cá!” → (chờ 1… 2… 3… 4… 5) → “Cá!” → chờ tiếp. Mỗi từ lặp nhiều lần, có thể trộn 2–3 từ trong một buổi.',
  },
  {
    num: 5,
    title: 'Kích thích và khen ngợi đúng lúc',
    text: 'Khen ngợi là cách kích thích con phát âm vô cùng hiệu quả — nhưng phải đúng lúc, ngay khi con vừa cố gắng.',
    example: '“Yeh!” + đập tay mạnh mẽ; cụng tay 3 lần; ôm siết chặt; reo “Woa, làm được rồi!”; thưởng một miếng kẹo/ bim bim con thích.',
  },
  {
    num: 6,
    title: 'Yêu thương thật & thần thái tích cực',
    text: 'Con có thể chưa nói, chưa hiểu nhiều nhưng cảm nhận tình cảm rất tốt. Đừng giả vờ thương con — hãy thương thật, vui thật, hào hứng thật.',
    example: 'Khi con mệt, hãy ôm con vào lòng vỗ về thay vì ép học. Dùng các từ cảm thán: “Wao!”, “Ui da!”, “Ốồ!”.',
  },
  {
    num: 7,
    title: 'Cử chỉ điệu bộ & hành động đi kèm từ',
    text: 'Chọn từ có cử chỉ, động tác đi kèm — tác dụng tăng lên nhiều lần so với dạy suông.',
    example: 'Cá – bơi; Gà – “ò ó o” + đưa 2 tay lên miệng; Bò – “ủm bò”; A-chì – đưa bút lên cao “A”, hạ xuống “chì”; Xe – vặn ga; Ông – vuốt cằm; Ong – chụm ngón tay làm cánh.',
  },
  {
    num: 8,
    title: 'Tranh ảnh, đồ dùng sinh động, bắt mắt',
    text: 'Dùng hình vẽ kèm chữ to (Glenn Doman), flashcard, mô hình, con vật thật, ảnh chụp trên điện thoại và “xăm mình”.',
    example: '“Xăm mình”: vẽ hình/chữ lên tay hoặc tờ giấy con thích cầm. Lưu ý: tối đa 4 hình/ngày để con không bị rối.',
  },
  {
    num: 9,
    title: 'Âm thanh trầm bổng, nhiều cung bậc cảm xúc',
    text: 'Phát âm rõ ràng, dứt khoát, có lên xuống, thể hiện cảm xúc — hạn chế nói đều đều làm con nhàm chán.',
    example: 'Không nói “cá” đều đều, mà nhấn mạnh “CÁ!” thật to, rõ — dấu sắc luôn là âm bổng.',
  },
  {
    num: 10,
    title: 'Kết hợp âm nhạc, thơ ca và trò chơi',
    text: 'Đưa bài dạy vào thơ, nhạc, trò chơi để con học mà tưởng như đang chơi.',
    example: 'Thơ vuốt đuôi: Yêu mẹ, Bắp cải xanh, Bạn mới. Trò chơi: con cá vàng bơi, cua bò cua kẹp, vuốt ve, thổi bong bóng, “ba ba ba”, “phù mưa”. Bài hát: Con gì kêu làm sao, Con gà trống, Một con vịt, Meo meo meo.',
  },
];

export const easyWords = [
  { word: 'Cá', cue: 'Bàn tay làm động tác cá bơi (chụm hai bàn tay lượn sóng).', tip: 'Nhấn “CÁ!” thật to, âm bổng.' },
  { word: 'Gà', cue: '“Ò ó o” + hai tay đưa lên miệng làm mỏ gà.', tip: 'Kéo dài “gà…à…à” nếu con chưa nói được.' },
  { word: 'Bò', cue: '“Ủm bò” + đưa tay lên miệng rồi thả ra.', tip: 'Chơi con bò đồ chơi kêu “ủm bò”.' },
  { word: 'Vịt', cue: 'Hai tay chụp đập vào nhau, kêu “cạp cạp cạp”.', tip: 'Hát “Một con vịt” để con nhớ “cạp”.' },
  { word: 'Chì / A-chì', cue: 'Cầm bút chì đưa lên cao nói “A”, hạ xuống nói “chì”.', tip: 'Từ “chì” dễ hơn “bút chì”; âm “i” phát ra từ kẽ răng.' },
  { word: 'Xe', cue: 'Hai tay nắm lại vặn vặn như vặn ga xe máy.', tip: 'Kèm tiếng “brừm brừm” khi đẩy xe đồ chơi.' },
  { word: 'Ông', cue: 'Bàn tay vuốt cằm như vuốt râu ông.', tip: 'Há to miệng rồi ngậm lại, phồng má khi phát âm.' },
  { word: 'Ong', cue: 'Chụm ngón cái và ngón trỏ, giơ 3 ngón còn lại làm cánh ong.', tip: 'Kêu “vo ve” khi bay quanh con.' },
  { word: 'Bà', cue: 'Bàn tay chống gậy, khom lưng như bà đi.', tip: 'Gắn với người thật: mỗi lần gặp bà, mẹ nói “Bà!” thật vui.' },
  { word: 'Ba', cue: 'Vẫy tay, chỉ vào ba khi ba xuất hiện.', tip: 'Tận dụng lúc ba đi làm về: “Ba! Ba!”.' },
  { word: 'Cô', cue: 'Vòng tay, cúi đầu nhẹ như chào cô.', tip: 'Chu tròn môi như chữ Ô; kéo dài “cô…ô…ô”.' },
  { word: 'Dù', cue: 'Hai tay làm động tác che ô trên đầu.', tip: 'Dùng khi đi nắng/ mưa thật để con có trải nghiệm.' },
  { word: 'Đi', cue: 'Bước chân tại chỗ, vỗ tay “đi, đi”.', tip: 'Nói “đi” mỗi lần ra khỏi cửa, khi đi dạo.' },
  { word: 'Ốồ', cue: 'Hai tay ôm má, mở to mắt ngạc nhiên.', tip: 'Dùng khi lộ ra món đồ/bất ngờ — con rất thích.' },
  { word: 'Cạp', cue: 'Hai tay đập đập như mỏ vịt.', tip: 'Tượng thanh dễ bật hơn từ “vịt”.' },
  { word: 'Gâu', cue: 'Hai tay giơ lên như tai chó, “gâu gâu”.', tip: 'Bắt chước tiếng chó kêu khi thấy chó thật/ tranh chó.' },
  { word: 'Meo', cue: 'Vuốt tay ra như râu mèo, “meo meo”.', tip: 'Hát “Meo meo meo” mỗi ngày.' },
  { word: 'Ò ó o', cue: 'Hai tay đưa lên miệng làm mỏ gà.', tip: 'Kéo dài thành tiếng gà gáy thật vui tai.' },
];

export const mouthExercises = {
  title: 'Bài tập cơ phát âm & hơi thở',
  intro:
    'Trước khi bật âm, con cần “bộ máy nói” khỏe: hơi thở ra dài, môi – lưỡi linh hoạt và biết ngậm – hút. Mỗi ngày 5 phút, biến thành trò chơi.',
  groups: [
    {
      name: '1. Khẩu hình miệng',
      items: [
        'Chu miệng tròn như chữ “Ô” (thổi/ hôn gió) — giữ 3–5 giây.',
        'Há miệng to chữ “A” rồi khép miệng lại.',
        'Bặm môi, phồng má rồi xì hơi ra.',
        'Đưa lưỡi lên – xuống, sang phải – sang trái (nhìn gương cùng mẹ).',
      ],
    },
    {
      name: '2. Thổi ra – hít vào',
      items: [
        'Đặt tờ giấy màu/ khăn giấy trước mặt con; mẹ thổi cho giấy bay rồi chờ con thổi theo.',
        'Thổi bong bóng xà phòng, thổi nến đồ chơi, thổi bóng bàn trên bàn, thổi thuyền giấy trong chậu nước.',
        'Thổi “phù” thật dài vào lòng bàn tay con để con cảm nhận hơi gió; sau đó con thổi lại vào tay mẹ.',
        'Tập hít: ngậm miệng, ngửi mùi chai dầu gió/ nước hoa, hít một hơi sâu rồi thở ra.',
      ],
    },
    {
      name: '3. Hút ống hút (3 bước + cách hỗ trợ)',
      items: [
        'Bước 1: bắt chước khẩu hình — chu miệng, thổi ra và hít vào.',
        'Bước 2: thổi ra – hít vào với tờ giấy màu/ khăn giấy trước mặt.',
        'Bước 3: thực hành ống hút với sữa/ thức uống con thích — mẹ làm khẩu hình hút vào – thổi ra cho con bắt chước; một tay mẹ giữ bình, hỗ trợ con cầm; bóp nhẹ hộp sữa để sữa dâng lên giúp con lúc đầu; tăng dần 2 → 3 → 5 phút mỗi lần uống.',
        'Nếu con chưa ngậm kín: cho con chơi thổi “sùng sục” vào ly nước ít nước với ống hút; tập ngậm miệng thở mũi; thử nhiều loại thức uống con thích (sinh tố, sữa chua uống, nước cam…).',
        'Kiên trì mỗi ngày vào giờ uống sữa; đổi vị để con có động lực. Có bé 5 tuổi chỉ cần 1 tuần luyện là hút được.',
      ],
    },
  ],
};

export const vocabularyThemes = [
  { theme: 'Con vật', words: ['chó', 'mèo', 'gà', 'vịt', 'cá', 'chim', 'bò', 'heo', 'voi', 'hổ'], cue: 'Dùng mô hình, tranh, video con vật có tiếng kêu thật; bắt chước tiếng kêu trước (gâu, meo, cạp, ò ó o).' },
  { theme: 'Người thân – người quen', words: ['ba', 'mẹ', 'bà', 'ông', 'cô', 'chú', 'dì', 'anh', 'em', 'bạn'], cue: 'Dùng ảnh chụp thật của từng người trong điện thoại hoặc in ra; hỏi “Ai đây?”.' },
  { theme: 'Đồ vật quanh nhà', words: ['ly', 'cốc', 'thìa', 'bát', 'ghế', 'bàn', 'giường', 'cửa', 'đèn', 'quạt'], cue: 'Dạy ngay tại nơi đồ vật hiện diện — “Trong nhà có gì dạy con cái đó”.' },
  { theme: 'Đồ chơi – đồ dùng của con', words: ['bóng', 'xe', 'sách', 'búp bê', 'khối', 'bút', 'mũ', 'nón', 'giày', 'dép', 'áo', 'quần'], cue: 'Mỗi lần mặc/ cởi/ chơi, gọi tên món đồ; dán nhãn hình lên hộp đồ chơi.' },
  { theme: 'Hành động', words: ['ăn', 'uống', 'ngủ', 'đi', 'ngồi', 'đứng', 'lấy', 'đưa', 'mở', 'đóng', 'bế', 'ôm'], cue: 'Vừa làm vừa nói; hỏi “Con đang làm gì vậy?” và mớm cụm 2 tiếng (ăn cơm, đi ngủ, rửa tay).' },
  { theme: 'Ăn uống', words: ['cơm', 'sữa', 'nước', 'cháo', 'trứng', 'cá', 'thịt', 'chuối', 'cam', 'bánh', 'kẹo'], cue: 'Gọi tên món ăn ngay trong bữa ăn; tạo nhu cầu để con xin món mình thích.' },
  { theme: 'Cơ thể', words: ['mắt', 'mũi', 'miệng', 'tai', 'tay', 'chân', 'tóc', 'đầu', 'bụng', 'răng'], cue: 'Chơi “đâu rồi?”: mẹ hỏi “Mắt con đâu?”, con chỉ; soi gương, tắm, mặc quần áo.' },
  { theme: 'Phương tiện – ngoài đường', words: ['xe', 'xe máy', 'ô tô', 'xe buýt', 'máy bay', 'tàu', 'thuyền', 'đèn'], cue: 'Đi dạo/ nhìn cửa sổ, chỉ và gọi tên; kèm tiếng “brừm brừm”, “tu tu”.' },
  { theme: 'Từ xã hội – lễ phép', words: ['ạ', 'dạ', 'vâng', 'chào', 'cảm ơn', 'xin', 'không', 'có', 'thích', 'giỏi'], cue: 'Dạy trong đúng tình huống thật mỗi ngày; người lớn làm gương và khen ngay.' },
];

export const troubleshooting = {
  intro:
    '10 tình huống “khó” ba mẹ hay gặp nhất, kèm cách hiểu nguyên nhân và các bước xử lý cụ thể. Mỗi thẻ gắn với bài học tương ứng trong Lộ trình.',
  cards: [
    {
      num: 1,
      title: 'Con chưa nhìn vào mắt',
      symptom: 'Con quay mặt đi, chỉ nhìn đồ vật, không nhìn ba mẹ khi nói chuyện.',
      cause: 'Con chưa thấy khuôn mặt người “đáng xem” bằng đồ vật; có thể do quá tải cảm giác hoặc chưa quen tương tác.',
      dos: [
        'Hạ người xuống ngang tầm mắt con, đưa mặt vào vùng nhìn của con.',
        'Đặt món con thích cạnh mặt bạn; chờ con nhìn 1–2 giây rồi mới đưa/thổi.',
        'Làm khuôn mặt bạn “đáng xem”: đội mũ, dán sticker lên trán, giả tiếng con vật.',
        'Tận dụng lúc con đưa đồ: giữ món đồ ngang tầm mắt, chờ con nhìn mới đưa lại.',
        'Khen ngay khi con nhìn — “Yeh!”, cụng trán, cười thật tươi.',
      ],
      donts: ['Đừng quát “nhìn mẹ đi!” liên tục.', 'Đừng ép con nhìn lâu hay phạt khi con quay đi.'],
      link: '0.1',
    },
    {
      num: 2,
      title: 'Gọi tên mãi con không quay lại',
      symptom: 'Ba mẹ gọi tên nhiều lần, con vẫn mải chơi như không nghe thấy.',
      cause: 'Con chưa học được rằng tên mình là tín hiệu giao tiếp; đôi khi vì bị gọi quá nhiều lần nên “tắt tai”, hoặc đang quá tập trung vào màn hình.',
      dos: [
        'Tắt TV/ điện thoại trước khi tập; gọi 1 lần thật gọn “Bin ơi!” rồi chờ 5 giây.',
        'Đứng gần (1–2 bước) hoặc phía sau con; nếu con không quay, tiến lại chạm vai/ tạo tiếng động vui.',
        'Mỗi lần con quay lại: khen và thưởng ngay món con thích/ trò chơi tiếp tục.',
        'Luyện lúc con vui vẻ, tỉnh táo 5–10 lần/ngày, mỗi lần 1 phút.',
        'Đổi thành trò “trốn tìm gọi tên” để việc gọi tên luôn đi kèm niềm vui.',
      ],
      donts: ['Đừng gọi dồn dập 5–10 lần liền.', 'Đừng chỉ gọi tên để mắng hay sai việc.'],
      link: '0.2',
    },
    {
      num: 3,
      title: 'Con chưa chịu bật âm / chỉ nói khẩu hình',
      symptom: 'Con mấp máy môi theo mẹ nhưng không ra tiếng, hoặc chưa nói được từ nào; có bé chưa hút được ống hút.',
      cause: 'Cơ miệng – hơi thở còn yếu; chưa cảm nhận được độ rung của âm thanh; từ dạy chưa đủ dễ hoặc ba mẹ chưa chờ đủ lâu.',
      dos: [
        'Luyện thổi bong bóng, thổi nến, thổi giấy, hút ống hút với thức uống con thích (mỗi ngày 5 phút).',
        'Đặt tay con lên cổ họng mẹ khi mẹ phát âm để cảm nhận độ rung.',
        'Chọn từ thật dễ (a, ba, bà, cá, gà, meo, cạp), khẩu hình rõ, nhấn giọng, âm bổng.',
        'Sau mỗi lần mẫu, chờ con 5 giây; lặp lại 2–3 lần rồi đổi trò.',
        'Khen mọi nỗ lực, dù con chỉ bật ra hơi hay âm chưa rõ.',
      ],
      donts: ['Đừng bắt con nói lại 10 lần liền.', 'Đừng dạy nhiều từ khó trong một buổi.'],
      link: '1.1',
    },
    {
      num: 4,
      title: 'Con nhại lời như “vẹt”',
      symptom: 'Mẹ hỏi “Con gì đây?” — con nhại lại “Con gì đây?” thay vì trả lời “Con chó”.',
      cause: 'Hai dạng: (1) con chưa hiểu câu hỏi/ chưa biết tên đồ vật; (2) con biết câu trả lời nhưng quen nhại lại.',
      dos: [
        'Phân biệt dạng nào: thử yêu cầu con “lấy cho mẹ con chó”. Nếu con không lấy được → đang ở dạng 1, hãy dạy hiểu (chỉ, lấy, chọn) trước.',
        'Dạng 2: nói câu trả lời dính liền sau câu hỏi, nhấn mạnh câu trả lời: “Con gì đây? — CON CHÓ!”.',
        'Với con nói được câu 4–5 từ: “Con gì đây? — ĐÂY LÀ CON CHÓ” để con nhại lại thành câu trả lời đúng.',
        'Dùng vuốt đuôi thụt lùi: mẹ nói “Con muốn…” chờ con nói “ăn bánh”; lần sau mớm ít hơn.',
        'Dùng thẻ hình, đồ thật, hình vẽ, “xăm mình” để con ghi nhớ câu trả lời.',
      ],
      donts: ['Đừng mắng “đừng nhại nữa!”.', 'Đừng hỏi câu quá khó so với vốn từ của con.'],
      link: '2.6',
    },
    {
      num: 5,
      title: 'Con chỉ nói tiếng Anh, không nói tiếng Việt',
      symptom: 'Con trả lời tiếng Anh (red, car, dog…), học rất nhanh qua TV/ iPad nhưng không dùng tiếng Việt.',
      cause: 'Máy móc/ màn hình dễ đáp ứng hơn con người; tiếng Anh không có dấu, cung giọng phẳng nên trẻ xử lý dễ hơn tiếng Việt; hình ảnh sinh động tạo “kích thích đôi”.',
      dos: [
        'Không cấm tiếng Anh — hãy giảm màn hình tiếng Anh một chiều, tăng tương tác người – người bằng tiếng Việt.',
        'Dạy từ vựng tiếng Việt trước: con nói “Red” → mẹ nói ngay “Màu đỏ” (không nói con sai), rồi mớm “Màu… đỏ” chờ con nói “đỏ”.',
        'Ráp câu trả lời vào câu hỏi: “Màu gì đây? Màu đỏ” → con nhắc đuôi → mẹ mớm “Màu…” → con tự nói “màu đỏ”.',
        'Lấy tiếng Anh làm phần thưởng: con nói tiếng Việt trước, sau đó được xem/ chơi tiếng Anh một lúc.',
        'Mỗi ngày 5 phút ôn thẻ từ song ngữ Việt – Anh theo chủ đề.',
      ],
      donts: ['Đừng cấm đoán tiếng Anh hoàn toàn (dễ phản ứng ngược).', 'Đừng để con học một mình với màn hình nhiều giờ.'],
      link: '5.4',
    },
    {
      num: 6,
      title: 'Con không tập trung, ngồi không yên',
      symptom: 'Con chạy lòng vòng, lật đật bỏ đi giữa buổi học, không nhìn vào bài.',
      cause: 'Thời lượng buổi học quá dài so với tuổi; phòng nhiều đồ chơi gây nhiễu; con chưa có “nghi thức vào học”; hoặc con đang đói/ mệt.',
      dos: [
        'Bắt đầu 2–3 phút, kết thúc trước khi con mất kiên nhẫn; tăng dần lên 10–15 phút.',
        'Cất hết đồ chơi không dùng tới lên cao; tắt TV; chọn góc học cố định, yên tĩnh.',
        'Tạo nghi thức quen thuộc: vỗ tay 3 cái, hát 1 câu, lật thẻ “Học nào!”.',
        'Đổi hoạt động nhanh: bài bật âm → trò vận động → khen thưởng.',
        'Khi con bỏ đi: nhẹ nhàng dẫn con về chỗ ngồi, không mắng, không giảng đạo lý.',
      ],
      donts: ['Đừng dùng điện thoại/ TV để dụ con ngồi yên.', 'Đừng kéo dài buổi học khi con đã mệt.'],
      link: '0.6',
    },
    {
      num: 7,
      title: 'Con ăn vạ để đòi thứ mình muốn',
      symptom: 'Không được đáp ứng là con lăn ra khóc, la hét, giãy dụa cả tiếng đồng hồ; dỗ ngọt không nghe, nạt cũng không nghe.',
      cause: 'Con chưa có cách nói/ yêu cầu; hoặc con đã “học” được rằng khóc đủ lâu sẽ được chiều (đặc biệt khi ở nhà với người cưng chiều).',
      dos: [
        'Kiểm tra trước xem con có đói, đau hay khó chịu trong người không — nếu có, hãy ôm con, cho ăn/ thoa dầu, đừng tảng lờ.',
        'Nếu con đòi đồ: bình tĩnh ngồi gần, ánh mắt không rời con nhưng không đáp ứng yêu cầu bằng cơn khóc; chờ con dịu lại.',
        'Khi con dịu: mớm câu yêu cầu “Mẹ ơi, cho con…” hoặc “Con chỉ vào đi”; con nói/ chỉ được thì đưa (hoặc thỏa hiệp “nếu… thì…”).',
        'Ôm con thật chặt vào lòng, vuốt ve và nói “bình tĩnh” bằng giọng nhẹ nhàng — truyền năng lượng bình tĩnh cho con.',
        'Thống nhất giới hạn và nội quy với cả gia đình; làm bảng “Nếu… thì…” có kèm hình ảnh.',
      ],
      donts: ['Đừng la mắng, đánh hay dọa nạt — “lửa không dập được lửa”.', 'Đừng bỏ mặc hoàn toàn (không rời mắt) hay chiều theo ngay lập tức để con ngừng khóc.', 'Đừng mong hết sau một sớm một chiều — cần thời gian và nhất quán.'],
      link: '2.3',
    },
    {
      num: 8,
      title: 'Con ăn vạ vì khó chịu trong người',
      symptom: 'Con khóc, gào, giãy dụa không rõ lý do, không liên quan đến đòi hỏi gì cụ thể.',
      cause: 'Con đói, đau bụng, mọc răng, mệt hoặc quá tải cảm giác — nhưng con chưa biết nói nên chỉ khóc.',
      dos: [
        'Ôm ấp vỗ về, ôm con vào lòng thật chặt để con an tâm.',
        'Cho con ăn/ uống món con thích nếu nghi con đói.',
        'Thoa dầu vào bụng hoặc vị trí con có vẻ đau.',
        'Ở bên con, đừng rời bỏ con ngay cả khi dỗ dành mà con chưa nín.',
        'Sau khi con bình tĩnh, dạy con nói/ chỉ “đau”, “đói”, “mệt” để lần sau con biết cách báo.',
      ],
      donts: ['Đừng dùng cách tảng lờ khi con đang khó chịu vì đau/ đói — rất nguy hiểm.', 'Đừng quát con vì con không nín được.'],
      link: '4.3',
    },
    {
      num: 9,
      title: 'Con sợ sai, không dám nói',
      symptom: 'Con hiểu nhiều, biết nhưng không dám mở lời, nhất là trước người lạ; nói ngọng nên ngại nói.',
      cause: 'Con biết mình nói chưa rõ, sợ người khác cười/ không hiểu; bị nhắc lỗi nhiều lần trước mặt người khác.',
      dos: [
        'Không nói điểm hạn chế của con trước mặt người khác; tìm điểm mạnh để khen thật cụ thể.',
        'Tạo tình huống con chắc chắn thành công (câu dễ, đồ vật quen) để con có trải nghiệm “nói là được khen”.',
        'Khen mọi nỗ lực, kể cả khi phát âm chưa rõ; đừng bắt con nói lại nhiều lần.',
        'Dạy con câu tự tin vui vẻ nếu bị trêu: “Mình nói hơi ngọng tí nhưng mình dễ thương mà!”.',
        'Luyện nói trong nhóm nhỏ, người quen trước; tăng dần người lạ.',
      ],
      donts: ['Đừng sửa lỗi phát âm gắt gỏng hay cười khi con nói sai.', 'Đừng ép con biểu diễn trước đám đông.'],
      link: '3.3',
    },
    {
      num: 10,
      title: 'Con chỉ kéo tay người lớn, không chỉ/ không nói',
      symptom: 'Muốn gì con kéo tay mẹ đặt lên đồ vật hoặc kéo mẹ đi lấy, không nhìn mắt, không chỉ ngón trỏ, không nói.',
      cause: 'Người lớn luôn đoán ý và làm giúp ngay, nên con không có lý do phải chỉ/ nói; hoặc con chưa biết chỉ ngón trỏ.',
      dos: [
        'Để đồ con thích trong tầm nhìn nhưng ngoài tầm với; chờ con ra tín hiệu trước khi đưa.',
        'Khi con kéo tay: nhẹ nhàng đưa tay con về tư thế chỉ ngón trỏ, hỏi “Con muốn gì?” và mớm “Mẹ ơi, cho con…”.',
        'Giảm dần giúp đỡ: cầm cổ tay → chạm khuỷu → làm mẫu → chờ con tự chỉ/ nói.',
        'Tạo tình huống “bí”: hộp đóng chặt, xe kẹt, bong bóng hết hơi, đồ ăn trong hộp trong suốt.',
        'Khen ngay mỗi lần con chỉ hoặc nói, dù chỉ là âm “ơ” kèm ánh mắt.',
      ],
      donts: ['Đừng đưa ngay khi con chưa ra tín hiệu.', 'Đừng “lì” quá mức khiến con thất vọng, khóc — hãy chờ một nhịp rồi hỗ trợ nhẹ.'],
      link: '0.7',
    },
  ],
};

export const credits = {
  title: 'Nguồn và lời cảm ơn',
  paragraphs: [
    'Toàn bộ nội dung chuyên môn được biên soạn lại từ cuốn “HDPH L2 – Hướng dẫn phụ huynh dạy trẻ chậm nói – dạy trẻ tự kỷ” của cô An Khánh Nhung. Bản quyền nội dung gốc thuộc về tác giả.',
    'Trong sách, tác giả trích dẫn và cảm ơn những chia sẻ từ: BS Phan Thiệu Xuân Giang (chuyên gia tâm lý thần kinh, Hội thảo Giáo dục Đặc biệt tại Perth, Australia, 6/2017) về trẻ tự kỷ và tiếng Anh; cô Cao Thu Hằng (Hiệu trưởng trường Mầm non Hòa Nhập Happy House, Hà Nội) về nhại lời; cô Thúy (Gà ta) về dạy dấu lớn – dấu bé; cô Diễm (Phú Yên) về kỹ năng đặt câu hỏi; cô Hồng và cô Nga (Cơ sở 1) về kỹ thuật kích âm và tập hút ống hút.',
    'Bản website này sắp xếp lại theo lộ trình 6 chặng cho trẻ 16–30 tháng, thêm bảng kiểm tra, kế hoạch 12 tuần, buổi học mẫu và cẩm nang xử lý để ba mẹ dễ áp dụng tại nhà. Nếu có điều kiện, ba mẹ hãy tìm đọc bản gốc và tham khảo ý kiến chuyên gia tâm lý – giáo dục đặc biệt – âm ngữ trị liệu cho riêng con mình.',
  ],
};
