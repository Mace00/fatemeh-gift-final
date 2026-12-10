
// ==========================================
// MACE GIFT WEBSITE - script.js
// نسخه کامل اصلاح‌شده
// ==========================================


// ==========================================
// انتخاب عناصر HTML
// ==========================================

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const musicBtn = document.getElementById("musicBtn");

const stars = document.getElementById("stars");
const rain = document.getElementById("rain");
const fireflies = document.getElementById("fireflies");

const heartContainer = document.getElementById("heartContainer");

const surpriseSection = document.getElementById("surpriseSection");
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");
const heartBtn = document.getElementById("heartBtn");

const memoryResult = document.getElementById("memoryResult");
const memoryIcon = document.getElementById("memoryIcon");
const memoryText = document.getElementById("memoryText");

const wishBtn = document.getElementById("wishBtn");
const wishResult = document.getElementById("wishResult");

const secretPassword = document.getElementById("secretPassword");
const secretBtn = document.getElementById("secretBtn");
const secretError = document.getElementById("secretError");
const secretLetter = document.getElementById("secretLetter");

const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");


// ==========================================
// تنظیمات اصلی
// ==========================================

let opened = false;

let audioContext = null;
let musicPlaying = false;

let rainSource = null;
let masterGain = null;
let melodyTimer = null;

// رمز جدید نامه مخفی
const SECRET_PASSWORD = "بریم اسپشال لیست بگیریم";


// ==========================================
// باز و بسته کردن پاکت
// ==========================================

function toggleEnvelope() {

    if (!envelope || !openBtn) return;

    opened = !opened;

    envelope.classList.toggle("open", opened);

    openBtn.textContent = opened
        ? "بستن هدیه"
        : "باز کردن هدیه ✨";

    if (opened) {

        surpriseSection?.classList.add("visible");

    } else {

        surpriseSection?.classList.remove("visible");
        surpriseMessage?.classList.remove("visible");

        if (surpriseBtn) {
            surpriseBtn.textContent = "یک پیام دیگه هم هست... ✨";
        }

    }

}

openBtn?.addEventListener("click", toggleEnvelope);
envelope?.addEventListener("click", toggleEnvelope);


// ==========================================
// ساخت ستاره‌ها
// ==========================================

if (stars) {

    for (let i = 0; i < 110; i++) {

        const star = document.createElement("span");

        star.className = "star";
        star.textContent = "✦";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            (Math.random() * 8 + 4) + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        stars.appendChild(star);

    }

}


// ==========================================
// کرم‌های شب‌تاب
// ==========================================

if (fireflies) {

    for (let i = 0; i < 28; i++) {

        const firefly = document.createElement("span");

        firefly.className = "firefly";

        firefly.style.left =
            Math.random() * 100 + "%";

        firefly.style.top =
            Math.random() * 100 + "%";

        firefly.style.animationDuration =
            (Math.random() * 5 + 4) + "s";

        firefly.style.animationDelay =
            Math.random() * 5 + "s";

        fireflies.appendChild(firefly);

    }

}


// ==========================================
// ساخت باران تصویری
// ==========================================

if (rain) {

    for (let i = 0; i < 65; i++) {

        const drop = document.createElement("span");

        drop.className = "raindrop";

        drop.style.left =
            Math.random() * 100 + "%";

        drop.style.animationDuration =
            (Math.random() * 1.2 + 0.8) + "s";

        drop.style.animationDelay =
            Math.random() * 3 + "s";

        rain.appendChild(drop);

    }

}


// ==========================================
// ساعت زنده
// ==========================================

function updateClock() {

    const now = new Date();

    if (clockElement) {

        clockElement.textContent =
            new Intl.DateTimeFormat("fa-IR", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }).format(now);

    }

    if (dateElement) {

        dateElement.textContent =
            new Intl.DateTimeFormat("fa-IR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
            }).format(now);

    }

}

updateClock();
setInterval(updateClock, 1000);


// ==========================================
// جعبه لحظه‌ها
// ==========================================

