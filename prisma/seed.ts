const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.ticket.deleteMany({});
  await prisma.asset.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.consumable.deleteMany({});

  // Seed Users
  const admin = await prisma.user.create({
    data: {
      username: 'admin',
      password: 'admin_password_123', // In real app, use hashing
      fullName: 'Quản trị viên Hệ thống',
      role: 'ADMIN',
      dept: 'Phòng Vật tư',
    },
  });

  // Seed Assets
  await prisma.asset.createMany({
    data: [
      {
        code: 'ME-ICU-0001',
        name: 'Máy thở Dräger Savina 300',
        category: 'Duy trì sự sống',
        dept: 'Khoa ICU',
        status: 'Hoạt động',
        specs: 'Áp suất 0-100 mbar, Lưu lượng 0-180 L/min',
      },
      {
        code: 'ME-OR-0123',
        name: 'Monitor theo dõi bệnh nhân GE',
        category: 'Giám sát',
        dept: 'Phòng mổ',
        status: 'Bảo trì',
      },
    ],
  });

  console.log('Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
