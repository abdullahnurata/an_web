# Google Search Console

Sitenin Search Console için hazır olanları ve yayına geçtikten sonra yapılacak adımlar.

## Hazır olanlar

| Ne | Adres | Not |
| --- | --- | --- |
| Site haritası | `/sitemap.xml` | Wix'teki yapının aynısı: yazılar, blog ve sayfalar için üç alt harita. 138 adres, yazılarda tarih ve kapak görseli var. Yeni yazılar otomatik eklenir. |
| robots.txt | `/robots.txt` | Tüm siteye izin verir, `/api/` hariç; site haritasını gösterir. |
| Doğrulama etiketi | her sayfada | Wix'teki `google-site-verification` etiketi aynen korunuyor. Mülk zaten doğrulanmışsa yeniden doğrulama gerekmez. |
| Canonical adresler | her sayfada | Her sayfa kendi `https://www.abdullahnurata.com/...` adresini gösteriyor. |
| Eski Wix adresleri | `/home`, `/about`, `/hakkimda`, `/iletisim`, `/blog/page/…`, `/blog/categories/…` | Kalıcı (308) yönlendirme. Yazı adresleri birebir aynı kaldı. |
| Olmayan sayfalar | örn. `/post/yok-boyle-bir-yazi` | Gerçek 404 döner. |
| RSS | `/blog-feed.xml` | Son 20 yazı. |
| Yapay zekâ rehberi | `/llms.txt`, `/llms-full.txt` | Siteyi ve tüm yazıları dil modellerine özetler ([llmstxt.org](https://llmstxt.org)). Search Console'a eklenmez. |

Yayından önce kontrol edildi: site haritasındaki 138 adresin hepsi 200 dönüyor, kendi
adresini canonical olarak gösteriyor ve `noindex` içermiyor.

## Yayına geçince yapılacaklar

1. Site Vercel'de yayına girip alan adı (`www.abdullahnurata.com`) Vercel'e yönlendirildikten
   sonra Search Console'u açın: https://search.google.com/search-console
2. `abdullahnurata.com` mülkünü seçin. Mülk yoksa **Mülk ekle → Alan adı** ile ekleyin ve
   verilen TXT kaydını alan adının DNS ayarlarına girin. Bu doğrulama Wix'ten bağımsızdır.
3. **Site haritaları** bölümünde eski Wix site haritası listede kalabilir; adres aynı olduğu
   için `sitemap.xml` girip **Gönder** deyin. Durum birkaç saat içinde "Başarılı" olur.
4. **URL denetimi** ile ana sayfayı ve yeni bir yazıyı (örn. `/post/müşterinizin-lehine-olun`)
   denetleyip **Dizine eklenmesini iste** deyin.
5. Birkaç gün sonra **Sayfalar** raporuna bakın. Wix'e özgü eski adresler ("yönlendirmeli
   sayfa" ya da "bulunamadı" olarak) görünebilir; bu normaldir, zamanla düşer.