const memories = [

    {
        icon: "☀",
        text: "گاهی یک لبخند ساده می‌تونه حال یک روز رو عوض کنه."
    },

    {
        icon: "✦",
        text: "بعضی از شب‌های بازی، بیشتر از نتیجه‌ی مسابقه در خاطر می‌مونن."
    },

    {
        icon: "♡",
        text: "شاید خودت متوجه نباشی، اما مهربونی‌ات در خاطر آدم‌ها می‌مونه."
    },

    {
        icon: "✉",
        text: "بعضی آدم‌ها بدون اینکه بدونن، برای دیگران ارزش خاصی دارن."
    },

    {
        icon: "☾",
        text: "شاید این‌ها فقط چند جمله باشند؛ اما پشت هر کدام، یک خاطره‌ی خوب و یک حس صادقانه پنهان شده است. امیدوارم لحظه‌ای دلنشین برایت بسازد."
    }

];

const memoryCards =
    document.querySelectorAll(".memory-card");

memoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const index = Number(card.dataset.memory);
        const memory = memories[index];

        if (!memory) return;

        if (memoryIcon) {
            memoryIcon.textContent = memory.icon;
        }

        if (memoryText) {
            memoryText.textContent = memory.text;
        }

        if (memoryResult) {

            memoryResult.classList.remove("visible");

            void memoryResult.offsetWidth;

            memoryResult.classList.add("visible");

            memoryResult.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        }

    });

});


// ==========================================
// جمله‌های تصادفی ستاره‌ای
// ==========================================

const wishes = [

    "بعضی شب‌ها انگار آسمان، آرام‌تر از همیشه حرف می‌زند.",

    "گاهی بهترین بخش یک روز، همان لحظه‌ی کوتاهی‌ست که انتظارش را نداشتی.",

    "یک آهنگ خوب می‌تواند حال‌وهوای یک اتاق را عوض کند.",

    "در نقشه‌ی بازی، همیشه یک مسیر تازه برای کشف کردن هست.",

    "بعضی جمله‌ها کوتاه‌اند، اما تا مدت‌ها در ذهن می‌مانند.",

    "قرار نیست هر لحظه اتفاق بزرگی بیفتد؛ گاهی معمولی بودن هم قشنگ است.",

    "نور ستاره‌ها از دور می‌رسد، اما هنوز می‌شود دیدشان.",

    "یک فنجان نوشیدنی گرم، باران پشت پنجره و چند دقیقه سکوت."

];

let lastWishIndex = -1;

wishBtn?.addEventListener("click", () => {

    if (!wishResult) return;

    let index;

    do {

        index = Math.floor(
            Math.random() * wishes.length
        );

    } while (
        index === lastWishIndex &&
        wishes.length > 1
    );

    lastWishIndex = index;

    wishResult.style.opacity = "0";

    setTimeout(() => {

        wishResult.textContent = wishes[index];
        wishResult.style.opacity = "1";

    }, 250);

});


// ==========================================
// شعر و امضای حسین
// ==========================================

const poemBtn = document.getElementById("poemBtn");
const poemContainer = document.getElementById("poemLines");

// چهار مصرع شعر انتخاب‌شده
const poemText = [

    "نه هر کسی به سادگی در یاد می‌ماند",

    "نه هر حضوری چنین در دل جا می‌ماند",

    "بعضی آدم‌ها بی‌آنکه خود بدانند",

    "در گوشه‌ای از قلب، عزیز می‌مانند"

];

let poemShown = false;
let poemTimers = [];

