import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import { verifyToken } from '../utils/jwt';

let io: Server;

export const initSockets = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: '*', // For dev. Configure properly in prod.
      methods: ['GET', 'POST']
    }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication error'));
    }
    try {
      const decoded: any = verifyToken(token);
      socket.data.user = decoded;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket: Socket) => {
    console.log(`User connected to socket: ${socket.data.user.id}`);
    
    // Join a personal room for targeted notifications
    socket.join(`user_${socket.data.user.id}`);

    if (socket.data.user.role === 'ADMIN' || socket.data.user.role === 'MANAGER') {
      socket.join('managers_room');
    }

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.data.user.id}`);
    });
  });

  return io;
};

export const getIo = () => {
  if (!io) {
    throw new Error('Socket.io not initialized!');
  }
  return io;
};

// Notification helper
export const sendNotification = (userId: string, notification: any) => {
  if (io) {
    io.to(`user_${userId}`).emit('notification', notification);
  }
};
