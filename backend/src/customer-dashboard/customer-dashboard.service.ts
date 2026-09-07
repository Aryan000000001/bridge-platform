import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
@Injectable()
export class CustomerDashboardService {
  constructor(private p: PrismaService) {}
  async overview(userId: string) {
    const user = await this.p.user.findUniqueOrThrow({
      where: { id: userId },
      include: { addresses: true },
    });
    if (user.role !== 'CUSTOMER') throw new ForbiddenException('Customer role required');
    const [upcoming, active, history, invoices] = await Promise.all([
      this.p.booking.findMany({
        where: { customerId: userId, status: { in: ['PENDING', 'CONFIRMED'] } },
        include: {
          service: true,
          provider: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        },
        orderBy: { scheduledAt: 'asc' },
        take: 10,
      }),
      this.p.booking.findMany({
        where: { customerId: userId, status: 'IN_PROGRESS' },
        include: {
          service: true,
          provider: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        },
        orderBy: { updatedAt: 'desc' },
        take: 10,
      }),
      this.p.booking.findMany({
        where: { customerId: userId, status: { in: ['COMPLETED', 'CANCELLED'] } },
        include: { service: true, invoice: true },
        orderBy: { updatedAt: 'desc' },
        take: 20,
      }),
      this.p.invoice.findMany({
        where: { booking: { customerId: userId } },
        include: { booking: { include: { service: true } } },
        orderBy: { createdAt: 'desc' },
        take: 20,
      }),
    ]);
    return {
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        avatarUrl: user.avatarUrl,
      },
      upcoming,
      active,
      history,
      invoices,
      addresses: user.addresses,
      notifications: [],
    };
  }
}
