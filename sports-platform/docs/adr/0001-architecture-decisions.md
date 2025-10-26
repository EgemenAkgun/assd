## ADR 0001 — SporTik Mimari Kararlar

Tarih: 2025-10-06

### Statü
Accepted

### Bağlam
Proje; web (Next.js), API (NestJS), arama (Meilisearch), kuyruk (BullMQ), veri tabanı (PostgreSQL), depolama (MinIO/S3) ve NLP servisi (FastAPI) bileşenlerinden oluşan bir spor içerik platformudur. Monorepo ile geliştirilir (Turborepo, pnpm workspaces).

### Kararlar
1. Monorepo yapısı: `apps/web`, `apps/api`, `apps/worker`, `services/nlp`, ortak paketler `packages/*`.
2. Web: Next.js 14 (App Router), TS; UI: Tailwind + shadcn/ui; durum: TanStack Query, Zustand.
3. API: NestJS (REST), Prisma ORM ile PostgreSQL.
4. Arama: Meilisearch — başlık ve transkript alanları, facet/filters.
5. Kuyruk: BullMQ + Redis — transkripsiyon ve anahtar kelime çıkarımı iş akışları.
6. NLP Servisi: FastAPI (Python), Faster‑Whisper ve KeyBERT + spaCy.
7. Depolama: MinIO (dev) / S3 (prod) — video dosyaları ve varlıklar.
8. Gözlemleme: Pino + OpenTelemetry (API), Sentry (web+api).
9. CI/CD: Docker/Compose (dev), GitHub Actions (lint/build/test), prod konteyner imajları.

### Gerekçeler
- Ekip TypeScript ağırlıklı; NextJS + NestJS üretken ve yaygın ekosistem.
- Meilisearch kolay kurulum ve hızlı arama; facet/filters desteği güçlü.
- Asenkron NLP işleri için BullMQ; Redis ile basit ve güvenilir.
- FastAPI, Python NLP kütüphaneleriyle doğal entegrasyon sunar.

### Sonuçlar
- Servisler net sınırlarla ayrıldı; yerel geliştirme Compose ile tek komutla çalışır.
- Ek operasyonel yük: Meilisearch ve NLP servisi bakımı.
- Gelecekte skaler ihtiyaçlarda servislerin bağımsız ölçeklenmesi mümkün.

### İlgili Belgeler
- `docs/vision-scope.md`
- `docs/system-context.md`
- `docs/backlog.md`


