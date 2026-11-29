import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { UrlController } from './url.controller.js';
import { UrlService } from './url.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [UrlController],
  providers: [UrlService],
})
export class UrlModule {}
