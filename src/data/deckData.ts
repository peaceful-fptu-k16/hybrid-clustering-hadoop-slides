export type SlideTheme = 'ember' | 'cyan' | 'indigo' | 'emerald' | 'crimson' | 'violet';

export interface SlideMeta {
  id: number;
  slug: string;
  section: string;
  title: string;
  subtitle: string;
  durationSec: number;
  theme: SlideTheme;
  presenterIndex: 0 | 1 | 2;
  hasRemotion?: boolean;
  speakerNotes: string;
}

export const TEAM_MEMBERS = [
  {
    name: 'Nguyễn Thanh Bình',
    tag: 'Slide 01–05',
    role: 'Mở đầu, Bài toán & Cơ sở lý thuyết',
    badge: 'Phần 1–3',
    accent: '#FB923C',
  },
  {
    name: 'Nguyễn Huy Quang',
    tag: 'Slide 06–09',
    role: 'Dữ liệu NCDC, Hệ thống Hadoop & Thuật toán Lai',
    badge: 'Phần 4–6',
    accent: '#38BDF8',
  },
  {
    name: 'Hà Quốc Việt',
    tag: 'Slide 10–14',
    role: 'Thực nghiệm, Kiểm toán số liệu & Kết luận',
    badge: 'Phần 7–9',
    accent: '#34D399',
  },
] as const;

