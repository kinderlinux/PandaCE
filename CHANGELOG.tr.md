# Değişiklik Günlüğü

Bu projedeki önemli tüm değişiklikler bu dosyada belgelenecektir.

Biçim Keep a Changelog'a dayanır. Sürümleme: Anlamsal Sürümleme (MAJOR.MINOR.PATCH).

## [Yayınlanmamış]

## [2.0.0] - 2026-12-22

### Değişti
- Üst bar ve genel görünüm yeniden düzenlendi; dar pencerelerde araç yerleşimi iyileştirildi, ortak ikon dili ve tema yüzeyleri güncellendi.
- Uygulama ikonları yenilendi; Explorer, ayarlar, panel ve pencere kontrolleri aynı stile getirildi.
- Ayarlar ekranı mevcut bölümlerle uyumlu hale getirildi; kaydırma ve dar pencere düzeni düzeltildi.
- Yeni dosya şablonlarındaki tanıtım metinleri genel örneklerle değiştirildi.
- Ayarlar ve kısayollar artık `~/.pandace/settings.json` (Linux/macOS) veya `%USERPROFILE%\.pandace\settings.json` (Windows) içinde saklanıyor.

### Eklendi
- Boş editöre başlangıç eylemleri.
- Eksik terminal paneli, terminal sekmeleri ve durum çubuğu.
- Kalıcı terminal kabuk oturumu (Linux/macOS’ta PTY, Windows’ta kalıcı `cmd.exe` boru oturumu): canlı çıktı, Ctrl+C/Ctrl+D ve yeniden boyutlandırma desteği.
- Dosya kapatırken kaydedilmemiş değişiklik uyarısı.
- Otomatik kaydetme ve kaydederken satır sonu boşluklarını temizleme ayarları.

### Kaldırıldı
- Run düğmesi (Run Active File komutu Komut Paleti’nde ve `Ctrl+F5` ile duruyor).
- Sol Search ve Source Control/branch bölümleri ile kullanılmayan bağlantı kodları.

### Düzeltildi
- Explorer aç/kapat durumu.
- Sağ üst arama düğmesi arama çubuğunu açıp kapatıyor; `Ctrl+F` ve `Escape` durumunu senkron tutuyor.

## [1.9.2] - 2026-12-22

### Değişti
- Güncelleme indirme yüzdesi sağ üstte net gösteriliyor.

## [1.9.1] - 2026-12-22

### Eklendi
- Açılışta otomatik güncelleme denetimi (sağ üstte gösterge).
- Güncelleme sırasında indirme ilerlemesi.
- Ayarlar'da sol altta sürüm bilgisi.

## [1.9.0] - 2026-12-22

### Eklendi
- Sağ üst araç çubuğuna güncelleme düğmesi.

### Değişti
- Güncelleme kontrolü release asset yerine repodaki (raw) `latest.json` üzerinden yapılıyor.

## [1.8.3] - 2026-12-22

### Değişti
- Kaynak Kontrol panelindeki branch göstergesi kaldırıldı.

### Düzeltildi
- Ayarlar'da beyaz görünüp okunamayan seçim kutuları.

## [1.8.2] - 2026-12-22

### Eklendi
- GitHub Releases'a bağlı "Güncellemeleri Denetle..." eylemi (Tauri updater).
- Release workflow artık Windows/macOS/Linux için updater artifact'leri üretiyor.

## [1.8.1] - 2026-12-22

### Değişti
- Üst bar önceki haline geri alındı.

## [1.8.0] - 2026-12-22

### Değişti
- Üst bar Figma düzenine göre yeniden yapıldı (menüler, ortalı komut paleti, yerleşim/pencere kontrolleri).
- Ana arayüzden alt konsol/panel kaldırıldı.
- Yeni Dosya şablon seçimi/oluşturma akışı düzeltildi.
- Uygulama sürümü 1.8.0'a yükseltildi.

## [1.7.2] - 2026-12-22

### Değişti
- Üst menü açılır pencerelerinin kodun arkasında kalma/üst üste binme sorunu düzeltildi.
- Ana arayüzden durum çubuğu ve çalıştırma düğmesi kaldırıldı.
- Menü renkleri tema uyumlu hale getirildi.
- Uygulama sürümü 1.7.2'ye yükseltildi.

## [1.7.1] - 2026-12-22

### Değişti
- Giriş alanlarındayken klavye kısayolu davranışı düzeltildi.
- Ayarlar penceresi Figma tarzı düzene (arama, kategoriler, ayar listesi) göre yeniden tasarlandı.
- Ek temalar eklendi (GitHub Dark, One Dark, Solarized Dark) ve tema adları güncellendi.
- Terminal paneli Figma düzenine göre sadeleştirildi.
- Uygulama sürümü 1.7.1'e yükseltildi.

## [1.7.0] - 2026-12-22

