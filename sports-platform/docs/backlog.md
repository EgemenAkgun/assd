## Başlangıç Backlog'u (Epikler ve Ögeler)

### EPIC: Monorepo & Altyapı
- Turborepo yapılandırmasını tamamla (cache, pipeline) — P1
- Docker Compose servisleri için env örnekleri ekle — P1
- GitHub Actions: lint/build iş akışı — P2

### EPIC: Veri Modeli & ORM
- Prisma şemasını oluştur (Article, Video, Team, Tag, Transcript, User) — P1
- Migrasyon ve seed script'leri ekle — P1
- DB indekslerini planla (arama ve filtreler için) — P2

### EPIC: API (NestJS)
- Articles CRUD + Swagger dokümantasyonu — P1
- Videos CRUD + upload endpoint stub — P1
- Teams & Tags ilişki uçları — P2
- Search proxy endpoint (Meilisearch) — P2

### EPIC: Web (Next.js)
- Ana sayfa listeleme (Article/Video) — P1
- İçerik detay sayfası — P1
- Arama sayfası + filtreler (stub) — P2
- Takım sayfası `/teams/[slug]` — P2

### EPIC: Arama (Meilisearch)
- Article/Video başlık indeksleme — P1
- Transkript alanı ile genişletme — P2
- Facet/filters (team, tag, type, date) — P2

### EPIC: NLP & Worker
- Worker kurulumu (BullMQ) ve temel job akışı — P1
- NLP servisi (FastAPI) ve transkripsiyon endpoint'i — P1
- Anahtar kelime çıkarımı ve DB'ye yazma — P2

### EPIC: Spor API Entegrasyonu
- API-Football client ve rate limit/caching — P2
- Puan durumu & fikstür UI bileşenleri — P2

### EPIC: Gözlemlenebilirlik & Güvenlik
- Pino + OTel entegrasyonu (API) — P2
- Sentry (web+api) — P2
- Rate limiting (API) — P2

Öncelik Tanımı: P1 (yüksek), P2 (orta)


