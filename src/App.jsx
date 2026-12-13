import React, { useState, useEffect, useRef } from "react";
import {
  GraduationCap, Play, PenTool, Info, X, Clock, Target, Trophy, ChevronRight, RotateCcw,
  CheckCircle, AlertTriangle, XCircle, Route, Flag, Award, Sparkles, Lightbulb, Users, Wrench,
  Plus, Trash2, Layers, User, FileText, ArrowRight, ListChecks, Download, Upload, Printer, GitBranch,
  Wand2, KeyRound, Loader2, Square, Undo2,
} from "lucide-react";

const SCENARIO = {
  id: "krisis-komplain-layanan",
  title: "Simulasi Penanganan Krisis & Komplain Layanan",
  role: "Anda adalah staf Customer Service di Dapur Sekar Catering.",
  objectives: [
    "Menerapkan empati dan mendengarkan aktif saat menghadapi pelanggan yang marah.",
    "Menyusun solusi yang cepat, realistis, dan dapat ditepati.",
    "Mengelola risiko komplain yang menyebar di media sosial secara profesional.",
    "Melakukan service recovery dan tindak lanjut untuk mencegah masalah berulang.",
  ],
  author: "Tim SkenarioEdu",
  duration: "10–15 menit",
  nodes: [
    { id: "n1",
      title: "Telepon Masuk: Pelanggan Marah",
      narrative:
        "Pukul 11.15. Bu Ratna menelepon dengan nada tinggi. Pesanan 50 nasi kotak untuk syukuran rumah barunya terlambat 1 jam, dan 10 kotak berisi menu ayam padahal ia memesan menu ikan untuk tamu yang alergi ayam. Tamu akan datang 45 menit lagi. \"Saya sudah bayar lunas! Bagaimana ini?!\"",
      choices: [
        { text: "Dengarkan sampai selesai, minta maaf dengan tulus, lalu konfirmasi ulang detail masalahnya (jumlah kotak salah, alamat, jam acara).", points: 10, next: "n2",
          feedback: "Tepat. Pelanggan merasa didengar sehingga emosinya mulai turun, dan Anda mendapat data akurat untuk menyusun solusi. Empati + klarifikasi adalah fondasi penanganan komplain." },
        { text: "Jelaskan bahwa keterlambatan terjadi karena jalanan macet parah, jadi sebenarnya bukan kesalahan pihak katering.", points: 5, next: "n3",
          feedback: "Kurang tepat. Penjelasan yang terdengar defensif membuat pelanggan merasa disalahkan. Alasan boleh disampaikan, tetapi setelah permintaan maaf dan solusi, bukan sebagai pembuka." },
        { text: "Minta Bu Ratna menunggu, katakan akan dicek dulu ke dapur, lalu tutup telepon tanpa memberi waktu kabar balik.", points: 0, next: "n3",
          feedback: "Berisiko tinggi. Pelanggan dibiarkan tanpa kepastian saat waktunya sangat sempit. Ketidakpastian adalah pemicu utama kemarahan memuncak." },
      ],
    },
    { id: "n2",
      title: "Menyusun Solusi di Bawah Tekanan",
      narrative:
        "Bu Ratna mulai tenang. Anda mengecek ke dapur: menu ikan masih bisa disiapkan dalam 20 menit, dan ada kurir motor yang siap berangkat. Perjalanan ke lokasi sekitar 15 menit. Waktu Anda sempit dan setiap janji akan diingat pelanggan.",
      choices: [
        { text: "Kirim 10 kotak menu ikan pengganti dengan kurir tercepat, beri estimasi jujur (±35 menit), dan janjikan kabar posisi kurir setiap 10 menit.", points: 10, next: "n4",
          feedback: "Sangat baik. Solusi konkret, waktunya realistis, dan ada komunikasi proaktif. Pelanggan tetap memegang kendali informasi meski masalah belum selesai." },
        { text: "Tawarkan pengembalian dana penuh untuk 10 kotak yang salah tanpa mengirim pengganti.", points: 5, next: "n4",
          feedback: "Cukup. Kompensasi finansial menunjukkan itikad baik, tetapi kebutuhan utama pelanggan (makanan untuk tamu alergi) tidak terpenuhi. Solusi terbaik menjawab kebutuhan, bukan hanya kerugian." },
        { text: "Janjikan semuanya beres dalam 15 menit agar pelanggan senang, tanpa memastikan kemampuan dapur dan kurir.", points: 0, next: "n5",
          feedback: "Keliru. Janji yang tidak bisa ditepati menimbulkan kekecewaan kedua yang lebih besar dari masalah awal. Lebih baik under-promise, over-deliver." },
      ],
    },
    { id: "n3",
      title: "Pelanggan Mengancam Memviralkan",
      narrative:
        "Bu Ratna menelepon lagi, kini lebih marah. Ia sudah mengunggah foto nasi kotak yang salah ke Instagram Story dan menandai akun katering Anda. \"Biar semua orang tahu pelayanan kalian!\" Beberapa pengikut mulai berkomentar.",
      choices: [
        { text: "Ambil alih percakapan: akui kesalahan tanpa berdalih, minta maaf, lalu langsung tawarkan solusi konkret beserta waktunya.", points: 5, next: "n4",
          feedback: "Pemulihan yang baik. Mengakui kesalahan secara terbuka meredakan konflik, dan solusi konkret mengalihkan fokus dari kemarahan ke penyelesaian. Poin tidak penuh karena kesempatan pertama sudah terlewat." },
        { text: "Minta Bu Ratna menghapus unggahannya terlebih dahulu, baru setelah itu masalahnya akan dibantu.", points: 0, next: "n5",
          feedback: "Sangat berisiko. Menjadikan bantuan sebagai syarat terkesan mengancam balik dan memperburuk citra. Fokus pada penyelesaian masalah, bukan menutupi jejak." },
        { text: "Langsung oper telepon ke supervisor tanpa memberi ringkasan masalah.", points: 5, next: "n5",
          feedback: "Kurang tepat. Eskalasi boleh dilakukan, tetapi tanpa ringkasan pelanggan harus mengulang cerita dari awal, dan itu memicu frustrasi baru." },
      ],
    },
    { id: "n4",
      title: "Pemulihan Hubungan (Service Recovery)",
      narrative:
        "Acara Bu Ratna akhirnya berjalan. Keesokan harinya situasi sudah tenang, tetapi kepercayaan pelanggan belum sepenuhnya pulih. Tim dapur juga belum tahu mengapa label menu bisa tertukar.",
      choices: [
        { text: "Hubungi Bu Ratna untuk menanyakan kepuasannya, beri voucher pesanan berikutnya, dan laporkan akar masalah (label tertukar) ke tim dapur.", points: 10, next: "end_good",
          feedback: "Luar biasa. Tindak lanjut personal memulihkan kepercayaan, dan laporan akar masalah mencegah kejadian berulang. Inilah inti service recovery: memperbaiki pelanggan dan memperbaiki sistem." },
        { text: "Kirim pesan template otomatis: \"Terima kasih telah menggunakan layanan kami.\"", points: 5, next: "end_neutral",
          feedback: "Kurang personal. Pesan template setelah insiden terasa tidak peka, seolah tidak ada masalah yang terjadi." },
        { text: "Tidak perlu menghubungi lagi; masalah dianggap selesai karena acara sudah lewat.", points: 0, next: "end_neutral",
          feedback: "Kesempatan terlewat. Tanpa tindak lanjut, pelanggan cenderung tidak kembali, dan akar masalah di dapur tetap tidak tersentuh." },
      ],
    },
    { id: "n5",
      title: "Krisis Memburuk",
      narrative:
        "Kurir tiba terlambat dan tamu sudah makan seadanya. Bu Ratna menulis ulasan bintang 1 di Google Maps lengkap dengan foto, dan unggahannya dibagikan ulang oleh sebuah akun kuliner lokal. Supervisor meminta Anda menanggapi dalam 1 jam.",
      choices: [
        { text: "Balas ulasan secara publik dengan permintaan maaf profesional, sebutkan langkah perbaikan, lalu lanjutkan percakapan via pesan pribadi dengan tawaran kompensasi.", points: 5, next: "n4",
          feedback: "Tepat untuk situasi krisis. Respons publik yang tenang menunjukkan tanggung jawab kepada calon pelanggan lain, sementara detail diselesaikan secara privat." },
        { text: "Balas ulasan dengan kronologi lengkap dan bukti bahwa sebagian besar pesanan sudah benar.", points: 0, next: "end_bad",
          feedback: "Kontraproduktif. Berdebat di ruang publik membuat bisnis terlihat defensif, dan warganet cenderung berpihak pada pelanggan." },
        { text: "Abaikan ulasan tersebut dan berharap segera tenggelam oleh ulasan lain.", points: 0, next: "end_bad",
          feedback: "Keliru. Ulasan negatif tanpa tanggapan dibaca sebagai sikap tidak peduli, dan dampaknya bertahan lama bagi calon pelanggan." },
      ],
    },
    { id: "end_good", ending: true, tone: "good", title: "Pelanggan Setia Kembali",
      narrative: "Bu Ratna mengapresiasi tindak lanjut Anda, menghapus nada keras di unggahannya, bahkan memesan lagi untuk arisan bulan depan. Tim dapur menerapkan pengecekan label ganda sehingga kesalahan serupa tidak terulang." },
    { id: "end_neutral", ending: true, tone: "neutral", title: "Masalah Selesai, Kepercayaan Belum Pulih",
      narrative: "Krisis berhasil diredam, tetapi hubungan dengan pelanggan berakhir datar. Bu Ratna tidak memesan lagi, dan akar masalah di dapur belum ditangani sepenuhnya." },
    { id: "end_bad", ending: true, tone: "bad", title: "Reputasi Tercoreng",
      narrative: "Ulasan negatif terus menyebar dan beberapa calon pelanggan membatalkan pesanan. Manajemen mengevaluasi prosedur penanganan komplain di seluruh tim." },
  ],
};

