"use strict";

// =============================
// KODE RAHASIA
// =============================

const SECRET_CODE = "300806";

// =============================
// ELEMENT
// =============================

const pins = document.querySelectorAll(".pin");
const unlockBtn = document.getElementById("unlockBtn");
const errorMessage = document.getElementById("error");

const navbar = document.getElementById("navbar");
const loginPage = document.getElementById("loginPage");
const heroPage = document.getElementById("heroPage");
const letterPage = document.getElementById("letterPage");
const galleryPage = document.getElementById("galleryPage");
const endPage = document.getElementById("endPage");

const letterBtn = document.getElementById("letterBtn");
const galleryBtn = document.getElementById("galleryBtn");
const endingBtn = document.getElementById("endingBtn");
const partyBtn = document.getElementById("partyBtn");

const typing = document.getElementById("typing");
const music = document.getElementById("music");

const photo = document.getElementById("photo");
const photoCaption = document.getElementById("photoCaption");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

// =============================
// MUSIK
// =============================

function playMusic() {
    if (!music) {
        console.error("Elemen audio tidak ditemukan.");
        return;
    }

    music.volume = 0.6;

    music.play().catch((error) => {
        console.log("Musik belum dapat diputar:", error);
    });
}

// =============================
// INPUT PIN
// =============================

if (pins.length > 0) {
    pins[0].focus();
}

pins.forEach((pin, index) => {
    pin.addEventListener("input", () => {
        pin.value = pin.value.replace(/[^0-9]/g, "");

        if (pin.value && index < pins.length - 1) {
            pins[index + 1].focus();
        }
    });

    pin.addEventListener("keydown", (event) => {
        if (
            event.key === "Backspace" &&
            pin.value === "" &&
            index > 0
        ) {
            pins[index - 1].focus();
        }

        if (event.key === "Enter") {
            checkCode();
        }
    });
});

// =============================
// CEK PIN
// =============================

unlockBtn.addEventListener("click", checkCode);

function checkCode() {
    const enteredCode = Array.from(pins)
        .map((pin) => pin.value)
        .join("");

    if (enteredCode === SECRET_CODE) {
        errorMessage.style.color = "#00ff99";
        errorMessage.textContent = "✔ Kode benar";

        /*
        Musik harus dipanggil langsung ketika tombol ditekan
        agar tidak diblokir browser.
        */
        playMusic();

        setTimeout(() => {
            loginPage.style.display = "none";
            navbar.style.display = "flex";
            heroPage.style.display = "flex";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }, 500);
    } else {
        errorMessage.style.color = "#ff6b6b";
        errorMessage.textContent = "❌ Secret code salah";

        pins.forEach((pin) => {
            pin.value = "";
        });

        pins[0].focus();
    }
}

// =============================
// SURAT
// =============================

const message = `Hii Sayangg ❤️

happy birthday ya, sayangg!

umur yang mungkin kelihatannya biasa aja, tapi aku tau pasti ada banyak 
hal yang udah kamu lewatin sampai bisa ada di titik ini.

aku pengen kamuu tau kalau aku bangga sama kamuu. bangga karena sejauh ini kamu
masih terus jalan, berusaha, masih bertahan walaupun hidup kadang ngga gampang.

semoga di umur kamuu yang sekarang kamu bisa lebih tenang ngejalanin semuanya.
kamu juga ngga boleh terlalu keras sama diri sendiri kalau ada hal yang belum
sesuai harapanmu.

aku harap umur 20 ini jadi tahun yang baik buat kamu. bukan sempurna, tapi
cukup bikin kamu merasa lebih hidup, lebih dihargai, dan lebih bahagia dari sebelumnya.

I love you ❤️`;

let typingIndex = 0;
let typingStarted = false;

letterBtn.addEventListener("click", () => {
    playMusic();

    letterPage.style.display = "block";

    letterPage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    if (!typingStarted) {
        typingStarted = true;
        typeMessage();
    }
});

function typeMessage() {
    if (typingIndex < message.length) {
        typing.textContent += message.charAt(typingIndex);
        typingIndex++;

        setTimeout(typeMessage, 35);
    }
}

// =============================
// DATA GALERI
// =============================

