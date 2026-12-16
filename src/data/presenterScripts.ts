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
    durationSummary: '~4p 50s',
    focusSummary:
      'Mở đầu, Problem & Motivation (GB→ZB, RDBMS), Related Works [1–25] & Related Theory (Lloyd k-means, Hierarchical & các lỗi lý thuyết).',
    qaDomain: 'Động lực bài toán, tổng quan tài liệu [1–25], cơ sở thuật toán k-means & Hierarchical.',
    accent: '#E65100',
  },
  {
    order: 2,
    name: 'Nguyễn Huy Quang',
    tag: 'Phần 4–6',
    slideRange: 'Slide 06 – 09 (4 slide)',
    slideIds: [6, 7, 8, 9],
    durationSummary: '~4p 25s',
    focusSummary:
      'Cấu trúc dữ liệu NCDC 1907, kiểm toán Table 1, Hệ thống Hadoop MapReduce (Fig. 3 ↔ Fig. 4) & phương pháp Hybrid 6 bước.',
    qaDomain: 'Định dạng ASCII NCDC, sai số Table 1, MapReduce Key-Value, kiến trúc Java Buffer/HashMap.',
    accent: '#1C4587',
  },
  {
    order: 3,
    name: 'Hà Quốc Việt',
    tag: 'Phần 7–9',
    slideRange: 'Slide 10 – 14 (5 slide)',
    slideIds: [10, 11, 12, 13, 14],
    durationSummary: '~5p 15s',
    focusSummary:
      'Thước đo Precision/Recall/F1, giải mã phép hợp 12 tháng (1.095 bản ghi), kiểm toán 3 lỗi Table 2, Kết luận & Lộ trình Spark/Bisecting k-means.',
    qaDomain: 'Công thức Precision/F1, bằng chứng 1.095 bản ghi, lỗi Table 2 (TP=1.2), giải pháp thay thế bằng Spark.',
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
      'Bên trái: Tên bài báo gốc (Kumar & Singh, BDMA 2019), thông tin tạp chí/DOI và 3 thành viên trình bày ngang hàng: Nguyễn Thanh Bình, Nguyễn Huy Quang, Hà Quốc Việt.',
      'Bên phải: Mô hình 2.5D luồng NCDC 1907 → Hadoop MapReduce (k-means + Hierarchical + HashMap) → 12 cụm, kèm 3 KPI: Precision 0.99, F-measure 0.90, 12 cụm / 1.095.',
    ],
    speechParagraphs: [
      '“Em xin chào Thầy/Cô và các bạn. Hôm nay nhóm chúng em gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt xin trình bày bài báo cáo phân tích và phản biện khoa học bài báo ‘A Novel Clustering Technique for Efficient Clustering of Big Data in Hadoop Ecosystem’ của hai tác giả Sunil Kumar và Maninder Singh, đăng trên tạp chí Big Data Mining and Analytics tháng 12/2019.”',
      '“(Chỉ sang mô hình 2.5D bên phải) Bài trình bày được tổ chức theo đúng khung 9 phần học thuật chuẩn: từ Problem & Motivation, Related Works, Related Theory, Data, System, Methodology, Experimental, Result Analysis cho tới Conclusion & Future Work.”',
      '“Không chỉ giải thích đúng ý đồ của tác giả, nhóm còn kiểm toán toàn bộ dữ liệu gốc, công thức và số liệu thực nghiệm để chỉ ra những phát hiện rất thú vị ẩn sau kết quả của bài báo.”',
    ],
    deepDive: [
      {
        heading: 'Thông tin xuất bản chính xác',
        detail: 'Big Data Mining and Analytics, Vol. 2, No. 4, 12/2019, trang 240–247, DOI: 10.26599/BDMA.2018.9020037 (CC BY 4.0).',
      },
      {
        heading: 'Cách tiếp cận 2 chiều của bài báo cáo',
        detail: 'Mỗi phần đều tách bạch: (1) Trình bày trung thực nội dung & kết quả tác giả công bố; (2) Kiểm chứng toán học và phản biện kỹ thuật độc lập.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao nhóm chọn phân tích bài báo năm 2019 trên Hadoop MapReduce?',
        answer: 'Đây là bài báo điển hình về bài toán kinh điển NCDC trên Hadoop thường xuất hiện trong các giáo trình Big Data, đồng thời chứa nhiều lỗi phương pháp luận và toán học rất giá trị để rèn kỹ năng đọc phản biện bài báo khoa học.',
      },
    ],
    transitionCue: 'Ngay sau đây, em xin bước vào Phần 1: Problem & Motivation — lý do ra đời của thuật toán phân cụm lai.',
    presenterTip: 'Giữ nhịp nói tự tin, chỉ tay nhẹ sang mô hình Remotion bên phải ở đoạn thứ hai.',
  },
  2: {
    slideId: 2,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Phần trên: Hoạt ảnh 2.5D so sánh luồng dữ liệu GB→ZB làm quá tải RDBMS đơn nút bên trái, đối lập với cụm xử lý song song Hadoop bên phải.',
      'Phần dưới: 3 thẻ 2.5D nêu 6 thách thức Big Data, nhược điểm của phân cụm đơn lẻ và lưu ý phản biện ngay từ Abstract.',
    ],
    speechParagraphs: [
      '“Ở Phần 1 — Problem & Motivation, tác giả xuất phát từ thực tế dữ liệu đang bùng nổ từ gigabyte lên terabyte, petabyte và zettabyte. Các hệ quản trị cơ sở dữ liệu quan hệ truyền thống như DBMS hay RDBMS không thể đáp ứng yêu cầu lưu trữ và xử lý đúng hạn.”',
      '“Do đó cần phần mềm xử lý song song quy mô lớn trên nhiều máy chủ như Hadoop. Tác giả nêu 6 thách thức cốt lõi: thu thập dữ liệu, tốc độ, chất lượng dữ liệu, xử lý ngoại lai, chia sẻ và phân tích.”',
      '“Tuy nhiên, cần lưu ý ngay từ Abstract: tác giả liệt kê 5 tiêu chí đánh giá gồm cả thời gian thực thi, nhưng câu kết luận chỉ khen độ chính xác, Precision, Recall, F-measure mà bỏ qua việc thuật toán lai là phương pháp chậm nhất (11 giây), và cũng không có thử nghiệm mở rộng quy mô như tuyên bố ‘highly scalable’.”',
    ],
    deepDive: [
      {
        heading: '6 thách thức Big Data theo trích dẫn [5]',
        detail: 'Data capture, speed, data quality, outliers, data sharing và big data analysis — đây là khung dẫn nhập từ bài báo khảo sát của Katal et al. (2013).',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao RDBMS thất bại với Big Data phi cấu trúc hoặc bán cấu trúc?',
        answer: 'RDBMS tối ưu cho giao dịch ACID và lược đồ cứng trên một máy chủ; khi dữ liệu tăng lên hàng chục TB hoặc cần quét toàn bộ tệp log/cảm biến, chi phí I/O đĩa đơn nút và cơ chế join trở thành nút thắt cổ chai.',
      },
    ],
    transitionCue: 'Tiếp theo ở Phần 2, em xin hệ thống hóa 25 tài liệu tham khảo mà tác giả sử dụng.',
    presenterTip: 'Nhấn mạnh sự đối lập giữa RDBMS đơn nút và Hadoop song song trên hoạt ảnh phía trên.',
  },
  3: {
    slideId: 3,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '55–60 giây',
    visualHighlights: [
      '5 thẻ nhóm nghiên cứu bao phủ trọn vẹn [1–25], trong đó thẻ Nhóm 4 ([18] Patil & Nandedkar, 2014) được nhấn viền cam vì là tiền đề gần nhất trên Hadoop.',
      'Thanh đỏ phía dưới chỉ rõ 3 khoảng trống tổng quan tài liệu của bài báo.',
    ],
    speechParagraphs: [
      '“Một điểm đáng chú ý khi đọc theo khung 9 phần là bài báo không có mục Related Works độc lập, mà rải 25 tài liệu tham khảo vào phần Mở đầu, Lý thuyết và Thiết lập thực nghiệm.”',
      '“Nhóm đã phân loại 25 tài liệu này thành 5 dòng chính: Tổng quan Big Data & Hadoop [1–6, 9, 24]; Khảo sát phân cụm song song [7, 8, 10, 12]; Biến thể lai k-means dùng metaheuristics như PSO, SA, Gravitational Search [11, 13–17]; Phân cụm phân cấp C-link/CLARANS [19–23]; và đặc biệt là công trình [18] của Patil & Nandedkar năm 2014 về k-means và hierarchical trên Hadoop.”',
      '“(Chỉ xuống thanh Gap bên dưới) Về phản biện, bài báo chưa so sánh định lượng với các thuật toán lai trước đó như [18], đồng thời bỏ sót những thuật toán phân cụm lai chuẩn công nghiệp đã phổ biến trước 2018 như BIRCH, Bisecting k-means trên Spark MLlib hay Canopy + k-means.”',
    ],
    deepDive: [
      {
        heading: 'Vai trò của trích dẫn [18] Patil & Nandedkar (2014)',
        detail: 'Là bài báo tiền đề trực tiếp về cài đặt k-means và phân cụm phân cấp trên Hadoop, nhưng Kumar & Singh (2019) chỉ trích dẫn 1 lần ở định nghĩa k-means chứ không đối chứng thực nghiệm.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao thiếu Bisecting k-means và BIRCH lại là điểm yếu lớn?',
        answer: 'Cả BIRCH (1996) và Bisecting k-means (2000, tích hợp sẵn trong Spark MLlib từ 2015) đều giải quyết đúng bài toán kết hợp phân hoạch và phân cấp trên dữ liệu lớn với độ phức tạp gần tuyến tính, nên lẽ ra phải là baseline đối chứng bắt buộc.',
      },
    ],
    transitionCue: 'Bây giờ chúng ta chuyển sang Phần 3: Cơ sở lý thuyết về k-means và Hierarchical clustering.',
    presenterTip: 'Chỉ rõ node [18] để người nghe nắm được mạch kế thừa trước khi sang phần lý thuyết.',
  },
  4: {
    slideId: 4,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '60–65 giây',
    visualHighlights: [
      'Bên trái: Mô phỏng Remotion Lloyd k-means tái hiện chính xác Hình 1 (tâm đỏ tại (0,0), tâm đen tại (1,1) và vòng biên lồi Voronoi).',
      'Bên phải: 4 bước thuật toán, nhược điểm thực chất và thẻ phản biện đỏ chỉ ra 2 lỗi lý thuyết ở trang 241.',
    ],
    speechParagraphs: [
      '“Ở Phần 3 — Related Theory, trước hết là phân cụm phân hoạch k-means. Như mô phỏng bên trái tái hiện Hình 1 trong bài báo, thuật toán Lloyd khởi tạo k tâm cụm ngẫu nhiên rồi lặp hai bước: gán mỗi điểm về tâm gần nhất và cập nhật lại tâm cụm bằng trung bình cộng, cho đến khi hội tụ quanh (0,0) và (1,1).”',
      '“Các nhược điểm thực sự của k-means là phải chọn trước k, nhạy cảm với nhiễu/ngoại lai và chỉ tạo cụm dạng lồi.”',
      '“Tuy nhiên, khi đọc kỹ trang 241, nhóm phát hiện 2 sai sót lý thuyết: thứ nhất, câu định nghĩa viết nhầm ‘objects in the same cluster groups are very different’ (đáng lẽ là different cluster groups); thứ hai, tác giả liệt kê ‘Many data points do not fit into any of the clusters’ — điều này sai với k-means chuẩn vì k-means là phân hoạch toàn phần, luôn gán 100% điểm về tâm gần nhất.”',
    ],
    deepDive: [
      {
        heading: 'Vì sao tác giả lại nghĩ k-means bỏ sót điểm?',
        detail: 'Cách diễn đạt này báo hiệu tác giả không chạy k-means Euclid chuẩn mà đang áp dụng một luật lọc/gán cụm cứng (sẽ được chứng minh bằng số liệu ở Slide 11).',
      },
    ],
    qaItems: [
      {
        question: 'Khi nào k-means có thể bỏ điểm ra ngoài cụm?',
        answer: 'Chỉ khi dùng biến thể có ngưỡng bán kính cắt (thresholded k-means / k-means with outlier removal) hoặc tự code điều kiện lọc sai; trong thuật toán Lloyd k-means gốc thì mọi điểm luôn thuộc đúng 1 cụm.',
      },
    ],
    transitionCue: 'Tiếp theo là thuật toán nền tảng thứ hai trong cặp lai: Phân cụm phân cấp Hierarchical.',
    presenterTip: 'Chỉ vào hai vòng tròn tâm (0,0) và (1,1) trên khung Remotion khi giải thích tính chất cụm lồi.',
  },
  5: {
    slideId: 5,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '55–60 giây',
    micHandoffTo: 'Nguyễn Huy Quang (Slide 6)',
    visualHighlights: [
      'Bên trái: Hoạt ảnh Remotion vẽ cây Dendrogram từ 6 lá A–F lên gốc theo chiến lược tích tụ bottom-up.',
      'Bên phải: So sánh Agglomerative O(n²) vs Divisive và thẻ phản biện về lỗi chính tả "DENDOGRAM" cùng dấu vết tin sinh học.',
    ],
    speechParagraphs: [
      '“Khác với k-means tạo phân hoạch phẳng, phân cụm phân cấp tạo cây Dendrogram lồng nhau gồm hai nhánh: Agglomerative đi từ dưới lên bằng cách gộp dần các điểm — bài báo trích độ phức tạp O(n²) và chọn complete-link cho cụm đều; còn Divisive đi từ trên xuống tách dần 1 cụm lớn.”',
      '“Về bản chất Big Data, cài đặt Hierarchical thông thường cần ma trận khoảng cách O(n²) bộ nhớ và O(n² log n) đến O(n³) thời gian, nên gần như không thể chạy trực tiếp trên hàng triệu điểm.”',
      '“Điểm phản biện thú vị ở trang 241–242 là Hình 2 viết sai chính tả thành ‘DENDOGRAM’ và thực chất là cây phát sinh chủng loại sinh học (Simplicifolious clade), còn 2 gạch đầu dòng hạn chế đầu tiên nhắc tới ‘expression patterns’ — thuật ngữ biểu hiện gen sao chép từ tài liệu tin sinh học.”',
      '“Phần tiếp theo về dữ liệu NCDC, hệ thống Hadoop và thuật toán lai xin mời bạn Nguyễn Huy Quang trình bày ạ.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao complete-link phù hợp cụm kích thước đều?',
        detail: 'Complete-link đo khoảng cách giữa 2 cụm bằng cặp điểm xa nhau nhất, tránh hiện tượng kéo chuỗi (chaining effect) của single-link nên tạo các cụm gọn và cân đối hơn.',
      },
    ],
    qaItems: [
      {
        question: 'SLINK và CLINK có thật sự đạt O(n²) không?',
        answer: 'Có, Sibson (SLINK, 1973) và Defays (CLINK, 1977) đạt thời gian O(n²) nhưng vẫn cần lưu thông tin khoảng cách, và không dễ song song hóa trên MapReduce.',
      },
    ],
    transitionCue: 'Chuyển mic sang bạn Nguyễn Huy Quang trình bày Phần 4, 5 và 6 (Slide 6 đến Slide 9).',
    presenterTip: 'Kết thúc Slide 5, ra hiệu chuyển micro mượt mà cho Nguyễn Huy Quang.',
  },
  6: {
    slideId: 6,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '60–65 giây',
    visualHighlights: [
      'Phía trên: Bộ quét byte động NCDCByteScanner25D chạy qua dòng ASCII thô năm 1907 của trạm Kuopio (029170).',
      'Phía dưới: 3 thẻ cấu trúc cố định độ dài Control (60 ký tự), Mandatory (45 ký tự) và Additional (biến thiên).',
    ],
    speechParagraphs: [
      '“Cảm ơn bạn Bình. Tiếp nối Phần 4 — Data, bộ dữ liệu được tác giả lựa chọn là kho khí tượng NCDC chuẩn ASCII, tổng hợp dữ liệu bề mặt theo giờ từ 20.000 trạm trên toàn cầu bắt đầu từ năm 1901, và thử nghiệm trên tệp năm 1907.”',
      '“(Chỉ lên thanh quét byte động) Mỗi bản ghi không dùng dấu phẩy phân cách mà cố định theo vị trí ký tự: 60 ký tự đầu là Control Section chứa mã trạm, ngày, giờ, tọa độ; 45 ký tự tiếp theo là Mandatory Section chứa gió, tầm nhìn, nhiệt độ, áp suất; phần sau vị trí 105 là Additional Section tùy chọn.”',
      '“Khi giải mã dòng đầu tiên ở Hình 3 của trạm 029170 (Kuopio, Phần Lan), ta đọc chính xác ngày 19070101 lúc 06:00, tọa độ +62.900°, +27.667°, nhiệt độ -0139 tức -13.9°C, và quality code bằng 1 hợp lệ.”',
    ],
    deepDive: [
      {
        heading: 'Quy ước mã hóa nhiệt độ của NCDC ISD',
        detail: 'Nhiệt độ lưu dạng số nguyên có dấu 5 ký tự nhân hệ số 10 (ví dụ -0139 tương ứng -13.9°C; +9999 là giá trị thiếu).',
      },
    ],
    qaItems: [
      {
        question: 'Dữ liệu NCDC năm 1907 trong bài báo nặng bao nhiêu?',
        answer: 'Tệp một trạm năm 1907 mà tác giả dùng ở Hình 9–11 chỉ có đúng 1.095 dòng (365 ngày × 3 lần/ngày), dung lượng khoảng 100 KB — nhỏ hơn rất nhiều so với khái niệm Big Data.',
      },
    ],
    transitionCue: 'Ngay sau cấu trúc bản ghi, mời mọi người xem kết quả kiểm toán 30 thuộc tính trong Table 1 ở Slide 7.',
    presenterTip: 'Đợi thanh quét byte đi qua khối Ngày và Nhiệt độ để chỉ cho khán giả thấy vị trí chính xác.',
  },
  7: {
    slideId: 7,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Bên trái: Toàn cảnh Table 1 (30 thuộc tính), làm nổi bật 3 trường thực sự được Mapper dùng (Attr 4, Attr 25, Attr 26).',
      'Bên phải: Bảng đối chiếu kiểm toán vị trí & độ dài chỉ ra vị trí 71–75 bị thiếu và 6 lỗi off-by-one.',
    ],
    speechParagraphs: [
      '“Slide 7 tổng hợp Table 1 ở trang 243. Dù bảng liệt kê đầy đủ cấu trúc Control và Mandatory, thực tế chương trình Mapper chỉ trích xuất đúng 3 trường: Thuộc tính số 4 là Ngày quan trắc (vị trí 16–23), Thuộc tính 25 là Nhiệt độ không khí (88–92), và Thuộc tính 26 là Mã chất lượng (vị trí 93).”',
      '“Khi kiểm toán chéo bảng này bằng công thức end - start + 1, nhóm phát hiện 3 sai sót biên tập: thứ nhất, văn bản trang 242 nói có 32 thuộc tính nhưng Table 1 chỉ liệt kê 30; thứ hai, bảng bị nhảy cóc hoàn toàn vị trí 71–75 (vốn là Ceiling height dimension theo chuẩn NOAA); thứ ba, có 6 thuộc tính (số 2, 3, 4, 7, 8, 9) bị sai độ dài do trừ nhầm thiếu +1, ví dụ ngày YYYYMMDD ghi độ dài 7 thay vì 8.”',
    ],
    deepDive: [
      {
        heading: 'Vị trí 71–75 bị thiếu trong chuẩn ISD',
        detail: 'Theo tài liệu chuẩn NOAA Integrated Surface Database, vị trí 71–75 (5 ký tự) nằm ngay giữa Wind speed quality code (70) và Ceiling quality code (76) để lưu độ cao trần mây.',
      },
    ],
    qaItems: [
      {
        question: 'Các lỗi độ dài trong Table 1 có làm hỏng code chạy thực tế không?',
        answer: 'Không làm hỏng nếu code Java dùng substring với chỉ số chuẩn (như thấy ở Fig. 4 vẫn cắt đúng ngày và nhiệt độ), điều này chứng tỏ lỗi phát sinh lúc tác giả gõ lại bảng vào bản thảo bài báo.',
      },
    ],
    transitionCue: 'Từ dữ liệu đầu vào, em xin chuyển sang Phần 5: Kiến trúc hệ thống Hadoop MapReduce.',
    presenterTip: 'Chỉ nhanh vào 3 hàng màu cam (Attr 4, 25, 26) trước khi nhấn mạnh bảng lỗi màu đỏ bên phải.',
  },
  8: {
    slideId: 8,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '65–70 giây',
    visualHighlights: [
      'Tab 1 (Luồng dữ liệu): Hoạt ảnh MapReduceFlow25D mô tả các cặp (Ngày, Temp/10) đi từ Mapper → Shuffle → Reducer tìm Max Temp.',
      'Tab 2 (Kiểm toán Fig. 3 ↔ Fig. 4): Chứng minh thực nghiệm chia nguyên (-0139 → -13), chỉ ra mâu thuẫn kiểu dữ liệu và bằng chứng chạy Ubuntu đơn nút.',
    ],
    speechParagraphs: [
      '“Ở Phần 5 — System, hệ thống triển khai theo mô hình Hadoop MapReduce 2 giai đoạn. Ở Tab 1, pha Mapper đọc từng dòng NCDC, kiểm tra quality code và phát ra cặp khóa-giá trị (Ngày, Nhiệt độ/10) dưới kiểu (Text, IntWritable). Pha Reducer gom các giá trị cùng ngày — tối đa 3 lần đo mỗi ngày — để phân cụm và tìm nhiệt độ cực đại.”',
      '“(Bấm chuyển sang Tab Kiểm toán Fig. 3 ↔ Fig. 4) Tuy nhiên, khi đối chiếu trực tiếp 3 dòng đầu Hình 3 với tệp kết quả part-0001 ở Hình 4, ta thấy 3 mâu thuẫn rõ rệt.”',
      '“Một là văn bản khai báo IntWritable (số nguyên) nhưng lại lấy ví dụ số thập phân dương (19070101, 13.9), trong khi code thực tế chia nguyên nhiệt độ âm ra -11, -13, -16 và đổi định dạng sang DD-MM-YYYY. Hai là tuyên bố mọi cặp key-value duy nhất nhưng Hình 4 lặp lại (01-07-1907, -5) hai lần. Ba là bài báo thiếu cấu hình cụm, còn ảnh chụp gedit trên thanh tiêu đề cho thấy thí nghiệm chạy trên máy laptop Ubuntu đơn lẻ.”',
    ],
    deepDive: [
      {
        heading: 'Bằng chứng ánh xạ chính xác Fig. 3 → Fig. 4',
        detail: '-0117 / 10 = -11 (13:00), -0139 / 10 = -13 (06:00), -0161 / 10 = -16 (20:00). Điều này xác nhận kiểu IntWritable trong code Java đã làm tròn cụt phần thập phân.',
      },
    ],
    qaItems: [
      {
        question: 'Chạy Hadoop trên một máy Ubuntu đơn lẻ có ý nghĩa gì về mặt thực nghiệm?',
        answer: 'Chế độ pseudo-distributed giúp kiểm chứng logic MapReduce, nhưng không thể chứng minh khả năng mở rộng (scalability) hay thông lượng mạng shuffle trên cụm phân tán nhiều nút.',
      },
    ],
    transitionCue: 'Đã rõ hạ tầng hệ thống, chúng ta cùng xem lõi thuật toán ở Phần 6: Methodology.',
    presenterTip: 'Nhớ bấm chuyển từ Tab 1 sang Tab 2 (hoặc dùng nút trên màn hình Presenter) đúng lúc nói câu thứ hai.',
  },
  9: {
    slideId: 9,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '65–70 giây',
    micHandoffTo: 'Hà Quốc Việt (Slide 10)',
    visualHighlights: [
      'Phía trên: Hoạt ảnh HybridPipeline25D chạy qua đủ 6 bước từ Java Buffer → k-means → Kiểm tra phủ → Hierarchical → HashMap → Reducer.',
      'Phía dưới: 3 thẻ phản biện kiến trúc chỉ ra khoảng trống tái lập và sự lệch pha với mô hình MapReduce phân tán.',
    ],
    speechParagraphs: [
      '“Đây là trái tim của bài báo — Phần 6: Methodology, gồm 6 bước nối tiếp. Bước 1 đọc file bằng Java Buffer; Bước 2 chạy k-means; Bước 3–4 đưa vào Mapper lọc và kiểm tra xem đã đủ cụm và phủ hết điểm chưa; Bước 5 dùng Hierarchical xử lý phần còn lại và bỏ qua các pass k-means đã tạo; Bước 6 lưu vào HashMap để khử trùng lặp rồi gửi sang Reducer.”',
      '“Về phản biện kỹ thuật, có 3 vấn đề lớn khiến thuật toán rất khó tái lập: thứ nhất, không có mã giả, không định nghĩa khoảng cách, không nêu giá trị k hay linkage; thứ hai, đọc file bằng Java Buffer (BufferedReader) thay cho HDFS InputFormat và dùng HashMap trong bộ nhớ tại Mapper là mô hình cục bộ, không phải MapReduce phân cụm lặp phân tán thực thụ.”',
      '“Phần tiếp theo về thực nghiệm, kiểm toán kết quả và kết luận, em xin chuyển micro cho bạn Hà Quốc Việt.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao k-means trên MapReduce thực thụ cần nhiều vòng lặp Jobs?',
        detail: 'Mỗi vòng lặp Lloyd k-means trên MapReduce cần 1 Job (Mapper gán điểm vào tâm lưu ở DistributedCache; Reducer tính tâm mới ghi ra HDFS), chứ không gộp hết vào 1 Mapper rồi dùng HashMap.',
      },
    ],
    qaItems: [
      {
        question: 'Ý tưởng "skip the pass already formed by k-means" tiết kiệm thời gian thế nào?',
        answer: 'Về lý thuyết, thay vì để Hierarchical phân cụm lại từ đầu toàn bộ n điểm, nó bỏ qua phần dữ liệu đã ổn định từ k-means nên tổng thời gian là 11s thay vì 5s + 9s = 14s.',
      },
    ],
    transitionCue: 'Chuyển mic sang bạn Hà Quốc Việt trình bày Phần 7, 8 và 9 (Slide 10 đến Slide 14).',
    presenterTip: 'Nêu rõ lý thuyết 6 bước trước, sau đó mới hạ giọng nhấn mạnh 3 điểm phản biện kiến trúc bên dưới.',
  },
  10: {
    slideId: 10,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '65–70 giây',
    visualHighlights: [
      '3 biểu đồ cột nhóm tái dựng chính xác Fig. 5 (Precision), Fig. 6 (Recall) và Fig. 7 (F-measure) kèm giá trị kiểm chứng KaTeX.',
      'Thẻ đỏ bên phải vạch trần công thức Precision tự chế khớp với tỷ lệ số tháng 5/12, 8/12, 12/12.',
    ],
    speechParagraphs: [
      '“Cảm ơn bạn Quang. Em xin tiếp tục với Phần 7 — Experimental. Tác giả so sánh thuật toán Hybrid với k-means và Hierarchical trên 3 thước đo: Precision, Recall và F-measure.”',
      '“Trên biểu đồ: Hybrid dẫn đầu tuyệt đối với Precision 0.99, Recall 0.82 và F-measure 0.90; cao hơn hẳn Hierarchical (0.66 / 0.49 / 0.56) và k-means (0.41 / 0.24 / 0.30). Nhóm đã kiểm chứng lại cả 3 giá trị F-measure theo công thức trung bình điều hòa 2PR/(P+R) — hoàn toàn khớp số học.”',
      '“(Chỉ sang thẻ đỏ bên phải) Nhưng khi soi kỹ Mục 5.1, tác giả lại tự viết một công thức Precision phi chuẩn là Số cụm tính được chia Số cụm thực tế. Thử lấy số cụm của mỗi thuật toán chia cho 12 tháng: 5/12 = 0.416 (báo 0.41), 8/12 = 0.666 (báo 0.66), 12/12 = 1.00 (báo 0.99) — trùng khớp đáng kinh ngạc!”',
    ],
    deepDive: [
      {
        heading: 'Sự nhầm lẫn giữa Pairwise Precision và Cluster Count Ratio',
        detail: 'Đầu Mục 5.1 viết đúng định nghĩa cặp điểm (TP/(TP+FP)), nhưng ngay sau đó lại thay bằng tỷ lệ số lượng cụm tìm thấy trên tổng số cụm thực tế.',
      },
    ],
    qaItems: [
      {
        question: 'Giá trị F-measure 0.90 có bị tính sai không?',
        answer: 'Phép tính F-measure từ 0.99 và 0.82 cho ra 0.897 ≈ 0.90 là đúng công thức, nhưng bản thân đầu vào Precision 0.99 lại được tính theo công thức phi chuẩn nên kéo F-measure tăng theo.',
      },
    ],
    transitionCue: 'Bằng chứng 5, 8 và 12 tháng đó đến từ đâu? Mời mọi người xem phần giải mã ở Slide 11.',
    presenterTip: 'Đọc chậm 3 phép chia 5/12, 8/12, 12/12 vì đây là phát hiện rất thuyết phục trước hội đồng.',
  },
  11: {
    slideId: 11,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Phía trên: Hoạt ảnh MonthUnionHashMap25D minh họa 5 tháng xanh lam + 8 tháng xanh lá bay vào lịch 12 tháng năm 1907 và khử trùng tháng 02-1907 qua HashMap.',
      'Phía dưới: So sánh Execution time (Fig. 8: 5s / 9s / 11s) và thẻ "Thám tử dữ liệu" chứng minh tổng dữ liệu = 1.095 bản ghi (~100 KB).',
    ],
    speechParagraphs: [
      '“Bước sang Phần 8 — Result Analysis. Trước hết về thời gian thực thi (Fig. 8): k-means nhanh nhất mất 5 giây, Hierarchical mất 9 giây, và Hybrid chậm nhất mất 11 giây — dù vẫn tiết kiệm được 3 giây so với chạy độc lập 5 + 9 = 14 giây.”',
      '“(Chỉ lên hoạt ảnh 12 tháng phía trên) Phần đắt giá nhất khi phân tích Hình 9, 10 và 11 là giải mã bản chất dữ liệu. Cộng toàn bộ 12 tháng năm 1907: tháng 2 có 28×3 = 84 bản ghi, tháng 30 ngày có 90, tháng 31 ngày có 93 — tổng cộng chỉ đúng 1.095 bản ghi (~100 KB)!”',
      '“Kỳ lạ hơn nữa: k-means (Fig. 9) chỉ lấy đúng 5 tháng ít hơn 31 ngày (444 điểm); Hierarchical (Fig. 10) lấy đúng 7 tháng 31 ngày cộng thêm tháng 2 (735 điểm); và Hybrid (Fig. 11) chính là phép hợp của hai tập này sau khi dùng HashMap loại bỏ tháng 02-1907 bị trùng (444 + 735 - 84 = 1.095). Điều này cho thấy thuật toán thực chất đang nhóm theo tháng chứ không phải phân cụm nhiệt độ không giám sát.”',
    ],
    deepDive: [
      {
        heading: 'Giải thích tại sao 444 + 735 - 84 = 1.095',
        detail: 'Tháng 02-1907 (84 bản ghi) xuất hiện ở cả k-means lẫn Hierarchical. Khi gộp vào HashMap ở Bước 6, tháng 2 được khử trùng lặp để vừa khớp 365 × 3 = 1.095 bản ghi.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao tác giả lại kết luận 1.095 bản ghi là thành công trên Big Data?',
        answer: 'Tác giả chỉ thử nghiệm trên dữ liệu 1 trạm của năm 1907 (vốn là file mẫu nhỏ trong kho NCDC) rồi suy rộng kết quả cho bài toán Big Data mà không benchmark trên nhiều năm hay nhiều trạm.',
      },
    ],
    transitionCue: 'Không chỉ dừng ở dữ liệu, Bảng tổng hợp Table 2 ở Slide 12 còn lộ ra 3 lỗi toán học nghiêm trọng hơn.',
    presenterTip: 'Chỉ vào ô tháng 02-1907 nhấp nháy trên hoạt ảnh để khán giả thấy ngay phép hợp tập hợp.',
  },
  12: {
    slideId: 12,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '65–70 giây',
    visualHighlights: [
      'Bên trái: Bảng Table 2 nguyên văn trang 246 kèm 4 nút chọn focus tương tác (Tất cả / Lỗi 1 / Lỗi 2 / Lỗi 3).',
      'Bên phải: 3 thẻ kiểm toán toán học giải thích chi tiết từng lỗi.',
    ],
    speechParagraphs: [
      '“Slide 12 là bảng kết quả cuối cùng Table 2 ở trang 246. Nhóm đã gắn sẵn bộ lọc 3 lỗi để mọi người tiện theo dõi từng ô số liệu bất hợp lý.”',
      '“Lỗi 1: Ở thuật toán Hybrid, cột TP rate ghi giá trị 1.2. Trong xác suất và học máy, TPR = TP / (TP + FN) bắt buộc phải nằm trong đoạn [0, 1]; giá trị 1.2 (120%) là bất khả thi về toán học.”',
      '“Lỗi 2: Với k-means, cột TP rate ghi 1.00 nhưng cột Recall lại ghi 0.24! Về mặt định nghĩa toán học, TP rate và Recall là hai tên gọi của cùng một đại lượng nên không thể khác nhau ở cả 3 hàng như vậy.”',
      '“Lỗi 3: Cột cuối cùng mang tên Data point nhưng lại ghi 12, 5 và 8 — đây thực chất là số lượng cụm (số tháng), không phải số điểm dữ liệu (vốn là 1095, 444, 735).”',
    ],
    deepDive: [
      {
        heading: 'Tại sao phản biện viên nên kiểm tra chéo TP rate và Recall?',
        detail: 'Trong ma trận nhầm lẫn (Confusion Matrix), Sensitivity = Recall = True Positive Rate = TP / (TP + FN). Bảng nào tách hai cột này thành hai con số khác nhau đều là lỗi tính toán hoặc copy nhầm chỉ số.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu loại bỏ 3 lỗi ở Table 2 thì đóng góp còn lại của bài báo là gì?',
        answer: 'Đóng góp còn lại nằm ở ý tưởng kết hợp tuần tự hai chiến lược phân cụm để tăng độ phủ dữ liệu và minh họa pipeline MapReduce cơ bản cho bài toán khí tượng NCDC.',
      },
    ],
    transitionCue: 'Từ toàn bộ bức tranh thực nghiệm đó, em xin tổng hợp Phần 9: Kết luận & Hướng phát triển hiện đại.',
    presenterTip: 'Có thể bấm lần lượt nút Lỗi 1, Lỗi 2, Lỗi 3 ngay dưới preview trên màn hình Presenter để làm sáng từng ô bảng.',
  },
  13: {
    slideId: 13,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '60–65 giây',
    visualHighlights: [
      'Cột trái: Kết luận của tác giả, điểm cộng trung thực (thừa nhận chậm 11s) và nhận xét lệch pha về bài toán "Find Max Temp".',
      'Cột phải: 4 thẻ khuyến nghị nâng cấp kiến trúc theo chuẩn học thuật & công nghiệp hiện đại.',
    ],
    speechParagraphs: [
      '“Ở Phần 9 — Conclusion & Future Work, tác giả kết luận thuật toán lai đạt Precision, Recall, F-measure cao nhất, phủ 100% điểm và tìm đúng nhiệt độ cực đại; đồng thời thẳng thắn thừa nhận hạn chế chạy chậm hơn (11s) và cần tối ưu tham số.”',
      '“Nhóm nhận xét thêm về mục tiêu bài toán: tìm nhiệt độ lớn nhất chỉ cần một phép quét MAX O(n) trong MapReduce chứ không cần phân cụm, nên dùng ‘khớp giá trị max’ làm thước đo độ chính xác phân cụm là chưa phù hợp.”',
      '“(Chỉ sang 4 thẻ xanh bên phải) Nếu phát triển tiếp đề tài này một cách chuẩn mực, nhóm đề xuất 4 nâng cấp: (1) chuyển từ MapReduce sang Apache Spark MLlib để chạy in-memory nhanh hơn 10–100 lần; (2) dùng Bisecting k-means hoặc BIRCH; (3) đánh giá bằng Silhouette Score hoặc Davies-Bouldin Index; và (4) thử nghiệm trên nhiều năm NCDC dung lượng hàng chục GB trên cụm đa nút.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao Bisecting k-means là sự thay thế tự nhiên nhất?',
        detail: 'Bisecting k-means bắt đầu từ 1 cụm rồi tách đôi liên tiếp bằng k-means (k=2), vừa giữ cấu trúc phân cấp, vừa đạt độ phức tạp gần tuyến tính O(n) và có sẵn trong Spark MLlib.',
      },
    ],
    qaItems: [
      {
        question: 'Với bài toán không có nhãn thật (unsupervised), nên đánh giá bằng chỉ số nào?',
        answer: 'Dùng các chỉ số nội tại (Internal validation) như Silhouette Score, Davies-Bouldin Index (DBI) hoặc Calinski-Harabasz Index thay cho Precision/Recall giả lập.',
      },
    ],
    transitionCue: 'Cuối cùng, em xin khép lại bằng Slide 14 tổng kết 3 bài học cốt lõi.',
    presenterTip: 'Nhấn mạnh giọng xây dựng ở 4 thẻ nâng cấp bên phải để kết thúc tích cực.',
  },
  14: {
    slideId: 14,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '40–45 giây',
    visualHighlights: [
      '4 khối KPI tổng hợp phía trên: Precision 0.99, F-measure 0.90, 12 cụm / 1.095 bản ghi, và 10 phát hiện kiểm toán học thuật.',
      'Khối Navy phía dưới hiển thị lời cảm ơn, tên 3 thành viên và trạng thái sẵn sàng Q&A.',
    ],
    speechParagraphs: [
      '“Để khép lại bài trình bày, nhóm đúc kết 3 điểm cốt lõi từ bài báo Kumar & Singh (2019): thứ nhất, ý tưởng lai hóa phân hoạch và phân cấp là trực giác tốt nhưng phải cài đặt trên nền tảng in-memory như Spark mới thực sự hiệu quả; thứ hai, luôn kiểm tra quy mô dữ liệu thật đằng sau từ khóa ‘Big Data’; và thứ ba, việc đối chiếu chéo công thức và bảng số liệu giúp phát hiện sớm các lỗi chí mạng như TP rate = 1.2 hay định nghĩa sai thước đo.”',
      '“Em xin thay mặt nhóm gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt cảm ơn Thầy/Cô và các bạn đã lắng nghe. Chúng em rất mong nhận được câu hỏi và góp ý ạ.”',
    ],
    deepDive: [
      {
        heading: 'Tài liệu đính kèm đã chuẩn bị',
        detail: 'Nhóm đã xuất sẵn bản PDF 14 trang trình bày song song Bản gốc tiếng Anh – Phân tích & Phản biện tiếng Việt để đối chiếu chi tiết trong phiên hỏi đáp.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu chỉ tóm tắt bài báo này trong 1 câu để trích dẫn hoặc không trích dẫn?',
        answer: 'Đây là nghiên cứu sơ khai về ghép tuần tự k-means và Hierarchical trên Hadoop với tập mẫu NCDC nhỏ (1.095 bản ghi), có nhiều hạn chế về phương pháp luận và sai sót bảng số liệu nên chỉ nên tham khảo ý tưởng kiến trúc, không nên lấy kết quả bảng làm baseline.',
      },
    ],
    transitionCue: 'Sẵn sàng mở phiên thảo luận Q&A — giữ nguyên màn hình Slide 14 hoặc nhấn phím G để nhảy nhanh tới bất kỳ slide nào được hỏi.',
    presenterTip: 'Mỉm cười kết thúc, giữ phím G sẵn sàng nếu hội đồng hỏi lại số liệu ở Slide 7, 10, 11 hoặc 12.',
  },
};
