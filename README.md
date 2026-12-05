# Sahte Numara Üretici - SMS Onay

Form ve arayüz testleri için Türkiye, ABD, İngiltere ve Almanya biçiminde örnek telefon numaraları üreten basit bir Chrome uzantısıdır. Numara üretimi cihazınızda, çevrimdışı yapılır; üretilen numaralar gerçek bir SMS alıcısı veya doğrulama hizmeti değildir.

> **Önemli:** Üretilen numaraları aramak, SMS göndermek veya hesap doğrulamak için kullanmayın. Türkiye ve Almanya numaraları ayrılmış kurmaca numara blokları değildir; rastgele üretilen bir değer gerçek bir numarayla eşleşebilir. Yalnızca kendi test ortamınızdaki arayüz/form testlerinde kullanın.

## Özellikler

- Türkiye, ABD, İngiltere ve Almanya numara biçimleri
- İnternet bağlantısı olmadan numara üretimi
- Üretilen değeri panoya kopyalama
- Gerçek SMS onay hizmeti için [smsonayhizmeti.com](https://smsonayhizmeti.com) bağlantısı

## Geliştirme

Node.js ve pnpm kurulu olmalıdır. Komutları depodaki `smsonay-extension` klasöründe çalıştırın.

```bash
pnpm install
pnpm dev
```

Geliştirme derlemesi oluşturulduktan sonra Chrome'da `smsonay-extension/build/chrome-mv3-dev` klasörünü uzantı olarak yükleyin:

1. `chrome://extensions` adresini açın.
2. Geliştirici modunu etkinleştirin.
3. **Paketlenmemiş öğe yükle** seçeneğiyle `smsonay-extension/build/chrome-mv3-dev` klasörünü seçin.

## Üretim derlemesi

```bash
pnpm build
```

Paketlenebilir uzantı çıktısı `smsonay-extension/build/chrome-mv3-prod` altında oluşturulur. Mağazaya yükleme paketi için:

```bash
pnpm package
```

## İzinler ve gizlilik

Uzantı numaraları yerel olarak üretir ve yalnızca kullanıcı kopyalama düğmesine bastığında panoya yazar (`clipboardWrite` izni). Site bağlantısı kullanıcı tarafından açılır; numara üretmek için SMS göndermez veya telefon numarası toplamaz.

## Lisans

Bu proje [MIT Lisansı](./LICENSE) ile sunulur.
