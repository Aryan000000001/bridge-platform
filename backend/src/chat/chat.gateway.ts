import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ChatService } from './chat.service';
import { appConfig } from '../config/app.config';
@WebSocketGateway({
  cors: { origin: appConfig.allowedOrigins, credentials: true },
})
export class ChatGateway {
  @WebSocketServer() server!: Server;
  constructor(
    private jwt: JwtService,
    private chat: ChatService,
  ) {}
  async handleConnection(socket: Socket) {
    try {
      socket.data.user = await this.jwt.verifyAsync(socket.handshake.auth?.token);
      this.server.emit('presence:update', { userId: socket.data.user.sub, online: true });
    } catch {
      socket.disconnect();
    }
  }
  handleDisconnect(socket: Socket) {
    if (socket.data.user)
      this.server.emit('presence:update', { userId: socket.data.user.sub, online: false });
  }
  @SubscribeMessage('conversation:join') async join(
    @ConnectedSocket() s: Socket,
    @MessageBody() d: { bookingId: string },
  ) {
    await this.chat.conversation(s.data.user.sub, d.bookingId);
    s.join(`booking:${d.bookingId}`);
  }
  @SubscribeMessage('typing') async typing(
    @ConnectedSocket() s: Socket,
    @MessageBody() d: { bookingId: string; typing: boolean },
  ) {
    await this.chat.conversation(s.data.user.sub, d.bookingId);
    s.to(`booking:${d.bookingId}`).emit('typing', { userId: s.data.user.sub, typing: d.typing });
  }
  @SubscribeMessage('message:read') async read(
    @ConnectedSocket() s: Socket,
    @MessageBody() d: { bookingId: string },
  ) {
    await this.chat.read(s.data.user.sub, d.bookingId);
    this.server.to(`booking:${d.bookingId}`).emit('message:read', { userId: s.data.user.sub });
  }
  @SubscribeMessage('message:send') async send(
    @ConnectedSocket() s: Socket,
    @MessageBody()
    d: { bookingId: string; body?: string; attachmentUrl?: string; attachmentType?: string },
  ) {
    const message = await this.chat.send(
      s.data.user.sub,
      d.bookingId,
      d.body,
      d.attachmentUrl,
      d.attachmentType,
    );
    this.server.to(`booking:${d.bookingId}`).emit('message:new', message);
    return message;
  }
}
