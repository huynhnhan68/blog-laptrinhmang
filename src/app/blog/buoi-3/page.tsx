export default function Buoi3() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi3.jpg"
        alt="Quản lý luồng nhập xuất"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 3: Quản lý các luồng nhập xuất (I/O Streams)
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Trong lập trình mạng, mọi hoạt động gửi – nhận dữ liệu đều dựa trên **luồng (Stream)**.  
        Luồng giúp ứng dụng có thể **đọc và ghi dữ liệu** từ nhiều nguồn: file, bàn phím, hoặc mạng.  
        Buổi này bạn sẽ tìm hiểu các loại luồng trong Java, cơ chế **blocking / non-blocking I/O**, 
        và cách sử dụng chúng hiệu quả khi lập trình mạng.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        📘 1. Khái niệm về Luồng (Stream)
      </h2>

      <p className="text-gray-700 mb-4">
        <strong>Stream</strong> là một dòng dữ liệu liên tục được truyền từ nguồn đến đích.  
        Có hai loại chính:
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>InputStream:</strong> đọc dữ liệu từ nguồn (file, network,...).</li>
        <li><strong>OutputStream:</strong> ghi dữ liệu ra đích (file, network,...).</li>
      </ul>

      <p className="text-gray-700 mb-4">
        Trong lập trình socket, mỗi kết nối TCP sẽ tạo ra **2 luồng**:  
        – Một luồng đọc dữ liệu (input stream).  
        – Một luồng ghi dữ liệu (output stream).  
        Nhờ đó, client và server có thể trao đổi thông tin qua mạng.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        💡 2. Ví dụ cơ bản về InputStream và OutputStream
      </h2>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`import java.io.*;

public class FileIOExample {
    public static void main(String[] args) {
        try {
            // Ghi dữ liệu vào file
            FileOutputStream fos = new FileOutputStream("output.txt");
            String data = "Xin chào lập trình mạng!";
            fos.write(data.getBytes());
            fos.close();

            // Đọc dữ liệu từ file
            FileInputStream fis = new FileInputStream("output.txt");
            int ch;
            while ((ch = fis.read()) != -1) {
                System.out.print((char) ch);
            }
            fis.close();
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`}
      </pre>

      <p className="text-gray-700 mb-4">
        Chương trình trên minh họa việc **ghi chuỗi vào file** và **đọc lại nội dung đó** bằng hai luồng: 
        <code>FileOutputStream</code> và <code>FileInputStream</code>.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3 text-gray-800">
        ⚙️ 3. Cơ chế Blocking và Non-blocking I/O
      </h2>

      <p className="text-gray-700 mb-4">
        Khi đọc dữ liệu từ luồng, chương trình có thể bị **chặn (blocking)** cho đến khi dữ liệu sẵn sàng.  
        Ví dụ, khi server chờ client gửi dữ liệu, lệnh <code>read()</code> sẽ “đứng yên” cho đến khi có dữ liệu đến.
      </p>

      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li><strong>Blocking I/O:</strong> luồng bị chặn trong khi chờ dữ liệu.</li>
        <li><strong>Non-blocking I/O:</strong> luồng có thể tiếp tục làm việc khác, không cần chờ dữ liệu đến.</li>
      </ul>

      <p className="text-gray-700 mb-4">
        Trong Java, blocking là mặc định, còn non-blocking thường được triển khai bằng 
        <code>java.nio</code> (New Input/Output) – hỗ trợ xử lý bất đồng bộ.
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Ví dụ non-blocking với NIO
import java.io.*;
import java.nio.*;
import java.nio.channels.*;
import java.nio.charset.*;

public class NIOExample {
    public static void main(String[] args) throws IOException {
        FileInputStream fis = new FileInputStream("output.txt");
        FileChannel channel = fis.getChannel();
        ByteBuffer buffer = ByteBuffer.allocate(48);
        Charset charset = Charset.forName("UTF-8");

        while (channel.read(buffer) != -1) {
            buffer.flip();
            System.out.print(charset.decode(buffer));
            buffer.clear();
        }
        fis.close();
    }
}`}
      </pre>

      <p className="text-gray-700 mb-4">
        NIO giúp xử lý luồng nhanh hơn, tiết kiệm tài nguyên và rất hữu ích khi làm việc với **server có nhiều client cùng lúc** (như chat server, game,...).
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🌍 4. Ứng dụng luồng trong lập trình mạng
      </h2>

      <p className="text-gray-700 mb-3">
        Khi xây dựng chương trình client-server bằng socket, 
        bạn sẽ sử dụng <code>InputStream</code> và <code>OutputStream</code> để truyền dữ liệu qua mạng:
      </p>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Giao tiếp socket đơn giản
import java.io.*;
import java.net.*;

public class SimpleServer {
    public static void main(String[] args) throws Exception {
        ServerSocket server = new ServerSocket(5000);
        System.out.println("Server đang chờ client...");
        Socket socket = server.accept();

        BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
        PrintWriter out = new PrintWriter(socket.getOutputStream(), true);

        String message = in.readLine();
        System.out.println("Nhận từ client: " + message);
        out.println("Server nhận: " + message);
        
        socket.close();
        server.close();
    }
}`}
      </pre>

      <p className="text-gray-700 mb-6">
        Như bạn thấy, khi client gửi tin nhắn, server đọc qua <code>InputStream</code> và phản hồi lại bằng <code>OutputStream</code>.  
        Đây chính là nguyên tắc cơ bản mà tất cả các buổi lập trình socket sau này sẽ kế thừa.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 5. Kết luận
      </h2>

      <p className="text-gray-700 mb-6">
        Buổi 3 giúp bạn hiểu cách dữ liệu di chuyển qua các luồng I/O, 
        sự khác biệt giữa **blocking** và **non-blocking**, 
        và cách đọc/ghi dữ liệu hiệu quả trong Java.  
        Đây là nền tảng để bạn bắt đầu lập trình socket ở **Buổi 4 và 5**, 
        nơi ta áp dụng I/O vào thực tế mạng máy tính.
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
