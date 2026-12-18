export interface DeepDiveItem {
  heading: string;
  detail: string;
}

export interface QaItem {
  question: string;
  answer: string;
}

export interface SlideScript {
  slideId: number;
  speakerName: string;
  speakerTag: string;
  speakerAccent: string;
  durationLabel: string;
  micHandoffTo?: string;
  visualHighlights: string[];
  speechParagraphs: string[];
  deepDive: DeepDiveItem[];
  qaItems: QaItem[];
  transitionCue: string;
  presenterTip: string;
}

export interface SpeakerAssignment {
  order: number;
  name: string;
  tag: string;
  slideRange: string;
  slideIds: number[];
  durationSummary: string;
  focusSummary: string;
  qaDomain: string;
  accent: string;
}

export const SPEAKER_ASSIGNMENTS: SpeakerAssignment[] = [
  {
    order: 1,
    name: 'Nguyễn Thanh Bình',
    tag: 'Phần 1–3',
    slideRange: 'Slide 01 – 05 (5 slide)',
    slideIds: [1, 2, 3, 4, 5],
    durationSummary: '~5p 00s',
    focusSummary:
      'Mở đầu, Problem & Motivation (GB→ZB, RDBMS), Related Works [1–25] & 3 baseline bị bỏ sót, Related Theory (Lloyd k-means, lỗ hổng Hybrid Logic & bẫy RAM O(N²) của Hierarchical).',
    qaDomain: 'Động lực bài toán, tổng quan tài liệu [1–25], lỗ hổng Hybrid Logic (outlier threshold) & độ phức tạp O(N³)/O(N²).',
    accent: '#E65100',
  },
  {
    order: 2,
    name: 'Nguyễn Huy Quang',
    tag: 'Phần 4–6',
    slideRange: 'Slide 06 – 09 (4 slide)',
    slideIds: [6, 7, 8, 9],
    durationSummary: '~4p 35s',
    focusSummary:
      'Giải mã bản ghi NCDC 1907, kiểm toán Table 1, Hệ thống Hadoop MapReduce (Fig. 3 ↔ Fig. 4), pipeline lai 6 bước và phản biện kiến trúc BufferedReader / thiếu <Key, Value>.',
    qaDomain: 'Định dạng ASCII NCDC, sai số Table 1, Java BufferedReader vs InputFormat/InputSplit, đặc tả MapReduce & bằng chứng 1 laptop.',
    accent: '#1C4587',
  },
  {
    order: 3,
    name: 'Hà Quốc Việt',
    tag: 'Phần 7–9',
    slideRange: 'Slide 10 – 14 (5 slide)',
    slideIds: [10, 11, 12, 13, 14],
    durationSummary: '~5p 25s',
    focusSummary:
      'Phản biện thước đo học không giám sát (Silhouette/DBI/CH/SSE vs P/R/F1), giải mã 1.095 dòng (~100 KB) & thiếu Scalability, 3 lỗi Table 2, lộ trình nâng cấp 4 hướng & tổng kết 4 trụ cột.',
    qaDomain: 'Chỉ số học không giám sát vs Ground Truth, bằng chứng 1.095 bản ghi, thiếu Speedup/Scale-up, lỗi TP=1.2 & nâng cấp Spark MLlib.',
    accent: '#059669',
  },
];

