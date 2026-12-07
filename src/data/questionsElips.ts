import type { QuestionItem } from '../types/exam';

export const questionsElips: QuestionItem[] = [
  {
    id: 19,
    topic: 'Elips',
    indicator: 'Menentukan pusat dan titik fokus elips',
    stimulus:
      'Perhatikan grafik sebuah elips pada bidang koordinat Kartesius dengan persamaan baku $\\frac{(x - 2)^2}{9} + \\frac{(y + 1)^2}{25} = 1$, seperti diilustrasikan pada gambar.',
    diagram: {
      kind: 'ellipse',
      xMin: -3,
      xMax: 7,
      yMin: -7,
      yMax: 5,
      cx: 2,
      cy: -1,
      rx: 3,
      ry: 5,
      showAxesLines: true,
      points: [
        { x: 2, y: -1, label: 'P', labelPos: 'tr' },
        { x: 2, y: 3, label: 'F₁', labelPos: 'tr' },
        { x: 2, y: -5, label: 'F₂', labelPos: 'br' },
      ],
      caption: 'Elips dengan pusat P serta titik fokus F₁ dan F₂',
    },
    prompt: 'Koordinat pusat $P$ dan kedua titik fokus elips tersebut berturut-turut adalah $\\dots$',
    options: {
      A: '$P(2, -1)$, fokus $(2, 3)$ dan $(2, -5)$',
      B: '$P(2, -1)$, fokus $(6, -1)$ dan $(-2, -1)$',
      C: '$P(-2, 1)$, fokus $(-2, 5)$ dan $(-2, -3)$',
      D: '$P(2, -1)$, fokus $(2, \\sqrt{34} - 1)$ dan $(2, -\\sqrt{34} - 1)$',
      E: '$P(2, -1)$, fokus $(2, 4)$ dan $(2, -6)$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Persamaan baku elips berpusat di $(h, k)$, orientasi sumbu mayor, dan titik fokus elips.',
      landasanTeori:
        'Pada persamaan baku elips $\\frac{(x - h)^2}{p} + \\frac{(y - k)^2}{q} = 1$, sumbu mayor ditentukan oleh penyebut yang lebih besar ($a^2 = \\max(p, q)$). Karena $25 > 9$, penyebut terbesar berada di bawah suku $(y + 1)^2$, sehingga sumbu mayor sejajar sumbu $Y$ (elips vertikal) dan fokusnya berada pada garis $x = h$.',
      rumusPenting: [
        '\\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1 \\quad (a > b)',
        'c^2 = a^2 - b^2, \\quad F(h, k \\pm c)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat elips $(h, k)$',
          isi: 'Dari bentuk $\\frac{(x - 2)^2}{9} + \\frac{(y - (-1))^2}{25} = 1$, diperoleh $h = 2$ dan $k = -1$, sehingga pusatnya $P(2, -1)$.',
        },
        {
          judul: 'Langkah 2. Mengidentifikasi nilai $a^2, b^2,$ dan orientasi elips',
          isi: 'Karena $25 > 9$, maka $a^2 = 25 \\implies a = 5$ dan $b^2 = 9 \\implies b = 3$. Sumbu mayor sejajar dengan sumbu $Y$ (vertikal).',
        },
        {
          judul: 'Langkah 3. Menghitung jarak fokus dari pusat ($c$)',
          isi: 'Gunakan hubungan $c^2 = a^2 - b^2$: $c^2 = 25 - 9 = 16 \\implies c = 4$.',
        },
        {
          judul: 'Langkah 4. Menentukan koordinat kedua titik fokus',
          isi: 'Karena elips vertikal, fokusnya adalah $F(h, k \\pm c)$, yaitu $F_1(2, -1 + 4) = (2, 3)$ dan $F_2(2, -1 - 4) = (2, -5)$.',
        },
      ],
      pemeriksaan:
        'Pastikan fokus selalu berada di dalam elips: puncak vertikalnya di $(2, -1 \\pm 5) = (2, 4)$ dan $(2, -6)$. Titik $(2, 3)$ dan $(2, -5)$ tepat berada di dalam elips dengan jarak $c = 4 < a = 5$. Benar.',
      kesimpulan: 'Pusat elips adalah $P(2, -1)$ dan kedua titik fokusnya adalah $(2, 3)$ dan $(2, -5)$ (Opsi A).',
      ingatRumus: {
        formula: 'c = \\sqrt{a^2 - b^2}',
        catatan: 'Pada elips selalu berlaku $a > b$ dan $c^2 = a^2 - b^2$ (tanda kurang, bukan tambah).',
      },
    },
  },
  {
    id: 20,
    topic: 'Elips',
    indicator: 'Menentukan panjang sumbu mayor elips dan mengubah bentuk umum menjadi bentuk baku',
    stimulus: 'Diketahui persamaan umum suatu elips adalah $9x^2 + 25y^2 - 36x + 150y + 36 = 0$.',
    prompt: 'Panjang sumbu mayor dan jarak antara kedua titik fokus elips tersebut berturut-turut adalah $\\dots$',
    options: {
      A: '$5$ satuan dan $4$ satuan',
      B: '$10$ satuan dan $6$ satuan',
      C: '$10$ satuan dan $8$ satuan',
      D: '$25$ satuan dan $16$ satuan',
      E: '$10$ satuan dan $2\\sqrt{34}$ satuan',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Transformasi persamaan umum elips ke bentuk baku, panjang sumbu mayor ($2a$), dan jarak antar fokus ($2c$).',
      landasanTeori:
        'Untuk menemukan unsur-unsur elips dari bentuk umum $Ax^2 + By^2 + Cx + Dy + E = 0$, kelompokkan suku-suku sejenis lalu lengkapi kuadrat sempurna sehingga ruas kanan dapat dinormalkan menjadi $1$.',
      rumusPenting: [
        '\\text{Panjang sumbu mayor} = 2a',
        '\\text{Jarak kedua fokus} = 2c = 2\\sqrt{a^2 - b^2}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengelompokkan suku $x$ dan suku $y$',
          isi: 'Tulis ulang menjadi $9(x^2 - 4x) + 25(y^2 + 6y) = -36$.',
        },
        {
          judul: 'Langkah 2. Melengkapkan kuadrat sempurna',
          isi: 'Tambahkan $4$ pada kurung $x$ (bernilai $9 \\times 4 = 36$) dan tambahkan $9$ pada kurung $y$ (bernilai $25 \\times 9 = 225$): $9(x^2 - 4x + 4) + 25(y^2 + 6y + 9) = -36 + 36 + 225$.',
        },
        {
          judul: 'Langkah 3. Membentuk persamaan baku elips',
          isi: '$9(x - 2)^2 + 25(y + 3)^2 = 225$. Bagi kedua ruas dengan $225$: $\\frac{(x - 2)^2}{25} + \\frac{(y + 3)^2}{9} = 1$.',
        },
        {
          judul: 'Langkah 4. Menentukan panjang sumbu mayor dan jarak kedua fokus',
          isi: 'Diperoleh $a^2 = 25 \\implies a = 5$ dan $b^2 = 9 \\implies b = 3$. Panjang sumbu mayor $= 2a = 2(5) = 10$. Nilai $c = \\sqrt{25 - 9} = \\sqrt{16} = 4$, sehingga jarak antara kedua fokus $= 2c = 2(4) = 8$.',
        },
      ],
      pemeriksaan:
        'Pusat $(2, -3)$ dan ujung sumbu mayor di $(2 \\pm 5, -3)$, yaitu $(-3, -3)$ dan $(7, -3)$, yang jaraknya $7 - (-3) = 10$. Substitusi $(7, -3)$ ke bentuk umum: $9(49) + 25(9) - 36(7) + 150(-3) + 36 = 441 + 225 - 252 - 450 + 36 = 702 - 702 = 0$. Benar.',
      kesimpulan: 'Panjang sumbu mayor adalah $10$ satuan dan jarak kedua fokus adalah $8$ satuan (Opsi C).',
      ingatRumus: {
        formula: '\\text{Sumbu mayor} = 2a, \\quad \\text{Jarak fokus} = 2c',
        catatan: 'Ingat bahwa $a$ baru merupakan setengah sumbu mayor (semi-mayor), sehingga panjang sumbu mayor utuh adalah $2a$.',
      },
    },
  },
  {
    id: 21,
    topic: 'Elips',
    indicator: 'Menyusun persamaan elips jika diketahui fokus dan panjang sumbu mayor',
    stimulus:
      'Suatu lintasan berbentuk elips memiliki dua titik fokus di $F_1(-1, 5)$ dan $F_2(-1, -3)$ serta panjang sumbu mayor sebesar $10\\text{ satuan}$.',
    prompt: 'Persamaan baku elips tersebut adalah $\\dots$',
    options: {
      A: '$\\dfrac{(x + 1)^2}{25} + \\dfrac{(y - 1)^2}{9} = 1$',
      B: '$\\dfrac{(x + 1)^2}{9} + \\dfrac{(y - 1)^2}{25} = 1$',
      C: '$\\dfrac{(x - 1)^2}{9} + \\dfrac{(y + 1)^2}{25} = 1$',
      D: '$\\dfrac{(x + 1)^2}{16} + \\dfrac{(y - 1)^2}{25} = 1$',
      E: '$\\dfrac{(x + 1)^2}{9} + \\dfrac{(y - 1)^2}{100} = 1$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Menyusun persamaan baku elips dari koordinat kedua titik fokus dan panjang sumbu mayor.',
      landasanTeori:
        'Titik pusat elips adalah titik tengah antara kedua titik fokus $F_1$ dan $F_2$. Karena kedua fokus memiliki absis sama ($x = -1$), sumbu utamanya sejajar sumbu $Y$ (elips vertikal). Jarak antar fokus adalah $2c$, sedangkan panjang sumbu mayor adalah $2a$.',
      rumusPenting: [
        'P(h, k) = \\left(\\frac{x_{F_1} + x_{F_2}}{2}, \\frac{y_{F_1} + y_{F_2}}{2}\\right)',
        '\\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1, \\quad b^2 = a^2 - c^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan koordinat pusat dan orientasi elips',
          isi: 'Titik tengah $F_1(-1, 5)$ dan $F_2(-1, -3)$ adalah $h = -1$ dan $k = \\frac{5 + (-3)}{2} = 1$, sehingga pusatnya $P(-1, 1)$. Karena absis kedua fokus tetap ($x = -1$), sumbu mayor berarah vertikal.',
        },
        {
          judul: 'Langkah 2. Menentukan nilai $c$ dan $a$',
          isi: 'Jarak antar fokus $2c = |5 - (-3)| = 8 \\implies c = 4$. Panjang sumbu mayor $2a = 10 \\implies a = 5$, sehingga $a^2 = 25$.',
        },
        {
          judul: 'Langkah 3. Menghitung nilai $b^2$',
          isi: 'Gunakan hubungan $b^2 = a^2 - c^2$: $b^2 = 5^2 - 4^2 = 25 - 16 = 9$.',
        },
        {
          judul: 'Langkah 4. Menyusun persamaan baku elips vertikal',
          isi: 'Karena sumbu mayor vertikal, $a^2 = 25$ diletakkan di bawah $(y - k)^2$: $\\frac{(x + 1)^2}{9} + \\frac{(y - 1)^2}{25} = 1$.',
        },
      ],
      pemeriksaan:
        'Dari persamaan $\\frac{(x + 1)^2}{9} + \\frac{(y - 1)^2}{25} = 1$, pusat $(-1, 1)$, $c = \\sqrt{25 - 9} = 4$, fokus $(-1, 1 \\pm 4)$ yaitu $(-1, 5)$ dan $(-1, -3)$, dan sumbu mayor $2(5) = 10$. Sesuai data soal.',
      kesimpulan: 'Persamaan baku elips tersebut adalah $\\frac{(x + 1)^2}{9} + \\frac{(y - 1)^2}{25} = 1$ (Opsi B).',
      ingatRumus: {
        formula: '\\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1',
        catatan: 'Jika absis kedua fokus sama, sumbu mayor vertikal sehingga $a^2$ menjadi penyebut bagi suku $y$.',
      },
    },
  },
  {
    id: 22,
    topic: 'Elips',
    indicator: 'Menyusun persamaan elips jika diketahui ujung sumbu mayor dan ujung sumbu minor',
    stimulus:
      'Perhatikan grafik elips berikut yang memiliki kedua titik ujung sumbu mayor di $A(-2, 2)$ dan $B(8, 2)$, serta salah satu titik ujung sumbu minor di $C(3, 6)$.',
    diagram: {
      kind: 'ellipse',
      xMin: -4,
      xMax: 10,
      yMin: -3,
      yMax: 8,
      cx: 3,
      cy: 2,
      rx: 5,
      ry: 4,
      showAxesLines: true,
      points: [
        { x: -2, y: 2, label: 'A(-2, 2)', labelPos: 'tl' },
        { x: 8, y: 2, label: 'B(8, 2)', labelPos: 'tr' },
        { x: 3, y: 6, label: 'C(3, 6)', labelPos: 'tr' },
      ],
      caption: 'Elips dengan ujung sumbu mayor A(-2, 2), B(8, 2) dan ujung sumbu minor C(3, 6)',
    },
    prompt: 'Persamaan umum elips tersebut adalah $\\dots$',
    options: {
      A: '$16x^2 + 25y^2 - 96x - 100y - 156 = 0$',
      B: '$25x^2 + 16y^2 - 150x - 64y - 156 = 0$',
      C: '$16x^2 + 25y^2 + 96x + 100y - 156 = 0$',
      D: '$16x^2 + 25y^2 - 96x - 100y + 156 = 0$',
      E: '$16x^2 + 25y^2 - 96x - 100y - 256 = 0$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Menyusun persamaan elips dari titik-titik puncak (ujung sumbu mayor dan minor) lalu mengubahnya ke bentuk umum.',
      landasanTeori:
        'Pusat elips adalah titik tengah antara kedua ujung sumbu mayor $A$ dan $B$. Setengah jarak $AB$ merupakan nilai $a$, sedangkan jarak pusat ke ujung sumbu minor $C$ merupakan nilai $b$.',
      rumusPenting: [
        '\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1 \\quad (\\text{elips horizontal})',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat elips $(h, k)$',
          isi: 'Titik tengah $A(-2, 2)$ dan $B(8, 2)$ adalah $h = \\frac{-2 + 8}{2} = 3$ dan $k = \\frac{2 + 2}{2} = 2$. Jadi pusatnya $P(3, 2)$.',
        },
        {
          judul: 'Langkah 2. Menentukan nilai $a$ dan $b$ serta orientasi elips',
          isi: 'Karena $A(-2, 2)$ dan $B(8, 2)$ terletak pada garis horizontal $y = 2$, elips berorientasi horizontal dengan panjang sumbu mayor $2a = 8 - (-2) = 10 \\implies a = 5$. Jarak pusat $(3, 2)$ ke ujung sumbu minor $C(3, 6)$ adalah $b = |6 - 2| = 4$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Substitusikan $h = 3, k = 2, a^2 = 25, b^2 = 16$: $\\frac{(x - 3)^2}{25} + \\frac{(y - 2)^2}{16} = 1$.',
        },
        {
          judul: 'Langkah 4. Mengubah ke persamaan umum elips',
          isi: 'Kalikan kedua ruas dengan $25 \\times 16 = 400$: $16(x - 3)^2 + 25(y - 2)^2 = 400$. Jabarkan: $16(x^2 - 6x + 9) + 25(y^2 - 4y + 4) = 400 \\implies 16x^2 - 96x + 144 + 25y^2 - 100y + 100 - 400 = 0 \\implies 16x^2 + 25y^2 - 96x - 100y - 156 = 0$.',
        },
      ],
      pemeriksaan:
        'Substitusikan titik $C(3, 6)$ ke $16x^2 + 25y^2 - 96x - 100y - 156 = 0$: $16(9) + 25(36) - 96(3) - 100(6) - 156 = 144 + 900 - 288 - 600 - 156 = 1044 - 1044 = 0$. Titik $A(-2, 2)$ juga memberi $64 + 100 + 192 - 200 - 156 = 0$. Benar.',
      kesimpulan: 'Persamaan umum elips tersebut adalah $16x^2 + 25y^2 - 96x - 100y - 156 = 0$ (Opsi A).',
      ingatRumus: {
        formula: '\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1',
        catatan: 'Susun bentuk baku terlebih dahulu, lalu kalikan kedua ruas dengan $a^2 b^2$ untuk memperoleh bentuk umum.',
      },
    },
  },
  {
    id: 23,
    topic: 'Elips',
    indicator: 'Mengubah persamaan elips bentuk umum menjadi bentuk baku',
    stimulus: 'Diketahui persamaan umum elips $4x^2 + y^2 + 24x - 6y + 29 = 0$.',
    prompt: 'Bentuk baku dari persamaan elips tersebut adalah $\\dots$',
    options: {
      A: '$\\dfrac{(x + 3)^2}{4} + \\dfrac{(y - 3)^2}{16} = 1$',
      B: '$\\dfrac{(x - 3)^2}{4} + \\dfrac{(y + 3)^2}{16} = 1$',
      C: '$\\dfrac{(x + 3)^2}{16} + \\dfrac{(y - 3)^2}{4} = 1$',
      D: '$\\dfrac{(x + 3)^2}{4} + \\dfrac{(y - 3)^2}{16} = 16$',
      E: '$\\dfrac{(x + 3)^2}{7} + \\dfrac{(y - 3)^2}{28} = 1$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Mengubah persamaan umum elips ke bentuk baku dengan teknik melengkapkan kuadrat sempurna.',
      landasanTeori:
        'Bentuk baku elips memiliki ruas kanan bernilai $1$. Untuk mencapainya dari bentuk umum, faktorisasi koefisien kuadrat dilakukan pada masing-masing variabel $x$ dan $y$, kemudian ruas kanan diseimbangkan sebelum dibagi oleh konstanta ruas kanan.',
      rumusPenting: [
        '\\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengelompokkan variabel $x$ dan $y$',
          isi: 'Pindahkan konstanta ke ruas kanan dan faktorkan koefisien $x^2$: $4(x^2 + 6x) + (y^2 - 6y) = -29$.',
        },
        {
          judul: 'Langkah 2. Melengkapkan kuadrat sempurna',
          isi: 'Di dalam kurung $x$, tambahkan $(\\frac{6}{2})^2 = 9$ (yang bernilai $4 \\times 9 = 36$). Di dalam kurung $y$, tambahkan $(\\frac{-6}{2})^2 = 9$: $4(x^2 + 6x + 9) + (y^2 - 6y + 9) = -29 + 36 + 9$.',
        },
        {
          judul: 'Langkah 3. Menyederhanakan bentuk kuadrat',
          isi: '$4(x + 3)^2 + (y - 3)^2 = 16$.',
        },
        {
          judul: 'Langkah 4. Membagi kedua ruas dengan $16$',
          isi: '$\\frac{4(x + 3)^2}{16} + \\frac{(y - 3)^2}{16} = \\frac{16}{16} \\implies \\frac{(x + 3)^2}{4} + \\frac{(y - 3)^2}{16} = 1$.',
        },
      ],
      pemeriksaan:
        'Jabarkan kembali $4(x + 3)^2 + (y - 3)^2 = 16$: $4(x^2 + 6x + 9) + (y^2 - 6y + 9) - 16 = 4x^2 + 24x + 36 + y^2 - 6y + 9 - 16 = 4x^2 + y^2 + 24x - 6y + 29 = 0$. Tepat sama.',
      kesimpulan: 'Bentuk baku persamaan elips tersebut adalah $\\frac{(x + 3)^2}{4} + \\frac{(y - 3)^2}{16} = 1$ (Opsi A).',
      ingatRumus: {
        formula: 'A(x - h)^2 + B(y - k)^2 = K \\xrightarrow{:K} \\frac{(x - h)^2}{K/A} + \\frac{(y - k)^2}{K/B} = 1',
        catatan: 'Pastikan konstanta yang ditambahkan di ruas kanan sudah dikalikan dengan faktor di luar tanda kurung.',
      },
    },
  },
];
