# Görev Bahçesi — Google E-Tablo (Sheets) Kurulumu

## 1) E-Tablo Oluştur
1. https://sheets.google.com → Yeni boş tablo oluştur
2. Adını `GorevBahcesi` yap
3. İlk satıra başlıkları aynen yaz: 
`id | user | key | text | cat | diff | done | timestamp | source`

Örnek başlık satırı (A1:I1):
| id | user | key | text | cat | diff | done | timestamp | source |
|---|---|---|---|---|---|---|---|

## 2) Apps Script Ekle
1. E-Tabloda: `Uzantılar > Apps Script`
2. `Code.gs` içeriğini sil ve aşağıdaki kodu yapıştır (dosya: `Code.gs_GorevBahcesi` bu repoda)
3. Kaydet (Ctrl+S)

## 3) Web Uygulaması Olarak Yayınla
1. Apps Script içinde: `Dağıt > Yeni Dağıtım`
2. Tür: `Web uygulaması`
3. Açıklama: `GorevBahcesi API`
4. Şu şekilde çalıştır: `Ben`
5. Erişim: `Herkes` (Anyone) — yoksa HTML'den erişemez
6. `Dağıt` → **Web Uygulaması URL'sini kopyala** ( https://script.google.com/macros/s/XXXX/exec )

## 4) Görev Bahçesi HTML'de Bağla
1. `Gorev_Bahcesi_PRO_Admin_Gelistirilmis.html` dosyasını aç
2. `Admin Paneli > E-Tablo Senkron` sekmesine git
3. Kopyaladığın Web App URL'sini yapıştır → `Bağla ve Test Et`
4. Artık:
   - HTML'de görev ekleyince → E-Tabloya satır eklenir
   - E-Tabloda satır ekleyince → `E-Tablodan Çek` veya Otomatik Senkron (30sn) ile HTML'e gelir
   - Durum değişimi (✅) çift yönlü senkron olur

## Not
- IP/cihaz kısıtı yok, sadece Web App URL yeterli.
- İlk kurulumda tablonun boş olması normal; ilk görev eklenince başlıklar otomatik korunur.
- Eğer `Herkes` izni vermek istemiyorsan, Sheets API OAuth gerekir — bu sürüm en basit yöntemdir.
