// عدّل رقم الواتساب (بالصيغة الدولية بدون +) ورابط صفحة الفيسبوك هنا
const WHATSAPP_NUMBER = "201000000000";
const FACEBOOK_URL = "https://www.facebook.com/";
document.getElementById("waLink").href = "https://wa.me/" + WHATSAPP_NUMBER;
document.getElementById("fbLink").href = FACEBOOK_URL;
// عرض الصور مكبّرة
document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", () => {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img src="' + img.src + '" alt="">';
    box.onclick = () => box.remove();
    document.body.appendChild(box);
  });
});
