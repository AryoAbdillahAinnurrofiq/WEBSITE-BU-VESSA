document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // DARK MODE TOGGLE
    // ===============================
    const toggleBtn = document.getElementById("toggleTheme");
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        toggleBtn.textContent =
            document.body.classList.contains("dark")
                ? "☀️ Light Mode"
                : "🌙 Dark Mode";
    });

    // ===============================
    // ELEMENT SELECTOR
    // ===============================
    const btnSimulasi = document.getElementById("btnSimulasi");
    const inputFilm = document.getElementById("judulFilm");
    const selectAlgoritma = document.getElementById("algoritma");
    const selectUkuran = document.getElementById("ukuranData");

    const statusText = document.querySelector(".result p:nth-child(2) strong");
    const indexText = document.querySelector(".result p:nth-child(3) strong");
    const timeText = document.querySelector(".result p:nth-child(4) strong");

    // ===============================
    // DATA EKSPERIMEN
    // ===============================
    const eksperimen = {
        10: { iteratif: 2, rekursif: 4 },
        100: { iteratif: 8, rekursif: 15 },
        1000: { iteratif: 45, rekursif: 78 },
        10000: { iteratif: 430, rekursif: 760 }
    };

    // ===============================
    // INISIALISASI GRAFIK (KOSONG)
    // ===============================
    const ctx = document.getElementById("timeChart");
    const chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["10", "100", "1000", "10000"],
            datasets: [
                {
                    label: "Iteratif (μs)",
                    data: [0, 0, 0, 0],
                    borderWidth: 3,
                    tension: 0.4
                },
                {
                    label: "Rekursif (μs)",
                    data: [0, 0, 0, 0],
                    borderWidth: 3,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            animation: {
                duration: 800,
                easing: "easeOutQuart"
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Waktu Eksekusi (μs)"
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: "Ukuran Data"
                    }
                }
            }
        }
    });

    // ===============================
    // SIMULASI
    // ===============================
    btnSimulasi.addEventListener("click", () => {

        const judul = inputFilm.value.trim();
        const algoritma = selectAlgoritma.value;
        const ukuran = parseInt(selectUkuran.value);

        if (judul === "") {
            alert("Masukkan judul film terlebih dahulu!");
            return;
        }

        let index = -1;
        if (judul.startsWith("Film_")) {
            const angka = parseInt(judul.split("_")[1]);
            if (!isNaN(angka) && angka < ukuran) {
                index = angka;
            }
        }

        statusText.textContent = index !== -1 ? "Ditemukan" : "Tidak Ditemukan";
        indexText.textContent = index !== -1 ? index : "-1";

        const waktu =
            algoritma === "Iteratif"
                ? eksperimen[ukuran].iteratif
                : eksperimen[ukuran].rekursif;

        timeText.textContent = waktu + " μs";

        // ===============================
        // RESET + UPDATE GRAFIK
        // ===============================
        chart.data.datasets[0].data = [0, 0, 0, 0];
        chart.data.datasets[1].data = [0, 0, 0, 0];
        chart.update();

        setTimeout(() => {
            chart.data.datasets[0].data = [
                eksperimen[10].iteratif,
                eksperimen[100].iteratif,
                eksperimen[1000].iteratif,
                eksperimen[10000].iteratif
            ];

            chart.data.datasets[1].data = [
                eksperimen[10].rekursif,
                eksperimen[100].rekursif,
                eksperimen[1000].rekursif,
                eksperimen[10000].rekursif
            ];

            chart.update();
        }, 200);
    });

});