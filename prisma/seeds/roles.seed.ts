import { PrismaClient } from '@prisma/client';

const roles = [
  {
    name: 'Super Administrator',
    description: 'Full system access with unrestricted permissions.',
    isSystem: true,
    isActive: true,
  },
  {
    name: 'Administrator',
    description:
      'Administrative access to manage users and system configuration.',
    isSystem: true,
    isActive: true,
  },
  {
    name: 'Department Manager',
    description: 'Manages users and operations within an assigned department.',
    isSystem: true,
    isActive: true,
  },
  {
    name: 'Complaint Officer',
    description: 'Handles, assigns, investigates, and resolves complaints.',
    isSystem: true,
    isActive: true,
  },
  {
    name: 'Employee',
    description: 'Standard employee access to assigned application features.',
    isSystem: true,
    isActive: true,
  },
];

export async function seedRoles(prisma: PrismaClient) {
  console.log('Seeding roles...');

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        name: role.name,
      },
      update: {
        description: role.description,
        isSystem: role.isSystem,
        isActive: role.isActive,
        deletedAt: null,
      },
      create: role,
    });
  }

  console.log(`Seeded ${roles.length} roles.`);
}
