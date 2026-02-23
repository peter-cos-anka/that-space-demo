"use client";

import { useState } from "react";

const profiles = [
  {
    id: 1,
    name: "Trần Minh Châu",
    age: 29,
    sign: "Bạch Dương ♈",
    element: "Hỏa",
    bio: "Yêu thiên nhiên, thiền định và sách triết học. Đang tìm kiếm kết nối tâm hồn chân thành bên cạnh những buổi cà phê trò chuyện sâu.",
    color: "bg-rose-200",
    emoji: "🌹",
    compatibility: {
      score: 92,
      details: [
        { label: "Tình Cảm", stars: 5 },
        { label: "Giao Tiếp", stars: 5 },
        { label: "Tâm Linh", stars: 4 },
        { label: "Giá Trị Sống", stars: 5 },
      ],
      description:
        "Đây là một cặp đôi thiên định! Bạch Dương và mệnh của bạn có sự cộng hưởng hiếm thấy. Châu mang đến nhiệt huyết và sự dẫn dắt, trong khi bạn mang đến sự sâu sắc và ổn định. Cùng nhau, các bạn sẽ tạo nên một mối quan hệ vừa đam mê vừa bền vững.",
    },
  },
  {
    id: 2,
    name: "Lê Phương Linh",
    age: 27,
    sign: "Song Tử ♊",
    element: "Phong",
    bio: "Writer, dreamer, người đi tìm vẻ đẹp trong từng khoảnh khắc nhỏ. Thích poetry, tranh sơn dầu và những cuộc đi dạo lúc bình minh.",
    color: "bg-violet-200",
    emoji: "🦋",
    compatibility: {
      score: 78,
      details: [
        { label: "Tình Cảm", stars: 4 },
        { label: "Giao Tiếp", stars: 5 },
        { label: "Tâm Linh", stars: 3 },
        { label: "Giá Trị Sống", stars: 4 },
      ],
      description:
        "Linh và bạn có sự kết nối trí tuệ tuyệt vời — các cuộc trò chuyện sẽ không bao giờ nhàm chán. Song Tử mang đến sự linh hoạt và óc sáng tạo. Đây sẽ là một tình bạn thân hoặc kết nối sáng tạo đặc biệt, cần thêm thời gian để phát triển sâu hơn.",
    },
  },
  {
    id: 3,
    name: "Võ Thanh Thảo",
    age: 31,
    sign: "Kim Ngưu ♉",
    element: "Thổ",
    bio: "Bếp núc, vườn cây và âm nhạc dân gian là thế giới của mình. Tin tưởng vào sức mạnh của sự kiên nhẫn và tình yêu đích thực.",
    color: "bg-emerald-200",
    emoji: "🌿",
    compatibility: {
      score: 85,
      details: [
        { label: "Tình Cảm", stars: 4 },
        { label: "Giao Tiếp", stars: 4 },
        { label: "Tâm Linh", stars: 5 },
        { label: "Giá Trị Sống", stars: 4 },
      ],
      description:
        "Kim Ngưu và bạn có nền tảng giá trị rất tương đồng — cả hai đều coi trọng sự chân thật, sự ổn định và vẻ đẹp của cuộc sống bình thường. Thảo sẽ mang đến cảm giác an toàn và ấm áp mà bạn đang tìm kiếm.",
    },
  },
  {
    id: 4,
    name: "Nguyễn Bảo Anh",
    age: 26,
    sign: "Thiên Bình ♎",
    element: "Phong",
    bio: "Luật sư ban ngày, nghệ sĩ ban đêm. Mình tin rằng cuộc sống đẹp nhất khi có sự cân bằng giữa lý trí và cảm xúc.",
    color: "bg-amber-200",
    emoji: "⚖️",
    compatibility: {
      score: 87,
      details: [
        { label: "Tình Cảm", stars: 4 },
        { label: "Giao Tiếp", stars: 5 },
        { label: "Tâm Linh", stars: 4 },
        { label: "Giá Trị Sống", stars: 5 },
      ],
      description:
        "Thiên Bình và bạn tạo nên sự cân bằng hoàn hảo. Bảo Anh mang đến sự công bằng, thẩm mỹ và khả năng lắng nghe xuất sắc. Đây là một kết nối đầy tiềm năng — cả hai sẽ cùng nhau trưởng thành và truyền cảm hứng cho nhau.",
    },
  },
  {
    id: 5,
    name: "Đỗ Kiều Trang",
    age: 33,
    sign: "Bọ Cạp ♏",
    element: "Thuỷ",
    bio: "Bác sĩ tâm lý với tấm lòng nhân hậu. Tìm kiếm kết nối thực sự và những người không sợ nhìn thẳng vào cảm xúc của mình.",
    color: "bg-indigo-200",
    emoji: "🌊",
    compatibility: {
      score: 74,
      details: [
        { label: "Tình Cảm", stars: 4 },
        { label: "Giao Tiếp", stars: 3 },
        { label: "Tâm Linh", stars: 5 },
        { label: "Giá Trị Sống", stars: 3 },
      ],
      description:
        "Bọ Cạp và bạn có kết nối tâm linh sâu sắc đặc biệt. Trang có khả năng thấu hiểu những gì người khác cố giấu — điều này vừa thú vị vừa thách thức. Đây là mối kết nối đòi hỏi sự can đảm và chân thật tuyệt đối.",
    },
  },
  {
    id: 6,
    name: "Huỳnh Ngọc Trân",
    age: 28,
    sign: "Ma Kết ♑",
    element: "Thổ",
    bio: "Startup founder với tâm hồn nghệ sĩ. Thích leo núi, viết nhật ký và những cuộc trò chuyện bên bếp lửa dưới bầu trời đêm.",
    color: "bg-teal-200",
    emoji: "🏔️",
    compatibility: {
      score: 81,
      details: [
        { label: "Tình Cảm", stars: 4 },
        { label: "Giao Tiếp", stars: 4 },
        { label: "Tâm Linh", stars: 4 },
        { label: "Giá Trị Sống", stars: 4 },
      ],
      description:
        "Ma Kết và bạn có sự tôn trọng lẫn nhau từ trong DNA! Trân mang đến sự chăm chỉ, tầm nhìn xa và một trái tim trung thành hiếm có. Đây là nền tảng tuyệt vời cho một kết nối bền chặt và có chiều sâu.",
    },
  },
];

