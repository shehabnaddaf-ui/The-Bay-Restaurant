## 📌 ملخص المهمة

تحويل صور المطعم الجديدة إلى WebP وإضافة صورة طبق جديدة (dish-14) للموقع.

## 📂 الملفات المعدلة

- `scripts/convert-images.mjs` — دعم تحويل ملفات مُسمّاة مسبقاً (restaurant-XX / dish-XX)
- `src/data/dishes.ts` — إضافة طبق «لمحة من ذا باي»
- `public/images/restaurant/restaurant-01.webp` … `restaurant-06.webp`
- `public/images/dishes/dish-14.webp`

## 🔧 التعديلات

1. تحويل 6 صور `restaurant-01.jpeg` … `restaurant-06.jpeg` → WebP
2. تحويل صورة WhatsApp الجديدة → `dish-14.webp`
3. إضافة الطبق في قسم Signature Dishes كـ «لمحة من ذا باي» / A Taste of The Bay

## ⚠️ ملاحظات

- السكربت يحذف ملفات JPEG بعد التحويل الناجح
- لتحويل صور جديدة لاحقاً: `npm run images:convert`