export const PRESENTER_SCRIPTS: Record<number, SlideScript> = {
  1: {
    slideId: 1,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '40–45 giây',
    visualHighlights: [
      'Bên trái: Tên bài báo gốc (Kumar & Singh, BDMA 2019), DOI xuất bản và hộp “Trọng tâm Phân tích & Phản biện Báo cáo” gồm 3 mạch nội dung lớn (slide chiếu đã ẩn tên thành viên cho gọn chuyên nghiệp).',
      'Bên phải: Mô hình cụm Hadoop 3D Isometric chạy vòng lặp liên tục gồm NameNode tầng trên, 3 tháp DataNode (T1–T4, T5–T8, T9–T12) truyền gói dữ liệu qua cáp quang về lõi Hybrid Core.',
    ],
    speechParagraphs: [
      '“Em xin chào Thầy/Cô và các bạn. Hôm nay nhóm chúng em gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt xin trình bày báo cáo phân tích và phản biện khoa học bài báo ‘A Novel Clustering Technique for Efficient Clustering of Big Data in Hadoop Ecosystem’ của hai tác giả Sunil Kumar và Maninder Singh, đăng trên tạp chí Big Data Mining and Analytics tháng 12/2019.”',
      '“(Chỉ sang mô hình cụm Hadoop 3D bên phải) Bài trình bày bám sát đúng khung 9 phần học thuật chuẩn — từ bài toán Big Data, tổng quan tài liệu, lý thuyết nền tảng, giải phẫu dữ liệu NCDC 1907, kiến trúc MapReduce, thuật toán lai 6 bước đến kiểm toán thực nghiệm và hướng nâng cấp.”',
      '“Điểm nhấn của nhóm không chỉ là giải thích trực quan ý đồ của tác giả, mà còn kiểm toán độc lập toàn bộ mã nguồn, số liệu và chỉ rõ 4 nhóm lỗ hổng cốt lõi về kiến trúc Hadoop, bản chất thuật toán, thước đo đánh giá và khả năng mở rộng Scalability.”',
    ],
    deepDive: [
      {
        heading: 'Thông tin xuất bản chính xác',
        detail: 'Big Data Mining and Analytics, Vol. 2, No. 4, 12/2019, trang 240–247, DOI: 10.26599/BDMA.2018.9020037 (CC BY 4.0).',
      },
      {
        heading: '4 trụ cột phản biện xuyên suốt 14 slide',
        detail: '(1) Kiến trúc Hadoop MapReduce (BufferedReader phá vỡ InputSplit, thiếu <Key, Value>); (2) Bản chất thuật toán (Hybrid Logic thiếu outlier threshold, Hierarchical O(N³)/O(N²)); (3) Dùng sai thước đo có giám sát cho phân cụm không giám sát; (4) Thiếu thông số Cluster & kiểm thử Scalability.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao nhóm chọn phân tích và phản biện bài báo năm 2019 trên Hadoop MapReduce?',
        answer: 'Đây là bài báo điển hình sử dụng bộ dữ liệu khí tượng NCDC kinh điển trong các giáo trình Hadoop, đồng thời bộc lộ đầy đủ 4 nhóm lỗi kinh điển về kiến trúc phân tán, độ phức tạp thuật toán, thước đo đánh giá và tái lập thực nghiệm — rất giá trị để rèn tư duy phản biện khoa học.',
      },
    ],
    transitionCue: 'Ngay sau đây, em xin bước vào Phần 1: Problem & Motivation — lý do ra đời của thuật toán phân cụm lai.',
    presenterTip: 'Giữ nhịp nói tự tin; giới thiệu tên 3 thành viên bằng lời (vì slide chiếu để sạch không ghi tên), rồi chỉ nhẹ sang mô hình cụm Hadoop 3D bên phải.',
  },
  2: {
    slideId: 2,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Phía trên: Sơ đồ 2.5D toàn chiều ngang so sánh bùng nổ dữ liệu GB→ZB làm nghẽn RDBMS đơn nút bên trái, đối lập với 3 node HDFS chia tải song song vào Bộ phân cụm lai bên phải (có nút Phát lại ở khe giữa dưới).',
      'Phía dưới (3 cột): (1) Điểm nghẽn RDBMS & 6 thách thức Big Data; (2) Thế kẹt giữa k-means tĩnh O(n·k·t) và Hierarchical động O(N³)/RAM O(N²); (3) Động lực lai hóa kèm cảnh báo vàng về độ trễ 11s bị giấu ở Abstract.',
    ],
    speechParagraphs: [
      '“Ở Phần 1 — Problem & Motivation, tác giả xuất phát từ thực tế dữ liệu bùng nổ từ gigabyte lên terabyte, petabyte và zettabyte. Như sơ đồ phía trên bên trái, cơ sở dữ liệu quan hệ RDBMS đơn nút với 1 đầu đọc/ghi duy nhất sẽ nhanh chóng quá tải trước 6 thách thức Big Data về quy mô, tốc độ, đa dạng, nhiễu đo, lưu trữ và truy vấn kịp thời.”',
      '“Khi chuyển sang phân cụm trên Hadoop, hai thuật toán phổ biến nhất lại rơi vào thế kẹt: k-means chạy nhanh tuyến tính O(n·k·t) chỉ mất 5 giây nhưng bắt đoán trước k và lệ thuộc tâm khởi tạo; còn Hierarchical không cần đoán trước k nhưng cực chậm O(N³) và ngốn bộ nhớ O(N²).”',
      '“Vì vậy tác giả đề xuất chiến lược lai nối tiếp: chạy k-means gom nhanh trước rồi gọi Hierarchical phủ phần còn lại để đạt 12/12 cụm tháng và F₁ = 0.90. Tuy nhiên, cần lưu ý ngay từ Abstract: bài báo không nêu rõ sự thật rằng bản lai chạy chậm nhất — mất 11 giây so với 9 giây và 5 giây của hai thuật toán gốc.”',
    ],
    deepDive: [
      {
        heading: '6 thách thức Big Data theo trích dẫn [5]',
        detail: 'Data capture, speed, data quality, outliers, data sharing và big data analysis — khung dẫn nhập từ khảo sát của Katal et al. (2013).',
      },
      {
        heading: 'Điểm mù ngay từ phần Tóm tắt (Abstract)',
        detail: 'Abstract liệt kê 5 tiêu chí gồm cả thời gian thực thi (Execution Time), nhưng câu kết luận chỉ nhấn mạnh độ chính xác, Precision, Recall, F-measure mà lờ đi kết quả chậm nhất (11s) và không có thực nghiệm chứng minh tuyên bố “highly scalable”.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao RDBMS truyền thống thất bại với Big Data phi cấu trúc hoặc dữ liệu cảm biến?',
        answer: 'RDBMS tối ưu cho giao dịch ACID và lược đồ cố định trên 1 máy chủ (mở rộng dọc có giới hạn). Khi quét hàng chục TB bản ghi cảm biến, băng thông I/O đĩa đơn nút trở thành nút thắt cổ chai, buộc phải lưu phân mảnh trên HDFS và tính toán phân tán.',
      },
    ],
    transitionCue: 'Tiếp theo ở Phần 2, em xin hệ thống hóa 25 tài liệu tham khảo và chỉ ra những chuẩn mực quan trọng bị bài báo bỏ sót.',
    presenterTip: 'Đưa tay theo hướng từ cụm RDBMS đỏ bên trái sang 3 node HDFS xanh bên phải; có thể bấm nút “Phát lại” giữa dưới nếu cần minh họa lại luồng chạy.',
  },
  3: {
    slideId: 3,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Cột trái (7 cột): Lưới 2×2 phân loại 4 nhóm tài liệu [1–7], [8–14], [15–17, 21], [19–25], hội tụ trực tiếp qua mũi tên xuống thẻ cam Tài liệu [18] Patil & Nandedkar (2014).',
      'Cột phải (5 cột): Thanh tiêu đề đỏ và 3 thẻ đối chứng xếp dọc chỉ rõ 3 thuật toán lai chuẩn công nghiệp bị bỏ qua hoàn toàn: BIRCH (1996), Bisecting k-means (Spark MLlib) và Canopy + k-means (Apache Mahout).',
    ],
    speechParagraphs: [
      '“Một điểm đáng chú ý khi đọc theo khung 9 phần là bài báo không tách mục Related Works độc lập, mà rải 25 trích dẫn vào các Mục 1, 2 và 4. Ở cột bên trái, nhóm đã gom 25 tài liệu này thành 4 nhánh rõ ràng: bối cảnh Big Data & Hadoop [1–7], 4 họ phân cụm kinh điển [8–14], cơ sở k-means và Complete-link [15–17, 21], và các thử nghiệm lai kèm chuẩn dữ liệu NCDC [19–25].”',
      '“Tất cả hội tụ trực tiếp về công trình tiền đề gần nhất là Tài liệu [18] của Patil & Nandedkar năm 2014 — nơi bài báo kế thừa nguyên định dạng NCDC và bài toán tìm nhiệt độ cực đại trên Hadoop, nhưng lại không hề so sánh định lượng với [18].”',
      '“(Chỉ sang cột phải) Nghiêm trọng hơn là khoảng trống đối chứng học thuật: tác giả bỏ qua hoàn toàn 3 chuẩn mực lai hóa đã rất nổi tiếng trước năm 2018 — đó là BIRCH dùng cây CF-Tree chạy 1 lượt O(N) để xóa bẫy bộ nhớ O(N²), Bisecting k-means chạy trên RAM phân tán trong Spark MLlib, và Canopy + k-means trên Apache Mahout.”',
    ],
    deepDive: [
      {
        heading: 'Vai trò của trích dẫn [18] Patil & Nandedkar (2014)',
        detail: 'Là bài báo tiền đề trực tiếp về khai phá dữ liệu NCDC bằng phân cụm trên Hadoop, nhưng Kumar & Singh (2019) chỉ trích dẫn 1 lần ở định nghĩa k-means mà không đưa vào bảng đối chứng thực nghiệm.',
      },
      {
        heading: 'So sánh nhanh 3 baseline bị bỏ sót',
        detail: 'BIRCH (1996) giải bài toán phân cấp tuyến tính O(N); Bisecting k-means (Spark MLlib) kết hợp phân cấp tách đôi + k-means trên RAM; Canopy + k-means (Mahout) chạy trực tiếp trên Hadoop để tự ước lượng k.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao việc thiếu BIRCH và Bisecting k-means lại là điểm yếu lớn về phương pháp luận?',
        answer: 'Cả BIRCH và Bisecting k-means đều giải quyết chính xác bài toán kết hợp phân hoạch và phân cấp trên dữ liệu lớn với độ phức tạp gần tuyến tính O(N), nên lẽ ra phải là baseline đối chứng bắt buộc để chứng minh phương pháp mới có thực sự vượt trội hay không.',
      },
    ],
    transitionCue: 'Bây giờ chúng ta bước vào Phần 3: Cơ sở lý thuyết về hai thuật toán nền tảng, bắt đầu với k-means ở Slide 4.',
    presenterTip: 'Đi mắt từ lưới 2×2 bên trái xuống thẻ cam [18], rồi quét dọc sang 3 thẻ đối chứng BIRCH / Bisecting k-means / Canopy ở cột phải.',
  },
  4: {
    slideId: 4,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '65–70 giây',
    visualHighlights: [
      'Bên trái (7 cột): Mô phỏng 2.5D Lloyd k-means chạy vòng lặp mượt (tái hiện Hình 1 hội tụ quanh tâm (0,0) và (1,1) với đường biên Voronoi) + hộp công thức WCSS O(n·k·t) ngay bên dưới.',
      'Bên phải (5 cột): 2 thẻ Ưu điểm/Hạn chế, thẻ đỏ Lỗi 1 (định nghĩa ngược “very different”, tr. 241), và thẻ cam Lỗi 2 vạch trần Lỗ hổng Hybrid Logic (k-means gán 100% điểm, thiếu outlier threshold).',
    ],
    speechParagraphs: [
      '“Ở Phần 3 — Related Theory, thuật toán nền tảng đầu tiên là phân cụm phân hoạch k-means. Như mô phỏng chạy lặp bên trái tái hiện Hình 1 của bài báo, thuật toán tối ưu hàm mục tiêu WCSS qua 2 pha lặp: gán mọi điểm về tâm gần nhất theo khoảng cách Euclid và cập nhật tâm bằng trung bình cộng, cho đến khi hội tụ quanh (0,0) và (1,1) với đường phân chia Voronoi kín không gian.”',
      '“Ưu điểm lớn của k-means là tốc độ tuyến tính O(n·k·t), dễ song song hóa; nhược điểm thực sự là phải chọn trước số cụm k và dễ kẹt cực trị cục bộ khi có điểm ngoại lai.”',
      '“(Chỉ sang 2 thẻ phản biện bên phải) Khi đối chiếu nguyên văn trang 241, nhóm phát hiện 2 lỗi lý thuyết nghiêm trọng. Lỗi 1: tác giả định nghĩa ngược bản chất khi viết các điểm cùng cụm lại ‘very different’ thay vì phải rất tương đồng. Lỗi 2 nghiêm trọng hơn — chính là lỗ hổng Hybrid Logic: bài báo cho rằng k-means để sót nhiều điểm không thuộc cụm nào để đẩy sang Hierarchical. Về mặt toán học, k-means luôn gán 100% điểm về tâm gần nhất; chỉ loại điểm nếu đặt ngưỡng cắt ngoại lai (outlier threshold), nhưng bài báo không hề định nghĩa bất kỳ tham số hay công thức ngưỡng nào!”',
    ],
    deepDive: [
      {
        heading: 'Hàm mục tiêu WCSS và phân hoạch toàn phần (Voronoi)',
        detail: 'Với mọi điểm x trong không gian Euclid, luôn tồn tại ít nhất một tâm μc làm cực tiểu khoảng cách ||x − μc||², nên k-means chuẩn tạo phân hoạch kín 100% tập dữ liệu.',
      },
      {
        heading: 'Hệ quả trực tiếp lên thuật toán lai',
        detail: 'Vì không có công thức outlier threshold hay bán kính cắt tối đa, điều kiện rẽ nhánh “nếu dữ liệu chưa thuộc cụm nào thì chuyển sang Hierarchical” trở nên vô nghĩa về mặt toán học — và thực tế ở Slide 11 sẽ cho thấy bài báo đang lọc theo số ngày của tháng chứ không phải k-means chuẩn.',
      },
    ],
    qaItems: [
      {
        question: 'Trong thực tế, khi nào k-means mới có thể loại điểm ra ngoài cụm?',
        answer: 'Chỉ khi dùng biến thể k-means có ngưỡng ngoại lai (ví dụ k-means-- hoặc thresholded k-means) quy định rõ: nếu khoảng cách tới tâm gần nhất vượt ngưỡng τ thì gắn nhãn ngoại lai. Bài báo gốc hoàn toàn không đưa ra tham số τ hay công thức nào.',
      },
    ],
    transitionCue: 'Tiếp theo là thuật toán nền tảng thứ hai trong cặp lai — Phân cụm phân cấp Hierarchical ở Slide 5.',
    presenterTip: 'Mô phỏng bên trái tự chạy vòng lặp mượt nên không cần thao tác tay; hãy tập trung nhấn giọng mạnh ở thẻ Lỗi 2 (Lỗ hổng Hybrid Logic) phía dưới bên phải.',
  },
  5: {
    slideId: 5,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '60–65 giây',
    micHandoffTo: 'Nguyễn Huy Quang (Slide 6)',
    visualHighlights: [
      'Bên trái (5 cột): 2 thẻ Agglomerative (Bottom-up) vs Divisive (Top-down); thẻ phản biện đỏ chứng minh O(N³)/RAM O(N²) ≈ 4.000 GB và không song song hóa ma trận khoảng cách trên MapReduce; thẻ vàng dưới cùng chỉ dấu vết tin sinh học.',
      'Bên phải (7 cột): Mô phỏng cây Dendrogram 2.5D chạy vòng lặp mượt từ 6 điểm A–F lên gốc với mặt phẳng lát cắt h* di chuyển + hộp xanh giải thích nguyên lý cắt h* ngay bên dưới.',
    ],
    speechParagraphs: [
      '“Thuật toán thứ hai là Phân cụm phân cấp Hierarchical. Ở bên phải là mô phỏng cây Dendrogram 2.5D chạy lặp liên tục từ 6 điểm A đến F: chiến lược Agglomerative gộp dần từ dưới lên, còn Divisive tách dần từ trên xuống. Ưu điểm là không cần đoán trước k — chỉ cần dịch chuyển mặt phẳng lát cắt h* là thu được số cụm mong muốn.”',
      '“(Chỉ vào thẻ phản biện màu đỏ bên trái) Tuy nhiên, đưa Hierarchical vào bước sau lại làm mất hoàn toàn ý nghĩa của Big Data! Độ phức tạp thời gian của Agglomerative lên tới O(N³) — tối ưu nhất là O(N² log N) — còn bộ nhớ cần O(N²) để lưu ma trận khoảng cách. Chỉ với 1 triệu điểm, ma trận đã lên tới 10¹² ô, tương đương khoảng 4.000 GB RAM; và bài báo cũng không hề trình bày cách song song hóa ma trận khoảng cách này trên MapReduce.”',
      '“Ngoài ra ở góc dưới bên trái là một dấu vết biên tập rất rõ ở trang 241–242: Hình 2 viết sai chính tả thành ‘DENDOGRAM’ và thực chất là cây phát sinh sinh học, còn phần hạn chế giữ nguyên thuật ngữ tin sinh học ‘expression patterns’.”',
      '“Tiếp theo, phần giải phẫu dữ liệu NCDC, kiến trúc Hadoop MapReduce và pipeline lai 6 bước xin mời bạn Nguyễn Huy Quang trình bày ạ.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao bài báo ghi O(n²) cho Complete-link?',
        detail: 'Thuật toán kinh điển SLINK (Sibson, 1973) và CLINK (Defays, 1977) đạt O(N²) trên một máy tuần tự, nhưng bài toán cốt lõi trên Big Data vẫn là bộ nhớ O(N²) lưu cặp khoảng cách và không có cơ chế chia ma trận song song trên MapReduce.',
      },
      {
        heading: 'Dấu vết sao chép tài liệu tin sinh học',
        detail: 'Cụm từ “expression patterns” là thuật ngữ đặc trưng của phân cụm biểu hiện gen (gene expression clustering), hoàn toàn không liên quan đến dữ liệu khí tượng nhiệt độ NCDC.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao không thể dễ dàng song song hóa Hierarchical Clustering trên Hadoop MapReduce?',
        answer: 'Agglomerative cần biết cặp cụm có khoảng cách nhỏ nhất trên toàn cục ở mỗi bước gộp, đòi hỏi đồng bộ toàn bộ ma trận khoảng cách O(N²) qua hàng triệu vòng lặp. Với MapReduce dựa trên đĩa, chi phí Shuffle và ghi HDFS giữa các vòng lặp sẽ làm hệ thống tê liệt.',
      },
    ],
    transitionCue: 'Chuyển micro sang bạn Nguyễn Huy Quang trình bày Phần 4, 5 và 6 (Slide 6 đến Slide 9).',
    presenterTip: 'Lưu ý slide này đảo gương: lý thuyết & phản biện nằm bên TRÁI, cây Dendrogram nằm bên PHẢI. Kết thúc nhẹ nhàng ra hiệu chuyển mic cho Quang.',
  },
  6: {
    slideId: 6,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '60–65 giây',
    visualHighlights: [
      'Phía trên: Bộ quét byte 2.5D tương tác 5 bước (NCDCByteScanner25D) chạy qua dòng ASCII thô năm 1907 của trạm Kuopio (029170), đánh dấu sao đúng 3 vùng Mapper giữ lại.',
      'Ở giữa & phía dưới: Dải bản đồ 3 phân vùng độ dài cố định (Control 60B, Mandatory 45B, Additional 106+) và lưới biên tập 2×2 giải mã chi tiết Trạm đo + 3 trường dùng (Ngày, Nhiệt độ, Quality Code).',
    ],
    speechParagraphs: [
      '“Cảm ơn bạn Bình. Bước sang Phần 4 — Data, bộ dữ liệu được tác giả sử dụng là kho khí tượng NCDC chuẩn ASCII tổng hợp từ khoảng 20.000 trạm trên toàn cầu từ năm 1901, và thử nghiệm trên tệp năm 1907.”',
      '“(Chỉ lên thanh quét byte 2.5D phía trên và dải 3 phân vùng ở giữa) Khác với file CSV dùng dấu phẩy, mỗi dòng NCDC viết liền cố định độ dài theo từng byte: Byte 1 đến 60 là Control Section chứa mã trạm, ngày đo, tọa độ; Byte 61 đến 105 là Mandatory Section chứa gió, mây, nhiệt độ; từ Byte 106 trở đi là dữ liệu bổ sung.”',
      '“(Chỉ xuống lưới 2×2 bên dưới) Dù bản ghi rất dài, chương trình Mapper thực tế chỉ trích đúng 3 trường có đánh dấu sao: vị trí 16–23 là Ngày 01/01/1907 làm Khóa (Key) bằng substring(15, 23); vị trí 88–92 là Nhiệt độ -0139 nhân hệ số 10 tương ứng -13.9°C làm Giá trị (loại mã lỗi +9999); và vị trí 93 là Quality Code bằng 1 thuộc tập hợp lệ {0, 1, 4, 5, 9}.”',
    ],
    deepDive: [
      {
        heading: 'Quy ước mã hóa nhiệt độ của NCDC ISD',
        detail: 'Nhiệt độ lưu dạng 1 dấu (+/-) kèm 4 chữ số nhân 10 để tránh lưu dấu chấm thập phân (ví dụ -0139 tương ứng -13.9°C; +9999 báo hiệu lỗi cảm biến thiếu dữ liệu cần loại bỏ).',
      },
      {
        heading: 'Danh tính trạm mẫu ở Hình 3',
        detail: 'Mã USAF 029170 với tọa độ +62.9°N, +27.6°E là trạm khí tượng Kuopio ở Phần Lan, ghi nhận 3 lần đo mỗi ngày vào 06:00, 13:00 và 20:00.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao NCDC lại lưu dạng fixed-width ASCII thay vì CSV hay JSON?',
        answer: 'Chuẩn Integrated Surface Database (ISD) hình thành từ thời băng từ và lưu trữ lịch sử hơn 100 năm; định dạng fixed-width cho phép truy cập trực tiếp từng trường theo vị trí byte O(1) mà không cần parser phức tạp.',
      },
    ],
    transitionCue: 'Ngay sau giải mã bản ghi mẫu, mời mọi người xem kết quả kiểm toán 30 thuộc tính trong Table 1 ở Slide 7.',
    presenterTip: 'Có thể bấm lần lượt bước 2 (Ngày đo), bước 4 (Nhiệt độ) và bước 5 (Mã lọc) trên thanh điều khiển dưới mô phỏng nếu muốn dừng giải thích từng trường.',
  },
  7: {
    slideId: 7,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Cột trái (5 cột): Minh họa trực quan 8 ô chữ số 19070101 (vị trí 16–23) vạch trần lỗi off-by-one; 3 thẻ KPI sai sót (32 ↔ 30, sót byte 71–75, 6 dòng sai độ dài); và thẻ xanh đối chiếu Java substring(15, 23) với 3/30 trường dùng.',
      'Cột phải (7 cột): Bảng kiểm toán 6 thuộc tính sai độ dài (Attr 2, 3, 4, 7, 8, 9) áp dụng công thức Cuối − Đầu + 1, kèm hộp xanh Đánh giá công tâm ở đáy.',
    ],
    speechParagraphs: [
      '“Slide 7 trình bày kết quả kiểm toán Table 1 ở trang 243. Ở góc trên bên trái, nhóm minh họa lỗi điển hình tại thuộc tính Ngày đo (vị trí 16 đến 23): đếm cả hai đầu mút có đủ 8 chữ số là 19070101, nhưng tác giả lấy 23 trừ 16 bằng 7 — nếu cắt đúng theo bảng sẽ làm cụt mất chữ số 1 cuối cùng.”',
      '“(Chỉ 3 thẻ KPI giữa bên trái và bảng bên phải) Áp dụng công thức chuẩn Cuối trừ Đầu cộng 1, nhóm phát hiện 3 sai sót biên tập: văn bản ghi 32 thuộc tính nhưng Table 1 chỉ in 30 mục; bảng nhảy cóc hoàn toàn 5 byte vị trí 71–75 vốn là Ceiling height dimension của NOAA; và 6 thuộc tính đầu (số 2, 3, 4, 7, 8, 9) bị tính sai độ dài.”',
      '“Tuy nhiên đánh giá một cách công tâm ở hộp xanh đáy phải và đáy trái: các trường từ số 13 đến 30 — bao gồm Nhiệt độ và Mã chất lượng — đều chính xác, và vì lệnh substring(15, 23) trong Java đếm từ 0 loại cận trên nên mã nguồn thực tế vẫn cắt đủ 8 ký tự ngày mà không hỏng kết quả.”',
    ],
    deepDive: [
      {
        heading: 'Vị trí 71–75 bị thiếu trong chuẩn NOAA ISD',
        detail: 'Theo tài liệu gốc NOAA, byte 71–75 (5 ký tự) nằm giữa Wind speed quality code (70) và Ceiling quality code (76), dùng để mã hóa độ cao trần mây.',
      },
      {
        heading: 'Tại sao code Java không bị ảnh hưởng bởi lỗi in Table 1?',
        detail: 'Trong Java, String.substring(beginIndex, endIndex) dùng chỉ số 0-based và lấy [beginIndex, endIndex), nên substring(15, 23) trả về đúng 23 − 15 = 8 ký tự tương ứng byte 16–23 (1-based).',
      },
    ],
    qaItems: [
      {
        question: 'Các lỗi độ dài trong Table 1 có chứng tỏ tác giả chạy sai dữ liệu không?',
        answer: 'Không — kết quả ở Fig. 4 vẫn cắt đúng ngày và nhiệt độ, chứng tỏ code Java dùng offset chuẩn, còn lỗi sai độ dài phát sinh trong khâu chép tay bảng vào bản thảo bài báo và không được rà soát kỹ khi bình duyệt.',
      },
    ],
    transitionCue: 'Từ dữ liệu đầu vào, em xin chuyển sang Phần 5: Kiến trúc hệ thống Hadoop MapReduce ở Slide 8.',
    presenterTip: 'Chỉ nhanh vào ô số 23 tô đỏ ở góc trên trái để khán giả thấy ngay lỗi off-by-one trước khi lướt qua bảng 6 dòng bên phải.',
  },
  8: {
    slideId: 8,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Tab 1 (Luồng MapReduce 5 Pha): Hoạt ảnh tương tác MapReduceFlow25D + 3 thẻ đáy (Mapper, Shuffle & Sort, Reducer) hiển thị cặp <Key, Value> cụ thể và chỉ rõ lỗ hổng thiếu đặc tả cho pha phân cụm.',
      'Tab 2 (Phản biện Kiến trúc & Fig. 3–4): Bố cục 7/5 — bên trái đối chứng 3 mâu thuẫn lớn giữa lời mô tả và ảnh thật Fig. 4; bên phải 3 thẻ vạch trần lỗi Java BufferedReader phá vỡ InputSplit, phép chia cắt cụt -0139 ÷ 10 = -13°C, và bằng chứng pin laptop 48% chạy đơn nút.',
    ],
    speechParagraphs: [
      '“Ở Phần 5 — System, Tab 1 minh họa luồng MapReduce 5 pha cho bài toán tiền xử lý NCDC: Mapper lọc mã lỗi +9999 và xuất cặp khóa-giá trị kiểu <“01-01-1907”, -13>; pha Shuffle & Sort gom 3 lần đo sáng, chiều, tối cùng ngày về danh sách [-13, -11, -16]; và Reducer lấy MAX ra -11°C ghi vào part-0001. Tuy nhiên, bài báo chỉ nhắc Map và Reduce chung chung, hoàn toàn thiếu đặc tả cặp <Key, Value>, cơ chế Shuffle/Sort và cách Reducer hợp nhất tâm cụm phân tán cho vòng lặp phân cụm lai.”',
      '“(Bấm chuyển sang Tab 2) Khi đối chiếu trực tiếp lời văn với ảnh chụp thật Fig. 4, bên trái cho thấy 3 mâu thuẫn rõ rệt: khai báo số nguyên IntWritable nhưng viết ví dụ thập phân dương (19070101, 13.9) trong khi Fig. 4 toàn số nguyên âm; và khẳng định mọi cặp khóa-giá trị là duy nhất nhưng riêng cặp (01-07-1907, -5) lại lặp y hệt 2 lần!”',
      '“(Chỉ sang 3 thẻ bên phải của Tab 2) Đặc biệt là 3 bằng chứng kiến trúc: thứ nhất, dùng Java BufferedReader thay cho InputFormat chuẩn làm phá vỡ cơ chế phân mảnh song song InputSplit của HDFS và dễ gây tràn RAM OutOfMemoryError khi gặp Big Data thật; thứ hai, phép chia nguyên -0139 ÷ 10 = -13°C làm mất hẳn phần lẻ -0.9°C; và thứ ba, thanh tiêu đề cửa sổ gedit trên Ubuntu để lộ đường dẫn /home/nav/Downloads cùng biểu tượng pin laptop 48% — xác nhận thí nghiệm chỉ chạy giả phân tán trên 1 laptop cá nhân.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao Java BufferedReader phá vỡ kiến trúc Hadoop?',
        detail: 'Trong Hadoop chuẩn, InputFormat chia tệp lớn thành các InputSplit (thường 128 MB) để phân phát song song cho nhiều Mapper tại các DataNode lưu dữ liệu cục bộ (data locality). Dùng BufferedReader đọc trực tiếp kéo toàn bộ tệp qua một luồng tuần tự, mất song song hóa và dễ gây OutOfMemoryError.',
      },
      {
        heading: 'Ánh xạ chính xác 3 dòng đầu Fig. 3 → Fig. 4',
        detail: '-0117 ÷ 10 = -11 (13:00), -0139 ÷ 10 = -13 (06:00), -0161 ÷ 10 = -16 (20:00) — chứng minh code Java thực tế ép kiểu chia nguyên và đổi định dạng khóa sang DD-MM-YYYY.',
      },
    ],
    qaItems: [
      {
        question: 'Chạy Hadoop chế độ pseudo-distributed trên 1 laptop Ubuntu có hợp lệ cho bài báo Big Data không?',
        answer: 'Chế độ đơn nút chỉ phù hợp để dạy học hoặc kiểm thử logic code ở quy mô nhỏ, hoàn toàn không thể dùng để khẳng định hiệu năng, thông lượng mạng Shuffle hay khả năng mở rộng (scalability) của một hệ thống Big Data thực thụ.',
      },
    ],
    transitionCue: 'Từ hạ tầng hệ thống, chúng ta đi sâu vào lõi thuật toán ở Phần 6: Methodology trên Slide 9.',
    presenterTip: 'Nhớ bấm nút chuyển từ Tab 1 sang Tab 2 ngay trên màn hình Presenter đúng lúc bắt đầu đoạn thoại thứ hai.',
  },
  9: {
    slideId: 9,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '70–75 giây',
    micHandoffTo: 'Hà Quốc Việt (Slide 10)',
    visualHighlights: [
      'Phía trên: Lưu đồ 2.5D tương tác 6 bước (HybridPipeline25D): B1 Đọc tệp → B2 k-means (5 tháng) → B3 Kiểm tra → B4 Hierarchical (8 tháng) → B5 Lọc HashMap (−84 dòng trùng Tháng 02) → B6 Hoàn tất 12 tháng.',
      'Phía dưới (2 cột đối xứng): Cột trái tổng hợp Lỗi #1 về Kiến trúc Hadoop MapReduce (BufferedReader/InputSplit & thiếu <Key, Value>); Cột phải tổng hợp Lỗi #2 về Bản chất Thuật toán (lỗ hổng Hybrid Logic tại Bước 3 & Hierarchical O(N³)/O(N²)).',
    ],
    speechParagraphs: [
      '“Đây là trọng tâm phương pháp luận — Phần 6: Methodology gồm 6 bước nối tiếp trên sơ đồ phía trên. Bước 1 đọc 1.095 dòng qua Java BufferedReader; Bước 2 chạy k-means gom đợt đầu được 5 tháng; Bước 3 kiểm tra thấy chưa phủ hết dữ liệu nên kích hoạt Bước 4 chạy Hierarchical gom tiếp 8 tháng (bỏ qua các pass k-means đã làm); Bước 5 đưa vào HashMap khử bản sao trùng Tháng 02 để Bước 6 xuất đủ 12 tháng sau 11 giây.”',
      '“(Chỉ sang 2 cột phản biện chuyên sâu bên dưới) Nhìn sâu vào bản chất kỹ thuật, quy trình này vướng hai nhóm sai lầm cốt lõi. Ở cột trái là Lỗi kiến trúc Hadoop MapReduce: lạm dụng Java BufferedReader thay InputFormat làm phá vỡ InputSplit và dễ gây OutOfMemoryError, đồng thời không hề định nghĩa cặp <Key, Value>, luồng Shuffle/Sort hay cách Reducer gộp cụm phân tán.”',
      '“Ở cột phải là Sai lầm về bản chất thuật toán và độ phức tạp: tại Bước 3, điều kiện ‘dữ liệu chưa thuộc cụm nào thì chuyển sang Hierarchical’ mắc lỗ hổng Hybrid Logic vì k-means luôn gán 100% điểm mà bài báo không hề định nghĩa ngưỡng ngoại lai (outlier threshold). Chưa kể đưa Hierarchical O(N³), RAM O(N²) vào Bước 4 mà không song song hóa ma trận khoảng cách sẽ làm tê liệt hệ thống nếu gặp Big Data thật.”',
      '“Tiếp theo về thực nghiệm, kiểm toán các bảng số liệu và hướng nâng cấp, em xin chuyển micro cho bạn Hà Quốc Việt ạ.”',
    ],
    deepDive: [
      {
        heading: 'Cài đặt k-means chuẩn trên MapReduce hoạt động ra sao?',
        detail: 'Mỗi vòng lặp Lloyd k-means trên MapReduce cần một Job độc lập: tâm cụm phát xuống qua DistributedCache, Mapper xuất <ClusterID, Vector>, Combiner tính tổng cục bộ, Reducer tính lại tâm mới ghi ra HDFS — khác hoàn toàn cách đọc tuần tự qua BufferedReader rồi gom vào HashMap cục bộ.',
      },
      {
        heading: 'Khoảng trống tái lập của thuật toán 6 bước',
        detail: 'Toàn bộ bài báo không có mã giả (pseudocode), không công bố hàm khoảng cách, số cụm k khởi tạo, tiêu chí dừng hội tụ hay phương pháp linkage khi chạy Hierarchical.',
      },
    ],
    qaItems: [
      {
        question: 'Cơ chế “bỏ qua các lượt k-means đã tạo” giúp giảm thời gian như thế nào?',
        answer: 'Trên tệp thử nghiệm nhỏ 1.095 dòng, bỏ qua một phần đầu vào giúp bản lai chạy mất 11 giây thay vì cộng dồn 5s + 9s = 14s. Tuy nhiên điều này vẫn chậm hơn chạy đơn lẻ từng thuật toán và không giải quyết được độ phức tạp O(N³)/O(N²) khi N tăng lên hàng triệu bản ghi.',
      },
    ],
    transitionCue: 'Chuyển micro sang bạn Hà Quốc Việt trình bày Phần 7, 8 và 9 (Slide 10 đến Slide 14).',
    presenterTip: 'Trình bày mạch lạc lưu đồ 6 bước ở trên trước, rồi dùng hai tay tách rõ 2 cột phản biện trái/phải ở dưới trước khi chuyển mic sang Việt.',
  },
  10: {
    slideId: 10,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Cột trái (7 cột): Phía trên là 3 biểu đồ cột 3D isometric tái dựng Hình 5 (Precision), Hình 6 (Recall), Hình 7 (F-measure — F₁ khớp công thức); phía dưới là hộp tím phản biện Lỗi #3: dùng sai chỉ số phân lớp Có giám sát thay vì chuẩn Học Không giám sát (Silhouette, DBI, Calinski–Harabasz, SSE).',
      'Cột phải (5 cột): Hộp đỏ giải mã công thức Precision “đếm tháng” (Mục 5.1) với 3 thanh trực quan 12 ô tháng đánh số 1..12 khớp sát 5/12 = 0.41, 8/12 = 0.66 và 12/12 = 0.99.',
    ],
    speechParagraphs: [
      '“Cảm ơn bạn Quang. Em xin tiếp tục với Phần 7 — Experimental. Ở phía trên bên trái là 3 biểu đồ cột 3D tái dựng Hình 5, 6 và 7: thuật toán Hybrid dẫn đầu tuyệt đối với Precision 0.99, Recall 0.82 và F-measure 0.90; vượt xa Hierarchical và k-means. Nhóm đã kiểm tra chéo cả 3 giá trị F-measure theo trung bình điều hòa 2PR/(P+R) — đều khớp số học.”',
      '“(Chỉ xuống hộp tím đáy trái) Nhưng đây lại là Lỗi #3 rất nghiêm trọng về phương pháp đánh giá: phân cụm là bài toán Học Không giám sát, các thước đo chuẩn mực bắt buộc phải là Silhouette Score, Davies–Bouldin Index (DBI), Calinski–Harabasz hoặc tổng sai số SSE để đo độ gắn kết nội tại. Bài báo lại dùng Precision, Recall, F-measure và Accuracy của bài toán phân lớp Có giám sát mà không hề giải thích nguồn nhãn Ground Truth lấy từ đâu để tính TP, FP, TN, FN!”',
      '“(Chỉ sang cột đỏ bên phải) Vì không có Ground Truth, tác giả đã tự định nghĩa lại công thức ở Mục 5.1 bằng tỷ lệ Số cụm tính được chia tổng 12 tháng. Nhìn 3 thanh 12 ô tháng bên phải: k-means tìm được 5/12 = 0.416 (bài báo ghi 0.41), Hierarchical được 8/12 = 0.666 (ghi 0.66), còn Hybrid phủ đủ 12/12 = 1.00 (ghi 0.99). Tức con số 0.99 chỉ đếm độ phủ 12 tháng chứ không đo chất lượng gom cụm nhiệt độ!”',
    ],
    deepDive: [
      {
        heading: 'Tại sao Silhouette / DBI / CH / SSE là chuẩn cho Clustering?',
        detail: 'Các chỉ số nội tại (Internal Validation) chỉ dựa trên khoảng cách hình học giữa các điểm trong cùng cụm (cohesion) và khoảng cách giữa các cụm khác nhau (separation), không đòi hỏi nhãn phân lớp sẵn có.',
      },
      {
        heading: 'Hiệu ứng domino từ công thức Precision tự chế',
        detail: 'Dù phép tính F₁ = 2PR/(P+R) cho ra 0.897 ≈ 0.90 là đúng số học, nhưng vì Precision 0.99 chỉ là tỷ lệ đếm 12/12 tháng nên điểm F-measure 0.90 bị thổi phồng theo.',
      },
    ],
    qaItems: [
      {
        question: 'Có trường hợp nào bài toán Clustering vẫn được dùng Precision/Recall không?',
        answer: 'Chỉ khi dùng bộ dữ liệu chuẩn có sẵn nhãn thật (Ground Truth, ví dụ Iris hoặc MNIST) để đánh giá ngoại tại (External Validation) bằng cặp điểm (Pairwise P/R) hoặc Adjusted Rand Index (ARI) / NMI. Tập thời tiết NCDC 1907 không có nhãn lớp nên không thể áp dụng.',
      },
    ],
    transitionCue: 'Vậy con số 5 tháng, 8 tháng và 12 tháng đó đến từ đâu? Mời mọi người xem phần giải mã ở Slide 11.',
    presenterTip: 'Đọc chậm và rõ 3 phép chia 5/12, 8/12, 12/12 cùng tên 4 chỉ số chuẩn không giám sát (Silhouette, DBI, Calinski–Harabasz, SSE) để tạo ấn tượng chuyên môn sâu.',
  },
  11: {
    slideId: 11,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '75–80 giây',
    visualHighlights: [
      'Phía trên: Sơ đồ 2.5D chạy vòng lặp mượt (MonthUnionHashMap25D) minh họa 5 tháng k-means + 8 tháng Hierarchical bay vào lịch 12 tháng năm 1907 và HashMap khử trùng Tháng 02 (−84 dòng).',
      'Phía dưới (3 cột): Cột 1 so sánh Runtime Hình 8 (5s / 9s / 11s); Cột 2 chứng minh quy mô thật 444 + 735 − 84 = 1.095 dòng (~100 KB, nhẹ hơn 1 ảnh điện thoại); Cột 3 chỉ rõ Lỗi #4: Hạn chế Tái lập & thiếu kiểm thử Scalability.',
    ],
    speechParagraphs: [
      '“Bước sang Phần 8 — Result Analysis. Trước hết ở cột dưới bên trái, biểu đồ thời gian chạy Hình 8 xác nhận Hybrid chậm nhất với 11 giây do phải chạy nối tiếp hai thuật toán, so với 5 giây của k-means và 9 giây của Hierarchical.”',
      '“(Chỉ lên hoạt ảnh 12 tháng phía trên và cột giữa bên dưới) Phần giải phẫu đắt giá nhất từ các Hình 9, 10 và 11 là quy mô dữ liệu thật. Một năm 1907 có 365 ngày nhân 3 lần đo mỗi ngày bằng đúng 1.095 bản ghi — dung lượng chỉ khoảng 100 KB, nhẹ hơn cả một tấm ảnh chụp điện thoại! K-means gom 5 tháng ít hơn 31 ngày (444 dòng), Hierarchical gom 7 tháng 31 ngày cộng Tháng 02 (735 dòng), và Hybrid thực chất chỉ là phép hợp tập hợp trừ đi 84 dòng Tháng 02 bị trùng qua HashMap để vừa tròn 1.095 dòng; phần lớn 11 giây chỉ để khởi động JVM Hadoop.”',
      '“(Chỉ sang cột đỏ bên phải dưới) Điều này dẫn tới nhóm lỗi thứ 4 về Thực nghiệm và Khả năng tái lập: bài báo không hề công bố dung lượng thật GB/TB, số lượng node trong cụm Hadoop, cấu hình phần cứng hay số vòng lặp hội tụ. Đặc biệt, với một bài báo Big Data, bắt buộc phải có biểu đồ đo Execution Time, Speedup và Scale-up khi tăng dần dữ liệu hoặc số node — nhưng bài báo đã bỏ qua hoàn toàn yếu tố sống còn này.”',
    ],
    deepDive: [
      {
        heading: 'Giải thích chính xác phương trình 444 + 735 − 84 = 1.095',
        detail: 'Tháng 2 năm 1907 có 28 ngày × 3 = 84 bản ghi; 4 tháng 30 ngày có 90 bản ghi/tháng (4×90 + 84 = 444); 7 tháng 31 ngày có 93 bản ghi/tháng (7×93 + 84 = 735). Khi gộp qua HashMap, Tháng 02 chỉ giữ 1 bản để tổng còn đúng 1.095.',
      },
      {
        heading: 'Tiêu chuẩn kiểm thử Scalability (Speedup & Scale-up)',
        detail: 'Speedup giữ nguyên dữ liệu lớn và tăng số node (1→2→4→8 node) để xem thời gian có giảm tuyến tính không; Scale-up tăng đồng thời cả dữ liệu và số node để kiểm tra thời gian chạy có giữ ổn định hay không.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao dữ liệu chỉ ~100 KB mà chạy Hadoop vẫn mất 5 đến 11 giây?',
        answer: 'Do chi phí khởi tạo JVM, lập lịch YARN/JobTracker và khởi chạy các container Map/Reduce của Hadoop MapReduce luôn mất vài giây cố định ngay cả khi tệp đầu vào chỉ vài chục kilobyte.',
      },
    ],
    transitionCue: 'Không chỉ thiếu kiểm thử Scalability, Bảng tổng hợp Table 2 ở Slide 12 còn để lộ 3 lỗi toán học trực tiếp.',
    presenterTip: 'Sơ đồ trên tự lặp liên tục; hãy chỉ vào ô Tháng 02 bị lọc trùng ở giữa rồi kết nối mượt sang cột 3 (Hạn chế Tái lập & Scalability).',
  },
  12: {
    slideId: 12,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '65–70 giây',
    visualHighlights: [
      'Phía trên: Thanh lọc tương tác 4 nút (Tất cả / Lỗi 1 / Lỗi 2 / Lỗi 3) ngay trên Bảng Table 2 nguyên văn trang 246 trải ngang toàn khung.',
      'Ở giữa & đáy: 3 thẻ kiểm toán đối xứng hàng ngang phân tích chi tiết từng lỗi + dải vàng dưới cùng nhấn mạnh gốc rễ phương pháp luận (thiếu nhãn Ground Truth trên tập NCDC).',
    ],
    speechParagraphs: [
      '“Slide 12 là bảng kết quả tổng hợp cuối cùng Table 2 ở trang 246. Nhóm đã gắn sẵn bộ lọc tương tác ngay phía trên bảng để soi rõ từng ô số liệu bất hợp lý.”',
      '“Lỗi 1 (thẻ trái): Ở dòng Hybrid, cột TP rate ghi 1.2! Theo định nghĩa xác suất, TP rate = TP / (TP + FN) luôn bị chặn cứng trong đoạn [0, 1]; con số 1.2 (tức 120%) là bất khả thi — khả năng cao do chia nhầm 12 tháng cho mẫu số 10.”',
      '“Lỗi 2 (thẻ giữa): True Positive Rate (TPR) và Recall là hai tên gọi của cùng một công thức, nhưng cả 3 dòng đều lệch nặng — điển hình k-means ghi TP rate bằng 1.00 trong khi Recall chỉ là 0.24!”',
      '“Lỗi 3 (thẻ phải): Cột cuối ghi nhãn Data point nhưng các con số 12, 5, 8 thực chất là số cụm tháng từ Hình 9–11, vô tình che khuất quy mô thật chỉ 1.095 bản ghi (~100 KB). Như dải vàng dưới đáy tổng kết, gốc rễ nằm ở việc tập NCDC không có nhãn Ground Truth nên mọi cột dựa trên ma trận nhầm lẫn đều mất cơ sở toán học.”',
    ],
    deepDive: [
      {
        heading: 'Kiểm tra chéo đồng nhất thức TPR ≡ Recall',
        detail: 'Trong mọi giáo trình Học máy, Sensitivity = Recall = True Positive Rate = TP / (TP + FN). Khi hai cột này lệch nhau trên cả 3 thuật toán (1.00 vs 0.24; 0.901 vs 0.49; 1.2 vs 0.82), dữ liệu bảng chắc chắn đã bị tính sai nguồn hoặc sao chép nhầm.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu loại bỏ 3 lỗi ở Table 2 thì đóng góp còn lại của bài báo là gì?',
        answer: 'Đóng góp còn lại nằm ở ý tưởng kết hợp tuần tự hai chiến lược phân cụm để mở rộng độ phủ và minh họa quy trình tiền xử lý tệp khí tượng NCDC trên Hadoop; tuy nhiên các con số trong Table 2 không đủ độ tin cậy để làm baseline nghiên cứu.',
      },
    ],
    transitionCue: 'Từ toàn bộ bằng chứng kiểm toán đó, em xin chuyển sang Phần 9: Kết luận và 4 hướng nâng cấp chuẩn công nghiệp ở Slide 13.',
    presenterTip: 'Bấm lần lượt các nút Lỗi 1, Lỗi 2, Lỗi 3 trên màn hình Presenter khi đọc từng đoạn để khoanh đỏ trực tiếp trên màn hình chiếu.',
  },
  13: {
    slideId: 13,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '65–70 giây',
    visualHighlights: [
      'Cột trái (5 cột): Hộp Kết luận & 3 điểm đáng trân trọng ở Mục 6 phía trên; hộp vàng Nghịch lý mục tiêu “Tìm Max Temp” (1 lệnh MAX O(n) vs Gom cụm lai 11s) phía dưới.',
      'Cột phải (7 cột): Lưới 2×2 trình bày 4 hướng nâng cấp chuẩn công nghiệp ánh xạ 1-1 để khắc phục triệt để 4 nhóm lỗi của bài báo.',
    ],
    speechParagraphs: [
      '“Ở Phần 9 — Conclusion & Future Work, bên cột trái nhóm vẫn ghi nhận công tâm 3 điểm tích cực của tác giả: ý tưởng bù trừ độ phủ đạt đủ 12/12 tháng, trích đúng nhiệt độ cực đại năm 1907 và thẳng thắn thừa nhận bản lai chạy chậm nhất 11 giây.”',
      '“Tuy nhiên, ở hộp vàng đáy trái có một nghịch lý rõ ràng: để tìm nhiệt độ lớn nhất trong năm chỉ cần đúng 1 lệnh MAX tuyến tính O(n) trên MapReduce chứ không cần gom cụm 11 giây — nên đề tài cần đổi mục tiêu sang phân vùng khí hậu đa chiều gồm nhiệt độ, độ ẩm, gió và áp suất.”',
      '“(Chỉ sang lưới 2×2 cột phải) Để khắc phục trực diện cả 4 nhóm lỗi, nhóm đề xuất lộ trình nâng cấp chuẩn công nghiệp gồm 4 trụ cột: (1) bỏ Java BufferedReader, chuyển sang InputFormat chuẩn và Apache Spark MLlib xử lý trên RAM với đặc tả rõ <Key, Value> để tăng tốc 10–100 lần; (2) thay Hierarchical O(N³) bằng Bisecting k-means hoặc BIRCH tuyến tính, hoặc phải định nghĩa rõ ngưỡng outlier threshold; (3) đánh giá bằng Silhouette, Davies–Bouldin, Calinski–Harabasz và SSE; và (4) kiểm thử đa GB/TB trên cụm nhiều node kèm đầy đủ biểu đồ Execution Time, Speedup và Scale-up.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao Bisecting k-means là lựa chọn thay thế tự nhiên nhất?',
        detail: 'Bisecting k-means bắt đầu từ 1 cụm rồi tách đôi dần bằng k-means (k = 2), giữ được cấu trúc cây phân cấp nhưng đạt độ phức tạp tuyến tính O(N) và tích hợp sẵn trên Spark MLlib.',
      },
      {
        heading: 'Ánh xạ 1-1 từ 4 nhóm lỗi sang 4 nâng cấp',
        detail: 'Lỗi 1 (Hadoop/BufferedReader) → InputFormat + Spark MLlib; Lỗi 2 (O(N³)/Hybrid Logic) → Bisecting k-means/BIRCH + outlier threshold; Lỗi 3 (Sai thước đo) → Silhouette/DBI/CH/SSE; Lỗi 4 (100 KB & thiếu Scalability) → Multi-GB Multi-node + Speedup/Scale-up.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu vẫn muốn giữ ý tưởng lai hóa trên dữ liệu lớn, nên thiết kế bước kiểm tra điểm ngoại lai như thế nào?',
        answer: 'Cần định nghĩa rõ ngưỡng khoảng cách toán học (ví dụ d(x, μc) > μ_d + 2σ_d hoặc dùng mật độ DBSCAN/LOF) để tách đúng tập điểm ngoại lai quy mô nhỏ trước khi phân cụm phân cấp, và phải chạy hoàn toàn trên kiến trúc phân tán in-memory như Spark.',
      },
    ],
    transitionCue: 'Cuối cùng, em xin khép lại bài báo cáo bằng Slide 14 tổng kết 4 trụ cột phản biện cốt lõi.',
    presenterTip: 'Giữ giọng xây dựng, dứt khoát ở 4 thẻ nâng cấp bên phải để khép lại phần kỹ thuật với góc nhìn giải pháp thực tiễn.',
  },
  14: {
    slideId: 14,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '45–50 giây',
    visualHighlights: [
      'Phía trên: Lời cảm ơn trên nền sáng Executive Light kèm hộp “Hỏi đáp & Q&A” ở góc trên bên phải.',
      'Trung tâm: Lưới tổng kết 2×2 cô đọng đúng 4 trụ cột phản biện cốt lõi — mỗi thẻ song hành cả “Phát hiện lỗi” lẫn “Khuyến nghị”, phía dưới là dải Thông điệp học thuật & DOI.',
    ],
    speechParagraphs: [
      '“Để khép lại bài báo cáo, Slide 14 tổng kết gọn 4 trụ cột phản biện cốt lõi kèm khuyến nghị khắc phục đối với bài báo Kumar & Singh (2019): thứ nhất, chuẩn hóa kiến trúc Hadoop với InputFormat, đặc tả <Key, Value> hoặc chuyển lên Spark MLlib thay cho BufferedReader; thứ hai, thay Hierarchical O(N³) bằng Bisecting k-means/BIRCH và loại bỏ lỗ hổng Hybrid Logic thiếu ngưỡng ngoại lai; thứ ba, dùng đúng thước đo không giám sát Silhouette, DBI, CH, SSE thay vì Precision/Recall không Ground Truth; và thứ tư, kiểm thử đa GB trên cụm nhiều node với biểu đồ Speedup và Scale-up.”',
      '“Thông điệp học thuật nhóm muốn gửi gắm là: đọc một bài báo khoa học không chỉ để nắm ý tưởng mới, mà còn phải kiểm chứng độc lập từ kiến trúc hệ thống, tính đúng đắn toán học, thước đo đến khả năng mở rộng thực tế.”',
      '“Em xin thay mặt nhóm gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt trân trọng cảm ơn Thầy/Cô và các bạn đã lắng nghe. Nhóm rất mong nhận được các câu hỏi và góp ý trao đổi ạ!”',
    ],
    deepDive: [
      {
        heading: 'Tài liệu đối chiếu song song sẵn có trong Presenter',
        detail: 'Trong phiên Q&A, nhóm có thể mở ngay tab “Bài báo gốc” ngay trên màn hình Presenter (hoặc bản PDF phân tích song song 14 trang) để dẫn chứng nguyên văn từng câu, bảng và hình vẽ của tác giả.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu tóm tắt đánh giá bài báo này trong một câu để quyết định có nên trích dẫn hay không?',
        answer: 'Bài báo có ý tưởng sơ khai về kết hợp phân cụm trên Hadoop nhưng tồn tại 4 nhóm lỗi cốt lõi về kiến trúc BufferedReader, thuật toán O(N³)/Hybrid Logic, sai thước đo có giám sát và thiếu kiểm thử Scalability (~100 KB đơn nút), nên chỉ nên xem như ví dụ tham khảo ý tưởng chứ không dùng số liệu làm baseline học thuật.',
      },
    ],
    transitionCue: 'Sẵn sàng bước vào phiên thảo luận Q&A — giữ nguyên màn hình Slide 14 hoặc nhấn phím G để nhảy nhanh tới bất kỳ slide nào hội đồng hỏi.',
    presenterTip: 'Mỉm cười kết thúc; nhớ sẵn phím G để bật lưới chuyển nhanh về Slide 7, 8, 10, 11 hoặc 12 và tab “Bài báo gốc” nếu cần đối chiếu nguyên văn.',
  },
};
