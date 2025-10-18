export default function Buoi5() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi5.jpg"
        alt="Lập trình Socket TCP"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 5: Lập trình Socket TCP
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Trong buổi học này, bạn sẽ tìm hiểu cách xây dựng ứng dụng **Client – Server** 
        sử dụng giao thức <strong>TCP (Transmission Control Protocol)</strong>.  
        Đây là giao thức đảm bảo độ tin cậy cao trong truyền dữ liệu giữa hai thiết bị mạng, 
        là nền tảng của hầu hết các ứng dụng Internet hiện nay như web, email, và SSH.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚙️ 1. Giới thiệu về giao thức TCP
      </h2>

      <p className="text-gray-700 mb-3">
        TCP là giao thức hướng kết nối (connection-oriented).  
        Trước khi gửi dữ liệu, client và server cần thiết lập kết nối qua cơ chế **3-way handshake**:
      </p>

      <ol className="list-decimal list-inside text-gray-700 mb-6 space-y-1">
        <li>Client gửi yêu cầu kết nối (gói SYN) đến server.</li>
        <li>Server phản hồi bằng gói SYN-ACK (chấp nhận kết nối).</li>
        <li>Client gửi lại gói ACK để xác nhận hoàn tất kết nối.</li>
      </ol>

      <p className="text-gray-700 mb-4">
        Sau khi handshake xong, cả hai bên có thể **gửi và nhận dữ liệu tuần tự, đảm bảo không mất mát hoặc trùng lặp**.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🔌 2. Các lớp trong Java hỗ trợ TCP
      </h2>

      <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
        <li><code>ServerSocket</code>: Dùng để lắng nghe kết nối từ client.</li>
        <li><code>Socket</code>: Dùng cho việc gửi/nhận dữ liệu giữa client và server.</li>
        <li><code>InputStream</code> và <code>OutputStream</code>: Đọc và ghi dữ liệu qua socket.</li>
      </ul>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Server TCP đơn giản
import java.io.*;
import java.net.*;

public class TCPServer {
    public static void main(String[] args) throws Exception {
        ServerSocket serverSocket = new ServerSocket(5000);
        System.out.println("Server đang lắng nghe tại cổng 5000...");

        Socket socket = serverSocket.accept();
        System.out.println("Client đã kết nối!");

        BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
        PrintWriter out = new PrintWriter(socket.getOutputStream(), true);

        String message = in.readLine();
        System.out.println("Client gửi: " + message);
        out.println("Server nhận: " + message);

        socket.close();
        serverSocket.close();
    }
}`}
      </pre>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Client TCP đơn giản
import java.io.*;
import java.net.*;

public class TCPClient {
    public static void main(String[] args) throws Exception {
        Socket socket = new Socket("localhost", 5000);

        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
        BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));

        System.out.print("Nhập tin nhắn gửi server: ");
        String msg = input.readLine();
        out.println(msg);

        String response = in.readLine();
        System.out.println("Phản hồi từ server: " + response);

        socket.close();
    }
}`}
      </pre>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        💬 3. Ứng dụng thực tế: Chat TCP cơ bản
      </h2>

      <p className="text-gray-700 mb-4">
        Dựa trên ví dụ trên, bạn có thể mở rộng thành ứng dụng chat hai chiều.  
        Mỗi client kết nối với server qua socket, có thể gửi và nhận tin nhắn theo luồng.
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Server chat (đa luồng)
import java.io.*;
import java.net.*;

public class ChatServer {
    public static void main(String[] args) throws Exception {
        ServerSocket serverSocket = new ServerSocket(5000);
        System.out.println("Server chat đang lắng nghe...");

        while (true) {
            Socket client = serverSocket.accept();
            System.out.println("Client mới: " + client);
            new ClientHandler(client).start();
        }
    }
}

class ClientHandler extends Thread {
    private Socket socket;
    private BufferedReader in;
    private PrintWriter out;

    public ClientHandler(Socket socket) throws IOException {
        this.socket = socket;
        in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
        out = new PrintWriter(socket.getOutputStream(), true);
    }

    public void run() {
        try {
            String message;
            while ((message = in.readLine()) != null) {
                System.out.println("Client: " + message);
                out.println("Server: " + message.toUpperCase());
            }
        } catch (IOException e) {
            System.out.println("Client ngắt kết nối.");
        }
    }
}`}
      </pre>

      <p className="text-gray-700 mb-4">
        Ứng dụng chat sử dụng TCP đảm bảo tất cả tin nhắn đến đúng thứ tự và không bị mất, 
        nhưng tốc độ có thể chậm hơn UDP do cần xác nhận (ACK) cho từng gói dữ liệu.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ⚖️ 4. So sánh TCP và UDP
      </h2>

      <table className="w-full text-left border-collapse mb-6">
        <thead>
          <tr className="bg-gray-200 text-gray-800">
            <th className="p-2 border">Đặc điểm</th>
            <th className="p-2 border">TCP</th>
            <th className="p-2 border">UDP</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          <tr>
            <td className="p-2 border">Loại kết nối</td>
            <td className="p-2 border">Hướng kết nối</td>
            <td className="p-2 border">Không kết nối</td>
          </tr>
          <tr>
            <td className="p-2 border">Độ tin cậy</td>
            <td className="p-2 border">Cao (đảm bảo dữ liệu)</td>
            <td className="p-2 border">Thấp (có thể mất gói)</td>
          </tr>
          <tr>
            <td className="p-2 border">Tốc độ</td>
            <td className="p-2 border">Chậm hơn (do kiểm tra lỗi)</td>
            <td className="p-2 border">Nhanh hơn</td>
          </tr>
          <tr>
            <td className="p-2 border">Ứng dụng</td>
            <td className="p-2 border">Web, Email, FTP, SSH</td>
            <td className="p-2 border">Game, Chat, Video Streaming</td>
          </tr>
        </tbody>
      </table>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 5. Kết luận
      </h2>

      <p className="text-gray-700 mb-6">
        Buổi 5 giúp bạn hiểu rõ cơ chế hoạt động của **TCP Socket** — 
        nền tảng cho hầu hết các giao thức mạng phổ biến hiện nay.  
        Sau khi nắm vững TCP, bạn có thể tiếp tục tìm hiểu **UDP Socket (Buổi 6)** 
        để thấy sự khác biệt giữa hai mô hình “đảm bảo” và “phi kết nối”.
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
