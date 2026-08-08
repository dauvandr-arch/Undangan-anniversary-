document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.getElementById("envelope");
    const openBtn = document.getElementById("open-btn");
    const typingTextElement = document.getElementById("typing-text");
    const celebrationContainer = document.getElementById("celebration-container");
    const outerTitle = document.getElementById("outer-title");
    const rsvpSection = document.getElementById("rsvp-section");
    const btnYes = document.getElementById("btn-yes");
    const btnNo = document.getElementById("btn-no");

    // DATA TEKS UNDANGAN
    const messageText = "THE CELEBRATION ✨\n--------------------\n\nAnda diundang untuk menghadiri perayaan akbar:\n\n🏆 2nd ANNIVERSARY EVENT 🏆\n\nMenandai dua tahun perjalanan yang luar biasa bersama.\n\n📅 TGL   : Sabtu, 15 Agustus 2026\n⏰ WAKTU : 19.00 WIB - Selesai\n📍 LOKAS : Grand Ballroom Hall\n\nKehadiran Anda sangat berarti bagi kami.";
    
    let isOpened = false;

    // Fungsi membuka undangan
    openBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isOpened) return;
        
        isOpened = true;
        envelope.classList.add("open");
        outerTitle.style.opacity = "0";

        setTimeout(() => {
            startTypingEffect(messageText, 0);
            startGoldRain();
        }, 1200);
    });

    // Logika Efek Mengetik Otomatis
    function startTypingEffect(text, index) {
        if (index < text.length) {
            if (text.substring(index, index + 2) === "\n\n") {
                typingTextElement.innerHTML += "<br><br>";
                index += 2;
            } else if (text[index] === "\n") {
                typingTextElement.innerHTML += "<br>";
                index++;
            } else {
                typingTextElement.innerHTML += text[index];
                index++;
            }
            
            setTimeout(() => {
                startTypingEffect(text, index);
            }, 40);
        } else {
            // JIKA TEKS SELESAI MENGETIK: Munculkan opsi tombol RSVP
            rsvpSection.classList.add("rsvp-show");
        }
    }

    // INTERAKSI TOMBOL RSVP
    btnYes.addEventListener("click", (e) => {
        e.stopPropagation();
        alert("Terima kasih! Konfirmasi kehadiran Anda berhasil disimpan. Sampai jumpa di lokasi acara! 🎉✨");
    });

    btnNo.addEventListener("click", (e) => {
        e.stopPropagation();
        alert("Terima kasih atas konfirmasinya. Sayang sekali Anda tidak bisa hadir, semoga kita bisa berkumpul di event berikutnya! 🙏");
    });

    // Efek Hujan Serpihan Emas
    function startGoldRain() {
        setInterval(() => {
            const particle = document.createElement("div");
            const width = Math.floor(Math.random() * 6) + 4;
            const height = Math.floor(Math.random() * 12) + 6;
            
            particle.className = "gold-particle";
            particle.style.width = `${width}px`;
            particle.style.height = `${height}px`;
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.animationDuration = `${Math.random() * 2 + 3}s`;
            
            const goldShades = ["#dfb76c", "#ffe89d", "#b98b32", "#f9d976"];
            particle.style.backgroundColor = goldShades[Math.floor(Math.random() * goldShades.length)];

            celebrationContainer.appendChild(particle);

            setTimeout(() => { particle.remove(); }, 5000);
        }, 150);
    }
});
