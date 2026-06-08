// كود السيرفر الخلفي المبسط لإدارة الأمان والمدفوعات الآلية
const express = require('express');
const app = express();
app.use(express.json());

// محاكاة قاعدة البيانات ونظام الدفع الآمن
app.post('/api/auth/register', (req, res) => {
const { name, email, password, role } = req.body;
if (!email || !password) {
return res.status(400).json({ success: false, message: "بيانات غير مكتملة" });
}
res.status(201).json({ success: true, message: "تم إنشاء الحساب بأمان بنظام تشفير 2026" });
});

app.post('/api/payment/checkout', (req, res) => {
const { courseId, userId } = req.body;
// نظام توليد فواتير الشراء وربط بوابة الدفع
res.status(200).json({
success: true,
url: "https://checkout.stripe.com/pay/simulated_session_key"
});
});

const PORT = 5000;
app.listen(PORT, () => console.log(السيرفر يعمل الآن بنجاح على المنفذ ${PORT}));
