import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { Prisma, Role } from '@prisma/client';
import { AddressDto, AdminUserDto, ProviderProfileDto, UpdateProfileDto } from './users.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  me(id: string) {
    return this.prisma.user.findUniqueOrThrow({
      where: { id },
      include: {
        addresses: true,
        providerProfile: true,
      },
    });
  }

  update(id: string, dto: UpdateProfileDto) {
    return this.prisma.user.update({
      where: { id },
      data: dto,
    });
  }

  async addAddress(userId: string, dto: AddressDto) {
    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    return this.prisma.address.create({
      data: {
        ...dto,
        userId,
      },
    });
  }

  async updateAddress(userId: string, id: string, dto: AddressDto) {
    const address = await this.prisma.address.findFirst({
      where: { id, userId },
    });

    if (!address) {
      throw new NotFoundException();
    }

    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    return this.prisma.address.update({
      where: { id },
      data: dto,
    });
  }

  async deleteAddress(userId: string, id: string) {
    const address = await this.prisma.address.findFirst({
      where: { id, userId },
    });

    if (!address) {
      throw new NotFoundException();
    }

    await this.prisma.address.delete({
      where: { id },
    });
  }

  async providerProfile(userId: string, dto: ProviderProfileDto) {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
    });

    if (user.role !== Role.PROVIDER) {
      throw new ForbiddenException('Provider role required');
    }

    const { bio, availability, ...profile } = dto;

    await this.prisma.user.update({
      where: { id: userId },
      data: { bio },
    });

    const profileData = {
      ...profile,
      ...(availability !== undefined
        ? {
            availability: availability as Prisma.InputJsonValue,
          }
        : {}),
    };

    return this.prisma.providerProfile.upsert({
      where: { userId },
      create: {
        userId,
        skills: [],
        certifications: [],
        portfolioUrls: [],
        languages: [],
        serviceAreas: [],
        ...profileData,
      },
      update: profileData,
    });
  }

  async publicProvider(id: string) {
    const profile = await this.prisma.providerProfile.findFirst({
      where: {
        userId: id,
        status: 'APPROVED',
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            avatarUrl: true,
            bio: true,
          },
        },
      },
    });

    if (!profile) {
      throw new NotFoundException();
    }

    return profile;
  }

  async uploadAvatar(id: string, url: string) {
    return this.prisma.user.update({
      where: { id },
      data: { avatarUrl: url },
    });
  }

  async removeAccount(id: string) {
    await this.prisma.user.delete({
      where: { id },
    });
  }

  async list(query: string | undefined, page = 1, limit = 20) {
    const where = query
      ? {
          OR: [
            {
              email: {
                contains: query,
                mode: 'insensitive' as const,
              },
            },
            {
              firstName: {
                contains: query,
                mode: 'insensitive' as const,
              },
            },
            {
              lastName: {
                contains: query,
                mode: 'insensitive' as const,
              },
            },
          ],
        }
      : {};

    const [items, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          providerProfile: true,
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
    };
  }

  async adminUpdate(id: string, dto: AdminUserDto) {
    const { role, suspended, providerStatus, rejectionReason } = dto;

    if (role) {
      await this.prisma.user.update({
        where: { id },
        data: { role: role as Role },
      });
    }

    if (suspended !== undefined) {
      await this.prisma.user.update({
        where: { id },
        data: {
          suspendedAt: suspended ? new Date() : null,
        },
      });
    }

    if (providerStatus) {
      await this.prisma.providerProfile.update({
        where: { userId: id },
        data: {
          status: providerStatus,
          rejectionReason,
        },
      });
    }

    return this.me(id);
  }
}
