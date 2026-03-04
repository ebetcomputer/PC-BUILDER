// Database komponen (Bisa dikembangkan lebih lanjut)
const components = {
    mobo: [
        { name: "Pilih Motherboard...", price: 0 },
        { name: " ASUS H81 (Bekas-LGA1150/GEN4)", price: 250000 },
        { name: " RX7 H81 (LGA1150/GEN4)", price: 350000 },
        { name: " GIGABYTE H81 (Bekas-LGA1150/GEN4)", price: 450000 },
        { name: " MSI H81 (Bekas-LGA1150/GEN4)", price: 450000 },
        { name: "RX7 H110 Socket LGA 1151 (DDR4)(LGA1151/GEN6)", price: 450000},
        { name: "MSI H110M Pro VDL / Pro-VD / ECO-S01 (DDR4):(LGA1151/GEN6", price: 550000},
        { name: "Asus H110M-K / H110M-E (Bekas-LGA 1151/GEN6)", price: 600000},
        { name: "Gigabyte GA-H110-Gaming 3 G1(Bekas-LGA1151/GEN6)", price: 650000},
        { name: "Gigabyte B150M Series (Support M.2) (LGA1151/GEN6", price: 800000},
        { name: "MSI B150M Gaming Pro(LGA1151/GEN6)", price: 950000},
        { name: "Asus H170 Pro Gaming:(Bekas-LGA 1151/GEN6)", price: 1900000},
        { name: "MSI H310M PRO-M2 PLUS/VH(LGA 1151/GEN8)", price: 1070000},
        { name: "ASUS Prime H310M-K/E(LGA 1151/GEN8)", price: 1100000},
        { name: "Gigabyte H310M-H M.2 2.0 (DDR4)(LGA 1151/GEN8)", price: 1220000},
        { name: "ASUS TUF Gaming/ROG Strix B360/Z370(Bekas-LGA 1151/GEN8)", price: 1500000},
        { name: "MSI MAG B365M MORTAR (Gaming)(LGA 1151/GEN8)", price: 2700000},
        { name: "ASUS PRIME H510M-K(LGA 1200/GEN10)", price: 1275000},
        { name: "ASUS PRIME H510M-E(LGA 1200/GEN10)", price: 1371000},
        { name: "ASUS PRIME H510M-A(LGA 1200/GEN10)", price: 1415000},
        { name: "Gigabyte H510M K V2 (LGA 1200, H510, DDR4-GEN10)", price: 1239000},
        { name: "Gigabyte H510M H (LGA 1200, H510, DDR4-GEN10)", price: 1249000},
        { name: "MSI PRO H410M-B(LGA 1200-DDR4-GEN10)", price: 1185000},
        { name: "MSI PRO H510M-B II(LGA 1200-DDR4-GEN10)", price: 1170000},
        { name: "MSI PRO H610M-E(LGA 1700-DDR4-GEN12-14)", price: 1250000},
        { name: " ASUS Prime H610M-K(LGA 1700-DDR4-GEN12-14)", price: 1300000},
        { name: " Gigabyte B760M DS3H(LGA 1700-DDR4-GEN12-14)", price: 2200000},
        { name: " ASRock B760M Steel Legend WiFi(LGA 1700-DDR4-GEN12-14)", price: 2800000},
        { name: "  MSI MAG Z790 Tomahawk WiFi(LGA 1700-DDR4-GEN12-14)", price: 5500000},
        { name: " ASUS ROG Maximus Z790 Hero(LGA 1700-DDR4-GEN12-14)", price: 13000000},
    ],
    cpu: [
        { name: "Pilih CPU...", price: 0 },
        { name: "Intel Core i5-4590 (GEN4)", price: 250000 },
        { name: "Intel Core i7-4790 (GEN4)", price: 750000 },
        { name: "Intel Core i5-6500 (GEN6)", price: 450000 },
        { name: "Intel Core i7-6700 (GEN6)", price: 1100000 },
        { name: "Intel Core i5-7500 (GEN7)", price: 600000 },
        { name: "Intel Core i7-7700 (GEN7)", price: 1400000 },
        { name: "Intel Core i5-8400 (GEN8)", price: 1100000 },
        { name: "Intel Core i7-8700 (GEN8)", price: 2100000 },
        { name: "Intel Core i5-9400F (GEN9)", price: 1300000 },
        { name: "Intel Core i9-9900K (GEN9)", price: 4500000 },
        { name: "Intel Core i3-10105F (GEN10)", price: 1100000 },
        { name: "Intel Core i5-10400 (GEN10)", price: 2400000 },
        { name: "Intel Core i5-11400F (GEN11)", price: 2100000 },
        { name: "Intel Core i7-11700F (GEN11)", price: 3800000 },
        { name: "Intel Core i3-12100F (GEN12)", price: 1400000 },
        { name: "Intel Core i5-12400F (GEN12)", price: 2500000 },
        { name: "Intel Core i7-12700K (GEN12)", price: 4500000 },
        { name: "Intel Core i9-12900K (GEN12)", price: 6800000 },
        { name: "Intel Core i5-13400F (GEN13)", price: 3200000 },
        { name: "Intel Core i5-13600K (GEN13)", price: 4800000 },
        { name: "Intel Core i7-13700K (GEN13)", price: 6500000 },
        { name: "Intel Core i9-13900K (GEN13)", price: 9200000 },
        { name: "Intel Core i5-14400 (GEN14)", price: 3800000 },
        { name: "Intel Core i5-14600K (GEN14)", price: 5200000 },
        { name: "Intel Core i7-14700K (GEN14)", price: 6900000 },
        { name: "Intel Core i9-14900K (GEN14)", price: 10200000 }
    ],
    gpu: [
        { name: "Pilih GPU...", price: 0 },
        { name: "GT 710 (Office)", price: 900000 },
        { name: "GT 1030 (Office)", price: 1500000 },
        { name: "GTX 1650 (Office)", price: 2300000 },
        { name: "GTX 1660 SUPER (Office)", price: 2800000 },
        { name: "RTX 3050 (6GB)", price: 3200000 },
        { name: "RTX 3050 (8GB)", price: 4200000 },
        { name: "RTX 4060 (GAMING)", price: 4800000 },
        { name: "RTX 5050 (GAMING)", price: 5700000 },
        { name: "RTX 4060TI (GAMING)", price: 7200000 },
        { name: "RTX 5060 (GAMING)", price: 9500000 },
        { name: "RTX 5060TI (GAMING)", price: 12000000 }
    ],
    ram: [
        { name: "Pilih RAM...", price: 0 },
        { name: "4GB DDR3 ", price: 120000 },
        { name: "8GB DDR3 ", price: 200000 },
        { name: "4GB DDR4 ", price: 250000 },
        { name: "8GB DDR4 ", price: 400000 },
        { name: "16GB DDR4 ", price: 850000 },
        { name: "32GB DDR5 ", price: 1800000 }
    ],
    storage: [
        { name: "Pilih Storage...", price: 0 },
        { name: "500GB HDD SATA (SECOND) ", price: 150000 },
        { name: "256GB SSD SATA ", price: 300000 },
        { name: "500GB NVMe M.2 ", price: 650000 },
        { name: "2TB NVMe Gen4 ", price: 2200000 }
    ],

     psu: [
        { name: "Pilih PSU...", price: 0 },
        { name: "PSU LEGACY 400W-80+", price: 310000 },
        { name: "PSU LEGACY 450W-80+", price: 350000 },
        { name: "PSU LEGACY 500W-80+", price: 500000 }
    ],

     heatsink: [
        { name: "Pilih Heatsink...", price: 0 },
        { name: "SNOWMAN HSF CPU COOLER(RGB)", price: 69000 },
        { name: "JUTU CPU FAN 12CM(RGB)", price: 32000 },
        { name: "SNOWMAN HSF CPU COOLER 6HEAT(RGB)", price: 174000 }
    ],

    chasing: [
        { name: "Pilih Chasing...", price: 0 },
        { name: "CASING RAPTOR MX-1 GAMING (RGB)", price: 300000 },
        { name: "CASING PARADOX GAMING (RGB)", price: 343000 }
    ],
    lcd: [
        { name: "Pilih LCD...", price: 0 },
        { name: "MONZA MONITOR(19inch)", price: 635000 },
        { name: "EXPOSE MONITOR-SRGB(19inch)", price: 605000 }
    ],
    keyb: [
        { name: "Pilih KEYBOARD+MOUSE...", price: 0 },
        { name: "QUINTON KEYBOARD COMBO MOUSE", price: 135000 },
        { name: "XIM PC SET KEYBOARD K98 GAMING", price: 110000 }
    ],
};

