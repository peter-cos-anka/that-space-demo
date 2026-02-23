import Link from "next/link";

const threadData: Record<string, {
  title: string;
  author: string;
  authorRole: string;
  date: string;
  category: string;
  content: string;
  replies: Array<{ author: string; date: string; content: string }>;
}> = {
  "gioi-thieu-ban-than": {
    title: "Mình mới gia nhập Thật Space — xin chào tất cả chị em! 🌸",
    author: "Nguyễn Thị Mai",
    authorRole: "Thành viên mới",
    date: "23 tháng 2, 2024",
    category: "Introductions",
    content: `Chào tất cả chị em trong Thật Space!\n\nMình là Mai, 28 tuổi, hiện đang sống và làm việc tại Hà Nội. Mình là một kỹ sư phần mềm, nhưng ngoài công việc ra mình rất yêu thích thiên văn học và Tử Vi.\n\nMình tìm đến Thật Space vì muốn có một không gian an toàn để chia sẻ những suy nghĩ thật lòng — những điều mà đôi khi khó nói với gia đình hay bạn bè bên ngoài.\n\nMình đặc biệt hứng thú với phần Tử Vi và rất mong được học hỏi từ chị em ở đây. Nếu ai cũng đam mê astrology như mình thì kết bạn nhé! 🌙\n\nRất vui được là một phần của cộng đồng này. Chúc chị em một ngày tràn đầy năng lượng tích cực! ✨`,
    replies: [
      {
        author: "Trần Minh Châu",
        date: "23 tháng 2, 2024",
        content: "Chào mừng Mai đến với Thật Space! Mình cũng rất yêu Tử Vi và chắc chắn hai đứa sẽ có nhiều điều để trò chuyện. Mình theo cung Bạch Dương, còn Mai thì sao? 🌸",
      },
      {
        author: "Lê Phương Linh",
        date: "23 tháng 2, 2024",
        content: "Welcome bạn Mai! Cộng đồng ở đây rất ấm áp và chan hoà, bạn sẽ thấy thoải mái ngay thôi. Đừng ngại chia sẻ nhé, ở đây ai cũng lắng nghe chân thành. 💗",
      },
      {
        author: "Võ Thanh Thảo",
        date: "24 tháng 2, 2024",
        content: "Ôi kỹ sư phần mềm mà lại mê Tử Vi — mình cũng vậy! Có vẻ như những người làm kỹ thuật lại hay tìm về những thứ huyền bí để cân bằng phải không 😄 Rất vui được kết bạn với bạn!",
      },
      {
        author: "Nguyễn Bảo Anh",
        date: "24 tháng 2, 2024",
        content: "Chào Mai! Mình cũng mới vào khoảng 2 tháng trước và cảm thấy đây thực sự là không gian mình đang cần. Hy vọng bạn cũng tìm thấy sự kết nối tương tự ở đây nha 🌙✨",
      },
    ],
  },
};

const defaultThread = {
  title: "Chủ đề thảo luận",
  author: "Thành viên Thật Space",
  authorRole: "Thành viên",
  date: "23 tháng 2, 2024",
  category: "Forum",
  content: `Đây là một cuộc trò chuyện thú vị trong cộng đồng Thật Space. Chị em cùng chia sẻ và lắng nghe nhau nhé!\n\nThật Space là không gian an toàn dành riêng cho phụ nữ Việt Nam — nơi mà mỗi câu chuyện đều được trân trọng, mỗi giọng nói đều được lắng nghe.\n\nHãy chia sẻ suy nghĩ của bạn bên dưới. Chúng ta cùng nhau tạo nên một cộng đồng đẹp và ý nghĩa.`,
  replies: [
    {
      author: "Trần Minh Châu",
      date: "23 tháng 2, 2024",
      content: "Cảm ơn bạn đã chia sẻ! Chủ đề này rất hay và mình nghĩ nhiều chị em cũng đang trải qua điều tương tự. Mình sẽ chia sẻ quan điểm cá nhân...",
    },
    {
      author: "Lê Phương Linh",
      date: "23 tháng 2, 2024",
      content: "Mình đồng ý với quan điểm trên. Thực ra mình cũng đã suy nghĩ về vấn đề này từ lâu nhưng chưa có cơ hội nói ra. Thật Space cho mình cảm giác an toàn để chia sẻ.",
    },
    {
      author: "Nguyễn Bảo Anh",
      date: "24 tháng 2, 2024",
      content: "Thread rất hay! Mình bookmark lại để đọc thêm. Chị em có ai muốn lập nhóm nhỏ để thảo luận sâu hơn về chủ đề này không?",
    },
  ],
};

