// apps/api/src/prisma/prisma/prisma.module.ts

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service'; 

@Global() // KRITIK: Global olarak tanimla
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // PrismaService'i diger moduller kullansin
})
export class PrismaModule {}