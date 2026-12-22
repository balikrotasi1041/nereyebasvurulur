# Nereye Başvurulur — kapanış adayı (22.12.2026)
Bu dal yalnızca kapanış hazırlığıdır. Main'e birleştirme canlı dağıtımı tetikler; site sahibinin açık canlı yayın onayı olmadan birleştirilmemelidir.

## Saklananlar
- Önceki main: `15e06d5995e3c1f239f12c9362e82317dea16ea2`. Özgün Worker, tüm veri ve rehber kaynakları, eski iş akışı ve alan adı yapılandırması Git geçmişinde korunur. Bu dalda eski rehber kaynakları silinmez.
- `retired-public-paths.json`: 22 Aralık 2026'da canlı apex sitemap'inden alınan 1.327 eski içerik yolu (toplam 1.328 URL, ana sayfa hariç). Google'ın indekslediği URL sayısı değildir.
- Search Console'un 19 Aralık tarihli kapsama ve performans dışa aktarımları daha önce site sahibi tarafından saklandı. Bu depoya özel analiz dosyaları eklenmedi. Domain kaydı, DNS, Search Console mülkü ve Yandex doğrulaması korunmalı. Ana sayfada mevcut Google ve Yandex meta doğrulama etiketleri devam eder; mülk sahipliği kapanış sonrası ayrıca kontrol edilmelidir. Hiçbir kayıt/hesap silinmez.

## Kapanış davranışı
- Ana sayfa: kısa Türkçe kapanış duyurusu, 200 + noindex; kişisel veri istemez, eski rehber veya reklam göstermez.
- Eski içerikler: HTTP 410 ve noindex; başka sayfaya toplu yönlendirme yok. www mevcut 308 kanonik yönlendirmesini aynı yol ve sorguyla korur.
- robots.txt: taramaya izin (aramacıların 410'u görmesi için); eski sitemap 410; yeni bir sitemap yayınlanmaz.
- Yönetim, bilinmeyen ve tarayıcı saldırı yolları: 404; yazma yöntemleri 405. Eski veriler veya yönetim servisi sunulmaz.
- Sağlık adresi ve mevcut doğrulama anahtarı tutulur; IndexNow bildirim adımı kaldırılır. Yeni yayın bildirimleri gönderilmez. Google indeks temizliği yeniden taramada gerçekleşebilir; süre garantisi yok.

## Onaydan sonra
1. Mevcut main'in değişmediğini doğrula, PR kalite kontrolünü incele. Gerekirse kaynaktan yeni bir yedek dal/tag al.
2. Yalnız açık yayın onayı alındığında PR'ı main'e birleştir; üretim iş akışı yalnız main'de çalışabilir.
3. Dağıtımda exact SHA'lı sağlık adresini, iki hostname'i, 200/noindex ana sayfayı, 410 eski içeriği, robots/sitemap durumunu ve doğrulama meta etiketlerini test et. Eski cache sayfaları görülürse Cloudflare önbelleğini kontrollü incele, yalnız gerekirse temizle.
4. Search Console'da mevcut mülkün sahipliğini kontrol et. Artık geçerli olmayan sitemap'i mülkten kaldır; alan adı/mülk silinmesin. Dizin çıkarma durumu daha sonra ölçülebilir.
5. Eski Worker yeniden gerekirse, kapanış PR'ını revert eden ayrı bir PR hazırla; önceki main'in iş akışı ve giriş noktası geri gelir. Yeniden yayımlama da açık onay gerektirir; eski duyuruların güncelliği kontrol edilmeden tekrar sunulmamalı.
