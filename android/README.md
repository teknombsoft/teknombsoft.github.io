# TeknoMB Navi — Android kaynak projesi

Bu klasör Android Studio ile açılabilen Kotlin kaynak projesidir.

- Uygulama adı: **TeknoMB Navi**
- Paket kimliği: `com.teknombsoft.navi`
- Minimum Android: 7.0 (API 24)
- Açılış sayfası: `https://teknombsoft.github.io/navigasyon.html`
- GPS: Android çalışma zamanı konum izni ve WebView geolocation izni
- Harita, rota ve arayüz: aynı canlı web uygulamasından yüklenir.

## APK oluşturma

1. Android Studio'yu aç.
2. **Open** seçeneğiyle bu `android` klasörünü aç.
3. Gradle senkronizasyonunun tamamlanmasını bekle.
4. **Build → Build Bundle(s) / APK(s) → Build APK(s)** seç.
5. Test için telefona yalnızca kendi oluşturduğun debug APK'yı kur.

## Önemli

Bu kaynak proje henüz Android Studio'da derlenip gerçek cihazda GPS izniyle test edilmedi. APK/AAB üretildiği veya Play Store'a yüklendiği anlamına gelmez. İlk açılış için internet bağlantısı gerekir. WebView yalnızca TeknoMB alan adını uygulama içinde açar; diğer alan adlarına giden bağlantılar uygulama içinde gezinmeye kapalıdır.

## Harita servisleri

Web sürümü şu an düşük hacimli geliştirme denemesi için OpenStreetMap harita karolarını, Nominatim adres aramasını ve OSRM demo rota servisini kullanır. Bu kamuya açık servisler kesintisiz veya ticari üretim hizmeti garantisi vermez. Yaygın kullanıma açmadan önce uygun lisanslı harita sağlayıcısı ve kendi barındırılan ya da ticari rota/adres servisleri yapılandırılmalıdır. Canlı trafik verisi şu an bağlı değildir.