const galleryData = [
    {
        image: "images/foto1.jpeg",
        caption:
            "semoga di umur yang baru ini, dunia tidak terlalu keras sama kamu. semoga semua hal yang lagi kamu usahain pelan-pelan tercapai satu per satu, dan semua capek yang selama ini kamuu simpan bisa terganti sama hal-hal baik. terima kasih karena udah bertahan sejauh ini. meskipun tidak selalu mudah, kamuu tetap jalan dan ngga menyerah. selamat ulang tahun ya sayangg: semoga kamu selalu dikelilingi ketenangan, cukup, dan orang-orang yang tulus sama kamu ❤️"
    },
    {
        image: "images/foto2.jpeg",
        caption:
            "teruslah tumbuh, melangkah maju, dan gapai impianmu. aku di sini akan melihatmu berproses, menjadi saksi dari setiap perjuangan dan pencapaianmu. meski aku ngga selalu hadir di dekatmu, aku akan selalu mendukungmu dengan doa dan harapan terbaik. ketika kamuu merasa lelah atau ragu, ingatlah bahwa ada seseorang yang selalu percaya padamu, yang selalu bangga dengan setiap langkahmu, baik itu besar maupun kecil. aku akan selalu menjadi orang yang paling bangga dengan setiap prosesmu, dengan setiap keberhasilan dan bahkan kegagalanmu karena bagiku, melihatmu berjuang dan tumbuh adalah kebahagiaan tersendiri. teruslah melangkah, aku akan selalu mendukungmu ❤️"
    },
    {
        image: "images/foto3.jpeg",
        caption:
            "kamuu adalah manusia yang paling dinantikan hadirnya yang tumbuh menjadi manusia kuat dan tangguh menghadapi dunia. mungkin hidup terlalu banyak memberimu luka yang selalu mampu kamu hadapi, semoga tahun-tahun selanjutnya luka itu luruh satu per satu diganti oleh kebahagiaan yang berlipat-lipat untukmu. di antara banyaknya kesedihan dan kesulitan yang menghampirimu, semoga kamuu selalu diberi alasan-alasan kecil yang mampu membangkitkan semangatmu untuk terus memperjuangkan mimpi-mimpimu. 💙"
    },
    {
        image: "images/foto4.jpeg",
        caption:
            "selama aku di sini, kamu akan selalu memiliki seseorang yang bangga padamu dalam segala hal yang kamu lakukan. kapan pun kamu merasa tidak dicintai, ingatlah bahwa aku ada disini untuk kamu. dan ketika kamu merasa sedih, datanglah kepadaku, ceritakan semua hal yang membuatmu sedih. aku akan selalu disini, sebagai rumah tempatmu pulang. 🥰"
    }
];

let currentPhoto = 0;

// =============================
// BUKA GALERI
// =============================

galleryBtn.addEventListener("click", () => {
    playMusic();

    galleryPage.style.display = "block";

    updateGallery();

    galleryPage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

function updateGallery() {
    const item = galleryData[currentPhoto];

    photo.src = item.image;
    photoCaption.textContent = item.caption;
}

nextBtn.addEventListener("click", () => {
    currentPhoto++;

    if (currentPhoto >= galleryData.length) {
        currentPhoto = 0;
    }

    updateGallery();
});

prevBtn.addEventListener("click", () => {
    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = galleryData.length - 1;
    }

    updateGallery();
});

// =============================
// ENDING
// =============================

if (endingBtn) {
    endingBtn.addEventListener("click", () => {
        playMusic();

        endPage.style.display = "flex";

        endPage.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

if (partyBtn) {
    partyBtn.addEventListener("click", () => {
        playMusic();

        if (typeof confetti === "function") {
            confetti({
                particleCount: 250,
                spread: 180,
                origin: {
                    y: 0.6
                }
            });
        }
    });
}

// =============================
// NAVBAR
// =============================

document.querySelectorAll(".navbar a").forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        if (target === letterPage) {
            letterPage.style.display = "block";
        }

        if (target === galleryPage) {
            galleryPage.style.display = "block";
            updateGallery();
        }

        if (target === endPage) {
            endPage.style.display = "flex";
        }

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

updateGallery();