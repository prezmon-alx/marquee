import { Body, Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { createEventSchema, type CreateEvent } from './create-event.schema.js';
import { EventsService } from './events.service.js';

@Controller('events')
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Post()
  create(@Body({ schema: createEventSchema }) body: CreateEvent) {
    return this.events.create(body);
  }

  @Get()
  list() {
    return this.events.list();
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.events.get(id);
  }
}
