// تكبير الصور

function openImage(img) {

    const modal = document.getElementById("imageModal");

    const modalImg = document.getElementById("modalImage");

    modal.style.display = "flex";

    modalImg.src = img.src;
}


// إغلاق الصورة

function closeImage() {

    document.getElementById("imageModal").style.display = "none";

}


// مشاركة الموقع

async function shareWebsite() {

    const shareData = {

        title: "عمرة مباركة - Hassan",

        text: "بارك الله في عمرتك وتقبل منك صالح الأعمال.",

        url: window.location.href

    };

    if (navigator.share) {

        try {

            await navigator.share(shareData);

        } catch (error) {

            console.log(error);

        }

    } else {

        try {

            await navigator.clipboard.writeText(
                window.location.href
            );

            alert("تم نسخ رابط الموقع!");

        } catch (error) {

            alert("انسخ رابط الموقع من المتصفح.");

        }

    }

}


// إغلاق نافذة الصور بزر Escape

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeImage();

    }

});
