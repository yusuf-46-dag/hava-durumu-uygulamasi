# 🌤️ Hava Durumu Uygulaması

Bu proje, HTML, CSS ve Vanilla JavaScript kullanılarak geliştirilmiş sade ve şık bir hava durumu uygulamasıdır. OpenWeatherMap API kullanarak, girilen şehrin anlık sıcaklık ve hava durumu bilgisini gösterir.

## 📸 Proje Hakkında
Kullanıcı bir şehir ismi girer, uygulama OpenWeatherMap servisinden verileri çeker ve ekranda gösterir. Hatalı girişlerde veya şehir bulunamadığında kullanıcıyı uyarır.

## 🚀 Kurulum ve Çalıştırma

Bu projeyi kendi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin.

### 1. Projeyi Klonlayın
Terminalinizi açın ve projeyi indirin:

    git clone [https://github.com/yusuf-46-dag/hava-durumu-uygulamasi.git](https://github.com/yusuf-46-dag/hava-durumu-uygulamasi.git)

### 2. API Yapılandırması (Önemli!) 🔑
Güvenlik nedeniyle API anahtarı (API KEY) GitHub'a yüklenmemiştir. Projenin çalışması için ana dizinde config.js adında bir dosya oluşturmanız gerekmektedir.

1. Proje klasöründe config.js adında bir dosya oluşturun.
2. İçine aşağıdaki kodu yapıştırın ve kendi OpenWeatherMap API anahtarınızı yazın:

    // config.js dosyası
    const config = {
        API_KEY: "BURAYA_KENDI_OPENWEATHER_API_ANAHTARINIZI_YAZIN"
    };

### 3. Başlatın
index.html dosyasını tarayıcınızda açarak uygulamayı kullanmaya başlayabilirsiniz.

## 🛠️ Kullanılan Teknolojiler
* **HTML5**: Sayfa iskeleti için.
* **CSS3**: Tasarım ve düzen için.
* **JavaScript (ES6)**: API bağlantısı ve DOM manipülasyonu için.
* **OpenWeatherMap API**: Hava durumu verileri için.

---
👨‍💻 **Geliştirici:** [Yusuf Dağ](https://github.com/yusuf-46-dag)
