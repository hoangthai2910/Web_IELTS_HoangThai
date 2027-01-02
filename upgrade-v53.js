/* ==========================================================================
   Lucas Band 8.0 — Upgrade v53:
   1. Real Vietnamese Phrase & Word-by-Word Translator (fixes "Cụm từ của ...")
   2. AIO Clean Single-Focus Mode (auto-hides overlapping FABs while typing)
   3. ForumFlash (Huy Forum) + AIO Deep Collocations & 18 Confusable Pairs Vault
   ========================================================================== */
(() => {
  'use strict';

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));

  const say = (text, accent = 'en-GB', rate = 0.9) => {
    if (typeof window.v52SpeakHD === 'function') window.v52SpeakHD(text, accent, rate);
    else if (typeof window.speakText === 'function') window.speakText(text, accent, rate);
  };

  /* ========================================================================
     1. REAL ENGLISH -> VIETNAMESE PHRASE & WORD-BY-WORD TRANSLATOR
     ======================================================================== */
  const CORE_DICT_VI = {
    // Articles, prepositions, pronouns & grammar words
    'the': '(mạo từ xác định)', 'a': 'một', 'an': 'một',
    'in': 'trong', 'on': 'trên', 'at': 'tại', 'to': 'đến / để', 'for': 'cho / vì',
    'with': 'với', 'without': 'không có', 'by': 'bởi / bằng', 'from': 'từ',
    'of': 'của', 'about': 'về', 'into': 'vào trong', 'out': 'ra ngoài',
    'over': 'qua / vượt quá', 'under': 'dưới', 'between': 'giữa', 'among': 'trong số',
    'through': 'xuyên qua', 'during': 'trong suốt', 'before': 'trước khi', 'after': 'sau khi',
    'and': 'và', 'or': 'hoặc', 'but': 'nhưng', 'so': 'vì vậy', 'because': 'bởi vì',
    'my': 'của tôi', 'your': 'của bạn', 'our': 'của chúng ta', 'their': 'của họ', 'his': 'của anh ấy', 'her': 'của cô ấy',
    'this': 'này', 'that': 'đó', 'these': 'những ... này', 'those': 'những ... đó',
    // High-frequency collocation verbs
    'use': 'sử dụng / đi theo', 'using': 'sử dụng', 'used': 'đã sử dụng',
    'take': 'lấy / đi / thực hiện', 'make': 'tạo ra / làm', 'do': 'làm / thực hiện',
    'have': 'có', 'get': 'nhận được / trở nên', 'give': 'đưa / mang lại',
    'go': 'đi', 'come': 'đến', 'keep': 'giữ', 'put': 'đặt / mặc', 'set': 'thiết lập',
    'run': 'chạy / vận hành', 'walk': 'đi bộ', 'cross': 'băng qua', 'drive': 'lái xe',
    'ride': 'đi (xe đạp/buýt)', 'catch': 'bắt (xe/chuyến)', 'miss': 'bỏ lỡ',
    'buy': 'mua', 'sell': 'bán', 'pay': 'trả tiền', 'spend': 'chi tiêu / dành',
    'save': 'tiết kiệm / cứu', 'cost': 'tốn chi phí', 'earn': 'kiếm được',
    'eat': 'ăn', 'drink': 'uống', 'cook': 'nấu', 'order': 'đặt món / yêu cầu',
    'read': 'đọc', 'write': 'viết', 'speak': 'nói', 'listen': 'nghe', 'watch': 'xem',
    'learn': 'học', 'study': 'học tập / nghiên cứu', 'teach': 'dạy', 'understand': 'hiểu',
    'check': 'kiểm tra', 'find': 'tìm thấy', 'look': 'nhìn / tìm', 'wait': 'chờ đợi',
    'open': 'mở', 'close': 'đóng', 'start': 'bắt đầu', 'stop': 'dừng lại', 'finish': 'hoàn thành',
    'follow': 'tuân theo / đi theo', 'obey': 'tuân thủ', 'avoid': 'tránh', 'prevent': 'ngăn ngừa',
    'solve': 'giải quyết', 'reduce': 'giảm thiểu', 'increase': 'gia tăng', 'improve': 'cải thiện',
    'develop': 'phát triển', 'build': 'xây dựng', 'create': 'tạo ra', 'design': 'thiết kế',
    'protect': 'bảo vệ', 'preserve': 'bảo tồn', 'support': 'hỗ trợ / ủng hộ', 'provide': 'cung cấp',
    'offer': 'đề nghị / cung cấp', 'cause': 'gây ra', 'lead': 'dẫn đến', 'affect': 'ảnh hưởng',
    'boost': 'thúc đẩy', 'enhance': 'nâng cao', 'promote': 'quảng bá / thúc đẩy', 'encourage': 'khuyến khích',
    'enforce': 'thực thi', 'adopt': 'áp dụng', 'implement': 'triển khai', 'allocate': 'phân bổ',
    'mitigate': 'giảm nhẹ', 'exacerbate': 'làm trầm trọng thêm', 'foster': 'nuôi dưỡng', 'pose': 'đặt ra',
    'curb': 'kiềm chế', 'tackle': 'xử lý / giải quyết', 'address': 'giải quyết', 'maintain': 'duy trì',
    'achieve': 'đạt được', 'gain': 'đạt được', 'lose': 'mất', 'share': 'chia sẻ', 'join': 'tham gia',
    'visit': 'ghé thăm', 'book': 'đặt trước', 'pack': 'đóng gói', 'wear': 'mặc / đội', 'carry': 'mang theo',
    'clean': 'dọn sạch', 'wash': 'rửa / giặt', 'fix': 'sửa chữa', 'repair': 'sửa chữa', 'turn': 'bật / tắt / rẽ',
    // High-frequency adjectives & adverbs
    'good': 'tốt', 'bad': 'xấu / tệ', 'new': 'mới', 'old': 'cũ / già', 'big': 'lớn', 'small': 'nhỏ',
    'high': 'cao', 'low': 'thấp', 'long': 'dài', 'short': 'ngắn', 'fast': 'nhanh', 'slow': 'chậm',
    'safe': 'an toàn', 'dangerous': 'nguy hiểm', 'clean': 'sạch sẽ', 'fresh': 'tươi mới',
    'hot': 'nóng', 'cold': 'lạnh', 'warm': 'ấm áp', 'heavy': 'nặng / dày đặc', 'light': 'nhẹ',
    'public': 'công cộng', 'private': 'riêng tư', 'local': 'địa phương', 'global': 'toàn cầu',
    'modern': 'hiện đại', 'traditional': 'truyền thống', 'urban': 'đô thị', 'rural': 'nông thôn',
    'daily': 'hằng ngày', 'regular': 'đều đặn', 'healthy': 'lành mạnh', 'mental': 'tinh thần',
    'physical': 'thể chất', 'social': 'xã hội', 'economic': 'kinh tế', 'financial': 'tài chính',
    'environmental': 'môi trường', 'renewable': 'tái tạo', 'sustainable': 'bền vững',
    'significant': 'đáng kể', 'major': 'chính / lớn', 'main': 'chính', 'key': 'then chốt',
    'important': 'quan trọng', 'vital': 'thiết yếu', 'crucial': 'cốt yếu', 'effective': 'hiệu quả',
    'rapid': 'nhanh chóng', 'severe': 'nghiêm trọng', 'strict': 'nghiêm ngặt', 'free': 'miễn phí / tự do',
    'full': 'đầy đủ', 'busy': 'bận rộn', 'quiet': 'yên tĩnh', 'crowded': 'đông đúc', 'convenient': 'tiện lợi',
    'very': 'rất', 'more': 'hơn / thêm', 'most': 'nhất', 'always': 'luôn luôn', 'often': 'thường xuyên',
    'carefully': 'cẩn thận', 'safely': 'một cách an toàn', 'quickly': 'nhanh chóng', 'easily': 'dễ dàng',
    // Common nouns
    'people': 'mọi người', 'person': 'người', 'student': 'học sinh/sinh viên', 'teacher': 'giáo viên',
    'family': 'gia đình', 'friend': 'bạn bè', 'child': 'trẻ em', 'children': 'trẻ em',
    'time': 'thời gian', 'day': 'ngày', 'week': 'tuần', 'month': 'tháng', 'year': 'năm',
    'work': 'công việc', 'job': 'nghề nghiệp', 'life': 'cuộc sống', 'way': 'cách / con đường',
    'city': 'thành phố', 'town': 'thị trấn', 'street': 'đường phố', 'road': 'con đường',
    'home': 'nhà', 'house': 'ngôi nhà', 'room': 'căn phòng', 'school': 'trường học',
    'money': 'tiền bạc', 'price': 'giá cả', 'cost': 'chi phí', 'food': 'thức ăn', 'water': 'nước',
    'health': 'sức khỏe', 'problem': 'vấn đề', 'solution': 'giải pháp', 'idea': 'ý tưởng',
    'plan': 'kế hoạch', 'rule': 'quy tắc', 'law': 'luật pháp', 'skill': 'kỹ năng',
    'level': 'mức độ', 'rate': 'tỷ lệ', 'number': 'số lượng', 'amount': 'lượng',
    'impact': 'tác động', 'effect': 'ảnh hưởng', 'result': 'kết quả', 'change': 'sự thay đổi',
    'traffic': 'giao thông', 'bus': 'xe buýt', 'train': 'tàu hỏa', 'car': 'ô tô', 'ticket': 'vé',
    'weather': 'thời tiết', 'energy': 'năng lượng', 'nature': 'thiên nhiên', 'world': 'thế giới'
  };

  // Multi-word verb/prep phrase templates -> natural Vietnamese
  const PHRASE_PREFIX_PATTERNS = [
    [/^use\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `sử dụng / đi theo ${rest}`],
    [/^cross\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `băng qua ${rest}`],
    [/^take\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `lấy / đi bằng ${rest}`],
    [/^make\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tạo ra / thực hiện ${rest}`],
    [/^have\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `có ${rest}`],
    [/^go\s+to\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `đi tới ${rest}`],
    [/^wait\s+for\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `chờ đợi ${rest}`],
    [/^look\s+for\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tìm kiếm ${rest}`],
    [/^pay\s+for\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `trả tiền cho ${rest}`],
    [/^turn\s+on\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `bật ${rest}`],
    [/^turn\s+off\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tắt ${rest}`],
    [/^put\s+on\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `mặc / đeo ${rest}`],
    [/^focus\s+on\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tập trung vào ${rest}`],
    [/^rely\s+on\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `phụ thuộc vào ${rest}`],
    [/^lead\s+to\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `dẫn đến ${rest}`],
    [/^contribute\s+to\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `góp phần vào ${rest}`],
    [/^follow\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tuân theo ${rest}`],
    [/^check\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `kiểm tra ${rest}`],
    [/^avoid\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tránh ${rest}`],
    [/^solve\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `giải quyết ${rest}`],
    [/^reduce\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `giảm thiểu ${rest}`],
    [/^increase\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `gia tăng ${rest}`],
    [/^improve\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `cải thiện ${rest}`],
    [/^protect\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `bảo vệ ${rest}`],
    [/^build\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `xây dựng ${rest}`],
    [/^create\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tạo ra ${rest}`],
    [/^develop\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `phát triển ${rest}`],
    [/^provide\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `cung cấp ${rest}`],
    [/^support\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `hỗ trợ ${rest}`],
    [/^keep\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `giữ ${rest}`],
    [/^buy\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `mua ${rest}`],
    [/^book\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `đặt trước ${rest}`],
    [/^visit\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `ghé thăm ${rest}`],
    [/^open\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `mở ${rest}`],
    [/^close\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `đóng ${rest}`],
    [/^in\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `ở trong ${rest}`],
    [/^on\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `ở trên ${rest}`],
    [/^at\s+(?:the\s+|a\s+|an\s+)?(.+)$/i, (m, rest) => `tại ${rest}`]
  ];

  const EXTRA_COMMON_VI = {
    'feel': 'cảm thấy', 'feels': 'cảm thấy', 'felt': 'đã cảm thấy',
    'night': 'ban đêm', 'morning': 'buổi sáng', 'evening': 'buổi tối', 'afternoon': 'buổi chiều',
    'streetlight': 'đèn đường', 'streetlights': 'đèn đường',
    'neighborhood': 'khu dân cư', 'neighborhoods': 'các khu dân cư', 'neighbourhood': 'khu dân cư',
    'crosswalk': 'vạch sang đường', 'sidewalk': 'vỉa hè', 'pavement': 'vỉa hè',
    'pedestrian': 'người đi bộ', 'driver': 'tài xế', 'passenger': 'hành khách',
    'bright': 'sáng rực', 'dark': 'tối', 'warm': 'ấm áp', 'cool': 'mát mẻ',
    'walk': 'đi bộ', 'walking': 'đi bộ', 'talk': 'nói chuyện', 'think': 'suy nghĩ',
    'know': 'biết', 'see': 'nhìn thấy', 'hear': 'nghe thấy', 'live': 'sống', 'stay': 'ở lại',
    'need': 'cần', 'want': 'muốn', 'like': 'thích', 'love': 'yêu thích', 'help': 'giúp đỡ',
    'bring': 'mang lại', 'show': 'cho thấy', 'allow': 'cho phép', 'require': 'đòi hỏi',
    'become': 'trở thành', 'remain': 'vẫn duy trì', 'seem': 'dường như', 'appear': 'xuất hiện',
    // --- v77: Fill missing high-frequency word-by-word Vietnamese glosses ---
    'really': 'thực sự', 'very': 'rất', 'truly': 'thực sự', 'actually': 'thực ra', 'quite': 'khá',
    'rather': 'khá / hơn', 'almost': 'gần như', 'always': 'luôn luôn', 'never': 'chưa bao giờ',
    'often': 'thường xuyên', 'sometimes': 'thỉnh thoảng', 'usually': 'thường', 'already': 'đã rồi',
    'still': 'vẫn', 'just': 'vừa mới / chỉ', 'only': 'chỉ', 'also': 'cũng', 'too': 'cũng / quá',
    'even': 'thậm chí', 'ever': 'từng', 'again': 'lại lần nữa', 'here': 'ở đây', 'there': 'ở đó',
    'now': 'bây giờ', 'then': 'sau đó', 'today': 'hôm nay', 'tomorrow': 'ngày mai', 'yesterday': 'hôm qua',
    'soon': 'sớm thôi', 'later': 'sau này', 'early': 'sớm', 'late': 'muộn', 'fast': 'nhanh', 'slowly': 'chậm rãi',
    'quickly': 'nhanh chóng', 'easily': 'dễ dàng', 'clearly': 'rõ ràng', 'hardly': 'hầu như không',
    'especially': 'đặc biệt', 'finally': 'cuối cùng', 'suddenly': 'đột nhiên', 'completely': 'hoàn toàn',
    'totally': 'hoàn toàn', 'exactly': 'chính xác', 'simply': 'đơn giản', 'nearly': 'gần như',
    'deeply': 'sâu sắc', 'strongly': 'mạnh mẽ', 'widely': 'rộng rãi', 'directly': 'trực tiếp',
    'myself': 'bản thân tôi', 'yourself': 'bản thân bạn', 'himself': 'chính anh ấy', 'herself': 'chính cô ấy',
    'itself': 'chính nó', 'ourselves': 'chúng tôi tự', 'yourselves': 'các bạn tự', 'themselves': 'chính họ',
    'when': 'khi / lúc', 'where': 'nơi nào', 'why': 'tại sao', 'how': 'như thế nào', 'who': 'ai',
    'whom': 'ai (tân ngữ)', 'whose': 'của ai', 'which': 'cái nào / mà', 'what': 'cái gì',
    'while': 'trong khi', 'before': 'trước khi', 'after': 'sau khi', 'since': 'từ khi / vì',
    'until': 'cho đến khi', 'because': 'bởi vì', 'although': 'mặc dù', 'though': 'dù', 'unless': 'trừ khi',
    'whether': 'liệu rằng', 'if': 'nếu', 'once': 'một khi', 'whenever': 'bất cứ khi nào',
    'first': 'đầu tiên', 'second': 'thứ hai', 'third': 'thứ ba', 'fourth': 'thứ tư',
    'last': 'cuối cùng', 'next': 'tiếp theo', 'own': 'riêng mình', 'other': 'khác', 'another': 'một cái khác',
    'each': 'mỗi', 'every': 'mọi', 'both': 'cả hai', 'either': 'hoặc', 'neither': 'không cái nào',
    'many': 'nhiều', 'much': 'nhiều', 'some': 'một vài', 'any': 'bất kỳ', 'few': 'ít', 'little': 'nhỏ / ít',
    'more': 'nhiều hơn', 'most': 'nhất', 'less': 'ít hơn', 'least': 'ít nhất', 'enough': 'đủ',
    'several': 'một vài', 'all': 'tất cả', 'whole': 'toàn bộ', 'same': 'giống nhau', 'different': 'khác nhau',
    'great': 'tuyệt vời', 'big': 'lớn', 'small': 'nhỏ', 'long': 'dài', 'short': 'ngắn', 'high': 'cao', 'low': 'thấp',
    'good': 'tốt', 'better': 'tốt hơn', 'best': 'tốt nhất', 'bad': 'tệ', 'worse': 'tệ hơn', 'worst': 'tệ nhất',
    'new': 'mới', 'old': 'cũ / già', 'young': 'trẻ', 'real': 'thật', 'true': 'đúng', 'false': 'sai',
    'sure': 'chắc chắn', 'ready': 'sẵn sàng', 'happy': 'vui', 'glad': 'mừng', 'proud': 'tự hào',
    'excited': 'hào hứng', 'worried': 'lo lắng', 'tired': 'mệt mỏi', 'afraid': 'sợ', 'calm': 'bình tĩnh',
    'safe': 'an toàn', 'free': 'rảnh / tự do', 'busy': 'bận rộn', 'easy': 'dễ', 'hard': 'khó / chăm chỉ',
    'heavy': 'nặng', 'light': 'nhẹ / sáng', 'strong': 'mạnh', 'weak': 'yếu', 'clear': 'rõ ràng',
    'right': 'đúng / phải', 'left': 'trái / rời đi', 'wrong': 'sai', 'important': 'quan trọng',
    'useful': 'hữu ích', 'helpful': 'có ích', 'simple': 'đơn giản', 'special': 'đặc biệt',
    'finish': 'hoàn thành', 'finished': 'đã hoàn thành', 'start': 'bắt đầu', 'started': 'đã bắt đầu',
    'begin': 'bắt đầu', 'began': 'đã bắt đầu', 'stop': 'dừng lại', 'stopped': 'đã dừng',
    'try': 'cố gắng', 'tried': 'đã cố gắng', 'work': 'làm việc', 'worked': 'đã làm việc',
    'study': 'học', 'studied': 'đã học', 'learn': 'học được', 'learned': 'đã học', 'learnt': 'đã học',
    'make': 'làm / tạo', 'made': 'đã làm', 'take': 'lấy / đưa', 'took': 'đã lấy', 'taken': 'đã được lấy',
    'give': 'đưa / cho', 'gave': 'đã cho', 'given': 'đã cho', 'get': 'nhận / trở nên', 'got': 'đã nhận',
    'keep': 'giữ', 'kept': 'đã giữ', 'find': 'tìm thấy', 'found': 'đã tìm thấy',
    'tell': 'kể / nói', 'told': 'đã kể', 'say': 'nói', 'said': 'đã nói', 'ask': 'hỏi / nhờ', 'asked': 'đã hỏi',
    'write': 'viết', 'wrote': 'đã viết', 'written': 'đã viết', 'read': 'đọc', 'speak': 'nói', 'spoke': 'đã nói',
    'meet': 'gặp', 'met': 'đã gặp', 'send': 'gửi', 'sent': 'đã gửi', 'spend': 'dành / tiêu', 'spent': 'đã dành',
    'build': 'xây dựng', 'built': 'đã xây', 'grow': 'phát triển', 'grew': 'đã lớn lên',
    'remember': 'nhớ', 'forget': 'quên', 'forgot': 'đã quên', 'understand': 'hiểu', 'understood': 'đã hiểu',
    'essay': 'bài luận', 'essays': 'các bài luận', 'task': 'nhiệm vụ', 'test': 'bài kiểm tra', 'exam': 'kỳ thi',
    'idea': 'ý tưởng', 'ideas': 'các ý tưởng', 'reason': 'lý do', 'problem': 'vấn đề', 'solution': 'giải pháp',
    'time': 'thời gian', 'day': 'ngày', 'week': 'tuần', 'month': 'tháng', 'year': 'năm', 'life': 'cuộc sống',
    'world': 'thế giới', 'home': 'nhà', 'house': 'ngôi nhà', 'room': 'phòng', 'school': 'trường học',
    'job': 'công việc', 'money': 'tiền', 'friend': 'bạn bè', 'family': 'gia đình', 'people': 'mọi người',
    'child': 'đứa trẻ', 'children': 'trẻ em', 'student': 'học sinh', 'teacher': 'giáo viên',
    'book': 'sách', 'story': 'câu chuyện', 'place': 'nơi chốn', 'city': 'thành phố', 'country': 'đất nước',
    'way': 'cách / đường', 'thing': 'điều / thứ', 'things': 'những thứ', 'part': 'phần', 'side': 'mặt / phía',
    'point': 'điểm', 'fact': 'sự thật', 'mind': 'tâm trí', 'heart': 'trái tim', 'hand': 'bàn tay',
    'able': 'có thể', 'back': 'quay lại', 'away': 'rời xa', 'down': 'xuống', 'up': 'lên', 'out': 'ra ngoài',
    'off': 'tắt / rời', 'over': 'qua / hơn', 'under': 'dưới', 'around': 'xung quanh', 'through': 'xuyên qua',
    'across': 'băng qua', 'between': 'ở giữa', 'among': 'trong số', 'without': 'không có', 'within': 'trong vòng',
    'against': 'chống lại', 'toward': 'hướng về', 'towards': 'hướng về', 'during': 'trong suốt', 'about': 'về'
  };

  let vocabMapCache = null;
  function getVocabMap() {
    if (vocabMapCache && vocabMapCache.size > 100) return vocabMapCache;
    const map = new Map();
    try {
      const list = (typeof window.getAllVocab === 'function')
        ? window.getAllVocab()
        : (typeof BASE_VOCAB !== 'undefined' && Array.isArray(BASE_VOCAB) ? BASE_VOCAB : []);
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        if (!item || !item.word) continue;
        const k = String(item.word).toLowerCase().trim();
        const vi = String(item.meaning || item.vi || '').split(/[;(]/)[0].trim();
        if (k && vi && !map.has(k)) map.set(k, vi);
      }
    } catch {}
    vocabMapCache = map;
    return map;
  }

  function lookupWordVi(token, wordObj) {
    const clean = String(token || '').toLowerCase().replace(/^[^a-z]+|[^a-z'-]+$/g, '');
    if (!clean) return '';
    if (wordObj && wordObj.word) {
      const kw = String(wordObj.word).toLowerCase().trim();
      if (clean === kw || clean === kw + 's' || clean === kw + 'es' || clean === kw + 'ed' || clean === kw + 'ing') {
        return String(wordObj.meaning || wordObj.vi || '').split(/[;,(]/)[0].trim();
      }
    }
    if (EXTRA_COMMON_VI[clean]) return EXTRA_COMMON_VI[clean];
    if (CORE_DICT_VI[clean]) return CORE_DICT_VI[clean];
    const vmap = getVocabMap();
    if (vmap.has(clean)) return vmap.get(clean);
    // Try morphological stems (plural / verb forms)
    const stems = [
      clean.replace(/ies$/, 'y'),
      clean.replace(/ves$/, 'f'),
      clean.replace(/es$/, ''),
      clean.replace(/s$/, ''),
      clean.replace(/ied$/, 'y'),
      clean.replace(/ed$/, ''),
      clean.replace(/ing$/, ''),
      clean.replace(/ing$/, 'e')
    ];
    for (const st of stems) {
      if (st.length < 3 || st === clean) continue;
      if (EXTRA_COMMON_VI[st]) return EXTRA_COMMON_VI[st];
      if (CORE_DICT_VI[st]) return CORE_DICT_VI[st];
      if (vmap.has(st)) return vmap.get(st);
    }
    return '';
  }

  // Strict pure-Vietnamese phrase translator: ONLY returns a translation if 100% pure Vietnamese (NEVER half-EN/half-VI!)
  function translateSegmentStrict(segment, wordObj) {
    const s = String(segment || '').trim();
    if (!s) return '';
    const tokens = s.split(/\s+/).filter(Boolean);
    if (tokens.length > 4) return ''; // Full sentences must use real exVi or live translation API!
    const mapped = [];
    for (const t of tokens) {
      const vi = lookupWordVi(t, wordObj);
      if (!vi) return ''; // Abort immediately if ANY word is untranslated -> zero mixed EN/VI!
      if (vi !== '(mạo từ xác định)') mapped.push({ raw: t, vi });
    }
    if (!mapped.length) return '';
    if (mapped.length === 2 && wordObj && tokens[tokens.length - 1].toLowerCase().startsWith(String(wordObj.word || '').toLowerCase())) {
      return `${mapped[1].vi} ${mapped[0].vi}`;
    }
    return mapped.map((x) => x.vi).join(' ');
  }

  function translatePhraseVi(phrase, wordObj) {
    const clean = String(phrase || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    // 1. Check ForumFlash curated phrases first
    const ffHit = FORUMFLASH_COLLOCS.find((x) => x.en.toLowerCase() === clean.toLowerCase());
    if (ffHit) return ffHit.vi;

    // 2. Only apply prefix templates for short 2–5 word collocations (never full sentences!)
    const wordCount = clean.split(/\s+/).length;
    if (wordCount <= 5 && !/[.!?]$/.test(clean)) {
      for (const [rx, fn] of PHRASE_PREFIX_PATTERNS) {
        const m = clean.match(rx);
        if (m && m[1]) {
          const restVi = translateSegmentStrict(m[1], wordObj);
          if (restVi) return fn(m[0], restVi);
        }
      }
      const strictSeg = translateSegmentStrict(clean, wordObj);
      if (strictSeg) return strictSeg;
    }

    // 3. Check cached live pure-Vietnamese translation in localStorage
    try {
      const cache = JSON.parse(localStorage.getItem('lucas_v54_vi_cache') || '{}');
      if (cache[clean]) return cache[clean];
    } catch {}

    // 4. Return empty string so we trigger async live pure-Vietnamese translation instead of mixed EN/VI
    return '';
  }

  async function fetchPureVietnamese(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean || clean.length < 3) return '';
    try {
      const cache = JSON.parse(localStorage.getItem('lucas_v54_vi_cache') || '{}');
      if (cache[clean]) return cache[clean];
    } catch {}

    let translated = '';
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          translated = data[0].map((seg) => (Array.isArray(seg) ? seg[0] : '')).join('').trim();
        }
      }
    } catch {}

    if (translated && translated.toLowerCase() !== clean.toLowerCase()) {
      try {
        const cache = JSON.parse(localStorage.getItem('lucas_v54_vi_cache') || '{}');
        const keys = Object.keys(cache);
        if (keys.length > 600) delete cache[keys[0]];
        cache[clean] = translated;
        localStorage.setItem('lucas_v54_vi_cache', JSON.stringify(cache));
      } catch {}
    }
    return translated;
  }

  window.v53TranslatePhrase = translatePhraseVi;
  window.v54FetchPureVi = fetchPureVietnamese;
  window.v54LookupWordVi = lookupWordVi;

  /* ========================================================================
     2. FORUMFLASH (HUY FORUM) + AIO COLLOCATIONS & CONFUSABLE PAIRS DATA
     ======================================================================== */
  const FORUMFLASH_COLLOCS = [
    { band: '8.0', topic: 'Education', en: 'cultivate lifelong learning habits', ipa: '/ˈkʌl.tɪ.veɪt ˈlaɪf.lɒŋ ˈlɜː.nɪŋ ˈhæb.ɪts/', vi: 'nuôi dưỡng thói quen học tập suốt đời', ex: 'Schools should cultivate lifelong learning habits rather than rote memorization.', exVi: 'Trường học nên nuôi dưỡng thói quen học tập suốt đời thay vì học vẹt.', tip: 'ForumFlash tip: "cultivate" (vun trồng) đi với habits/skills cực sang.' },
    { band: '8.0', topic: 'Environment', en: 'curb greenhouse gas emissions', ipa: '/kɜːb ˈɡriːn.haʊs ɡæs ɪˈmɪʃ.ənz/', vi: 'kiềm chế lượng khí thải nhà kính', ex: 'Strict carbon pricing is needed to curb greenhouse gas emissions.', exVi: 'Cần áp giá carbon nghiêm ngặt để kiềm chế lượng khí thải nhà kính.', tip: 'Dùng "curb" thay cho "stop/reduce" trong bài Môi trường.' },
    { band: '8.5', topic: 'Society', en: 'bridge the digital divide', ipa: '/brɪdʒ ðə ˈdɪdʒ.ɪ.təl dɪˈvaɪd/', vi: 'thu hẹp khoảng cách số (giữa thành thị và nông thôn)', ex: 'Affordable broadband helps bridge the digital divide in rural provinces.', exVi: 'Internet giá rẻ giúp thu hẹp khoảng cách số ở các tỉnh nông thôn.', tip: 'Cụm tủ Band 8.5 của Huy Forum cho chủ đề Công nghệ & Bất bình đẳng.' },
    { band: '8.0', topic: 'Economy', en: 'stimulate sustainable economic growth', ipa: '/ˈstɪm.jə.leɪt səˈsteɪ.nə.bəl ˌiː.kəˈnɒm.ɪk ɡrəʊθ/', vi: 'kích thích tăng trưởng kinh tế bền vững', ex: 'Green innovation can stimulate sustainable economic growth.', exVi: 'Đổi mới xanh có thể kích thích tăng trưởng kinh tế bền vững.', tip: 'Collocation chuẩn: stimulate + growth / demand / innovation.' },
    { band: '7.5', topic: 'Health', en: 'alleviate mental health strain', ipa: '/əˈliː.vi.eɪt ˈmen.təl helθ streɪn/', vi: 'làm dịu bớt áp lực sức khỏe tinh thần', ex: 'Flexible working hours help alleviate mental health strain among staff.', exVi: 'Giờ làm linh hoạt giúp làm dịu áp lực tinh thần cho nhân viên.', tip: 'Alleviate = làm giảm nhẹ (nỗi đau, áp lực, đói nghèo).' },
    { band: '8.0', topic: 'Urbanization', en: 'ease severe traffic congestion', ipa: '/iːz sɪˈvɪər ˈtræf.ɪk kənˈdʒes.tʃən/', vi: 'giảm bớt tình trạng ùn tắc giao thông nghiêm trọng', ex: 'Expanding metro networks is the surest way to ease severe traffic congestion.', exVi: 'Mở rộng mạng lưới tàu điện ngầm là cách chắc chắn nhất để giảm ùn tắc.', tip: 'Tránh nói "solve traffic jam" → dùng "ease traffic congestion".' },
    { band: '8.5', topic: 'Technology', en: 'render manual jobs obsolete', ipa: '/ˈren.dər ˈmæn.ju.əl dʒɒbz ˌɒb.səˈliːt/', vi: 'khiến các công việc chân tay trở nên lỗi thời', ex: 'Rapid automation may render repetitive manual jobs obsolete.', exVi: 'Tự động hóa nhanh có thể khiến các công việc lặp lại trở nên lỗi thời.', tip: 'Cấu trúc Band 8.5: render + O + Adj (làm cho cái gì trở nên...).' },
    { band: '8.0', topic: 'Government', en: 'impose stringent penalties on', ipa: '/ɪmˈpəʊz ˈstrɪn.dʒənt ˈpen.əl.tiz ɒn/', vi: 'áp đặt các hình phạt nghiêm khắc lên', ex: 'Authorities must impose stringent penalties on factories that dump toxic waste.', exVi: 'Chính quyền phải áp đặt hình phạt nghiêm khắc lên nhà máy xả thải độc hại.', tip: 'Nhớ giới từ: impose + penalty/tax + ON someone.' },
    { band: '7.5', topic: 'Media', en: 'disseminate misleading information', ipa: '/dɪˈsem.ɪ.neɪt ˌmɪsˈliː.dɪŋ ˌɪn.fəˈmeɪ.ʃən/', vi: 'phát tán thông tin sai lệch', ex: 'Unregulated algorithms can rapidly disseminate misleading information.', exVi: 'Thuật toán thiếu kiểm soát có thể phát tán nhanh thông tin sai lệch.', tip: 'Disseminate (C2) thay cho "spread" trong chủ đề Mạng xã hội.' },
    { band: '8.0', topic: 'Culture', en: 'erode traditional cultural values', ipa: '/ɪˈrəʊd trəˈdɪʃ.ən.əl ˈkʌl.tʃər.əl ˈvæl.juːz/', vi: 'làm xói mòn các giá trị văn hóa truyền thống', ex: 'Consumerism can gradually erode traditional cultural values.', exVi: 'Chủ nghĩa tiêu dùng có thể dần làm xói mòn giá trị văn hóa truyền thống.', tip: 'Erode (xói mòn) dùng cực hay cho trust, values, heritage.' },
    { band: '8.0', topic: 'Work', en: 'foster a collaborative workplace', ipa: '/ˈfɒs.tər ə kəˈlæb.ə.rə.tɪv ˈwɜːk.pleɪs/', vi: 'xây dựng môi trường làm việc giàu tính hợp tác', ex: 'Open feedback helps leaders foster a collaborative workplace.', exVi: 'Phản hồi cởi mở giúp lãnh đạo xây dựng môi trường làm việc hợp tác.', tip: 'Dùng tốt cho cả Speaking Part 1–3 về Công việc.' },
    { band: '8.5', topic: 'Science', en: 'yield groundbreaking discoveries', ipa: '/jiːld ˈɡraʊndˌbreɪ.kɪŋ dɪˈskʌv.ər.iz/', vi: 'mang lại những khám phá mang tính đột phá', ex: 'Sustained space research can yield groundbreaking discoveries in medicine.', exVi: 'Nghiên cứu vũ trụ bền bỉ có thể mang lại khám phá đột phá trong y học.', tip: 'Yield (mang lại kết quả/lợi ích) + results / insights / discoveries.' }
  ];

  const CONFUSABLE_PAIRS = [
    { a: 'affect (v.)', aVi: 'tác động, ảnh hưởng đến', aEx: 'Noise pollution affects sleep quality.', b: 'effect (n.)', bVi: 'tác động, hệ quả (danh từ)', bEx: 'Noise has a harmful effect on sleep.' },
    { a: 'economic (adj.)', aVi: 'thuộc về nền kinh tế', aEx: 'Tourism boosts economic growth.', b: 'economical (adj.)', bVi: 'tiết kiệm (chi phí/nhiên liệu)', bEx: 'Electric scooters are very economical.' },
    { a: 'historic (adj.)', aVi: 'mang tính lịch sử, quan trọng', aEx: 'A historic climate agreement was signed.', b: 'historical (adj.)', bVi: 'thuộc về lịch sử / quá khứ', bEx: 'She reads historical novels.' },
    { a: 'adapt (v.)', aVi: 'thích nghi, điều chỉnh', aEx: 'Workers must adapt to AI tools.', b: 'adopt (v.)', bVi: 'áp dụng (chính sách) / nhận nuôi', bEx: 'Cities should adopt green transit.' },
    { a: 'complement (v.)', aVi: 'bổ sung hoàn hảo cho nhau', aEx: 'Online apps complement classroom study.', b: 'compliment (v./n.)', bVi: 'khen ngợi / lời khen', bEx: 'The examiner complimented her fluency.' },
    { a: 'principle (n.)', aVi: 'nguyên tắc, đạo lý', aEx: 'Fairness is a core principle of justice.', b: 'principal (adj./n.)', bVi: 'chính yếu / hiệu trưởng', bEx: 'The principal cause of smog is coal.' },
    { a: 'ensure (v.)', aVi: 'đảm bảo chắc chắn điều gì xảy ra', aEx: 'Laws ensure food safety for citizens.', b: 'insure (v.)', bVi: 'mua bảo hiểm cho', bEx: 'Drivers must insure their vehicles.' },
    { a: 'emigrate (v.)', aVi: 'di cư RỜI KHỎI nước mình (from)', aEx: 'Many engineers emigrated from rural areas.', b: 'immigrate (v.)', bVi: 'nhập cư VÀO nước mới (to)', bEx: 'They immigrated to Canada in 2020.' },
    { a: 'continual (adj.)', aVi: 'lặp đi lặp lại liên hồi (gây phiền)', aEx: 'Continual notifications break focus.', b: 'continuous (adj.)', bVi: 'liên tục không ngừng nghỉ', bEx: 'A continuous stream of traffic.' },
    { a: 'cite (v.)', aVi: 'trích dẫn (nghiên cứu, ví dụ)', aEx: 'Researchers cite three main factors.', b: 'site (n.)', bVi: 'địa điểm, công trường, trang web', bEx: 'This heritage site attracts tourists.' }
  ];

  /* ========================================================================
     3. CLEAN INLINE WORD-BY-WORD VIETNAMESE CHIPS + AUTO FOCUS MODE
     ======================================================================== */
  function syncCleanFocusState() {
    const deep = document.getElementById('vocab-deep-view');
    const flash = document.getElementById('vocab-flashcard-view');
    const quiz = document.getElementById('vocab-quiz-view');
    const vocabTab = document.getElementById('tab-vocab');
    const inVocab = vocabTab && !vocabTab.classList.contains('hidden');
    const isPracticing = inVocab && (
      (deep && !deep.classList.contains('hidden')) ||
      (flash && !flash.classList.contains('hidden')) ||
      (quiz && !quiz.classList.contains('hidden'))
    );
    document.body.classList.toggle('v53-typing-clean', !!isPracticing);
  }

  function mountCleanDeepChips() {
    const previewEl = document.getElementById('deepModelPreview');
    const meanEl = document.getElementById('deepMeaningVi');
    if (!previewEl || !meanEl) return;

    let strip = document.getElementById('v53-chunk-strip');
    if (!strip) {
      strip = document.createElement('div');
      strip.id = 'v53-chunk-strip';
      previewEl.parentNode.insertBefore(strip, previewEl.nextSibling);
    }

    let lastAsyncTarget = '';
    let manualRevealForTarget = '';
    const renderChips = () => {
      const w = window.__activeDeepWord || null;
      const target = String(window.__activeDeepTarget || '').replace(/[•_]+/g, ' ').replace(/\s+/g, ' ').trim();
      const stage = window.__activeDeepStage || 1;
      const resBox = document.getElementById('deepResultBox');
      const isAnswered = !!(resBox && !resBox.classList.contains('hidden'));

      // For stage 2 or 3, ensure pure Vietnamese full translation (never mixed EN/VI!)
      if (stage >= 2 && target && /[a-zA-Z]{2,}/.test(target)) {
        const curText = meanEl.textContent || '';
        const needsLive = (!w || !w.exVi || stage === 2) && (
          /Cụm từ của "|Nghĩa từ khóa "|Cụm từ:/.test(curText) || !curText.trim()
        );
        if (needsLive) {
          const strictVi = translatePhraseVi(target, w);
          if (strictVi) {
            meanEl.textContent = `🇻🇳 ${strictVi}`;
          } else if (lastAsyncTarget !== target) {
            lastAsyncTarget = target;
            const reqTarget = target;
            fetchPureVietnamese(reqTarget).then((pureVi) => {
              const nowTarget = String(window.__activeDeepTarget || '').replace(/\s+/g, ' ').trim();
              if (pureVi && nowTarget === reqTarget) {
                meanEl.textContent = `🇻🇳 ${pureVi}`;
              }
            });
          }
        }
      }

      const words = target.split(/\s+/).filter((t) => /[a-zA-Z]/.test(t));
      if (words.length <= 1) {
        strip.innerHTML = '';
        return;
      }

      // NEVER spoil the English answer below IPA before the user checks their answer!
      if (!isAnswered && manualRevealForTarget !== target) {
        strip.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:6px 10px;border-radius:12px;background:var(--surface-muted);border:1px dashed var(--border-strong);font-size:11.5px;color:var(--text-secondary)">
            <span>🔒 Đáp án cụm/câu (${words.length} từ) đang ẩn để em tự nghe &amp; gõ trước</span>
            <button type="button" class="v52-vbtn" id="v53-reveal-chips" style="padding:3px 9px;font-size:11px">👁️ Xem tách từ</button>
          </div>
        `;
        const revBtn = strip.querySelector('#v53-reveal-chips');
        if (revBtn) revBtn.onclick = () => { manualRevealForTarget = target; renderChips(); };
        return;
      }

      strip.innerHTML = words.slice(0, 12).map((tok) => {
        const vi = lookupWordVi(tok, w);
        return `
          <button type="button" class="v53-chip" data-v53-say="${esc(tok)}" title="Bấm nghe phát âm HD từ '${esc(tok)}'">
            <span class="v53-chip-en">${esc(tok)} <span style="font-size:10px;opacity:.7">🔊</span></span>
            ${vi ? `<span class="v53-chip-vi">${esc(vi)}</span>` : ''}
          </button>
        `;
      }).join('');

      strip.querySelectorAll('.v53-chip').forEach((b) => {
        b.onclick = () => say(b.dataset.v53Say, 'en-GB', 0.88);
      });
    };

    const obs = new MutationObserver(() => {
      renderChips();
      syncCleanFocusState();
    });
    obs.observe(previewEl, { childList: true, characterData: true, subtree: true });
    obs.observe(meanEl, { childList: true, characterData: true, subtree: true });
    const resBoxEl = document.getElementById('deepResultBox');
    if (resBoxEl) obs.observe(resBoxEl, { attributes: true, attributeFilter: ['class'] });

    // Watch visibility changes on #tab-vocab & #vocab-deep-view
    const vocabTab = document.getElementById('tab-vocab');
    if (vocabTab) {
      const visObs = new MutationObserver(syncCleanFocusState);
      visObs.observe(vocabTab, { attributes: true, subtree: true, attributeFilter: ['class'] });
    }
    document.addEventListener('click', () => setTimeout(syncCleanFocusState, 60));

    renderChips();
    syncCleanFocusState();
  }

  /* ========================================================================
     4. FORUMFLASH & AIO COLLOCATIONS + CONFUSABLE PAIRS VAULT IN #tab-vocab
     ======================================================================== */
  function mountForumFlashVault() {
    const vocabTab = document.getElementById('tab-vocab');
    if (!vocabTab || document.getElementById('v53-forumflash-vault')) return;

    const box = document.createElement('section');
    box.id = 'v53-forumflash-vault';
    vocabTab.appendChild(box);

    let sub = 'collocs';
    const render = () => {
      box.innerHTML = `
        <div class="v52-studio-hdr">
          <div>
            <span class="v51-j-badge">🔥 FORUMFLASH × AIO ENGLISH · KHO CỤM TỪ &amp; TỪ DỄ NHẦM</span>
            <h3 style="font-family:'Fraunces',Georgia,serif;font-size:17px;font-weight:800;margin-top:5px">
              Học theo Cụm Học Thuật Band 7.5–8.5+ &amp; Phân biệt Bẫy từ
            </h3>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="v52-pill-tab ${sub === 'collocs' ? 'active' : ''}" data-ff-sub="collocs">✨ 12 Cụm Tủ ForumFlash</button>
            <button type="button" class="v52-pill-tab ${sub === 'pairs' ? 'active' : ''}" data-ff-sub="pairs">⚡ 10 Cặp Từ Dễ Nhầm</button>
          </div>
        </div>

        ${sub === 'collocs' ? `
          <div class="v53-ff-grid">
            ${FORUMFLASH_COLLOCS.map((c, idx) => `
              <div class="v53-ff-card">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="v51-keycap" style="font-size:10px">Band ${c.band} · ${esc(c.topic)}</span>
                    <button type="button" class="v52-vbtn pri" data-ff-say="${idx}">🔊 Nghe HD</button>
                  </div>
                  <div style="font-size:14px;font-weight:800;color:var(--accent);margin-top:7px">${esc(c.en)}</div>
                  <div style="font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text-secondary)">${esc(c.ipa)}</div>
                  <div style="font-size:12.5px;font-weight:700;margin-top:5px">🇻🇳 ${esc(c.vi)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);margin-top:5px;font-style:italic">“${esc(c.ex)}”</div>
                  <div style="font-size:11.5px;color:var(--text-primary);margin-top:2px">→ ${esc(c.exVi)}</div>
                </div>
                <div style="font-size:11px;color:var(--terra,#C76B2A);font-weight:600;padding-top:6px;border-top:1px dashed var(--border-subtle)">💡 ${esc(c.tip)}</div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="v53-ff-grid">
            ${CONFUSABLE_PAIRS.map((p) => `
              <div class="v53-ff-card">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <strong style="font-size:13px;color:var(--accent)">${esc(p.a.split(' ')[0])} vs. ${esc(p.b.split(' ')[0])}</strong>
                  <button type="button" class="v52-vbtn" data-pair-say="${esc(p.aEx + ' ' + p.bEx)}">🔊 Nghe cả 2</button>
                </div>
                <div class="v53-ff-pair">
                  <div class="v53-ff-side">
                    <div style="font-weight:800;color:var(--accent)">${esc(p.a)}</div>
                    <div style="font-weight:600;margin-top:2px">🇻🇳 ${esc(p.aVi)}</div>
                    <div style="color:var(--text-secondary);margin-top:3px;font-style:italic">${esc(p.aEx)}</div>
                  </div>
                  <div class="v53-ff-side">
                    <div style="font-weight:800;color:var(--terra,#C76B2A)">${esc(p.b)}</div>
                    <div style="font-weight:600;margin-top:2px">🇻🇳 ${esc(p.bVi)}</div>
                    <div style="color:var(--text-secondary);margin-top:3px;font-style:italic">${esc(p.bEx)}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      `;

      box.querySelectorAll('[data-ff-sub]').forEach((b) => {
        b.onclick = () => { sub = b.dataset.ffSub; render(); };
      });
      box.querySelectorAll('[data-ff-say]').forEach((b) => {
        const item = FORUMFLASH_COLLOCS[Number(b.dataset.ffSay)];
        b.onclick = () => say(`${item.en}. ${item.ex}`, 'en-GB', 0.9);
      });
      box.querySelectorAll('[data-pair-say]').forEach((b) => {
        b.onclick = () => say(b.dataset.pairSay, 'en-GB', 0.9);
      });
    };

    render();
  }

  function boot() {
    mountCleanDeepChips();
    mountForumFlashVault();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