export default function ThreadPage({ params }: { params: { slug: string } }) {
  const thread = threadData[params.slug] || defaultThread;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#5C3D2E]/60 mb-8">
        <Link href="/forum" className="hover:text-[#5C3D2E] transition-colors">Forum</Link>
        <span>›</span>
        <span className="text-[#C4A882]">{thread.category}</span>
        <span>›</span>
        <span className="truncate max-w-xs">{thread.title}</span>
      </nav>

      {/* Original Post */}
      <article className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-8 mb-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#C4A882]/40 flex items-center justify-center text-[#5C3D2E] font-bold text-lg">
            {thread.author[0]}
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="font-semibold text-[#5C3D2E]">{thread.author}</span>
              <span className="text-xs bg-[#C4A882]/30 text-[#5C3D2E] px-2 py-0.5 rounded-full">
                {thread.authorRole}
              </span>
              <span className="text-xs text-[#5C3D2E]/50">· {thread.date}</span>
            </div>
            <h1 className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl font-bold text-[#5C3D2E] mb-4 leading-snug">
              {thread.title}
            </h1>
            <div className="text-[#5C3D2E]/80 leading-relaxed whitespace-pre-line text-sm md:text-base">
              {thread.content}
            </div>
            <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#C4A882]/20">
              <button className="flex items-center gap-1.5 text-sm text-[#5C3D2E]/60 hover:text-[#C4A882] transition-colors">
                <span>❤️</span> Thích
              </button>
              <button className="flex items-center gap-1.5 text-sm text-[#5C3D2E]/60 hover:text-[#C4A882] transition-colors">
                <span>💬</span> Trả lời
              </button>
              <button className="flex items-center gap-1.5 text-sm text-[#5C3D2E]/60 hover:text-[#C4A882] transition-colors">
                <span>🔗</span> Chia sẻ
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Replies */}
      <div className="space-y-4 mb-8">
        <h2 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#5C3D2E]">
          {thread.replies.length} Phản hồi
        </h2>

        {thread.replies.map((reply, index) => (
          <div
            key={index}
            className="bg-white/40 border border-[#C4A882]/20 rounded-2xl p-6 flex items-start gap-4"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C4A882]/30 flex items-center justify-center text-[#5C3D2E] font-semibold">
              {reply.author[0]}
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-medium text-[#5C3D2E] text-sm">{reply.author}</span>
                <span className="text-xs text-[#5C3D2E]/50">· {reply.date}</span>
              </div>
              <p className="text-sm text-[#5C3D2E]/80 leading-relaxed">{reply.content}</p>
              <div className="flex items-center gap-3 mt-3">
                <button className="text-xs text-[#5C3D2E]/50 hover:text-[#C4A882] transition-colors">
                  ❤️ Thích
                </button>
                <button className="text-xs text-[#5C3D2E]/50 hover:text-[#C4A882] transition-colors">
                  💬 Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reply Box */}
      <div className="bg-white/60 border border-[#C4A882]/30 rounded-2xl p-6">
        <h3 className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-[#5C3D2E] mb-4">
          Viết phản hồi
        </h3>
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#C4A882]/40 flex items-center justify-center text-[#5C3D2E] font-semibold">
            B
          </div>
          <div className="flex-1 space-y-3">
            <textarea
              className="w-full bg-[#F5F0E8] border border-[#C4A882]/40 rounded-xl p-4 text-sm text-[#5C3D2E] placeholder-[#5C3D2E]/40 resize-none focus:outline-none focus:border-[#C4A882] focus:ring-1 focus:ring-[#C4A882] transition-colors"
              rows={4}
              placeholder="Chia sẻ suy nghĩ của bạn... (giao diện demo — không gửi được)"
              readOnly
            />
            <div className="flex justify-end">
              <button className="bg-[#5C3D2E] text-[#F5F0E8] px-6 py-2 rounded-full text-sm font-medium hover:bg-[#C4A882] transition-colors">
                Gửi phản hồi
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <Link
          href="/forum"
          className="inline-flex items-center gap-2 text-sm text-[#5C3D2E]/60 hover:text-[#5C3D2E] transition-colors"
        >
          ← Quay lại Forum
        </Link>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return [
    { slug: "gioi-thieu-ban-than" },
    { slug: "tu-vi-nam-giap-thin" },
    { slug: "vuot-qua-chia-tay" },
    { slug: "thien-dinh-buoi-sang" },
    { slug: "cong-viec-ap-luc" },
    { slug: "yoga-cho-nguoi-moi" },
    { slug: "ket-ban-tuoi-30" },
    { slug: "phong-thuy-nha-o" },
    { slug: "yeu-ban-than" },
    { slug: "nuoi-con-mot-minh" },
  ];
}
