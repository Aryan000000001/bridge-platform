import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@bridge/database';

const pageBounds = (page: number, limit: number) => ({
  skip: (Math.max(1, page) - 1) * limit,
  take: limit,
});

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async overview() {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 86_400_000);
    const [
      customers,
      providers,
      activeBookings,
      completedBookings,
      pendingProviders,
      payments,
      recentBookings,
    ] = await Promise.all([
      this.prisma.user.count({ where: { role: 'CUSTOMER' } }),
      this.prisma.user.count({ where: { role: 'PROVIDER' } }),
      this.prisma.booking.count({
        where: { status: { in: ['PENDING', 'CONFIRMED', 'IN_PROGRESS'] } },
      }),
      this.prisma.booking.count({ where: { status: 'COMPLETED' } }),
      this.prisma.providerProfile.count({ where: { status: 'PENDING' } }),
      this.prisma.payment.aggregate({ where: { status: 'PAID' }, _sum: { amount: true } }),
      this.prisma.booking.findMany({
        where: { createdAt: { gte: weekAgo } },
        select: { createdAt: true },
        orderBy: { createdAt: 'asc' },
      }),
    ]);
    const dailyBookings = Array.from({ length: 7 }, (_, index) => {
      const day = new Date(weekAgo);
      day.setDate(day.getDate() + index);
      const next = new Date(day);
      next.setDate(next.getDate() + 1);
      return {
        label: day.toLocaleDateString('en-IN', { weekday: 'short' }),
        value: recentBookings.filter(
          (booking) => booking.createdAt >= day && booking.createdAt < next,
        ).length,
      };
    });
    return {
      customers,
      providers,
      activeBookings,
      completedBookings,
      pendingProviders,
      revenue: Number(payments._sum.amount ?? 0),
      dailyBookings,
    };
  }

  async bookings(page: number, limit: number) {
    const [items, total] = await this.prisma.$transaction([
      this.prisma.booking.findMany({
        ...pageBounds(page, limit),
        include: {
          customer: { select: { id: true, firstName: true, lastName: true } },
          provider: { select: { id: true, firstName: true, lastName: true } },
          service: { select: { name: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.booking.count(),
    ]);
    return { items, total, page, limit };
  }

  async booking(id: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id },
      include: {
        customer: {
          select: { id: true, firstName: true, lastName: true, email: true, phone: true },
        },
        provider: {
          select: { id: true, firstName: true, lastName: true, email: true, phone: true },
        },
        service: true,
        invoice: true,
        payments: { include: { refunds: true }, orderBy: { createdAt: 'desc' } },
      },
    });
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }

  async payments(page: number, limit: number) {
    const [items, total] = await this.prisma.$transaction([
      this.prisma.payment.findMany({
        ...pageBounds(page, limit),
        include: {
          booking: { include: { service: { select: { name: true } } } },
          refunds: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.payment.count(),
    ]);
    return { items, total, page, limit };
  }

  async reviews(page: number, limit: number) {
    const [items, total] = await this.prisma.$transaction([
      this.prisma.review.findMany({ ...pageBounds(page, limit), orderBy: { createdAt: 'desc' } }),
      this.prisma.review.count(),
    ]);
    return { items, total, page, limit };
  }
}
