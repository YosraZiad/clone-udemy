# Udemy Clone - Frontend

منصة تعلم إلكتروني شبيهة بـ Udemy مبنية باستخدام React و Tailwind CSS.

## المميزات

- 🏠 **الصفحة الرئيسية** - عرض الكورسات المميزة والأقسام
- 📚 **تصفح الكورسات** - البحث والفلترة حسب الفئة والمستوى والسعر
- 📖 **تفاصيل الكورس** - عرض شامل للكورس مع المنهج والتقييمات
- 🔐 **المصادقة** - تسجيل الدخول وإنشاء حساب جديد
- 🛒 **سلة التسوق** - إضافة الكورسات والدفع
- 👨‍🎓 **لوحة الطالب** - متابعة التقدم والشهادات
- 👨‍🏫 **لوحة المدرب** - إدارة الكورسات والأرباح
- 👤 **الملف الشخصي** - إدارة المعلومات والإعدادات

## التقنيات المستخدمة

- **React 18** - مكتبة JavaScript للواجهات
- **React Router** - التنقل بين الصفحات
- **Tailwind CSS** - إطار عمل CSS للتصميم
- **Heroicons** - أيقونات SVG
- **React Hot Toast** - إشعارات المستخدم

## متطلبات التشغيل

- Node.js (الإصدار 16 أو أحدث)
- npm أو yarn

## التثبيت والتشغيل

1. **استنساخ المشروع**
```bash
git clone <repository-url>
cd udemy-clone/frontend
```

2. **تثبيت المكتبات**
```bash
npm install
```

3. **تشغيل الخادم التطويري**
```bash
npm start
```

4. **فتح المتصفح**
```
http://localhost:3000
```

## البناء للإنتاج

```bash
npm run build
```

## هيكل المشروع

```
src/
├── components/
│   └── Layout/
│       ├── Navbar.js
│       └── Footer.js
├── pages/
│   ├── Home.js
│   ├── Courses.js
│   ├── CourseDetail.js
│   ├── Cart.js
│   ├── Checkout.js
│   ├── Profile.js
│   ├── Auth/
│   │   ├── Login.js
│   │   └── Register.js
│   ├── Dashboard/
│   │   └── Dashboard.js
│   └── Instructor/
│       └── InstructorDashboard.js
├── App.js
├── index.js
└── index.css
```

## الصفحات المتاحة

- `/` - الصفحة الرئيسية
- `/courses` - تصفح الكورسات
- `/course/:slug` - تفاصيل الكورس
- `/login` - تسجيل الدخول
- `/register` - إنشاء حساب
- `/cart` - سلة التسوق
- `/checkout` - إتمام الشراء
- `/dashboard` - لوحة الطالب
- `/instructor` - لوحة المدرب
- `/profile` - الملف الشخصي

## التخصيص

### الألوان
يمكن تخصيص الألوان في `tailwind.config.js`:

```javascript
colors: {
  udemy: {
    purple: '#5624d0',
    'purple-dark': '#401b9c',
    orange: '#ec5252',
    gray: '#1c1d1f',
    'gray-light': '#6a6f73',
  }
}
```

### الخطوط
الخط المستخدم هو Inter من Google Fonts، يمكن تغييره في `src/index.css`.

## المساهمة

1. Fork المشروع
2. إنشاء فرع للميزة الجديدة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## الترخيص

هذا المشروع مرخص تحت رخصة MIT - راجع ملف [LICENSE](LICENSE) للتفاصيل.

## الدعم

إذا واجهت أي مشاكل أو لديك أسئلة، يرجى فتح issue في المستودع.

---

**ملاحظة:** هذا مشروع تعليمي لأغراض التعلم والتطوير.
