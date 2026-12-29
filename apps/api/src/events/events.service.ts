import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateEvent } from './create-event.schema.js';

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  create(data: CreateEvent) {
    return this.prisma.event.create({ data });
  }

  list() {
    return this.prisma.event.findMany({ orderBy: { createdAt: 'desc' }, take: 50 });
  }

  async get(id: string) {
    const event = await this.prisma.event.findUnique({ where: { id } });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }
}
