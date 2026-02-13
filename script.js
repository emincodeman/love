const noBtn = document.getElementById('noBtn');
const yesBtn = document.querySelector('.yes-btn');

// "Hayır" butonu kaçma mantığı
function moveButton() {
    // Ekran boyutlarını al
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;

    // Rastgele yeni pozisyon
    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight);

    // Butonu hareket ettir
    noBtn.style.position = 'fixed'; // Fixed yaparak ekranın herhangi bir yerine gitmesini sağla
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}

// "Evet" butonuna basınca olacaklar
function nextPage() {
    // 1. Butonları ve soruyu gizle
    document.getElementById('btnGroup').style.display = 'none';
    document.getElementById('question').style.display = 'none';

    // 2. GIF'i değiştir (Mutlu kedi)
    document.getElementById('mainGif').src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGIwZHIxNHRjdjZ6dmZhZ3F6bXo0aGZueGk3aDU2bXl6aGZueGk3ZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/T86i6yDyOYz7J6v9uh/giphy.gif";

    // 3. Başarı mesajını göster
    document.getElementById('successMessage').style.display = 'block';

    // 4. Müzik çal 🎵
    var audio = document.getElementById("loveSong");
    audio.volume = 0.3; // Ses çok yüksek olmasın
    audio.play();

    // 5. Konfeti patlat! 🎉
    launchConfetti();
}

function launchConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInOut(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // Konfetileri rastgele yerlerden fırlat
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInOut(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}
