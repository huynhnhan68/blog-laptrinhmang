export default function Buoi1() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi1.jpg"
        alt="Tổng quan khóa học"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 1: Tổng quan khóa học Lập Trình Mạng
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Chào mừng bạn đến với khóa học <strong>Lập Trình Mạng</strong> 🎯  
        Trong buổi đầu tiên, chúng ta sẽ cùng tìm hiểu về mục tiêu khóa học, 
        cách mà các thiết bị trong mạng giao tiếp, 
        và vai trò của lập trình viên trong việc xây dựng các ứng dụng kết nối Internet.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🎓 1. Mục tiêu khóa học
      </h2>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>Hiểu được nguyên lý hoạt động của mạng máy tính và giao thức truyền thông.</li>
        <li>Nắm vững lập trình socket trong Java (TCP, UDP, Multicast, RMI,...).</li>
        <li>Thực hành xây dựng các ứng dụng client-server thực tế.</li>
        <li>Phân tích và kiểm tra dữ liệu mạng bằng công cụ chuyên dụng (Wireshark).</li>
        <li>Triển khai ứng dụng lên môi trường thật (Vercel, Docker,...).</li>
      </ul>

      <p className="text-gray-700 mb-4">
        Sau khóa học, bạn sẽ tự tin hơn khi làm việc với các ứng dụng kết nối mạng, 
        hiểu rõ mô hình client-server và giao tiếp giữa các hệ thống phân tán.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🌐 2. Giới thiệu mô hình mạng máy tính
      </h2>

      <p className="text-gray-700 mb-4">
        Mạng máy tính là tập hợp các thiết bị (máy tính, router, server, điện thoại, v.v.) 
        được kết nối để trao đổi dữ liệu.  
        Mỗi thiết bị giao tiếp với nhau thông qua các **giao thức mạng (network protocols)** như TCP/IP.
      </p>

      <p className="text-gray-700 mb-4">
        Dưới đây là các mô hình mạng phổ biến:
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>LAN (Local Area Network):</strong> mạng cục bộ trong phạm vi nhỏ (phòng lab, công ty).</li>
        <li><strong>WAN (Wide Area Network):</strong> mạng diện rộng, ví dụ như Internet.</li>
        <li><strong>P2P (Peer-to-Peer):</strong> các thiết bị giao tiếp trực tiếp với nhau, không cần server trung tâm.</li>
        <li><strong>Client-Server:</strong> mô hình phổ biến trong lập trình mạng, nơi server xử lý và phản hồi yêu cầu từ client.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚙️ 3. Khái niệm về giao thức và tầng mạng
      </h2>

      <p className="text-gray-700 mb-4">
        <strong>Giao thức (Protocol)</strong> là tập hợp các quy tắc xác định cách dữ liệu được truyền, nhận, 
        mã hóa và xác nhận giữa hai thiết bị.  
        Mỗi tầng mạng sử dụng các giao thức riêng để đảm bảo truyền thông hiệu quả.
      </p>

      <table className="w-full text-left border-collapse mb-6">
        <thead>
          <tr className="bg-gray-200 text-gray-800">
            <th className="p-2 border">Tầng</th>
            <th className="p-2 border">Ví dụ giao thức</th>
            <th className="p-2 border">Chức năng</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          <tr>
            <td className="p-2 border">Application</td>
            <td className="p-2 border">HTTP, FTP, DNS</td>
            <td className="p-2 border">Trao đổi dữ liệu giữa ứng dụng người dùng</td>
          </tr>
          <tr>
            <td className="p-2 border">Transport</td>
            <td className="p-2 border">TCP, UDP</td>
            <td className="p-2 border">Kiểm soát luồng, đảm bảo truyền dữ liệu</td>
          </tr>
          <tr>
            <td className="p-2 border">Network</td>
            <td className="p-2 border">IP, ICMP</td>
            <td className="p-2 border">Định tuyến và gán địa chỉ IP</td>
          </tr>
          <tr>
            <td className="p-2 border">Data Link</td>
            <td className="p-2 border">Ethernet, Wi-Fi</td>
            <td className="p-2 border">Truyền dữ liệu giữa các thiết bị trong cùng mạng</td>
          </tr>
        </tbody>
      </table>

      <p className="text-gray-700 mb-6">
        Hiểu rõ các tầng và giao thức sẽ giúp bạn xác định chính xác nơi xảy ra sự cố khi lập trình hoặc kiểm thử mạng.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🧰 4. Công cụ hỗ trợ lập trình mạng
      </h2>

      <p className="text-gray-700 mb-4">
        Dưới đây là những công cụ phổ biến giúp bạn học và thực hành hiệu quả hơn:
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>Wireshark:</strong> phân tích gói tin, xem chi tiết TCP, UDP, IP,...</li>
        <li><strong>Postman / cURL:</strong> gửi và kiểm thử request HTTP/Socket.</li>
        <li><strong>Ping & Traceroute:</strong> kiểm tra kết nối mạng và định tuyến.</li>
        <li><strong>Java / Python Networking API:</strong> thư viện lập trình socket.</li>
        <li><strong>Docker / Vercel:</strong> triển khai ứng dụng mạng thực tế.</li>
      </ul>

      <p className="text-gray-700 mb-6">
        Việc làm quen với những công cụ này sẽ giúp bạn dễ dàng hơn khi kiểm tra hoạt động của các ứng dụng mạng mà bạn xây dựng.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 5. Kết luận
      </h2>

      <p className="text-gray-700 mb-6">
        Buổi 1 giúp bạn có cái nhìn tổng quan về **lập trình mạng**, hiểu rõ vai trò của giao thức, tầng mạng, 
        và công cụ hỗ trợ.  
        Từ buổi sau, chúng ta sẽ bắt đầu đi sâu hơn vào từng phần — từ **mô hình OSI**, **socket**, 
        đến **đa tuyến, UDP, và RMI**, để bạn có thể tự tay xây dựng các ứng dụng mạng hoàn chỉnh.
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
