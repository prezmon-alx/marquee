import { Module, StandardSchemaValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { EventsModule } from './events/events.module.js';
import { HealthModule } from './health/health.module.js';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [PrismaModule, HealthModule, EventsModule],
  providers: [{ provide: APP_PIPE, useFactory: () => new StandardSchemaValidationPipe() }],
})
export class AppModule {}
