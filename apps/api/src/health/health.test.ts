import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';

let app: INestApplication;
let url: string;

beforeAll(async () => {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  app = moduleRef.createNestApplication({ logger: false });
  await app.listen(0);
  url = await app.getUrl();
});

afterAll(() => app.close());

it('GET /health/live answers ok', async () => {
  const res = await fetch(`${url}/health/live`);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ status: 'ok' });
});

it('GET /health/ready answers ok when the database is up', async () => {
  const res = await fetch(`${url}/health/ready`);
  expect(res.status).toBe(200);
});
