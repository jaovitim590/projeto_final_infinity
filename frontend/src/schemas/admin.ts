import { z } from 'zod';

export const updateUserRoleSchema = z.object({
  role: z.enum(['employed', 'manager', 'security_admin'], {
    message: 'Role inválida',
  }),
});

export type UpdateUserRoleData = z.infer<typeof updateUserRoleSchema>;