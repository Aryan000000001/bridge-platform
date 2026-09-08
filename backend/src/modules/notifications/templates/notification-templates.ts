import { NotificationCategory, NotificationType } from '@prisma/client';
import { baseEmailLayout } from './email-layout';
import { appConfig } from '../../../config/app.config';

const APP_URL = appConfig.appUrl;

export interface NotificationTemplate {
  category: NotificationCategory;
  title: (data: Record<string, any>) => string;
  body: (data: Record<string, any>) => string;
  deepLink: (data: Record<string, any>) => string;
  email: {
    subject: (data: Record<string, any>) => string;
    html: (data: Record<string, any>, recipientName?: string) => string;
  };
}

export const NOTIFICATION_TEMPLATES: Record<NotificationType, NotificationTemplate> = {
  BOOKING_CREATED: {
    category: NotificationCategory.BOOKING,
    title: () => 'Booking request sent',
    body: (d) => `Your booking for "${d.serviceName}" on ${d.scheduledDate} has been requested.`,
    deepLink: (d) => `/bookings/${d.bookingId}`,
    email: {
      subject: (d) => `We received your booking request — ${d.serviceName}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Your booking request for <strong>${d.serviceName}</strong> on <strong>${d.scheduledDate}</strong> has been sent to the provider. We'll let you know as soon as it's confirmed.`,
          `${APP_URL}/bookings/${d.bookingId}`,
          'View booking',
        ),
    },
  },

  BOOKING_CONFIRMED: {
    category: NotificationCategory.BOOKING,
    title: () => 'Booking confirmed',
    body: (d) =>
      `${d.providerName} confirmed your booking for "${d.serviceName}" on ${d.scheduledDate}.`,
    deepLink: (d) => `/bookings/${d.bookingId}`,
    email: {
      subject: (d) => `Confirmed: ${d.serviceName} on ${d.scheduledDate}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Good news — <strong>${d.providerName}</strong> confirmed your booking for <strong>${d.serviceName}</strong> on <strong>${d.scheduledDate}</strong>.`,
          `${APP_URL}/bookings/${d.bookingId}`,
          'View booking',
        ),
    },
  },

  BOOKING_UPDATED: {
    category: NotificationCategory.BOOKING,
    title: () => 'Booking updated',
    body: (d) => `Your booking for "${d.serviceName}" was updated: ${d.changeSummary}`,
    deepLink: (d) => `/bookings/${d.bookingId}`,
    email: {
      subject: (d) => `Update to your booking — ${d.serviceName}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Your booking for <strong>${d.serviceName}</strong> was updated: ${d.changeSummary}`,
          `${APP_URL}/bookings/${d.bookingId}`,
          'View booking',
        ),
    },
  },

  BOOKING_CANCELLED: {
    category: NotificationCategory.BOOKING,
    title: () => 'Booking cancelled',
    body: (d) =>
      `Your booking for "${d.serviceName}" on ${d.scheduledDate} was cancelled${d.reason ? ` — ${d.reason}` : ''}.`,
    deepLink: (d) => `/bookings/${d.bookingId}`,
    email: {
      subject: (d) => `Cancelled: ${d.serviceName} on ${d.scheduledDate}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Your booking for <strong>${d.serviceName}</strong> on <strong>${d.scheduledDate}</strong> was cancelled${d.reason ? ` — ${d.reason}` : ''}.`,
          `${APP_URL}/bookings/${d.bookingId}`,
          'View booking',
        ),
    },
  },

  BOOKING_REMINDER: {
    category: NotificationCategory.BOOKING,
    title: () => 'Upcoming booking reminder',
    body: (d) => `Reminder: "${d.serviceName}" is scheduled for ${d.scheduledDate}.`,
    deepLink: (d) => `/bookings/${d.bookingId}`,
    email: {
      subject: (d) => `Reminder: ${d.serviceName} on ${d.scheduledDate}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Just a reminder that <strong>${d.serviceName}</strong> is coming up on <strong>${d.scheduledDate}</strong>.`,
          `${APP_URL}/bookings/${d.bookingId}`,
          'View booking',
        ),
    },
  },

  PAYMENT_RECEIVED: {
    category: NotificationCategory.PAYMENT,
    title: () => 'Payment received',
    body: (d) =>
      `We received your payment of ${d.currency} ${d.amount} for booking #${d.bookingId}.`,
    deepLink: (d) => `/payments/${d.paymentId}`,
    email: {
      subject: (d) => `Payment received — ${d.currency} ${d.amount}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `We've received your payment of <strong>${d.currency} ${d.amount}</strong> for booking #${d.bookingId}. A receipt is attached to your account.`,
          `${APP_URL}/payments/${d.paymentId}`,
          'View receipt',
        ),
    },
  },

  PAYMENT_FAILED: {
    category: NotificationCategory.PAYMENT,
    title: () => 'Payment failed',
    body: (d) =>
      `Your payment of ${d.currency} ${d.amount} could not be processed${d.reason ? ` — ${d.reason}` : ''}.`,
    deepLink: (d) => `/payments/${d.paymentId}`,
    email: {
      subject: () => 'Payment failed — action needed',
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Your payment of <strong>${d.currency} ${d.amount}</strong> could not be processed${d.reason ? ` — ${d.reason}` : ''}. Please update your payment method to keep your booking.`,
          `${APP_URL}/payments/${d.paymentId}`,
          'Retry payment',
        ),
    },
  },

  PAYMENT_REFUNDED: {
    category: NotificationCategory.PAYMENT,
    title: () => 'Payment refunded',
    body: (d) => `${d.currency} ${d.amount} was refunded to your original payment method.`,
    deepLink: (d) => `/payments/${d.paymentId}`,
    email: {
      subject: (d) => `Refund processed — ${d.currency} ${d.amount}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `A refund of <strong>${d.currency} ${d.amount}</strong> has been issued to your original payment method. It may take a few business days to appear.`,
          `${APP_URL}/payments/${d.paymentId}`,
          'View details',
        ),
    },
  },

  REVIEW_RECEIVED: {
    category: NotificationCategory.REVIEW,
    title: () => 'New review received',
    body: (d) => `${d.raterName} left you a ${d.rating}-star review.`,
    deepLink: (d) => `/reviews/${d.reviewId}`,
    email: {
      subject: (d) => `New ${d.rating}-star review from ${d.raterName}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `<strong>${d.raterName}</strong> left you a <strong>${d.rating}-star</strong> review.`,
          `${APP_URL}/reviews/${d.reviewId}`,
          'Read review',
        ),
    },
  },

  REVIEW_RESPONSE: {
    category: NotificationCategory.REVIEW,
    title: () => 'Provider responded to your review',
    body: (d) => `${d.responderName} replied to your review.`,
    deepLink: (d) => `/reviews/${d.reviewId}`,
    email: {
      subject: (d) => `${d.responderName} responded to your review`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `<strong>${d.responderName}</strong> replied to your review.`,
          `${APP_URL}/reviews/${d.reviewId}`,
          'Read reply',
        ),
    },
  },

  CHAT_MESSAGE: {
    category: NotificationCategory.CHAT,
    title: (d) => `New message from ${d.senderName}`,
    body: (d) => d.preview,
    deepLink: (d) => `/chats/${d.chatId}`,
    email: {
      subject: (d) => `New message from ${d.senderName}`,
      html: (d, name) =>
        baseEmailLayout(
          name,
          `<strong>${d.senderName}</strong>: ${d.preview}`,
          `${APP_URL}/chats/${d.chatId}`,
          'Reply',
        ),
    },
  },

  PROVIDER_APPROVED: {
    category: NotificationCategory.PROVIDER,
    title: () => "You're approved!",
    body: () =>
      'Your provider application has been approved. You can now start accepting bookings.',
    deepLink: () => '/provider/dashboard',
    email: {
      subject: () => 'Your BRidge provider application was approved',
      html: (_d, name) =>
        baseEmailLayout(
          name,
          `Great news — your provider application has been <strong>approved</strong>. You can start accepting bookings right away.`,
          `${APP_URL}/provider/dashboard`,
          'Go to dashboard',
        ),
    },
  },

  PROVIDER_REJECTED: {
    category: NotificationCategory.PROVIDER,
    title: () => 'Application update',
    body: (d) => `Your provider application was not approved${d.reason ? ` — ${d.reason}` : ''}.`,
    deepLink: () => '/provider/application',
    email: {
      subject: () => 'Update on your BRidge provider application',
      html: (d, name) =>
        baseEmailLayout(
          name,
          `Your provider application was not approved at this time${d.reason ? `: ${d.reason}` : '.'} You're welcome to update your details and re-apply.`,
          `${APP_URL}/provider/application`,
          'View application',
        ),
    },
  },

  SYSTEM_ANNOUNCEMENT: {
    category: NotificationCategory.SYSTEM,
    title: (d) => d.title,
    body: (d) => d.message,
    deepLink: (d) => d.link ?? '/notifications',
    email: {
      subject: (d) => d.title,
      html: (d, name) =>
        baseEmailLayout(
          name,
          d.message,
          d.link ? `${APP_URL}${d.link}` : undefined,
          d.link ? 'Learn more' : undefined,
        ),
    },
  },
};

/** Maps a category to its NotificationPreference field names. */
export function preferenceKeys(category: NotificationCategory): { inApp: string; email: string } {
  const base = category.toLowerCase();
  return { inApp: `${base}InApp`, email: `${base}Email` };
}
