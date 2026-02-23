import Link from "next/link";

const categories = [
  { label: "Introductions", count: 142, icon: "👋" },
  { label: "Life & Growth", count: 89, icon: "🌱" },
  { label: "Relationships", count: 203, icon: "💗" },
  { label: "Spirituality", count: 167, icon: "✨" },
  { label: "Career & Finance", count: 76, icon: "💼" },
  { label: "Health & Wellness", count: 94, icon: "🌸" },
];

const threads = [
  {
    slug: "gioi-thieu-ban-than",
    title: "Mình mới gia nhập Thật Space — xin chào tất cả chị em! 🌸",
    author: "Nguyễn Thị Mai",
    category: "Introductions",
    time: "2 giờ trước",
    replies: 24,
    views: 312,
    preview: "Mình là Mai, 28 tuổi, đến từ Hà Nội. Rất vui được kết nối với mọi người...",
  },
  {
    slug: "tu-vi-nam-giap-thin",
    title: "Tử Vi năm Giáp Thìn 2024 — chia sẻ trải nghiệm của các bạn",
    author: "Trần Minh Châu",
    category: "Spirituality",
    time: "5 giờ trước",
    replies: 47,
    views: 891,
    preview: "Năm nay Giáp Thìn mang nhiều biến động với mình. Bài đọc Tử Vi đã chuẩn...",
  },
  {
    slug: "vuot-qua-chia-tay",
    title: "Làm thế nào để vượt qua chia tay khi yêu nhau 3 năm?",
    author: "Phạm Hương Giang",
    category: "Relationships",
    time: "1 ngày trước",
    replies: 63,
    views: 1204,
    preview: "Mình và người ấy vừa chia tay sau 3 năm yêu nhau. Mình không biết bắt đầu từ đâu...",
  },
  {
    slug: "thien-dinh-buoi-sang",
    title: "Thực hành thiền định buổi sáng đã thay đổi cuộc sống mình như thế nào",
    author: "Lê Phương Linh",
    category: "Spirituality",
    time: "2 ngày trước",
    replies: 35,
    views: 678,
    preview: "Mình bắt đầu thiền 10 phút mỗi sáng từ 6 tháng trước. Sự thay đổi thật kỳ diệu...",
  },
  {
    slug: "cong-viec-ap-luc",
    title: "Khi công việc áp lực, chị em làm gì để giải tỏa?",
    author: "Võ Thanh Thảo",
    category: "Career & Finance",
    time: "3 ngày trước",
    replies: 52,
    views: 923,
    preview: "Deadline dồn dập, sếp khó tính, mình gần suy sụp rồi. Cần lời khuyên từ chị em...",
  },
  {
    slug: "yoga-cho-nguoi-moi",
    title: "Yoga cho người mới bắt đầu — bài tập nào phù hợp nhất?",
    author: "Nguyễn Bảo Anh",
    category: "Health & Wellness",
    time: "4 ngày trước",
    replies: 29,
    views: 445,
    preview: "Mình muốn thử yoga nhưng không biết bắt đầu từ đâu. Ai có kinh nghiệm chia sẻ không?",
  },
  {
    slug: "ket-ban-tuoi-30",
    title: "Kết bạn mới tuổi 30 có khó không? Trải nghiệm của mình",
    author: "Đỗ Kiều Trang",
    category: "Life & Growth",
    time: "5 ngày trước",
    replies: 78,
    views: 1567,
    preview: "Sau 30 tuổi, việc kết bạn thật sự trở nên khó hơn. Nhưng mình đã tìm ra cách...",
  },
  {
    slug: "phong-thuy-nha-o",
    title: "Phong thủy cho phòng ngủ — những điều cần biết để thu hút năng lượng tốt",
    author: "Bùi Minh Hạnh",
    category: "Spirituality",
    time: "1 tuần trước",
    replies: 41,
    views: 832,
    preview: "Mình vừa chuyển nhà và muốn sắp xếp phong thủy cho phòng ngủ thật tốt...",
  },
  {
    slug: "yeu-ban-than",
    title: "Self-love trong văn hoá Việt Nam — câu chuyện của mình",
    author: "Huỳnh Ngọc Trân",
    category: "Life & Growth",
    time: "1 tuần trước",
    replies: 94,
    views: 2103,
    preview: "Lớn lên trong gia đình truyền thống, khái niệm yêu bản thân với mình rất xa lạ...",
  },
  {
    slug: "nuoi-con-mot-minh",
    title: "Những người mẹ đơn thân ở đây — chúng ta cùng chia sẻ nhé",
    author: "Phan Thị Lan",
    category: "Relationships",
    time: "2 tuần trước",
    replies: 112,
    views: 3241,
    preview: "Mình là mẹ đơn thân 2 năm nay. Hành trình này có đủ buồn vui, và mình muốn...",
  },
];

export default function ForumPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-[#5C3D2E] font-bold mb-2">
          Cộng Đồng Forum
        </h1>
        <p className="text-[#5C3D2E]/70">
          Nơi chị em chia sẻ, lắng nghe và đồng hành cùng nhau.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-5">
            <h2 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#5C3D2E] mb-4">
              Chủ đề
            </h2>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-[#C4A882]/20 transition-colors text-left group">
                    <span className="flex items-center gap-2 text-sm text-[#5C3D2E] group-hover:font-medium">
                      <span>{cat.icon}</span>
                      {cat.label}
                    </span>
                    <span className="text-xs text-[#C4A882] bg-[#C4A882]/20 px-2 py-0.5 rounded-full">
                      {cat.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-[#C4A882]/30">
              <button className="w-full bg-[#5C3D2E] text-[#F5F0E8] py-2.5 rounded-full text-sm font-medium hover:bg-[#C4A882] transition-colors">
                + Tạo bài viết mới
              </button>
            </div>
          </div>
        </aside>

        {/* Thread List */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-[#5C3D2E]/60">{threads.length} bài viết</p>
            <select className="text-sm text-[#5C3D2E] bg-white/60 border border-[#C4A882]/30 rounded-lg px-3 py-1.5">
              <option>Mới nhất</option>
              <option>Phổ biến nhất</option>
              <option>Nhiều reply nhất</option>
            </select>
          </div>

          <div className="space-y-3">
            {threads.map((thread) => (
              <Link
                key={thread.slug}
                href={`/forum/${thread.slug}`}
                className="block bg-white/60 border border-[#C4A882]/30 rounded-2xl p-5 hover:shadow-md hover:border-[#C4A882] transition-all duration-200 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C4A882]/40 flex items-center justify-center text-[#5C3D2E] font-semibold">
                    {thread.author[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-[#5C3D2E] group-hover:text-[#C4A882] transition-colors leading-snug">
                        {thread.title}
                      </h3>
                      <span className="flex-shrink-0 text-xs bg-[#C4A882]/20 text-[#5C3D2E] px-2 py-0.5 rounded-full whitespace-nowrap">
                        {thread.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#5C3D2E]/60 mt-1 line-clamp-1">{thread.preview}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-[#5C3D2E]/50">
                      <span>{thread.author}</span>
                      <span>·</span>
                      <span>{thread.time}</span>
                      <span>·</span>
                      <span>💬 {thread.replies} replies</span>
                      <span>·</span>
                      <span>👁 {thread.views}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
