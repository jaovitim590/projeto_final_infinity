import { z } from 'zod';

export const createResourceSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(100, 'Nome deve ter no máximo 100 caracteres'),
  category: z.enum(['equipment', 'vehicle', 'security_device'], {
    message: 'Categoria inválida',
  }),
  serial_number: z.string().optional(),
  location: z.string().max(150, 'Localização deve ter no máximo 150 caracteres').optional(),
  notes: z.string().optional(),
  responsible_id: z.number().optional(),
});

export const updateResourceSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(100, 'Nome deve ter no máximo 100 caracteres'),
  category: z.enum(['equipment', 'vehicle', 'security_device'], {
    message: 'Categoria inválida',
  }),
  status: z.enum(['active', 'maintenance', 'inactive'], {
    message: 'Status inválido',
  }),
  serial_number: z.string().optional(),
  location: z.string().max(150, 'Localização deve ter no máximo 150 caracteres').optional(),
  notes: z.string().optional(),
  responsible_id: z.number().optional(),
});

export const updateResourceStatusSchema = z.object({
  status: z.enum(['active', 'maintenance', 'inactive'], {
    message: 'Status inválido',
  }),
});

export type CreateResourceFormData = z.infer<typeof createResourceSchema>;
export type UpdateResourceFormData = z.infer<typeof updateResourceSchema>;
export type UpdateResourceStatusData = z.infer<typeof updateResourceStatusSchema>;