### Eklendi
- Hızlı komut/dosya geçişi için Komut Paleti (Ctrl+P).
- Arama, Kaynak Kontrolü ve Çalıştırma için etkinlik çubuğu görünümleri (eklentiler hariç).
- Kenar çubuğunda Outline ve Timeline bölümleri.
- Aktif dosya yolunu gösteren breadcrumb çubuğu.
- Problems, Output, Debug Console ve Terminal sekmeli alt panel.
- Dal, imleç konumu, girinti, kodlama, satır sonu ve dil bilgisi gösteren durum çubuğu.
- Minimap anahtarı ve yazı tipi ailesi, kaydetmede biçimlendirme, otomatik kaydetme ayarları.
- Go/Run menüleri ve kenar çubuğu/panel yerleşim anahtarları.

### Değişti
- Uygulama sürümü 1.7.0'a yükseltildi.

## [1.6.0] - 2026-12-22

### Eklendi
- Ayarlar'da görsel tema kartlarıyla seçilebilen 8 renk teması (Dark, Light, Midnight, Nord, Dracula, Catppuccin, Rosé Pine, Monokai).
- Sekmeli Ayarlar penceresi bölümleri (Görünüm, Düzenleyici, Kısayol Tuşları).

### Değişti
- Daha temiz ve modern bir görünüm için arayüz renkleri ve stili yenilendi.
- Daha iyi okunabilirlik için Ayarlar penceresi daha büyük açılıyor.
- Uygulama sürümü 1.6.0'a yükseltildi.

## [1.5.0] - 2026-12-21

### Eklendi
- VS Code tarzı üst menü çubuğu (`File`, `Edit`, `Selection`, `View`), açılır menüler ve ortalanmış `Search` çubuğu.
- Canlı dosya simgesi ve şablon filtresiyle aşağı açılan Yeni Dosya menüsü.
- Görünüm, Düzenleyici seçenekleri ve kalıcı tercihler (`localStorage`) içeren Ayarlar görünümü (`Ctrl+,`).
- Ayarlar içinde VS Code varsayılanları ve tek tıkla sıfırlama içeren özelleştirilebilir Kısayol Tuşları bölümü.

### Değişti
- Sol kenar çubuğundaki Şablonlar bölümü kaldırıldı.
- Ayarlar dişli simgesi etkinlik çubuğunun en altına taşındı.
- Uygulama sürümü 1.5.0'a yükseltildi.

## [1.4.0] - 2026-12-21

### Değişti
- iced çalışma zamanı panik hatasının ardından Tauri v2 + Rust masaüstü mimarisine geri dönüldü.
- Kararlı temel olarak v1.2.0 düzenleyici arayüzü/özellikleri geri yüklendi.

## [1.3.0] - 2026-12-21

### Değişti
- PandaCE, `iced` kullanılarak saf Rust masaüstü uygulaması olarak yeniden yazıldı (Tauri/webview katmanı kaldırıldı).
- Metin/unicode arayüz kontrolleriyle VS Code benzeri yumuşak Koyu/Beyaz temalar korundu.
- Yeni dosya akışında şablonlar kenar çubuğundaki Şablonlar bölümüne taşındı.
- Uygulama sürümü 1.3.0'a yükseltildi.

## [1.2.0] - 2026-12-21

### Eklendi
- "Star PandaCE on GitHub" başlangıç metni içeren 20 biçimli kenar çubuğu Şablonlar bölümü.

### Değişti
- Tema bağımsız mask-image işleme ile arayüz simgeleri düzeltildi.
- Şablon seçici modal pencereden kenar çubuğu bölümüne taşındı.
- Uygulama sürümü 1.2.0'a yükseltildi.

### Kaldırıldı
- Alt durum çubuğu.

## [1.1.0] - 2026-12-21

### Eklendi
- 20 biçimli, başlangıç kod parçacıkları ve dosya türü simgeleri içeren Şablondan Yeni modalı.
- Çalışma dizini göstergesi ve Çalışma Dizinini Ayarla eylemi; kaydetme iletişim kutusu varsayılan olarak çalışma dizinini kullanır.
- Arayüz düğmesi simge varlıkları (512x512 PNG + SVG) ve dosya türü simgeleri (Wikimedia/Devicon).

### Değişti
- Arayüz, VS Code benzeri yumuşak Koyu/Beyaz temalarla yeniden tasarlandı.
- Metin kontrolleri SVG simge düğmeleriyle değiştirildi.
- Uygulama sürümü 1.1.0'a yükseltildi.

## [1.0.0] - 2026-05-13

### Eklendi
- İlk PandaCE MVP'si.
- Tauri + Rust masaüstü uygulama kabuğu.
- VS Code benzeri yerleşim (etkinlik çubuğu, kenar çubuğu gezgini, sekmeler, düzenleyici, durum çubuğu).
- Aç/Kapa geçişli Siyah/Beyaz temalar.
- Aç/Yeni/Kaydet/Farklı Kaydet ve klasör ağacı.
- Yaygın kod dosyaları için temel sözdizimi vurgulama.
- Bul (Ctrl+F) ve klavye kısayolları.
