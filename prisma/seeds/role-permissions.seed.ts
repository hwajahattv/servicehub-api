import { PrismaClient } from '@prisma/client';

const rolePermissions = {
  'Super Administrator': '*',

  Administrator: [
    'users.create',
    'users.read',
    'users.update',
    'users.delete',

    'roles.create',
    'roles.read',
    'roles.update',
    'roles.delete',

    'permissions.create',
    'permissions.read',
    'permissions.update',
    'permissions.delete',
  ],

  'Department Manager': [
    'users.read',
    'users.update',

    'complaints.create',
    'complaints.read',
    'complaints.update',
    'complaints.assign',
    'complaints.close',

    'reports.read',
    'reports.export',
  ],

  'Complaint Officer': [
    'complaints.create',
    'complaints.read',
    'complaints.update',
    'complaints.assign',
    'complaints.close',

    'reports.read',
    'reports.export',
  ],

  Employee: ['complaints.create', 'complaints.read', 'reports.read'],
} as const;

export async function seedRolePermissions(prisma: PrismaClient) {
  console.log('Seeding role permissions...');

  for (const [roleName, permissionNames] of Object.entries(rolePermissions)) {
    const role = await prisma.role.findUnique({
      where: {
        name: roleName,
      },
    });

    if (!role) {
      throw new Error(`Role not found: ${roleName}`);
    }

    const normalizedPermissions = (
      Array.isArray(permissionNames)
        ? permissionNames.flat()
        : [permissionNames]
    ) as string[];

    // Super Administrator gets every permission.
    const permissions =
      permissionNames === '*'
        ? await prisma.permission.findMany({
            where: {
              deletedAt: null,
            },
          })
        : await prisma.permission.findMany({
            where: {
              name: {
                in: normalizedPermissions,
              },
              deletedAt: null,
            },
          });

    for (const permission of permissions) {
      await prisma.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: role.id,
            permissionId: permission.id,
          },
        },
        update: {
          deletedAt: null,
        },
        create: {
          roleId: role.id,
          permissionId: permission.id,
        },
      });
    }

    console.log(`${roleName}: ${permissions.length} permissions assigned.`);
  }

  console.log('Role permissions seeded successfully.');
}
