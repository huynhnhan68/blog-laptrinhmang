export default function Buoi7() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi7.jpg"
        alt="Đa tuyến và Xử lý đồng thời"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 7: Đa tuyến và Xử lý đồng thời
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Trong lập trình mạng, khi nhiều client cùng kết nối, **server cần xử lý đồng thời nhiều yêu cầu**. 
        Nếu chỉ dùng 1 luồng (single thread), server sẽ bị “nghẽn” khi chờ dữ liệu từ client khác.  
        Vì vậy, việc hiểu và sử dụng **đa tuyến (multithreading)** là cực kỳ quan trọng để xây dựng server hiệu quả.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        🧠 Khái niệm về Đa tuyến
      </h2>
      <p className="text-gray-700 mb-4">
        <strong>Thread</strong> là đơn vị thực thi độc lập trong chương trình.  
        Khi một ứng dụng có nhiều thread, các luồng này có thể chạy **đồng thời** trên nhiều nhân CPU, 
        giúp tận dụng tài nguyên và cải thiện tốc độ xử lý.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>Single-threaded:</strong> Toàn bộ chương trình chạy trong 1 luồng duy nhất.</li>
        <li><strong>Multi-threaded:</strong> Nhiều luồng chạy song song, chia sẻ tài nguyên (bộ nhớ, socket,...).</li>
        <li>Mỗi client được phục vụ bởi một luồng riêng biệt.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        ⚙️ Cách tạo luồng trong Java
      </h2>
      <p className="text-gray-700 mb-3">
        Trong Java, có 2 cách chính để tạo luồng:
      </p>

      <ol className="list-decimal list-inside text-gray-700 mb-6 space-y-1">
        <li>Kế thừa lớp <code>Thread</code> và ghi đè phương thức <code>run()</code>.</li>
        <li>Triển khai interface <code>Runnable</code> và truyền đối tượng vào Thread.</li>
      </ol>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Cách 1: Kế thừa Thread
class MyThread extends Thread {
    public void run() {
        System.out.println("Luồng đang chạy: " + Thread.currentThread().getName());
    }
}

public class Demo {
    public static void main(String[] args) {
        MyThread t1 = new MyThread();
        t1.start(); // Khởi động luồng
    }
}`}

        {`

// Cách 2: Dùng Runnable
class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Luồng đang chạy: " + Thread.currentThread().getName());
    }
}

public class Demo2 {
    public static void main(String[] args) {
        Thread t1 = new Thread(new MyRunnable());
        t1.start();
    }
}`}
      </pre>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        💻 Ứng dụng trong lập trình mạng
      </h2>
      <p className="text-gray-700 mb-4">
        Trong ứng dụng mạng, server thường dùng **đa luồng** để xử lý nhiều client cùng lúc.  
        Mỗi khi có một client kết nối, server sẽ tạo ra một luồng riêng để xử lý client đó, 
        trong khi server chính tiếp tục lắng nghe kết nối mới.
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Multi-threaded TCP Server
import java.io.*;
import java.net.*;

public class MultiThreadServer {
    public static void main(String[] args) throws Exception {
        ServerSocket serverSocket = new ServerSocket(5000);
        System.out.println("Server đang lắng nghe tại cổng 5000...");

        while (true) {
            Socket clientSocket = serverSocket.accept();
            System.out.println("Client kết nối: " + clientSocket);
            new ClientHandler(clientSocket).start();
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
                out.println("Server nhận: " + message);
            }
        } catch (IOException e) {
            System.out.println("Client ngắt kết nối.");
        }
    }
}`}
      </pre>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        💬 Ứng dụng thực tế: Chat Server nhiều người dùng
      </h2>

      <p className="text-gray-700 mb-4">
        Mô hình chat server sử dụng đa luồng cho phép nhiều người dùng kết nối và trao đổi tin nhắn cùng lúc.  
        Mỗi client được một luồng riêng đảm nhận việc nhận/gửi tin nhắn, đồng thời các luồng khác có thể hoạt động song song.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>Server: tạo luồng riêng cho từng người dùng, xử lý đồng thời.</li>
        <li>Client: gửi và nhận tin bằng socket TCP.</li>
        <li>Các luồng client có thể giao tiếp qua server trung gian.</li>
      </ul>

      <p className="text-gray-700 mb-4">
        Đây chính là nền tảng của các ứng dụng chat, game online, hoặc dịch vụ realtime như <strong>WebSocket</strong> và <strong>SignalR</strong>.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 Kết luận
      </h2>
      <p className="text-gray-700 mb-6">
        Buổi 7 giúp bạn hiểu cách **tối ưu server bằng đa luồng**, mở rộng kiến thức từ xử lý tuần tự sang song song.
        Đây là bước chuẩn bị quan trọng trước khi học về **Multicast UDP và Java RMI (Buổi 8)** — 
        nơi chúng ta khai thác lập trình phân tán và giao tiếp giữa nhiều hệ thống.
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
