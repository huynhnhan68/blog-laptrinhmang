export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto mt-16 p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
      {/* Tiêu đề */}
      <h1 className="text-4xl font-bold mb-4 text-center text-gray-900">
        Liên hệ
      </h1>

      <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
        Nếu bạn có câu hỏi, cơ hội hợp tác hoặc muốn kết nối để chia sẻ kiến thức,  
        hãy gửi tin nhắn qua form dưới đây hoặc liên hệ trực tiếp qua các kênh bên dưới.
      </p>

      {/* Form liên hệ */}
      <form className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Họ và tên
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nhập họ và tên của bạn"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="example@gmail.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nội dung
          </label>
          <textarea
            rows={5}
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Viết lời nhắn của bạn..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          Gửi tin nhắn
        </button>
      </form>

      {/* Đường kẻ chia */}
      <div className="border-t border-gray-200 my-10"></div>

      {/* Liên hệ trực tiếp */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4 text-gray-900">
          Kết nối trực tiếp
        </h2>
        <p className="text-gray-700 mb-6">
          Bạn có thể liên hệ với mình qua các nền tảng hoặc thông tin sau:
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:huynhnhandn68@email.com"
            className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700 transition"
          >
            ✉️ Email
          </a>

          <a
            href="tel:+84987654321"
            className="bg-yellow-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-yellow-700 transition"
          >
            ☎️ Gọi điện
          </a>

          <a
            href="https://github.com/huynhnhan68"
            target="_blank"
            className="bg-gray-900 text-white px-5 py-2 rounded-lg font-medium hover:bg-gray-800 transition"
          >
            🧠 GitHub
          </a>

          <a
            href="https://www.facebook.com/huynh.nhan.184079"
            target="_blank"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            🌐 Facebook
          </a>
        </div>

        <div className="mt-8 text-gray-700">
          <p className="text-lg font-medium">📞 Số điện thoại: <span className="font-semibold">+84 905 606 269</span></p>
          <p className="text-sm text-gray-600 mt-2">
            (Bạn có thể liên hệ qua Zalo hoặc gọi trực tiếp)
          </p>
        </div>

        <p className="text-gray-600 text-sm mt-8">
          Mình luôn sẵn sàng hợp tác và kết nối với những người có cùng đam mê công nghệ 🤝
        </p>
      </section>
    </main>
  );
}
