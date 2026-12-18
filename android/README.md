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

## Harita servisleri

Web sürümü şu an düşük hacimli geliştirme denemesi için OpenStreetMap harita karolarını, Nominatim adres aramasını ve OSRM demo rota servisini kullanır. Bu kamuya açık servisler kesintisiz veya ticari üretim hizmeti garantisi vermez. Yaygın kullanıma açmadan önce uygun lisanslı harita sağlayıcısı ve kendi barındırılan ya da ticari rota/adres servisleri yapılandırılmalıdır. Canlı trafik katmanı, kullanıcı kendi TomTom API anahtarını ekleyip açtığında bağlanır.

## Canlı trafik kurulumu
1. TomTom hesabı açıp Traffic API erişimi için API anahtarı edin.
2. Web uygulamasında Gelişmiş ayarlar bölümüne anahtarı girip kaydet.
3. Harita üzerinde Canlı trafiği aç seçeneğini kullan.
4. Anahtarı TomTom panelinde alan adı kısıtlamasıyla koru; tarayıcıda kullanılan anahtar gizli değildir.

## Çevrimdışı harita kurulumu
1. Çevrimdışı indirmeye açıkça izin veren bir harita karo sağlayıcısı seç.
2. XYZ karo URL şablonunu gir; sağlayıcının lisansını doğrula ve onay kutusunu işaretle.
3. Haritada istediğin alanı göster, yakınlaştırma seviyelerini seç ve indir.
4. İndirilen haritayı kullan seçeneğiyle çevrimdışı katmana geç. Yalnızca indirilen alan çevrimdışı görünür.

**Önemli:** OpenStreetMap standart `tile.openstreetmap.org` karo sunucusu toplu indirme ve çevrimdışı ön indirmeye izin vermez. Uygulama bu alan adını indirme sırasında engeller. Rota hesaplama ve adres arama internet ister; çevrimdışı rota grafiği bu sürümde bulunmaz.
