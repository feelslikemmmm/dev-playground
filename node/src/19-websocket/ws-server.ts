import { createServer } from 'node:http';
import { WebSocketServer, WebSocket } from 'ws';

const server = createServer();
const wss = new WebSocketServer({ server });

// 방(room)별로 소켓을 묶어서 브로드캐스트
const rooms = new Map<string, Set<WebSocket>>();

wss.on('connection', (socket, req) => {
  const room = new URL(req.url ?? '/', 'http://localhost').searchParams.get('room') ?? 'lobby';
  if (!rooms.has(room)) rooms.set(room, new Set());
  rooms.get(room)!.add(socket);

  socket.on('message', (data) => {
    rooms.get(room)!.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) client.send(data.toString());
    });
  });

  socket.on('close', () => rooms.get(room)!.delete(socket));
});

server.listen(4001, () => console.log('ws://localhost:4001?room=cafe'));
