---
title: "Lập trình Socket cơ bản"
date: "2025-10-18"
---

Socket là cơ chế cho phép các tiến trình trao đổi dữ liệu qua mạng.  
Trong lập trình mạng, **socket** là nền tảng cho các ứng dụng như chat, server-client, và web server.

Ví dụ tạo socket trong Python:

```python
import socket

s = socket.socket()
s.bind(("localhost", 8080))
s.listen()
print("Server đang chờ kết nối...")
