## ER Model (Özet Şema)

Varlıklar ve ilişkiler (MVP):

- User (id, email, role)
- Team (id, name, slug)
- Tag (id, name, slug)
- Article (id, title, content, teamId, createdAt)
- Video (id, title, url, teamId, createdAt)
- Transcript (id, videoId, text)

İlişkiler:
- Team 1—N Article
- Team 1—N Video
- Video 1—1 Transcript
- Article N—M Tag (ArticleTag)
- Video N—M Tag (VideoTag)

Not: Prisma'da `createdAt/updatedAt` alanları default olarak eklenir; filtre/arama için gerekli alanlar indekslenir.













