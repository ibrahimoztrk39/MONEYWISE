# MONEYWISE – Kişisel Finans ve Gider Takip Uygulaması

MONEYWISE, kullanıcıların kişisel gelir ve giderlerini takip etmelerini, aylık bütçelerini yönetmelerini ve finansal durumlarını görsel olarak analiz etmelerini sağlayan React tabanlı bir web uygulamasıdır.

## Proje Hakkında

MONEYWISE ile kullanıcılar gelir ve gider işlemlerini kolayca kaydedebilir, işlemlerini kategorilere göre filtreleyebilir ve aylık harcamalarını belirledikleri bütçe limitleriyle karşılaştırabilir.

Uygulama, verileri tarayıcının LocalStorage alanında saklayarak sayfa yenilendiğinde veya uygulama içerisinde farklı sayfalara geçildiğinde verilerin korunmasını sağlar.

## Özellikler

### 1. Dashboard
- Aylık toplam gelir ve gider takibi.
- Güncel bakiye hesaplama.
- Harcamaların kategorilere göre grafiksel gösterimi.
- Son işlemlerin görüntülenmesi.

### 2. İşlem Yönetimi (Transactions)
- Yeni gelir ve gider işlemi ekleme.
- Mevcut işlemleri düzenleme ve silme.
- İşlemleri açıklamalarına göre arama.
- Kategori ve işlem türüne göre filtreleme.
- İşlem tarihi, kategorisi ve tutarının görüntülenmesi.

### 3. Bütçe Yönetimi (Budgets)
- Kategorilere göre aylık bütçe oluşturma.
- Bütçeleri silme.
- Gerçekleşen harcamaların otomatik hesaplanması.
- Bütçe kullanım oranlarının görüntülenmesi.
- Bütçe limitine yaklaşma ve limit aşımı uyarıları.

### 4. Ayarlar (Settings)
- Uygulamada saklanan tüm işlem ve bütçe verilerini temizleme.
- Veri silme işlemi öncesinde kullanıcıdan onay alma.

## Kullanılan Teknolojiler

- **HTML5** – Sayfa yapısı
- **CSS3** – Tasarım ve stillendirme
- **JavaScript (ES6+)** – Uygulama mantığı
- **React** – Kullanıcı arayüzü geliştirme
- **Vite** – Geliştirme ortamı ve proje kurulumu
- **Bootstrap 5** – Responsive tasarım ve bileşenler
- **React Router** – Sayfalar arası yönlendirme
- **Recharts** – Veri görselleştirme
- **LocalStorage** – Tarayıcıda veri saklama

## Kurulum

Projeyi bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyebilirsiniz.

**1. Repository'yi klonlayın:**

```bash
git clone https://github.com/KULLANICI_ADINIZ/MONEYWISE.git
```

**2. Proje klasörüne gidin:**

```bash
cd MONEYWISE
```

**3. Gerekli paketleri yükleyin:**

```bash
npm install
```

**4. Geliştirme sunucusunu başlatın:**

```bash
npm run dev
```

Uygulamayı terminalde belirtilen yerel adres üzerinden tarayıcınızda açabilirsiniz.

## Veri Saklama

MONEYWISE herhangi bir backend veya veritabanı kullanmamaktadır. İşlem ve bütçe verileri tarayıcının LocalStorage alanında saklanır.

Bu nedenle veriler aynı tarayıcı ve cihaz üzerinde korunur; farklı cihazlar arasında otomatik senkronizasyon yapılmaz.

## Para Birimi

Uygulamada kullanılan para birimi Türk Lirası (₺) olarak belirlenmiştir.

## Geliştirici

**İbrahim Öztürk**

Kişisel finans yönetimini kolaylaştırmak amacıyla geliştirilmiştir.
