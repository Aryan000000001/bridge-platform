import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { Prisma } from '@prisma/client';
import { AnalyticsQueryDto } from './analytics.dto';

type TrendRow = { day: Date; bookings: bigint };
type RevenueTrendRow = { day: Date; revenue: Prisma.Decimal | null };

const percentage = (part: number, total: number) =>
  total === 0 ? 0 : Number(((part / total) * 100).toFixed(1));
const toNumber = (value: Prisma.Decimal | null | undefined) => Number(value ?? 0);

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  private range(query: AnalyticsQueryDto) {
    const end = query.to ? new Date(query.to) : new Date();
    const start = query.from ? new Date(query.from) : new Date(end.getTime() - 29 * 86_400_000);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end)
      throw new BadRequestException('Provide a valid date range.');
    if (end.getTime() - start.getTime() > 366 * 86_400_000)
      throw new BadRequestException('Date range cannot exceed 366 days.');
    start.setUTCHours(0, 0, 0, 0);
    end.setUTCHours(23, 59, 59, 999);
    return { start, end };
  }

  async overview(query: AnalyticsQueryDto) {
    const { start, end } = this.range(query);
    const dateRange = { gte: start, lte: end };
    const previousStart = new Date(start.getTime() - (end.getTime() - start.getTime() + 1));
    const previousRange = { gte: previousStart, lt: start };
    const [
      bookingStatuses,
      paidPayments,
      paymentStatuses,
      customers,
      providers,
      previousCustomers,
      previousProviders,
      totalCustomers,
      totalProviders,
      services,
      providerBookings,
      reportedReviews,
      trendRows,
      revenueTrendRows,
    ] = await Promise.all([
      this.prisma.booking.groupBy({
        by: ['status'],
        where: { createdAt: dateRange },
        _count: { _all: true },
      }),
      this.prisma.payment.aggregate({
        where: { createdAt: dateRange, status: 'PAID' },
        _sum: { amount: true, discount: true, platformFee: true },
        _count: { _all: true },
      }),
      this.prisma.payment.groupBy({
        by: ['status'],
        where: { createdAt: dateRange },
        _count: { _all: true },
        _sum: { amount: true },
      }),
      this.prisma.user.count({ where: { createdAt: dateRange, role: 'CUSTOMER' } }),
      this.prisma.user.count({ where: { createdAt: dateRange, role: 'PROVIDER' } }),
      this.prisma.user.count({ where: { createdAt: previousRange, role: 'CUSTOMER' } }),
      this.prisma.user.count({ where: { createdAt: previousRange, role: 'PROVIDER' } }),
      this.prisma.user.count({ where: { role: 'CUSTOMER' } }),
      this.prisma.user.count({ where: { role: 'PROVIDER' } }),
      this.prisma.booking.groupBy({
        by: ['serviceId'],
        where: { createdAt: dateRange },
        _count: { _all: true },
        _sum: { total: true },
        orderBy: { _count: { serviceId: 'desc' } },
        take: 8,
      }),
      this.prisma.booking.groupBy({
        by: ['providerId', 'status'],
        where: { createdAt: dateRange, providerId: { not: null } },
        _count: { _all: true },
        _sum: { total: true },
      }),
      this.prisma.review.count({ where: { createdAt: dateRange, reportedAt: { not: null } } }),
      this.prisma.$queryRaw<
        TrendRow[]
      >`SELECT date_trunc('day', "createdAt") AS day, COUNT(*)::bigint AS bookings FROM "Booking" WHERE "createdAt" >= ${start} AND "createdAt" <= ${end} GROUP BY 1 ORDER BY 1`,
      this.prisma.$queryRaw<
        RevenueTrendRow[]
      >`SELECT date_trunc('day', "createdAt") AS day, COALESCE(SUM("amount"), 0) AS revenue FROM "Payment" WHERE "status" = 'PAID' AND "createdAt" >= ${start} AND "createdAt" <= ${end} GROUP BY 1 ORDER BY 1`,
    ]);
    const statusCounts = Object.fromEntries(
      bookingStatuses.map((item) => [item.status, item._count._all]),
    );
    const paymentStatusCounts = Object.fromEntries(
      paymentStatuses.map((item) => [item.status, item._count._all]),
    );
    const totalBookings = bookingStatuses.reduce((sum, item) => sum + item._count._all, 0);
    const cancelledBookings = statusCounts.CANCELLED ?? 0;
    const activeBookings = ['CONFIRMED', 'IN_PROGRESS'].reduce(
      (sum, status) => sum + (statusCounts[status] ?? 0),
      0,
    );
    const serviceIds = services.map((item) => item.serviceId);
    const serviceDetails =
      serviceIds.length === 0
        ? []
        : await this.prisma.service.findMany({
            where: { id: { in: serviceIds } },
            select: { id: true, name: true, category: { select: { name: true } } },
          });
    const serviceById = new Map(serviceDetails.map((service) => [service.id, service]));
    const servicePerformance = services.map((item) => {
      const service = serviceById.get(item.serviceId);
      return {
        serviceId: item.serviceId,
        name: service?.name ?? 'Deleted service',
        category: service?.category.name ?? 'Uncategorized',
        bookings: item._count._all,
        revenue: toNumber(item._sum.total),
      };
    });
    const categoryPerformance = [
      ...servicePerformance.reduce((categories, service) => {
        const current = categories.get(service.category) ?? { bookings: 0, revenue: 0 };
        current.bookings += service.bookings;
        current.revenue += service.revenue;
        categories.set(service.category, current);
        return categories;
      }, new Map<string, { bookings: number; revenue: number }>()),
    ]
      .map(([name, performance]) => ({ name, ...performance }))
      .sort((left, right) => right.revenue - left.revenue);
    const providerIds = [
      ...new Set(providerBookings.flatMap((item) => (item.providerId ? [item.providerId] : []))),
    ];
    const providerDetails =
      providerIds.length === 0
        ? []
        : await this.prisma.user.findMany({
            where: { id: { in: providerIds } },
            select: {
              id: true,
              firstName: true,
              lastName: true,
              providerProfile: { select: { status: true } },
            },
          });
    const providersById = new Map(providerDetails.map((provider) => [provider.id, provider]));
    const aggregatedProviders = providerBookings.reduce((performance, item) => {
      if (!item.providerId) return performance;
      const current = performance.get(item.providerId) ?? { bookings: 0, completed: 0, revenue: 0 };
      current.bookings += item._count._all;
      current.completed += item.status === 'COMPLETED' ? item._count._all : 0;
      current.revenue += toNumber(item._sum.total);
      performance.set(item.providerId, current);
      return performance;
    }, new Map<string, { bookings: number; completed: number; revenue: number }>());
    const providerPerformance = [...aggregatedProviders]
      .map(([providerId, performance]) => {
        const provider = providersById.get(providerId);
        return {
          providerId,
          name: provider ? `${provider.firstName} ${provider.lastName}` : 'Deleted provider',
          verificationStatus: provider?.providerProfile?.status ?? 'UNKNOWN',
          ...performance,
          completionRate: percentage(performance.completed, performance.bookings),
        };
      })
      .sort((left, right) => right.revenue - left.revenue)
      .slice(0, 8);
    const labels = new Map<string, { bookings: number; revenue: number }>();
    for (let date = new Date(start); date <= end; date.setUTCDate(date.getUTCDate() + 1))
      labels.set(date.toISOString().slice(0, 10), { bookings: 0, revenue: 0 });
    trendRows.forEach((row) => {
      const point = labels.get(row.day.toISOString().slice(0, 10));
      if (point) point.bookings = Number(row.bookings);
    });
    revenueTrendRows.forEach((row) => {
      const point = labels.get(row.day.toISOString().slice(0, 10));
      if (point) point.revenue = toNumber(row.revenue);
    });
    return {
      range: { from: start.toISOString(), to: end.toISOString() },
      kpis: {
        totalBookings,
        completedBookings: statusCounts.COMPLETED ?? 0,
        activeBookings,
        pendingBookings: statusCounts.PENDING ?? 0,
        cancelledBookings,
        completionRate: percentage(statusCounts.COMPLETED ?? 0, totalBookings),
        cancellationRate: percentage(cancelledBookings, totalBookings),
        revenue: toNumber(paidPayments._sum.amount),
        paidPayments: paidPayments._count._all,
        discounts: toNumber(paidPayments._sum.discount),
        platformFees: toNumber(paidPayments._sum.platformFee),
        customers: totalCustomers,
        providers: totalProviders,
        customerGrowth: percentage(customers - previousCustomers, previousCustomers),
        providerGrowth: percentage(providers - previousProviders, previousProviders),
        disputedPayments: paymentStatusCounts.DISPUTED ?? 0,
        reportedReviews,
      },
      paymentMetrics: paymentStatuses.map((item) => ({
        status: item.status,
        count: item._count._all,
        amount: toNumber(item._sum.amount),
      })),
      bookingTrends: [...labels.entries()].map(([date, value]) => ({ date, ...value })),
      servicePerformance,
      categoryPerformance,
      providerPerformance,
    };
  }
}
