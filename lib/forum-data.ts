export interface ForumThread {
  id: string;
  slug: string;
  title: string;
  authorName: string;
  timestamp: string;
  replyCount: number;
  category: string;
}

export const forumThreads: ForumThread[] = [
  {
    id: "1",
    slug: "gioi-thieu-ban-than",
    title: "Mình mới gia nhập Thật Space — xin chào tất cả chị em! 🌸",
    authorName: "Nguyễn Thị Mai",
    timestamp: "2 giờ trước",
    replyCount: 24,
    category: "Introductions",
  },
  {
    id: "2",
    slug: "hanh-trinh-yoga-cua-minh",
    title: "Chia sẻ về hành trình yoga của mình sau 6 tháng kiên trì",
    authorName: "Lê Phương Linh",
    timestamp: "5 giờ trước",
    replyCount: 35,
    category: "Life & Growth",
  },
  {
    id: "3",
    slug: "co-don-trong-dam-dong",
    title: "Có ai cũng cảm thấy cô đơn trong đám đông không?",
    authorName: "Trần Minh Châu",
    timestamp: "1 ngày trước",
    replyCount: 63,
    category: "Relationships",
  },
  {
    id: "4",
    slug: "thien-dinh-buoi-sang",
    title: "Thực hành thiền định buổi sáng đã thay đổi cuộc sống mình",
    authorName: "Phạm Hương Giang",
    timestamp: "2 ngày trước",
    replyCount: 41,
    category: "Spirituality",
  },
  {
    id: "5",
    slug: "vuot-qua-chia-tay",
    title: "Làm thế nào để vượt qua chia tay khi yêu nhau 3 năm?",
    authorName: "Võ Thanh Thảo",
    timestamp: "3 ngày trước",
    replyCount: 78,
    category: "Relationships",
  },
  {
    id: "6",
    slug: "ket-ban-tuoi-30",
    title: "Kết bạn mới tuổi 30 có khó không? Trải nghiệm của mình",
    authorName: "Đỗ Kiều Trang",
    timestamp: "4 ngày trước",
    replyCount: 52,
    category: "Life & Growth",
  },
  {
    id: "7",
    slug: "phong-thuy-nha-o",
    title: "Phong thủy cho phòng ngủ — thu hút năng lượng tốt cho năm mới",
    authorName: "Bùi Minh Hạnh",
    timestamp: "5 ngày trước",
    replyCount: 29,
    category: "Spirituality",
  },
  {
    id: "8",
    slug: "yeu-ban-than",
    title: "Self-love trong văn hoá Việt Nam — câu chuyện của mình",
    authorName: "Huỳnh Ngọc Trân",
    timestamp: "1 tuần trước",
    replyCount: 94,
    category: "Life & Growth",
  },
  {
    id: "9",
    slug: "nuoi-con-mot-minh",
    title: "Những người mẹ đơn thân ở đây — chúng ta cùng chia sẻ nhé",
    authorName: "Phan Thị Lan",
    timestamp: "1 tuần trước",
    replyCount: 112,
    category: "Relationships",
  },
  {
    id: "10",
    slug: "tu-vi-nam-giap-thin",
    title: "Tử Vi năm Giáp Thìn 2024 — chia sẻ trải nghiệm của các bạn",
    authorName: "Nguyễn Bảo Anh",
    timestamp: "2 tuần trước",
    replyCount: 47,
    category: "Spirituality",
  },
];

export const forumCategories = [
  "Introductions",
  "Life & Growth",
  "Relationships",
  "Spirituality",
] as const;

export type ForumCategory = (typeof forumCategories)[number];