// Inisialisasi Dropdown
function initOptions() {
    for (let key in components) {
        const select = document.getElementById(key);
        components[key].forEach((item, index) => {
            let option = document.createElement("option");
            option.value = item.price;
            option.text = `${item.name} - Rp ${item.price.toLocaleString('id-ID')}`;
            select.appendChild(option);
        });
    }
}

// Hitung Total
function calculateTotal() {
    const selects = document.querySelectorAll('.component-select');
    let total = 0;
    selects.forEach(select => {
        total += parseInt(select.value);
    });
    
    document.getElementById('total-price').innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

// Event Listeners
document.querySelectorAll('.component-select').forEach(select => {
    select.addEventListener('change', calculateTotal);
});

document.getElementById('reset-btn').addEventListener('click', () => {
    document.querySelectorAll('.component-select').forEach(select => select.selectedIndex = 0);
    calculateTotal();
});



// Jalankan saat halaman dimuat
initOptions();

document.getElementById('pdf-btn').addEventListener('click', () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Konfigurasi Font & Judul
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Daftar Rakitan PC Anda", 20, 20);
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Tanggal: ${new Date().toLocaleDateString('id-ID')}`, 20, 30);
    doc.line(20, 35, 190, 35); // Garis pemisah

    // Ambil data dari semua select
    const categories = ['mobo', 'cpu', 'gpu', 'ram', 'storage', 'psu', 'heatsink', 'chasing', 'lcd', 'keyb'];
    let yPos = 50;
    let totalHarga = 0;

    categories.forEach((id) => {
        const el = document.getElementById(id);
        const label = el.previousElementSibling.innerText; // Mengambil teks <label>
        const selectedText = el.options[el.selectedIndex].text;
        const price = parseInt(el.value);
        
        doc.setFont("helvetica", "bold");
        doc.text(`${label}:`, 20, yPos);
        doc.setFont("helvetica", "normal");
        doc.text(selectedText, 70, yPos);
        
        totalHarga += price;
        yPos += 10;
    });

    // Garis bawah & Total
    doc.line(20, yPos + 5, 190, yPos + 5);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(`Total Estimasi: Rp ${totalHarga.toLocaleString('id-ID')}`, 20, yPos + 15);

    // Footer
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("TOTAL BIAYA HANYALAH GAMBARAN SAJA, TERGANTUNG TOKO!..", 10, 270);
    doc.text("Dibuat menggunakan PC Plan Builder..", 10, 280);
    

    // Simpan File
    doc.save("Rencana_Rakit_PC.pdf");
});