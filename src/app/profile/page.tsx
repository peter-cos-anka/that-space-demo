import Link from "next/link";

const readings = [
  {
    date: "15 tháng 2, 2024",
    year: "Giáp Thìn 2024",
    highlight: "Năm của sự chuyển hoá và khởi đầu mới",
    love: 4,
    career: 5,
    spirit: 4,
  },
  {
    date: "10 tháng 11, 2023",
    year: "Quý Mão 2023",
    highlight: "Năm của nội tâm và chữa lành sâu sắc",
    love: 3,
    career: 4,
    spirit: 5,
  },
];

const matches = [
  {
    name: "Trần Minh Châu",
    sign: "Bạch Dương ♈",
    score: 92,
    color: "bg-rose-200",
    emoji: "🌹",
  },
  {
    name: "Nguyễn Bảo Anh",
    sign: "Thiên Bình ♎",
    score: 87,
    color: "bg-amber-200",
    emoji: "⚖️",
  },
  {
    name: "Võ Thanh Thảo",
    sign: "Kim Ngưu ♉",
    score: 85,
    color: "bg-emerald-200",
    emoji: "🌿",
  },
];

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Profile Card */}
      <div className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-8 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#C4A882] to-[#5C3D2E] flex items-center justify-center text-5xl shadow-lg">
              🌸
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#5C3D2E] rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-[#F5F0E8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl font-bold text-[#5C3D2E]">
                  Nguyễn Thị Mai
                </h1>
                <p className="text-[#C4A882] font-medium">Thành viên Thật Space</p>
              </div>
              <button className="text-sm border border-[#5C3D2E]/30 text-[#5C3D2E] px-4 py-1.5 rounded-full hover:bg-[#5C3D2E]/10 transition-colors">
                Chỉnh sửa hồ sơ
              </button>
            </div>

            <div className="flex flex-wrap gap-4 mt-4">
              <span className="flex items-center gap-1.5 text-sm text-[#5C3D2E]/70">
                <span>♓</span> Song Ngư — Hỏa cục
              </span>
              <span className="flex items-center gap-1.5 text-sm text-[#5C3D2E]/70">
                <span>📍</span> Hà Nội
              </span>
              <span className="flex items-center gap-1.5 text-sm text-[#5C3D2E]/70">
                <span>📅</span> Gia nhập tháng 1, 2024
              </span>
            </div>

            <p className="mt-4 text-sm text-[#5C3D2E]/80 leading-relaxed max-w-lg">
              Kỹ sư phần mềm với tình yêu Tử Vi và thiên văn học. Mình tin rằng sự hiểu biết nội 
              tâm là nền tảng của mọi kết nối đích thực. Đang trên hành trình khám phá bản thân 
              và tìm kiếm những người bạn đồng hành chân thành.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#C4A882]/20">
          {[
            { label: "Bài viết", value: "23" },
            { label: "Lá số đã đọc", value: "2" },
            { label: "Kết nối", value: "47" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#5C3D2E]">
                {stat.value}
              </p>
              <p className="text-xs text-[#5C3D2E]/60 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* My Readings */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#5C3D2E]">
              Lá Số Của Tôi
            </h2>
            <Link
              href="/tuvi"
              className="text-sm text-[#C4A882] hover:text-[#5C3D2E] transition-colors"
            >
              + Lá số mới
            </Link>
          </div>

          <div className="space-y-4">
            {readings.map((reading, i) => (
              <div
                key={i}
                className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-5"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-[family-name:var(--font-playfair)] font-semibold text-[#5C3D2E]">
                      {reading.year}
                    </p>
                    <p className="text-xs text-[#5C3D2E]/50">{reading.date}</p>
                  </div>
                  <span className="text-2xl">🌙</span>
                </div>
                <p className="text-sm text-[#5C3D2E]/70 italic mb-3">&ldquo;{reading.highlight}&rdquo;</p>
                <div className="space-y-1.5">
                  {[
                    { label: "Tình duyên", stars: reading.love },
                    { label: "Sự nghiệp", stars: reading.career },
                    { label: "Tâm linh", stars: reading.spirit },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between text-xs">
                      <span className="text-[#5C3D2E]/60">{item.label}</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <span
                            key={j}
                            className={j < item.stars ? "text-[#C4A882]" : "text-[#C4A882]/25"}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Matches */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#5C3D2E]">
              Kết Nối Của Tôi
            </h2>
            <Link
              href="/matchmaking"
              className="text-sm text-[#C4A882] hover:text-[#5C3D2E] transition-colors"
            >
              Khám phá thêm
            </Link>
          </div>

          <div className="space-y-3">
            {matches.map((match) => (
              <div
                key={match.name}
                className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-4 flex items-center gap-4 hover:shadow-md hover:border-[#C4A882] transition-all"
              >
                <div className={`w-12 h-12 rounded-full ${match.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {match.emoji}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[#5C3D2E] text-sm">{match.name}</p>
                  <p className="text-xs text-[#5C3D2E]/60">{match.sign}</p>
                </div>
                <div className="text-right">
                  <p className="font-[family-name:var(--font-playfair)] font-bold text-[#5C3D2E] text-lg">
                    {match.score}%
                  </p>
                  <p className="text-xs text-[#C4A882]">Tương hợp</p>
                </div>
              </div>
            ))}
          </div>

          {/* Forum Activity */}
          <div className="mt-6">
            <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#5C3D2E] mb-3">
              Hoạt Động Forum
            </h3>
            <div className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-4 space-y-3">
              {[
                { title: "Mình mới gia nhập Thật Space 🌸", replies: 24, time: "2 giờ trước" },
                { title: "Tử Vi năm Giáp Thìn — ai đã thử chưa?", replies: 12, time: "3 ngày trước" },
              ].map((post, i) => (
                <Link
                  key={i}
                  href="/forum/gioi-thieu-ban-than"
                  className="flex items-start justify-between gap-3 hover:text-[#C4A882] transition-colors group"
                >
                  <p className="text-sm text-[#5C3D2E] group-hover:text-[#C4A882] transition-colors line-clamp-1">
                    {post.title}
                  </p>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-[#5C3D2E]/50">{post.time}</p>
                    <p className="text-xs text-[#C4A882]">{post.replies} replies</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
