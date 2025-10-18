export default function Buoi8() {
  return (
    <main className="max-w-4xl mx-auto p-6 bg-white/90 rounded-xl shadow-md">
      <img
        src="/images/buoi8.jpg"
        alt="Multicast UDP & Java RMI"
        className="w-full h-64 object-cover rounded-xl mb-6 shadow-md"
      />

      <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Buổi 8: Multicast UDP & Java RMI
      </h1>

      <p className="text-gray-700 mb-4 leading-relaxed">
        Ở buổi học này, chúng ta sẽ tiếp cận các khái niệm nâng cao trong lập trình mạng, 
        bao gồm <strong>Multicast UDP</strong> — kỹ thuật truyền thông nhóm trong mạng, 
        và <strong>Java RMI (Remote Method Invocation)</strong> — nền tảng cho các ứng dụng phân tán, 
        cho phép các tiến trình ở xa gọi phương thức lẫn nhau như thể đang chạy cùng trong một máy.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🧩 Phần 1: Multicast UDP
      </h2>

      <p className="text-gray-700 mb-3">
        <strong>Multicast</strong> là phương thức gửi dữ liệu từ một nguồn đến nhiều thiết bị 
        cùng lúc thông qua nhóm địa chỉ IP đặc biệt (từ <code>224.0.0.0</code> đến <code>239.255.255.255</code>).
        Nó thường được dùng trong các ứng dụng truyền thông nhóm, ví dụ như chia sẻ video, 
        họp trực tuyến, hay trò chơi nhiều người.
      </p>

      <h3 className="text-xl font-medium mt-4 mb-2 text-gray-700">Cấu trúc lập trình Multicast:</h3>
      <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
        <li>Tạo một <code>MulticastSocket</code> thay vì <code>DatagramSocket</code>.</li>
        <li>Tham gia vào nhóm multicast bằng <code>joinGroup(InetAddress group)</code>.</li>
        <li>Gửi dữ liệu đến nhóm bằng <code>send(DatagramPacket packet, SocketAddress target)</code>.</li>
        <li>Các client trong cùng nhóm sẽ nhận được dữ liệu.</li>
      </ul>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Ví dụ gửi dữ liệu multicast
InetAddress group = InetAddress.getByName("230.0.0.1");
MulticastSocket socket = new MulticastSocket(5000);
socket.joinGroup(group);

String message = "Hello multicast group!";
DatagramPacket packet = new DatagramPacket(message.getBytes(), message.length(), group, 5000);
socket.send(packet);
socket.leaveGroup(group);
socket.close();`}
      </pre>

      <p className="text-gray-700 mb-4">
        Lưu ý rằng Multicast chỉ hoạt động trong các mạng hỗ trợ giao thức này, 
        và bạn cần cấu hình firewall hoặc router để cho phép lưu lượng multicast đi qua.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        ☕ Phần 2: Java RMI (Remote Method Invocation)
      </h2>

      <p className="text-gray-700 mb-3">
        <strong>Java RMI</strong> là công nghệ cho phép các đối tượng trong JVM này 
        có thể gọi phương thức của đối tượng trong JVM khác qua mạng — tương tự như gọi hàm cục bộ.  
        Đây là nền tảng cơ bản của lập trình phân tán trong Java.
      </p>

      <h3 className="text-xl font-medium mt-4 mb-2 text-gray-700">Thành phần chính của RMI:</h3>
      <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
        <li><strong>Interface</strong>: Khai báo các phương thức có thể gọi từ xa.</li>
        <li><strong>Server</strong>: Cài đặt interface và đăng ký đối tượng lên RMI Registry.</li>
        <li><strong>Client</strong>: Tra cứu (lookup) đối tượng từ Registry và gọi phương thức.</li>
      </ul>

      <pre className="bg-gray-900 text-green-300 p-4 rounded-lg text-sm overflow-x-auto mb-6">
        {`// Interface: Hello.java
import java.rmi.Remote;
import java.rmi.RemoteException;
public interface Hello extends Remote {
    String sayHello() throws RemoteException;
}

// Server: HelloServer.java
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;
import java.rmi.server.UnicastRemoteObject;

public class HelloServer implements Hello {
    public String sayHello() { return "Xin chào từ server!"; }

    public static void main(String[] args) throws Exception {
        HelloServer obj = new HelloServer();
        Hello stub = (Hello) UnicastRemoteObject.exportObject(obj, 0);
        Registry registry = LocateRegistry.createRegistry(1099);
        registry.bind("Hello", stub);
        System.out.println("Server đã sẵn sàng...");
    }
}

// Client: HelloClient.java
import java.rmi.registry.LocateRegistry;
import java.rmi.registry.Registry;

public class HelloClient {
    public static void main(String[] args) throws Exception {
        Registry registry = LocateRegistry.getRegistry("localhost");
        Hello stub = (Hello) registry.lookup("Hello");
        System.out.println(stub.sayHello());
    }
}`}
      </pre>

      <p className="text-gray-700 mb-6">
        Khi chạy ví dụ này, client có thể gọi trực tiếp phương thức <code>sayHello()</code> 
        từ server qua mạng như thể nó là một đối tượng cục bộ.  
        Điều này giúp việc phát triển các ứng dụng phân tán trở nên dễ dàng hơn rất nhiều.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3 text-gray-800">
        🚀 Ứng dụng thực tế
      </h2>
      <ul className="list-disc list-inside text-gray-700 mb-6 space-y-1">
        <li>Phát triển hệ thống chat nhóm bằng UDP Multicast.</li>
        <li>Triển khai mô hình gọi dịch vụ từ xa (RMI) cho ứng dụng quản lý dữ liệu.</li>
        <li>Kết hợp RMI với JavaFX hoặc Spring để tạo hệ thống phân tán hiện đại.</li>
      </ul>

      <p className="text-gray-700">
        Buổi học này đánh dấu bước chuyển từ lập trình socket cơ bản sang tư duy hệ thống phân tán, 
        mở đường cho các công nghệ hiện đại như <strong>Microservices</strong> và <strong>gRPC</strong>.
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
