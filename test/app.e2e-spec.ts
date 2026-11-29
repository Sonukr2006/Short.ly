import {
  INestApplication,
  RequestMethod,
  ValidationPipe,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('URL flow (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api', {
      exclude: [{ path: ':code', method: RequestMethod.GET }],
    });
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  it('creates a short URL and redirects to the original URL', async () => {
    const originalUrl = 'https://example.com/core-flow';
    const response = await request(app.getHttpServer())
      .post('/api/shorten')
      .send({ url: originalUrl })
      .expect(201);

    const { shortCode, shortUrl } = response.body as {
      shortCode: string;
      shortUrl: string;
    };

    expect(shortCode).toBeTruthy();
    expect(shortUrl).toBe(
      `http://localhost:${process.env.PORT ?? '3000'}/${shortCode}`,
    );

    return request(app.getHttpServer())
      .get(`/${shortCode}`)
      .expect(302)
      .expect('Location', originalUrl);
  });

  afterEach(async () => {
    await app.close();
  });
});
