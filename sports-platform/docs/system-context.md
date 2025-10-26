## Sistem Bağlam Diyagramı (SporTik)

Bu diyagram, sistemin ana bileşenlerini ve dış bağımlılıklarını yüksek seviyede gösterir.

```
[Kullanıcılar]
  - Taraftar / Spor takipçisi (Web)
  - Admin/Editör (Web)
  - İçerik Üretici (Web)

[Web Uygulaması]
  - Next.js 14 (App Router, TS)
  - UI: Tailwind + shadcn/ui
  - State/Data: TanStack Query, Zustand
  - Auth: NextAuth
      |
      v
[API Katmanı]
  - NestJS (REST, TS)
  - Pino + OpenTelemetry, Sentry
  - Prisma -> PostgreSQL
  - Job Enqueue: BullMQ -> Redis
      |
      |  (CRUD, Arama, Spor API, Job tetikleme)
      v
[Veri & Arama]
  - PostgreSQL (kalıcı veriler)
  - Meilisearch (full-text arama)
  - Redis (queue + cache)

[Depolama]
  - MinIO/S3 (video dosyaları)

[NLP Servisi]
  - FastAPI (Python)
  - Faster-Whisper (transkripsiyon)
  - KeyBERT + spaCy (anahtar kelime)
      ^
      | (BullMQ job: video->transkript->etiket)
      |
[Worker]
  - BullMQ tüketici (Node)

[3. Parti]
  - API-Football (puan durumu, fikstür)
```

Notlar:
- Web yalnızca API ile konuşur; API veri kaynaklarına erişir.
- NLP ve Worker asenkron çalışır; sonuçlar Meilisearch + DB’ye işlenir.
- Prod’da MinIO yerine S3 kullanılabilir.