// اگر قسمت شعر در HTML وجود داشته باشد
if (poemContainer && poemBtn) {

    // قرار دادن شعر جدید در صفحه
    poemContainer.innerHTML = "";

    poemText.forEach(text => {

        const line = document.createElement("p");

        line.textContent = text;

        poemContainer.appendChild(line);

    });

    // ساخت امضای حسین
    let poemAuthor = document.querySelector(".poem-author");

    if (!poemAuthor) {

        poemAuthor = document.createElement("p");

        poemAuthor.className = "poem-author";
        poemAuthor.textContent = "— حسین";

        poemContainer.insertAdjacentElement(
            "afterend",
            poemAuthor
        );

    }

    // تنظیم ظاهر امضا
    poemAuthor.style.marginTop = "18px";
    poemAuthor.style.marginBottom = "15px";
    poemAuthor.style.color = "#d8bd84";
    poemAuthor.style.fontSize = "11px";
    poemAuthor.style.fontWeight = "normal";
    poemAuthor.style.opacity = "0";
    poemAuthor.style.transform = "translateY(5px)";
    poemAuthor.style.transition =
        "opacity 1s ease, transform 1s ease";

    const poemLines =
        poemContainer.querySelectorAll("p");

    poemBtn.addEventListener("click", () => {

        // پاک کردن تایمرهای قبلی
        poemTimers.forEach(timer => clearTimeout(timer));

        poemTimers = [];

        // اگر شعر قبلاً نمایش داده شده، پنهان شود
        if (poemShown) {

            poemLines.forEach(line => {
                line.classList.remove("shown");
            });

            poemAuthor.style.opacity = "0";
            poemAuthor.style.transform = "translateY(5px)";

            poemBtn.textContent = "خواندن دوباره شعر ✨";

            poemShown = false;

            return;

        }

        // شروع نمایش شعر
        poemShown = true;

        poemBtn.disabled = true;

        poemBtn.textContent =
            "شعر در حال نمایان شدن...";

        poemAuthor.style.opacity = "0";
        poemAuthor.style.transform = "translateY(5px)";

        poemLines.forEach((line, index) => {

            const timer = setTimeout(() => {

                line.classList.add("shown");

                // بعد از آخرین مصرع
                if (index === poemLines.length - 1) {

                    setTimeout(() => {

                        poemAuthor.style.opacity = "1";
                        poemAuthor.style.transform = "translateY(0)";

                    }, 350);

                    poemBtn.disabled = false;

                    poemBtn.textContent =
                        "پنهان کردن شعر";

                }

            }, index * 650);

            poemTimers.push(timer);

        });

    });

}


// ==========================================
// پیام غافلگیرکننده
// ==========================================

surpriseBtn?.addEventListener("click", () => {

    if (!surpriseMessage) return;

    const visible =
        surpriseMessage.classList.toggle("visible");

    surpriseBtn.textContent = visible
        ? "بستن پیام"
        : "یک پیام دیگه هم هست... ✨";

    if (visible) {

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

});


// ==========================================
// بارش قلب‌های نورانی
// ==========================================

function createHearts() {

    if (!heartContainer) return;

    const symbols = ["♡", "♥", "❤", "✧"];

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            const heart = document.createElement("span");

            heart.className = "floating-heart";

            heart.textContent =
                symbols[
                    Math.floor(Math.random() * symbols.length)
                ];

            heart.style.left =
                Math.random() * 100 + "%";

            heart.style.fontSize =
                (Math.random() * 18 + 13) + "px";

            heart.style.animationDuration =
                (Math.random() * 2 + 3) + "s";

            heartContainer.appendChild(heart);

            heart.addEventListener("animationend", () => {
                heart.remove();
            });

        }, i * 100);

    }

}

heartBtn?.addEventListener("click", createHearts);


// ==========================================
// نامه دوم مخفی
// ==========================================

function openSecretLetter() {

    if (!secretPassword || !secretLetter || !secretBtn) {
        return;
    }

    const enteredPassword =
        secretPassword.value.trim();

    if (enteredPassword === SECRET_PASSWORD) {

        if (secretError) {
            secretError.textContent = "";
        }

        secretLetter.classList.add("visible");

        secretPassword.value = "";

        secretBtn.textContent = "نامه باز شد ✨";

        secretBtn.disabled = true;

        secretLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        if (secretError) {

            secretError.textContent =
                "رمز درست نیست. دوباره امتحان کن.";

        }

        secretLetter.classList.remove("visible");

        secretPassword.value = "";
        secretPassword.focus();

    }

}

secretBtn?.addEventListener("click", openSecretLetter);

secretPassword?.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        openSecretLetter();
    }

});


// ==========================================
// نت‌های پیانو
// ==========================================

const notes = [

    261.63, 329.63, 392.00, 329.63,

    293.66, 349.23, 440.00, 392.00,

    261.63, 329.63, 392.00, 523.25,

    440.00, 392.00, 329.63, 293.66

];

let noteIndex = 0;


// ==========================================
// پخش نت پیانو
// ==========================================

