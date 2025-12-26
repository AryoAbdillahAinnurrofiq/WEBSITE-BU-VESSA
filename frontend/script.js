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
        
        // Update chart colors for dark mode
        updateChartTheme();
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
                    borderColor: "#1e40af",
                    backgroundColor: "rgba(30, 64, 175, 0.1)",
                    borderWidth: 3,
                    tension: 0.4,
                    pointRadius: [3, 3, 3, 3],
                    pointHoverRadius: 8,
                    pointBackgroundColor: "#1e40af",
                    pointBorderWidth: 2,
                    fill: true
                },
                {
                    label: "Rekursif (μs)",
                    data: [0, 0, 0, 0],
                    borderColor: "#dc2626",
                    backgroundColor: "rgba(220, 38, 38, 0.1)",
                    borderWidth: 3,
                    tension: 0.4,
                    pointRadius: [3, 3, 3, 3],
                    pointHoverRadius: 8,
                    pointBackgroundColor: "#dc2626",
                    pointBorderWidth: 2,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            animation: {
                duration: 800,
                easing: "easeOutQuart"
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#374151',
                        font: {
                            size: 14,
                            weight: '600'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y + ' μs';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: "Waktu Eksekusi (μs)",
                        color: '#374151',
                        font: {
                            size: 14,
                            weight: '600'
                        }
                    },
                    ticks: {
                        color: '#6b7280'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: "Ukuran Data",
                        color: '#374151',
                        font: {
                            size: 14,
                            weight: '600'
                        }
                    },
                    ticks: {
                        color: '#6b7280'
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                }
            }
        }
    });

    // ===============================
    // UPDATE CHART THEME (DARK MODE)
    // ===============================
    function updateChartTheme() {
        const isDark = document.body.classList.contains("dark");
        const textColor = isDark ? '#cbd5e1' : '#374151';
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';

        chart.options.plugins.legend.labels.color = textColor;
        chart.options.scales.y.title.color = textColor;
        chart.options.scales.x.title.color = textColor;
        chart.options.scales.y.ticks.color = textColor;
        chart.options.scales.x.ticks.color = textColor;
        chart.options.scales.y.grid.color = gridColor;
        chart.options.scales.x.grid.color = gridColor;

        chart.update('none');
    }

    // ===============================
    // SIMULASI - OPSI B (TAMPILKAN KEDUA ALGORITMA UNTUK PERBANDINGAN)
    // ===============================
    btnSimulasi.addEventListener("click", () => {

        const judul = inputFilm.value.trim();
        const algoritma = selectAlgoritma.value;
        const ukuran = parseInt(selectUkuran.value);

        // Validasi input
        if (judul === "") {
            alert("⚠️ Masukkan judul film terlebih dahulu!");
            return;
        }

        // Cek apakah film ditemukan
        let index = -1;
        if (judul.startsWith("Film_")) {
            const angka = parseInt(judul.split("_")[1]);
            if (!isNaN(angka) && angka < ukuran) {
                index = angka;
            }
        }

        // Update hasil pencarian
        statusText.textContent = index !== -1 ? "Ditemukan" : "Tidak Ditemukan";
        indexText.textContent = index !== -1 ? index : "-1";

        const waktu =
            algoritma === "Iteratif"
                ? eksperimen[ukuran].iteratif
                : eksperimen[ukuran].rekursif;

        timeText.textContent = waktu + " μs";

        // ===============================
        // UPDATE GRAFIK - TAMPILKAN KEDUA ALGORITMA PADA UKURAN DATA YANG DIPILIH
        // ===============================
        
        // Reset semua data ke 0
        const dataIteratif = [0, 0, 0, 0];
        const dataRekursif = [0, 0, 0, 0];
        
        // Tentukan index berdasarkan ukuran data
        const dataIndex = ["10", "100", "1000", "10000"].indexOf(ukuran.toString());
        
        // Set nilai KEDUA algoritma pada ukuran data yang dipilih (untuk perbandingan)
        dataIteratif[dataIndex] = eksperimen[ukuran].iteratif;
        dataRekursif[dataIndex] = eksperimen[ukuran].rekursif;
        
        // Highlight point yang dipilih user dengan ukuran lebih besar
        const pointSizes = [4, 4, 4, 4];
        pointSizes[dataIndex] = 10; // Point yang dipilih lebih besar
        
        // Reset chart terlebih dahulu untuk efek animasi
        chart.data.datasets[0].data = [0, 0, 0, 0];
        chart.data.datasets[1].data = [0, 0, 0, 0];
        chart.data.datasets[0].pointRadius = [3, 3, 3, 3];
        chart.data.datasets[1].pointRadius = [3, 3, 3, 3];
        chart.update();

        // Update dengan data baru setelah delay untuk animasi smooth
        setTimeout(() => {
            chart.data.datasets[0].data = dataIteratif;
            chart.data.datasets[1].data = dataRekursif;
            
            // Highlight algoritma yang dipilih
            if (algoritma === "Iteratif") {
                chart.data.datasets[0].pointRadius = pointSizes;
                chart.data.datasets[1].pointRadius = [4, 4, 4, 4];
            } else {
                chart.data.datasets[0].pointRadius = [4, 4, 4, 4];
                chart.data.datasets[1].pointRadius = pointSizes;
            }
            
            chart.update();
        }, 200);
    });

});