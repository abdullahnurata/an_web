# Windows'ta çalıştırma (Antigravity)

abdullahnurata.com sitesinin Next.js projesini bir Windows bilgisayarda Antigravity ile açıp
çalıştırmak için adımlar.

## 1. Node.js'i kurun (bir kez)

1. https://nodejs.org adresinden **LTS** sürümünün Windows Installer'ını (.msi) indirin ve
   varsayılan ayarlarla kurun. Sürüm en az 20.9 olmalı; 24 LTS önerilir.
2. Kurulumdan sonra Antigravity açıksa kapatıp yeniden açın.

## 2. Zip'i açın

1. `abdullahnurata-site-2026-11-27.zip` dosyasına sağ tıklayın → **Tümünü ayıkla**.
2. Kısa bir klasör seçin, örneğin `C:\Projeler`. Masaüstü veya OneDrive altındaki klasörler
   kurulumu yavaşlatabilir ya da dosyaları kilitleyebilir.
3. Proje klasörü şu olur: `C:\Projeler\Abdullah NURATA` (içinde `package.json` olan klasör).

## 3. Antigravity'de açın

1. **File → Open Folder** ile `Abdullah NURATA` klasörünü açın.
2. **Terminal → New Terminal** ile bir terminal açın.

## 4. Çalıştırın

Terminalde sırayla:

```powershell
npm install
npm run dev
```

Tarayıcıda **http://localhost:3000** adresini açın. Kodda yapılan değişiklikler sayfaya
anında yansır. Durdurmak için terminalde `Ctrl + C` tuşlarına basın.

Yayındaki hali denemek için:

```powershell
npm run build
npm start
```

## 5. Sık karşılaşılan durumlar

| Durum | Çözüm |
| --- | --- |
| "running scripts is disabled on this system" / `npm.ps1 cannot be loaded` | Bir kez çalıştırın: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, sonra terminali yeniden açın. |
| `node` veya `npm` tanınmıyor | Node.js kurulduktan sonra Antigravity'yi yeniden başlatın. |
| 3000 portu dolu | `npm run dev -- -p 3001` ile başlatıp http://localhost:3001 adresini açın. |
| Telefonda görmek istiyorum | `npm run dev` çıktısındaki **Network** adresini telefonda açın (aynı Wi-Fi). Windows Güvenlik Duvarı sorarsa **Özel ağlar** için izin verin. |
| Build "type check" hatası veriyor (`.next/...validator.ts`) | `.next` klasörünü silip `npm run build` komutunu tekrar çalıştırın. |

## 6. Bilinmesi gerekenler

- **Yazı tipleri:** Site Helvetica kullanır. Windows'ta Helvetica yüklü olmadığı için yerine
  Arial görünür; hero'daki Avenir yazıları da Nunito Sans ile gösterilir. Bu bir hata değil:
  sitenin canlı halini Windows'tan açan ziyaretçiler de aynısını görür. Mac ve iPhone'da asıl
  yazı tipleri görünür.
- **Ayarlar dosyası (isteğe bağlı):** Bülten kayıt formu için Supabase anahtarları gerekir;
  site onlarsız da çalışır. Gerekirse `Copy-Item .env.example .env.local` komutuyla dosyayı
  oluşturup anahtarları içine yazın.
- `_yedek` klasöründe eski yedekler var; sitenin çalışması için gerekli değil.

## 7. Antigravity ajanına ilk mesaj

Ajanla çalışmaya başlarken şunu yazın:

> Önce `AGENTS.md`, `README.md` ve `WINDOWS-KURULUM.md` dosyalarını oku. `AGENTS.md`
> içindeki proje kurallarına uy ve benimle Türkçe konuş.

`AGENTS.md` dosyası sitenin tasarım kurallarını içerir (renkler, başlıklar, dokunulmaması
gereken yazılar vb.). Ajan bu kurallara uyarsa daha önce verilen kararlar bozulmaz.
