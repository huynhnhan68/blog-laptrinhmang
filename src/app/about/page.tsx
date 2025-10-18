export default function About() {
  return (
    <main className="max-w-6xl mx-auto mt-16 px-6 py-12 bg-gray-50 rounded-2xl shadow-md">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Ảnh cá nhân */}
        <div className="w-full md:w-1/3 flex justify-center">
          <div className="relative">
            <img
              src="/images/avatar.jpg"
              alt="Ảnh cá nhân"
              className="w-64 h-64 object-cover rounded-2xl shadow-lg border-4 border-white"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>

        {/* Thông tin */}
        <div className="w-full md:w-2/3 text-gray-800 leading-relaxed">
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            Giới thiệu bản thân
          </h1>

          <p className="mb-4">
            Xin chào! Mình là <strong>Huỳnh Nguyễn Trí Nhân</strong>, sinh viên năm 4 ngành{" "}
            <em>Công nghệ thông tin</em>. Mình định hướng trở thành{" "}
            <strong>Backend Developer</strong> — tập trung vào xử lý dữ liệu, API, và bảo mật hệ thống,
            đồng thời phát triển kỹ năng <strong>Fullstack</strong> để hiểu và kiểm soát toàn bộ quy trình xây dựng sản phẩm web.
          </p>

          <p className="mb-4">
            Mình yêu thích việc tìm hiểu cách các ứng dụng giao tiếp với nhau qua mạng —
            từ <strong>Socket Programming, TCP/IP, HTTP</strong> đến{" "}
            <strong>REST API, WebSocket</strong>, cùng các công nghệ{" "}
            <em>Docker, Linux, Cloud và CI/CD</em>.
          </p>

          <p className="mb-4">
            Blog này được mình tạo để chia sẻ kiến thức, tài liệu học, và kinh nghiệm thực tế
            trong lĩnh vực lập trình mạng & backend. Mục tiêu là lan tỏa tinh thần học hỏi đến với mọi người.
          </p>

          <div className="border-t border-gray-200 my-6"></div>

          <h2 className="text-2xl font-semibold mb-3 text-gray-900">
            Mục tiêu nghề nghiệp
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Trở thành lập trình viên Backend chuyên nghiệp, hiểu sâu về hệ thống và mạng.</li>
            <li>Mở rộng kỹ năng Fullstack để quản lý toàn bộ vòng đời sản phẩm web.</li>
            <li>Tham gia dự án thực tế, xây dựng hệ thống có tính mở rộng và bảo mật cao.</li>
            <li>Không ngừng học hỏi công nghệ mới.</li>
          </ul>

          <h2 className="text-2xl font-semibold mb-3 text-gray-900">
            Kỹ năng & Công nghệ
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-gray-700 mb-6">
            <p>• JavaScript / TypeScript</p>
            <p>• React / Next.js</p>
            <p>• Node.js / Express.js</p>
            <p>• MongoDB / MySQL</p>
            <p>• RESTful API / Socket.IO</p>
            <p>• Git / GitHub / CI-CD</p>
            <p>• TCP/IP / HTTP / UDP</p>
          </div>

          <h2 className="text-2xl font-semibold mb-3 text-gray-900">
            Dự án & Kinh nghiệm thực tế
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-3">
            <li>
              <strong>Website Quản lý Sinh viên</strong> — Xây dựng hệ thống web cho phép
              quản lý sinh viên, lớp học, điểm số, và phân quyền người dùng (Admin / Giáo viên / Sinh viên).  
              <em>Vai trò:</em> Backend Developer (Node.js, Express, MySQL).  
              <em>Kết quả:</em> Hệ thống hoạt động ổn định, có thể mở rộng cho nhiều người dùng.
            </li>

            <li>
              <strong>Website Bán hàng trực tuyến</strong> — Thiết kế và xây dựng website thương mại điện tử
              với các chức năng đăng nhập, giỏ hàng, thanh toán và quản lý sản phẩm.  
              <em>Vai trò:</em> Fullstack Developer (React, Node.js, MongoDB).  
              <em>Kết quả:</em> Hoàn thiện luồng CRUD sản phẩm, tích hợp API đơn hàng, và giao diện responsive.
            </li>

            <li>
              <strong>Blog Lập Trình Mạng</strong> — Dự án cá nhân chia sẻ kiến thức học tập và lập trình mạng (dự án hiện tại 🌐).
            </li>
          </ul>

          <h2 className="text-2xl font-semibold mb-3 text-gray-900">
            Sở thích cá nhân
          </h2>
          <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
            <li>Đọc và viết blog kỹ thuật về backend & network.</li>
            <li>Tìm hiểu hạ tầng hệ thống, bảo mật và DevOps.</li>
            <li>Thử nghiệm dự án cá nhân, cải thiện kỹ năng thực hành.</li>
            <li>Nghe podcast công nghệ, đọc sách và chạy bộ để thư giãn.</li>
          </ul>

          <div className="border-t border-gray-200 my-6"></div>

          <p className="text-gray-700 mb-6">
            Mình tin rằng lập trình không chỉ là công việc, mà còn là hành trình khám phá.
            Mong muốn được hợp tác và học hỏi cùng những người có cùng đam mê phát triển phần mềm.
          </p>

          
        </div>
      </div>
    </main>
  );
}
