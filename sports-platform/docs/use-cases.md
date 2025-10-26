## Use-Case'ler (Özet)

### UC-1: Haber/Video Listeleme
Actor: Ziyaretçi/Taraftar
Flow: Ana sayfa -> içerik listesi -> detay sayfası.

### UC-2: Arama ve Filtreleme
Actor: Ziyaretçi/Taraftar
Flow: Arama kutusu -> sonuçlar -> filtreler (tarih, tür, takım, etiket) -> detay.

### UC-3: Video Transkripsiyonu
Actor: İçerik ekibi
Flow: Video yükle -> job kuyruk -> NLP servis transkripsiyon -> DB/Meilisearch indeks.

### UC-4: Anahtar Kelime Çıkarımı
Actor: Sistem
Flow: Transkript -> KeyBERT+spaCy -> etiketleri içeriğe bağla -> arama faceti.

### UC-5: Spor Verisi Görüntüleme
Actor: Ziyaretçi/Taraftar
Flow: Takım sayfası -> puan durumu/ fikstür -> cache (Redis).

### UC-6: Admin/Etiket Yönetimi
Actor: Admin/Editör
Flow: İçerikte etiket düzeltme -> reindex tetikle -> arama sonuçlarını iyileştir.













