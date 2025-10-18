export default function Buoi2() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi2.jpg"
        alt="Kiến thức nền tảng"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 2: Kiến thức nền tảng về Mạng Máy Tính
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Trước khi bắt đầu lập trình socket, chúng ta cần hiểu **cách dữ liệu di chuyển trong mạng** 
        và các **giao thức truyền thông** đứng sau hoạt động của Internet.  
        Buổi này tập trung vào những khái niệm nền tảng: **mô hình OSI**, **TCP/IP**, **địa chỉ IP – Port**, 
        và **quan sát gói tin thật bằng Wireshark**.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        🌐 1. Mô hình OSI (Open Systems Interconnection)
      </h2>

      <p className="text-gray-700 mb-4">
        Mô hình OSI chia hoạt động mạng thành **7 tầng** giúp việc thiết kế, quản lý và bảo trì hệ thống mạng dễ dàng hơn:
      </p>

      <table className="w-full text-left border-collapse mb-6">
        <thead>
          <tr className="bg-gray-200 text-gray-800">
            <th className="p-2 border">Tầng</th>
            <th className="p-2 border">Tên tầng</th>
            <th className="p-2 border">Chức năng chính</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          <tr>
            <td className="p-2 border">7</td>
            <td className="p-2 border">Application</td>
            <td className="p-2 border">Cung cấp giao diện cho người dùng (HTTP, FTP,...)</td>
          </tr>
          <tr>
            <td className="p-2 border">6</td>
            <td className="p-2 border">Presentation</td>
            <td className="p-2 border">Mã hóa, nén dữ liệu (SSL, TLS)</td>
          </tr>
          <tr>
            <td className="p-2 border">5</td>
            <td className="p-2 border">Session</td>
            <td className="p-2 border">Thiết lập và quản lý phiên kết nối</td>
          </tr>
          <tr>
            <td className="p-2 border">4</td>
            <td className="p-2 border">Transport</td>
            <td className="p-2 border">Truyền dữ liệu tin cậy (TCP, UDP)</td>
          </tr>
          <tr>
            <td className="p-2 border">3</td>
            <td className="p-2 border">Network</td>
            <td className="p-2 border">Định tuyến và gán địa chỉ IP</td>
          </tr>
          <tr>
            <td className="p-2 border">2</td>
            <td className="p-2 border">Data Link</td>
            <td className="p-2 border">Truyền dữ liệu giữa các thiết bị (MAC, Ethernet)</td>
          </tr>
          <tr>
            <td className="p-2 border">1</td>
            <td className="p-2 border">Physical</td>
            <td className="p-2 border">Truyền tín hiệu vật lý qua cáp hoặc sóng</td>
          </tr>
        </tbody>
      </table>

      <p className="text-gray-700 mb-6">
        Khi lập trình mạng, bạn chủ yếu làm việc ở **tầng 4 (Transport)** và **tầng 7 (Application)**, 
        nơi các giao thức như TCP, UDP, HTTP, hoặc WebSocket hoạt động.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🔌 2. Mô hình TCP/IP và các giao thức phổ biến
      </h2>

      <p className="text-gray-700 mb-4">
        Mô hình TCP/IP (thực tế hơn OSI) chỉ có **4 tầng**: 
        Application – Transport – Internet – Network Access.  
        Dưới đây là một số giao thức bạn sẽ gặp thường xuyên:
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>TCP (Transmission Control Protocol):</strong> đảm bảo truyền tin cậy, theo thứ tự.</li>
        <li><strong>UDP (User Datagram Protocol):</strong> truyền nhanh, không cần xác nhận.</li>
        <li><strong>IP (Internet Protocol):</strong> chịu trách nhiệm gán địa chỉ và định tuyến.</li>
        <li><strong>HTTP / HTTPS:</strong> giao thức truyền tải dữ liệu web.</li>
        <li><strong>DNS:</strong> ánh xạ tên miền thành địa chỉ IP.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚙️ 3. Cấu trúc gói tin IP và Port
      </h2>

      <p className="text-gray-700 mb-4">
        Một **gói tin IP** bao gồm hai phần chính:
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>Header:</strong> chứa địa chỉ nguồn, đích, TTL, loại giao thức,...</li>
        <li><strong>Payload:</strong> chứa dữ liệu thật được truyền đi.</li>
      </ul>

      <p className="text-gray-700 mb-4">
        **Port** là cổng logic trên mỗi thiết bị giúp xác định ứng dụng nào đang giao tiếp.  
        Ví dụ:  
        – Web Server dùng port 80 (HTTP) hoặc 443 (HTTPS).  
        – SSH dùng port 22.  
        – FTP dùng port 21.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        💻 4. Giới thiệu về Socket
      </h2>

      <p className="text-gray-700 mb-4">
        <strong>Socket</strong> là điểm cuối của kết nối mạng – nơi dữ liệu được gửi đi và nhận về.  
        Khi bạn tạo socket trong Java hoặc Python, bạn đang nói với hệ điều hành:  
        “Hãy mở một kênh giao tiếp tới IP này, Port này”.
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Ví dụ tạo socket trong Java
import java.net.*;
public class SocketDemo {
    public static void main(String[] args) throws Exception {
        Socket socket = new Socket("example.com", 80);
        System.out.println("Đã kết nối tới: " + socket.getInetAddress());
        socket.close();
    }
}`}
      </pre>

      <p className="text-gray-700 mb-6">
        Ở ví dụ trên, bạn vừa mở một kết nối TCP tới web server (port 80).  
        Đây chính là cách các trình duyệt giao tiếp với website khi bạn nhập URL.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🧪 5. Thực hành với Wireshark
      </h2>

      <p className="text-gray-700 mb-4">
        <strong>Wireshark</strong> là công cụ phân tích gói tin mạnh mẽ, giúp bạn quan sát mọi dữ liệu chạy qua mạng.  
        Khi bạn gửi request từ browser hoặc chạy socket Java, bạn có thể “bắt” gói tin để xem chi tiết.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>Chọn card mạng đang dùng (Ethernet/Wi-Fi).</li>
        <li>Bắt đầu “Capture” và mở một website để xem các gói tin HTTP, TCP, DNS.</li>
        <li>Lọc theo giao thức, ví dụ: <code>tcp.port == 80</code> hoặc <code>ip.addr == 8.8.8.8</code>.</li>
        <li>Phân tích header IP, gói tin TCP, và dữ liệu payload.</li>
      </ul>

      <p className="text-gray-700 mb-6">
        Đây là phần thực hành quan trọng giúp bạn hiểu **TCP handshake**, **DNS query**, 
        và cách dữ liệu thực sự di chuyển trên mạng — không chỉ trên lý thuyết.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 6. Kết luận
      </h2>

      <p className="text-gray-700 mb-6">
        Buổi 2 cung cấp nền tảng lý thuyết vững chắc để bước vào các buổi lập trình socket tiếp theo.  
        Bạn đã hiểu về mô hình OSI, TCP/IP, cách hoạt động của IP và Port, 
        cũng như quan sát dữ liệu thực tế bằng Wireshark.  
        Ở buổi kế tiếp, bạn sẽ áp dụng các khái niệm này để **làm việc với luồng dữ liệu (I/O Stream)** trong lập trình Java.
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
