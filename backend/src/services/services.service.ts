import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { CategoryDto, ServiceDto } from './services.dto';

@Injectable()
export class ServicesService {
  constructor(private p: PrismaService) {}

  categories() {
    return this.p.category.findMany({
      include: { children: true },
      orderBy: { name: 'asc' },
    });
  }

  createCategory(d: CategoryDto) {
    return this.p.category.create({ data: d });
  }

  updateCategory(id: string, d: CategoryDto) {
    return this.p.category.update({
      where: { id },
      data: d,
    });
  }

  deleteCategory(id: string) {
    return this.p.category.delete({
      where: { id },
    });
  }

  list(
    q?: string,
    category?: string,
    _status = 'PUBLISHED',
    sort = 'createdAt',
    page = 1,
    limit = 20,
  ) {
    const where: any = {
      status: 'PUBLISHED',
    };

    if (category) {
      where.categoryId = category;
    }

    if (q) {
      where.OR = [
        {
          name: {
            contains: q,
            mode: 'insensitive',
          },
        },
        {
          tags: {
            has: q,
          },
        },
      ];
    }

    const orderBy = sort === 'price' ? { price: 'asc' as const } : { createdAt: 'desc' as const };

    return this.p
      .$transaction([
        this.p.service.findMany({
          where,
          include: {
            category: true,
            provider: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                avatarUrl: true,
              },
            },
          },
          orderBy,
          skip: (page - 1) * limit,
          take: limit,
        }),
        this.p.service.count({ where }),
      ])
      .then(([items, total]) => ({
        items,
        total,
        page,
        limit,
      }));
  }

  bySlug(slug: string) {
    return this.p.service
      .findFirst({
        where: {
          slug,
          status: 'PUBLISHED',
        },
        include: {
          category: true,
          provider: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              avatarUrl: true,
            },
          },
        },
      })
      .then((x) => {
        if (!x) {
          throw new NotFoundException();
        }

        return x;
      });
  }

  create(d: ServiceDto) {
    const { faqs, availability, ...rest } = d;

    return this.p.service.create({
      data: {
        ...rest,
        images: d.images ?? [],
        tags: d.tags ?? [],
        ...(faqs !== undefined ? { faqs: faqs as any } : {}),
        ...(availability !== undefined ? { availability: availability as any } : {}),
      },
    });
  }

  update(id: string, d: ServiceDto) {
    const { faqs, availability, ...rest } = d;

    return this.p.service.update({
      where: { id },
      data: {
        ...rest,
        ...(faqs !== undefined ? { faqs: faqs as any } : {}),
        ...(availability !== undefined ? { availability: availability as any } : {}),
      },
    });
  }

  delete(id: string) {
    return this.p.service.delete({
      where: { id },
    });
  }
}
