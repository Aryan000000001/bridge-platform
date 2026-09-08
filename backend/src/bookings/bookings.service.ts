import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { CreateBookingDto } from './bookings.dto';
const active = ['PENDING', 'CONFIRMED', 'IN_PROGRESS'];
@Injectable()
export class BookingsService {
  constructor(private p: PrismaService) {}
  async create(customerId: string, d: CreateBookingDto) {
    const service = await this.p.service.findFirst({
      where: { id: d.serviceId, status: 'PUBLISHED' },
    });
    if (!service) throw new NotFoundException('Service not found');
    const providerId = d.providerId ?? service.providerId;
    if (providerId) {
      const provider = await this.p.user.findFirst({
        where: {
          id: providerId,
          role: 'PROVIDER',
          providerProfile: { is: { status: 'APPROVED' } },
        },
        select: { id: true },
      });
      if (!provider) throw new BadRequestException('Select an approved provider');
      if (service.providerId && service.providerId !== providerId)
        throw new BadRequestException('This service is not offered by the selected provider');
    }
    if (d.addressId) {
      const address = await this.p.address.findFirst({
        where: { id: d.addressId, userId: customerId },
      });
      if (!address) throw new BadRequestException('Select one of your saved addresses');
    }
    const scheduledAt = new Date(d.scheduledAt);
    if (Number.isNaN(+scheduledAt) || scheduledAt <= new Date())
      throw new BadRequestException('Choose a future time slot');
    const total = Number(service.price);
    return this.p.$transaction(async (tx) => {
      if (providerId) {
        const start = new Date(scheduledAt.getTime() - service.durationMinutes * 60_000);
        const end = new Date(scheduledAt.getTime() + service.durationMinutes * 60_000);
        const conflict = await tx.booking.findFirst({
          where: { providerId, status: { in: active }, scheduledAt: { gte: start, lte: end } },
        });
        if (conflict)
          throw new BadRequestException('This provider is no longer available for that slot');
      }
      const booking = await tx.booking.create({
        data: {
          customerId,
          providerId,
          serviceId: service.id,
          scheduledAt,
          durationMinutes: service.durationMinutes,
          addressId: d.addressId,
          notes: d.notes,
          couponCode: d.couponCode,
          total,
          discount: 0,
        },
      });
      return booking;
    });
  }
  list(userId: string, role: string, page = 1, limit = 20) {
    const where = role === 'PROVIDER' ? { providerId: userId } : { customerId: userId };
    return this.p.booking.findMany({
      where,
      include: { service: true, invoice: true },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    });
  }
  async updateStatus(id: string, userId: string, role: string, status: string) {
    const b = await this.p.booking.findUnique({ where: { id } });
    if (!b) throw new NotFoundException();
    if (
      (role === 'PROVIDER' && b.providerId !== userId) ||
      (role === 'CUSTOMER' && b.customerId !== userId)
    )
      throw new ForbiddenException();
    if (status === 'CANCELLED') {
      if (!['PENDING', 'CONFIRMED'].includes(b.status))
        throw new BadRequestException('This booking can no longer be cancelled');
      return this.p.booking.update({ where: { id }, data: { status, cancelledAt: new Date() } });
    }
    if (role !== 'PROVIDER') throw new ForbiddenException();
    const transitions: Record<string, string[]> = {
      PENDING: ['CONFIRMED'],
      CONFIRMED: ['IN_PROGRESS'],
      IN_PROGRESS: ['COMPLETED'],
    };
    if (!transitions[b.status]?.includes(status))
      throw new BadRequestException('Invalid booking status transition');
    const updated = await this.p.booking.update({ where: { id }, data: { status } });
    if (status === 'COMPLETED')
      await this.p.invoice.upsert({
        where: { bookingId: id },
        create: { bookingId: id, number: `INV-${Date.now()}`, amount: b.total },
        update: {},
      });
    return updated;
  }
  async reschedule(id: string, userId: string, scheduledAt: string) {
    const b = await this.p.booking.findUnique({ where: { id } });
    if (!b || b.customerId !== userId) throw new ForbiddenException();
    if (active.includes(b.status) === false)
      throw new BadRequestException('This booking cannot be rescheduled');
    return this.p.booking.update({
      where: { id },
      data: { scheduledAt: new Date(scheduledAt), status: 'PENDING' },
    });
  }
}
