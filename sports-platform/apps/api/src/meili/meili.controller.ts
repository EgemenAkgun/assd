import { Controller, Post } from '@nestjs/common';
import { MeiliService } from './meili.service';

@Controller('meili')
export class MeiliController {
  constructor(private readonly meili: MeiliService) {}

  @Post('index-sample')
  async indexSample() {
    return await this.meili.indexSample();
  }
}










