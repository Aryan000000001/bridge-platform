import { NotificationType } from '@prisma/client';

/** Single event name every domain module emits through EventEmitter2. */
export const NOTIFICATION_EVENT = 'notification.create' as const;

export interface NotificationEventPayload {
  userId: string;
  type: NotificationType;
  /** Template-interpolation + deep-link data. Keep it JSON-serializable. */
  data: Record<string, unknown>;
  relatedEntityType?: string;
  relatedEntityId?: string;
  recipientEmail?: string;
  recipientName?: string;
}