type Profile = typeof profiles[0];

export default function MatchmakingPage() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C4A882]/20 mb-4">
          <span className="text-3xl">💫</span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-[#5C3D2E] font-bold mb-3">
          Kết Nối Tâm Linh
        </h1>
        <p className="text-[#5C3D2E]/70 max-w-2xl mx-auto leading-relaxed">
          Chúng tôi kết hợp hệ thống Tử Vi cổ đại với sự hiểu biết hiện đại để giúp bạn tìm những 
          người phụ nữ có sự cộng hưởng thật sự với tâm hồn và hành trình của bạn.
        </p>
      </div>

      {/* Profile Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg hover:border-[#C4A882] transition-all duration-300"
          >
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-full ${profile.color} flex items-center justify-center text-3xl flex-shrink-0 shadow-sm`}>
                {profile.emoji}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] font-semibold text-[#5C3D2E] text-lg leading-tight">
                  {profile.name}
                </h3>
                <p className="text-sm text-[#C4A882]">{profile.age} tuổi</p>
                <p className="text-xs text-[#5C3D2E]/60 mt-0.5">
                  {profile.sign} · {profile.element}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#5C3D2E]/75 leading-relaxed flex-1">{profile.bio}</p>

            <button
              onClick={() => setSelectedProfile(profile)}
              className="w-full bg-[#5C3D2E] text-[#F5F0E8] py-2.5 rounded-full text-sm font-medium hover:bg-[#C4A882] transition-colors"
            >
              💫 Xem Độ Tương Hợp
            </button>
          </div>
        ))}
      </div>

      {/* Compatibility Modal */}
      {selectedProfile && (
        <div
          className="fixed inset-0 bg-[#5C3D2E]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProfile(null);
          }}
        >
          <div className="bg-[#F5F0E8] rounded-3xl max-w-lg w-full p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            {/* Close */}
            <button
              onClick={() => setSelectedProfile(null)}
              className="float-right text-[#5C3D2E]/50 hover:text-[#5C3D2E] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Profile header */}
            <div className="flex items-center gap-4 mb-6 clear-both">
              <div className={`w-20 h-20 rounded-full ${selectedProfile.color} flex items-center justify-center text-4xl shadow-md`}>
                {selectedProfile.emoji}
              </div>
              <div>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[#5C3D2E]">
                  {selectedProfile.name}
                </h2>
                <p className="text-[#C4A882] text-sm">{selectedProfile.sign}</p>
              </div>
            </div>

            {/* Score */}
            <div className="text-center bg-gradient-to-r from-[#5C3D2E] to-[#7a5240] rounded-2xl p-6 mb-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 text-8xl flex items-center justify-center">✨</div>
              <p className="text-[#C4A882] text-sm mb-1">Độ Tương Hợp Tổng Thể</p>
              <p className="text-[#F5F0E8] text-6xl font-bold font-[family-name:var(--font-playfair)]">
                {selectedProfile.compatibility.score}%
              </p>
            </div>

            {/* Breakdown */}
            <div className="space-y-3 mb-6">
              {selectedProfile.compatibility.details.map((detail) => (
                <div key={detail.label} className="flex items-center justify-between">
                  <span className="text-sm text-[#5C3D2E] font-medium">{detail.label}</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${i < detail.stars ? "text-[#C4A882]" : "text-[#C4A882]/25"}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-white/60 rounded-xl p-5 border border-[#C4A882]/30">
              <p className="text-sm text-[#5C3D2E]/80 leading-relaxed">
                {selectedProfile.compatibility.description}
              </p>
            </div>

            <button
              onClick={() => setSelectedProfile(null)}
              className="w-full mt-5 border-2 border-[#5C3D2E] text-[#5C3D2E] py-2.5 rounded-full text-sm font-medium hover:bg-[#5C3D2E] hover:text-[#F5F0E8] transition-colors"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
