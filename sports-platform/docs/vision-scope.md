## SporTik — Vision & Scope (Hafta-1)

### 1) Problem Tanımı
- Spor gündemi dağınık kanallarda; taraftarlar güvenilir ve hızlı içerik bulmakta zorlanıyor.
- Video içerikler metinsel arama ile keşfedilemiyor; transkript ve etiket eksikliği arama deneyimini zayıflatıyor.
- Takım odaklı takip ve kişisel ilgi alanlarına göre filtreleme yetersiz.
- Bitirme projesi için: araştırma (NLP destekli arama, transkripsiyon) ve mühendislik (ölçeklenebilir mimari, CI/CD) odakları aynı projede.

### 2) Hedef Kullanıcılar (Personalar)
- Taraftar: Takımına dair haber/video, fikstür ve puan durumu, hızlı erişim.
- Spor takipçisi: Genel gündem, trend içerikler, derlenmiş akış.
- Video içerik üreticisi/ekip: Video yükleme, otomatik transkript/etiket, kolay yayınlama.
- Admin/Editör: İçerik yönetimi, etiket ve kalite kontrol, sistem sağlığı ve ölçümler.

### 3) Değer Önerisi
- Tek noktadan spor gündemi: haber + video aynı platformda.
- Akıllı arama: başlık + transkript içinde hızlı, isabetli arama; highlight/snippet.
- Takım ve etiket filtresiyle kişiselleştirilmiş akış.
- Akademik katkı: transkripsiyon ve anahtar kelime çıkarımıyla ölçülebilir NLP bileşenleri.

### 4) Başarı Metrikleri (KPI’lar)
- Erişim
  - LCP p95: ≤ 2.5s (staging), ≤ 2.0s (final)
  - Arama TTFB p95: ≤ 300ms (staging), ≤ 200ms (final)
- Etkileşim
  - Arama sonuç CTR: ≥ %25 (staging), ≥ %35 (final)
  - Oturum başına görüntülenen içerik: ≥ 3 (staging), ≥ 4 (final)
  - Video tamamlanma oranı: ≥ %30 (staging), ≥ %40 (final)
- İçerik Kalitesi (NLP)
  - Anahtar kelime isabeti P@10: ≥ %60 (staging), ≥ %70 (final)
  - Transkripsiyon WER: CPU ≤ %25, GPU ≤ %20
- Güvenilirlik
  - API hata oranı (5xx): ≤ %0.5 (staging), ≤ %0.2 (final)
  - Meilisearch indeks gecikmesi p95 ≤ 10s
- Teslim/Mühendislik
  - CI başarı oranı ≥ %90; kritik akışlarda e2e kapsamı ≥ %80
- Kullanılabilirlik/UX
  - Lighthouse performans ≥ 85 (staging), ≥ 90 (final); CLS ≤ 0.1

### 5) Kapsam (In/Out) — MVP
- In-Scope (MVP)
  - İçerik: Haber ve video listesi/detayı; takım sayfaları (slug)
  - Arama: Başlık + transkript, highlight; tarih/içerik türü/takım/etiket filtreleri
  - NLP hattı: Faster-Whisper ile transkripsiyon; KeyBERT+spaCy ile anahtar kelime
  - Spor verisi: API-Football (RapidAPI) ile puan durumu & fikstür; Redis cache
  - Yönetim: Basit admin görünümü (etiket kontrolü, reindex tetiklemesi)
  - Gözlemleme: Sentry/OTel, health-check
  - Güvenlik: Rate limiting, CORS, güvenli başlıklar
- Out-of-Scope (MVP sonrası)
  - Gerçek zamanlı sohbet/yorum; push bildirimleri ve e-posta bültenleri
  - Gelişmiş kişisel öneri sistemi; çoklu dil desteği

### 6) Gereksinimler (Fonksiyonel)
- Haber/Video CRUD; takım/etiket ilişkileri; SEO dostu URL’ler
- Arama API: full-text + filtreler; snippet ve sıralama
- Transkripsiyon kuyruğu: yükleme → job → transkript → indeks
- Spor verisi senkronizasyonu: cron + oran sınırlama + cache
- Admin eylemleri: reindex, etiket düzeltme, job yeniden deneme

### 7) Gereksinimler (Fonksiyonel Olmayan)
- Performans: LCP ≤ 2.5s; API p95 ≤ 300ms; arama p95 ≤ 200–300ms
- Ölçeklenebilirlik: servisler konteynerize; veri bileşenleri ayrı yönetilir
- Güvenlik: rate limit, kimlik doğrulama; .env/secret yönetimi
- Erişilebilirlik: klavye gezinme, kontrast, alternatif metinler
- Gözlemlenebilirlik: istek süresi, hata oranı, job kuyruğu metrikleri

### 8) Varsayımlar
- GPU opsiyonel; CPU süreleri kabul edilebilir ve raporlanır
- Demo içerikleri telif açısından örnek/veri setiyle sınırlı
- API-Football kotası cache ile yeterli

### 9) Riskler ve Önlemler
- Uzun transkripsiyon süreleri: daha kısa klipler, küçük model, GPU opsiyonu
- Arama kalitesi: stopword/lemma, eşanlamlılar, manuel etiket denetimi
- Spor API kısıtları: agresif cache, graceful degrade; oran limitlerine uyum
- Zaman planı: haftalık demo, KPI takibi; kapsam kaymasını kontrol

### 10) Kabul Kriterleri (Hafta‑1)
- Problem, personas, değer önerisi ve KPI’lar dokümante edildi
- In/Out scope ve F/NF gereksinimler yazıldı
- Riskler, varsayımlar ve kabul kriterleri net
- Wireframe referansları ve teknoloji seçimi belirtildi

### 11) Wireframe Referansı
- Ana sayfa, içerik detayı, arama, takım sayfası, admin (proje planı görselleri)

### 12) Mimari & Teknoloji Özeti
- Web: Next.js 14 (TS), Tailwind, shadcn/ui, TanStack Query, Zustand
- API: NestJS (TS, REST), Pino, Prisma→Postgres
- Arama: Meilisearch
- Kuyruk: BullMQ + Redis
- Depolama: MinIO/S3
- NLP Servisi: FastAPI + Faster‑Whisper, KeyBERT + spaCy
- CI/CD: Docker/Compose, GitHub Actions
- Gözlemleme: Sentry + OpenTelemetry

### 13) KPI Ölçüm Planı (özet)
| Metrik | Kaynak | Sıklık | Hedef |
|---|---|---|---|
| LCP p95 | Lighthouse/CrUX (staging) | haftalık | ≤ 2.5s |
| Arama TTFB p95 | API + Meilisearch metrikleri | haftalık | ≤ 300ms |
| CTR | Web eventleri (Next.js) | haftalık | ≥ %25 |
| P@10 | Manuel örneklem | iki haftada bir | ≥ %60 |
| WER | NLP örneklem | iki haftada bir | CPU ≤ %25 |
| 5xx oranı | API logları/Sentry | haftalık | ≤ %0.5 |


