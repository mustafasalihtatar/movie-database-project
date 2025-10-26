/* ====================================
   1. DEĞİŞKENLER VE DOM SEÇİMLERİ
   ==================================== */

// API Anahtarımız 'config.js' dosyasından geliyor. 
// Bu dosyada global 'API_KEY' değişkeni tanımlı olmalı.
// Örn: const API_KEY = 'SİZİN_ANAHTARINIZ';

// API'nin ana (temel) adresi
const BASE_URL = 'https://api.themoviedb.org/3';

// Popüler filmleri çekeceğimiz tam API adresi
const POPULAR_MOVIES_URL = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=tr-TR&page=1`;

// Film aramak için kullanılacak API adresi
// 'query=' kısmına aranan kelime eklenecek
const SEARCH_URL = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=tr-TR&query=`;

// Afiş resimlerinin ana adresi (w500 = 500px genişlik)
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

// HTML'den gerekli elemanları seçip değişkenlere atıyoruz
const moviesContainer = document.getElementById('movies-container');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');


/* ====================================
   2. API FONKSİYONLARI
   ==================================== */

/**
 * API'den popüler filmleri çeker ve ekrana basar.
 * Sayfa ilk yüklendiğinde çalışır.
 */
async function getPopularMovies() {
    try {
        // API'ye fetch ile istek at ve cevabı bekle (await)
        const response = await fetch(POPULAR_MOVIES_URL);
        
        // Cevap başarılı (ok) değilse hata fırlat
        if (!response.ok) {
            throw new Error(`API Hatası! Durum Kodu: ${response.status}`);
        }

        // Gelen JSON verisini JavaScript objesine çevir
        const data = await response.json();
        
        // Gelen filmleri ekrana basması için displayMovies fonksiyonuna gönder
        displayMovies(data.results);

    } catch (error) {
        // Bir hata olursa konsola yazdır
        console.error("Popüler filmleri alırken hata:", error);
    }
}

/**
 * Kullanıcının girdiği terime göre API'de film arar ve ekrana basar.
 * @param {string} searchTerm - Arama kutusuna yazılan kelime.
 */
async function getSearchedMovies(searchTerm) {
    // Arama terimini içeren tam URL'yi oluştur
    const url = SEARCH_URL + searchTerm;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`API Hatası! Durum Kodu: ${response.status}`);
        }

        const data = await response.json();
        
        // Arama sonuçlarını ekrana bas
        displayMovies(data.results);

    } catch (error) {
        console.error("Arama sonuçlarını alırken hata:", error);
    }
}


/* ====================================
   3. YARDIMCI FONKSİYON (EKRANA BASMA)
   ==================================== */

/**
 * Verilen film dizisini (array) HTML'e dönüştürür ve ekranda gösterir.
 * @param {Array} movies - API'den gelen film objelerini içeren dizi.
 */
function displayMovies(movies) {
    // Yeni filmleri eklemeden önce konteynerin içini temizle
    moviesContainer.innerHTML = '';

    // Gelen 'movies' dizisindeki her bir film için döngü başlat
    movies.forEach(movie => {
        
        // İhtiyacımız olan bilgileri film objesinden al (Object Destructuring)
        const { title, poster_path, vote_average } = movie;

        // Bazı filmlerin afişi olmayabilir (poster_path null gelebilir)
        // Eğer afiş yoksa, o filmi atla ve listeye ekleme
        if (!poster_path) {
            return; // Döngünün bu adımını atla, sonrakine geç
        }

        // Afişin tam URL adresini oluştur
        const posterUrl = IMAGE_BASE_URL + poster_path;
        
        // Puanı 10 üzerinden alıp, bir ondalık basamağa yuvarla
        const rating = vote_average.toFixed(1);

        // Yeni bir 'div' elementi oluştur
        const movieCard = document.createElement('div');
        // CSS'te tanımladığımız stili alması için 'movie-card' sınıfını ekle
        movieCard.classList.add('movie-card');

        // Kartın iç HTML'ini ayarla
        movieCard.innerHTML = `
            <img src="${posterUrl}" alt="${title} Afişi">
            <div class="movie-info">
                <h3>${title}</h3>
                <span class="rating">${rating}</span>
            </div>
        `;
        
        // Oluşturulan bu kartı, HTML'deki ana konteynerin içine ekle
        moviesContainer.appendChild(movieCard);
    });
}


/* ====================================
   4. OLAY DİNLEYİCİLERİ (EVENT LISTENERS)
   ==================================== */

// Olay 1: Sayfa tamamen yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    // Başlangıçta popüler filmleri getir
    getPopularMovies();
});

// Olay 2: Arama formu gönderildiğinde (Ara butonuna basılınca)
searchForm.addEventListener('submit', (e) => {
    
    // Formun varsayılan davranışı olan sayfayı yenilemeyi engelle
    e.preventDefault(); 
    
    // Arama kutusundaki yazıyı al (.trim() ile baş/sondaki boşlukları sil)
    const searchTerm = searchInput.value.trim();

    // Arama kutusunda bir değer var mı?
    if (searchTerm && searchTerm !== '') {
        // Değer varsa: Arama fonksiyonunu bu değerle çalıştır
        getSearchedMovies(searchTerm);
        
        // Aramadan sonra arama kutusunu temizle
        searchInput.value = '';
    } 
    else {
        // Değer yoksa (boş arama yapıldıysa):
        // Ana sayfaya dönmek için popüler filmleri tekrar getir
        getPopularMovies();
    }
});
