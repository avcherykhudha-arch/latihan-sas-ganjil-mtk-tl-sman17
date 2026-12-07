import type { QuestionItem } from '../types/exam';

export const questionsLimitAljabar: QuestionItem[] = [
  {
    id: 24,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit di satu titik dengan memfaktorkan pembilang dan penyebut',
    stimulus:
      'Perhatikan grafik fungsi rasional $f(x) = \\dfrac{x^3 - 8}{x^2 + x - 6}$ di sekitar $x = 2$ yang memiliki diskontinuitas lubang pada $x = 2$.',
    diagram: {
      kind: 'limit_curve',
      xMin: -1,
      xMax: 5,
      yMin: 0,
      yMax: 4.5,
      holeX: 2,
      holeY: 2.4,
      fnId: 'q24',
      xLabelStep: 1,
      yLabelStep: 1,
      caption: 'Grafik pendekatan nilai fungsi f(x) saat x mendekati 2',
    },
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 + x - 6}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{4}{5}$',
      B: '$\\dfrac{8}{5}$',
      C: '$\\dfrac{12}{5}$',
      D: '$\\dfrac{12}{7}$',
      E: '$4$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit fungsi aljabar bentuk tak tentu $\\frac{0}{0}$ dengan metode pemfaktoran.',
      landasanTeori:
        'Jika substitusi langsung $x = c$ menghasilkan bentuk tak tentu $\\frac{0}{0}$, terdapat faktor persekutuan $(x - c)$ pada pembilang dan penyebut. Untuk suku banyak pangkat tiga, gunakan identitas selisih dua kubus $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ sebelum menyederhanakan.',
      rumusPenting: [
        'a^3 - b^3 = (a - b)(a^2 + ab + b^2)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menguji dengan substitusi langsung',
          isi: 'Substitusikan $x = 2$: $\\frac{2^3 - 8}{2^2 + 2 - 6} = \\frac{8 - 8}{4 + 2 - 6} = \\frac{0}{0}$ (bentuk tak tentu).',
        },
        {
          judul: 'Langkah 2. Memfaktorkan pembilang dan penyebut',
          isi: 'Pembilang: $x^3 - 8 = x^3 - 2^3 = (x - 2)(x^2 + 2x + 4)$. Penyebut: $x^2 + x - 6 = (x - 2)(x + 3)$.',
        },
        {
          judul: 'Langkah 3. Menyederhanakan faktor pembuat nol $(x - 2)$',
          isi: 'Karena $x \\to 2$ berarti $x \\neq 2$, faktor $(x - 2)$ dapat dicoret: $\\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 3)} = \\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x + 3}$.',
        },
        {
          judul: 'Langkah 4. Menentukan nilai limit',
          isi: 'Substitusikan $x = 2$: $\\frac{2^2 + 2(2) + 4}{2 + 3} = \\frac{4 + 4 + 4}{5} = \\frac{12}{5}$.',
        },
      ],
      pemeriksaan:
        'Uji dengan nilai $x$ mendekati $2$, misalnya $x = 2{,}01$: $\\frac{2{,}01^3 - 8}{2{,}01^2 + 2{,}01 - 6} = \\frac{0{,}120601}{0{,}0501} \\approx 2{,}407 \\approx \\frac{12}{5} = 2{,}4$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $\\frac{12}{5}$ (Opsi C).',
      ingatRumus: {
        formula: 'x^3 - a^3 = (x - a)(x^2 + ax + a^2)',
        catatan: 'Suku tengah pada faktor kuadrat adalah $+ax$, bukan $2ax$.',
      },
    },
  },
  {
    id: 25,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit di satu titik dengan memfaktorkan pembilang dan penyebut',
    stimulus:
      'Diketahui $\\displaystyle\\lim_{x \\to 3} \\frac{x^2 + ax - 15}{x^2 - 5x + 6} = b$, dengan $a$ dan $b$ adalah bilangan real.',
    prompt: 'Nilai $a + b$ adalah $\\dots$',
    options: {
      A: '$6$',
      B: '$8$',
      C: '$10$',
      D: '$12$',
      E: '$14$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Syarat eksistensi limit fungsi rasional saat penyebut menuju nol dan pemfaktoran.',
      landasanTeori:
        'Apabila $\\lim_{x \\to c} \\frac{f(x)}{g(x)} = b$ ada (bernilai hingga) dan $\\lim_{x \\to c} g(x) = 0$, maka haruslah $\\lim_{x \\to c} f(x) = 0$ pula (bentuk $\\frac{0}{0}$). Jika pembilang tidak bernilai $0$, hasil bagi akan menuju $\\pm\\infty$ dan tidak mungkin bernilai bilangan real $b$.',
      rumusPenting: [
        '\\lim_{x \\to c} \\frac{f(x)}{g(x)} = b \\in \\mathbb{R} \\text{ dan } g(c) = 0 \\implies f(c) = 0',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengevaluasi nilai penyebut saat $x = 3$',
          isi: 'Substitusikan $x = 3$ ke penyebut: $3^2 - 5(3) + 6 = 9 - 15 + 6 = 0$.',
        },
        {
          judul: 'Langkah 2. Menentukan nilai $a$ dari syarat pembilang bernilai nol',
          isi: 'Agar limit menghasilkan bilangan real $b$, pembilang juga harus bernilai $0$ saat $x = 3$: $3^2 + a(3) - 15 = 0 \\implies 9 + 3a - 15 = 0 \\implies 3a = 6 \\implies a = 2$.',
        },
        {
          judul: 'Langkah 3. Memfaktorkan pembilang dan penyebut',
          isi: 'Substitusikan $a = 2$ sehingga pembilang menjadi $x^2 + 2x - 15 = (x - 3)(x + 5)$, sedangkan penyebut adalah $x^2 - 5x + 6 = (x - 3)(x - 2)$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai $b$',
          isi: '$b = \\lim_{x \\to 3} \\frac{(x - 3)(x + 5)}{(x - 3)(x - 2)} = \\lim_{x \\to 3} \\frac{x + 5}{x - 2} = \\frac{3 + 5}{3 - 2} = \\frac{8}{1} = 8$.',
        },
        {
          judul: 'Langkah 5. Menghitung nilai $a + b$',
          isi: 'Diperoleh $a + b = 2 + 8 = 10$.',
        },
      ],
      pemeriksaan:
        'Cek kembali: dengan $a = 2$, $(x - 3)(x + 5) = x^2 + 2x - 15$. Saat $x = 3$, $\\frac{3 + 5}{3 - 2} = 8$, sehingga $a + b = 2 + 8 = 10$. Benar.',
      kesimpulan: 'Nilai $a + b$ adalah $10$ (Opsi C).',
      ingatRumus: {
        formula: 'f(c) = 0 \\iff (x - c) \\text{ adalah faktor dari } f(x)',
        catatan: 'Gunakan Teorema Faktor untuk menentukan parameter yang belum diketahui terlebih dahulu.',
      },
    },
  },
  {
    id: 26,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit di satu titik yang memuat selisih dua pecahan',
    stimulus: 'Diketahui bentuk limit aljabar yang memuat selisih dua pecahan berikut.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 2} \\left( \\frac{1}{x - 2} - \\frac{4}{x^2 - 4} \\right)$ adalah $\\dots$',
    options: {
      A: '$0$',
      B: '$\\dfrac{1}{4}$',
      C: '$\\dfrac{1}{2}$',
      D: '$1$',
      E: '$\\dfrac{3}{4}$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Limit bentuk tak tentu $\\infty - \\infty$ pada selisih dua pecahan rasional.',
      landasanTeori:
        'Saat $x \\to 2$, kedua suku memiliki penyebut menuju nol sehingga menghasilkan bentuk tak tentu $\\infty - \\infty$. Langkah penyelesaiannya adalah menyamakan penyebut kedua pecahan menggunakan faktor persekutuan terkecil, kemudian memfaktorkan pembilang untuk mencoret pembuat nol.',
      rumusPenting: [
        'x^2 - a^2 = (x - a)(x + a)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengidentifikasi bentuk tak tentu dan memfaktorkan penyebut',
          isi: 'Perhatikan bahwa $x^2 - 4 = (x - 2)(x + 2)$, yang merupakan kelipatan dari penyebut pertama $(x - 2)$.',
        },
        {
          judul: 'Langkah 2. Menyamakan penyebut kedua pecahan',
          isi: 'Kalikan pecahan pertama dengan $\\frac{x + 2}{x + 2}$: $\\frac{1}{x - 2} - \\frac{4}{(x - 2)(x + 2)} = \\frac{(x + 2) - 4}{(x - 2)(x + 2)} = \\frac{x - 2}{(x - 2)(x + 2)}$.',
        },
        {
          judul: 'Langkah 3. Menyederhanakan faktor pembuat nol',
          isi: 'Untuk $x \\neq 2$, coret $(x - 2)$ pada pembilang dan penyebut sehingga tersisa $\\frac{1}{x + 2}$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai limit',
          isi: '$\\lim_{x \\to 2} \\frac{1}{x + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$.',
        },
      ],
      pemeriksaan:
        'Uji dengan $x = 2{,}001$: $\\frac{1}{0{,}001} - \\frac{4}{4{,}004001 - 4} = 1000 - \\frac{4}{0{,}004001} \\approx 1000 - 999{,}75006 = 0{,}24994 \\approx \\frac{1}{4}$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $\\frac{1}{4}$ (Opsi B).',
      ingatRumus: {
        formula: '\\frac{A}{P} - \\frac{B}{PQ} = \\frac{AQ - B}{PQ}',
        catatan: 'Jangan menghitung limit masing-masing pecahan secara terpisah jika menghasilkan bentuk $\\infty - \\infty$.',
      },
    },
  },
  {
    id: 27,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit di satu titik yang memuat selisih dua pecahan',
    stimulus: 'Perhatikan bentuk selisih dua pecahan rasional saat $x$ mendekati $1$.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to 1} \\left( \\frac{3}{1 - x^3} - \\frac{1}{1 - x} \\right)$ adalah $\\dots$',
    options: {
      A: '$-1$',
      B: '$0$',
      C: '$\\dfrac{1}{3}$',
      D: '$1$',
      E: '$3$',
    },
    correctOption: 'D',
    explanation: {
      konsep: 'Limit selisih dua pecahan dengan pemfaktoran selisih pangkat tiga.',
      landasanTeori:
        'Penyebut $1 - x^3$ dapat difaktorkan menjadi $(1 - x)(1 + x + x^2)$. Dengan menyamakan penyebut ke $(1 - x^3)$, operasi pengurangan di pembilang akan menghasilkan polinomial yang memiliki faktor $(1 - x)$.',
      rumusPenting: [
        '1 - x^3 = (1 - x)(1 + x + x^2)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Memfaktorkan penyebut pertama',
          isi: 'Gunakan identitas selisih kubus: $1 - x^3 = (1 - x)(1 + x + x^2)$.',
        },
        {
          judul: 'Langkah 2. Menyamakan penyebut',
          isi: 'Kalikan pecahan kedua dengan $\\frac{1 + x + x^2}{1 + x + x^2}$: $\\frac{3 - (1 + x + x^2)}{(1 - x)(1 + x + x^2)} = \\frac{2 - x - x^2}{(1 - x)(1 + x + x^2)}$.',
        },
        {
          judul: 'Langkah 3. Memfaktorkan pembilang',
          isi: 'Perhatikan bahwa $2 - x - x^2 = -(x^2 + x - 2) = -(x - 1)(x + 2) = (1 - x)(x + 2)$.',
        },
        {
          judul: 'Langkah 4. Menyederhanakan dan substitusi $x = 1$',
          isi: 'Coret faktor $(1 - x)$: $\\lim_{x \\to 1} \\frac{(1 - x)(x + 2)}{(1 - x)(1 + x + x^2)} = \\lim_{x \\to 1} \\frac{x + 2}{1 + x + x^2} = \\frac{1 + 2}{1 + 1 + 1} = \\frac{3}{3} = 1$.',
        },
      ],
      pemeriksaan:
        'Cek kembali faktorisasi $(1 - x)(x + 2) = x + 2 - x^2 - 2x = 2 - x - x^2$. Cocok 100% dengan pembilang pada Langkah 2.',
      kesimpulan: 'Nilai limit tersebut adalah $1$ (Opsi D).',
      ingatRumus: {
        formula: '1 - x^3 = (1 - x)(1 + x + x^2)',
        catatan: 'Perhatikan tanda negatif saat membuka kurung $3 - (1 + x + x^2) = 2 - x - x^2$.',
      },
    },
  },
  {
    id: 28,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga fungsi rasional dengan pembagian suku banyak',
    stimulus: 'Diketahui fungsi rasional berderajat tiga sebagai berikut.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\frac{(2x - 3)(3x + 1)^2}{4x^3 - 5x + 7}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{3}{2}$',
      B: '$\\dfrac{9}{4}$',
      C: '$\\dfrac{9}{2}$',
      D: '$6$',
      E: '$\\infty$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit tak hingga fungsi rasional dengan membagi pembilang dan penyebut oleh pangkat tertinggi.',
      landasanTeori:
        'Untuk menghitung $\\lim_{x \\to \\infty} \\frac{P(x)}{Q(x)}$, seluruh suku pada pembilang dan penyebut dibagi dengan $x^n$, di mana $n$ adalah pangkat tertinggi dari penyebut (atau keduanya). Suku-suku berbentuk $\\frac{k}{x^m}$ untuk $m > 0$ akan mendekati $0$ saat $x \\to \\infty$.',
      rumusPenting: [
        '\\lim_{x \\to \\infty} \\frac{k}{x^n} = 0 \\quad (n > 0)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan suku berderajat tertinggi pada pembilang',
          isi: 'Jabarkan faktor kuadrat: $(3x + 1)^2 = 9x^2 + 6x + 1$. Kalikan dengan $(2x - 3)$: $(2x - 3)(9x^2 + 6x + 1) = 18x^3 + 12x^2 + 2x - 27x^2 - 18x - 3 = 18x^3 - 15x^2 - 16x - 3$.',
        },
        {
          judul: 'Langkah 2. Mengidentifikasi pangkat tertinggi pembilang dan penyebut',
          isi: 'Derajat pembilang dan penyebut sama-sama $3$ ($x^3$).',
        },
        {
          judul: 'Langkah 3. Membagi pembilang dan penyebut dengan $x^3$',
          isi: '$\\lim_{x \\to \\infty} \\frac{18 - \\frac{15}{x} - \\frac{16}{x^2} - \\frac{3}{x^3}}{4 - \\frac{5}{x^2} + \\frac{7}{x^3}}$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai limit',
          isi: 'Setiap suku dengan penyebut berpangkat $x$ menuju $0$, sehingga diperoleh $\\frac{18 - 0 - 0 - 0}{4 - 0 + 0} = \\frac{18}{4} = \\frac{9}{2}$.',
        },
      ],
      pemeriksaan:
        'Cek koefisien suku tertinggi pembilang: $(2x) \\cdot (3x)^2 = 2x \\cdot 9x^2 = 18x^3$, dan penyebut $4x^3$. Perbandingan koefisiennya $\\frac{18}{4} = \\frac{9}{2}$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $\\frac{9}{2}$ (Opsi C).',
      ingatRumus: {
        formula: '\\lim_{x \\to \\infty} \\frac{a_n x^n + \\dots}{b_n x^n + \\dots} = \\frac{a_n}{b_n}',
        catatan: 'Pastikan faktor berpangkat seperti $(3x + 1)^2$ dikuadratkan terlebih dahulu sebelum mengambil koefisien utamanya.',
      },
    },
  },
  {
    id: 29,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga fungsi rasional dengan pembagian suku banyak',
    stimulus:
      'Diketahui dua fungsi rasional yang diselisihkan untuk $x$ menuju tak hingga, masing-masing berderajat pembilang lebih tinggi satu tingkat dari penyebutnya.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\left( \\frac{2x^2 + 3x - 1}{x + 2} - \\frac{2x^2 - x + 4}{x - 1} \\right)$ adalah $\\dots$',
    options: {
      A: '$-2$',
      B: '$-1$',
      C: '$0$',
      D: '$2$',
      E: '$4$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Limit tak hingga bentuk $\\infty - \\infty$ pada selisih fungsi rasional.',
      landasanTeori:
        'Masing-masing pecahan memiliki derajat pembilang ($2$) lebih tinggi dari derajat penyebut ($1$), sehingga secara terpisah keduanya menuju $\\infty$ dan membentuk $\\infty - \\infty$. Untuk menyelesaikannya, kedua pecahan harus disatukan dengan menyamakan penyebut terlebih dahulu.',
      rumusPenting: [
        '\\lim_{x \\to \\infty} \\frac{a x^2 + bx + c}{p x^2 + qx + r} = \\frac{a}{p}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menyamakan penyebut kedua pecahan',
          isi: 'Penyebut persekutuannya adalah $(x + 2)(x - 1) = x^2 + x - 2$. Maka pembilangnya menjadi $(2x^2 + 3x - 1)(x - 1) - (2x^2 - x + 4)(x + 2)$.',
        },
        {
          judul: 'Langkah 2. Menguraikan perkalian pada pembilang',
          isi: 'Suku pertama: $(2x^2 + 3x - 1)(x - 1) = 2x^3 - 2x^2 + 3x^2 - 3x - x + 1 = 2x^3 + x^2 - 4x + 1$. Suku kedua: $(2x^2 - x + 4)(x + 2) = 2x^3 + 4x^2 - x^2 - 2x + 4x + 8 = 2x^3 + 3x^2 + 2x + 8$.',
        },
        {
          judul: 'Langkah 3. Mengurangkan kedua hasil uraian',
          isi: '$(2x^3 + x^2 - 4x + 1) - (2x^3 + 3x^2 + 2x + 8) = -2x^2 - 6x - 7$.',
        },
        {
          judul: 'Langkah 4. Membagi pembilang dan penyebut dengan pangkat tertinggi ($x^2$)',
          isi: '$\\lim_{x \\to \\infty} \\frac{-2x^2 - 6x - 7}{x^2 + x - 2} = \\lim_{x \\to \\infty} \\frac{-2 - \\frac{6}{x} - \\frac{7}{x^2}}{1 + \\frac{1}{x} - \\frac{2}{x^2}} = \\frac{-2}{1} = -2$.',
        },
      ],
      pemeriksaan:
        'Dengan pembagian bersusun: $\\frac{2x^2 + 3x - 1}{x + 2} = (2x - 1) + \\frac{1}{x + 2}$ dan $\\frac{2x^2 - x + 4}{x - 1} = (2x + 1) + \\frac{5}{x - 1}$. Selisihnya saat $x \\to \\infty$ adalah $(2x - 1) - (2x + 1) = -2$. Tepat.',
      kesimpulan: 'Nilai limit tersebut adalah $-2$ (Opsi A).',
      ingatRumus: {
        formula: '\\frac{P_1(x)}{Q_1(x)} - \\frac{P_2(x)}{Q_2(x)} = \\frac{P_1(x)Q_2(x) - P_2(x)Q_1(x)}{Q_1(x)Q_2(x)}',
        catatan: 'Bentuk $\\infty - \\infty$ pada pecahan wajib disatukan dahulu sebelum membagi dengan pangkat tertinggi.',
      },
    },
  },
  {
    id: 30,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga bentuk akar berupa hasil bagi bentuk akar',
    stimulus: 'Perhatikan hasil bagi fungsi yang memuat bentuk akar kuadrat untuk $x \\to \\infty$.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\frac{\\sqrt{9x^2 + 4x - 1} + 2x}{\\sqrt{4x^2 - 3x + 5} + 3x}$ adalah $\\dots$',
    options: {
      A: '$\\dfrac{3}{2}$',
      B: '$1$',
      C: '$\\dfrac{11}{7}$',
      D: '$\\dfrac{5}{7}$',
      E: '$\\dfrac{1}{5}$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Limit tak hingga hasil bagi fungsi irasional (bentuk akar) dengan pembagian pangkat tertinggi.',
      landasanTeori:
        'Untuk $x > 0$, berlaku $\\sqrt{x^2} = x$. Oleh karena itu, ketika kita membagi pembilang dan penyebut dengan $x$, suku yang berada di dalam tanda akar kuadrat dibagi dengan $x^2$.',
      rumusPenting: [
        '\\frac{\\sqrt{ax^2 + bx + c}}{x} = \\sqrt{a + \\frac{b}{x} + \\frac{c}{x^2}} \\quad (x > 0)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pangkat tertinggi penyebut',
          isi: 'Di dalam akar terdapat $x^2$ sehingga derajat efektif $\\sqrt{x^2}$ adalah $x^1$. Jadi pembagi pangkat tertingginya adalah $x$.',
        },
        {
          judul: 'Langkah 2. Membagi pembilang dan penyebut dengan $x$',
          isi: 'Untuk suku di dalam akar, pembagian dengan $x$ setara dengan membagi isi akar oleh $x^2$: $\\lim_{x \\to \\infty} \\frac{\\sqrt{\\frac{9x^2 + 4x - 1}{x^2}} + \\frac{2x}{x}}{\\sqrt{\\frac{4x^2 - 3x + 5}{x^2}} + \\frac{3x}{x}}$.',
        },
        {
          judul: 'Langkah 3. Menyederhanakan setiap suku',
          isi: '$\\lim_{x \\to \\infty} \\frac{\\sqrt{9 + \\frac{4}{x} - \\frac{1}{x^2}} + 2}{\\sqrt{4 - \\frac{3}{x} + \\frac{5}{x^2}} + 3}$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai limit',
          isi: 'Substitusikan $\\frac{k}{x} \\to 0$ dan $\\frac{k}{x^2} \\to 0$: $\\frac{\\sqrt{9 + 0 - 0} + 2}{\\sqrt{4 - 0 + 0} + 3} = \\frac{3 + 2}{2 + 3} = \\frac{5}{5} = 1$.',
        },
      ],
      pemeriksaan:
        'Untuk $x$ sangat besar, $\\sqrt{9x^2 + 4x - 1} \\approx 3x$ dan $\\sqrt{4x^2 - 3x + 5} \\approx 2x$, sehingga hasil bagi mendekati $\\frac{3x + 2x}{2x + 3x} = \\frac{5x}{5x} = 1$. Benar.',
      kesimpulan: 'Nilai limit tersebut adalah $1$ (Opsi B).',
      ingatRumus: {
        formula: 'x = \\sqrt{x^2} \\quad \\text{untuk } x > 0',
        catatan: 'Jangan lupa menarik akar dari koefisien $x^2$ di dalam tanda akar ($\\sqrt{9} = 3$ dan $\\sqrt{4} = 2$).',
      },
    },
  },
  {
    id: 31,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga bentuk akar berupa hasil bagi bentuk akar',
    stimulus:
      'Diketahui hasil bagi dua selisih bentuk akar yang masing-masing menghasilkan bentuk tak tentu $\\frac{0}{0}$ bila langsung disederhanakan tanpa sekawan.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\frac{\\sqrt{x + 5} - \\sqrt{x - 1}}{\\sqrt{x + 2} - \\sqrt{x}}$ adalah $\\dots$',
    options: {
      A: '$0$',
      B: '$1$',
      C: '$\\dfrac{3}{2}$',
      D: '$3$',
      E: '$6$',
    },
    correctOption: 'D',
    explanation: {
      konsep: 'Limit tak hingga hasil bagi selisih bentuk akar dengan perkalian sekawan ganda.',
      landasanTeori:
        'Jika kita langsung membagi dengan $\\sqrt{x}$, pembilang menjadi $1 - 1 = 0$ dan penyebut menjadi $1 - 1 = 0$ (bentuk tak tentu $\\frac{0}{0}$). Oleh sebab itu, baik pembilang maupun penyebut harus dirasionalkan dengan mengalikan bentuk sekawan masing-masing.',
      rumusPenting: [
        '(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengalikan dengan sekawan pembilang dan penyebut',
          isi: 'Kalikan dengan $\\frac{\\sqrt{x + 5} + \\sqrt{x - 1}}{\\sqrt{x + 5} + \\sqrt{x - 1}} \\cdot \\frac{\\sqrt{x + 2} + \\sqrt{x}}{\\sqrt{x + 2} + \\sqrt{x}}$.',
        },
        {
          judul: 'Langkah 2. Menyederhanakan hasil kali sekawan',
          isi: 'Pembilang menjadi $((x + 5) - (x - 1))(\\sqrt{x + 2} + \\sqrt{x}) = 6(\\sqrt{x + 2} + \\sqrt{x})$. Penyebut menjadi $((x + 2) - x)(\\sqrt{x + 5} + \\sqrt{x - 1}) = 2(\\sqrt{x + 5} + \\sqrt{x - 1})$.',
        },
        {
          judul: 'Langkah 3. Membagi pembilang dan penyebut dengan pangkat tertinggi ($\\sqrt{x}$)',
          isi: '$\\lim_{x \\to \\infty} \\frac{6(\\sqrt{x + 2} + \\sqrt{x})}{2(\\sqrt{x + 5} + \\sqrt{x - 1})} = 3 \\cdot \\lim_{x \\to \\infty} \\frac{\\sqrt{1 + \\frac{2}{x}} + 1}{\\sqrt{1 + \\frac{5}{x}} + \\sqrt{1 - \\frac{1}{x}}}$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai limit',
          isi: '$3 \\cdot \\frac{\\sqrt{1} + 1}{\\sqrt{1} + \\sqrt{1}} = 3 \\cdot \\frac{2}{2} = 3(1) = 3$.',
        },
      ],
      pemeriksaan:
        'Uji dengan $x = 10000$: $\\sqrt{10005}-\\sqrt{9999} \\approx \\frac{6}{200} = 0{,}03$ dan $\\sqrt{10002}-\\sqrt{10000} \\approx \\frac{2}{200} = 0{,}01$, hasil baginya $\\frac{0{,}03}{0{,}01} = 3$. Cocok.',
      kesimpulan: 'Nilai limit tersebut adalah $3$ (Opsi D).',
      ingatRumus: {
        formula: '\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}',
        catatan: 'Gunakan perkalian sekawan jika pembagian langsung pangkat tertinggi menghasilkan $\\frac{0}{0}$.',
      },
    },
  },
  {
    id: 32,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga berupa selisih dua bentuk akar',
    stimulus: 'Diketahui limit tak hingga dari selisih dua bentuk akar kuadrat sebagai berikut.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\left( \\sqrt{4x^2 + 12x - 5} - \\sqrt{4x^2 - 4x + 7} \\right)$ adalah $\\dots$',
    options: {
      A: '$2$',
      B: '$4$',
      C: '$8$',
      D: '$16$',
      E: '$\\infty$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Limit tak hingga bentuk $\\infty - \\infty$ pada selisih dua akar fungsi kuadrat.',
      landasanTeori:
        'Karena koefisien $x^2$ pada kedua akar sama (yakni $4$), selisih keduanya menghasilkan bentuk tak tentu $\\infty - \\infty$. Metode utamanya adalah mengalikan dengan sekawan lalu membagi dengan pangkat tertinggi $x$.',
      rumusPenting: [
        '\\lim_{x \\to \\infty} (\\sqrt{ax^2 + bx + c} - \\sqrt{ax^2 + qx + r}) = \\frac{b - q}{2\\sqrt{a}}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengalikan dengan bentuk sekawan',
          isi: 'Kalikan dengan $\\frac{\\sqrt{4x^2 + 12x - 5} + \\sqrt{4x^2 - 4x + 7}}{\\sqrt{4x^2 + 12x - 5} + \\sqrt{4x^2 - 4x + 7}}$.',
        },
        {
          judul: 'Langkah 2. Menyederhanakan pembilang',
          isi: 'Pembilang menjadi $(4x^2 + 12x - 5) - (4x^2 - 4x + 7) = 12x - (-4x) - 5 - 7 = 16x - 12$.',
        },
        {
          judul: 'Langkah 3. Membagi pembilang dan penyebut dengan $x$',
          isi: '$\\lim_{x \\to \\infty} \\frac{16 - \\frac{12}{x}}{\\sqrt{4 + \\frac{12}{x} - \\frac{5}{x^2}} + \\sqrt{4 - \\frac{4}{x} + \\frac{7}{x^2}}}$.',
        },
        {
          judul: 'Langkah 4. Menghitung nilai akhir limit',
          isi: '$\\frac{16 - 0}{\\sqrt{4} + \\sqrt{4}} = \\frac{16}{2 + 2} = \\frac{16}{4} = 4$.',
        },
      ],
      pemeriksaan:
        'Periksa dengan rumus cepat untuk $a = 4, b = 12, q = -4$: $\\frac{b - q}{2\\sqrt{a}} = \\frac{12 - (-4)}{2\\sqrt{4}} = \\frac{16}{4} = 4$. Tepat sama.',
      kesimpulan: 'Nilai limit tersebut adalah $4$ (Opsi B).',
      ingatRumus: {
        formula: '\\lim_{x \\to \\infty} (\\sqrt{ax^2 + bx + c} - \\sqrt{ax^2 + qx + r}) = \\frac{b - q}{2\\sqrt{a}}',
        catatan: 'Rumus cepat ini hanya berlaku jika koefisien $x^2$ pada kedua bentuk akar bernilai sama ($a = p > 0$).',
      },
    },
  },
  {
    id: 33,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga berupa selisih dua bentuk akar',
    stimulus: 'Diketahui fungsi irasional berbentuk perkalian $\\sqrt{x}$ dengan selisih dua bentuk akar.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\sqrt{x} \\left( \\sqrt{x + 6} - \\sqrt{x - 2} \\right)$ adalah $\\dots$',
    options: {
      A: '$0$',
      B: '$2$',
      C: '$4$',
      D: '$6$',
      E: '$8$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit tak hingga bentuk $\\infty \\cdot (\\infty - \\infty)$ dengan perkalian sekawan.',
      landasanTeori:
        'Sekilas $\\sqrt{x + 6} - \\sqrt{x - 2} \\to 0$ saat $x \\to \\infty$, namun dikalikan dengan $\\sqrt{x} \\to \\infty$ menghasilkan bentuk tak tentu $\\infty \\cdot 0$. Kita tidak boleh menganggap hasilnya $0$; selisih akar di dalam kurung harus dirasionalkan terlebih dahulu.',
      rumusPenting: [
        '(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Merasionalkan selisih dua akar di dalam kurung',
          isi: 'Kalikan dengan sekawannya: $\\sqrt{x} \\cdot \\frac{(\\sqrt{x + 6} - \\sqrt{x - 2})(\\sqrt{x + 6} + \\sqrt{x - 2})}{\\sqrt{x + 6} + \\sqrt{x - 2}}$.',
        },
        {
          judul: 'Langkah 2. Menyederhanakan pembilang',
          isi: 'Pembilang menjadi $\\sqrt{x} \\cdot ((x + 6) - (x - 2)) = 8\\sqrt{x}$. Maka limit menjadi $\\lim_{x \\to \\infty} \\frac{8\\sqrt{x}}{\\sqrt{x + 6} + \\sqrt{x - 2}}$.',
        },
        {
          judul: 'Langkah 3. Membagi pembilang dan penyebut dengan $\\sqrt{x}$',
          isi: '$\\lim_{x \\to \\infty} \\frac{8}{\\sqrt{\\frac{x + 6}{x}} + \\sqrt{\\frac{x - 2}{x}}} = \\lim_{x \\to \\infty} \\frac{8}{\\sqrt{1 + \\frac{6}{x}} + \\sqrt{1 - \\frac{2}{x}}}$.',
        },
        {
          judul: 'Langkah 4. Menarik nilai limit',
          isi: '$\\frac{8}{\\sqrt{1 + 0} + \\sqrt{1 - 0}} = \\frac{8}{1 + 1} = \\frac{8}{2} = 4$.',
        },
      ],
      pemeriksaan:
        'Alternatif: masukkan $\\sqrt{x}$ ke dalam akar menjadi $\\lim_{x \\to \\infty} (\\sqrt{x^2 + 6x} - \\sqrt{x^2 - 2x})$. Dengan $a=1, b=6, q=-2$, diperoleh $\\frac{6 - (-2)}{2\\sqrt{1}} = \\frac{8}{2} = 4$. Cocok.',
      kesimpulan: 'Nilai limit tersebut adalah $4$ (Opsi C).',
      ingatRumus: {
        formula: '\\sqrt{x}(\\sqrt{x + p} - \\sqrt{x + q}) = \\sqrt{x^2 + px} - \\sqrt{x^2 + qx}',
        catatan: 'Bentuk $\\infty \\cdot 0$ adalah bentuk tak tentu dan wajib diubah melalui sekawan atau penggabungan ke dalam akar.',
      },
    },
  },
  {
    id: 34,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga berupa selisih bentuk linear dengan bentuk akar',
    stimulus: 'Diketahui selisih antara bentuk linear $(3x + 2)$ dan suatu bentuk akar kuadrat.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\left( (3x + 2) - \\sqrt{9x^2 - 6x + 5} \\right)$ adalah $\\dots$',
    options: {
      A: '$1$',
      B: '$\\dfrac{3}{2}$',
      C: '$3$',
      D: '$6$',
      E: '$9$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Limit tak hingga selisih bentuk linear dan bentuk akar dengan mengubah bentuk linear menjadi akar kuadrat.',
      landasanTeori:
        'Untuk $x > 0$, bentuk linear positif $(px + q)$ dapat dituliskan sebagai $\\sqrt{(px + q)^2} = \\sqrt{p^2x^2 + 2pqx + q^2}$. Setelah kedua suku berbentuk akar, penyelesaian dapat dilakukan dengan perkalian sekawan.',
      rumusPenting: [
        'px + q = \\sqrt{(px + q)^2} = \\sqrt{p^2x^2 + 2pqx + q^2} \\quad (px + q > 0)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengubah bentuk linear $(3x + 2)$ ke dalam tanda akar',
          isi: 'Untuk $x \\to \\infty$ ($x > 0$), $3x + 2 > 0$, sehingga $3x + 2 = \\sqrt{(3x + 2)^2} = \\sqrt{9x^2 + 12x + 4}$.',
        },
        {
          judul: 'Langkah 2. Menuliskan kembali limit menjadi selisih dua akar',
          isi: 'Limit berubah menjadi $\\lim_{x \\to \\infty} \\left( \\sqrt{9x^2 + 12x + 4} - \\sqrt{9x^2 - 6x + 5} \\right)$.',
        },
        {
          judul: 'Langkah 3. Mengalikan dengan bentuk sekawan',
          isi: 'Kalikan dengan $\\frac{\\sqrt{9x^2 + 12x + 4} + \\sqrt{9x^2 - 6x + 5}}{\\sqrt{9x^2 + 12x + 4} + \\sqrt{9x^2 - 6x + 5}}$, menghasilkan $\\lim_{x \\to \\infty} \\frac{(9x^2 + 12x + 4) - (9x^2 - 6x + 5)}{\\sqrt{9x^2 + 12x + 4} + \\sqrt{9x^2 - 6x + 5}} = \\lim_{x \\to \\infty} \\frac{18x - 1}{\\sqrt{9x^2 + 12x + 4} + \\sqrt{9x^2 - 6x + 5}}$.',
        },
        {
          judul: 'Langkah 4. Membagi pembilang dan penyebut dengan $x$',
          isi: '$\\lim_{x \\to \\infty} \\frac{18 - \\frac{1}{x}}{\\sqrt{9 + \\frac{12}{x} + \\frac{4}{x^2}} + \\sqrt{9 - \\frac{6}{x} + \\frac{5}{x^2}}} = \\frac{18}{\\sqrt{9} + \\sqrt{9}} = \\frac{18}{3 + 3} = \\frac{18}{6} = 3$.',
        },
      ],
      pemeriksaan:
        'Cek dengan rumus $\\frac{b - q}{2\\sqrt{a}}$ setelah dikuadratkan: $a = 9, b = 12, q = -6 \\implies \\frac{12 - (-6)}{2\\sqrt{9}} = \\frac{18}{6} = 3$. Benar.',
      kesimpulan: 'Nilai limit tersebut adalah $3$ (Opsi C).',
      ingatRumus: {
        formula: '(px + q) = \\sqrt{p^2x^2 + 2pqx + q^2}',
        catatan: 'Jangan langsung mengambil angka $2$ sebagai koefisien $x$; kuadratkan $(3x + 2)$ terlebih dahulu menjadi $9x^2 + 12x + 4$.',
      },
    },
  },
  {
    id: 35,
    topic: 'Limit Fungsi Aljabar',
    indicator: 'Limit tak hingga berupa selisih bentuk linear dengan bentuk akar',
    stimulus: 'Perhatikan tanda operasi aljabar pada bentuk limit tak hingga berikut dengan saksama.',
    prompt: 'Nilai dari $\\displaystyle\\lim_{x \\to \\infty} \\left( \\sqrt{16x^2 + 10x - 3} - 4x + 5 \\right)$ adalah $\\dots$',
    options: {
      A: '$-\\dfrac{15}{4}$',
      B: '$\\dfrac{5}{4}$',
      C: '$\\dfrac{15}{4}$',
      D: '$\\dfrac{25}{4}$',
      E: '$\\dfrac{35}{4}$',
    },
    correctOption: 'D',
    explanation: {
      konsep: 'Limit tak hingga selisih bentuk akar dengan bentuk linear (pengelompokan tanda negatif).',
      landasanTeori:
        'Pada bentuk $\\sqrt{16x^2 + 10x - 3} - 4x + 5$, dua suku terakhir harus dikelompokkan dengan tanda kurung secara cermat: $-4x + 5 = -(4x - 5)$. Kesalahan mengubah tanda $+5$ akan menyebabkan kekeliruan saat mengkuadratkan ke dalam tanda akar.',
      rumusPenting: [
        '\\sqrt{ax^2 + bx + c} - px + q = \\sqrt{ax^2 + bx + c} - (px - q)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengelompokkan suku linear dengan tanda kurung yang benar',
          isi: 'Tuliskan $-4x + 5$ sebagai $-(4x - 5)$, sehingga limit menjadi $\\lim_{x \\to \\infty} \\left( \\sqrt{16x^2 + 10x - 3} - (4x - 5) \\right)$.',
        },
        {
          judul: 'Langkah 2. Mengubah $(4x - 5)$ menjadi bentuk akar',
          isi: 'Untuk $x$ besar ($4x - 5 > 0$), $(4x - 5) = \\sqrt{(4x - 5)^2} = \\sqrt{16x^2 - 40x + 25}$.',
        },
        {
          judul: 'Langkah 3. Mengalikan dengan sekawan',
          isi: 'Kalikan dengan $\\frac{\\sqrt{16x^2 + 10x - 3} + \\sqrt{16x^2 - 40x + 25}}{\\sqrt{16x^2 + 10x - 3} + \\sqrt{16x^2 - 40x + 25}}$. Pembilangnya menjadi $(16x^2 + 10x - 3) - (16x^2 - 40x + 25) = 50x - 28$.',
        },
        {
          judul: 'Langkah 4. Membagi pembilang dan penyebut dengan $x$',
          isi: '$\\lim_{x \\to \\infty} \\frac{50 - \\frac{28}{x}}{\\sqrt{16 + \\frac{10}{x} - \\frac{3}{x^2}} + \\sqrt{16 - \\frac{40}{x} + \\frac{25}{x^2}}} = \\frac{50}{\\sqrt{16} + \\sqrt{16}} = \\frac{50}{4 + 4} = \\frac{50}{8} = \\frac{25}{4}$.',
        },
      ],
      pemeriksaan:
        'Cara pemisahan sifat limit: $\\lim_{x \\to \\infty} (\\sqrt{16x^2 + 10x - 3} - 4x) + \\lim_{x \\to \\infty} 5 = \\frac{10 - 0}{2\\sqrt{16}} + 5 = \\frac{10}{8} + 5 = \\frac{5}{4} + \\frac{20}{4} = \\frac{25}{4}$. Konsisten.',
      kesimpulan: 'Nilai limit tersebut adalah $\\frac{25}{4}$ (Opsi D).',
      ingatRumus: {
        formula: '-px + q = -(px - q)',
        catatan: 'Selalu gunakan tanda kurung saat menarik tanda minus keluar dari dua suku sebelum mengkuadratkannya ke dalam akar.',
      },
    },
  },
];
