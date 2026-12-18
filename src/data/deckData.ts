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

/* Used exclusively in the private /presenter console */
export const TEAM_MEMBERS = [
  {
    name: 'Nguyễn Thanh Bình',
    tag: 'Slide 01–05',
    role: 'Mở đầu, Bài toán & Cơ sở lý thuyết',
    badge: 'Phần 1–3',
    accent: '#EA580C',
  },
  {
    name: 'Nguyễn Huy Quang',
    tag: 'Slide 06–09',
    role: 'Dữ liệu NCDC, Hệ thống Hadoop & Thuật toán Lai',
    badge: 'Phần 4–6',
    accent: '#0284C7',
  },
  {
    name: 'Hà Quốc Việt',
    tag: 'Slide 10–14',
    role: 'Thực nghiệm, Kiểm toán số liệu & Kết luận',
    badge: 'Phần 7–9',
    accent: '#059669',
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
      'Xin chào Thầy/Cô và các bạn. Hôm nay nhóm trình bày phân tích & phản biện chi tiết bài báo Kumar & Singh (BDMA, 2019) theo khung 9 phần học thuật, chỉ rõ 4 nhóm lỗ hổng cốt lõi về kiến trúc Hadoop, bản chất thuật toán, thước đo không giám sát và Scalability.',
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
      'Dữ liệu tăng từ GB lên ZB làm RDBMS đơn nút quá tải. k-means nhanh O(n·k·t) (5s) nhưng phải đoán trước k; Hierarchical không cần đoán k nhưng chậm O(N³) và tốn RAM O(N²). Tác giả đề xuất thuật toán lai trên Hadoop nhưng Abstract không nêu việc bản lai chậm nhất (11s > 9s > 5s).',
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
    subtitle: 'Mô phỏng Lloyd k-means (Fig. 1), phân vùng Voronoi & phản biện Hybrid Logic',
    durationSec: 65,
    theme: 'cyan',
    presenterIndex: 0,
    hasRemotion: true,
    speakerNotes:
      'Mô phỏng chạy lặp bên trái minh họa Lloyd k-means tối ưu WCSS với phân vùng Voronoi kín không gian. Cột phải chỉ rõ 2 lỗi: định nghĩa ngược “very different” (tr. 241) và lỗ hổng Hybrid Logic (k-means luôn gán 100% điểm, không có công thức outlier threshold).',
  },
  {
    id: 5,
    slug: 'theory-hierarchical',
    section: '3. Related Theory (2/2)',
    title: 'Cơ sở Lý thuyết: Phân cụm Phân cấp',
    subtitle: 'Mô phỏng Dendrogram Agglomerative O(N³) vs Divisive, bẫy RAM O(N²) & dấu vết trích dẫn',
    durationSec: 60,
    theme: 'emerald',
    presenterIndex: 0,
    hasRemotion: true,
    speakerNotes:
      'Bên phải là cây Dendrogram chạy lặp với lát cắt h*; bên trái phản biện độ phức tạp O(N³)/O(N² log N) và RAM O(N²) (~4.000 GB với 10⁶ điểm) không song song hóa ma trận khoảng cách trên MapReduce, kèm dấu vết tin sinh học (“DENDOGRAM”, “expression patterns”).',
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
    subtitle: 'Luồng 5 pha Mapper → Shuffle → Reducer & đối chứng Fig. 3 ↔ Fig. 4',
    durationSec: 70,
    theme: 'cyan',
    presenterIndex: 1,
    hasRemotion: true,
    speakerNotes:
      'Tab 1 mô tả luồng MapReduce 5 pha kèm cặp <Key, Value> ví dụ và chỉ ra việc thiếu đặc tả cho pha phân cụm. Tab 2 đối chứng Fig. 3 ↔ Fig. 4: chia nguyên -0139 ÷ 10 = -13°C, lặp cặp (01-07-1907, -5), lạm dụng Java BufferedReader phá vỡ InputSplit/dễ OutOfMemoryError và bằng chứng pin laptop 48% chạy đơn nút.',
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
      'Lưu đồ 6 bước kết hợp k-means, Hierarchical và lọc trùng HashMap. Hai cột phản biện bên dưới phân tích: (1) Lỗi kiến trúc Hadoop (Java BufferedReader phá vỡ InputSplit/OutOfMemoryError, thiếu <Key, Value> & Shuffle/Sort); (2) Sai lầm thuật toán (lỗ hổng Hybrid Logic thiếu outlier threshold & Hierarchical O(N³)/O(N²) không song song hóa).',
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
      'Hybrid đạt Precision 0.99, Recall 0.82, F₁ = 0.90 (khớp 2PR/(P+R)). Tuy nhiên bài báo mắc lỗi dùng chỉ số Có giám sát (thiếu Ground Truth) thay cho chuẩn Không giám sát (Silhouette, DBI, Calinski–Harabasz, SSE), và công thức Precision Mục 5.1 thực chất chỉ đếm tỷ lệ 5/12, 8/12, 12/12 tháng.',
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
      'Hybrid chậm nhất (11s). Phép hợp 12 tháng chứng minh năm 1907 chỉ có 444 + 735 − 84 = 1.095 dòng (~100 KB, nhẹ hơn 1 ảnh điện thoại). Cột 3 chỉ rõ hạn chế tái lập & Scalability: thiếu thông số cluster (GB/TB, số node, phần cứng, vòng lặp) và bỏ qua biểu đồ Execution Time, Speedup, Scale-up.',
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
      'Table 2 phía trên chứa 3 lỗi toán học nặng: (1) TP rate = 1.2 vượt trần [0, 1]; (2) TPR ≠ Recall trên cả 3 hàng dù cùng công thức; (3) Data point ghi 12, 5, 8 thực chất là số tháng. Gốc rễ: tập NCDC không có nhãn Ground Truth.',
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
      'Ghi nhận 3 điểm tích cực ở Mục 6 và phân tích nghịch lý mục tiêu tìm Max Temp O(n). Đề xuất 4 nâng cấp ánh xạ 1-1: InputFormat/Spark MLlib + <Key, Value>, Bisecting k-means/BIRCH + outlier threshold, đo bằng Silhouette/DBI/CH/SSE và kiểm thử đa GB/multi-node với Speedup/Scale-up.',
  },
  {
    id: 14,
    slug: 'closing',
    section: 'Tổng kết & Q&A',
    title: 'Tổng kết Chuyên đề & Thảo luận Q&A',
    subtitle: '4 Trụ cột phản biện cốt lõi từ phân tích bài báo Kumar & Singh (2019)',
    durationSec: 45,
    theme: 'violet',
    presenterIndex: 2,
    speakerNotes:
      'Tổng kết 4 trụ cột phản biện cốt lõi (Kiến trúc Hadoop, Bản chất thuật toán, Thước đo không giám sát, Tái lập & Scalability) kèm khuyến nghị khắc phục. Thay mặt nhóm gửi lời cảm ơn và mở phiên Q&A.',
  },
];

export const BENCHMARK_METRICS = [
  {
    algorithm: 'k-means',
    color: '#0284C7',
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
    color: '#059669',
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
    color: '#EA580C',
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
