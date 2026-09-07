import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { NotificationEventPayload, NOTIFICATION_EVENT } from './events/notification.events';
import { NOTIFICATION_TEMPLATES } from './templates/notification-templates';
import { EMAIL_PROVIDER, EmailProvider } from './email/email-provider.interface';

@Injectable()
export class NotificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly events: EventEmitter2,
    @Inject(EMAIL_PROVIDER) private readonly emailProvider: EmailProvider,
  ) {}

  @OnEvent(NOTIFICATION_EVENT)
  async handleNotificationEvent(payload: NotificationEventPayload): Promise<void> {
    const template = NOTIFICATION_TEMPLATES[payload.type];
    if (!template) return;

    const notification = await this.prisma.notification.create({
      data: {
        userId: payload.userId,
        type: payload.type,
        category: template.category,
        title: template.title(payload.data),
        body: template.body(payload.data),
        deepLink: template.deepLink(payload.data),
        relatedEntityType: payload.relatedEntityType,
        relatedEntityId: payload.relatedEntityId,
      },
    });

    const preference = await this.prisma.notificationPreference.findUnique({
      where: { userId: payload.userId },
    });

    const emailEnabled =
      preference?.[`${template.category.toLowerCase()}Email` as keyof typeof preference] ?? true;

    if (emailEnabled && payload.recipientEmail) {
      await this.emailProvider.send({
        to: payload.recipientEmail,
        subject: template.email.subject(payload.data),
        html: template.email.html(payload.data, payload.recipientName),
      });
    }

    this.events.emit('notification.created', notification);
  }

  async list(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const [items, total, unread] = await Promise.all([
      this.prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.notification.count({
        where: { userId },
      }),
      this.prisma.notification.count({
        where: {
          userId,
          readAt: null,
        },
      }),
    ]);

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      unread,
    };
  }

  async markRead(userId: string, notificationId: string) {
    const notification = await this.prisma.notification.findFirst({
      where: {
        id: notificationId,
        userId,
      },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { readAt: new Date() },
    });
  }

  async markAllRead(userId: string) {
    const result = await this.prisma.notification.updateMany({
      where: {
        userId,
        readAt: null,
      },
      data: {
        readAt: new Date(),
      },
    });

    return {
      updated: result.count,
    };
  }
}