function playPianoNote(frequency) {

    if (!audioContext || !masterGain) return;

    const osc =
        audioContext.createOscillator();

    const volume =
        audioContext.createGain();

    const now =
        audioContext.currentTime;

    osc.type = "triangle";

    osc.frequency.value = frequency;

    volume.gain.setValueAtTime(0, now);

    volume.gain.linearRampToValueAtTime(
        0.09,
        now + 0.05
    );

    volume.gain.exponentialRampToValueAtTime(
        0.001,
        now + 1.7
    );

    osc.connect(volume);

    volume.connect(masterGain);

    osc.start(now);

    osc.stop(now + 1.8);

}


// ==========================================
// صدای باران
// ==========================================

function createRainSound() {

    const bufferSize =
        audioContext.sampleRate * 3;

    const buffer =
        audioContext.createBuffer(
            1,
            bufferSize,
            audioContext.sampleRate
        );

    const data =
        buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {

        data[i] = Math.random() * 2 - 1;

    }

    rainSource =
        audioContext.createBufferSource();

    rainSource.buffer = buffer;

    rainSource.loop = true;

    const filter =
        audioContext.createBiquadFilter();

    filter.type = "lowpass";

    filter.frequency.value = 1100;

    const rainVolume =
        audioContext.createGain();

    rainVolume.gain.value = 0.10;

    rainSource.connect(filter);

    filter.connect(rainVolume);

    rainVolume.connect(masterGain);

    rainSource.start();

}


// ==========================================
// شروع موسیقی
// ==========================================

async function startMusic() {

    try {

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) {

            alert(
                "مرورگر شما از پخش موسیقی پشتیبانی نمی‌کند."
            );

            return;

        }

        if (!audioContext) {

            audioContext =
                new AudioContextClass();

        }

        if (audioContext.state === "suspended") {

            await audioContext.resume();

        }

        masterGain =
            audioContext.createGain();

        masterGain.gain.setValueAtTime(
            0,
            audioContext.currentTime
        );

        masterGain.gain.linearRampToValueAtTime(
            1,
            audioContext.currentTime + 2
        );

        masterGain.connect(
            audioContext.destination
        );

        createRainSound();

        rain?.classList.add("active");

        noteIndex = 0;

        playPianoNote(notes[noteIndex]);

        melodyTimer = setInterval(() => {

            noteIndex =
                (noteIndex + 1) % notes.length;

            playPianoNote(notes[noteIndex]);

        }, 950);

        musicPlaying = true;

        if (musicBtn) {
            musicBtn.textContent = "توقف موسیقی ■";
        }

    } catch (error) {

        console.error("Music error:", error);

        musicPlaying = false;

        clearInterval(melodyTimer);

        if (rainSource) {

            try {
                rainSource.stop();
            } catch (e) {}

            rainSource = null;

        }

        if (masterGain) {

            masterGain.disconnect();

            masterGain = null;

        }

        rain?.classList.remove("active");

        if (musicBtn) {
            musicBtn.textContent = "خطا در پخش موسیقی";
        }

    }

}


// ==========================================
// توقف موسیقی
// ==========================================

function stopMusic() {

    if (!audioContext || !masterGain) return;

    clearInterval(melodyTimer);

    const oldGain = masterGain;
    const oldRain = rainSource;

    const now = audioContext.currentTime;

    oldGain.gain.cancelScheduledValues(now);

    oldGain.gain.setTargetAtTime(
        0,
        now,
        0.25
    );

    if (oldRain) {

        oldRain.onended = () => {

            oldRain.disconnect();
            oldGain.disconnect();

        };

        oldRain.stop(now + 1.5);

    } else {

        oldGain.disconnect();

    }

    rainSource = null;
    masterGain = null;

    musicPlaying = false;

    rain?.classList.remove("active");

    if (musicBtn) {
        musicBtn.textContent = "پخش موسیقی ♫";
    }

}


// ==========================================
// کنترل پخش و توقف موسیقی
// ==========================================

musicBtn?.addEventListener("click", async () => {

    if (!musicPlaying) {

        await startMusic();

    } else {

        stopMusic();

    }

});


// ==========================================
// پایان فایل
// ==========================================
