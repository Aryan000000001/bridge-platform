import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { CreateReviewDto, UpdateReviewDto } from './reviews.dto';
@Injectable()
export class ReviewsService {
  constructor(private p: PrismaService) {}
  async create(userId: string, d: CreateReviewDto) {
    const b = await this.p.booking.findFirst({
      where: { id: d.bookingId, customerId: userId, status: 'COMPLETED' },
      include: { customer: true },
    });
    if (!b?.providerId)
      throw new BadRequestException('Only completed, assigned bookings can be reviewed');
    if (!b.customer.emailVerified) throw new ForbiddenException('Verified customers only');
    return this.p.review.create({
      data: {
        bookingId: b.id,
        customerId: userId,
        providerId: b.providerId,
        serviceId: b.serviceId,
        rating: d.rating,
        body: d.body,
        photos: d.photos ?? [],
      },
    });
  }
  async update(userId: string, id: string, d: UpdateReviewDto) {
    const r = await this.p.review.findUnique({ where: { id } });
    if (!r || r.customerId !== userId) throw new ForbiddenException();
    if (Date.now() - r.createdAt.getTime() > 7 * 86400000)
      throw new BadRequestException('Review edit period has expired');
    return this.p.review.update({ where: { id }, data: { ...d, editedAt: new Date() } });
  }
  async remove(userId: string, id: string) {
    const r = await this.p.review.findUnique({ where: { id } });
    if (!r || r.customerId !== userId) throw new ForbiddenException();
    return this.p.review.delete({ where: { id } });
  }
  async list(providerId: string, page = 1, limit = 20) {
    const where = { providerId, removedAt: null, reportedAt: null };
    const [items, total, summary] = await this.p.$transaction([
      this.p.review.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.p.review.count({ where }),
      this.p.review.aggregate({ where, _avg: { rating: true } }),
    ]);
    return { items, total, page, limit, averageRating: summary._avg.rating ?? null };
  }
  async report(userId: string, id: string) {
    const r = await this.p.review.findUnique({ where: { id } });
    if (!r || r.customerId === userId) throw new ForbiddenException();
    return this.p.review.update({ where: { id }, data: { reportedAt: new Date() } });
  }
  async respond(userId: string, id: string, response: string) {
    const r = await this.p.review.findUnique({ where: { id } });
    if (!r || r.providerId !== userId) throw new ForbiddenException();
    return this.p.review.update({ where: { id }, data: { providerResponse: response } });
  }
  async helpful(userId: string, id: string) {
    return this.p.reviewHelpful.upsert({
      where: { reviewId_userId: { reviewId: id, userId } },
      create: { reviewId: id, userId },
      update: {},
    });
  }
}
