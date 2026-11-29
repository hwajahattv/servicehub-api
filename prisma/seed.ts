import { PrismaClient } from '@prisma/client';
import { runSeeds } from './seeds';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seed...');

  await runSeeds(prisma);

  console.log('Database seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Database seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
