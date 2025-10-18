export default function Home() {
  const lessons = [
    {
      id: 1,
      title: "Tổng quan khóa học",
      desc: "Giới thiệu nội dung, mục tiêu và ứng dụng của lập trình mạng.",
      image: "/images/buoi1.jpg",
      link: "/blog/buoi-1",
    },
    {
      id: 2,
      title: "Kiến thức nền tảng",
      desc: "Các khái niệm cơ bản về mạng máy tính, mô hình OSI, TCP/IP.",
      image: "/images/buoi2.jpg",
      link: "/blog/buoi-2",
    },
    {
      id: 3,
      title: "Quản lý các luồng nhập xuất",
      desc: "Cách xử lý I/O trong lập trình mạng, cơ chế blocking & non-blocking.",
      image: "/images/buoi3.jpg",
      link: "/blog/buoi-3",
    },
    {
      id: 4,
      title: "Quản lý địa chỉ kết nối mạng",
      desc: "Địa chỉ IP, port và cách định danh kết nối trong ứng dụng mạng.",
      image: "/images/buoi4.jpg",
      link: "/blog/buoi-4",
    },
    {
      id: 5,
      title: "Lập trình Sockets TCP",
      desc: "Tạo ứng dụng client/server TCP, truyền dữ liệu tin cậy.",
      image: "/images/buoi5.jpg",
      link: "/blog/buoi-5",
    },
    {
      id: 6,
      title: "Lập trình Socket UDP",
      desc: "Giao tiếp không kết nối, tối ưu hiệu suất truyền dữ liệu.",
      image: "/images/buoi6.jpg",
      link: "/blog/buoi-6",
    },
    {
      id: 7,
      title: "Đa tuyến và Xử lý đồng thời",
      desc: "Sử dụng threads để phục vụ nhiều client cùng lúc.",
      image: "/images/buoi7.jpg",
      link: "/blog/buoi-7",
    },
    {
      id: 8,
      title: "Multicast UDP & Java RMI",
      desc: "Truyền thông nhóm và lập trình phân tán với Java RMI.",
      image: "/images/buoi8.jpg",
      link: "/blog/buoi-8",
    },
    {
  id: 9,
  title: "Ứng dụng thực tế & Triển khai dự án",
  desc: "Tổng hợp, xây dựng ứng dụng mạng hoàn chỉnh và triển khai lên môi trường thực tế (Vercel/Docker).",
  image: "/images/buoi9.jpg",
  link: "/blog/buoi-9",
},

  ];

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold mb-4 text-center text-gray-900">
        💻 Khóa học Lập Trình Mạng
      </h1>

      <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
        Lộ trình học gồm 8 buổi — từ kiến thức nền tảng đến các kỹ thuật lập trình mạng nâng cao.
        Click vào từng mục để xem nội dung chi tiết!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <a
            key={lesson.id}
            href={lesson.link}
            className="block border rounded-xl overflow-hidden shadow-sm bg-white hover:shadow-lg hover:-translate-y-1 transition transform"
          >
            <img
              src={lesson.image}
              alt={lesson.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-blue-600 mb-1">
                Buổi {lesson.id}: {lesson.title}
              </h2>
              <p className="text-sm text-gray-700">{lesson.desc}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href="/blog"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          📰 Xem thêm các bài viết chi tiết
        </a>
      </div>
    </main>
  );
}
