// apps/api/src/article/article.controller.ts

import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { ArticleService } from './article.service';

@Controller('articles') 
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Get()
  async findAll() {
    return this.articleService.findAll();
  }

  @Get(':slug')
  async findOne(@Param('slug') slug: string) {
    const article = await this.articleService.findOneBySlug(slug);
    
    if (!article) {
        throw new NotFoundException(`Article with slug "${slug}" not found`);
    }

    const formattedArticle = {
        ...article,
        tags: (article.tags as any[]).map((at: any) => at.tag), 
    };

    return formattedArticle;
  }
}