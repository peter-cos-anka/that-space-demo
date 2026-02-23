"use client";

import { useState } from "react";

const mockReading = {
  name: "Nguyễn Thị Mai",
  year: "1996 (Bính Tý)",
  overview:
    "Tử Vi của bạn cho thấy một linh hồn sâu sắc và nhạy cảm, được ban phước bởi sự thấu hiểu nội tâm phi thường. Năm nay mang đến cơ hội đột phá trên nhiều lĩnh vực, đặc biệt là tình cảm và sự nghiệp.",
  sections: [
    {
      title: "Tình Duyên 💗",
      icon: "💗",
      stars: 4,
      content:
        "Sao Hồng Loan chiếu mệnh mang đến nguồn năng lượng tình cảm rực rỡ trong năm nay. Bạn sẽ gặp gỡ những kết nối tâm hồn sâu sắc. Với những người độc thân: một mối tình đẹp đang chờ đợi vào khoảng tháng 7-9. Với những người đã có đôi: tình cảm thêm gắn kết, đây là thời điểm tốt để xây dựng nền móng lâu dài.",
    },
    {
      title: "Sự Nghiệp 💼",
      icon: "💼",
      stars: 5,
      content:
        "Sao Thiên Phúc và Lộc Tồn cùng hội tụ, báo hiệu một năm thịnh vượng về mặt nghề nghiệp. Bạn có khả năng được thăng tiến hoặc tìm được cơ hội mới phù hợp với đam mê thực sự của mình. Hãy dũng cảm thể hiện ý tưởng — đây là thời điểm người ta sẵn sàng lắng nghe bạn.",
    },
    {
      title: "Tâm Linh & Nội Tâm ✨",
      icon: "✨",
      stars: 5,
      content:
        "Mệnh bạn thuộc Hỏa cục, nhưng năm nay được sao Thiên Lương bổ trợ, giúp tâm trí thêm bình thản và sáng suốt. Đây là thời điểm vàng để thiền định, học hỏi tâm linh hoặc bắt đầu hành trình chữa lành nội tâm. Những giấc mơ của bạn trong năm nay sẽ mang nhiều thông điệp ý nghĩa.",
    },
    {
      title: "Sức Khoẻ 🌿",
      icon: "🌿",
      stars: 3,
      content:
        "Cần chú ý hơn đến sức khoẻ tiêu hoá và giấc ngủ. Sao Thiên Hình chiếu vào mệnh nhắc nhở bạn không nên bỏ qua những tín hiệu nhỏ của cơ thể. Hãy ưu tiên nghỉ ngơi và duy trì lịch tập thể dục đều đặn. Các liệu pháp thiên nhiên như trà thảo mộc và bài tập thở sẽ rất có ích.",
    },
  ],
};