export const PROJECT_META = {
  school: 'Viện Quản trị & Công nghệ FSB – Đại học FPT',
  degree: 'Báo cáo Phân tích & Phản biện Bài báo Khoa học',
  paperTitle: 'A Novel Clustering Technique for Efficient Clustering of Big Data in Hadoop Ecosystem',
  paperTitleVi: 'Kỹ thuật phân cụm lai nhằm phân cụm hiệu quả dữ liệu lớn trong hệ sinh thái Hadoop',
  paperAuthors: 'Sunil Kumar & Maninder Singh',
  journal: 'Big Data Mining and Analytics, Vol. 2, No. 4, 12/2019 (tr. 240–247)',
  doi: '10.26599/BDMA.2018.9020037',
  locationYear: 'Hà Nội, 2026',
  presentersLine: 'Nguyễn Thanh Bình • Nguyễn Huy Quang • Hà Quốc Việt',
  referencesCount: 25,
};

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: 'cover',
    section: 'Mở đầu',
    title: 'Hybrid Clustering trên Hệ sinh thái Hadoop',
    subtitle: 'Phân tích & Phản biện bài báo Kumar & Singh (BDMA, 2019)',
    durationSec: 45,
    theme: 'ember',
    presenterIndex: 0,
    hasRemotion: true,
    speakerNotes:
      'Xin chào Thầy/Cô và các bạn. Hôm nay nhóm gồm Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt trình bày phân tích & phản biện chi tiết bài báo "A Novel Clustering Technique for Efficient Clustering of Big Data in Hadoop Ecosystem" (Kumar & Singh, 2019) theo khung 9 phần học thuật.',
  },
  {
    id: 2,
    slug: 'problem-motivation',
    section: '1. Problem & Motivation',
    title: 'Bài toán Big Data & Động lực Lai hóa',
    subtitle: 'Điểm nghẽn RDBMS và thế kẹt giữa k-means với Hierarchical',
    durationSec: 60,
    theme: 'ember',
    presenterIndex: 0,
    hasRemotion: true,
    speakerNotes:
      'Dữ liệu tăng từ GB lên ZB khiến DBMS/RDBMS truyền thống quá tải. Hai thuật toán phân cụm phổ biến đều có nhược điểm riêng: k-means tĩnh và cần chọn trước k; Hierarchical động nhưng chạy chậm O(n²). Tác giả đề xuất thuật toán lai kết hợp cả hai trên Hadoop.',
  },
  {
    id: 3,
    slug: 'related-works',
    section: '2. Related Works (Ref)',
    title: 'Bản đồ 25 Nghiên cứu & Khoảng trống Baseline',
    subtitle: '5 nhánh tài liệu [1–25] và các thuật toán kinh điển bị bỏ sót',
    durationSec: 60,
    theme: 'indigo',
    presenterIndex: 0,
    speakerNotes:
      'Bài báo không có mục Related Works độc lập mà rải 25 trích dẫn vào Mục 1, 2 và 4. Công trình tiền đề gần nhất trên Hadoop là [18] Patil & Nandedkar (2014). Tuy nhiên tác giả bỏ sót BIRCH, Bisecting k-means (Spark MLlib) và Canopy + k-means.',
  },
  {
    id: 4,
    slug: 'theory-kmeans',
    section: '3. Related Theory (1/2)',
    title: 'Cơ sở Lý thuyết: Thuật toán k-means',
    subtitle: 'Hội tụ Lloyd (Fig. 1), phân vùng Voronoi & phản biện định nghĩa',
    durationSec: 65,
    theme: 'cyan',
    presenterIndex: 0,
    hasRemotion: true,
    speakerNotes:
      'Slide minh họa mô phỏng Lloyd k-means hội tụ về 2 tâm (0,0) và (1,1) như Hình 1. Đồng thời chỉ ra 2 lỗi lý thuyết quan trọng trong bản gốc: lỗi gõ nhầm "same cluster groups are very different" ở Mục 2 và nhận định sai rằng k-means chuẩn để sót điểm ngoài cụm.',
  },
  {
    id: 5,
    slug: 'theory-hierarchical',
    section: '3. Related Theory (2/2)',
    title: 'Cơ sở Lý thuyết: Phân cụm Phân cấp',
    subtitle: 'Dendrogram Agglomerative O(n²) vs Divisive & dấu vết trích dẫn',
    durationSec: 60,
    theme: 'emerald',
    presenterIndex: 0,
    hasRemotion: true,
    speakerNotes:
      'Phân cụm phân cấp xây dựng cây Dendrogram theo hai hướng bottom-up (Agglomerative) hoặc top-down (Divisive). Về phản biện, Hình 2 viết sai chính tả thành DENDOGRAM và lấy cây phát sinh chủng loại sinh học, còn phần hạn chế giữ nguyên thuật ngữ tin sinh học "expression patterns".',
  },
  {
    id: 6,
    slug: 'data-ncdc',
    section: '4. Data (1/2)',
    title: 'Giải mã Dữ liệu Thời tiết NCDC 1907',
    subtitle: 'Bản ghi ASCII cố định độ dài: Control (60B) + Mandatory (45B)',
    durationSec: 65,
    theme: 'cyan',
    presenterIndex: 1,
    hasRemotion: true,
    speakerNotes:
      'Dữ liệu NCDC lưu bề mặt theo giờ từ 20.000 trạm kể từ 1901. Bộ quét byte bên trên giải mã trực tiếp dòng ASCII năm 1907 của trạm Kuopio (029170): ngày 19070101, tọa độ +62.900/+27.667, nhiệt độ -0139 (-13.9°C) và quality code = 1.',
  },
  {
    id: 7,
    slug: 'data-table1-audit',
    section: '4. Data (2/2)',
    title: 'Kiểm toán Table 1: 30 Thuộc tính & Lỗi Offset',
    subtitle: 'Lệch 32 ↔ 30 trường, bỏ sót byte 71–75 và 6 lỗi chiều dài',
    durationSec: 60,
    theme: 'crimson',
    presenterIndex: 1,
    speakerNotes:
      'Trong 30 thuộc tính ở Table 1, Mapper thực tế chỉ dùng 3 trường: Attr 4 (Ngày), Attr 25 (Nhiệt độ) và Attr 26 (Quality code). Kiểm toán đối chiếu end - start + 1 phát hiện 6 lỗi sai độ dài và bỏ sót hẳn vị trí 71–75 (Ceiling height dimension).',
  },
  {
    id: 8,
    slug: 'system-mapreduce',
    section: '5. System',
    title: 'Kiến trúc Hệ thống Hadoop MapReduce',
    subtitle: 'Luồng Mapper → Shuffle → Reducer & đối chứng Fig. 3 ↔ Fig. 4',
    durationSec: 70,
    theme: 'cyan',
    presenterIndex: 1,
    hasRemotion: true,
    speakerNotes:
      'Tab 1 trình bày luồng MapReduce chuẩn (Text Date, IntWritable Temp/10). Tab 2 đối chiếu trực tiếp Fig. 3 với Fig. 4 cho thấy code thực chia nguyên nhiệt độ âm (-0139 thành -13), mâu thuẫn với ví dụ thập phân dương (13.9), lặp khóa-giá trị và chạy trên Ubuntu đơn nút.',
  },
  {
    id: 9,
    slug: 'methodology-hybrid',
    section: '6. Methodology',
    title: 'Phương pháp Đề xuất: Pipeline Lai 6 Bước',
    subtitle: 'Kết hợp k-means, Hierarchical và khử trùng cục bộ qua HashMap',
    durationSec: 70,
    theme: 'emerald',
    presenterIndex: 1,
    hasRemotion: true,
    speakerNotes:
      'Thuật toán đề xuất chạy k-means trước, kiểm tra số cụm/độ phủ rồi dùng Hierarchical xử lý phần còn lại và khử trùng bằng HashMap. Tuy nhiên, bài báo thiếu mã giả, hàm khoảng cách, tham số k, và dùng Java BufferedReader + HashMap cục bộ chứ chưa phải MapReduce phân cụm lặp phân tán.',
  },
  {
    id: 10,
    slug: 'experimental-metrics',
    section: '7. Experimental',
    title: 'Thực nghiệm: Precision, Recall & F-measure',
    subtitle: 'Đối chứng Figs 5–7, kiểm chứng F₁ và giải mã công thức Precision',
    durationSec: 70,
    theme: 'violet',
    presenterIndex: 2,
    speakerNotes:
      'Hybrid đạt Precision 0.99, Recall 0.82, F-measure 0.90 — cả 3 giá trị F1 đều khớp chính xác công thức 2PR/(P+R). Tuy nhiên công thức Precision ở Mục 5.1 viết là Clusters computed / Actual clusters: lấy số tháng 5/12, 8/12, 12/12 khớp ngay 0.41, 0.66, 0.99.',
  },
  {
    id: 11,
    slug: 'result-union-time',
    section: '8. Result Analysis (1/2)',
    title: 'Giải mã Phép hợp 12 Tháng & Thời gian Chạy',
    subtitle: 'Runtime 5s / 9s / 11s và bằng chứng tập dữ liệu 1.095 bản ghi',
    durationSec: 75,
    theme: 'ember',
    presenterIndex: 2,
    hasRemotion: true,
    speakerNotes:
      'Hybrid chậm nhất (11s) vì chạy nối tiếp cả hai thuật toán. Đặc biệt, bóc tách Figs 9–11 cho thấy năm 1907 chỉ có 1.095 bản ghi (~100 KB): k-means lấy 5 tháng dưới 31 ngày (444), Hierarchical lấy 7 tháng 31 ngày + tháng 2 (735), Hybrid là phép hợp trừ tháng 02 trùng (84) = 1.095!',
  },
  {
    id: 12,
    slug: 'result-table2-audit',
    section: '8. Result Analysis (2/2)',
    title: 'Kiểm toán Table 2: 3 Lỗi Toán học Cốt lõi',
    subtitle: 'Phân tích trực quan các bất hợp lý trong bảng tổng hợp kết quả',
    durationSec: 70,
    theme: 'crimson',
    presenterIndex: 2,
    speakerNotes:
      'Bảng 2 chứa 3 lỗi toán học nặng: (1) TP rate = 1.2 là bất khả thi vì TPR thuộc [0, 1]; (2) k-means ghi TP rate = 1.00 nhưng Recall = 0.24 dù TPR và Recall là cùng một đại lượng; (3) Cột Data point ghi 12, 5, 8 thực chất là số tháng chứ không phải số bản ghi.',
  },
  {
    id: 13,
    slug: 'conclusion-future',
    section: '9. Conclusion & Future Work',
    title: 'Kết luận & Lộ trình Hiện đại hóa Kỹ thuật',
    subtitle: 'Đánh giá mục tiêu Max Temp O(n) và 4 nâng cấp chuẩn công nghiệp',
    durationSec: 65,
    theme: 'emerald',
    presenterIndex: 2,
    speakerNotes:
      'Tác giả khẳng định thuật toán lai cải thiện độ phủ và chất lượng nhưng chậm hơn về thời gian chạy. Để triển khai thực tế, cần nâng cấp theo 4 hướng: chuyển sang Apache Spark MLlib, dùng Bisecting k-means/BIRCH, đo bằng Silhouette/DBI và thử nghiệm nhiều GB trên cụm đa nút.',
  },
  {
    id: 14,
    slug: 'closing',
    section: 'Tổng kết & Q&A',
    title: 'Tổng kết Chuyên đề & Thảo luận Q&A',
    subtitle: '3 Thông điệp cốt lõi từ phân tích bài báo Kumar & Singh (2019)',
    durationSec: 45,
    theme: 'violet',
    presenterIndex: 2,
    speakerNotes:
      'Xin cảm ơn Thầy/Cô và các bạn đã lắng nghe phần trình bày của Nguyễn Thanh Bình, Nguyễn Huy Quang và Hà Quốc Việt. Nhóm sẵn sàng trao đổi và giải đáp các câu hỏi thảo luận.',
  },
];

