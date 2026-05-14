# 🧪 Studi Kasus Backend
## 🎟️ Sistem Booking Event (Ticketing System)

---

## 📖 Deskripsi

Sebuah platform bernama **EventKu** ingin membuat sistem backend untuk menghitung **total harga tiket event** yang dibeli oleh user.

Setiap user bisa memilih jenis tiket, jumlah tiket, dan metode pembayaran. Sistem harus menghitung harga akhir berdasarkan aturan yang berlaku.

---

## 🎯 Ketentuan Sistem

### 🎫 1. Jenis Tiket

Terdapat 3 jenis tiket:

#### 🟢 Regular
- Harga: Rp50.000 per tiket

#### 🔵 VIP
- Harga: Rp100.000 per tiket
- Bonus: Diskon 5% dari total harga

#### 🟣 VVIP
- Harga: Rp200.000 per tiket
- Bonus:
  - Diskon 10%
  - Potongan tambahan Rp20.000

---

### 🔢 2. Jumlah Tiket

- `quantity` harus number
- minimal 1

---

### 💳 3. Metode Pembayaran

#### 💵 Cash 
- Tidak ada biaya tambahan

#### 💳 E-Wallet
- Tambahan biaya 2% dari total harga

#### 🏦 Transfer Bank
- Biaya admin Rp2.500

---

### 🎁 4. Kode Promo (Opsional)

| Kode        | Efek               |
|-------------|--------------------|
| HEMAT10     | Diskon 10%         |
| POTONG15K   | Potong Rp15.000    |

📌 Promo diterapkan **SETELAH semua perhitungan tiket & pembayaran**

---

## 📥 Request Body

```json
{
  "name": "Gabriel",
  "ticketType": "VVIP",
  "quantity": 2,
  "paymentMethod": "E-Wallet",
  "promo": "HEMAT10"
}

---

## 📌 Endpoint
