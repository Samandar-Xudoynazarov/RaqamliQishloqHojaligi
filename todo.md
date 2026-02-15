# Dashboard Tizimi - Rivojlantirish Rejasi

## Dizayn Ko'rsatmalari

### Dizayn Manbaalari
- **Stil**: Zamonaviy Dashboard + O'zbek tili interfeysi
- **Rang Palitra**: Professional va qulay

### Rang Sxemasi
- Asosiy: #1e40af (Moviy - asosiy ranglar)
- Ikkilamchi: #f3f4f6 (Och kulrang - fon)
- Urg'u: #10b981 (Yashil - muvaffaqiyat)
- Matn: #1f2937 (Qora kulrang), #6b7280 (Kulrang - ikkilamchi)
- Xavf: #ef4444 (Qizil - ogohlantirish)

### Tipografiya
- Sarlavha1: Inter font-weight 700 (32px)
- Sarlavha2: Inter font-weight 600 (24px)
- Sarlavha3: Inter font-weight 600 (18px)
- Asosiy matn: Inter font-weight 400 (14px)
- Tugmalar: Inter font-weight 600 (14px)

### Asosiy Komponentlar
- **Tugmalar**: Moviy fon, oq matn, 8px border-radius
- **Kartochkalar**: Oq fon, 1px border, 12px border-radius, shadow
- **Formalar**: Border-bottom input, focus: moviy urg'u
- **Jadvallar**: Zebra striping, hover effekt

### Rasmlar
1. **hero-background.jpg** - Kirish sahifasi uchun fon rasmi (Style: professional, uzbekistan agriculture theme)
2. **dashboard-header.jpg** - Dashboard header uchun rasm (Style: modern office, data visualization)
3. **role-icon-1.png** - Qishloq Xojaligi ikonkasi (Style: minimalist, agriculture)
4. **role-icon-2.png** - Fermerlar Kengashi ikonkasi (Style: minimalist, farmers)

---

## Rivojlantirish Vazifalari

### 1. Loyiha Tuzilishi
- Shadcn/ui shablonini sozlash
- Kerakli kutubxonalarni o'rnatish (react-router-dom, lucide-react)
- LocalStorage uchun utility funksiyalar

### 2. Rasmlarni Yaratish
- ImageCreator.generate_images yordamida 4 ta rasmni yaratish

### 3. Kirish Sahifasi (RoleSelection.tsx)
- Fon rasmi bilan to'liq ekran sahifa
- 9 ta rol kartochkasi (3x3 grid)
- Har bir kartochka: ikon, nom, qisqa tavsif
- Hover effekti va animatsiya
- Tanlangan rolni localStorage ga saqlash

### 4. Login Sahifasi (Login.tsx)
- Tanlangan rol nomini ko'rsatish
- Login va parol input maydonlari
- "Kirish" tugmasi
- Xato xabarlari
- Mock autentifikatsiya (localStorage)

### 5. Dashboard Layout (DashboardLayout.tsx)
- Header: logo, rol nomi, foydalanuvchi profili, chiqish tugmasi
- Sidebar: navigatsiya menyusi
- Asosiy kontent maydoni
- Responsive dizayn

### 6. Dashboard Sahifalari (har bir rol uchun)
- **Overview**: Statistika kartochkalari, grafiklar
- **Ma'lumotlar**: CRUD jadval (qo'shish, o'zgartirish, o'chirish)
- **Hisobotlar**: Hisobotlar ro'yxati, ko'rish, yuklab olish
- **Yangi Hisobot**: Hisobot yozish formasi

### 7. Komponentlar
- StatCard.tsx - Statistika kartochkasi
- DataTable.tsx - Ma'lumotlar jadvali
- AddDataForm.tsx - Ma'lumot qo'shish formasi
- ReportForm.tsx - Hisobot yozish formasi
- ReportList.tsx - Hisobotlar ro'yxati

### 8. LocalStorage Boshqaruvi
- Foydalanuvchi sessiyasi
- Rol ma'lumotlari
- Dashboard ma'lumotlari (mock data)
- Hisobotlar

### 9. Routing
- / - Rol tanlash
- /login - Login sahifasi
- /dashboard/:role - Dashboard asosiy sahifa
- /dashboard/:role/data - Ma'lumotlar
- /dashboard/:role/reports - Hisobotlar
- /dashboard/:role/new-report - Yangi hisobot

### 10. Yakuniy Tekshirish
- Barcha sahifalar ishlashi
- Responsive dizayn
- LocalStorage funksiyalari
- Navigatsiya va logout