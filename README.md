# SkenarioEdu

**Interactive Branching Scenario Builder & Player** untuk pembelajaran berbasis skenario (*Scenario-Based Learning*).

Peserta belajar mengambil keputusan dalam situasi nyata, langsung melihat konsekuensinya, lalu merefleksikan jejak keputusannya. Instruktur bisa menyusun skenario sendiri tanpa menulis kode.

🔗 **Live demo:** https://skenarioedu-aeyziz.vercel.app/

![Tampilan Mode Belajar](docs/screenshots/player.png)

## Fitur

**Mode Belajar (Player)**
- Simulasi keputusan bercabang dengan progress bar dan skor real-time
- Umpan balik langsung (hijau / kuning / merah) beserta poin di setiap pilihan
- Layar evaluasi: total skor, predikat kompetensi, dan jejak keputusan (*decision trail*)
- Laporan hasil belajar siap cetak / simpan sebagai PDF

**Mode Editor (Builder)**
- Kelola metadata, adegan, pilihan jawaban, bobot skor (0/5/10), umpan balik, dan percabangan
- Validasi alur otomatis: dead-end, adegan tanpa ending, adegan tak terjangkau
- Peta Alur (flowchart SVG) untuk mengecek logika percabangan secara visual
- Export / Import skenario (.json) dan simpan otomatis di browser
- **AI Scenario Co-Pilot**: membuat draf skenario dari sebuah topik (OpenAI / Gemini, atau Simulasi Generator tanpa API key)

| Mode Editor | Peta Alur |
| --- | --- |
| ![Mode Editor](docs/screenshots/editor.png) | ![Peta Alur](docs/screenshots/flowchart.png) |

## Landasan desain instruksional

SkenarioEdu menerapkan prinsip *Scenario-Based Learning*:

1. **Konteks autentik**: peserta berperan dalam situasi nyata, bukan sekadar menghafal teori.
2. **Keputusan bercabang**: setiap pilihan membuka jalur berbeda sehingga sebab-akibat terlihat.
3. **Umpan balik langsung** (*immediate feedback*) untuk memperkuat pemahaman.
4. **Refleksi dan pengulangan** lewat jejak keputusan dan fitur ulangi simulasi.

Skenario bawaan: *Simulasi Penanganan Krisis & Komplain Layanan* (8 adegan, 3 ending).

## Teknologi

React · Vite · Tailwind CSS · lucide-react · di-deploy di Vercel

## Menjalankan secara lokal

```bash
git clone https://github.com/Aeyziz/skenarioedu.git
cd skenarioedu
npm install
npm run dev
```

Buka http://localhost:5173 di browser.

## Struktur proyek

```
src/
  App.jsx      # seluruh aplikasi: data skenario, Player, Editor, Flowchart, AI Co-Pilot
  main.jsx     # titik masuk React
  index.css    # Tailwind CSS
```

## Pembuat

**Muhamad Aziz (Aeyziz)**, Teknologi Pendidikan, Fakultas Ilmu Pendidikan, Universitas Negeri Yogyakarta.
