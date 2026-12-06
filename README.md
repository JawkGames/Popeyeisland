# Popeye Island
Phaser 4.2.1 mobil platform oyunu. Üç kıyıda dokuz liman. Yön tuşları hareket, Space zıplama, X yumruk, Esc mola. Ara bayrak yeniden doğma noktasıdır. Üçüncü, altıncı ve dokuzuncu limanda dalgıcı yenip fenere ulaş. Açılan limanlar ve sikke rekorları cihazda saklanır.

Web giriş dosyası index.html. Android uygulaması tüm varlıkları çevrimdışı sunar. Android release iş akışı yalnız elle başlatılır. GitHub Actions secrets: UPLOAD_KEYSTORE (base64 JKS), UPLOAD_STORE_PASSWORD, UPLOAD_ALIAS, UPLOAD_KEY_PASSWORD. Paket com.jawkgames.popeyeisland.

## Sesler
- assets/coin.ogg — wyzowl/sfx-kit, sounds/money/money-coin-drop.wav, CC0. Sikke toplama.
- assets/bell.ogg — wyzowl/sfx-kit, sounds/everyday-props/props-shop-bell.wav, CC0. Bayrak ve bitiş.
- Kaynak: https://github.com/wyzowl/sfx-kit . Lisans assets/SFX-LICENSE.
- Liman melodisi, zıplama ve yumruk sesleri oyun için Web Audio ile üretildi.
- Karakterler ve kıyı illüstrasyonları bu proje için çizildi. GIF dosyaları paylaşım içindir, oyun PNG karelerini kullanır.
