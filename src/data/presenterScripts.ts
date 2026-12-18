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
    durationSummary: '~6p 00s',
    focusSummary:
      'Mở đầu, Problem & Motivation (GB→ZB, RDBMS, 6 thách thức Big Data), Related Works [1–25] & 3 baseline bị bỏ sót, Related Theory (Lloyd k-means, lỗ hổng Hybrid Logic & bẫy RAM O(N²) 4.000 GB của Hierarchical).',
    qaDomain: 'Động lực bài toán, tổng quan tài liệu [1–25], lỗ hổng Hybrid Logic (outlier threshold) & độ phức tạp O(N³)/O(N²).',
    accent: '#E65100',
  },
  {
    order: 2,
    name: 'Nguyễn Huy Quang',
    tag: 'Phần 4–6',
    slideRange: 'Slide 06 – 09 (4 slide)',
    slideIds: [6, 7, 8, 9],
    durationSummary: '~5p 30s',
    focusSummary:
      'Giải mã bản ghi ASCII NCDC 1907 (Control/Mandatory/Additional), kiểm toán 30 thuộc tính Table 1 (off-by-one & sót byte 71–75), Hệ thống Hadoop MapReduce (Tab 1 & Tab 2 đối chứng Fig. 3–4), pipeline lai 6 bước và 2 nhóm lỗi kiến trúc/thuật toán.',
    qaDomain: 'Định dạng ASCII NCDC, sai số Table 1, Java BufferedReader vs InputFormat/InputSplit, thiếu <Key, Value> & bằng chứng 1 laptop.',
    accent: '#1C4587',
  },
  {
    order: 3,
    name: 'Hà Quốc Việt',
    tag: 'Phần 7–9',
    slideRange: 'Slide 10 – 14 (5 slide)',
    slideIds: [10, 11, 12, 13, 14],
    durationSummary: '~6p 30s',
    focusSummary:
      'Thực nghiệm Precision/Recall/F₁ & phản biện thước đo Học Không giám sát (Silhouette/DBI/CH/SSE), giải mã 1.095 dòng (~100 KB) & thiếu Scalability (Speedup/Scale-up), kiểm toán 3 lỗi Table 2, Kết luận + 4 hướng nâng cấp & Tổng kết 4 trụ cột.',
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
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Cột trái trên: Tên đầy đủ bài báo gốc (Sunil Kumar & Maninder Singh), tạp chí Big Data Mining and Analytics Vol. 2, No. 4 (12/2019, tr. 240–247) và mã DOI 10.26599/BDMA.2018.9020037.',
      'Cột trái dưới: Hộp “Trọng tâm Phân tích & Phản biện Báo cáo” theo khung 9 phần học thuật với đúng 3 gạch đầu dòng: Đề xuất lai hóa, Giải phẫu 1.095 dòng (~100 KB) và Phản biện 4 nhóm lỗ hổng cốt lõi.',
      'Cột phải: Mô hình cụm Hadoop 3D Isometric chạy lặp liên tục — tầng trên là NameNode điều phối, tầng giữa là 3 tháp DataNode (Node 01 T1–T4, Node 02 T5–T8, Node 03 T9–T12) truyền dữ liệu qua cáp quang về lõi Hybrid Core.',
    ],
    speechParagraphs: [
      '“Em xin kính chào Thầy/Cô và các bạn. Hôm nay nhóm chúng em gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt xin trình bày báo cáo phân tích chuyên sâu và phản biện khoa học bài báo ‘A Novel Clustering Technique for Efficient Clustering of Big Data in Hadoop Ecosystem’ — tạm dịch là Kỹ thuật phân cụm lai nhằm phân cụm hiệu quả dữ liệu lớn trong hệ sinh thái Hadoop.”',
      '“(Chỉ sang khung thông tin tạp chí bên trái) Bài báo do hai tác giả Sunil Kumar và Maninder Singh công bố trên tạp chí Big Data Mining and Analytics, Tập 2, Số 4, tháng 12/2019, trang 240 đến 247, mã DOI 10.26599/BDMA.2018.9020037.”',
      '“(Chỉ xuống hộp 3 trọng tâm bên trái) Báo cáo của nhóm bám sát khung 9 phần học thuật chuẩn và triển khai đồng thời 3 mạch nội dung: Thứ nhất, trình bày trung thực đề xuất của bài báo — kết hợp tốc độ của k-means với phân cụm phân cấp Hierarchical trên Hadoop MapReduce để gom nhóm dữ liệu khí tượng NCDC 1907 và rút nhiệt độ cực đại. Thứ hai, giải phẫu toàn bộ dữ liệu và mã nguồn — kiểm toán độc lập 30 thuộc tính ở Table 1, đối chứng ảnh chụp thật Fig. 4 và chứng minh phép hợp HashMap thực chất chỉ gộp 444 + 735 − 84 = 1.095 dòng, tức khoảng 100 KB.”',
      '“(Chỉ sang mô hình cụm Hadoop 3D bên phải) Và thứ ba, quan trọng nhất — phản biện có hệ thống 4 nhóm lỗ hổng cốt lõi: kiến trúc Hadoop MapReduce (dùng Java BufferedReader phá vỡ InputSplit, thiếu đặc tả Key-Value), bản chất thuật toán O(N³) & lỗ hổng Hybrid Logic, dùng sai thước đo học không giám sát, và thiếu hoàn toàn kiểm thử Scalability.”',
    ],
    deepDive: [
      {
        heading: 'Thông tin xuất bản & giấy phép',
        detail: 'Big Data Mining and Analytics (Tsinghua University Press / IEEE), Vol. 2, No. 4, 12/2019, tr. 240–247, DOI: 10.26599/BDMA.2018.9020037 (CC BY 4.0).',
      },
      {
        heading: 'Phân công trình bày rõ ràng cho 3 thành viên',
        detail: 'Nguyễn Thanh Bình trình bày Phần 1–3 (Slide 01–05: Động lực, Tài liệu & Lý thuyết); Nguyễn Huy Quang trình bày Phần 4–6 (Slide 06–09: Dữ liệu NCDC, Hệ thống & Thuật toán lai); Hà Quốc Việt trình bày Phần 7–9 (Slide 10–14: Thực nghiệm, Kiểm toán Table 2 & Hướng nâng cấp).',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao nhóm chọn phân tích bài báo năm 2019 trên Hadoop MapReduce dù hiện nay Spark phổ biến hơn?',
        answer: 'Bài báo sử dụng đúng bộ dữ liệu khí tượng NCDC kinh điển trong các giáo trình Hadoop, nhưng lại chứa trọn vẹn 4 nhóm lỗi điển hình về kiến trúc phân tán, độ phức tạp thuật toán, thước đo không giám sát và tái lập thực nghiệm — là case study rất thực tế để rèn kỹ năng đọc phản biện bài báo khoa học.',
      },
    ],
    transitionCue: 'Ngay sau đây, em xin bước vào Phần 1: Problem & Motivation ở Slide 2 để làm rõ bài toán Big Data và động lực lai hóa của tác giả.',
    presenterTip: 'Slide chiếu để sạch không ghi tên thành viên nên nhớ giới thiệu đầy đủ tên 3 bạn bằng lời ở câu mở đầu; vừa nói vừa chỉ theo thứ tự từ trên xuống dưới ở cột trái rồi quét sang mô hình 3D bên phải.',
  },
  2: {
    slideId: 2,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Phía trên: Sơ đồ 2.5D hai vùng — bên trái minh họa dữ liệu tăng vọt từ GB → TB → PB → ZB làm RDBMS đơn nút quá tải 99% I/O với 1 đầu đọc/ghi duy nhất; bên phải là hướng đề xuất Hadoop chia tải song song qua 3 node HDFS chạy vào Bộ phân cụm lai (B1 k-means + B2 Hierarchical → F₁ = 0.90). Nút Phát lại đặt gọn ở khe giữa dưới.',
      'Cột 1 dưới (Đỏ): Điểm nghẽn RDBMS đơn nút — bùng nổ GB→ZB, 6 thách thức Big Data và chuyển sang HDFS + MapReduce.',
      'Cột 2 dưới (Xanh dương): Thế kẹt k-means (Tĩnh, nhanh O(n·k·t) 5s nhưng phải đoán trước k và lệ thuộc tâm đầu) ↔ Hierarchical (Động, không cần đoán k nhưng chậm O(N³) và tốn RAM O(N²)).',
      'Cột 3 dưới (Cam): Động lực lai hóa phủ 12/12 cụm tháng (F₁ = 0.90) + hộp cảnh báo vàng vạch trần việc Abstract không nêu rõ bản lai chạy chậm nhất (11s > 9s > 5s).',
    ],
    speechParagraphs: [
      '“Ở Phần 1 — Problem & Motivation, mời Thầy/Cô và các bạn quan sát sơ đồ trực quan phía trên. Bên trái là bài toán thực tế mà tác giả đặt ra: dữ liệu số đang bùng nổ theo cấp số nhân từ gigabyte lên terabyte, petabyte rồi zettabyte. Cơ sở dữ liệu quan hệ RDBMS đơn nút với 1 đầu đọc/ghi duy nhất lập tức quá tải 99% I/O và không thể mở rộng dọc kịp khung thời gian xử lý.”',
      '“(Chỉ xuống thẻ đỏ số 1 bên dưới) Bài báo chỉ ra 6 thách thức cốt lõi của Big Data gồm: quy mô thu thập, tốc độ sinh dữ liệu, tính đa dạng, nhiễu đo và ngoại lai, lưu trữ chia sẻ, và phân tích kịp thời — qua đó biện minh nhu cầu chuyển sang hệ sinh thái Hadoop với lưu trữ phân mảnh HDFS và xử lý song song MapReduce.”',
      '“(Chỉ sang thẻ xanh số 2 ở giữa) Tuy nhiên, khi đưa hai họ phân cụm phổ biến nhất lên Big Data lại vướng một thế kẹt rõ rệt: k-means thuộc nhóm tĩnh, chạy nhanh tuyến tính O(n·k·t) chỉ mất 5 giây nhưng bắt người dùng phải đoán trước số cụm k và rất lệ thuộc vào vị trí tâm khởi tạo; ngược lại, Hierarchical thuộc nhóm động, gom theo cây không cần đoán trước k nhưng lại quá chậm với độ phức tạp O(N³) và ngốn bộ nhớ O(N²). Do đó chạy đơn lẻ thuật toán nào cũng phải đánh đổi giữa tốc độ và độ phủ cụm.”',
      '“(Chỉ sang nhánh phải của sơ đồ trên và thẻ cam số 3 dưới phải) Chính từ động lực đó, tác giả đề xuất bộ phân cụm lai 2 bước: chạy k-means gom nhanh đợt đầu, rồi gọi Hierarchical gom tiếp phần còn thiếu để kỳ vọng phủ trọn 12/12 tháng trên tập NCDC 1907 và đạt F₁ = 0.90. Nhưng có một điểm mù cần vạch rõ ngay từ phần Abstract: dù liệt kê thời gian thực thi là tiêu chí đánh giá, Abstract lại không nêu rõ sự thật rằng bản lai chạy chậm nhất — mất 11 giây so với 9 giây của Hierarchical và 5 giây của k-means.”',
    ],
    deepDive: [
      {
        heading: '6 thách thức Big Data trích từ Katal et al. (2013) [5]',
        detail: 'Data capture (thu thập), speed (tốc độ), data quality (chất lượng/nhiễu), outliers (ngoại lai), data sharing (lưu trữ chia sẻ) và big data analysis (phân tích đúng hạn).',
      },
      {
        heading: 'Mâu thuẫn giữa tuyên bố Abstract và kết quả thực nghiệm',
        detail: 'Abstract tuyên bố thuật toán lai “highly scalable” và đánh giá trên 5 tiêu chí (Accuracy, Precision, Recall, F-measure, Execution Time), nhưng kết luận ở Abstract lại bỏ qua kết quả Execution Time tệ nhất (11s) và cả bài không có bất kỳ thí nghiệm đo Scalability nào.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao RDBMS truyền thống không thể xử lý hiệu quả Big Data cảm biến như NCDC?',
        answer: 'RDBMS tối ưu cho giao dịch ACID và lược đồ quan hệ chặt trên một máy chủ; khi cần quét tuần tự hàng chục TB tệp log/cảm biến, băng thông đĩa và chi phí mở rộng dọc trở thành nút thắt, còn Hadoop cho phép mở rộng ngang trên hàng trăm máy phổ thông và xử lý ngay tại nơi lưu dữ liệu.',
      },
      {
        question: 'Vì sao tác giả nói k-means là “tĩnh” (static) còn Hierarchical là “động” (dynamic)?',
        answer: 'Trong cách gọi của bài báo, k-means cố định số lượng cụm k ngay từ đầu (static), còn Hierarchical xây dựng cây phân cấp lồng nhau nên có thể cắt ở bất kỳ mức độ chi tiết nào để đổi số cụm mà không cần cố định k trước (dynamic).',
      },
    ],
    transitionCue: 'Để hiểu rõ nền tảng nghiên cứu mà tác giả kế thừa, em xin chuyển sang Phần 2: Tổng quan 25 tài liệu tham khảo và khoảng trống baseline ở Slide 3.',
    presenterTip: 'Đọc đúng trình tự: Sơ đồ trái→phải ở trên trước, rồi quét 3 thẻ dưới từ trái sang phải (1 → 2 → 3). Nếu cần chiếu lại luồng gói sáng Bézier, bấm nút “Phát lại” ở khe giữa dưới sơ đồ.',
  },
  3: {
    slideId: 3,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Cột trái (7 cột): Lưới 2×2 hệ thống hóa toàn bộ 25 trích dẫn thành 4 nhánh: Nhóm [1–7] Bối cảnh Big Data & Hadoop; Nhóm [8–14] 4 họ phân cụm kinh điển; Nhóm [15–17, 21] Cơ sở k-means & Complete-link; Nhóm [19–25] Thử nghiệm kết hợp & Dữ liệu NCDC.',
      'Đáy cột trái: Mũi tên hội tụ trực tiếp vào thẻ cam “Tài liệu [18] · Tiền đề trực tiếp (2014) — Patil & Nandedkar” về khai phá dữ liệu thời tiết NCDC trên Hadoop MapReduce.',
      'Cột phải (5 cột): Hộp cảnh báo đỏ “Khoảng trống đối chứng học thuật” xếp dọc 3 chuẩn mực lai hóa bị bỏ qua hoàn toàn: BIRCH (1996, quét 1 lượt O(N)), Bisecting k-means (Spark MLlib, chuẩn lai phân tán) và Canopy + k-means (Apache Mahout, tiền xử lý Hadoop).',
    ],
    speechParagraphs: [
      '“Bước sang Phần 2 — Related Works, điều thú vị đầu tiên là bài báo gốc không tách mục Related Works độc lập mà rải toàn bộ 25 tài liệu tham khảo vào Mục 1, Mục 2 và Mục 4. Nhóm đã hệ thống hóa lại ở lưới 2×2 bên trái thành 4 nhánh rõ ràng để dễ theo dõi.”',
      '“(Chỉ từng ô trong lưới 2×2 bên trái) Nhóm [1–7] trình bày tổng quan 5V Big Data, giới hạn mở rộng dọc RDBMS và kiến trúc phân tán HDFS – MapReduce. Nhóm [8–14] khảo sát 4 họ phân cụm kinh điển gồm Partitioning, Hierarchical, Density và Grid cho dữ liệu y sinh và ảnh số, chỉ ra chưa có thuật toán đơn lẻ nào tối ưu đồng thời tốc độ lẫn hình dạng cụm. Nhóm [15–17, 21] đi vào cơ sở Lloyd k-means và chiến lược gộp cây Complete-link, cùng các biến thể lai metaheuristics như PSO, Simulated Annealing. Còn Nhóm [19–25] đề cập các thử nghiệm kết hợp mẫu nhỏ và chuẩn bản ghi khí tượng NCDC từ năm 1901.”',
      '“(Chỉ xuống thẻ cam [18] ở đáy trái) Tất cả hội tụ trực tiếp về công trình tiền đề gần nhất là Tài liệu [18] của Patil & Nandedkar năm 2014 về khai phá dữ liệu thời tiết NCDC trên Hadoop MapReduce — bài báo kế thừa nguyên định dạng NCDC và mục tiêu tìm nhiệt độ cực đại từ [18], nhưng lại không hề so sánh định lượng với chính [18] trong thực nghiệm.”',
      '“(Chỉ sang cột phản biện bên phải) Lỗ hổng lớn hơn nữa nằm ở khoảng trống đối chứng: tác giả đã bỏ qua hoàn toàn 3 chuẩn mực lai hóa đã rất phổ biến trước năm 2018. Một là BIRCH của Zhang et al. (1996), nén dữ liệu vào cây CF-Tree trong RAM chỉ qua 1 lượt quét O(N) để xóa bỏ điểm nghẽn bộ nhớ O(N²). Hai là Bisecting k-means trong Spark MLlib — chuẩn lai ‘Phân cấp tách đôi + k-means’ chạy lặp trên RAM phân tán nhanh gấp hàng chục lần MapReduce. Và ba là Canopy + k-means của Apache Mahout chạy ngay trên Hadoop, dùng hai ngưỡng khoảng cách rẻ tiền T₁, T₂ để tự ước lượng k trước khi chạy k-means chính xác.”',
    ],
    deepDive: [
      {
        heading: 'Vai trò trực tiếp của tài liệu [18] Patil & Nandedkar (2014)',
        detail: 'Là bài báo tiền đề triển khai k-means và Hierarchical trên dữ liệu NCDC bằng Hadoop MapReduce, nhưng Kumar & Singh (2019) chỉ trích dẫn 1 lần ở phần định nghĩa k-means mà không đối chiếu thời gian chạy hay chất lượng cụm.',
      },
      {
        heading: 'Vì sao 3 baseline bị bỏ sót mang tính quyết định?',
        detail: 'Cả BIRCH, Bisecting k-means và Canopy + k-means đều giải đúng bài toán kết hợp phân hoạch – phân cấp trên dữ liệu lớn với chi phí tuyến tính O(N); chỉ so sánh với k-means và Hierarchical cơ bản khiến tuyên bố “kỹ thuật mới hiệu quả” thiếu sức thuyết phục học thuật.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao thiếu Bisecting k-means và BIRCH lại ảnh hưởng trực tiếp tới tính mới (novelty) của bài báo?',
        answer: 'Vì mục tiêu của bài báo là khắc phục nhược điểm của k-means và Hierarchical trên Big Data, trong khi BIRCH (1996) và Bisecting k-means (tích hợp sẵn trong Spark MLlib từ 2015) đã giải quyết vấn đề đó với độ phức tạp tuyến tính O(N). Không so sánh với chúng khiến không thể chứng minh thuật toán lai tuần tự 6 bước này tốt hơn hay nhanh hơn chuẩn công nghiệp.',
      },
    ],
    transitionCue: 'Sau khi nắm bức tranh tài liệu tham khảo, em xin chuyển sang Phần 3: Cơ sở lý thuyết về hai thuật toán nền tảng, bắt đầu với k-means ở Slide 4.',
    presenterTip: 'Đi đúng theo mũi tên thị giác: quét nhanh 4 ô lưới bên trái → dừng 1 nhịp nhấn mạnh thẻ cam [18] → quét dọc 3 chuẩn mực bị bỏ sót ở cột phải.',
  },
  4: {
    slideId: 4,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '75–80 giây',
    visualHighlights: [
      'Cột trái (7 cột): Mô phỏng 2.5D Lloyd k-means chạy vòng lặp liên tục (tái hiện Hình 1 trong bài báo hội tụ quanh 2 tâm đỏ (0,0) và đen (1,1) với đường biên Voronoi chia đôi không gian) + hộp xanh công thức WCSS c* = argmin ||x − μc||² và chi phí O(n·k·t) ngay bên dưới.',
      'Cột phải trên (2 thẻ nhỏ): Ưu điểm chính (Tốc độ tuyến tính O(n·k·t), dễ song song hóa MapReduce/Spark) và Hạn chế thực sự (Phụ thuộc số cụm k, dễ kẹt cực trị cục bộ và nhạy ngoại lai).',
      'Cột phải giữa (Thẻ đỏ — Lỗi 1): Định nghĩa ngược bản chất ở Mục 2 trang 241 — bản gốc in sai điểm cùng cụm là “very different” thay vì phải rất tương đồng (high similarity).',
      'Cột phải dưới (Thẻ cam — Lỗi 2): Lỗ hổng Hybrid Logic — k-means toán học luôn gán 100% điểm, bài báo không nêu tham số hay công thức ngưỡng cắt ngoại lai (outlier threshold), khiến nhánh đẩy điểm thừa sang Hierarchical trở nên vô nghĩa.',
    ],
    speechParagraphs: [
      '“Bước vào Phần 3 — Related Theory, trước hết là thuật toán phân cụm phân hoạch k-means. Mời mọi người nhìn sang mô phỏng 2.5D chạy lặp liên tục ở cột bên trái — đây là bản tái hiện chính xác Hình 1 trong bài báo, minh họa thuật toán Lloyd tối ưu hàm mục tiêu WCSS với chi phí tuyến tính O(n·k·t).”',
      '“(Chỉ xuống hộp công thức xanh bên dưới mô phỏng) Thuật toán lặp qua đúng 2 pha: pha một gán mọi điểm x về tâm cụm gần nhất theo công thức c* = argmin ||x − μc||² tạo nên đường phân hoạch Voronoi chia kín toàn bộ không gian; pha hai cập nhật lại tọa độ tâm μc bằng trung bình cộng các điểm trong cụm, lặp cho tới khi hội tụ quanh hai tâm (0,0) và (1,1).”',
      '“(Chỉ lên 2 thẻ nhỏ ở góc trên bên phải) Về bản chất lý thuyết, ưu điểm lớn nhất của k-means là tốc độ tuyến tính O(n·k·t), rất dễ song song hóa trên MapReduce hay Spark; còn hạn chế thực sự là phải chọn trước k, dễ kẹt cực trị cục bộ khi đặt tâm khởi tạo xấu và nhạy với điểm ngoại lai.”',
      '“(Chỉ lần lượt xuống thẻ đỏ Lỗi 1 và thẻ cam Lỗi 2 bên phải) Tuy nhiên khi đọc kỹ trang 241, nhóm phát hiện 2 lỗi lý thuyết nghiêm trọng. Lỗi 1 là định nghĩa ngược bản chất: bản gốc viết nhầm các điểm trong cùng 1 cụm lại ‘very different’ (rất khác nhau), trong khi nguyên lý phân cụm đòi hỏi điểm cùng cụm phải rất tương đồng (high similarity) và khác cụm mới khác biệt. Lỗi 2 nghiêm trọng hơn nhiều — đây là lỗ hổng cốt tử trong Hybrid Logic: bài báo khẳng định k-means để sót nhiều điểm không thuộc cụm nào để chuyển sang Hierarchical. Về mặt toán học, k-means là phân hoạch kín toàn không gian nên luôn gán 100% điểm dữ liệu vào một tâm cụm gần nhất; chỉ có thể loại điểm nếu định nghĩa một ngưỡng khoảng cách cắt bỏ (outlier threshold), nhưng toàn bộ bài báo không hề định nghĩa bất kỳ tham số hay công thức ngưỡng nào. Do đó điều kiện rẽ nhánh ‘nếu dữ liệu chưa thuộc cụm nào thì đưa vào Hierarchical’ là vô nghĩa về mặt thuật toán!”',
    ],
    deepDive: [
      {
        heading: 'Tính chất phân hoạch toàn phần (Voronoi Partition)',
        detail: 'Trong không gian Euclid, hàm khoảng cách ||x − μc||² luôn xác định và hữu hạn với mọi điểm x, do đó 100% điểm đầu vào đều có tâm gần nhất và không thể “không thuộc cụm nào” trong k-means chuẩn.',
      },
      {
        heading: 'Liên kết trực tiếp với kết quả giải phẫu ở Slide 11',
        detail: 'Lỗi nhận định ở trang 241 báo hiệu sớm rằng tác giả không chạy Lloyd k-means Euclid chuẩn lên dữ liệu nhiệt độ — thực tế ở Slide 11 sẽ chứng minh k-means chỉ gom đúng 5 tháng có số ngày dưới 31.',
      },
    ],
    qaItems: [
      {
        question: 'Vậy làm sao để k-means có thể tách điểm ngoại lai một cách hợp lệ về mặt toán học?',
        answer: 'Phải sử dụng biến thể có ngưỡng cắt rõ ràng như Thresholded k-means hoặc k-means-- (Chawla & Gionis, 2013): định nghĩa bán kính tối đa τ (ví dụ τ = μ_d + 2σ_d), các điểm có ||x − μc|| > τ mới được tách vào tập ngoại lai để xử lý riêng.',
      },
    ],
    transitionCue: 'Đó là nửa thứ nhất của cặp lai. Tiếp theo ở Slide 5 là thuật toán nền tảng thứ hai: Phân cụm phân cấp Hierarchical.',
    presenterTip: 'Mô phỏng bên trái tự động chạy vòng lặp mượt nên không cần bấm điều khiển; hãy dành nhiều thời gian nhất và nhấn giọng dứt khoát vào 3 gạch đầu dòng của thẻ Lỗi 2 (Lỗ hổng Hybrid Logic).',
  },
  5: {
    slideId: 5,
    speakerName: 'Nguyễn Thanh Bình',
    speakerTag: 'Phần 1–3',
    speakerAccent: '#E65100',
    durationLabel: '75–80 giây',
    micHandoffTo: 'Nguyễn Huy Quang (Slide 6)',
    visualHighlights: [
      'Cột phải (7 cột): Mô phỏng cây Dendrogram 2.5D chạy vòng lặp mượt từ 6 điểm lá A..F gộp dần lên gốc với mặt phẳng lát cắt ngang h* di chuyển + hộp xanh giải thích lát cắt h* (không cần đoán k) ở dưới.',
      'Cột trái trên (2 thẻ nhỏ): So sánh 2 nhánh — Agglomerative (Bottom-up: gộp dần từng cặp gần nhất thành cây, không cần đoán trước k) vs Divisive (Top-down: khởi đầu từ 1 cụm bao trùm rồi tách nhỏ dần theo tầng).',
      'Cột trái giữa (Thẻ đỏ phản biện Big Data): Độ phức tạp O(N³) (tối ưu O(N² log N)) và RAM O(N²) → N = 10⁶ điểm cần 10¹² ô ma trận ≈ 4.000 GB RAM; bài báo cũng không hề trình bày cách song song hóa ma trận khoảng cách trên MapReduce.',
      'Cột trái dưới (Thẻ vàng — Dấu vết tin sinh học tr. 241–242): Hình 2 bản gốc viết sai chính tả “DENDOGRAM” (lấy cây sinh học), và Mục 2.2 lạc đề với cụm từ “expression patterns” (biểu hiện gen).',
    ],
    speechParagraphs: [
      '“Tiếp nối Phần 3 là thuật toán phân cụm phân cấp Hierarchical. Mời mọi người nhìn sang cột bên phải trước: đây là mô phỏng cây Dendrogram 2.5D chạy lặp liên tục từ 6 điểm A đến F. Các vòng tròn đồng tâm dưới sàn thể hiện các cụm lồng nhau mở rộng dần; điểm mạnh nhất của Dendrogram là không cần đoán trước số cụm k — người dùng chỉ cần di chuyển mặt phẳng lát cắt ngang h* lên xuống để thu được số cụm bất kỳ mà không phải chạy lại từ đầu.”',
      '“(Chỉ sang 2 thẻ nhỏ trên cùng bên trái) Hierarchical có hai chiến lược đối ngược nhau: Agglomerative đi theo hướng Bottom-up, gộp dần từng cặp gần nhất thành cây lớn — trong bài báo tác giả nhắc tới Complete-link để tạo các cụm kích thước đều; còn Divisive đi theo hướng Top-down, khởi đầu từ một cụm bao trùm toàn bộ dữ liệu rồi tách nhỏ dần theo từng tầng.”',
      '“(Chỉ vào thẻ phản biện đỏ ở giữa bên trái) Thế nhưng đây lại là sai lầm rất lớn về độ phức tạp tính toán: việc đưa Hierarchical Clustering vào bước sau đã làm mất hoàn toàn ý nghĩa của Big Data! Agglomerative có độ phức tạp thời gian lên tới O(N³) — ngay cả bản tối ưu nhất cũng là O(N² log N) — và độ phức tạp không gian là O(N²) để lưu ma trận khoảng cách giữa mọi cặp điểm. Nhìn con số minh họa trong khung: chỉ cần 1 triệu điểm dữ liệu (N = 10⁶), ma trận khoảng cách đã phình lên 10¹² ô, tốn xấp xỉ 4.000 GB RAM! Nếu tập dữ liệu thực sự lớn ở tầm Big Data, bước này hoàn toàn bất khả thi — hơn nữa bài báo cũng không hề trình bày bất kỳ cơ chế nào để song song hóa ma trận khoảng cách này trên Hadoop MapReduce.”',
      '“(Chỉ xuống thẻ vàng góc dưới bên trái) Cuối cùng ở trang 241–242 còn sót lại dấu vết sao chép từ tài liệu tin sinh học rất rõ: Hình 2 in sai chính tả thành ‘DENDOGRAM’ và thực chất là cây phát sinh chủng loại sinh học (Simplicifolious clade), còn trong Mục 2.2 khi liệt kê hạn chế lại xuất hiện cụm từ ‘expression patterns’ — thuật ngữ phân cụm biểu hiện gen vốn không liên quan đến dữ liệu thời tiết.”',
      '“Như vậy em đã trình bày xong 3 phần đầu về Bài toán, Tổng quan tài liệu và Cơ sở lý thuyết. Phần tiếp theo đi sâu vào dữ liệu NCDC, kiến trúc Hadoop MapReduce và pipeline lai 6 bước xin mời bạn Nguyễn Huy Quang trình bày ạ.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao bài báo trích O(n²) cho Complete-link nhưng thực tế vẫn nghẽn Big Data?',
        detail: 'Thuật toán tuần tự kinh điển SLINK (1973) và CLINK (1977) giảm thời gian xuống O(N²) trên một máy, nhưng vẫn vướng giới hạn tính mọi cặp khoảng cách O(N²) và đồng bộ toàn cục mỗi bước gộp — không thể mở rộng tự nhiên trên MapReduce nếu không nén trước bằng CF-Tree (BIRCH) hoặc phân chia xấp xỉ.',
      },
      {
        heading: 'Phép tính dung lượng 4.000 GB RAM cho N = 10⁶',
        detail: 'Ma trận khoảng cách đối xứng đầy đủ cho N = 10⁶ điểm gồm 10¹² phần tử; với số thực 4 byte (float32) là 4.000 GB (nếu lưu nửa tam giác trên vẫn tốn ~2.000 GB RAM, và với float64 lên tới 4.000–8.000 GB) — vượt xa bộ nhớ cụm Hadoop thông thường.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao bài báo lại ưu ái Complete-link thay vì Single-link?',
        answer: 'Single-link đo khoảng cách giữa 2 cụm theo cặp điểm gần nhất nên dễ bị hiệu ứng kéo chuỗi (chaining effect), tạo cụm dài ngoằn ngoèo; Complete-link đo theo cặp xa nhất nên cho cụm gọn, đồng đều hơn — nhưng vẫn giữ nguyên nhược điểm chi phí O(N²)–O(N³).',
      },
    ],
    transitionCue: 'Chuyển micro sang bạn Nguyễn Huy Quang trình bày Phần 4, 5 và 6 (từ Slide 6 đến Slide 9).',
    presenterTip: 'Lưu ý bố cục đảo gương của Slide 5: nói mô phỏng cây Dendrogram bên PHẢI trước để khán giả hiểu trực giác, rồi quay sang đánh mạnh thẻ đỏ 4.000 GB RAM và thẻ vàng Tin sinh học bên TRÁI, cuối cùng chuyển mic mượt mà cho Quang.',
  },
  6: {
    slideId: 6,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Phía trên: Bộ quét byte 2.5D tương tác 5 bước (NCDCByteScanner25D) chạy dọc dòng ASCII thô năm 1907, chiếu tia xuống 5 khối giải mã và gắn dấu sao đúng 3 vùng Mapper giữ lại.',
      'Ở giữa: Dải bản đồ 3 phân vùng độ dài cố định: 1. Control Section (Byte 1–60, 60B), 2. Mandatory Section (Byte 61–105, 45B), 3. Additional Data (Byte 106+).',
      'Phía dưới: Lưới biên tập 2×2 giải mã chi tiết: (1) Trạm 029170 · Kuopio Phần Lan & chuẩn ASCII fixed-width; (2) Trường #1 Khóa Ngày 01/01/1907 (vị trí 16–23); (3) Trường #2 Giá trị Nhiệt độ -0139 → -13.9°C (vị trí 88–92, lọc +9999); (4) Trường #3 Quality Code = 1 (vị trí 93, tập hợp lệ {0,1,4,5,9}).',
    ],
    speechParagraphs: [
      '“Cảm ơn bạn Bình. Tiếp nối báo cáo với Phần 4 — Data, bộ dữ liệu thực nghiệm của bài báo được lấy từ kho khí tượng bề mặt NCDC (National Climatic Data Center), tổng hợp dữ liệu đo theo giờ từ khoảng 20.000 trạm trên toàn cầu bắt đầu từ năm 1901, và nhóm tác giả sử dụng tệp năm 1907.”',
      '“(Chỉ lên thanh quét byte 2.5D phía trên và dải 3 phân vùng ở giữa) Khác với dữ liệu CSV có dấu phẩy hay JSON có khóa rõ ràng, mỗi bản ghi NCDC là một chuỗi ASCII viết liền cố định độ dài theo từng byte. Cụ thể gồm 3 phần: 60 byte đầu (Byte 1–60) là Control Section lưu mã trạm, ngày giờ và tọa độ địa lý; 45 byte tiếp theo (Byte 61–105) là Mandatory Section chứa thông số gió, mây, tầm nhìn và nhiệt độ không khí; từ Byte 106 trở đi là Additional Data có độ dài thay đổi.”',
      '“(Chỉ xuống 4 ô lưới 2×2 phía dưới theo chiều từ trái sang phải, trên xuống dưới) Khi giải mã đúng dòng dữ liệu thô đầu tiên ở Hình 3, ô trên trái xác định đây là trạm 029170 tại Kuopio, Phần Lan với tọa độ +62.9°N, +27.6°E. Dù cả bản ghi chứa rất nhiều thông tin, chương trình Mapper thực tế chỉ trích đúng 3 trường có đánh dấu sao:”',
      '“Trường dùng số 1 là Khóa (Key) ở vị trí 16–23 gồm đúng 8 ký tự chuẩn YYYYMMDD là 19070101 (tức ngày 01/01/1907), được cắt bằng lệnh substring(15, 23) để gom nhóm theo ngày và tháng. Trường dùng số 2 là Giá trị (Value) ở vị trí 88–92 gồm 1 dấu cộng/trừ kèm 4 chữ số nhân hệ số 10 — chuỗi -0139 ứng với -13.9°C, còn giá trị +9999 là mã khuyết cảm biến buộc phải loại bỏ. Và trường dùng số 3 là Bộ lọc Chất lượng ở vị trí 93 — chỉ những bản ghi có Quality Code thuộc tập hợp lệ {0, 1, 4, 5, 9} (ở đây bằng 1) mới được giữ lại.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao NCDC lưu nhiệt độ nhân 10 ở dạng số nguyên có dấu?',
        detail: 'Quy ước NOAA ISD nhân nhiệt độ (°C) với 10 để lưu gọn trong đúng 5 byte cố định (1 dấu + 4 chữ số) mà không tốn ký tự dấu chấm thập phân, đồng thời dùng +9999 làm giá trị sentinel cho dữ liệu thiếu.',
      },
      {
        heading: 'Ý nghĩa của 3 lần đo mỗi ngày tại trạm 029170 năm 1907',
        detail: 'Trạm Kuopio năm 1907 ghi nhận đều đặn 3 mốc giờ 06:00, 13:00 và 20:00 mỗi ngày — chi tiết này sẽ là chìa khóa giải mã quy mô thật 365 × 3 = 1.095 bản ghi ở Slide 11.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao chuẩn NCDC không dùng CSV hay JSON mà phải dùng ASCII fixed-width?',
        answer: 'Kho dữ liệu lịch sử NCDC trải dài từ năm 1901 và ban đầu thiết kế cho hệ thống băng từ/mainframe; định dạng cố định byte giúp tiết kiệm dung lượng phân tách và cho phép đọc trực tiếp từng trường theo vị trí O(1) mà không sợ lỗi ký tự phân cách.',
      },
    ],
    transitionCue: 'Vừa rồi là cấu trúc chuẩn của một dòng NCDC. Mời mọi người sang Slide 7 để xem kết quả kiểm toán 30 thuộc tính trong Table 1 của bài báo.',
    presenterTip: 'Trong lúc giải thích 3 trường đánh dấu sao, có thể bấm trực tiếp các nút Bước 2 (Ngày đo ★), Bước 4 (Nhiệt độ ★) và Bước 5 (Mã lọc ★) ngay dưới thanh quét để khóa khung hình minh họa.',
  },
  7: {
    slideId: 7,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Cột trái trên: Hình minh họa 8 ô ký tự (ô 16 đến ô 23: 1-9-0-7-0-1-0-1) tô đỏ ô cuối số 23 để cho thấy công thức sai 23 − 16 = 7 sẽ làm cắt mất chữ số 1 cuối cùng.',
      'Cột trái giữa: 3 thẻ KPI phát hiện sai sót biên tập — Lệch số lượng (32 ↔ 30), Bỏ quên 5 byte (71–75 Ceiling height), và Sai độ dài (6 dòng quên cộng 1).',
      'Cột trái dưới: Thẻ xanh đối chiếu code Java — chỉ dùng 3/30 trường (#4 Ngày, #25 Nhiệt độ, #26 Mã lọc) và điểm may mắn là substring(15, 23) đếm từ 0 nên code vẫn cắt đúng 8 ký tự.',
      'Cột phải (7 cột): Bảng kiểm toán đầy đủ 6 thuộc tính sai độ dài (Attr 2, 3, 4, 7, 8, 9) kèm công thức Đúng = Cuối − Đầu + 1 và hộp xanh “Đánh giá công tâm” ở đáy cho các trường #13–#30.',
    ],
    speechParagraphs: [
      '“Slide 7 là kết quả kiểm toán chi tiết Table 1 ở trang 243 của bài báo. Trước hết mời mọi người nhìn ô minh họa ở góc trên bên trái với thuộc tính số 4 là Ngày đo (vị trí ô 16 đến ô 23). Khi đếm cả hai đầu mút, chuỗi 19070101 gồm đủ 8 ô ký tự; nhưng tác giả lại lấy 23 trừ 16 bằng 7 — nếu lập trình theo đúng bảng này thì ô số 23 tô đỏ sẽ bị cắt cụt, làm mất hẳn chữ số 1 cuối cùng của ngày!”',
      '“(Chỉ 3 thẻ KPI ở giữa cột trái) Áp dụng công thức đếm đúng là Cuối trừ Đầu cộng 1, nhóm phát hiện 3 lỗi biên tập rõ ràng trong Table 1: Thứ nhất là lệch số lượng — lời văn trang 242 viết có 32 thuộc tính nhưng bảng chỉ in 30 dòng. Thứ hai là bỏ quên hẳn 5 byte từ vị trí 71 đến 75 — bảng nhảy thẳng từ 70 sang 76, làm mất trường Ceiling height dimension (độ cao trần mây) theo chuẩn NOAA. Và thứ ba là 6 dòng bị ghi sai độ dài.”',
      '“(Chỉ sang bảng 6 dòng ở cột bên phải) Cụ thể trên bảng kiểm toán bên phải: Attr 2 mã trạm USAF (5–10) ghi 5 thay vì 6; Attr 3 WBAN (11–15) ghi 4 thay vì 5; Attr 4 Ngày đo (16–23) ghi 7 thay vì 8; Attr 7 Vĩ độ (29–34) ghi 5 thay vì 6 vì quên dấu +; Attr 8 Kinh độ (35–41) ghi 6 thay vì 7; và Attr 9 Loại báo cáo (42–46) lại ghi dư thành 6 thay vì đúng 5 ký tự ‘FM-12’.”',
      '“(Chỉ xuống hộp xanh ở đáy trái và đáy phải) Tuy nhiên, nhóm đánh giá rất công tâm ở hai điểm: một là toàn bộ các thuộc tính từ #13 đến #30 — bao gồm hai trường cốt lõi là Nhiệt độ không khí (88–92, 5 byte) và Mã chất lượng (93, 1 byte) — đều được tính đúng; hai là trong 30 cột, Mapper chỉ dùng đúng 3 cột (#4, #25, #26) và vì lệnh substring(15, 23) của Java đếm từ chỉ số 0 và loại cận trên (23 − 15 = 8), nên mã nguồn thực tế vẫn cắt đủ 8 chữ số ngày mà không bị hỏng bởi lỗi in ấn trên bảng.”',
    ],
    deepDive: [
      {
        heading: 'Giải thích chuẩn xác lỗi nhảy byte 71–75 (NOAA ISD)',
        detail: 'Trong đặc tả chính thức của NOAA Integrated Surface Database, vị trí 71–75 (5 ký tự) lưu Ceiling height dimension ngay giữa Wind speed quality code (70) và Ceiling quality code (76).',
      },
      {
        heading: 'Vì sao lỗi Table 1 không làm sai đầu ra ở Fig. 4?',
        detail: 'Trong Java, line.substring(15, 23) tự động lấy đúng 8 ký tự ứng với byte 16–23 (1-based). Điều này chứng minh tác giả đã tự tính nhẩm lại cột độ dài bằng tay khi soạn bảng vào bài báo và mắc lỗi off-by-one.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu code chạy thực tế vẫn cắt đúng ngày, tại sao nhóm vẫn dành 1 slide kiểm toán Table 1?',
        answer: 'Kiểm toán Table 1 thể hiện tính chặt chẽ khi thẩm định tài liệu khoa học: một bài báo chuẩn phải cho phép người đọc tái lập (reproduce) chính xác theo đặc tả công bố. Nếu sinh viên hay kỹ sư viết parser theo đúng độ dài in sai trong Table 1 sẽ bị lệch toàn bộ byte phía sau.',
      },
    ],
    transitionCue: 'Sau khi giải mã và kiểm toán xong dữ liệu đầu vào, em xin chuyển sang Phần 5: Kiến trúc hệ thống Hadoop MapReduce ở Slide 8.',
    presenterTip: 'Đi đúng nhịp: ô 23 tô đỏ góc trên trái → 3 thẻ KPI giữa trái → quét nhanh bảng 6 lỗi bên phải → chốt lại đánh giá công tâm ở 2 hộp xanh dưới đáy.',
  },
  8: {
    slideId: 8,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '80–85 giây',
    visualHighlights: [
      'Tab 1 (Luồng MapReduce 5 Pha & Lỗ hổng <Key, Value>): Hoạt ảnh 5 pha tương tác (HDFS → Mapper → Shuffle → Reducer → part-0001) + 3 thẻ đáy hiển thị cặp <Key, Value> cụ thể (<"01-01-1907", -13> → [-13, -11, -16] → -11°C) và chỉ rõ việc bài báo không đặc tả <Key, Value> cho vòng lặp phân cụm.',
      'Tab 2 (Phản biện Kiến trúc Hadoop & Đối chứng Fig. 3–4): Bố cục 7/5 — Cột trái đối chứng 3 mâu thuẫn giữa lời văn và ảnh thật Fig. 4; Cột phải có 3 thẻ chứng cứ sắc bén: (1) Lạm dụng Java BufferedReader phá vỡ InputSplit & dễ OutOfMemoryError, (2) Phép chia nguyên cắt cụt -0139 ÷ 10 = -13°C, (3) Bằng chứng chạy 1 laptop cá nhân Ubuntu (gedit, /home/nav/Downloads, pin 48%).',
    ],
    speechParagraphs: [
      '“Bước sang Phần 5 — System, Slide 8 được chia làm 2 Tab để đối chiếu trực tiếp giữa lý thuyết mô tả và bằng chứng thực tế. Ở Tab 1, sơ đồ 5 pha phía trên và 3 thẻ bên dưới mô phỏng luồng MapReduce cho bài toán lọc nhiệt độ NCDC: Pha Mapper đọc từng dòng ASCII từ các khối InputSplit trên HDFS, loại mã lỗi +9999 và phát ra cặp <“01-01-1907”, -13>; pha Shuffle & Sort gom 3 lần đo sáng (06h), chiều (13h), tối (20h) có cùng Khóa ngày thành danh sách [-13, -11, -16]; và pha Reducer lấy MAX ra -11°C xuất vào tệp part-0001.”',
      '“Tuy nhiên, cần chỉ rõ lỗ hổng kiến trúc ngay trên Tab 1: bài báo chỉ mô tả Map và Reduce một cách chung chung như một quy trình lập trình tuần tự, hoàn toàn KHÔNG định nghĩa cặp <Key, Value>, cơ chế Shuffle/Sort hay cách Reducer hợp nhất tâm cụm phân tán từ nhiều Mapper cho pha phân cụm lai!”',
      '“(Bấm chuyển sang Tab 2 ngay trên màn hình) Chuyển sang Tab 2 để đối chứng trực tiếp lời mô tả với ảnh chụp thật Fig. 4 ở cột trái, ta phát hiện 3 mâu thuẫn rành rành: Thứ nhất, văn bản khai báo kiểu số nguyên IntWritable nhưng lại viết ví dụ thập phân dương (19070101, 13.9), trong khi ảnh thật Fig. 4 toàn bộ là số nguyên ÂM (-11, -13, -16). Thứ hai, bài báo mô tả khóa dạng YYYYMMDD và khẳng định mọi cặp khóa – giá trị đều duy nhất, nhưng tệp part-0001 thực tế lại in DD-MM-YYYY (01-01-1907) và riêng cặp (01-07-1907, -5) bị lặp y hệt 2 lần!”',
      '“(Chỉ sang 3 thẻ ở cột bên phải của Tab 2) Ba thẻ bên phải tổng kết 3 bằng chứng đanh thép về kiến trúc: Một là lỗi nghiêm trọng lạm dụng Java BufferedReader thay vì InputFormat chuẩn của Hadoop, làm phá vỡ hoàn toàn cơ chế phân mảnh song song InputSplit của HDFS và dễ gây tràn RAM (OutOfMemoryError) trên từng node khi gặp Big Data thật. Hai là phép chia nguyên int / 10 khiến -0139 ÷ 10 thành -13°C, cắt cụt mất hẳn phần lẻ -0.9°C. Và ba là ảnh chụp trình soạn thảo gedit trên Ubuntu (Fig. 4) để lộ đường dẫn /home/nav/Downloads cùng biểu tượng pin laptop 48% — xác nhận toàn bộ thực nghiệm chỉ chạy ở chế độ giả phân tán trên đúng 1 laptop cá nhân!”',
    ],
    deepDive: [
      {
        heading: 'Tại sao Java BufferedReader phá vỡ cơ chế cốt lõi của Hadoop?',
        detail: 'Hadoop đạt khả năng xử lý song song nhờ InputFormat chia tệp HDFS lớn thành các InputSplit (mặc định 128 MB) và điều phối mỗi Mapper chạy tại đúng DataNode chứa dữ liệu (data locality). Đọc tệp trực tiếp qua Java BufferedReader kéo toàn bộ tệp qua 1 luồng tuần tự, phá vỡ InputSplit và dễ gây OutOfMemoryError.',
      },
      {
        heading: 'Đối chứng chính xác 3 dòng đầu Fig. 3 → Fig. 4',
        detail: 'Dòng 06:00 (-0139 ÷ 10 = -13), dòng 13:00 (-0117 ÷ 10 = -11), dòng 20:00 (-0161 ÷ 10 = -16). Mọi số liệu đều khớp phép chia số nguyên âm, bác bỏ hoàn toàn ví dụ dương 13.9 trong văn bản.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao cặp (01-07-1907, -5) lại có thể bị lặp 2 lần trong đầu ra MapReduce?',
        answer: 'Trong Hadoop chuẩn, nếu Reducer thực sự gom theo Key là ngày thì mỗi khóa ngày chỉ xuất hiện đúng 1 dòng trong một tệp part-0001. Việc lặp khóa chứng tỏ hoặc có nhiều hơn 1 Reducer / nhiều lượt ghi nối file, hoặc file đầu ra không phải kết quả Reduce gom duy nhất theo ngày như tác giả khẳng định.',
      },
      {
        question: 'Làm tròn cụt -0139 ÷ 10 = -13°C có ảnh hưởng lớn không?',
        answer: 'Có — sai số tới 0.9°C trong bài toán khí tượng là rất đáng kể, và càng làm lệch khoảng cách Euclid nếu đưa trực tiếp giá trị đã cắt cụt vào bước phân cụm phía sau.',
      },
    ],
    transitionCue: 'Sau khi thấy rõ những lỗ hổng ở hạ tầng hệ thống, chúng ta cùng đi vào trái tim thuật toán ở Phần 6: Methodology trên Slide 9.',
    presenterTip: 'Nhớ bấm nút chuyển từ Tab 1 sang Tab 2 trên màn hình Presenter đúng lúc bắt đầu đoạn thoại thứ ba; đọc rõ bằng chứng “pin laptop 48%” vì đây là chi tiết kiểm chứng rất đắt giá.',
  },
  9: {
    slideId: 9,
    speakerName: 'Nguyễn Huy Quang',
    speakerTag: 'Phần 4–6',
    speakerAccent: '#1C4587',
    durationLabel: '80–85 giây',
    micHandoffTo: 'Hà Quốc Việt (Slide 10)',
    visualHighlights: [
      'Phía trên: Lưu đồ 2.5D tương tác 6 bước (HybridPipeline25D) thể hiện trọn quy trình: B1 Đọc 1.095 dòng qua Java BufferedReader → B2 k-means gom 5 tháng (444 dòng) → B3 Kiểm tra độ phủ chưa đủ 12 tháng → B4 Hierarchical gom tiếp 8 tháng (735 dòng, bỏ qua lượt k-means) → B5 Lọc trùng HashMap xóa bản sao Tháng 02 (−84 dòng) → B6 Hoàn tất 12/12 tháng (F₁ = 0.90 sau 11s).',
      'Cột trái dưới (Thẻ đỏ — Nhóm lỗi #1): Lỗi nghiêm trọng về Kiến trúc Hadoop MapReduce — (a) Lạm dụng Java BufferedReader phá vỡ InputSplit / dễ OutOfMemoryError; (b) Không định nghĩa cặp <Key, Value>, Shuffle/Sort và cách Reducer hợp nhất cụm.',
      'Cột phải dưới (Thẻ cam — Nhóm lỗi #2): Sai lầm về Bản chất Thuật toán & Độ phức tạp — (a) Lỗ hổng Hybrid Logic tại Bước 3 (k-means gán 100% điểm, thiếu outlier threshold); (b) Hierarchical bước sau O(N³)/O(N² log N) & RAM O(N²) không song song hóa ma trận khoảng cách làm mất ý nghĩa Big Data.',
    ],
    speechParagraphs: [
      '“Slide 9 trình bày trái tim của bài báo — Phần 6: Methodology với lưu đồ lai 6 bước nối tiếp ở phía trên. Bước 1, chương trình đọc 1.095 dòng dữ liệu thông qua Java BufferedReader rồi đẩy vào hàm Map. Bước 2, chạy k-means gom đợt đầu và thu được 5 cụm tháng (444 dòng). Bước 3, kiểm tra xem dữ liệu đã phủ hết vào các cụm chưa — thấy chưa đủ 12 tháng nên kích hoạt nhánh bổ sung.”',
      '“Sang Bước 4, hệ thống chạy tiếp thuật toán Hierarchical để gom phần còn lại (bỏ qua các lượt k-means đã tạo) và thu được 8 tháng (735 dòng). Bước 5, toàn bộ kết quả được đưa vào một HashMap trong bộ nhớ để khử bản sao trùng lặp của Tháng 02 (xóa 84 dòng trùng), trước khi Bước 6 xuất ra đủ 12/12 tháng đạt F₁ = 0.90 sau 11 giây.”',
      '“(Chỉ sang cột đỏ bên trái phía dưới) Đi sâu phản biện kỹ thuật, thiết kế này vấp phải hai nhóm sai lầm cốt lõi đặt song song ở nửa dưới slide. Bên trái là Nhóm lỗi 1 — Kiến trúc Hadoop MapReduce: việc đọc tệp trực tiếp bằng Java BufferedReader rồi mới đẩy vào Map làm phá vỡ hoàn toàn cơ chế phân mảnh song song InputSplit của HDFS, rất dễ gây OutOfMemoryError khi xử lý dữ liệu lớn. Cùng với đó, tác giả không hề đặc tả cặp <Key, Value>, cơ chế Shuffle/Sort và cách Reducer hợp nhất cụm phân tán — mà dùng HashMap cục bộ trên bộ nhớ một máy, đồng thời thiếu hoàn toàn mã giả, hàm khoảng cách, tham số k và tiêu chí dừng hội tụ.”',
      '“(Chỉ sang cột cam bên phải phía dưới) Bên phải là Nhóm lỗi 2 — Bản chất Thuật toán & Độ phức tạp: tại Bước 3, điều kiện kiểm tra ‘nếu dữ liệu chưa thuộc cụm nào thì đưa sang Hierarchical’ vướng lỗ hổng Hybrid Logic vì k-means chuẩn luôn gán 100% điểm vào tâm gần nhất, còn bài báo lại không định nghĩa bất kỳ tham số hay công thức ngưỡng ngoại lai (outlier threshold) nào. Hơn nữa, đưa Hierarchical với thời gian O(N³) (tối ưu O(N² log N)) và bộ nhớ O(N²) vào Bước 4 mà không song song hóa ma trận khoảng cách trên MapReduce sẽ làm mất hoàn toàn ý nghĩa Big Data.”',
      '“Phần trình bày của em về Dữ liệu, Hệ thống và Phương pháp đến đây là kết thúc. Tiếp theo về Thực nghiệm, Kiểm toán số liệu và Kết luận, em xin chuyển micro sang bạn Hà Quốc Việt ạ.”',
    ],
    deepDive: [
      {
        heading: 'Cài đặt k-means phân tán chuẩn trên Hadoop MapReduce khác gì bài báo?',
        detail: 'Trong MapReduce chuẩn (như Apache Mahout), mỗi vòng lặp Lloyd k-means là 1 Job độc lập: tâm cụm phát qua DistributedCache → Mapper gán điểm và xuất <ClusterID, Vector> → Combiner tính tổng cục bộ → Reducer tính tâm mới ghi ra HDFS. Không bao giờ dùng BufferedReader + HashMap cục bộ cho toàn bộ tệp.',
      },
      {
        heading: 'Cơ chế “skip the pass already formed by k-means” thực tế tiết kiệm được gì?',
        detail: 'Trên mẫu nhỏ 1.095 dòng, bỏ qua nhánh đã gom giúp tổng thời gian còn 11s thay vì 5s + 9s = 14s, nhưng vẫn chậm hơn cả hai thuật toán đơn lẻ và không thay đổi được bậc độ phức tạp O(N³)/O(N²) khi N tăng lớn.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao dùng HashMap trong bộ nhớ để khử trùng ở Bước 5 lại nguy hiểm với Big Data?',
        answer: 'HashMap lưu trực tiếp toàn bộ khóa-giá trị trong Java Heap RAM của một máy đơn lẻ. Khi dữ liệu lên tới hàng chục hoặc hàng trăm GB, HashMap sẽ lập tức tràn bộ nhớ (OutOfMemoryError) thay vì tận dụng cơ chế phân mảnh Shuffle/Sort ra đĩa phân tán của Hadoop.',
      },
    ],
    transitionCue: 'Chuyển micro sang bạn Hà Quốc Việt trình bày Phần 7, 8 và 9 (từ Slide 10 đến Slide 14).',
    presenterTip: 'Có thể bấm từng nút B1→B6 dưới sơ đồ nếu muốn đi chậm qua Bước 3 và Bước 5; khi sang 2 thẻ dưới, tách rõ giọng giữa “Nhóm lỗi 1: Kiến trúc” bên trái và “Nhóm lỗi 2: Thuật toán” bên phải trước khi chuyển mic cho Việt.',
  },
  10: {
    slideId: 10,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '75–80 giây',
    visualHighlights: [
      'Cột trái trên: 3 biểu đồ cột 3D isometric tái dựng nguyên vẹn Hình 5 (Precision: 0.41 / 0.66 / 0.99), Hình 6 (Recall: 0.24 / 0.49 / 0.82) và Hình 7 (F-measure: 0.30 / 0.56 / 0.90) kèm nhãn xanh “F₁ khớp công thức”.',
      'Cột trái dưới (Hộp tím — Nhóm lỗi #3): Sai lệch thước đo giữa chuẩn Học Không giám sát (Silhouette Score, Davies–Bouldin DBI, Calinski–Harabasz, SSE) với cách bài báo áp dụng chỉ số phân lớp Có giám sát (Precision, Recall, F-measure, Accuracy) mà không nêu nguồn Ground Truth để tính TP, FP, TN, FN.',
      'Cột phải (5 cột, thẻ đỏ): Giải mã công thức Precision tự chế ở Mục 5.1 (Precision = Clusters computed ÷ 12 tháng) kèm 3 thanh trực quan 12 ô tháng đánh số 1..12: k-means 5/12 = 0.416 (báo 0.41), Hierarchical 8/12 = 0.666 (báo 0.66), Hybrid 12/12 = 1.00 (báo 0.99).',
    ],
    speechParagraphs: [
      '“Cảm ơn bạn Quang. Em xin tiếp tục báo cáo với Phần 7 — Experimental ở Slide 10. Trước hết ở góc trên bên trái là 3 biểu đồ cột 3D tái dựng chính xác Hình 5, Hình 6 và Hình 7 của bài báo so sánh 3 thuật toán theo Precision, Recall và F-measure. Nhìn vào số liệu công bố, Hybrid dẫn đầu tuyệt đối với Precision 0.99, Recall 0.82 và F-measure 0.90; vượt trội so với Hierarchical (0.66 / 0.49 / 0.56) và k-means (0.41 / 0.24 / 0.30). Nhóm đã kiểm chứng cả 3 giá trị F-measure theo công thức trung bình điều hòa 2PR/(P+R) — kết quả hoàn toàn khớp số học.”',
      '“(Chỉ xuống hộp tím ở đáy cột trái) Tuy nhiên, điểm phản biện rất lớn ở đây chính là Nhóm lỗi 3 — Sai lệch thước đo đánh giá! Phân cụm (Clustering) là bài toán Học Không giám sát (Unsupervised Learning). Để đánh giá chất lượng cụm — tức độ gắn kết trong cụm và độ tách biệt giữa các cụm — các thước đo chuẩn mực bắt buộc phải là Silhouette Score, Davies–Bouldin Index (DBI), Calinski–Harabasz hoặc tổng bình phương sai số SSE.”',
      '“Trái lại, bài báo lại dùng Precision, Recall, F-measure và Accuracy — vốn là bộ chỉ số của bài toán phân lớp Có giám sát (Classification) — trên bộ dữ liệu thời tiết NCDC mà hoàn toàn KHÔNG giải thích nhãn thực tế (Ground Truth) lấy từ đâu để tính ra các đại lượng TP, FP, TN và FN!”',
      '“(Chỉ sang toàn bộ cột đỏ bên phải) Và khi soi kỹ Mục 5.1 ở trang 244, nhóm đã giải mã được gốc rễ con số: vì không có nhãn Ground Truth, tác giả đã tự định nghĩa lại công thức Precision bằng ‘Số cụm tính được chia cho tổng 12 tháng thực tế’. Mời mọi người nhìn 3 thanh 12 ô tháng được đánh số từ 1 đến 12 ở bên phải: k-means tìm ra 5 tháng, lấy 5 ÷ 12 = 0.416 (bài báo ghi 0.41); Hierarchical tìm ra 8 tháng, lấy 8 ÷ 12 = 0.666 (bài báo ghi 0.66); còn Hybrid ghép đủ 12/12 = 1.00 (bài báo ghi 0.99). Như vậy điểm 0.99 thực chất chỉ là phép đếm độ phủ 12/12 tháng, hoàn toàn không đo chất lượng gom cụm nhiệt độ theo chuẩn không giám sát!”',
    ],
    deepDive: [
      {
        heading: 'Phân biệt External Validation vs Internal Validation trong Clustering',
        detail: 'External Validation (ARI, NMI, Pairwise P/R) chỉ dùng được khi bộ dữ liệu có nhãn chuẩn Ground Truth. Với dữ liệu khí tượng NCDC không có nhãn phân lớp, bắt buộc phải dùng Internal Validation (Silhouette, DBI, Calinski–Harabasz, SSE).',
      },
      {
        heading: 'Hiệu ứng dây chuyền lên F-measure = 0.90',
        detail: 'Công thức F₁ = 2 × 0.99 × 0.82 / (0.99 + 0.82) = 0.897 ≈ 0.90 là đúng về mặt phép tính, nhưng vì Precision 0.99 bị tính sai bản chất theo tỷ lệ đếm tháng nên điểm F-measure 0.90 cũng không phản ánh chất lượng phân cụm.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao 12 ÷ 12 = 1.00 mà bài báo lại ghi Precision của Hybrid là 0.99?',
        answer: 'Cả 3 con số đều bị làm tròn xuống (truncate) ở chữ số thập phân thứ hai: 5/12 = 0.4166 → 0.41, 8/12 = 0.6666 → 0.66, và nhiều khả năng tác giả ghi 0.99 thay vì 1.00 để tránh cảm giác điểm tuyệt đối 100% hoặc trừ hao một vài dòng nhiễu/sai số làm tròn.',
      },
    ],
    transitionCue: 'Vậy bằng chứng về 5 tháng, 8 tháng và 12 tháng đó đến từ đâu, và quy mô tập dữ liệu thực sự lớn cỡ nào? Mời mọi người xem Slide 11.',
    presenterTip: 'Đọc thật rõ từng phép chia 5/12, 8/12, 12/12 tương ứng với các thanh ô màu bên phải, và nhấn mạnh tên 4 thước đo chuẩn không giám sát (Silhouette, DBI, Calinski–Harabasz, SSE).',
  },
  11: {
    slideId: 11,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '80–85 giây',
    visualHighlights: [
      'Phía trên: Sơ đồ 2.5D chạy vòng lặp liên tục (MonthUnionHashMap25D) minh họa trực quan 5 tháng của k-means (xanh dương) + 8 tháng của Hierarchical (xanh lá) bay vào lịch 12 tháng năm 1907 và HashMap khử trùng đúng Tháng 02 (−84 dòng).',
      'Cột 1 dưới (Xanh dương): Thời gian chạy Hình 8 — k-means 5s, Hierarchical 9s, Hybrid chậm nhất 11s (giảm 3s so với 5s + 9s = 14s nhờ bỏ qua nhánh đã gom).',
      'Cột 2 dưới (Cam): Quy mô thật (~100 KB, nhẹ hơn 1 ảnh điện thoại) với phương trình 444 + 735 − 84 = 1.095 dòng (365 ngày × 3 lần/ngày), phần lớn 11 giây chỉ tốn cho khởi động JVM Hadoop.',
      'Cột 3 dưới (Đỏ — Nhóm lỗi #4): Hạn chế Tái lập & Scalability — (a) Thiếu cấu hình Cluster (dung lượng GB/TB, số node, phần cứng, số vòng lặp hội tụ); (b) Bỏ qua hoàn toàn kiểm thử Scalability (thiếu biểu đồ Execution Time, Speedup, Scale-up khi tăng dữ liệu/số node).',
    ],
    speechParagraphs: [
      '“Bước sang Phần 8 — Result Analysis ở Slide 11, chúng ta phân tích đồng thời 3 khía cạnh then chốt: Thời gian thực thi, Quy mô dữ liệu thật và Khả năng mở rộng Scalability.”',
      '“(Chỉ xuống Cột 1 dưới bên trái) Trước hết ở Hình 8 về thời gian chạy: k-means nhanh nhất mất 5 giây, Hierarchical mất 9 giây, còn thuật toán Hybrid chạy nối tiếp cả hai pha nên chậm nhất với 11 giây — dù đã tiết kiệm được 3 giây so với chạy độc lập 5 + 9 = 14 giây nhờ bỏ qua nhánh k-means đã gom.”',
      '“(Chỉ lên sơ đồ 12 tháng chạy lặp phía trên và Cột 2 ở giữa) Tiếp theo là phát hiện ‘thám tử dữ liệu’ đắt giá nhất khi bóc tách Hình 9, 10 và 11 của bài báo. Năm 1907 không nhuận có 365 ngày, mỗi ngày đo 3 lần sáng-chiều-tối nên tổng toàn bộ tập dữ liệu chỉ có đúng 365 × 3 = 1.095 dòng, dung lượng khoảng 100 KB — nhẹ hơn cả một tấm ảnh chụp điện thoại! Cụ thể, k-means ở Hình 9 lấy đúng 5 tháng ít hơn 31 ngày (4 tháng 30 ngày × 90 + Tháng 2 có 84 = 444 dòng); Hierarchical ở Hình 10 lấy đúng 7 tháng 31 ngày × 93 cộng thêm Tháng 2 = 735 dòng; và Hybrid ở Hình 11 chỉ là phép hợp tập hợp trừ đi 84 dòng Tháng 02 bị trùng qua HashMap để vừa tròn 444 + 735 − 84 = 1.095 dòng! Với tập tin chỉ 100 KB, phần lớn thời gian 5 đến 11 giây thực chất chỉ bị tiêu tốn cho khâu khởi động JVM của Hadoop.”',
      '“(Chỉ sang Cột 3 màu đỏ bên phải) Điều này phơi bày Nhóm lỗi 4 — Hạn chế nghiêm trọng về Thực nghiệm và Khả năng tái lập (Reproducibility): thứ nhất, bài báo hoàn toàn không công bố cấu hình cụm Hadoop, kích thước dữ liệu thật (bao nhiêu GB hay TB), số lượng node, thông số phần cứng hay số vòng lặp hội tụ. Thứ hai, đối với một nghiên cứu đề xuất giải pháp Big Data trên Hadoop, bắt buộc phải có biểu đồ đo Thời gian thực thi (Execution Time), Speedup và Scale-up khi tăng dần dung lượng dữ liệu hoặc tăng số lượng node — nhưng bài báo lại bỏ qua hoàn toàn yếu tố sống còn này.”',
    ],
    deepDive: [
      {
        heading: 'Chứng minh toán học phương trình 444 + 735 − 84 = 1.095',
        detail: 'Năm 1907: Tháng 02 có 28×3 = 84 bản ghi; 4 tháng 30 ngày (04, 06, 09, 11) có 4×90 = 360 bản ghi → k-means = 360 + 84 = 444. 7 tháng 31 ngày (01, 03, 05, 07, 08, 10, 12) có 7×93 = 651 bản ghi → Hierarchical = 651 + 84 = 735. Hợp lại khử trùng Tháng 02 = 444 + 735 − 84 = 1.095 bản ghi.',
      },
      {
        heading: 'Bản chất 3 chỉ số đo Scalability chuẩn mực cho Hadoop',
        detail: 'Execution Time đo thời gian khi dữ liệu tăng (1 GB → 10 GB → 100 GB); Speedup đo mức tăng tốc khi cố định dữ liệu và tăng số node (1 → 2 → 4 → 8 node); Scale-up đo tính ổn định thời gian khi tăng đồng thời cả dữ liệu lẫn số node theo cùng tỷ lệ.',
      },
    ],
    qaItems: [
      {
        question: 'Tại sao k-means chỉ ra đúng 5 tháng dưới 31 ngày còn Hierarchical lại ra đúng 7 tháng 31 ngày + Tháng 2?',
        answer: 'Sự phân tách trùng khớp 100% theo số ngày trong tháng (28/30 ngày vs 31 ngày) khó có thể xảy ra từ việc phân cụm giá trị nhiệt độ ngẫu nhiên; điều này là dấu hiệu mạnh cho thấy dữ liệu đã được gom nhóm theo khóa tháng (MM-1907) chứ không phải phân cụm nhiệt độ không giám sát thuần túy.',
      },
    ],
    transitionCue: 'Chưa dừng lại ở quy mô ~100 KB và thiếu kiểm thử Scalability, Bảng kết quả cuối cùng Table 2 ở Slide 12 còn lộ ra 3 lỗi toán học trực tiếp.',
    presenterTip: 'Sơ đồ phía trên chạy lặp tự động — hãy chỉ vào ô Tháng 02 bị khử trùng (−84) đúng lúc đọc phương trình 444 + 735 − 84 = 1.095, rồi chốt mạnh Cột 3 về Speedup/Scale-up.',
  },
  12: {
    slideId: 12,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '70–75 giây',
    visualHighlights: [
      'Phía trên: Thanh lọc tương tác 4 nút (Tất cả 3 lỗi / Lỗi 1: TP = 1.2 / Lỗi 2: TPR ≠ Recall / Lỗi 3: Data point = Tháng) ngay trên Bảng Table 2 nguyên văn trang 246 trải ngang toàn khung.',
      'Ở giữa (3 thẻ lỗi đối xứng hàng ngang): Lỗi 1 (TP rate = 1.2 > 1.0 — phá vỡ tính hợp lệ toán học), Lỗi 2 (TPR ≠ Recall trên cả 3 dòng — hai cột tính lệch từ 2 nguồn rời rạc), Lỗi 3 (Ghi 12, 5, 8 tháng thành Data point — gây hiểu nhầm về quy mô dữ liệu).',
      'Đáy slide: Dải vàng “Gốc rễ phương pháp luận” — tập NCDC không có nhãn phân lớp (Ground Truth), nên toàn bộ các cột TP rate, FP rate, Precision, Recall đều thiếu cơ sở tính ma trận nhầm lẫn.',
    ],
    speechParagraphs: [
      '“Slide 12 trưng bày nguyên văn bảng kết quả tổng hợp cuối cùng — Table 2 ở trang 246. Nhóm đã tích hợp thanh lọc tương tác ngay phía trên bảng và đặt 3 thẻ kiểm toán đối xứng ở giữa để soi rõ từng bất hợp lý.”',
      '“(Bấm nút Lỗi 1 và chỉ vào ô 1.2 > 1.0! trên bảng) Lỗi 1: ở dòng Hybrid, cột TP rate ghi tới 1.2! Theo định nghĩa xác suất, TP rate = TP / (TP + FN) luôn bị chặn cứng trong đoạn [0, 1]. Một tỷ lệ đúng bằng 1.2 — tức 120% — là bất khả thi về mặt toán học, khả năng cao do tác giả chia nhầm 12 tháng cho mẫu số 10. Hệ quả là phá vỡ tính hợp lệ toán học của toàn bộ bảng kết quả.”',
      '“(Bấm nút Lỗi 2 và chỉ cặp ô 1.00 ≠ 0.24 trên bảng) Lỗi 2: trong Học máy, True Positive Rate (TPR) và Recall là hai tên gọi của CÙNG một phép chia TP / (TP + FN). Thế nhưng nhìn vào bảng, cả 3 dòng đều mâu thuẫn nặng: k-means ghi TP rate 1.00 nhưng Recall chỉ 0.24; Hierarchical ghi 0.901 nhưng Recall 0.49; còn Hybrid ghi 1.2 nhưng Recall 0.82 — chứng tỏ hai cột bị tính lệch từ hai nguồn hoàn toàn rời rạc.”',
      '“(Bấm nút Lỗi 3 và chỉ cột cuối cùng bên phải bảng) Lỗi 3: cột cuối cùng ghi tiêu đề là Data point (số điểm dữ liệu), nhưng các giá trị 12, 5, 8 thực chất lại là số cụm tháng từ Hình 9 đến Hình 11 — vô tình che khuất quy mô thật chỉ 1.095, 444 và 735 bản ghi (~100 KB).”',
      '“(Chốt vào dải vàng dưới đáy) Như dải chân màu vàng đã tổng kết, gốc rễ phương pháp luận của cả 3 lỗi trên nằm ở việc tập thời tiết NCDC không có nhãn phân lớp (Ground Truth), nên toàn bộ các cột TP rate, FP rate, Precision và Recall đều thiếu cơ sở toán học để lập ma trận nhầm lẫn chuẩn.”',
    ],
    deepDive: [
      {
        heading: 'Đồng nhất thức bắt buộc trong Ma trận nhầm lẫn',
        detail: 'TPR (True Positive Rate) ≡ Sensitivity ≡ Recall = TP / (TP + FN) ∈ [0, 1]. Bất kỳ bảng thực nghiệm nào có TPR > 1 hoặc TPR ≠ Recall đều là lỗi tính toán nghiêm trọng.',
      },
      {
        heading: 'Kiểm chứng thêm cột FP rate',
        detail: 'Bài báo liệt kê FP rate lần lượt là 0.037, 0.072 và 0.027 mà không hề giải thích định nghĩa True Negative (TN) và False Positive (FP) được xác định ra sao trên tập dữ liệu nhiệt độ không nhãn.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu cả 3 lỗi trên Table 2 đều sai, vậy còn giá trị nào có thể giữ lại từ bài báo này?',
        answer: 'Giá trị tham khảo duy nhất còn lại là ý tưởng ban đầu về việc kết hợp ưu điểm hai thuật toán phân cụm và ví dụ minh họa bước tiền xử lý tệp NCDC trên Hadoop; còn toàn bộ bảng số liệu Table 2 không đủ độ tin cậy để trích dẫn làm baseline định lượng.',
      },
    ],
    transitionCue: 'Từ toàn bộ bức tranh kiểm toán đó, em xin bước sang Phần 9 ở Slide 13: Kết luận công tâm và 4 hướng nâng cấp chuẩn công nghiệp.',
    presenterTip: 'Tận dụng 4 nút lọc (Lỗi 1 → Lỗi 2 → Lỗi 3 → Tất cả) ngay dưới preview trên màn hình Presenter để từng ô trên màn hình chiếu sáng đỏ theo đúng nhịp lời nói.',
  },
  13: {
    slideId: 13,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '75–80 giây',
    visualHighlights: [
      'Cột trái trên (5 cột): Hộp Kết luận & 3 điểm đáng trân trọng (Mục 6) — ý tưởng bù trừ độ phủ 12/12 tháng, trích đúng chuỗi nhiệt độ cực đại 1907 và thẳng thắn thừa nhận bản lai chạy chậm nhất 11s.',
      'Cột trái dưới: Hộp vàng “Nghịch lý Mục tiêu Tìm Max Temp” — đối chiếu trực tiếp Chuẩn MapReduce (1 lệnh MAX · O(n)) vs Cách bài báo làm (Gom cụm lai · 11s), kèm khuyến nghị đổi mục tiêu sang phân vùng khí hậu đa chiều.',
      'Cột phải (7 cột, lưới 2×2): 4 Hướng Nâng cấp Chuẩn Công nghiệp ánh xạ 1-1 khắc phục trực diện 4 nhóm lỗi: (1) InputFormat & Apache Spark MLlib, (2) Bisecting k-means / BIRCH tuyến tính, (3) Silhouette / DBI / CH & SSE, (4) Chuẩn Tái lập & Đo Scalability đa GB/đa nút.',
    ],
    speechParagraphs: [
      '“Bước sang Phần 9 — Conclusion & Future Work ở Slide 13. Trước hết ở hộp trên cùng bên trái, nhóm ghi nhận công tâm 3 điểm đáng trân trọng của tác giả ở Mục 6: đặt ra ý tưởng bù trừ độ phủ giữa k-means và Hierarchical để ghép đủ 12/12 tháng; trích xuất thành công chuỗi nhiệt độ cực đại từng ngày của tập NCDC 1907; và thẳng thắn thừa nhận nhược điểm bản lai chạy chậm nhất (11 giây) so với hai thuật toán đơn lẻ.”',
      '“(Chỉ xuống hộp vàng đáy trái) Tuy nhiên, ngay bên dưới là một nghịch lý rõ rệt về mục tiêu bài toán ‘Tìm Nhiệt độ Cực đại (Max Temp)’: để tìm ngày nóng nhất trong năm, chuẩn MapReduce chỉ cần đúng 1 lệnh quét so sánh MAX tuyến tính O(n) chứ không cần gom cụm lai tốn 11 giây! Bất kỳ phép phân cụm nào không làm rơi dòng dữ liệu cũng cho ra cùng một giá trị cực đại duy nhất. Vì vậy nếu phát triển tiếp, đề tài nên đổi mục tiêu sang phân vùng khí hậu đa chiều kết hợp nhiệt độ, độ ẩm, tốc độ gió và áp suất.”',
      '“(Chỉ sang lưới 2×2 cột bên phải, đọc lần lượt 4 thẻ nâng cấp) Để khắc phục triệt để 4 nhóm lỗi đã chỉ ra, nhóm đề xuất lộ trình 4 hướng nâng cấp chuẩn công nghiệp ánh xạ 1-1:”',
      '“Thứ nhất — InputFormat & Apache Spark MLlib: bỏ hoàn toàn Java BufferedReader để bảo toàn InputSplit HDFS, chuyển sang xử lý lặp trong RAM trên Spark MLlib kèm đặc tả rõ cặp <Key, Value> và Shuffle phân tán, giúp tăng tốc 10–100 lần. Thứ hai — Dùng Bisecting k-means hoặc BIRCH: thay Hierarchical O(N³)/O(N²) bằng phân cấp tuyến tính O(N) để chấm dứt tràn RAM; nếu giữ cơ chế lai phải định nghĩa rõ công thức ngưỡng outlier threshold. Thứ ba — Đo bằng Silhouette, DBI, CH và SSE: áp dụng đúng bộ thước đo học không giám sát để đánh giá chuẩn chất lượng tách biệt cụm. Và thứ tư — Chuẩn Tái lập & Đo Scalability: công bố đầy đủ phần cứng, số node, dung lượng đa GB/TB, số vòng lặp hội tụ và vẽ đầy đủ biểu đồ Execution Time, Speedup, Scale-up.”',
    ],
    deepDive: [
      {
        heading: 'Tại sao Spark MLlib vượt trội MapReduce cho bài toán phân cụm lặp?',
        detail: 'Thuật toán k-means hay Bisecting k-means phải quét qua tập dữ liệu hàng chục đến hàng trăm vòng lặp. MapReduce phải ghi-đọc trung gian xuống đĩa HDFS sau mỗi vòng, trong khi Spark giữ tập dữ liệu (RDD/DataFrame) ngay trong RAM phân tán nên nhanh hơn 10–100×.',
      },
      {
        heading: 'Ánh xạ trọn vẹn 4 nhóm lỗi → 4 giải pháp công nghiệp',
        detail: '(1) BufferedReader/thiếu Key-Value → InputFormat + Spark MLlib; (2) O(N³) & Hybrid Logic → Bisecting k-means/BIRCH + outlier threshold; (3) P/R thiếu Ground Truth → Silhouette/DBI/CH/SSE; (4) 100 KB đơn nút → Multi-GB Multi-node + Speedup/Scale-up.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu bắt buộc vẫn dùng cơ chế lai k-means + Hierarchical, làm sao để sửa lại cho đúng học thuật?',
        answer: 'Phải thiết kế 3 điểm rõ ràng: (1) Định nghĩa công thức ngưỡng khoảng cách outlier threshold (ví dụ d > μ + 2σ) để tách đúng tập nhỏ điểm ngoại lai; (2) Nén dữ liệu hoặc chỉ chạy Hierarchical trên tập tâm vi cụm (micro-clusters như BIRCH) để giữ độ phức tạp tuyến tính; (3) Chạy trên Spark đa nút và đánh giá bằng Silhouette/DBI cùng đường cong Speedup.',
      },
    ],
    transitionCue: 'Cuối cùng, em xin khép lại toàn bộ báo cáo bằng Slide 14 tổng kết 4 trụ cột phản biện cốt lõi.',
    presenterTip: 'Nhấn giọng dứt khoát, mang tính xây dựng ở 4 thẻ nâng cấp bên phải để khép lại phần phân tích kỹ thuật bằng giải pháp thực tiễn có chiều sâu.',
  },
  14: {
    slideId: 14,
    speakerName: 'Hà Quốc Việt',
    speakerTag: 'Phần 7–9',
    speakerAccent: '#059669',
    durationLabel: '55–60 giây',
    visualHighlights: [
      'Phía trên: Tiêu đề cảm ơn trên nền sáng Executive Light kèm hộp “Hỏi đáp & Q&A · Phân tích + Phản biện Độc lập” ở góc trên phải.',
      'Trung tâm (Lưới 2×2 — 4 Trụ cột Phản biện): Mỗi thẻ song hành rõ 2 dòng “Phát hiện lỗi” và “Khuyến nghị” tương ứng đúng 4 nhóm: (1) Kiến trúc Hadoop MapReduce, (2) Bản chất Thuật toán & Độ phức tạp, (3) Thước đo Đánh giá Không giám sát, (4) Tái lập Thực nghiệm & Scalability.',
      'Đáy slide: Dải “Thông điệp học thuật” về tư duy kiểm chứng độc lập kèm mã DOI bài báo gốc.',
    ],
    speechParagraphs: [
      '“Để khép lại bài báo cáo, Slide 14 tổng kết gọn 4 trụ cột phản biện chuyên sâu đi kèm khuyến nghị khắc phục đối với bài báo Sunil Kumar & Maninder Singh (BDMA, 2019):”',
      '“(Quét lần lượt 4 ô lưới 2×2 ở giữa) Trụ cột 1 về Kiến trúc Hadoop: khắc phục lỗi lạm dụng Java BufferedReader phá vỡ InputSplit và thiếu đặc tả <Key, Value> bằng InputFormat chuẩn hoặc chuyển sang Spark MLlib trong RAM. Trụ cột 2 về Bản chất thuật toán: loại bỏ bẫy Hierarchical O(N³)/O(N²) không song song hóa và lỗ hổng Hybrid Logic thiếu ngưỡng ngoại lai bằng Bisecting k-means/BIRCH hoặc định nghĩa rõ outlier threshold. Trụ cột 3 về Thước đo đánh giá: thay thế Precision/Recall thiếu Ground Truth (gây lỗi TP rate = 1.2 và TPR ≠ Recall) bằng chuẩn Silhouette, DBI, CH và SSE. Và Trụ cột 4 về Tái lập & Scalability: khắc phục tình trạng thiếu cấu hình cụm (~100 KB trên 1 laptop) bằng thực nghiệm đa GB trên cụm nhiều node cùng biểu đồ Speedup và Scale-up.”',
      '“(Chỉ xuống dải Thông điệp học thuật ở đáy) Thông điệp học thuật mà nhóm muốn gửi gắm là: đọc một bài báo khoa học không chỉ để nắm ý tưởng mới, mà quan trọng hơn là phải biết kiểm chứng độc lập kiến trúc hệ thống, tính đúng đắn toán học, thước đo đánh giá và khả năng mở rộng thực tế.”',
      '“Em xin thay mặt nhóm gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt trân trọng cảm ơn Thầy/Cô và các bạn đã chú ý lắng nghe. Nhóm rất mong nhận được các câu hỏi và ý kiến đóng góp để cùng trao đổi sâu hơn ạ!”',
    ],
    deepDive: [
      {
        heading: 'Công cụ đối chiếu nguyên văn ngay trong phiên Q&A',
        detail: 'Trên màn hình Presenter đã tích hợp sẵn tab “Bài báo gốc” (trình bày song song Bản gốc tiếng Anh ↔ Giải thích & Phản biện tiếng Việt giống file PDF) để mở trích dẫn chính xác từng đoạn, bảng, hình vẽ khi hội đồng chất vấn.',
      },
    ],
    qaItems: [
      {
        question: 'Nếu tóm tắt kết luận cuối cùng về bài báo này trong một câu đánh giá học thuật?',
        answer: 'Đây là bài báo đưa ra trực giác sơ khai về kết hợp phân cụm trên Hadoop nhưng mắc cả 4 nhóm lỗi cốt lõi về kiến trúc BufferedReader, độ phức tạp O(N³)/Hybrid Logic, sai thước đo không giám sát và thiếu kiểm thử Scalability (~100 KB đơn nút), nên chỉ nên tham khảo ý tưởng chứ không sử dụng bảng kết quả làm baseline nghiên cứu.',
      },
    ],
    transitionCue: 'Sẵn sàng mở phiên thảo luận Q&A — giữ nguyên màn hình Slide 14 hoặc nhấn phím G để nhảy tức thì tới bất kỳ slide nào được hỏi.',
    presenterTip: 'Mỉm cười kết thúc, giữ sẵn phím G để bật lưới nhảy nhanh về Slide 7, 8, 10, 11, 12 và nhớ có sẵn tab “Bài báo gốc” nếu cần đối chứng nguyên văn.',
  },
};
