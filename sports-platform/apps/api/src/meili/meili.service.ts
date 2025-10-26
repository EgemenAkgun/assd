import { Injectable } from '@nestjs/common';
import { MeiliSearch } from 'meilisearch';

@Injectable()
export class MeiliService {
  private client: MeiliSearch;

  constructor() {
    this.client = new MeiliSearch({
      host: process.env.MEILI_URL || 'http://localhost:7700',
      apiKey: process.env.MEILI_MASTER_KEY || undefined,
    });
  }

  async ensureIndex(indexUid: string) {
    // Create if not exists (ignore error if exists), then return Index handle
    await this.client.createIndex(indexUid, { primaryKey: 'id' }).catch(() => undefined);
    return this.client.index(indexUid);
  }

  async indexSample() {
    const index = await this.ensureIndex('articles');
    const res = await index.addDocuments([{ id: 'sample-1', title: 'Hello Sports', content: 'Sample content' }]);
    return res;
  }
}