// ===== Utilitas =====
const level = (p) => (p >= 8 ? "high" : p >= 4 ? "mid" : "low");
const FEEDBACK_STYLE = {
  high: { box: "bg-emerald-50 border-emerald-300 text-emerald-900", badge: "bg-emerald-600", Icon: CheckCircle, label: "Keputusan Tepat" },
  mid: { box: "bg-amber-50 border-amber-300 text-amber-900", badge: "bg-amber-500", Icon: AlertTriangle, label: "Kurang Optimal" },
  low: { box: "bg-rose-50 border-rose-300 text-rose-900", badge: "bg-rose-600", Icon: XCircle, label: "Berisiko" },
};
const ENDING_STYLE = { good: "from-emerald-500 to-teal-600", neutral: "from-amber-500 to-orange-500", bad: "from-rose-500 to-red-600" };

function predikat(pct) {
  if (pct >= 80) return { label: "Sangat Kompeten", color: "text-emerald-600", note: "Anda menangani krisis dengan empati, solusi realistis, dan tindak lanjut yang matang." };
  if (pct >= 55) return { label: "Cukup Kompeten", color: "text-amber-600", note: "Dasar penanganan sudah ada. Perkuat konsistensi pada solusi dan tindak lanjut." };
  return { label: "Perlu Evaluasi", color: "text-rose-600", note: "Pelajari kembali prinsip empati, janji yang realistis, dan respons krisis publik." };
}

// ===== Komponen =====
function Header({ tab, setTab, onAbout, score, showScore, issues }) {
  const tabs = [
    { id: "player", label: "Mode Belajar (Player)", Icon: Play },
    { id: "editor", label: "Mode Editor (Builder)", Icon: PenTool },
  ];
  return (
    <header className="no-print sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-3 mr-auto">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 grid place-items-center text-white shadow-sm">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">SkenarioEdu</h1>
            <p className="text-xs text-slate-500">Interactive Decision-Based Learning</p>
          </div>
        </div>
        {showScore && (
          <div className="order-2 sm:order-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm" aria-live="polite">
            <Trophy size={16} /> Skor: {score}
          </div>
        )}
        <nav className="order-3 sm:order-2 w-full sm:w-auto flex gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {tabs.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex items-center gap-1.5 whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium transition ${tab === id ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
              <Icon size={16} /> {label} {id === "editor" && <IssueBadge issues={issues} />}
            </button>
          ))}
          <button onClick={onAbout}
            className="flex items-center gap-1.5 whitespace-nowrap px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900">
            <Info size={16} /> Tentang Desain Instruksional
          </button>
        </nav>
      </div>
    </header>
  );
}

function AboutModal({ onClose }) {
  const points = [
    { Icon: Users, t: "Konteks autentik", d: "Peserta belajar ditempatkan dalam peran dan situasi nyata, bukan sekadar menghafal teori." },
    { Icon: Route, t: "Keputusan bercabang", d: "Setiap pilihan membuka jalur berbeda sehingga peserta melihat sebab-akibat keputusannya." },
    { Icon: Lightbulb, t: "Umpan balik langsung", d: "Konsekuensi dijelaskan seketika (immediate feedback) untuk memperkuat pemahaman." },
    { Icon: Wrench, t: "Refleksi & pengulangan", d: "Jejak keputusan di akhir mendorong refleksi; simulasi bisa diulang untuk mencoba strategi lain." },
  ];
  return (
    <div className="fixed inset-0 z-40 bg-slate-900/50 grid place-items-center p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h2 className="text-xl font-bold text-slate-900">Tentang Desain Instruksional</h2>
          <button onClick={onClose} aria-label="Tutup" className="p-1 rounded-lg text-slate-500 hover:bg-slate-100"><X size={20} /></button>
        </div>
        <p className="text-slate-600 mb-4">
          SkenarioEdu menggunakan pendekatan <b>Scenario-Based Learning (SBL)</b>: pembelajaran melalui simulasi situasi nyata
          yang menuntut peserta mengambil keputusan, menerima konsekuensinya, lalu merefleksikan hasilnya.
        </p>
        <ul className="space-y-3">
          {points.map(({ Icon, t, d }) => (
            <li key={t} className="flex gap-3">
              <div className="w-9 h-9 shrink-0 rounded-lg bg-indigo-50 text-indigo-600 grid place-items-center"><Icon size={18} /></div>
              <div><p className="font-semibold text-slate-800">{t}</p><p className="text-sm text-slate-600">{d}</p></div>
            </li>
          ))}
        </ul>
        <button onClick={onClose} className="mt-6 w-full py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">Mengerti</button>
      </div>
    </div>
  );
}

function IntroCard({ s, maxSteps, issues, onStart }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 text-white p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-full mb-3">
          <Sparkles size={14} /> Skenario Bawaan
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold leading-tight">{s.title}</h2>
        <p className="mt-2 text-indigo-100">{s.role}</p>
        {s.author && <p className="mt-3 flex items-center gap-1.5 text-sm text-indigo-200"><User size={14} /> Dibuat oleh {s.author}</p>}
      </div>
      <div className="p-6 sm:p-8 grid gap-6">
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700"><Clock size={16} /> Estimasi {s.duration}</span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700"><Route size={16} /> hingga {maxSteps} keputusan · {s.nodes.length} adegan</span>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-slate-900 mb-3"><Target size={18} className="text-indigo-600" /> Tujuan Pembelajaran</h3>
          <ul className="space-y-2">
            {s.objectives.filter((o) => o.trim()).map((o, i) => (
              <li key={i} className="flex gap-2 text-slate-700">
                <CheckCircle size={18} className="text-indigo-500 shrink-0 mt-0.5" /> {o}
              </li>
            ))}
          </ul>
        </div>
        {issues.some((i) => i.level === "red") && (
          <p className="flex items-start gap-2 text-sm rounded-lg px-3 py-2 bg-amber-50 text-amber-900">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" /> Alur skenario masih memiliki catatan di Mode Editor. Simulasi tetap bisa dicoba; jalur yang terputus akan berhenti di "Alur Terhenti".
          </p>
        )}
        <button onClick={onStart}
          className="justify-self-start flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300">
          <Play size={18} /> Mulai Simulasi
        </button>
      </div>
    </div>
  );
}

