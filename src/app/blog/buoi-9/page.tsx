export default function Buoi9Page() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 9: Ứng dụng thực tế & Triển khai dự án
      </h1>

      <img
        src="/images/buoi9.jpg"
        alt="Buổi 9 - Ứng dụng thực tế"
        className="w-full h-64 object-cover rounded-lg mb-6"
      />

      <p className="text-gray-700 leading-relaxed mb-4">
        Trong buổi học cuối cùng này, chúng ta sẽ tổng hợp toàn bộ kiến thức về lập trình mạng 
        đã học và xây dựng một ứng dụng thực tế: ví dụ như hệ thống chat TCP/UDP hoặc server-client 
        mini có giao diện web. Ngoài ra, sinh viên sẽ được hướng dẫn cách đóng gói, triển khai 
        ứng dụng lên các môi trường như <strong>Docker</strong> hoặc <strong>Vercel</strong>.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        Nội dung chính:
      </h2>
      <ul className="list-disc list-inside text-gray-700 space-y-1 mb-6">
        <li>Ôn tập toàn bộ kiến thức lập trình mạng (TCP, UDP, đa tuyến).</li>
        <li>Xây dựng ứng dụng thực tế (Chat App / File Transfer).</li>
        <li>Tối ưu mã nguồn và xử lý lỗi.</li>
        <li>Đóng gói ứng dụng bằng Docker hoặc Node.js build.</li>
        <li>Triển khai ứng dụng lên Vercel / Render / Heroku.</li>
      </ul>

      <p className="text-gray-700 mb-4">
        Sau buổi này, bạn sẽ nắm được quy trình xây dựng và triển khai một ứng dụng mạng hoàn chỉnh — 
        từ ý tưởng đến sản phẩm có thể chạy được trên internet.
      </p>

      <div className="text-center mt-8">
        <a
          href="/blog"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          ← Quay lại danh sách bài học
        </a>
      </div>
    </main>
  );
}
