export default function Buoi6() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi6.jpg"
        alt="Lập trình Socket UDP"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 6: Lập trình Socket UDP
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Sau khi tìm hiểu về TCP, trong buổi này chúng ta sẽ khám phá giao thức 
        <strong> UDP (User Datagram Protocol)</strong> — một giao thức **không kết nối**, 
        truyền dữ liệu nhanh nhưng không đảm bảo độ tin cậy.  
        UDP thường được sử dụng trong các ứng dụng yêu cầu tốc độ cao như: video streaming, game online, hoặc chat thời gian thực.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🧩 1. Giới thiệu về UDP
      </h2>

      <p className="text-gray-700 mb-3">
        UDP không tạo kết nối cố định giữa client và server như TCP.  
        Dữ liệu được gửi dưới dạng **Datagram**, có thể đến hoặc không đến nơi, và không theo thứ tự cố định.  
        Tuy vậy, do không cần thiết lập kết nối, **UDP nhanh và nhẹ hơn TCP rất nhiều**.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>Không đảm bảo kết nối</strong> – không có cơ chế xác nhận (ACK).</li>
        <li><strong>Không kiểm soát lỗi</strong> – dữ liệu có thể bị mất hoặc trùng lặp.</li>
        <li><strong>Truyền nhanh</strong> – không cần handshake, overhead thấp.</li>
        <li><strong>Phù hợp</strong> cho truyền thông thời gian thực.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚙️ 2. Các lớp trong Java hỗ trợ UDP
      </h2>

      <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
        <li><code>DatagramSocket</code>: dùng để gửi và nhận gói dữ liệu (Datagram).</li>
        <li><code>DatagramPacket</code>: đại diện cho một gói tin (data + địa chỉ đích).</li>
        <li><code>InetAddress</code>: biểu diễn địa chỉ IP của server hoặc client.</li>
      </ul>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Ví dụ: Gửi dữ liệu bằng UDP
import java.net.*;

public class UDPClient {
    public static void main(String[] args) throws Exception {
        DatagramSocket socket = new DatagramSocket();
        InetAddress serverAddress = InetAddress.getByName("localhost");
        String message = "Xin chào server!";
        byte[] buffer = message.getBytes();

        DatagramPacket packet = new DatagramPacket(buffer, buffer.length, serverAddress, 5000);
        socket.send(packet);
        System.out.println("Đã gửi: " + message);
        socket.close();
    }
}`}
      </pre>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Ví dụ: Nhận dữ liệu bằng UDP
import java.net.*;

public class UDPServer {
    public static void main(String[] args) throws Exception {
        DatagramSocket socket = new DatagramSocket(5000);
        byte[] buffer = new byte[1024];
        DatagramPacket packet = new DatagramPacket(buffer, buffer.length);

        System.out.println("Server đang lắng nghe tại cổng 5000...");

        while (true) {
            socket.receive(packet);
            String message = new String(packet.getData(), 0, packet.getLength());
            System.out.println("Nhận từ client: " + message);
        }
    }
}`}
      </pre>

      <p className="text-gray-700 mb-6">
        Trong ví dụ trên, client gửi dữ liệu đến địa chỉ IP và cổng cụ thể của server.  
        Server liên tục lắng nghe và hiển thị các thông điệp nhận được.  
        Cả hai bên đều sử dụng <code>DatagramSocket</code> để giao tiếp.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        💬 3. Ứng dụng: Chat đơn giản bằng UDP
      </h2>

      <p className="text-gray-700 mb-4">
        Ứng dụng chat UDP gồm 2 phần: client và server. Mỗi tin nhắn được gửi đi 
        bằng DatagramPacket, không cần giữ kết nối liên tục như TCP.
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Chat Client (UDP)
import java.net.*;
import java.util.Scanner;

public class ChatClient {
    public static void main(String[] args) throws Exception {
        DatagramSocket socket = new DatagramSocket();
        InetAddress address = InetAddress.getByName("localhost");
        Scanner scanner = new Scanner(System.in);
        System.out.println("Nhập tin nhắn (gõ 'exit' để thoát):");

        while (true) {
            String msg = scanner.nextLine();
            if (msg.equalsIgnoreCase("exit")) break;
            byte[] data = msg.getBytes();
            DatagramPacket packet = new DatagramPacket(data, data.length, address, 5000);
            socket.send(packet);
        }
        socket.close();
    }
}`}
      </pre>

      <p className="text-gray-700 mb-4">
        Ưu điểm của mô hình này là tốc độ nhanh, dễ triển khai. Tuy nhiên, nếu mạng không ổn định, 
        tin nhắn có thể bị mất hoặc đến sai thứ tự. Do đó, UDP phù hợp với ứng dụng realtime (âm thanh, video, game) 
        hơn là những ứng dụng cần độ chính xác cao.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚖️ 4. Ưu và Nhược điểm của UDP
      </h2>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>✅ **Ưu điểm:** tốc độ cao, cấu trúc đơn giản, không cần kết nối, overhead thấp.</li>
        <li>❌ **Nhược điểm:** không đảm bảo độ tin cậy, không kiểm soát lỗi, không xác định thứ tự gói tin.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 5. Kết luận
      </h2>

      <p className="text-gray-700 mb-6">
        Buổi 6 giúp bạn nắm được cách sử dụng <strong>UDP Socket</strong> để giao tiếp giữa client và server.  
        Đây là nền tảng để hiểu các kỹ thuật truyền thông nâng cao như <strong>Multicast UDP</strong> (Buổi 8), 
        cũng như là cơ sở cho các giao thức hiện đại như <strong>WebRTC</strong> và <strong>QUIC</strong>.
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
