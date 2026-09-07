import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bridge.com' },
    update: {},
    create: {
      email: 'admin@bridge.com',
      firstName: 'Bridge',
      lastName: 'Admin',
      role: Role.ADMIN,
      password: 'hashedpassword', // in real app this would be properly hashed
    },
  });

  console.log({ admin });
  console.log('Database seeded!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
