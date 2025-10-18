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
    <main className="min-h-screen bg-gray-50">
      {/* Banner */}
      <section className="relative w-full h-[380px] overflow-hidden mb-10">
        <img
          src="/images/banner.jpg"
          alt="Blog Lập Trình Mạng"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg mb-3">
            Blog Lập Trình Mạng
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 leading-relaxed">
            Khám phá thế giới kết nối qua lập trình socket, TCP/IP và bảo mật hệ thống.
          </p>
        </div>
      </section>

      {/* Giới thiệu */}
      <section className="text-center max-w-3xl mx-auto mb-14 px-4">
        <p className="text-gray-700 text-lg leading-relaxed">
          Chào mừng bạn đến với blog của mình! Mình chia sẻ kiến thức về{" "}
          <strong>lập trình mạng</strong> — từ <em>Socket Programming</em>,{" "}
          <em>TCP/IP</em> cho đến các chủ đề chuyên sâu về{" "}
          <strong>bảo mật và hệ thống phân tán</strong>.  
          Đây là nơi dành cho sinh viên IT và lập trình viên yêu thích hạ tầng kết nối.
        </p>
      </section>

      {/* Danh sách 8 buổi học */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-6">
          💻 Khóa học Lập Trình Mạng
        </h2>
        <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
          Lộ trình gồm 8 buổi học, từ nền tảng đến ứng dụng thực tế.  
          Nhấn vào từng buổi để xem chi tiết nội dung.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessons.map((lesson) => (
            <a
              key={lesson.id}
              href={lesson.link}
              className="group block bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition transform hover:-translate-y-1"
            >
              <div className="overflow-hidden">
                <img
                  src={lesson.image}
                  alt={lesson.title}
                  className="w-full h-44 object-cover group-hover:scale-110 transition duration-300 ease-out"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-blue-600 mb-2 group-hover:text-blue-700 transition">
                  Buổi {lesson.id}: {lesson.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">{lesson.desc}</p>
              </div>
            </a>
          ))}
        </div>

      
      </section>
    </main>
  );
}
