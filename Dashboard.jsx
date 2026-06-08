import React, { useState } from 'react';

export default function AdminDashboard() {
const [courses] = useState([
{ id: 1, title: "دورة تربية النحل وإنتاج العسل الاحترافية", students: 450, price: "99 latex
", status: "منشور" }, { id: 2, title: "التسويق الرقمي وبناء العلامة التجارية", students: 790, price: "149 

", status: "منشور" }
 ]);

return (
<div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row text-right" dir="rtl">
<aside className="w-full md:w-64 bg-slate-900 p-6 space-y-6 border-l border-slate-800">
<div className="text-lg font-bold text-emerald-400">لوحة الإشراف</div>
<nav className="space-y-2 text-sm text-slate-400">
<a href="#" className="block p-2 bg-slate-800 text-white rounded">📊 الإحصائيات العامة</a>
<a href="#" className="block p-2 hover:bg-slate-800 rounded">📚 إدارة الكورسات</a>
</nav>
</aside>
<main className="flex-1 p-6 space-y-6">
<header className="border-b border-slate-800 pb-4">
<h1 className="text-2xl font-bold">مرحباً، أستاذنا الفاضل 👋</h1>
</header>
<section className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold text-slate-400">
<div className="bg-slate-900 p-4 rounded border border-slate-800">إجمالي الأرباح: <span className="text-xl text-emerald-400 block mt-1">14,250 $</span></div>
<div className="bg-slate-900 p-4 rounded border border-slate-800">الطلاب المشتركين: <span className="text-xl text-white block mt-1">1,240 طالب</span></div>
</section>
<div className="bg-slate-900 border border-slate-800 rounded p-4">
<h2 className="text-sm font-bold mb-3">الكورسات الحالية</h2>
<div className="space-y-2 text-xs">
{courses.map(c => (
<div key={c.id} className="p-3 bg-slate-950 rounded flex justify-between items-center">
<span>{c.title}</span>
<span className="text-emerald-400 font-bold">{c.price}</span>
</div>
))}
</div>
</div>
</main>
</div>
);
}
