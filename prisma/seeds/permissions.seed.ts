import { PrismaClient } from '@prisma/client';

const permissions = [
  // Users
  {
    resource: 'users',
    action: 'create',
    name: 'users.create',
    description: 'Create users.',
  },
  {
    resource: 'users',
    action: 'read',
    name: 'users.read',
    description: 'View users.',
  },
  {
    resource: 'users',
    action: 'update',
    name: 'users.update',
    description: 'Update users.',
  },
  {
    resource: 'users',
    action: 'delete',
    name: 'users.delete',
    description: 'Delete users.',
  },

  // Roles
  {
    resource: 'roles',
    action: 'create',
    name: 'roles.create',
    description: 'Create roles.',
  },
  {
    resource: 'roles',
    action: 'read',
    name: 'roles.read',
    description: 'View roles.',
  },
  {
    resource: 'roles',
    action: 'update',
    name: 'roles.update',
    description: 'Update roles.',
  },
  {
    resource: 'roles',
    action: 'delete',
    name: 'roles.delete',
    description: 'Delete roles.',
  },

  // Permissions
  {
    resource: 'permissions',
    action: 'create',
    name: 'permissions.create',
    description: 'Create permissions.',
  },
  {
    resource: 'permissions',
    action: 'read',
    name: 'permissions.read',
    description: 'View permissions.',
  },
  {
    resource: 'permissions',
    action: 'update',
    name: 'permissions.update',
    description: 'Update permissions.',
  },
  {
    resource: 'permissions',
    action: 'delete',
    name: 'permissions.delete',
    description: 'Delete permissions.',
  },

  // Complaints
  {
    resource: 'complaints',
    action: 'create',
    name: 'complaints.create',
    description: 'Create complaints.',
  },
  {
    resource: 'complaints',
    action: 'read',
    name: 'complaints.read',
    description: 'View complaints.',
  },
  {
    resource: 'complaints',
    action: 'update',
    name: 'complaints.update',
    description: 'Update complaints.',
  },
  {
    resource: 'complaints',
    action: 'assign',
    name: 'complaints.assign',
    description: 'Assign complaints.',
  },
  {
    resource: 'complaints',
    action: 'close',
    name: 'complaints.close',
    description: 'Close complaints.',
  },

  // Reports
  {
    resource: 'reports',
    action: 'read',
    name: 'reports.read',
    description: 'View reports.',
  },
  {
    resource: 'reports',
    action: 'export',
    name: 'reports.export',
    description: 'Export reports.',
  },
];

export async function seedPermissions(prisma: PrismaClient) {
  console.log('Seeding permissions...');

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: {
        name: permission.name,
      },
      update: {
        resource: permission.resource,
        action: permission.action,
        description: permission.description,
        isSystem: true,
        deletedAt: null,
      },
      create: {
        ...permission,
        isSystem: true,
      },
    });
  }

  console.log(`Seeded ${permissions.length} permissions.`);
}
