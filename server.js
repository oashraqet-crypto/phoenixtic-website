const express = require("express");
const path = require("path");

const app = express();

// تشغيل الملفات الستاتيكية من فولدر public
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API للفورم
app.post("/contact", (req, res) => {
  console.log("Form Data:", req.body);
  res.send("✅ تم استلام البيانات بنجاح!");
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
