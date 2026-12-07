import type { QuestionItem } from '../types/exam';

export const questionsLimitTrigo: QuestionItem[] = [
  {
    id: 36,
    topic: 'Limit Fungsi Trigonometri',
    indicator: 'Limit trigonometri saat x → 0 menggunakan sifat sin ax / bx',
    stimulus:
      'Perhatikan grafik fungsi $g(x) = \\dfrac{2x^2 + x\\sin 4x}{3x\\sin 2x}$ di sekitar $x = 0$ (dengan sudut $x$ dalam satuan radian).',
    diagram: {
      kind: 'limit_curve',
      xMin: -1.2,
      xMax: 1.2,
      yMin: 0,
      yMax: 1.6,
      holeX: 0,
      holeY: 1,
      fnId: 'q36',
      xLabelStep: 0.5,
      yLabelStep: 0.5,
      caption: 'Perilaku fungsi g(x) di sekitar x = 0 dalam radian',
    },
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 0} \\frac{2x^2 + x\\sin 4x}{3x\\sin 2x}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{1}{3}$',
      B: '$\\dfrac{2}{3}$',
      C: '$1$',
      D: '$2$',
      E: '$3$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit fungsi trigonometri di $x \\to 0$ menggunakan pemfaktoran $x$ dan sifat dasar $\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}$.',
      landasanTeori:
        'Dalam satuan radian, $\\lim_{x \\to 0} \\frac{\\sin u}{u} = 1$, yang berakibat $\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}$. Sebelum menerapkan sifat ini pada bentuk penjumlahan, faktorkan atau bagi pembilang dan penyebut oleh pangkat $x$ yang tepat agar tidak ada faktor nol yang tersisa.',
      rumusPenting: [
        '\\lim_{x \\to 0} \\frac{\\sin ax}{bx} = \\frac{a}{b}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menguji substitusi langsung dan memfaktorkan $x$',
          isi: 'Substitusi $x = 0$ menghasilkan $\\frac{0}{0}$. Keluarkan faktor $x$ pada pembilang: $\\frac{x(2x + \\sin 4x)}{3x\\sin 2x}$.',
        },
        {
          judul: 'Langkah 2. Menyederhanakan $x$ lalu membagi pembilang dan penyebut dengan $x$',
          isi: 'Coret $x$ (untuk $x \\neq 0$) menjadi $\\frac{2x + \\sin 4x}{3\\sin 2x}$. Kemudian bagi pembilang dan penyebut dengan $x$: $\\lim_{x \\to 0} \\frac{\\frac{2x}{x} + \\frac{\\sin 4x}{x}}{3 \\cdot \\frac{\\sin 2x}{x}}$.',
        },
        {
          judul: 'Langkah 3. Menerapkan sifat limit fungsi sinus',
          isi: 'Karena $\\lim_{x \\to 0} \\frac{\\sin 4x}{x} = 4$ dan $\\lim_{x \\to 0} \\frac{\\sin 2x}{x} = 2$, diperoleh $\\frac{2 + 4}{3 \\cdot 2}$.',
        },
        {
          judul: 'Langkah 4. Menyederhanakan hasil',
          isi: '$\\frac{6}{6} = 1$.',
        },
      ],
      pemeriksaan:
        'Untuk $x$ sangat kecil (dalam radian), $\\sin 4x \\approx 4x$ dan $\\sin 2x \\approx 2x$, maka $\\frac{2x^2 + x(4x)}{3x(2x)} = \\frac{6x^2}{6x^2} = 1$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $1$ (Opsi C).',
      ingatRumus: {
        formula: '\\lim_{x \\to 0} \\frac{\\sin ax}{x} = a',
        catatan: 'Sifat limit trigonometri hanya berlaku apabila sudut $x$ dinyatakan dalam satuan radian.',
      },
    },
  },
  {
    id: 37,
    topic: 'Limit Fungsi Trigonometri',
    indicator: 'Limit trigonometri saat x → 0 menggunakan sifat tan ax / bx',
    stimulus: 'Diketahui bentuk limit fungsi tangen saat $x \\to 0$ (dalam satuan radian).',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 0} \\frac{\\tan^2 4x - 2x\\tan 4x}{x\\tan 2x}$ adalah $\\dots$',
    options: {
      A: '$1$',
      B: '$2$',
      C: '$4$',
      D: '$6$',
      E: '$8$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit fungsi trigonometri di $x \\to 0$ dengan pemfaktoran fungsi tangen dan sifat $\\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}$.',
      landasanTeori:
        'Apabila terdapat suku kuadrat trigonometri seperti $\\tan^2 4x$, faktorkan terlebih dahulu faktor persekutuannya lalu pecah menjadi perkalian dua limit yang masing-masing memenuhi sifat dasar tangen di $x \\to 0$.',
      rumusPenting: [
        '\\lim_{x \\to 0} \\frac{\\tan ax}{bx} = \\frac{a}{b}, \\quad \\lim_{x \\to 0} \\frac{\\tan ax}{\\tan bx} = \\frac{a}{b}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Memfaktorkan $\\tan 4x$ pada pembilang',
          isi: 'Tuliskan $\\tan^2 4x - 2x\\tan 4x = \\tan 4x(\\tan 4x - 2x)$, sehingga limit menjadi $\\lim_{x \\to 0} \\frac{\\tan 4x(\\tan 4x - 2x)}{x\\tan 2x}$.',
        },
        {
          judul: 'Langkah 2. Memecah menjadi perkalian dua buah limit',
          isi: 'Kelompokkan menjadi $\\left(\\lim_{x \\to 0} \\frac{\\tan 4x}{\\tan 2x}\\right) \\cdot \\left(\\lim_{x \\to 0} \\frac{\\tan 4x - 2x}{x}\\right)$.',
        },
        {
          judul: 'Langkah 3. Menghitung masing-masing faktor limit',
          isi: 'Faktor pertama: $\\lim_{x \\to 0} \\frac{\\tan 4x}{\\tan 2x} = \\frac{4}{2} = 2$. Faktor kedua: $\\lim_{x \\to 0} \\left(\\frac{\\tan 4x}{x} - 2\\right) = 4 - 2 = 2$.',
        },
        {
          judul: 'Langkah 4. Mengalikan kedua hasil',
          isi: '$2 \\times 2 = 4$.',
        },
      ],
      pemeriksaan:
        'Untuk $x$ kecil, $\\tan 4x \\approx 4x$ dan $\\tan 2x \\approx 2x$, sehingga $\\frac{(4x)^2 - 2x(4x)}{x(2x)} = \\frac{16x^2 - 8x^2}{2x^2} = \\frac{8x^2}{2x^2} = 4$. Benar.',
      kesimpulan: 'Nilai limit tersebut adalah $4$ (Opsi C).',
      ingatRumus: {
        formula: '\\lim_{x \\to 0} \\frac{\\tan ax}{\\tan bx} = \\frac{a}{b}',
        catatan: 'Pastikan setiap faktor hasil pemecahan perkalian memiliki limit yang terdefinisi (bukan $\\frac{0}{0}$).',
      },
    },
  },
  {
    id: 38,
    topic: 'Limit Fungsi Trigonometri',
    indicator: 'Limit yang memuat jumlah fungsi sinus dan tangen',
    stimulus: 'Diketahui bentuk limit fungsi trigonometri yang memuat jumlah dan selisih sinus serta tangen.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin 5x + \\tan 3x + 2x}{3\\tan 2x - \\sin x}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{8}{5}$',
      B: '$\\dfrac{3}{2}$',
      C: '$2$',
      D: '$\\dfrac{5}{2}$',
      E: '$5$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit penjumlahan dan pengurangan fungsi sinus dan tangen di $x \\to 0$.',
      landasanTeori:
        'Karena penjumlahan $\\sin 5x + \\tan 3x + 2x$ tidak dapat dicoret langsung satu per satu terhadap penyebut, langkah aljabar yang sah adalah membagi seluruh suku pembilang dan penyebut dengan $x$ (karena $x \\to 0, x \\neq 0$), lalu menggunakan sifat linearitas limit.',
      rumusPenting: [
        '\\lim_{x \\to 0} \\frac{\\sin ax}{x} = a, \\quad \\lim_{x \\to 0} \\frac{\\tan bx}{x} = b',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Memastikan bentuk tak tentu',
          isi: 'Saat $x = 0$, $\\frac{\\sin 0 + \\tan 0 + 0}{3\\tan 0 - \\sin 0} = \\frac{0}{0}$.',
        },
        {
          judul: 'Langkah 2. Membagi setiap suku pada pembilang dan penyebut dengan $x$',
          isi: '$\\lim_{x \\to 0} \\frac{\\frac{\\sin 5x}{x} + \\frac{\\tan 3x}{x} + \\frac{2x}{x}}{3 \\cdot \\frac{\\tan 2x}{x} - \\frac{\\sin x}{x}}$.',
        },
        {
          judul: 'Langkah 3. Menerapkan sifat limit pada setiap suku',
          isi: 'Substitusikan nilai limit masing-masing suku: $\\frac{5 + 3 + 2}{3(2) - 1}$.',
        },
        {
          judul: 'Langkah 4. Menyederhanakan hasil',
          isi: '$\\frac{10}{6 - 1} = \\frac{10}{5} = 2$.',
        },
      ],
      pemeriksaan:
        'Perhatikan bahwa $+2x$ pada pembilang memberikan kontribusi $+2$ setelah dibagi $x$. Dengan demikian $5 + 3 + 2 = 10$ dan $3(2) - 1 = 5$, hasil akhirnya $2$. Benar.',
      kesimpulan: 'Nilai limit tersebut adalah $2$ (Opsi C).',
      ingatRumus: {
        formula: '\\lim_{x \\to 0} \\frac{\\sin ax + \\tan bx}{\\sin cx + \\tan dx} = \\frac{a + b}{c + d}',
        catatan: 'Bagi seluruh suku pembilang dan penyebut dengan $x$ agar sifat limit dasar berlaku pada tiap suku.',
      },
    },
  },
  {
    id: 39,
    topic: 'Limit Fungsi Trigonometri',
    indicator: 'Limit yang memuat faktor kosinus',
    stimulus:
      'Diketahui suatu fungsi trigonometri di $x \\to 0$ yang memuat perkalian faktor kosinus pada pembilang maupun penyebut.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin 4x \\cdot \\cos 3x + \\tan 2x \\cdot \\cos^2 5x}{3x\\cos 2x}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{2}{3}$',
      B: '$2$',
      C: '$\\dfrac{11}{3}$',
      D: '$6$',
      E: '$\\dfrac{31}{3}$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Peran faktor $\\cos(kx)$ pada limit fungsi trigonometri di $x \\to 0$.',
      landasanTeori:
        'Berbeda dengan $\\sin(0) = 0$ dan $\\tan(0) = 0$ yang menyebabkan bentuk tak tentu, nilai $\\cos(0) = 1 \\neq 0$. Oleh karena itu, faktor perkalian $\\cos(kx)$ tidak menjadi penyebab $\\frac{0}{0}$ dan langsung bernilai $1$ saat $x \\to 0$. Koefisien sudut di dalam $\\cos(kx)$ tidak dikalikan ke hasil limit.',
      rumusPenting: [
        '\\lim_{x \\to 0} \\cos(kx) = \\cos 0 = 1',
        '\\lim_{x \\to 0} \\frac{\\sin ax}{x} = a, \\quad \\lim_{x \\to 0} \\frac{\\tan bx}{x} = b',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menguji substitusi langsung',
          isi: 'Saat $x = 0$, pembilang bernilai $0 \\cdot 1 + 0 \\cdot 1 = 0$ dan penyebut bernilai $0 \\cdot 1 = 0$, sehingga berbentuk $\\frac{0}{0}$.',
        },
        {
          judul: 'Langkah 2. Membagi pembilang dan penyebut dengan $x$',
          isi: '$\\lim_{x \\to 0} \\frac{\\left(\\frac{\\sin 4x}{x}\\right)\\cos 3x + \\left(\\frac{\\tan 2x}{x}\\right)\\cos^2 5x}{3\\cos 2x}$.',
        },
        {
          judul: 'Langkah 3. Mengevaluasi nilai masing-masing limit faktor',
          isi: 'Substitusikan $\\lim_{x \\to 0} \\frac{\\sin 4x}{x} = 4$, $\\lim_{x \\to 0} \\frac{\\tan 2x}{x} = 2$, serta $\\lim_{x \\to 0} \\cos 3x = 1$, $\\lim_{x \\to 0} \\cos^2 5x = 1^2 = 1$, dan $\\lim_{x \\to 0} \\cos 2x = 1$.',
        },
        {
          judul: 'Langkah 4. Menghitung hasil akhir',
          isi: '$\\frac{4(1) + 2(1)}{3(1)} = \\frac{6}{3} = 2$.',
        },
      ],
      pemeriksaan:
        'Uji dengan $x = 0{,}001$ radian: $\\sin(0{,}004)\\cos(0{,}003) \\approx 0{,}004$, $\\tan(0{,}002)\\cos^2(0{,}005) \\approx 0{,}002$, penyebut $0{,}003 \\cos(0{,}002) \\approx 0{,}003$. Hasil bagi $\\approx \\frac{0{,}006}{0{,}003} = 2$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $2$ (Opsi B).',
      ingatRumus: {
        formula: '\\lim_{x \\to 0} \\cos ax = 1',
        catatan: 'Sifat $\\frac{\\sin ax}{x} = a$ dan $\\frac{\\tan ax}{x} = a$ tidak berlaku untuk fungsi kosinus.',
      },
    },
  },
  {
    id: 40,
    topic: 'Limit Fungsi Trigonometri',
    indicator: 'Limit dengan identitas cos 2α = 1 − 2sin² α',
    stimulus: 'Diketahui bentuk limit fungsi trigonometri yang memuat $(1 - \\cos 6x)$ saat $x \\to 0$.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 0} \\frac{1 - \\cos 6x}{\\sin 3x \\cdot \\tan 2x}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{3}{2}$',
      B: '$2$',
      C: '$3$',
      D: '$6$',
      E: '$12$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Transformasi sudut ganda kosinus $\\cos 2\\alpha = 1 - 2\\sin^2 \\alpha$ untuk menyelesaikan limit $x \\to 0$.',
      landasanTeori:
        'Bentuk $1 - \\cos kx$ menyebabkan nilai $0$ pada $x = 0$ dan tidak dapat langsung dicoret seperti sinus atau tangen. Dengan menggunakan identitas sudut ganda $\\cos 2\\alpha = 1 - 2\\sin^2 \\alpha$, diperoleh $1 - \\cos 2\\alpha = 2\\sin^2 \\alpha$ sehingga dapat disederhanakan menggunakan sifat dasar limit trigonometri.',
      rumusPenting: [
        '\\cos 2\\alpha = 1 - 2\\sin^2 \\alpha \\iff 1 - \\cos 2\\alpha = 2\\sin^2 \\alpha',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengubah $1 - \\cos 6x$ menggunakan identitas sudut ganda',
          isi: 'Misalkan $2\\alpha = 6x$, sehingga $\\alpha = 3x$. Maka $1 - \\cos 6x = 2\\sin^2 3x = 2 \\cdot \\sin 3x \\cdot \\sin 3x$.',
        },
        {
          judul: 'Langkah 2. Menyubstitusikan ke dalam limit',
          isi: '$\\lim_{x \\to 0} \\frac{2 \\cdot \\sin 3x \\cdot \\sin 3x}{\\sin 3x \\cdot \\tan 2x}$.',
        },
        {
          judul: 'Langkah 3. Menyederhanakan faktor $\\sin 3x$',
          isi: 'Untuk $x \\to 0, x \\neq 0$, faktor $\\sin 3x$ pada pembilang dan penyebut dapat disederhanakan: $\\lim_{x \\to 0} 2 \\cdot \\frac{\\sin 3x}{\\tan 2x}$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai limit',
          isi: 'Gunakan sifat $\\lim_{x \\to 0} \\frac{\\sin ax}{\\tan bx} = \\frac{a}{b}$: $2 \\cdot \\frac{3}{2} = 3$.',
        },
      ],
      pemeriksaan:
        'Uji untuk $x = 0{,}01$ radian: $1 - \\cos(0{,}06) \\approx \\frac{0{,}06^2}{2} = 0{,}0018$. Penyebut $\\sin(0{,}03)\\tan(0{,}02) \\approx 0{,}03 \\times 0{,}02 = 0{,}0006$. Hasil bagi $= \\frac{0{,}0018}{0{,}0006} = 3$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $3$ (Opsi C).',
      ingatRumus: {
        formula: '1 - \\cos 2\\alpha = 2\\sin^2 \\alpha',
        catatan: 'Sudut pada $\\sin^2 \\alpha$ selalu setengah dari sudut pada $\\cos 2\\alpha$ (misal $6x$ menjadi $3x$).',
      },
    },
  },
];
