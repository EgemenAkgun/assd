// apps/api/src/app.module.ts

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MeiliModule } from './meili/meili.module';
import { ArticleModule } from './article/article.module'; 
import { PrismaModule } from './prisma/prisma.module'; 

@Module({
  imports: [
    PrismaModule, // Artik global ve ilk sirada!
    MeiliModule, 
    ArticleModule 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}