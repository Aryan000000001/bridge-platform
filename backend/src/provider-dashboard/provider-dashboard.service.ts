import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
@Injectable()
export class ProviderDashboardService {
  constructor(private p: PrismaService) {}
  async overview(userId: string) {
    const user = await this.p.user.findUniqueOrThrow({
      where: { id: userId },
      include: { providerProfile: true },
    });
    if (user.role !== 'PROVIDER') throw new ForbiddenException('Provider role required');
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const [bookings, completed, profile] = await Promise.all([
      this.p.booking.findMany({
        where: { providerId: userId },
        include: { service: true, customer: { select: { firstName: true, lastName: true } } },
        orderBy: { scheduledAt: 'asc' },
        take: 20,
      }),
      this.p.booking.aggregate({
        where: { providerId: userId, status: 'COMPLETED', updatedAt: { gte: start } },
        _sum: { total: true },
        _count: true,
      }),
      this.p.providerProfile.findUnique({ where: { userId } }),
    ]);
    const profileCompletion = profile
      ? Math.round(
          ([
            profile.skills.length,
            profile.languages.length,
            profile.serviceAreas.length,
            user.bio ? 1 : 0,
            profile.kycDocumentUrl ? 1 : 0,
          ].filter(Boolean).length /
            5) *
            100,
        )
      : 0;
    return {
      bookings,
      analytics: {
        monthlyEarnings: Number(completed._sum.total ?? 0),
        completedJobs: completed._count,
      },
      profileCompletion,
      availability: profile?.availability ?? null,
      notifications: [],
    };
  }
}
