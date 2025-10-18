export default function Buoi4() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi4.jpg"
        alt="Quản lý địa chỉ kết nối mạng"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 4: Quản lý địa chỉ kết nối mạng
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Trong mạng máy tính, mọi thiết bị đều cần một “địa chỉ” để định danh và giao tiếp.  
        Buổi này giúp bạn hiểu cách **định danh thiết bị trong mạng** thông qua **địa chỉ IP, cổng (Port)** và **tên máy (Hostname)**, 
        cũng như cách làm việc với các thành phần này trong lập trình Java.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🌐 1. Khái niệm cơ bản
      </h2>

      <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
        <li>
          <strong>IP Address (Internet Protocol Address):</strong> là địa chỉ định danh duy nhất cho mỗi thiết bị trong mạng.
        </li>
        <li>
          <strong>Port:</strong> là “cổng giao tiếp” dùng để phân biệt các ứng dụng khác nhau trên cùng một thiết bị.  
          Ví dụ: HTTP – port 80, HTTPS – port 443, FTP – port 21.
        </li>
        <li>
          <strong>Hostname:</strong> là tên định danh dễ nhớ gắn với địa chỉ IP, ví dụ <code>www.google.com</code>.
        </li>
      </ul>

      <p className="text-gray-700 mb-6">
        Trong lập trình mạng, việc hiểu rõ mối liên hệ giữa **IP – Port – Hostname** 
        giúp ta xác định được chính xác nơi cần kết nối tới và cách thiết lập socket đúng cách.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🧩 2. Phân biệt IPv4 và IPv6
      </h2>

      <p className="text-gray-700 mb-4">
        Hiện nay có hai phiên bản địa chỉ IP phổ biến:
      </p>

      <table className="w-full text-left border-collapse mb-6">
        <thead>
          <tr className="bg-gray-200 text-gray-800">
            <th className="p-2 border">Đặc điểm</th>
            <th className="p-2 border">IPv4</th>
            <th className="p-2 border">IPv6</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          <tr>
            <td className="p-2 border">Độ dài</td>
            <td className="p-2 border">32-bit (4 byte)</td>
            <td className="p-2 border">128-bit (16 byte)</td>
          </tr>
          <tr>
            <td className="p-2 border">Dạng biểu diễn</td>
            <td className="p-2 border">192.168.1.1</td>
            <td className="p-2 border">2001:0db8:85a3::8a2e:0370:7334</td>
          </tr>
          <tr>
            <td className="p-2 border">Số lượng địa chỉ</td>
            <td className="p-2 border">≈ 4,3 tỷ</td>
            <td className="p-2 border">≈ 3.4 × 10³⁸</td>
          </tr>
          <tr>
            <td className="p-2 border">Tình trạng</td>
            <td className="p-2 border">Đang dần cạn kiệt</td>
            <td className="p-2 border">Đang được triển khai mở rộng</td>
          </tr>
        </tbody>
      </table>

      <p className="text-gray-700 mb-6">
        IPv6 ra đời để thay thế cho IPv4, khắc phục vấn đề cạn kiệt địa chỉ và tăng cường khả năng bảo mật, tốc độ truyền.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🧠 3. Làm việc với địa chỉ mạng trong Java
      </h2>

      <p className="text-gray-700 mb-3">
        Trong Java, lớp <code>InetAddress</code> được dùng để thao tác với địa chỉ IP và hostname.
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`import java.net.*;

public class NetworkInfo {
    public static void main(String[] args) throws Exception {
        InetAddress localHost = InetAddress.getLocalHost();
        System.out.println("Tên máy: " + localHost.getHostName());
        System.out.println("Địa chỉ IP: " + localHost.getHostAddress());

        InetAddress google = InetAddress.getByName("www.google.com");
        System.out.println("\\nThông tin Google:");
        System.out.println("Tên máy: " + google.getHostName());
        System.out.println("Địa chỉ IP: " + google.getHostAddress());
    }
}`}
      </pre>

      <p className="text-gray-700 mb-4">
        Lớp <code>InetAddress</code> giúp bạn lấy thông tin địa chỉ IP của máy tính hoặc một website cụ thể.  
        Đây là công cụ quan trọng khi cần kiểm tra kết nối hoặc xây dựng ứng dụng client-server.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚙️ 4. Demo: Lấy IP của website bất kỳ
      </h2>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Chương trình nhập tên miền và hiển thị IP
import java.net.*;
import java.util.Scanner;

public class DomainLookup {
    public static void main(String[] args) throws Exception {
        Scanner scanner = new Scanner(System.in);
        System.out.print("Nhập tên miền: ");
        String domain = scanner.nextLine();

        InetAddress address = InetAddress.getByName(domain);
        System.out.println("IP của " + domain + ": " + address.getHostAddress());
    }
}`}
      </pre>

      <p className="text-gray-700 mb-6">
        Ứng dụng trên cho phép bạn nhập tên miền (ví dụ: <code>hutech.edu.vn</code>) 
        và hiển thị địa chỉ IP tương ứng — tương tự cơ chế tra cứu DNS trong thực tế.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 5. Kết luận
      </h2>

      <p className="text-gray-700 mb-6">
        Buổi 4 giúp bạn nắm vững cách định danh các thiết bị trong mạng, 
        hiểu mối quan hệ giữa **IP – Port – Hostname**, 
        và biết cách thao tác với chúng trong Java thông qua <code>InetAddress</code>.  
        Kiến thức này là nền tảng để sang buổi 5, bạn sẽ bắt đầu **tạo socket và kết nối TCP giữa client và server.**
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
