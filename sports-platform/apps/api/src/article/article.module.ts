// apps/api/src/article/article.module.ts

import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { PrismaService } from '../prisma/prisma.service'; // Artik PrismaService'i global yapmistik, ama ArticleService'e baglamak icin hala buraya provider olarak eklememiz gerekiyor.

@Module({
  controllers: [ArticleController], // <-- CONTROLLER BURADA OLMALI
  providers: [ArticleService, PrismaService], // <-- SERVICE VE PRISMA BURADA OLMALI
})
export class ArticleModule {}