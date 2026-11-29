import {
  GoneException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { encodeBase62 } from '../utils/base62.util.js';

@Injectable()
export class UrlService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async shorten(originalUrl: string): Promise<{
    shortCode: string;
    shortUrl: string;
  }> {
    const shortCode = await this.prisma.$transaction(async (transaction) => {
      const url = await transaction.url.create({
        data: { originalUrl },
      });
      const code = encodeBase62(url.id);

      await transaction.url.update({
        where: { id: url.id },
        data: { shortCode: code },
      });

      return code;
    });

    const port = this.configService.get('PORT', '3000');
    return {
      shortCode,
      shortUrl: `http://localhost:${port}/${shortCode}`,
    };
  }

  async findOriginalUrl(code: string): Promise<string> {
    const url = await this.prisma.url.findUnique({
      where: { shortCode: code },
    });

    if (!url) {
      throw new NotFoundException();
    }

    if (url.expiresAt && url.expiresAt <= new Date()) {
      throw new GoneException();
    }

    return url.originalUrl;
  }
}