export const BENCHMARK_METRICS = [
  {
    algorithm: 'k-means',
    color: '#38BDF8',
    tpRate: '1.00',
    fpRate: '0.037',
    precision: 0.41,
    recall: 0.24,
    fMeasure: 0.30,
    timeSec: 5,
    months: 5,
    records: 444,
  },
  {
    algorithm: 'Hierarchical',
    color: '#34D399',
    tpRate: '0.901',
    fpRate: '0.072',
    precision: 0.66,
    recall: 0.49,
    fMeasure: 0.56,
    timeSec: 9,
    months: 8,
    records: 735,
  },
  {
    algorithm: 'Hybrid (Đề xuất)',
    color: '#FB923C',
    tpRate: '1.2',
    fpRate: '0.027',
    precision: 0.99,
    recall: 0.82,
    fMeasure: 0.90,
    timeSec: 11,
    months: 12,
    records: 1095,
  },
] as const;

export const MONTH_DATA_1907 = [
  { month: '01-1907', count: 93, inKmeans: false, inHier: true },
  { month: '02-1907', count: 84, inKmeans: true, inHier: true },
  { month: '03-1907', count: 93, inKmeans: false, inHier: true },
  { month: '04-1907', count: 90, inKmeans: true, inHier: false },
  { month: '05-1907', count: 93, inKmeans: false, inHier: true },
  { month: '06-1907', count: 90, inKmeans: true, inHier: false },
  { month: '07-1907', count: 93, inKmeans: false, inHier: true },
  { month: '08-1907', count: 93, inKmeans: false, inHier: true },
  { month: '09-1907', count: 90, inKmeans: true, inHier: false },
  { month: '10-1907', count: 93, inKmeans: false, inHier: true },
  { month: '11-1907', count: 90, inKmeans: true, inHier: false },
  { month: '12-1907', count: 93, inKmeans: false, inHier: true },
] as const;
