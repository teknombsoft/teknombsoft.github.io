# TeknoMB Navi — Android kaynak projesi

Bu klasör Android Studio ile açılabilen Kotlin kaynak projesidir.

- Uygulama adı: **TeknoMB Navi**
- Paket kimliği: `com.teknombsoft.navi`
- Minimum Android: 7.0 (API 24)
- Açılış sayfası: `https://teknombsoft.github.io/navigasyon.html`
- GPS: Android çalışma zamanı konum izni ve WebView geolocation izni
- Otomatik rota yenileme: GPS mevcut rotadan belirgin biçimde ayrıldığında yeniden rota hesaplar
- Canlı trafik: TomTom Traffic API anahtarı girildiğinde akış ve olay katmanları açılır
- Çevrimdışı harita: indirmeye izin veren harita sağlayıcısının karo paketi cihazda IndexedDB içinde saklanır
- PWA / çevrimdışı açılış: uygulama kabuğu service worker ile önbelleğe alınır
- Harita, rota ve arayüz: aynı canlı web uygulamasından yüklenir.

## APK oluşturma

1. Android Studio'yu aç.
2. **Open** seçeneğiyle bu `android` klasörünü aç.
3. Gradle senkronizasyonunun tamamlanmasını bekle.
4. **Build → Build Bundle(s) / APK(s) → Build APK(s)** seç.
5. Test için telefona yalnızca kendi oluşturduğun debug APK'yı kur.

## Önemli

Bu kaynak proje henüz Android Studio'da derlenip gerçek cihazda GPS izniyle test edilmedi. APK/AAB üretildiği veya Play Store'a yüklendiği anlamına gelmez. İlk kurulum ve uygulama kabuğunun önbelleğe alınması için internet bağlantısı gerekir; çevrimdışı harita karoları ayrıca indirilmelidir. WebView yalnızca TeknoMB alan adını uygulama içinde açar; diğer alan adlarına giden bağlantılar uygulama içinde gezinmeye kapalıdır.

## Ücretsiz servis modu

- Harita: OpenStreetMap standart karo servisi; yalnızca normal etkileşimli harita görüntüleme. Kaynak atfı gösterilir. Servis en iyi gayret esaslıdır, SLA veya kesintisiz çalışma garantisi yoktur.
- Adres arama: Nominatim / OpenStreetMap. Kamu sunucusu sınırlı kullanım içindir; uygulama aramalar arasında en az 1,1 saniye bekler. Servis yoğunlukta yavaşlayabilir veya istekleri reddedebilir.
- Türkiye adres listesi: PTT adres verisinden türetilmiş açık kaynak JSON dosyaları; il, ilçe ve mahalle/köy önerileri aşamalı yüklenir.
- Rota: OSRM ortak demo sunucusu. Paylaşımlı test altyapısıdır, SLA veya kesintisiz hizmet garantisi yoktur. Bu ücretsiz yapılandırmada yalnızca araç rotası etkinleştirilmiştir; bisiklet ve yaya profilleri uygun ücretsiz sunucu bulunana kadar kullanılamaz.
- Canlı trafik: Ücretsiz ve kullanım koşulları doğrulanmış kaynak bulunmadığı için devre dışıdır. TomTom API anahtarı ve ücretli servis entegrasyonu kaldırılmıştır.
- Hava durumu: Open-Meteo ücretsiz API ticari kullanıma açık olmadığından, TeknoMB Soft'un yayın amaçlı uygulamasında devre dışıdır. Hava, buzlanma ve yol riski verisi gösterilmez.
- Çevrimdışı harita: Yalnızca çevrimdışı indirmeye açıkça izin veren bir sağlayıcıyla kullanılabilir. OpenStreetMap standart karo sunucusundan toplu indirme yasaktır. Çevrimdışı rota grafiği bu sürümde bulunmaz.

**Önemli:** Bu sürümde uygulama kullanıcıdan veya üyelerden ödeme almaz ve Google Maps/TomTom gibi ücretli API anahtarı kullanmaz. Ücretsiz kamu servisleri değişebilir, hız sınırlaması uygulayabilir veya geçici olarak erişilemeyebilir. Bu nedenle ücretsiz servislerle kesintisiz navigasyon garantisi verilemez.
