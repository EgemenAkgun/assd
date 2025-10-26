// apps/api/src/article/article.service.ts

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ArticleService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.article.findMany({
      select: {
        id: true,
        title: true,
        summary: true,
        slug: true,
        publishedAt: true,
        team: { select: { name: true, slug: true } },
        tags: { select: { tag: { select: { name: true, slug: true } } } }
      },
      orderBy: { publishedAt: 'desc' },
    });
  }

  async findOneBySlug(slug: string) {
    return this.prisma.article.findUnique({
      where: { slug },
      include: {
        team: true,
        tags: { include: { tag: true } },
      },
    });
  }
}