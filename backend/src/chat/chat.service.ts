import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
@Injectable()
export class ChatService {
  constructor(private p: PrismaService) {}
  async conversation(userId: string, bookingId: string) {
    const b = await this.p.booking.findUniqueOrThrow({ where: { id: bookingId } });
    if (b.customerId !== userId && b.providerId !== userId) throw new ForbiddenException();
    return this.p.conversation.upsert({
      where: { bookingId },
      create: { bookingId },
      update: {},
      include: { messages: { where: { deletedAt: null }, orderBy: { createdAt: 'asc' } } },
    });
  }
  async history(userId: string, bookingId: string, q?: string, page = 1, limit = 30) {
    const c = await this.conversation(userId, bookingId);
    const where: any = { conversationId: c.id, deletedAt: null };
    if (q) where.body = { contains: q, mode: 'insensitive' };
    return this.p.message.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });
  }
  async send(
    userId: string,
    bookingId: string,
    body?: string,
    attachmentUrl?: string,
    attachmentType?: string,
  ) {
    const c = await this.conversation(userId, bookingId);
    if (!body && !attachmentUrl) throw new BadRequestException('Message cannot be empty');
    return this.p.message.create({
      data: { conversationId: c.id, senderId: userId, body, attachmentUrl, attachmentType },
    });
  }
  async read(userId: string, bookingId: string) {
    const c = await this.conversation(userId, bookingId);
    return this.p.message.updateMany({
      where: { conversationId: c.id, senderId: { not: userId }, readAt: null },
      data: { readAt: new Date() },
    });
  }
  async archive(userId: string, bookingId: string) {
    const c = await this.conversation(userId, bookingId);
    return this.p.conversation.update({ where: { id: c.id }, data: { archivedAt: new Date() } });
  }
  async remove(userId: string, id: string) {
    const m = await this.p.message.findUniqueOrThrow({ where: { id } });
    if (m.senderId !== userId) throw new ForbiddenException();
    return this.p.message.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
