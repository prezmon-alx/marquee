import { Test } from '@nestjs/testing';
import type { INestApplication } from '@nestjs/common';
import { afterAll, beforeAll, expect, it } from 'vitest';
import { AppModule } from '../app.module.js';
import { PrismaService } from '../prisma/prisma.service.js';

let app: INestApplication;
let url: string;
const createdIds: string[] = [];

beforeAll(async () => {
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
  app = moduleRef.createNestApplication({ logger: false });
  await app.listen(0);
  url = `${await app.getUrl()}/events`;
});

afterAll(async () => {
  await app.get(PrismaService).event.deleteMany({ where: { id: { in: createdIds } } });
  await app.close();
});

function post(body: object) {
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

it('creates an event, then reads and lists it', async () => {
  const res = await post({ title: 'Jazz night', status: 'published' });
  const event = await res.json();
  createdIds.push(event.id);

  expect(res.status).toBe(201);
  expect(event).toMatchObject({ title: 'Jazz night', status: 'draft' });
  expect(await (await fetch(`${url}/${event.id}`)).json()).toEqual(event);
  expect(await (await fetch(url)).json()).toContainEqual(event);
});

it.each([{}, { title: '   ' }])('rejects an event without a title: %j', async (body) => {
  const res = await post(body);
  expect(res.status).toBe(400);
});

it('answers 404 for an unknown event', async () => {
  const res = await fetch(`${url}/00000000-0000-7000-8000-000000000000`);
  expect(res.status).toBe(404);
});

it('answers 400 for an invalid id', async () => {
  const res = await fetch(`${url}/abc`);
  expect(res.status).toBe(400);
});
