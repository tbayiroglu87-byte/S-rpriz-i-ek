window.onload = () => {
    const startBtn = document.getElementById("start-btn");
    const introScreen = document.getElementById("intro-screen");
    const gardenContainer = document.getElementById("garden-container");

    // Başlangıçta her şeyin durduğundan emin oluyoruz
    document.body.classList.add("not-loaded");

    startBtn.addEventListener("click", () => {
        // 1. Giriş ekranını yavaşça yok et (Sola yukarı kayarak)
        introScreen.classList.add("fade-out");

        // 2. Çiçek bahçesini görünür yap (Opaklığı aç)
        gardenContainer.style.opacity = "1";
        
        // Çiçeklerin üzerine tıklanabilir olmasını sağla
        gardenContainer.style.pointerEvents = "all";

        // 3. Animasyonları başlat (1 saniye sonra, yazının kaybolmasını bekler)
        setTimeout(() => {
            document.body.classList.remove("not-loaded");
        }, 1000);
    });
};