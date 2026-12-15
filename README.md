# My Tasks — قايمة مهام بـ React

مشروع صغير (Mini Project 03) من كورس React Level 2: قايمة مهام بسيطة بـ React و useState، من غير أي مكتبات زيادة.

## المميزات

- إضافة مهمة جديدة، ولو الحقل فاضي مفيش حاجة بتتضاف.
- تعليم المهمة إنها خلصت من الـ checkbox، والكلام بيجيله خط.
- حذف أي مهمة بزرار ✕.
- فلتر بثلاث أزرار: All / Active / Done، وكل زرار جنبه عدد المهام بتاعته.
- تحت القايمة عدد المهام اللي لسه ما خلصتش (tasks left).
- زرار Clear completed بيمسح كل المهام اللي خلصت مرة واحدة.
- لو مفيش مهام بتظهر رسالة "No tasks yet 🎉".

## التشغيل

```
npm install
npm run dev
```

بعدها افتح الرابط اللي Vite بيطبعه، عادة http://localhost:5173.

## الـ lint

```
npm run lint
```

## الملفات

- `src/main.jsx` — بيشغل التطبيق ويرسم `App` جوه `root`.
- `src/App.jsx` — الأب: فيه state المهام والفلتر، ودوال الإضافة والحذف والتغيير ومسح اللي خلص.
- `src/App.css` — تنسيق الصفحة والقايمة والأزرار.
- `src/components/TodoForm.jsx` — حقل كتابة المهمة وزرار Add.
- `src/components/FilterTabs.jsx` — أزرار All / Active / Done مع الأعداد.
- `src/components/TodoList.jsx` — بيرسم قايمة المهام، ولو مفيش مهام بيظهر الرسالة.
- `src/components/TodoItem.jsx` — مهمة واحدة: الـ checkbox والكلام وزرار الحذف.
