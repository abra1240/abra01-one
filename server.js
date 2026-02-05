const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

// ========== 图片配置 ==========
const imageLibrary = {
  upper: {
    btn1: 'images/upper/category1/1.jpg',
    btn2: 'images/upper/category1/2.jpg',
    btn3: 'images/upper/category1/3.jpg'
  },
  lower: {
    btnA: 'images/lower/categoryA/A.jpg',
    btnB: 'images/lower/categoryA/B.jpg',
    btnC: 'images/lower/categoryA/C.jpg'
  }
};

let current = {
  upper: imageLibrary.upper.btn1,
  lower: imageLibrary.lower.btnA
};

// ========== Socket.io 连接处理 ==========
io.on('connection', (socket) => {
  console.log('新客户端连接:', socket.id);
  
  // 发送当前状态给新客户端
  socket.emit('update', current);

  // 处理选择指令
  socket.on('select', (data) => {
    if (imageLibrary[data.part]?.[data.btnId]) {
      current[data.part] = imageLibrary[data.part][data.btnId];
      io.emit('update', current);
    }
  });
});  // ← Socket.io 连接事件的闭合

// ========== 启动服务器 ==========
server.listen(3000, '0.0.0.0', () => {
  console.log('服务器已启动：http://localhost:3000');
});  // ← 这是唯一且正确的闭合括号