export default function TuViPage() {
  const [showReading, setShowReading] = useState(true);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#C4A882]/20 mb-4">
          <span className="text-3xl">🌙</span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-[#5C3D2E] font-bold mb-3">
          Tử Vi — Lá Số Vận Mệnh
        </h1>
        <p className="text-[#5C3D2E]/70 max-w-2xl mx-auto leading-relaxed">
          Tử Vi là hệ thống chiêm tinh học cổ đại của người Việt, sử dụng ngày giờ sinh để lập lá số 
          vận mệnh 12 cung, giúp tiết lộ tính cách, duyên số và những giai đoạn quan trọng trong cuộc đời bạn.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Form */}
        <div className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-8">
          <h2 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#5C3D2E] mb-6">
            Nhập thông tin của bạn
          </h2>
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setShowReading(true); }}>
            <div>
              <label className="block text-sm font-medium text-[#5C3D2E] mb-1.5">
                Họ và tên *
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Nguyễn Thị Mai"
                defaultValue="Nguyễn Thị Mai"
                className="w-full bg-[#F5F0E8] border border-[#C4A882]/40 rounded-xl px-4 py-3 text-sm text-[#5C3D2E] placeholder-[#5C3D2E]/40 focus:outline-none focus:border-[#C4A882] focus:ring-1 focus:ring-[#C4A882] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5C3D2E] mb-1.5">
                Ngày sinh *
              </label>
              <input
                type="date"
                defaultValue="1996-03-15"
                className="w-full bg-[#F5F0E8] border border-[#C4A882]/40 rounded-xl px-4 py-3 text-sm text-[#5C3D2E] focus:outline-none focus:border-[#C4A882] focus:ring-1 focus:ring-[#C4A882] transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5C3D2E] mb-1.5">
                Giờ sinh
              </label>
              <select className="w-full bg-[#F5F0E8] border border-[#C4A882]/40 rounded-xl px-4 py-3 text-sm text-[#5C3D2E] focus:outline-none focus:border-[#C4A882] focus:ring-1 focus:ring-[#C4A882] transition-colors">
                <option value="">Chọn giờ sinh</option>
                <option value="ty">Giờ Tý (23:00 - 01:00)</option>
                <option value="suu">Giờ Sửu (01:00 - 03:00)</option>
                <option value="dan">Giờ Dần (03:00 - 05:00)</option>
                <option value="mao" selected>Giờ Mão (05:00 - 07:00)</option>
                <option value="thin">Giờ Thìn (07:00 - 09:00)</option>
                <option value="ti">Giờ Tị (09:00 - 11:00)</option>
                <option value="ngo">Giờ Ngọ (11:00 - 13:00)</option>
                <option value="mui">Giờ Mùi (13:00 - 15:00)</option>
                <option value="than">Giờ Thân (15:00 - 17:00)</option>
                <option value="dau">Giờ Dậu (17:00 - 19:00)</option>
                <option value="tuat">Giờ Tuất (19:00 - 21:00)</option>
                <option value="hoi">Giờ Hợi (21:00 - 23:00)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#5C3D2E] mb-1.5">
                Nơi sinh
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Hà Nội"
                defaultValue="Hà Nội"
                className="w-full bg-[#F5F0E8] border border-[#C4A882]/40 rounded-xl px-4 py-3 text-sm text-[#5C3D2E] placeholder-[#5C3D2E]/40 focus:outline-none focus:border-[#C4A882] focus:ring-1 focus:ring-[#C4A882] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#5C3D2E] text-[#F5F0E8] py-3 rounded-full font-medium hover:bg-[#C4A882] transition-colors shadow-md"
            >
              ✨ Xem Lá Số Tử Vi
            </button>
          </form>
        </div>

        {/* Chart visual */}
        <div className="flex flex-col items-center justify-center bg-[#C4A882]/10 border border-[#C4A882]/30 rounded-2xl p-8">
          <div className="relative w-48 h-48 mb-4">
            {/* Decorative zodiac-like circle */}
            <div className="absolute inset-0 rounded-full border-4 border-[#C4A882]/40" />
            <div className="absolute inset-4 rounded-full border-2 border-[#C4A882]/30 border-dashed" />
            <div className="absolute inset-8 rounded-full border-2 border-[#5C3D2E]/20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <span className="text-4xl">🌙</span>
                <p className="text-xs text-[#5C3D2E]/60 mt-1 font-medium">Bính Tý</p>
              </div>
            </div>
            {/* Cardinal points */}
            {["Tý", "Ngọ", "Mão", "Dậu"].map((point, i) => {
              const positions = [
                "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
                "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
                "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
                "right-0 top-1/2 translate-x-1/2 -translate-y-1/2",
              ];
              return (
                <span
                  key={point}
                  className={`absolute text-xs font-bold text-[#5C3D2E]/50 ${positions[i]}`}
                >
                  {point}
                </span>
              );
            })}
          </div>
          <p className="font-[family-name:var(--font-playfair)] text-[#5C3D2E] text-lg font-semibold text-center">
            Lá Số Tử Vi
          </p>
          <p className="text-[#5C3D2E]/60 text-sm text-center mt-2">
            12 cung mệnh · Ngũ hành · Thiên Can · Địa Chi
          </p>
          <div className="grid grid-cols-3 gap-2 mt-6 w-full max-w-[240px]">
            {["Mệnh", "Phụ Mẫu", "Phúc Đức", "Điền Trạch", "Quan Lộc", "Nô Bộc", "Thiên Di", "Tật Ách", "Tài Bạch", "Tử Tức", "Phu Thê", "Huynh Đệ"].map((cung) => (
              <div
                key={cung}
                className="bg-white/60 border border-[#C4A882]/30 rounded-lg p-1.5 text-center"
              >
                <p className="text-[8px] text-[#5C3D2E]/60 leading-tight">{cung}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reading Result */}
      {showReading && (
        <div className="mt-12">
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-[#5C3D2E] font-bold">
              Kết Quả Lá Số — {mockReading.name}
            </h2>
            <p className="text-[#C4A882] mt-1">{mockReading.year}</p>
          </div>

          {/* Overview */}
          <div className="bg-gradient-to-r from-[#5C3D2E] to-[#7a5240] text-[#F5F0E8] rounded-2xl p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-6xl opacity-10">🌙</div>
            <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold mb-3">Tổng Quan Vận Mệnh</h3>
            <p className="leading-relaxed text-[#F5F0E8]/90">{mockReading.overview}</p>
          </div>

          {/* Sections */}
          <div className="grid md:grid-cols-2 gap-5">
            {mockReading.sections.map((section) => (
              <div
                key={section.title}
                className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#5C3D2E]">
                    {section.title}
                  </h4>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${i < section.stars ? "text-[#C4A882]" : "text-[#C4A882]/30"}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-[#5C3D2E]/80 leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>

          {/* Download Button */}
          <div className="text-center mt-8">
            <button
              className="inline-flex items-center gap-2 bg-[#5C3D2E] text-[#F5F0E8] px-8 py-3 rounded-full font-medium hover:bg-[#C4A882] transition-colors shadow-md"
              onClick={() => {}}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Tải PDF Báo Cáo (Demo)
            </button>
            <p className="text-xs text-[#5C3D2E]/50 mt-2">Chức năng tải xuống PDF sẽ có trong phiên bản chính thức</p>
          </div>
        </div>
      )}
    </div>
  );
}
