# 🌱 Görev Bahçesi PRO — 2026 Takvim & Gamification

Profesyonel, tek dosyalık (single-file) görev & alışkanlık takibi. Admin tüm kullanıcıları, cihazları ve **tüm yapılacakları tek ekranda** görür. Google E-Tablo (Sheets) ile **çift yönlü senkron**.

> Ana kod korundu, sadece Admin Paneli genişletildi. Offline çalışır, internet sadece Sheets senkron için gerekir.

## ✨ Özellikler

- **Takvim Hiyerarşisi:** Yıl → Ay → Hafta → Gün (2026 başlangıçlı)
- **Gamification:** 5 zorluk seviyesi (🌼→🌺), XP & altın, çiçek bahçesi, pazar, temalar
- **Admin PRO Dashboard:**
  - 4 istatistik kartı (kullanıcı / görev / altın / çiçek)
  - En aktif kullanıcılar & bahçe doluluk
  - **Kullanıcılar:** arama, sıralama, XP bar, şifre/altın yönetimi
  - **Tüm Yapılacaklar:** tüm kullanıcıların görevleri tek tabloda — arama + durum/kategori filtre
  - **Cihazlar:** UA / platform / dil / ekran / saat dilimi / son giriş / giriş sayısı
  - **E-Tablo Senkron:** Web App URL bağla, çek/gönder, 30sn otomatik
- **Cihaz Takibi:** Her giriş/kayıtta otomatik
- **Google Sheets Çift Yönlü:** HTML ↔ Sheets (Apps Script)

## 📂 Dosyalar

| Dosya | Açıklama |
|-------|----------|
| `Gorev_Bahcesi_PRO.html` | **Ana dosya — çift tıkla aç** |
| `Code.gs` | Google Apps Script (Sheets bağlantısı) |
| `GoogleSheets_Kurulum.md` | 4 adımlı Sheets kurulumu |
| `BENI_OKU__YAPILANLAR_ve_YAPILACAKLAR.txt` | Detaylı kılavuz (148 satır) |
| `out_index_ORIJINAL_YEDEK.html` | Orijinal yedek |

## 🚀 Hızlı Başlangıç (İnternetsiz)

1. `Gorev_Bahcesi_PRO.html` çift tıkla
2. Giriş: `admin` / `admin123` (ilk admin otomatik oluşur)
3. `📅 Plan & Takvim` → tarih seç → görev ekle

## 🔗 Google E-Tablo Bağlama (Opsiyonel)

1. https://sheets.google.com → Yeni tablo `GorevBahcesi` → başlık satırı: `id | user | key | text | cat | diff | done | timestamp | source`
2. `Uzantılar > Apps Script` → `Code.gs` içeriğini yapıştır → Kaydet
3. `Dağıt > Yeni dağıtım > Web uygulaması > Herkes` → URL kopyala (`.../exec`)
4. HTML → `Admin Paneli > 📗 E-Tablo` → URL yapıştır → `Bağla ve Test Et` → `Otomatik senkron` aç
5. Ters test: Sheets'e elle satır ekle (`user, key, text` doldur) → HTML'de `E-Tablodan Çek`

Detay: `GoogleSheets_Kurulum.md` ve `BENI_OKU__...txt` → bölüm C

## 🔐 Admin Girişi

- Kullanıcı: `admin` Şifre: `admin123`
- Admin tüm kullanıcıların görevlerini, çiçeklerini, cihazlarını görür, altın verir, şifre sıfırlar

## 🛠️ Teknoloji

- Tek HTML, vanilla JS, localStorage (`gb_core_users_db`)
- CSS variables ile 7 tema (dark, cyberpunk, sunset, cini, space, nature, aksa)
- Fetch `no-cors` ile Sheets POST, GET ile çekme

## 📄 Lisans

MIT — istediğin gibi kullan.

---
Hazırlayan: Lutfu Karakeçili · 27 Ağustos 2026
