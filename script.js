const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// The text to fall
const textString = "Seni Seviyorum Melike";
// Split into characters or use the whole words. In Matrix it is usually characters.
// Let's use the letters of the sentence + some heart symbols
const characters = textString.split('').concat(['❤','💖','💘','💕','💗']);

const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Siyah arka plan, hafif saydam (iz bırakma efekti)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Kırmızı metin rengi
    ctx.fillStyle = '#ff0000';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 50);

// Window Resize handling for Canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const newColumns = canvas.width / fontSize;
    drops.length = 0;
    for (let x = 0; x < newColumns; x++) {
        drops[x] = 1;
    }
});

// Duck Toggle Logic
const btnShowDuck = document.getElementById('btn-show-duck');
const duckWrapper = document.getElementById('duck-wrapper');

btnShowDuck.addEventListener('click', () => {
    btnShowDuck.style.display = 'none'; // Hide button
    duckWrapper.classList.remove('hidden'); // Show duck
    duckWrapper.style.display = 'block';
    
    // Add a tiny delay to ensure transition works
    setTimeout(() => {
        duckWrapper.style.opacity = 1;
        duckWrapper.style.transform = 'scale(1)';
    }, 50);
});

// 100 Languages
const loveTranslations = [
    "Seni Seviyorum", "I Love You", "Je t'aime", "Te amo", "Ich liebe dich",
    "Ti amo", "Eu te amo", "Я тебя люблю (Ya tebya lyublyu)", "愛してる (Aishiteru)", "사랑해 (Saranghae)",
    "我爱你 (Wǒ ài nǐ)", "أنا أحبك (Ana uhibbuka)", "Mina armastan sind", "Sayang kamu", "Mahal kita",
    "Rakastan sinua", "S'agapo", "Szeretlek", "Ek het jou lief", "T'estimo",
    "Volim te", "Miluji tě", "Jeg elsker dig", "Ik hou van je", "Ma armastan sind",
    "Mahal kita", "Minä rakastan sinua", "Je t'aime", "Te amo", "Ich liebe dich",
    "S'agapo", "Aloha au ia 'oe", "Ani ohev otach", "Main tumse pyar kartha hoon", "Szeretlek",
    "Ég elska þig", "Bahibak", "Taim i' ngra leat", "Ti amo", "Aishiteru",
    "Sarang heyo", "Te amo", "Es tevi milu", "Tave myliu", "Njan ninne premikunnu",
    "Kuv hlub koj", "Bi chamd khairtai", "Kimi o ai shiteru", "Je t'aime", "Ke a go rata",
    "Doset daram", "Kocham Cie", "Amo-te", "Te iubesc", "Ya tebya liubliu",
    "Ljubim te", "Te quiero", "Ninapenda wewe", "Jag älskar dig", "Phom rak khun",
    "Seni Seviyorum", "Ya tebe kahayu", "Em yeu anh", "Milujem ta", "Ljubim te",
    "Mi aime jou", "M'bi fe", "Ndimakukonda", "Ayor anosh'ni", "I doog u",
    "Techihhila", "Ngiyakuthanda", "Ndiyakuthanda", "Mena Tanda Wena", "Kuthanda",
    "Tha gaol agam ort", "Inhobbok", "Rwy'n dy garu di", "Miluji te", "Tjaeri",
    "M'eniki", "Aheri", "Ndi kufuna", "Niyakuthanda", "Ndingakuthanda",
    "Bihibak", "Kanu tangi", "Pena tangi", "Tangi tik", "Amo-te",
    "Taim i' ngra leat", "M'bi fe", "N'y t'aimer", "Ou te alofa ia te oe", "Ua Here Vau Ia Oe",
    "Tom ho'ichema", "Nu' umi love", "M'bi fe", "Te ubesk", "Kuv hlub koj"
];

// Modal Logic
const btnClickMe = document.getElementById('btn-click-me');
const modal = document.getElementById('fullscreen-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const languagesContainer = document.getElementById('languages-container');

function createLanguageItems() {
    languagesContainer.innerHTML = ''; // Clear existing
    // Shuffle Array for fun
    const shuffled = loveTranslations.sort(() => 0.5 - Math.random());
    
    shuffled.forEach((translation, index) => {
        const div = document.createElement('div');
        div.className = 'lang-item';
        div.textContent = translation;
        div.style.animationDelay = `${index * 0.05}s`; // Staggered fade in
        languagesContainer.appendChild(div);
    });
}

btnClickMe.addEventListener('click', () => {
    modal.classList.remove('hidden');
    createLanguageItems();
});

btnCloseModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

// Close when clicking outside of modal content
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});
