import { afterAll, expect, it } from 'vitest';
import { PrismaService } from './prisma.service.js';

const prisma = new PrismaService();

afterAll(() => prisma.$disconnect());

it('saves and reads an event', async () => {
  const { id } = await prisma.event.create({ data: { title: 'Test concert' } });
  try {
    const event = await prisma.event.findUnique({ where: { id } });
    expect(event).toMatchObject({ title: 'Test concert', status: 'draft' });
  } finally {
    await prisma.event.delete({ where: { id } });
  }
});
