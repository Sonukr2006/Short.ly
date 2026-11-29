import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { CreateUrlDto } from './dto/create-url.dto.js';
import { UrlService } from './url.service.js';

@Controller()
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  @Post('shorten')
  shorten(@Body() body: CreateUrlDto) {
    return this.urlService.shorten(body.url);
  }

  @Get(':code')
  async redirect(
    @Param('code') code: string,
    @Res() response: Response,
  ): Promise<void> {
    const originalUrl = await this.urlService.findOriginalUrl(code);
    response.redirect(302, originalUrl);
  }
}
