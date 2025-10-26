# Film Arşivi Projesi

Bu proje, The Movie Database (TMDB) API'sini kullanarak popüler filmleri listeleyen ve film araması yapabilen, sıfırdan (Vanilla) JavaScript ile oluşturulmuş bir web uygulamasıdır.

Bu proje, bir portfolyo çalışması olarak HTML, CSS ve JavaScript (ES6+ async/await, fetch) temellerini göstermek amacıyla yapılmıştır.

## Ekran Görüntüsü

Projenin nasıl göründüğüne dair bir ekran görüntüsü:

![Proje Ekran Görüntüsü](screenshot.png)

## Kullanılan Teknolojiler

* **HTML5:** Semantik etiketlerle sayfa iskeleti.
* **CSS3:** Modern görünüm için (Flexbox, Grid, :hover efektleri).
* **Vanilla JavaScript (ES6+):**
    * API'den veri çekmek için `fetch` ve `async/await`.
    * Gelen veriyi ekrana basmak için DOM manipülasyonu.
    * Arama formu için `addEventListener`.
* **TMDB API:** Film verilerini, afişleri ve puanları sağlamak için kullanıldı.

## Nasıl Çalıştırılır?

Bu projeyi kendi bilgisayarınızda çalıştırmak için:

1.  Bu depoyu klonlayın:
    ```bash
    git clone [https://github.com/SİZİN-KULLANICI-ADINIZ/movie-database-project.git](https://github.com/mustafasalihtatar/movie-database-project.git)
    ```
2.  Proje klasörüne gidin:
    ```bash
    cd movie-database-project
    ```
3.  **ÇOK ÖNEMLİ:** Projenin ana dizininde `config.js` adında bir dosya oluşturun.
4.  İçine kendi TMDB API anahtarınızı şu formatta ekleyin (Bu dosya `.gitignore` tarafından güvende tutulmaktadır):
    ```javascript
    const API_KEY = 'SİZİN_ÖZEL_API_ANAHTARINIZ_BURAYA_GELECEK';
    ```
5.  Son olarak, `index.html` dosyasını tarayıcınızda açın.