function SceneView({ maxSteps, node, step, picked, onPick, onNext, onEnd }) {
  const pct = Math.min(100, Math.round(((step - 1) / maxSteps) * 100) + (picked !== null ? Math.round(100 / maxSteps) : 0));
  const choice = picked !== null ? node.choices[picked] : null;
  const fb = choice && FEEDBACK_STYLE[level(choice.points)];
  return (
    <div className="grid gap-5">
      <div>
        <div className="flex justify-between text-sm text-slate-600 mb-1.5">
          <span className="font-medium">Langkah {step} dari maks. {maxSteps}</span><span>{pct}%</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7">
        <p className="text-xs font-semibold text-indigo-600 mb-1">Situasi</p>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">{node.title}</h2>
        <p className="text-slate-700 leading-relaxed">{node.narrative}</p>
      </div>

      <div className="grid gap-3">
        <p className="text-sm font-semibold text-slate-700">Apa keputusan Anda?</p>
        {!node.choices.length && (
          <div className="rounded-xl border-2 border-dashed border-slate-300 p-4 text-slate-600">
            Adegan ini belum memiliki pilihan jawaban.
            <button onClick={onEnd} className="mt-3 flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold">Akhiri Simulasi <ChevronRight size={16} /></button>
          </div>
        )}
        {node.choices.map((c, i) => {
          const isPicked = picked === i;
          const dim = picked !== null && !isPicked;
          return (
            <button key={i} disabled={picked !== null} onClick={() => onPick(i)}
              className={`text-left flex gap-3 p-4 rounded-xl border-2 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200
                ${isPicked ? "border-indigo-600 bg-indigo-50" : "border-slate-200 bg-white"}
                ${picked === null ? "hover:border-indigo-400 hover:shadow-md" : ""} ${dim ? "opacity-50" : ""}`}>
              <span className={`w-7 h-7 shrink-0 rounded-lg grid place-items-center text-sm font-bold ${isPicked ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-slate-800">{c.text}</span>
            </button>
          );
        })}
      </div>

      {choice && (
        <div className={`rounded-2xl border-2 p-5 ${fb.box}`} role="status">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="flex items-center gap-2 font-bold"><fb.Icon size={20} /> {fb.label}</span>
            <span className={`text-white text-sm font-bold px-3 py-1 rounded-full ${fb.badge}`}>+{choice.points} poin</span>
          </div>
          <p className="leading-relaxed">{choice.feedback}</p>
          <button onClick={onNext} autoFocus
            className="mt-4 flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700">
            Lanjutkan <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

function ResultView({ s, dl, endNode, trail, score, onRestart }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const max = trail.length * 10;
  const pct = max ? Math.round((score / max) * 100) : 0;
  const p = predikat(pct);
  const date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const print = () => { try { window.print(); } catch (e) {} };
  const download = async () => setMsg(await saveFile(dl, `laporan-${slug(name || "peserta")}.html`,
    reportHTML({ s, name, date, score, max, pct, p, endNode, trail }), "text/html"));
  return (
    <div id="report" className="grid gap-5">
      <div className="print-only">
        <h1 className="text-2xl font-bold text-slate-900">Laporan Hasil Belajar</h1>
        <p className="text-slate-500 mb-3">SkenarioEdu · Interactive Decision-Based Learning</p>
        <table className="w-full text-sm border-collapse">
          <tbody>
            {[["Nama Peserta", name || "-"], ["Skenario", s.title], ["Pembuat Skenario", s.author || "-"], ["Tanggal", date]].map(([k, v]) => (
              <tr key={k}><td className="border border-slate-300 px-3 py-1.5 font-semibold bg-slate-100 w-1/3">{k}</td><td className="border border-slate-300 px-3 py-1.5">{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={`rounded-2xl text-white p-6 sm:p-8 bg-gradient-to-br ${ENDING_STYLE[endNode.tone] || ENDING_STYLE.neutral}`}>
        <p className="flex items-center gap-1.5 text-sm font-semibold opacity-90"><Flag size={16} /> Akhir Cerita</p>
        <h2 className="text-2xl sm:text-3xl font-bold mt-1">{endNode.title}</h2>
        <p className="mt-2 opacity-95 leading-relaxed">{endNode.narrative}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1.5"><Trophy size={16} /> Total Skor</p>
          <p className="text-4xl font-bold text-slate-900 mt-1">{score}<span className="text-lg text-slate-400 font-medium"> / {max}</span></p>
          <div className="h-2 bg-slate-200 rounded-full mt-3 overflow-hidden"><div className="h-full bg-indigo-600" style={{ width: `${pct}%` }} /></div>
          <p className="text-sm text-slate-500 mt-1">{pct}% dari skor maksimal jalur Anda</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1.5"><Award size={16} /> Predikat Kompetensi</p>
          <p className={`text-3xl font-bold mt-1 ${p.color}`}>{p.label}</p>
          <p className="text-slate-600 mt-2 text-sm leading-relaxed">{p.note}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4"><Route size={18} className="text-indigo-600" /> Jejak Keputusan (Decision Trail)</h3>
        <ol className="relative border-l-2 border-slate-200 ml-3 space-y-5">
          {trail.map((t, i) => {
            const st = FEEDBACK_STYLE[level(t.points)];
            return (
              <li key={i} className="ml-6">
                <span className={`absolute -left-[13px] w-6 h-6 rounded-full grid place-items-center text-white text-xs font-bold ${st.badge}`}>{i + 1}</span>
                <p className="text-sm font-semibold text-slate-900">{t.title}</p>
                <p className="text-sm text-slate-700 mt-0.5">{t.choice}</p>
                {t.feedback && <p className="print-only text-xs text-slate-500 mt-1">{t.feedback}</p>}
                <span className={`inline-flex items-center gap-1 mt-1 text-xs font-semibold text-white px-2 py-0.5 rounded-full ${st.badge}`}>
                  <st.Icon size={12} /> {st.label} · +{t.points}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="no-print bg-white rounded-2xl border border-slate-200 p-6 shadow-sm grid gap-3">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2"><Printer size={18} className="text-indigo-600" /> Laporan Hasil Belajar</h3>
        <div>
          <label className={lbl} htmlFor="r-name">Nama Peserta</label>
          <input id="r-name" className={inp} value={name} onChange={(e) => setName(e.target.value)} placeholder="Tulis nama Anda" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={print} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-700">
            <Printer size={18} /> Cetak / Simpan Laporan Hasil
          </button>
          <button onClick={download} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50">
            <Download size={18} /> Unduh Laporan Siap Cetak
          </button>
        </div>
        <p className="text-xs text-slate-500">Pilih "Simpan sebagai PDF" pada dialog cetak. Jika dialog cetak tidak muncul (misalnya dalam mode pratinjau), unduh laporan lalu buka filenya; dialog cetak akan terbuka otomatis.</p>
        {msg && <p role="status" className="text-sm text-slate-700">{msg}</p>}
      </div>

      <button onClick={onRestart}
        className="no-print justify-self-start flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
        <RotateCcw size={18} /> Ulangi Simulasi
      </button>
    </div>
  );
}

// ===== Alur & validasi =====
const MAX_CHOICES = 4;
const WEIGHTS = [0, 5, 10];
const TONES = [["good", "Positif"], ["neutral", "Netral"], ["bad", "Negatif"]];
const DEAD_END = { id: "__deadend", ending: true, tone: "neutral", title: "Alur Terhenti",
  narrative: "Simulasi berhenti karena adegan ini belum diarahkan ke adegan berikutnya. Lengkapi alurnya di Mode Editor." };

const byId = (s) => Object.fromEntries(s.nodes.map((n) => [n.id, n]));
const nodeLabel = (s, id) => {
  const i = s.nodes.findIndex((n) => n.id === id);
  return i < 0 ? "—" : `Adegan ${i + 1}: ${s.nodes[i].title || "(tanpa judul)"}`;
};

// Jumlah keputusan terpanjang dari adegan awal (siklus dihentikan), untuk progress bar.
function longestPath(s) {
  const map = byId(s);
  const walk = (id, seen) => {
    const n = map[id];
    if (!n || n.ending || seen.has(id)) return 0;
    const next = new Set(seen).add(id);
    return 1 + Math.max(0, ...n.choices.map((c) => walk(c.next, next)));
  };
  return Math.max(1, walk(s.nodes[0]?.id, new Set()));
}

function validate(s) {
  const map = byId(s);
  const issues = []; // { nodeId, level: "red" | "yellow", msg }
  if (!s.nodes.some((n) => n.ending)) issues.push({ nodeId: null, level: "red", msg: "Belum ada adegan yang ditandai sebagai Ending." });
  const reach = new Set();
  const visit = (id) => {
    const n = map[id];
    if (!n || reach.has(id)) return;
    reach.add(id);
    if (!n.ending) n.choices.forEach((c) => visit(c.next));
  };
  visit(s.nodes[0]?.id);
  s.nodes.forEach((n) => {
    if (!n.title.trim()) issues.push({ nodeId: n.id, level: "yellow", msg: "Judul adegan masih kosong." });
    if (!reach.has(n.id)) issues.push({ nodeId: n.id, level: "yellow", msg: "Adegan ini tidak dapat dijangkau dari adegan awal." });
    if (n.ending) return;
    if (!n.choices.length) issues.push({ nodeId: n.id, level: "red", msg: "Belum ada pilihan jawaban (dead-end)." });
    n.choices.forEach((c, i) => {
      const tag = `Pilihan ${String.fromCharCode(65 + i)}`;
      if (!map[c.next]) issues.push({ nodeId: n.id, level: "red", msg: `${tag} belum diarahkan ke adegan mana pun (dead-end).` });
      else if (c.next === n.id) issues.push({ nodeId: n.id, level: "yellow", msg: `${tag} mengarah ke adegan ini sendiri.` });
      if (!c.text.trim()) issues.push({ nodeId: n.id, level: "yellow", msg: `${tag} belum memiliki teks.` });
    });
  });
  return issues;
}

function IssueBadge({ issues }) {
  if (!issues.length) return null;
  const red = issues.some((i) => i.level === "red");
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${red ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"}`}>
      <AlertTriangle size={12} /> {issues.length}
    </span>
  );
}

// ===== Simpan file, impor JSON, laporan =====
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = (t) => (t || "skenario").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "skenario";

// Di halaman ter-host memakai kapabilitas `downloads`; di tempat lain (React Artifact, file lokal) memakai tautan blob.
async function saveFile(dl, filename, data, mime) {
  if (dl) {
    try { await dl.save({ filename, data }); return "File berhasil disimpan."; }
    catch (e) { return e?.code === "declined" ? "Unduhan dibatalkan." : "Unduhan tidak tersedia di tampilan ini."; }
  }
  try {
    const url = URL.createObjectURL(new Blob([data], { type: mime }));
    const a = Object.assign(document.createElement("a"), { href: url, download: filename });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return "File sedang diunduh.";
  } catch (e) { return "Unduhan tidak tersedia di tampilan ini."; }
}

// File impor berasal dari luar: semua field dicek dan dinormalisasi sebelum dipakai.
function parseScenario(text) {
  let d;
  try { d = JSON.parse(text); } catch (e) { throw new Error("File bukan JSON yang valid."); }
  if (!d || !Array.isArray(d.nodes) || !d.nodes.length) throw new Error("File tidak berisi daftar adegan (nodes).");
  const str = (v) => (typeof v === "string" ? v : "");
  const snap = (p) => (typeof p !== "number" ? 0 : p >= 8 ? 10 : p >= 4 ? 5 : 0);
  const ids = new Set();
  const nodes = d.nodes.map((n, i) => {
    const id = str(n?.id) || `n${i + 1}`;
    if (ids.has(id)) throw new Error(`ID adegan ganda: ${id}`);
    ids.add(id);
    return {
      id, title: str(n.title), narrative: str(n.narrative), ending: !!n.ending,
      tone: ["good", "neutral", "bad"].includes(n.tone) ? n.tone : "neutral",
      choices: (Array.isArray(n.choices) ? n.choices : []).slice(0, MAX_CHOICES)
        .map((c) => ({ text: str(c?.text), feedback: str(c?.feedback), next: str(c?.next), points: snap(c?.points) })),
    };
  });
  return {
    title: str(d.title) || "Skenario Tanpa Judul", role: str(d.role), author: str(d.author), duration: str(d.duration),
    objectives: Array.isArray(d.objectives) ? d.objectives.map(str) : [], nodes,
  };
}

function reportHTML({ s, name, date, score, max, pct, p, endNode, trail }) {
  const rows = trail.map((t, i) => `<li><b>${i + 1}. ${esc(t.title)}</b><br>Keputusan: ${esc(t.choice)}<br>
    <span class="pt">${esc(FEEDBACK_STYLE[level(t.points)].label)} · +${t.points} poin</span>${t.feedback ? `<p>${esc(t.feedback)}</p>` : ""}</li>`).join("");
  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Laporan ${esc(name || "Peserta")} - ${esc(s.title)}</title>
<style>@page{size:A4;margin:16mm}body{font:14px/1.5 system-ui,sans-serif;color:#0f172a;max-width:760px;margin:24px auto;padding:0 16px}
h1{font-size:22px;margin:0}.sub{color:#475569;margin:2px 0 16px}table{border-collapse:collapse;width:100%;margin-bottom:16px}
td{border:1px solid #cbd5e1;padding:6px 10px}td:first-child{width:34%;background:#f1f5f9;font-weight:600}
.big{display:flex;gap:12px;margin-bottom:16px}.big div{flex:1;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px}
.big b{display:block;font-size:24px}ol{list-style:none;padding:0}li{border-left:3px solid #4f46e5;padding:4px 12px;margin-bottom:12px;break-inside:avoid}
li p{margin:4px 0 0;color:#475569}.pt{font-size:12px;font-weight:700;color:#4338ca}footer{color:#64748b;font-size:12px;margin-top:24px}</style></head>
<body><h1>Laporan Hasil Belajar</h1><p class="sub">SkenarioEdu · Interactive Decision-Based Learning</p>
<table><tr><td>Nama Peserta</td><td>${esc(name || "-")}</td></tr><tr><td>Skenario</td><td>${esc(s.title)}</td></tr>
<tr><td>Pembuat Skenario</td><td>${esc(s.author || "-")}</td></tr><tr><td>Tanggal</td><td>${esc(date)}</td></tr>
<tr><td>Akhir Cerita</td><td>${esc(endNode.title)}</td></tr></table>
<div class="big"><div>Total Skor<b>${score} / ${max} (${pct}%)</b></div><div>Predikat Kompetensi<b>${esc(p.label)}</b>${esc(p.note)}</div></div>
<h2 style="font-size:16px">Jejak Keputusan</h2><ol>${rows}</ol>
<footer>Dicetak dari SkenarioEdu. Tekan Ctrl+P (Cmd+P di Mac) lalu pilih "Simpan sebagai PDF".</footer>
<script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script></body></html>`;
}

const PRINT_CSS = `
.print-only{display:none}
@media print{
  @page{size:A4;margin:14mm}
  *{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-shadow:none!important}
  body,.min-h-screen{background:#fff!important}
  .no-print{display:none!important}
  .print-only{display:block!important}
  main{max-width:none!important;padding:0!important}
  #report{gap:12px!important}
  #report > *{break-inside:avoid}
  #report li{break-inside:avoid}
}`;

// ===== Peta Alur (Flowchart) =====
const EDGE_COLOR = { high: "#059669", mid: "#d97706", low: "#e11d48", dead: "#e11d48" };

function Flowchart({ s, issues, onOpen }) {
  const W = 200, H = 78, CX = 290, RY = 116, P = 30;
  const map = byId(s);
  const depth = { [s.nodes[0].id]: 0 };
  const q = [s.nodes[0].id];
  while (q.length) {
    const id = q.shift();
    if (map[id].ending) continue;
    map[id].choices.forEach((c) => {
      if (map[c.next] && depth[c.next] === undefined) { depth[c.next] = depth[id] + 1; q.push(c.next); }
    });
  }
  const maxD = Math.max(...Object.values(depth));
  const cols = [];
  s.nodes.forEach((n) => { const d = depth[n.id] ?? maxD + 1; (cols[d] = cols[d] || []).push(n.id); });
  const pos = {};
  cols.forEach((ids, d) => (ids || []).forEach((id, i) => (pos[id] = { x: P + d * CX, y: P + 24 + i * RY })));
  const rows = Math.max(...cols.map((c) => (c ? c.length : 0)));
  const width = P * 2 + (cols.length - 1) * CX + W + 60;
  const height = P + 24 + rows * RY + 90;
  const orphanCol = cols.length > maxD + 1 ? maxD + 1 : -1;

  const edges = [];
  s.nodes.forEach((n) => {
    if (n.ending) return;
    const a = pos[n.id], k = n.choices.length;
    n.choices.forEach((c, i) => {
      const x1 = a.x + W, y1 = a.y + (H * (i + 1)) / (k + 1);
      const letter = String.fromCharCode(65 + i);
      const b = pos[c.next];
      if (!b) { edges.push({ dead: true, x1, y1, letter, text: c.text }); return; }
      const x2 = b.x, y2 = b.y + H / 2;
      let c1, c2;
      if (b.x > a.x) { const m = (x2 - x1) / 2; c1 = [x1 + m, y1]; c2 = [x2 - m, y2]; }
      else { const drop = Math.max(a.y, b.y) + H + 40 + i * 14; c1 = [x1 + 110, drop]; c2 = [x2 - 110, drop]; }
      const mx = (x1 + 3 * c1[0] + 3 * c2[0] + x2) / 8, my = (y1 + 3 * c1[1] + 3 * c2[1] + y2) / 8;
      edges.push({ d: `M${x1},${y1} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${x2},${y2}`, lv: level(c.points), mx, my, letter, pts: c.points, text: c.text, to: nodeLabel(s, c.next) });
    });
  });
  const cut = (t, n) => (t.length > n ? t.slice(0, n - 1) + "…" : t);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 grid gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
        <h2 className="flex items-center gap-2 font-bold text-slate-900 mr-auto"><GitBranch size={18} className="text-indigo-600" /> Peta Alur Percabangan</h2>
        {[["high", "Skor 10"], ["mid", "Skor 5"], ["low", "Skor 0"]].map(([k, t]) => (
          <span key={k} className="flex items-center gap-1.5"><span className="w-6 h-1 rounded" style={{ background: EDGE_COLOR[k] }} /> {t}</span>
        ))}
        <span className="flex items-center gap-1.5"><span className="w-6 border-t-2 border-dashed border-rose-600" /> Dead-end</span>
      </div>
      <p className="text-sm text-slate-500">Kolom dibaca dari kiri (adegan awal) ke kanan. Panah melengkung ke bawah berarti kembali ke adegan sebelumnya. Klik kotak adegan untuk mengeditnya.</p>
      <div className="overflow-auto rounded-xl bg-slate-50 border border-slate-200">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Diagram alur percabangan skenario" style={{ display: "block" }}>
          <defs>
            {Object.entries(EDGE_COLOR).map(([k, c]) => (
              <marker key={k} id={`arw-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 z" fill={c} />
              </marker>
            ))}
          </defs>
          {cols.map((c, d) => c && (
            <text key={d} x={P + d * CX} y={P + 6} fontSize="12" fontWeight="700" fill="#64748b">
              {d === orphanCol ? "Tidak terjangkau" : d === 0 ? "Awal" : `Langkah ${d + 1}`}
            </text>
          ))}
          {edges.map((e, i) => e.dead ? (
            <g key={i}>
              <title>{`Pilihan ${e.letter}: ${e.text || "(kosong)"} → belum diarahkan`}</title>
              <path d={`M${e.x1},${e.y1} h40`} stroke={EDGE_COLOR.dead} strokeWidth="2" strokeDasharray="5 4" fill="none" />
              <text x={e.x1 + 44} y={e.y1 + 4} fontSize="11" fontWeight="700" fill={EDGE_COLOR.dead}>{e.letter}: dead-end</text>
            </g>
          ) : (
            <path key={i} d={e.d} stroke={EDGE_COLOR[e.lv]} strokeWidth="2" fill="none" opacity="0.85" markerEnd={`url(#arw-${e.lv})`} />
          ))}
          {s.nodes.map((n, i) => {
            const { x, y } = pos[n.id];
            const iss = issues.filter((z) => z.nodeId === n.id);
            const red = iss.some((z) => z.level === "red");
            const start = i === 0;
            const open = () => onOpen(n.id);
            return (
              <g key={n.id} transform={`translate(${x},${y})`} role="button" tabIndex={0} style={{ cursor: "pointer" }}
                onClick={open} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open())}>
                <title>{`${nodeLabel(s, n.id)}${iss.length ? "\n" + iss.map((z) => "• " + z.msg).join("\n") : ""}`}</title>
                <rect width={W} height={H} rx="12" fill={n.ending ? "#1e293b" : start ? "#eef2ff" : "#fff"}
                  stroke={red ? "#e11d48" : start ? "#4f46e5" : n.ending ? "#1e293b" : "#cbd5e1"} strokeWidth={red || start ? 2.5 : 1.5} />
                <text x="12" y="22" fontSize="11" fontWeight="700" fill={n.ending ? "#cbd5e1" : "#64748b"}>
                  {`ADEGAN ${i + 1}${start ? " · AWAL" : ""}${n.ending ? " · ENDING" : ""}`}
                </text>
                <text x="12" y="44" fontSize="13" fontWeight="700" fill={n.ending ? "#fff" : "#0f172a"}>{cut(n.title || "(tanpa judul)", 25)}</text>
                <text x="12" y="64" fontSize="11" fill={n.ending ? "#94a3b8" : "#64748b"}>
                  {n.ending ? `Nuansa: ${(TONES.find((t) => t[0] === n.tone) || TONES[1])[1]}` : `${n.choices.length} pilihan`}
                </text>
                {iss.length > 0 && (
                  <g transform={`translate(${W - 14},14)`}>
                    <circle r="10" fill={red ? "#e11d48" : "#f59e0b"} />
                    <text textAnchor="middle" y="4" fontSize="11" fontWeight="700" fill="#fff">{iss.length}</text>
                  </g>
                )}
              </g>
            );
          })}
          {edges.filter((e) => !e.dead).map((e, i) => (
            <g key={i} transform={`translate(${e.mx},${e.my})`}>
              <title>{`Pilihan ${e.letter} (+${e.pts}): ${e.text || "(kosong)"} → ${e.to}`}</title>
              <rect x="-22" y="-11" width="44" height="22" rx="11" fill="#fff" stroke={EDGE_COLOR[e.lv]} strokeWidth="1.5" />
              <text textAnchor="middle" y="4" fontSize="11" fontWeight="700" fill={EDGE_COLOR[e.lv]}>{`${e.letter} +${e.pts}`}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

// ===== AI Scenario Co-Pilot =====
const AUDIENCES = [
  ["sekolah", "Siswa SMP/SMA", { peran: "siswa", mentor: "guru", rekan: "teman sekelas", tempat: "sekolah" }],
  ["mahasiswa", "Mahasiswa", { peran: "mahasiswa", mentor: "dosen", rekan: "teman satu kelompok", tempat: "kampus" }],
  ["profesional", "Karyawan/Profesional", { peran: "karyawan", mentor: "atasan", rekan: "rekan kerja", tempat: "kantor" }],
];

const AI_SCHEMA_PROMPT = `You are an expert instructional designer. Create a branching, scenario-based learning simulation written entirely in Bahasa Indonesia.
Return ONLY one JSON object (no markdown, no commentary) with exactly this shape:
{"title": string, "role": string (one sentence: the learner's role and setting), "duration": string (e.g. "10–15 menit"), "objectives": [3 to 4 strings],
 "nodes": [{"id": string, "title": string, "narrative": string (2-4 sentences, a concrete situation with names and details), "ending": boolean, "tone": "good" | "neutral" | "bad", "choices": [{"text": string, "points": 0 | 5 | 10, "feedback": string (1-2 sentences: the consequence and the principle behind it), "next": string (the id of another node)}]}]}
Rules:
- The FIRST node in the array is the starting scene.
- 5 to 7 decision nodes (ending: false) with 2 or 3 choices each, plus exactly 3 ending nodes (ending: true, choices: []) with tones "good", "neutral" and "bad".
- Every choice.next must be the id of a node in the array; every node must be reachable from the first node; no dead ends.
- Each decision node has exactly one best choice (points 10); the others are partly right (5) or wrong/risky (0).
- Include an optimal path, a less appropriate path, and a recovery path that lets a learner who chose badly get back on track.
- Situations, vocabulary and difficulty must fit the target audience.`;

const aiUserPrompt = (topic, aud) => `Topik pelatihan: ${topic}\nTarget peserta: ${aud}`;

// Generator simulasi: template bercabang yang diisi topik & peserta, tanpa internet atau API key.
function simulateScenario(topic, audKey) {
  const [, audLabel, a] = AUDIENCES.find((x) => x[0] === audKey) || AUDIENCES[1];
  const T = topic.trim();
  const t = T.charAt(0).toLowerCase() + T.slice(1);
  const C = (text, points, next, feedback) => ({ text, points, next, feedback });
  return {
    title: `Simulasi ${T.charAt(0).toUpperCase() + T.slice(1)}`,
    role: `Anda berperan sebagai ${a.peran} yang harus mengambil keputusan terkait ${t} di ${a.tempat}.`,
    author: "AI Co-Pilot (Simulasi)",
    duration: "10–15 menit",
    objectives: [
      `Mengidentifikasi prinsip dan pedoman utama dalam ${t}.`,
      `Mengambil keputusan yang tepat dan bertanggung jawab saat menghadapi situasi terkait ${t}.`,
      `Merefleksikan konsekuensi setiap keputusan bagi diri sendiri dan orang lain.`,
    ],
    nodes: [
      { id: "s1", title: "Situasi Awal", narrative: `Hari ini ${a.mentor} memberikan tugas yang berkaitan langsung dengan ${t}. Waktunya terbatas, dan ${a.rekan} Anda menyarankan jalan pintas yang belum tentu sesuai pedoman. Apa langkah pertama Anda?`,
        choices: [
          C(`Pelajari dulu pedoman dan prinsip ${t} yang berlaku sebelum mulai bekerja.`, 10, "s2", "Tepat. Memahami pedoman sejak awal mencegah kesalahan dan membuat keputusan berikutnya lebih terarah."),
          C(`Tanyakan sekilas kepada ${a.rekan} tanpa mengecek sumber resmi.`, 5, "s2", "Cukup. Bertanya itu baik, tetapi informasi tanpa sumber resmi bisa keliru. Selalu cek ulang ke pedoman."),
          C(`Ikuti saran jalan pintas agar tugas cepat selesai.`, 0, "s3", "Berisiko. Jalan pintas yang mengabaikan pedoman sering menimbulkan masalah yang lebih besar di kemudian hari."),
        ] },
      { id: "s2", title: "Menyusun Rencana Tindakan", narrative: `Anda sudah memahami dasar-dasar ${t}. Sekarang Anda perlu menentukan bagaimana tugas ini dikerjakan agar aman, etis, dan sesuai tujuan.`,
        choices: [
          C(`Buat daftar langkah kerja dan konsultasikan bagian yang ragu kepada ${a.mentor}.`, 10, "s4", "Sangat baik. Rencana yang jelas dan konsultasi pada waktu yang tepat menunjukkan sikap profesional."),
          C(`Langsung kerjakan sambil mengingat-ingat pedoman.`, 5, "s4", "Kurang optimal. Tanpa rencana tertulis, ada langkah penting yang mudah terlewat."),
          C(`Tunda pekerjaan sampai mendekati tenggat.`, 0, "s3", "Keliru. Menunda membuat Anda terburu-buru dan cenderung mengabaikan prinsip yang sudah dipelajari."),
        ] },
      { id: "s3", title: "Muncul Masalah", narrative: `Hasil kerja Anda ternyata tidak sesuai prinsip ${t}, dan ${a.mentor} mulai menyadarinya. Beberapa pihak terdampak oleh kesalahan ini.`,
        choices: [
          C(`Akui kesalahan dengan jujur lalu perbaiki sesuai pedoman.`, 5, "s4", "Langkah pemulihan yang baik. Kejujuran dan perbaikan cepat memulihkan kepercayaan, meski kesempatan pertama sudah terlewat."),
          C(`Salahkan ${a.rekan} yang memberi saran.`, 0, "s5", "Kontraproduktif. Melempar kesalahan merusak hubungan dan tidak menyelesaikan masalah."),
          C(`Diam saja dan berharap tidak ada yang memeriksa.`, 0, "s5", "Berbahaya. Menyembunyikan masalah membuat dampaknya membesar dan sulit dikendalikan."),
        ] },
      { id: "s4", title: "Situasi Dilema", narrative: `Saat tugas hampir selesai, Anda melihat ${a.rekan} melakukan tindakan yang jelas bertentangan dengan prinsip ${t}. Ia meminta Anda untuk tidak memberi tahu siapa pun.`,
        choices: [
          C(`Ingatkan dengan sopan, jelaskan risikonya, dan tawarkan bantuan untuk memperbaikinya.`, 10, "e_good", "Luar biasa. Anda menjaga prinsip sekaligus hubungan baik dengan cara yang konstruktif."),
          C(`Biarkan saja karena bukan urusan Anda.`, 5, "e_mid", "Kurang tepat. Diam memang menghindari konflik, tetapi masalahnya tetap ada dan bisa merugikan banyak pihak."),
          C(`Ikut melakukan hal yang sama karena terlihat lebih mudah.`, 0, "s5", "Keliru. Ikut-ikutan melanggar prinsip memperbesar risiko bagi Anda dan orang lain."),
        ] },
      { id: "s5", title: "Konsekuensi & Evaluasi", narrative: `Masalah terkait ${t} kini meluas dan ${a.mentor} meminta penjelasan dari Anda secara langsung.`,
        choices: [
          C(`Jelaskan apa yang terjadi dengan jujur dan ajukan rencana perbaikan yang konkret.`, 5, "e_mid", "Tepat untuk situasi sulit. Tanggung jawab dan rencana konkret menunjukkan Anda belajar dari kesalahan."),
          C(`Membela diri dan menganggap masalahnya tidak serius.`, 0, "e_bad", "Keliru. Sikap defensif menutup kesempatan belajar dan memperburuk penilaian terhadap Anda."),
        ] },
      { id: "e_good", ending: true, tone: "good", title: "Teladan yang Bertanggung Jawab", choices: [],
        narrative: `Tugas selesai dengan baik dan sesuai prinsip ${t}. ${a.mentor.charAt(0).toUpperCase() + a.mentor.slice(1)} mengapresiasi sikap Anda, dan ${a.rekan} belajar dari contoh yang Anda berikan.` },
      { id: "e_mid", ending: true, tone: "neutral", title: "Selesai, tetapi Belum Optimal", choices: [],
        narrative: `Tugas terselesaikan, namun beberapa keputusan Anda belum sepenuhnya mencerminkan prinsip ${t}. Masih ada ruang untuk berkembang.` },
      { id: "e_bad", ending: true, tone: "bad", title: "Perlu Pembinaan Ulang", choices: [],
        narrative: `Keputusan yang diambil menimbulkan dampak negatif. Anda diminta mempelajari kembali pedoman ${t} sebelum mendapat tugas serupa.` },
    ],
    _audience: audLabel,
  };
}

// API eksternal: OpenAI (kunci "sk-...") atau Gemini (kunci "AIza..."). Kunci hanya dipakai untuk panggilan ini.
async function callExternalAI({ key, model, topic, aud, signal }) {
  const gemini = key.startsWith("AIza");
  const name = gemini ? "Gemini" : "OpenAI";
  let res;
  try {
    res = gemini
      ? await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model || "gemini-2.5-flash")}:generateContent`, {
          method: "POST", signal,
          headers: { "Content-Type": "application/json", "x-goog-api-key": key },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: AI_SCHEMA_PROMPT }] },
            contents: [{ role: "user", parts: [{ text: aiUserPrompt(topic, aud) }] }],
            generationConfig: { responseMimeType: "application/json", temperature: 0.8 },
          }),
        })
      : await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST", signal,
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
          body: JSON.stringify({
            model: model || "gpt-4o-mini", temperature: 0.8, response_format: { type: "json_object" },
            messages: [{ role: "system", content: AI_SCHEMA_PROMPT }, { role: "user", content: aiUserPrompt(topic, aud) }],
          }),
        });
  } catch (e) {
    if (e?.name === "AbortError") throw e;
    throw new Error(`Tidak bisa menghubungi server ${name}. Jika aplikasi dibuka sebagai halaman Claude, koneksi ke server luar memang diblokir; gunakan "AI Claude" atau "Simulasi Generator", atau jalankan kode di hosting/komputer sendiri.`);
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const why = body?.error?.message ? `: ${String(body.error.message).slice(0, 200)}` : "";
    throw new Error(res.status === 401 || res.status === 403 ? `API key ${name} ditolak (${res.status})${why}` : `Server ${name} mengembalikan error ${res.status}${why}`);
  }
  const text = gemini ? body?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") : body?.choices?.[0]?.message?.content;
  if (!text) throw new Error(`Jawaban ${name} kosong.`);
  return text.trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
}

const SAMPLE_ERR = {
  not_granted: "Izin memakai Claude belum diberikan di halaman ini.",
  sampling_disabled: "AI Claude tidak tersedia untuk akun ini.",
  rate_limited: "Batas pemakaian tercapai. Coba lagi beberapa saat lagi.",
  invalid_json: "Jawaban AI bukan JSON yang valid. Silakan coba lagi.",
  refused: "AI menolak topik ini. Coba ubah atau perjelas topiknya.",
  session_expired: "Sesi berakhir. Silakan masuk kembali ke Claude.",
};

function AiModal({ onClose, onApply, sample, apiKey, setApiKey }) {
  const [topic, setTopic] = useState("");
  const [aud, setAud] = useState("mahasiswa");
  const [engine, setEngine] = useState(sample ? "claude" : apiKey ? "apikey" : "sim");
  const [model, setModel] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ctl = useRef(null);

  const engines = [
    ...(sample ? [["claude", "AI Claude", "Tanpa API key. Memakai kuota Claude akun Anda (diminta izin saat pertama kali)."]] : []),
    ["apikey", "API Key (OpenAI / Gemini)", "Masukkan API key Anda sendiri. Jenisnya dikenali otomatis dari awalan kunci."],
    ["sim", "Gunakan Simulasi Generator", "Tanpa internet dan tanpa API key; cocok untuk demo presentasi."],
  ];
  const audLabel = (AUDIENCES.find((x) => x[0] === aud) || AUDIENCES[1])[1];
  const provider = apiKey.startsWith("AIza") ? "Gemini" : apiKey ? "OpenAI" : "";

  const generate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return setErr("Isi topik pelatihan terlebih dahulu.");
    if (engine === "apikey" && !apiKey.trim()) return setErr("Masukkan API key, atau pilih Simulasi Generator.");
    setErr(""); setBusy(true);
    ctl.current = new AbortController();
    try {
      let raw;
      if (engine === "sim") {
        await new Promise((r) => setTimeout(r, 700)); // jeda singkat agar demo terasa seperti proses generate
        raw = JSON.stringify(simulateScenario(topic, aud));
      } else if (engine === "claude") {
        raw = JSON.stringify(await sample.json(`${AI_SCHEMA_PROMPT}\n\n${aiUserPrompt(topic, audLabel)}`, { signal: ctl.current.signal, cache: false }));
      } else {
        raw = await callExternalAI({ key: apiKey.trim(), model: model.trim(), topic, aud: audLabel, signal: ctl.current.signal });
      }
      const d = parseScenario(raw);
      d.author = d.author || (engine === "sim" ? "AI Co-Pilot (Simulasi)" : "AI Co-Pilot");
      onApply(d, engine === "sim" ? "Simulasi Generator" : engine === "claude" ? "AI Claude" : provider);
    } catch (e2) {
      if (e2?.code === "cancelled" || e2?.name === "AbortError") setErr("Dihentikan.");
      else setErr(e2?.code ? SAMPLE_ERR[e2.code] || "AI sedang tidak dapat dihubungi. Coba lagi nanti." : e2?.message || "Terjadi kesalahan.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/50 grid place-items-center p-4" onClick={() => !busy && onClose()}>
      <form role="dialog" aria-modal="true" aria-labelledby="ai-h" onSubmit={generate} onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl max-h-[92vh] overflow-y-auto grid gap-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="ai-h" className="text-xl font-bold text-slate-900 flex items-center gap-2"><Wand2 size={20} className="text-indigo-600" /> AI Scenario Co-Pilot</h2>
            <p className="text-sm text-slate-500 mt-1">Buat draf skenario bercabang lengkap dari satu topik, lalu sempurnakan di Editor.</p>
          </div>
          <button type="button" onClick={onClose} disabled={busy} aria-label="Tutup" className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-40"><X size={20} /></button>
        </div>

        <div>
          <label className={lbl} htmlFor="ai-topic">Topik Pelatihan / Pembelajaran</label>
          <input id="ai-topic" className={inp} value={topic} onChange={(e) => setTopic(e.target.value)} disabled={busy} autoFocus
            placeholder='Contoh: "Etika Penggunaan AI bagi Mahasiswa"' />
        </div>
        <div>
          <label className={lbl} htmlFor="ai-aud">Target Peserta</label>
          <select id="ai-aud" className={inp} value={aud} onChange={(e) => setAud(e.target.value)} disabled={busy}>
            {AUDIENCES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
          </select>
        </div>

        <fieldset className="grid gap-2" disabled={busy}>
          <legend className={lbl}>Mesin Generator</legend>
          {engines.map(([v, t, d]) => (
            <label key={v} className={`flex gap-3 p-3 rounded-xl border-2 cursor-pointer ${engine === v ? "border-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-slate-300"}`}>
              <input type="radio" name="engine" value={v} checked={engine === v} onChange={() => setEngine(v)} className="mt-1 w-4 h-4 accent-indigo-600" />
              <span><span className="block font-semibold text-slate-800 text-sm">{t}</span><span className="block text-xs text-slate-500">{d}</span></span>
            </label>
          ))}
        </fieldset>

        {engine === "apikey" && (
          <div className="grid sm:grid-cols-[minmax(0,1fr)_160px] gap-3">
            <div>
              <label className={lbl} htmlFor="ai-key">API Key (OpenAI / Gemini) {provider && <span className="text-indigo-600">· {provider}</span>}</label>
              <input id="ai-key" type="password" autoComplete="off" className={inp} value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-... atau AIza..." />
            </div>
            <div>
              <label className={lbl} htmlFor="ai-model">Model (opsional)</label>
              <input id="ai-model" className={inp} value={model} onChange={(e) => setModel(e.target.value)} placeholder={provider === "Gemini" ? "gemini-2.5-flash" : "gpt-4o-mini"} />
            </div>
            <p className="sm:col-span-2 text-xs text-slate-500 flex gap-1.5"><KeyRound size={14} className="shrink-0 mt-0.5" /> Kunci hanya disimpan sementara selama halaman terbuka (tidak ditulis ke penyimpanan browser) dan dikirim langsung ke server penyedia.</p>
          </div>
        )}

        <p className="text-xs text-amber-800 bg-amber-50 rounded-lg px-3 py-2">Skenario di Editor akan diganti oleh hasil AI. Anda bisa membatalkannya sesudahnya.</p>
        {err && <p role="alert" className="text-sm text-rose-700 bg-rose-50 rounded-lg px-3 py-2">{err}</p>}

        <div className="flex flex-wrap gap-2 justify-end">
          {busy ? (
            <>
              <span className="flex items-center gap-2 text-sm text-slate-600 mr-auto" role="status">
                <Loader2 size={18} className="animate-spin text-indigo-600" /> {engine === "sim" ? "Menyusun template…" : "AI sedang menyusun skenario (bisa 30–90 detik)…"}
              </span>
              <button type="button" onClick={() => ctl.current?.abort()} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold">
                <Square size={16} /> Hentikan
              </button>
            </>
          ) : (
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700">
              <Sparkles size={18} /> Buat Skenario
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// ===== Mode Editor =====
const inp = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-500";
const lbl = "block text-sm font-medium text-slate-700 mb-1";
const newId = () => "n" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

function Editor({ s, setS, issues, onPreview, onReset, dl, sample, apiKey, setApiKey }) {
  const [sel, setSel] = useState(s.nodes[0]?.id);
  const [sure, setSure] = useState(false);
  const [view, setView] = useState("nodes"); // nodes | flow
  const [msg, setMsg] = useState(null); // { ok, text, undo? }
  const [aiOpen, setAiOpen] = useState(false);

  const applyAI = (d, source) => {
    const prev = s;
    setS(d); setSel(d.nodes[0].id); setView("nodes"); setAiOpen(false);
    const n = validate(d).length;
    setMsg({ ok: true, undo: prev, text: `Skenario "${d.title}" dibuat dengan ${source} (${d.nodes.length} adegan${n ? `, ${n} catatan alur perlu dicek` : ""}).` });
  };
  const fileRef = useRef(null);

  const exportJSON = async () => {
    const data = JSON.stringify({ app: "SkenarioEdu", version: 3, ...s }, null, 2);
    setMsg({ ok: true, text: await saveFile(dl, `${slug(s.title)}.json`, data, "application/json") });
  };
  const importJSON = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return setMsg({ ok: false, text: "File terlalu besar (maks. 2 MB)." });
    file.text().then((t) => {
      try {
        const d = parseScenario(t);
        setS(d); setSel(d.nodes[0].id); setView("nodes");
        setMsg({ ok: true, text: `"${d.title}" berhasil dimuat (${d.nodes.length} adegan).` });
      } catch (err) { setMsg({ ok: false, text: `Gagal impor: ${err.message}` }); }
    });
  };
  const node = s.nodes.find((n) => n.id === sel) || s.nodes[0];

  const setMeta = (k, v) => setS({ ...s, [k]: v });
  const setNode = (patch) => setS({ ...s, nodes: s.nodes.map((n) => (n.id === node.id ? { ...n, ...patch } : n)) });
  const setChoice = (i, patch) => setNode({ choices: node.choices.map((c, j) => (j === i ? { ...c, ...patch } : c)) });

  const addNode = () => {
    const n = { id: newId(), title: `Adegan Baru ${s.nodes.length + 1}`, narrative: "", ending: false, tone: "neutral", choices: [] };
    setS({ ...s, nodes: [...s.nodes, n] });
    setSel(n.id);
  };
  const delNode = (id) => {
    if (s.nodes.length <= 1) return;
    const nodes = s.nodes.filter((n) => n.id !== id)
      .map((n) => ({ ...n, choices: n.choices.map((c) => (c.next === id ? { ...c, next: "" } : c)) }));
    setS({ ...s, nodes });
    if (sel === id) setSel(nodes[0].id);
  };
  const addChoice = () => node.choices.length < MAX_CHOICES &&
    setNode({ choices: [...node.choices, { text: "", points: 5, feedback: "", next: "" }] });

  const globalIssues = issues.filter((i) => !i.nodeId);
  const nodeIssues = issues.filter((i) => i.nodeId === node.id);
  const reds = issues.filter((i) => i.level === "red").length;

  return (
    <div className="grid gap-5">
      {/* AI Co-Pilot */}
      <div className="rounded-2xl p-5 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white flex flex-wrap items-center gap-4">
        <div className="w-11 h-11 rounded-xl bg-white/15 grid place-items-center shrink-0"><Wand2 size={22} /></div>
        <div className="mr-auto min-w-0">
          <p className="font-bold">AI Scenario Co-Pilot</p>
          <p className="text-sm text-indigo-100">Ketik topik, pilih target peserta, dan dapatkan draf skenario bercabang dalam sekali klik.</p>
        </div>
        <button onClick={() => setAiOpen(true)} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50">
          <Sparkles size={18} /> Buat Skenario Otomatis dengan AI
        </button>
      </div>
      {aiOpen && <AiModal onClose={() => setAiOpen(false)} onApply={applyAI} sample={sample} apiKey={apiKey} setApiKey={setApiKey} />}

      {/* Ringkasan validasi */}
      <div className={`rounded-2xl border p-4 flex flex-wrap items-center gap-3 ${!issues.length ? "bg-emerald-50 border-emerald-200 text-emerald-800" : reds ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-amber-50 border-amber-200 text-amber-900"}`}>
        {issues.length ? <AlertTriangle size={20} /> : <CheckCircle size={20} />}
        <div className="mr-auto">
          <p className="font-semibold">{issues.length ? `${issues.length} catatan alur (${reds} kritis)` : "Alur valid dan siap diuji coba"}</p>
          {globalIssues.map((g, i) => <p key={i} className="text-sm">{g.msg}</p>)}
        </div>
        <button onClick={onPreview} className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700">
          <Play size={16} /> Uji Coba (Preview)
        </button>
      </div>

      {/* Data skenario */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-wrap items-center gap-2">
        <span className="flex items-center gap-1.5 text-sm text-slate-500 mr-auto"><CheckCircle size={16} className="text-emerald-600" /> Tersimpan otomatis di browser ini</span>
        <button onClick={exportJSON} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50">
          <Download size={16} /> Export Skenario (.json)
        </button>
        <button onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-slate-200 text-slate-700 hover:bg-slate-50">
          <Upload size={16} /> Import Skenario (.json)
        </button>
        <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" onChange={importJSON} />
        <button onClick={() => (sure ? (onReset(), setSure(false), setSel(SCENARIO.nodes[0].id), setMsg({ ok: true, text: "Template bawaan dimuat ulang." })) : setSure(true))} onBlur={() => setSure(false)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border ${sure ? "bg-rose-600 text-white border-rose-600" : "border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
          <RotateCcw size={16} /> {sure ? "Klik lagi: hapus semua perubahan" : "Reset ke Template Bawaan"}
        </button>
        {msg && (
          <p role="status" className={`w-full text-sm flex flex-wrap items-center gap-x-3 gap-y-1 ${msg.ok ? "text-emerald-700" : "text-rose-700"}`}>
            {msg.text}
            {msg.undo && (
              <button onClick={() => { setS(msg.undo); setSel(msg.undo.nodes[0].id); setMsg({ ok: true, text: "Skenario sebelumnya dikembalikan." }); }}
                className="flex items-center gap-1 font-semibold text-indigo-700 hover:underline"><Undo2 size={14} /> Batalkan, kembalikan skenario sebelumnya</button>
            )}
          </p>
        )}
      </div>

      {/* Sub-tab */}
      <div className="flex gap-1 p-1 bg-slate-200/70 rounded-xl w-full sm:w-auto sm:justify-self-start overflow-x-auto">
        {[["nodes", "Adegan & Pilihan", Layers], ["flow", "Peta Alur (Flowchart)", GitBranch]].map(([id, t, Icon]) => (
          <button key={id} onClick={() => setView(id)}
            className={`flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium ${view === id ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-slate-900"}`}>
            <Icon size={16} /> {t}
          </button>
        ))}
      </div>

      {view === "flow" ? <Flowchart s={s} issues={issues} onOpen={(id) => { setSel(id); setView("nodes"); }} /> : <>
      {/* Metadata */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-bold text-slate-900 mb-4"><FileText size={18} className="text-indigo-600" /> Metadata Skenario</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={lbl} htmlFor="m-title">Judul Skenario</label>
            <input id="m-title" className={inp} value={s.title} onChange={(e) => setMeta("title", e.target.value)} />
          </div>
          <div>
            <label className={lbl} htmlFor="m-author">Nama Pembuat</label>
            <input id="m-author" className={inp} value={s.author} onChange={(e) => setMeta("author", e.target.value)} />
          </div>
          <div>
            <label className={lbl} htmlFor="m-dur">Estimasi Waktu</label>
            <input id="m-dur" className={inp} value={s.duration} onChange={(e) => setMeta("duration", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={lbl} htmlFor="m-role">Deskripsi / Peran Peserta</label>
            <textarea id="m-role" rows={2} className={inp} value={s.role} onChange={(e) => setMeta("role", e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={lbl} htmlFor="m-obj">Tujuan Pembelajaran <span className="font-normal text-slate-500">(satu tujuan per baris)</span></label>
            <textarea id="m-obj" rows={4} className={inp} value={s.objectives.join("\n")} onChange={(e) => setMeta("objectives", e.target.value.split("\n"))} />
          </div>
        </div>
      </section>

      {/* Node editor */}
      <div className="grid lg:grid-cols-[280px_minmax(0,1fr)] gap-5 items-start">
        <aside className="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 lg:sticky lg:top-24">
          <h2 className="flex items-center gap-2 font-bold text-slate-900 px-2 py-1 mb-2"><Layers size={18} className="text-indigo-600" /> Daftar Adegan</h2>
          <ul className="grid gap-1 max-h-[60vh] overflow-y-auto">
            {s.nodes.map((n, i) => {
              const active = n.id === node.id;
              return (
                <li key={n.id} className={`flex items-center gap-1 rounded-xl ${active ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-slate-50"}`}>
                  <button onClick={() => setSel(n.id)} className="flex-1 text-left px-3 py-2.5 min-w-0">
                    <span className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-slate-500">Adegan {i + 1}</span>
                      {i === 0 && <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white">Awal</span>}
                      {n.ending && <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-white">Ending</span>}
                      <IssueBadge issues={issues.filter((x) => x.nodeId === n.id)} />
                    </span>
                    <span className={`block truncate text-sm ${active ? "text-indigo-800 font-semibold" : "text-slate-700"}`}>{n.title || "(tanpa judul)"}</span>
                  </button>
                  <button onClick={() => delNode(n.id)} disabled={s.nodes.length <= 1} aria-label={`Hapus adegan ${i + 1}`}
                    className="p-2.5 mr-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 disabled:opacity-30 disabled:hover:bg-transparent">
                    <Trash2 size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
          <button onClick={addNode} className="mt-2 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-dashed border-indigo-300 text-indigo-700 font-semibold text-sm hover:bg-indigo-50">
            <Plus size={16} /> Tambah Adegan Baru
          </button>
        </aside>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 grid gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-bold text-slate-900 mr-auto">Edit {nodeLabel(s, node.id).split(":")[0]}</h2>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer select-none">
              <input type="checkbox" className="w-5 h-5 accent-indigo-600" checked={!!node.ending} onChange={(e) => setNode({ ending: e.target.checked })} />
              Tandai sebagai Adegan Akhir (Ending)
            </label>
          </div>

          {nodeIssues.length > 0 && (
            <ul className="grid gap-1.5">
              {nodeIssues.map((x, i) => (
                <li key={i} className={`flex items-start gap-2 text-sm rounded-lg px-3 py-2 ${x.level === "red" ? "bg-rose-50 text-rose-800" : "bg-amber-50 text-amber-900"}`}>
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" /> {x.msg}
                </li>
              ))}
            </ul>
          )}

          <div>
            <label className={lbl} htmlFor="n-title">Judul Adegan</label>
            <input id="n-title" className={inp} value={node.title} onChange={(e) => setNode({ title: e.target.value })} />
          </div>
          <div>
            <label className={lbl} htmlFor="n-nar">Narasi Situasi</label>
            <textarea id="n-nar" rows={5} className={inp} value={node.narrative} onChange={(e) => setNode({ narrative: e.target.value })} />
          </div>

          {node.ending ? (
            <div>
              <label className={lbl} htmlFor="n-tone">Nuansa Ending</label>
              <select id="n-tone" className={inp} value={node.tone || "neutral"} onChange={(e) => setNode({ tone: e.target.value })}>
                {TONES.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
              <p className="text-sm text-slate-500 mt-2">Adegan Ending tidak memiliki pilihan. Narasi di atas tampil sebagai kesimpulan di Layar Evaluasi.</p>
            </div>
          ) : (
            <div className="grid gap-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold text-slate-900"><ListChecks size={18} className="text-indigo-600" /> Pilihan Jawaban</h3>
                <span className="text-sm text-slate-500">{node.choices.length}/{MAX_CHOICES}</span>
              </div>
              {node.choices.map((c, i) => {
                const dead = !s.nodes.some((n) => n.id === c.next);
                return (
                  <div key={i} className={`rounded-xl border-2 p-4 grid gap-3 ${dead ? "border-rose-200 bg-rose-50/40" : "border-slate-200 bg-slate-50"}`}>
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white grid place-items-center text-sm font-bold">{String.fromCharCode(65 + i)}</span>
                      {dead && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">Dead-end</span>}
                      <button onClick={() => setNode({ choices: node.choices.filter((_, j) => j !== i) })} aria-label={`Hapus pilihan ${String.fromCharCode(65 + i)}`}
                        className="ml-auto p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"><Trash2 size={16} /></button>
                    </div>
                    <div>
                      <label className={lbl} htmlFor={`c-t-${i}`}>Teks Pilihan</label>
                      <textarea id={`c-t-${i}`} rows={2} className={inp} value={c.text} onChange={(e) => setChoice(i, { text: e.target.value })} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <span className={lbl}>Bobot Skor</span>
                        <div className="flex gap-1.5" role="radiogroup">
                          {WEIGHTS.map((w) => {
                            const st = FEEDBACK_STYLE[level(w)];
                            return (
                              <button key={w} role="radio" aria-checked={c.points === w} onClick={() => setChoice(i, { points: w })}
                                className={`flex-1 py-2 rounded-lg text-sm font-bold border-2 ${c.points === w ? `${st.badge} text-white border-transparent` : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"}`}>
                                {w}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <label className={lbl} htmlFor={`c-n-${i}`}>Arahkan ke Adegan Berikutnya</label>
                        <select id={`c-n-${i}`} className={`${inp} ${dead ? "border-rose-400" : ""}`} value={dead ? "" : c.next} onChange={(e) => setChoice(i, { next: e.target.value })}>
                          <option value="">— Pilih adegan —</option>
                          {s.nodes.map((n, k) => (
                            <option key={n.id} value={n.id}>{`Adegan ${k + 1}: ${n.title || "(tanpa judul)"}${n.ending ? " [Ending]" : ""}`}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className={lbl} htmlFor={`c-f-${i}`}>Teks Umpan Balik (Feedback)</label>
                      <textarea id={`c-f-${i}`} rows={2} className={inp} value={c.feedback} onChange={(e) => setChoice(i, { feedback: e.target.value })} />
                    </div>
                    {!dead && (
                      <button onClick={() => setSel(c.next)} className="justify-self-start flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline">
                        Buka {nodeLabel(s, c.next)} <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                );
              })}
              <button onClick={addChoice} disabled={node.choices.length >= MAX_CHOICES}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-dashed border-indigo-300 text-indigo-700 font-semibold text-sm hover:bg-indigo-50 disabled:opacity-40 disabled:hover:bg-transparent">
                <Plus size={16} /> {node.choices.length >= MAX_CHOICES ? `Maksimal ${MAX_CHOICES} pilihan` : "Tambah Pilihan"}
              </button>
            </div>
          )}
        </section>
      </div>
      </>}
    </div>
  );
}

// ===== Aplikasi =====
const STORE = "skenarioedu:draft";
const normalize = (s) => ({ ...s, nodes: s.nodes.map((n) => ({ narrative: "", tone: "neutral", ending: false, choices: [], ...n })) });
const loadDraft = () => {
  try { const d = JSON.parse(localStorage.getItem(STORE)); if (d && d.nodes?.length) return normalize(d); } catch (e) {}
  return normalize(SCENARIO);
};

export default function App() {
  const [s, setS] = useState(loadDraft);
  const [tab, setTab] = useState("player");
  const [about, setAbout] = useState(false);
  const [phase, setPhase] = useState("intro"); // intro | play | result
  const [nodeId, setNodeId] = useState(null);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [trail, setTrail] = useState([]);
  const [dl, setDl] = useState(null);
  const [sample, setSample] = useState(null);
  const [apiKey, setApiKey] = useState(""); // sengaja tidak disimpan ke localStorage

  // Kapabilitas unduhan hanya ada di halaman ter-host; di tempat lain tetap null (fallback tautan blob).
  useEffect(() => {
    window.claude?.use?.("downloads").then(setDl, () => {});
    window.claude?.use?.("sample").then((fn) => setSample(() => fn), () => {}); // fungsi: dibungkus agar tidak dianggap updater
  }, []);

  // Draf editor disimpan di browser ini saja; gagal simpan tidak mengganggu aplikasi.
  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) {} }, [s]);

  const map = byId(s);
  const node = map[nodeId] || DEAD_END;
  const issues = validate(s);
  const maxSteps = longestPath(s);

  const go = (t) => { setTab(t); setPhase("intro"); setPicked(null); window.scrollTo({ top: 0 }); };
  const enter = (id) => { setNodeId(id); setPhase((map[id] || DEAD_END).ending ? "result" : "play"); };
  const start = () => { setPicked(null); setScore(0); setTrail([]); enter(s.nodes[0].id); };
  const pick = (i) => {
    const c = node.choices[i];
    setPicked(i);
    setScore((v) => v + c.points);
    setTrail((t) => [...t, { title: node.title, choice: c.text, points: c.points, feedback: c.feedback }]);
  };
  const next = () => {
    const id = node.choices[picked].next;
    setPicked(null);
    enter(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const reset = () => setS(normalize(SCENARIO));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <style>{PRINT_CSS}</style>
      <Header tab={tab} setTab={go} onAbout={() => setAbout(true)} score={score} issues={issues} showScore={tab === "player" && phase !== "intro"} />
      <main className={`${tab === "editor" ? "max-w-6xl" : "max-w-3xl"} mx-auto px-4 py-6 sm:py-10`}>
        {tab === "editor" ? <Editor s={s} setS={setS} issues={issues} onPreview={() => go("player")} onReset={reset} dl={dl} sample={sample} apiKey={apiKey} setApiKey={setApiKey} /> :
          phase === "intro" ? <IntroCard s={s} maxSteps={maxSteps} issues={issues} onStart={start} /> :
          phase === "play" ? <SceneView maxSteps={maxSteps} node={node} step={trail.length + (picked === null ? 1 : 0)} picked={picked} onPick={pick} onNext={next} onEnd={() => enter(null)} /> :
          <ResultView s={s} dl={dl} endNode={node} trail={trail} score={score} onRestart={start} />}
      </main>
      {about && <AboutModal onClose={() => setAbout(false)} />}
    </div>
  );
}
