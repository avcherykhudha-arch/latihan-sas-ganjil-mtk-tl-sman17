import type { QuestionItem } from '../types/exam';

export const questionsLingkaran: QuestionItem[] = [
  {
    id: 1,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui pusat dan jari-jari',
    stimulus:
      'Pada bidang koordinat Kartesius, titik pusat lingkaran $L$ merupakan titik potong antara garis $2x - y = 5$ dan garis $x + y = 4$. Diketahui pula luas daerah lingkaran $L$ adalah $25\\pi\\text{ satuan luas}$.',
    prompt: 'Persamaan umum lingkaran $L$ tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 6x - 2y - 15 = 0$',
      B: '$x^2 + y^2 - 6x - 2y + 15 = 0$',
      C: '$x^2 + y^2 + 6x + 2y - 15 = 0$',
      D: '$x^2 + y^2 - 6x - 2y + 5 = 0$',
      E: '$x^2 + y^2 - 2x - 6y - 15 = 0$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Titik potong dua garis linear, luas lingkaran, persamaan baku lingkaran, dan persamaan umum lingkaran.',
      landasanTeori:
        'Lingkaran adalah tempat kedudukan titik-titik pada bidang yang berjarak sama (jari-jari $r$) terhadap suatu titik tetap (pusat $(a, b)$). Jika pusat ditentukan oleh perpotongan dua garis, kita selesaikan sistem persamaan linear dua variabel terlebih dahulu, lalu menentukan $r$ dari luas $\\pi r^2$ sebelum menyusun persamaan baku dan menguraikannya menjadi bentuk umum.',
      rumusPenting: [
        'L_{\\text{lingkaran}} = \\pi r^2',
        '(x - a)^2 + (y - b)^2 = r^2',
        'x^2 + y^2 + Ax + By + C = 0',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan koordinat titik pusat lingkaran',
          isi: 'Eliminasi $y$ dari sistem persamaan $2x - y = 5$ dan $x + y = 4$ dengan menjumlahkan kedua persamaan: $(2x - y) + (x + y) = 5 + 4 \\implies 3x = 9 \\implies x = 3$. Substitusikan $x = 3$ ke persamaan $x + y = 4$, diperoleh $3 + y = 4 \\implies y = 1$. Jadi, titik pusat lingkaran adalah $P(3, 1)$ dengan $a = 3$ dan $b = 1$.',
        },
        {
          judul: 'Langkah 2. Menentukan kuadrat panjang jari-jari ($r^2$)',
          isi: 'Diketahui luas lingkaran $25\\pi$, sehingga $\\pi r^2 = 25\\pi \\implies r^2 = 25$ (atau $r = 5$).',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku lingkaran',
          isi: 'Substitusikan $a = 3$, $b = 1$, dan $r^2 = 25$ ke persamaan baku: $(x - 3)^2 + (y - 1)^2 = 25$.',
        },
        {
          judul: 'Langkah 4. Menguraikan ke bentuk umum persamaan lingkaran',
          isi: 'Jabarkan bentuk kuadrat: $(x^2 - 6x + 9) + (y^2 - 2y + 1) = 25 \\implies x^2 + y^2 - 6x - 2y + 10 - 25 = 0 \\implies x^2 + y^2 - 6x - 2y - 15 = 0$.',
        },
        {
          judul: 'Langkah 5. Menentukan opsi jawaban yang tepat',
          isi: 'Persamaan umum yang diperoleh sesuai dengan pilihan A.',
        },
      ],
      pemeriksaan:
        'Periksa kembali dari bentuk umum $x^2 + y^2 - 6x - 2y - 15 = 0$: pusatnya $(-(-6)/2, -(-2)/2) = (3, 1)$, memenuhi $2(3) - 1 = 5$ dan $3 + 1 = 4$. Jari-jarinya $r = \\sqrt{3^2 + 1^2 - (-15)} = \\sqrt{9 + 1 + 15} = \\sqrt{25} = 5$, sehingga luasnya $\\pi(5)^2 = 25\\pi$. Terbukti benar.',
      kesimpulan: 'Persamaan umum lingkaran $L$ adalah $x^2 + y^2 - 6x - 2y - 15 = 0$ (Opsi A).',
      ingatRumus: {
        formula: '(x - a)^2 + (y - b)^2 = r^2',
        catatan: 'Pusat lingkaran $(a, b)$ dan jari-jari $r > 0$.',
      },
    },
  },
  {
    id: 2,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui pusat dan jari-jari',
    stimulus:
      'Perhatikan grafik lingkaran pada bidang Kartesius di bawah ini yang berpusat di titik $P(-2, 3)$. Diketahui keliling lingkaran tersebut adalah $8\\pi\\text{ satuan}$.',
    diagram: {
      kind: 'circle',
      xMin: -7,
      xMax: 3,
      yMin: -2,
      yMax: 8,
      circles: [{ cx: -2, cy: 3, r: 4, primary: true }],
      points: [{ x: -2, y: 3, label: 'P(-2, 3)', labelPos: 'tr' }],
      caption: 'Lingkaran berpusat di P(-2, 3) pada bidang Kartesius',
    },
    prompt: 'Persamaan umum lingkaran tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 4x + 6y - 3 = 0$',
      B: '$x^2 + y^2 + 4x - 6y - 3 = 0$',
      C: '$x^2 + y^2 + 4x - 6y + 3 = 0$',
      D: '$x^2 + y^2 + 4x - 6y - 51 = 0$',
      E: '$x^2 + y^2 + 2x - 3y - 3 = 0$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Keliling lingkaran dan transformasi persamaan baku ke persamaan umum lingkaran.',
      landasanTeori:
        'Dari nilai keliling lingkaran $K = 2\\pi r$, panjang jari-jari $r$ dapat ditentukan secara tunggal. Setelah $a$, $b$, dan $r$ diketahui, persamaan baku $(x - a)^2 + (y - b)^2 = r^2$ dijabarkan dengan hati-hati pada tanda koefisien linearnya.',
      rumusPenting: [
        'K = 2\\pi r',
        '(x - a)^2 + (y - b)^2 = r^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengidentifikasi pusat dan keliling',
          isi: 'Dari stimulus diketahui pusat $P(-2, 3)$, berarti $a = -2$ dan $b = 3$, serta keliling $K = 8\\pi$.',
        },
        {
          judul: 'Langkah 2. Menentukan jari-jari lingkaran',
          isi: 'Gunakan rumus keliling: $2\\pi r = 8\\pi \\implies r = \\frac{8\\pi}{2\\pi} = 4$, sehingga $r^2 = 16$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Substitusikan nilai $a, b, r^2$: $(x - (-2))^2 + (y - 3)^2 = 4^2 \\implies (x + 2)^2 + (y - 3)^2 = 16$.',
        },
        {
          judul: 'Langkah 4. Menguraikan ke bentuk umum',
          isi: 'Jabarkan: $(x^2 + 4x + 4) + (y^2 - 6y + 9) = 16 \\implies x^2 + y^2 + 4x - 6y + 13 - 16 = 0 \\implies x^2 + y^2 + 4x - 6y - 3 = 0$.',
        },
        {
          judul: 'Langkah 5. Menarik kesimpulan',
          isi: 'Bentuk umum yang sesuai adalah $x^2 + y^2 + 4x - 6y - 3 = 0$ pada pilihan B.',
        },
      ],
      pemeriksaan:
        'Pusat dari $x^2 + y^2 + 4x - 6y - 3 = 0$ adalah $(-4/2, -(-6)/2) = (-2, 3)$ dan $r = \\sqrt{(-2)^2 + 3^2 - (-3)} = \\sqrt{4 + 9 + 3} = \\sqrt{16} = 4$, sehingga $K = 2\\pi(4) = 8\\pi$. Cocok.',
      kesimpulan: 'Persamaan umum lingkaran tersebut adalah $x^2 + y^2 + 4x - 6y - 3 = 0$ (Opsi B).',
      ingatRumus: {
        formula: '(x - a)^2 + (y - b)^2 = r^2 \\iff x^2 + y^2 - 2ax - 2by + (a^2 + b^2 - r^2) = 0',
        catatan: 'Perhatikan perubahan tanda saat menjabarkan $(x - a)^2$ jika $a$ bernilai negatif.',
      },
    },
  },
  {
    id: 3,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui pusat dan satu titik yang dilalui',
    stimulus:
      'Suatu lingkaran berpusat di titik $P$ yang merupakan hasil pencerminan titik $Q(4, 2)$ terhadap sumbu $X$. Lingkaran tersebut melalui titik $A(1, 2)$.',
    prompt: 'Persamaan umum lingkaran tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 8x - 4y - 5 = 0$',
      B: '$x^2 + y^2 + 8x - 4y - 5 = 0$',
      C: '$x^2 + y^2 - 8x + 4y - 5 = 0$',
      D: '$x^2 + y^2 - 8x + 4y + 5 = 0$',
      E: '$x^2 + y^2 - 8x + 4y + 15 = 0$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Refleksi titik terhadap sumbu $X$, jarak dua titik sebagai jari-jari, dan persamaan lingkaran.',
      landasanTeori:
        'Pencerminan titik $(x, y)$ terhadap sumbu $X$ menghasilkan bayangan $(x, -y)$. Jarak antara titik pusat $P(a, b)$ dan satu titik $A(x_1, y_1)$ yang dilalui lingkaran merupakan panjang jari-jari $r$.',
      rumusPenting: [
        '(x, y) \\xrightarrow{M_{x}} (x, -y)',
        'r^2 = (x_1 - a)^2 + (y_1 - b)^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat lingkaran $P$',
          isi: 'Titik $Q(4, 2)$ dicerminkan terhadap sumbu $X$ menghasilkan titik pusat $P(4, -2)$, sehingga $a = 4$ dan $b = -2$.',
        },
        {
          judul: 'Langkah 2. Menghitung $r^2$ dari jarak $P(4, -2)$ ke $A(1, 2)$',
          isi: 'Gunakan rumus jarak: $r^2 = (1 - 4)^2 + (2 - (-2))^2 = (-3)^2 + 4^2 = 9 + 16 = 25$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Substitusikan pusat $(4, -2)$ dan $r^2 = 25$: $(x - 4)^2 + (y + 2)^2 = 25$.',
        },
        {
          judul: 'Langkah 4. Mengubah ke persamaan umum',
          isi: 'Jabarkan: $(x^2 - 8x + 16) + (y^2 + 4y + 4) - 25 = 0 \\implies x^2 + y^2 - 8x + 4y - 5 = 0$.',
        },
        {
          judul: 'Langkah 5. Menentukan opsi jawaban',
          isi: 'Persamaan yang tepat adalah pilihan C.',
        },
      ],
      pemeriksaan:
        'Substitusikan titik $A(1, 2)$ ke persamaan $x^2 + y^2 - 8x + 4y - 5 = 0$: $1^2 + 2^2 - 8(1) + 4(2) - 5 = 1 + 4 - 8 + 8 - 5 = 0$. Titik $A$ memenuhi persamaan dan pusatnya $(4, -2)$. Benar.',
      kesimpulan: 'Persamaan umum lingkaran tersebut adalah $x^2 + y^2 - 8x + 4y - 5 = 0$ (Opsi C).',
      ingatRumus: {
        formula: '(x - a)^2 + (y - b)^2 = (x_1 - a)^2 + (y_1 - b)^2',
        catatan: 'Rumus langsung menyusun persamaan lingkaran berpusat di $(a, b)$ yang melalui $(x_1, y_1)$.',
      },
    },
  },
  {
    id: 4,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui pusat dan satu titik yang dilalui',
    stimulus:
      'Perhatikan grafik lingkaran pada koordinat Kartesius berikut. Lingkaran tersebut berpusat di titik $P(-1, 2)$ dan melalui titik $A(2, 6)$.',
    diagram: {
      kind: 'circle',
      xMin: -7,
      xMax: 5,
      yMin: -4,
      yMax: 8,
      circles: [{ cx: -1, cy: 2, r: 5, primary: true }],
      points: [
        { x: -1, y: 2, label: 'P(-1, 2)', labelPos: 'bl' },
        { x: 2, y: 6, label: 'A(2, 6)', labelPos: 'tr' },
      ],
      segments: [{ x1: -1, y1: 2, x2: 2, y2: 6, dashed: true }],
      caption: 'Lingkaran berpusat di P(-1, 2) melalui titik A(2, 6)',
    },
    prompt: 'Persamaan baku lingkaran tersebut adalah $\\dots$',
    options: {
      A: '$(x - 1)^2 + (y + 2)^2 = 25$',
      B: '$(x + 1)^2 + (y - 2)^2 = 5$',
      C: '$(x + 1)^2 + (y - 2)^2 = 25$',
      D: '$(x - 2)^2 + (y - 6)^2 = 25$',
      E: '$(x + 1)^2 + (y - 2)^2 = 17$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Persamaan baku lingkaran dari pusat dan titik yang dilalui.',
      landasanTeori:
        'Setiap titik $(x_1, y_1)$ pada lingkaran berjarak sama terhadap pusat $(a, b)$, yaitu sebesar jari-jari $r$. Nilai $r^2$ langsung dapat dihitung dengan teorema Pythagoras pada selisih absis dan ordinat.',
      rumusPenting: [
        'r^2 = (x_1 - a)^2 + (y_1 - b)^2',
        '(x - a)^2 + (y - b)^2 = r^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengidentifikasi pusat dan titik yang dilalui',
          isi: 'Pusat lingkaran adalah $P(-1, 2)$, sehingga $a = -1$ dan $b = 2$. Titik yang dilalui adalah $A(2, 6)$.',
        },
        {
          judul: 'Langkah 2. Menghitung kuadrat jari-jari ($r^2$)',
          isi: 'Hitung $r^2 = (2 - (-1))^2 + (6 - 2)^2 = (2 + 1)^2 + 4^2 = 3^2 + 4^2 = 9 + 16 = 25$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Substitusikan $a = -1$, $b = 2$, dan $r^2 = 25$ ke bentuk $(x - a)^2 + (y - b)^2 = r^2$, menghasilkan $(x + 1)^2 + (y - 2)^2 = 25$.',
        },
        {
          judul: 'Langkah 4. Memastikan tidak tertukar posisi',
          isi: 'Perhatikan bahwa ruas kanan persamaan baku adalah $r^2 = 25$, bukan $r = 5$, dan tanda pada $(x - (-1))$ menjadi $(x + 1)$.',
        },
      ],
      pemeriksaan:
        'Substitusi $A(2, 6)$ ke $(x + 1)^2 + (y - 2)^2 = 25$: $(2 + 1)^2 + (6 - 2)^2 = 9 + 16 = 25$. Memenuhi persamaan.',
      kesimpulan: 'Persamaan baku lingkaran tersebut adalah $(x + 1)^2 + (y - 2)^2 = 25$ (Opsi C).',
      ingatRumus: {
        formula: '(x - a)^2 + (y - b)^2 = r^2',
        catatan: 'Ruas kanan persamaan baku selalu bernilai $r^2$, bukan $r$.',
      },
    },
  },
  {
    id: 5,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui kedua ujung diameter',
    stimulus:
      'Ruas garis $AB$ merupakan diameter suatu lingkaran dengan koordinat titik $A(-3, 5)$ dan $B(5, -1)$.',
    prompt: 'Persamaan umum lingkaran tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 2x - 4y - 20 = 0$',
      B: '$x^2 + y^2 + 2x + 4y - 20 = 0$',
      C: '$x^2 + y^2 - 2x - 4y - 95 = 0$',
      D: '$x^2 + y^2 - 2x - 4y + 20 = 0$',
      E: '$x^2 + y^2 - 8x + 6y - 20 = 0$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Titik tengah diameter sebagai pusat lingkaran dan setengah panjang diameter sebagai jari-jari.',
      landasanTeori:
        'Diameter adalah tali busur terpanjang yang tepat melalui pusat lingkaran. Oleh karena itu, titik pusat $P(a, b)$ merupakan titik tengah dari kedua ujung diameter $A(x_1, y_1)$ dan $B(x_2, y_2)$, sedangkan jari-jari $r$ adalah jarak dari pusat ke salah satu ujung diameter.',
      rumusPenting: [
        'P(a, b) = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)',
        '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan titik pusat lingkaran',
          isi: 'Titik tengah $A(-3, 5)$ dan $B(5, -1)$ adalah $a = \\frac{-3 + 5}{2} = \\frac{2}{2} = 1$ dan $b = \\frac{5 + (-1)}{2} = \\frac{4}{2} = 2$. Jadi pusatnya $P(1, 2)$.',
        },
        {
          judul: 'Langkah 2. Menentukan kuadrat jari-jari ($r^2$)',
          isi: 'Hitung jarak kuadrat dari $P(1, 2)$ ke $B(5, -1)$: $r^2 = (5 - 1)^2 + (-1 - 2)^2 = 4^2 + (-3)^2 = 16 + 9 = 25$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Substitusikan $P(1, 2)$ dan $r^2 = 25$: $(x - 1)^2 + (y - 2)^2 = 25$.',
        },
        {
          judul: 'Langkah 4. Menguraikan menjadi bentuk umum',
          isi: '$(x^2 - 2x + 1) + (y^2 - 4y + 4) - 25 = 0 \\implies x^2 + y^2 - 2x - 4y - 20 = 0$.',
        },
        {
          judul: 'Langkah 5. Menyimpulkan pilihan yang tepat',
          isi: 'Persamaan umum yang sesuai adalah pilihan A.',
        },
      ],
      pemeriksaan:
        'Uji kedua ujung diameter dengan rumus $(x + 3)(x - 5) + (y - 5)(y + 1) = 0$: $(x^2 - 2x - 15) + (y^2 - 4y - 5) = x^2 + y^2 - 2x - 4y - 20 = 0$. Kedua cara memberikan hasil identik.',
      kesimpulan: 'Persamaan umum lingkaran tersebut adalah $x^2 + y^2 - 2x - 4y - 20 = 0$ (Opsi A).',
      ingatRumus: {
        formula: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
        catatan: 'Persamaan lingkaran jika $(x_1, y_1)$ dan $(x_2, y_2)$ adalah kedua ujung diameter.',
      },
    },
  },
  {
    id: 6,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui kedua ujung diameter',
    stimulus:
      'Diketahui titik $P(2, -4)$ dan $Q(8, 4)$ pada koordinat Kartesius. Sebuah titik $R(x, y)$ bergerak sedemikian hingga selalu membentuk sudut siku-siku $\\angle PRQ = 90^\\circ$, seperti diilustrasikan pada gambar.',
    diagram: {
      kind: 'circle',
      xMin: -1,
      xMax: 11,
      yMin: -6,
      yMax: 6,
      circles: [{ cx: 5, cy: 0, r: 5, primary: true }],
      points: [
        { x: 2, y: -4, label: 'P(2, -4)', labelPos: 'bl' },
        { x: 8, y: 4, label: 'Q(8, 4)', labelPos: 'tr' },
        { x: 2, y: 4, label: 'R(x, y)', labelPos: 'tl' },
      ],
      segments: [
        { x1: 2, y1: -4, x2: 8, y2: 4, dashed: true },
        { x1: 2, y1: -4, x2: 2, y2: 4 },
        { x1: 2, y1: 4, x2: 8, y2: 4, rightAngleAt: { x: 2, y: 4 } },
      ],
      caption: 'Kedudukan titik R(x, y) dengan ∠PRQ = 90° terhadap P(2, -4) dan Q(8, 4)',
    },
    prompt: 'Persamaan tempat kedudukan titik $R(x, y)$ tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 5x = 0$',
      B: '$x^2 + y^2 - 10x = 0$',
      C: '$x^2 + y^2 + 10x = 0$',
      D: '$x^2 + y^2 - 10x - 25 = 0$',
      E: '$x^2 + y^2 - 10x - 75 = 0$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Sudut keliling yang menghadap diameter lingkaran (Teorema Thales) dan persamaan lingkaran dengan ujung diameter.',
      landasanTeori:
        'Menurut Teorema Thales, tempat kedudukan titik-titik $R$ yang membentuk sudut $\\angle PRQ = 90^\\circ$ adalah lingkaran dengan ruas garis $PQ$ sebagai diameternya. Secara vektor atau gradien, garis $PR \\perp QR$ menghasilkan persamaan lingkaran berdiameter $PQ$.',
      rumusPenting: [
        '(x - x_P)(x - x_Q) + (y - y_P)(y - y_Q) = 0',
        'P_{\\text{pusat}} = \\left(\\frac{x_P + x_Q}{2}, \\frac{y_P + y_Q}{2}\\right)',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat lingkaran dari titik tengah $PQ$',
          isi: 'Karena $PQ$ adalah diameter, koordinat pusatnya adalah $a = \\frac{2 + 8}{2} = 5$ dan $b = \\frac{-4 + 4}{2} = 0$, sehingga pusatnya $(5, 0)$.',
        },
        {
          judul: 'Langkah 2. Menentukan kuadrat jari-jari ($r^2$)',
          isi: 'Hitung jarak kuadrat dari pusat $(5, 0)$ ke titik $Q(8, 4)$: $r^2 = (8 - 5)^2 + (4 - 0)^2 = 3^2 + 4^2 = 9 + 16 = 25$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku lingkaran',
          isi: 'Substitusikan pusat $(5, 0)$ dan $r^2 = 25$: $(x - 5)^2 + (y - 0)^2 = 25$.',
        },
        {
          judul: 'Langkah 4. Menguraikan ke persamaan umum',
          isi: '$(x^2 - 10x + 25) + y^2 = 25 \\implies x^2 + y^2 - 10x + 25 - 25 = 0 \\implies x^2 + y^2 - 10x = 0$.',
        },
        {
          judul: 'Langkah 5. Kesimpulan',
          isi: 'Persamaan tempat kedudukan titik $R$ adalah $x^2 + y^2 - 10x = 0$ (Opsi B).',
        },
      ],
      pemeriksaan:
        'Dengan rumus diameter $(x - 2)(x - 8) + (y + 4)(y - 4) = 0$: $(x^2 - 10x + 16) + (y^2 - 16) = x^2 + y^2 - 10x = 0$. Titik $P(2, -4)$ memberi $4 + 16 - 20 = 0$ dan $Q(8, 4)$ memberi $64 + 16 - 80 = 0$. Tepat.',
      kesimpulan: 'Persamaan tempat kedudukan titik $R(x, y)$ adalah $x^2 + y^2 - 10x = 0$ (Opsi B).',
      ingatRumus: {
        formula: '(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0',
        catatan: 'Sudut keliling menghadap diameter selalu $90^\\circ$, sehingga vektor $\\vec{RP} \\cdot \\vec{RQ} = 0$.',
      },
    },
  },
  {
    id: 7,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran jika diketahui tiga titik yang dilalui',
    stimulus:
      'Sebuah lingkaran pada bidang koordinat Kartesius melalui tiga titik yang tidak segaris, yaitu $A(-2, 4)$, $B(6, 4)$, dan $C(2, -4)$.',
    prompt: 'Persamaan umum lingkaran yang melalui ketiga titik tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 4x - 2y - 20 = 0$',
      B: '$x^2 + y^2 + 4x + 2y - 20 = 0$',
      C: '$x^2 + y^2 - 4x + 2y - 20 = 0$',
      D: '$x^2 + y^2 - 4x - 2y + 20 = 0$',
      E: '$x^2 + y^2 - 2x - 4y - 20 = 0$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Menentukan persamaan umum lingkaran $x^2 + y^2 + Ax + By + C = 0$ dari tiga titik yang dilalui.',
      landasanTeori:
        'Tiga titik yang tidak segaris menentukan tepat satu lingkaran. Dengan menyubstitusikan koordinat masing-masing titik ke persamaan umum $x^2 + y^2 + Ax + By + C = 0$, terbentuk sistem persamaan linear tiga variabel (SPLTV) dalam $A, B,$ dan $C$.',
      rumusPenting: [
        'x^2 + y^2 + Ax + By + C = 0',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menyubstitusikan ketiga titik ke bentuk umum',
          isi: 'Untuk $A(-2, 4)$: $(-2)^2 + 4^2 - 2A + 4B + C = 0 \\implies -2A + 4B + C = -20$ ...(1). Untuk $B(6, 4)$: $6^2 + 4^2 + 6A + 4B + C = 0 \\implies 6A + 4B + C = -52$ ...(2). Untuk $C(2, -4)$: $2^2 + (-4)^2 + 2A - 4B + C = 0 \\implies 2A - 4B + C = -20$ ...(3).',
        },
        {
          judul: 'Langkah 2. Menentukan nilai $A$ dengan mengeliminasi $B$ dan $C$',
          isi: 'Kurangkan persamaan (1) dari persamaan (2): $(6A + 4B + C) - (-2A + 4B + C) = -52 - (-20) \\implies 8A = -32 \\implies A = -4$.',
        },
        {
          judul: 'Langkah 3. Menentukan nilai $B$ dan $C$',
          isi: 'Substitusikan $A = -4$ ke (1) dan (3): dari (1), $-2(-4) + 4B + C = -20 \\implies 4B + C = -28$. Dari (3), $2(-4) - 4B + C = -20 \\implies -4B + C = -12$. Jumlahkan keduanya: $2C = -40 \\implies C = -20$. Kemudian $4B + (-20) = -28 \\implies 4B = -8 \\implies B = -2$.',
        },
        {
          judul: 'Langkah 4. Menyusun persamaan umum lingkaran',
          isi: 'Substitusikan $A = -4$, $B = -2$, dan $C = -20$ ke bentuk umum: $x^2 + y^2 - 4x - 2y - 20 = 0$.',
        },
        {
          judul: 'Langkah 5. Menentukan opsi jawaban',
          isi: 'Persamaan yang tepat sesuai pilihan A.',
        },
      ],
      pemeriksaan:
        'Uji titik $C(2, -4)$: $2^2 + (-4)^2 - 4(2) - 2(-4) - 20 = 4 + 16 - 8 + 8 - 20 = 0$. Uji $A(-2, 4)$: $4 + 16 + 8 - 8 - 20 = 0$. Uji $B(6, 4)$: $36 + 16 - 24 - 8 - 20 = 0$. Ketiganya memenuhi.',
      kesimpulan: 'Persamaan umum lingkaran tersebut adalah $x^2 + y^2 - 4x - 2y - 20 = 0$ (Opsi A).',
      ingatRumus: {
        formula: 'x^2 + y^2 + Ax + By + C = 0',
        catatan: 'Jika diketahui 3 titik, substitusikan tiap titik ke bentuk umum untuk membentuk SPLTV.',
      },
    },
  },
  {
    id: 8,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran yang menyinggung sumbu X atau sumbu Y',
    stimulus:
      'Sebuah lingkaran terletak seluruhnya di kuadran IV, menyinggung sumbu $X$ tepat di titik $(3, 0)$, dan memiliki panjang jari-jari $4\\text{ satuan}$ sebagaimana diilustrasikan pada grafik.',
    diagram: {
      kind: 'circle',
      xMin: -2,
      xMax: 8,
      yMin: -9,
      yMax: 2,
      circles: [{ cx: 3, cy: -4, r: 4, primary: true }],
      points: [{ x: 3, y: 0, label: '(3, 0)', labelPos: 'tr' }],
      caption: 'Lingkaran di kuadran IV menyinggung sumbu X di (3, 0)',
    },
    prompt: 'Persamaan umum lingkaran tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 6x - 8y + 9 = 0$',
      B: '$x^2 + y^2 - 6x + 8y + 16 = 0$',
      C: '$x^2 + y^2 - 6x + 8y + 9 = 0$',
      D: '$x^2 + y^2 + 6x - 8y + 9 = 0$',
      E: '$x^2 + y^2 - 6x + 8y - 9 = 0$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Lingkaran yang menyinggung sumbu $X$ pada kuadran tertentu.',
      landasanTeori:
        'Jika suatu lingkaran berpusat di $(a, b)$ menyinggung sumbu $X$, jari-jari lingkaran tegak lurus sumbu $X$ di titik singgung $(a, 0)$, sehingga $r = |b|$. Karena lingkaran berada di kuadran IV ($x > 0$ dan $y < 0$), maka $b = -r$.',
      rumusPenting: [
        '\\text{Menyinggung sumbu } X \\text{ di } (a, 0) \\implies r = |b|',
        '(x - a)^2 + (y - b)^2 = r^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan absis titik pusat ($a$)',
          isi: 'Titik singgung pada sumbu $X$ adalah $(3, 0)$. Karena jari-jari ke titik singgung tegak lurus sumbu $X$, absis pusat sama dengan absis titik singgung, yakni $a = 3$.',
        },
        {
          judul: 'Langkah 2. Menentukan ordinat titik pusat ($b$)',
          isi: 'Diketahui $r = 4$ dan lingkaran berada di kuadran IV ($y < 0$), maka ordinat pusat adalah $b = -4$. Jadi pusatnya $P(3, -4)$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Substitusikan $a = 3$, $b = -4$, dan $r = 4$: $(x - 3)^2 + (y + 4)^2 = 4^2 = 16$.',
        },
        {
          judul: 'Langkah 4. Menguraikan ke bentuk umum',
          isi: '$(x^2 - 6x + 9) + (y^2 + 8y + 16) = 16 \\implies x^2 + y^2 - 6x + 8y + 25 - 16 = 0 \\implies x^2 + y^2 - 6x + 8y + 9 = 0$.',
        },
        {
          judul: 'Langkah 5. Kesimpulan',
          isi: 'Persamaan yang tepat adalah pilihan C.',
        },
      ],
      pemeriksaan:
        'Substitusikan $y = 0$ ke $x^2 + y^2 - 6x + 8y + 9 = 0$: diperoleh $x^2 - 6x + 9 = 0 \\implies (x - 3)^2 = 0 \\implies x = 3$ (akar kembar, artinya menyinggung sumbu $X$ tepat di $(3, 0)$). Pusatnya $(3, -4)$ berada di kuadran IV.',
      kesimpulan: 'Persamaan umum lingkaran tersebut adalah $x^2 + y^2 - 6x + 8y + 9 = 0$ (Opsi C).',
      ingatRumus: {
        formula: '(x - a)^2 + (y - b)^2 = b^2',
        catatan: 'Lingkaran berpusat di $(a, b)$ yang menyinggung sumbu $X$ memiliki $r = |b|$.',
      },
    },
  },
  {
    id: 9,
    topic: 'Lingkaran',
    indicator: 'Menyusun persamaan lingkaran yang menyinggung sumbu X atau sumbu Y',
    stimulus:
      'Suatu lingkaran berpusat pada garis $y = 2x - 1$, terletak di kuadran I, berjari-jari $3\\text{ satuan}$, serta menyinggung sumbu $Y$.',
    prompt: 'Persamaan umum lingkaran tersebut adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 6x - 10y + 25 = 0$',
      B: '$x^2 + y^2 - 6x - 10y + 9 = 0$',
      C: '$x^2 + y^2 - 4x - 6y + 9 = 0$',
      D: '$x^2 + y^2 - 6x - 10y + 34 = 0$',
      E: '$x^2 + y^2 + 6x + 10y + 25 = 0$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Lingkaran yang menyinggung sumbu $Y$ dengan pusat berada pada suatu garis.',
      landasanTeori:
        'Jika lingkaran berpusat di $(a, b)$ menyinggung sumbu $Y$, jarak pusat ke sumbu $Y$ sama dengan jari-jari lingkaran, yaitu $|a| = r$. Karena pusat berada di kuadran I, nilai $a > 0$ sehingga $a = r$. Selanjutnya koordinat $b$ diperoleh dari persamaan garis yang memuat pusat.',
      rumusPenting: [
        '\\text{Menyinggung sumbu } Y \\implies r = |a|',
        '(x - a)^2 + (y - b)^2 = r^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan absis pusat ($a$)',
          isi: 'Lingkaran menyinggung sumbu $Y$ dan berjari-jari $r = 3$, serta berada di kuadran I ($a > 0$), sehingga $a = 3$.',
        },
        {
          judul: 'Langkah 2. Menentukan ordinat pusat ($b$)',
          isi: 'Karena pusat $(3, b)$ terletak pada garis $y = 2x - 1$, substitusikan $x = 3$: $b = 2(3) - 1 = 5$. Jadi pusatnya $P(3, 5)$ (terletak di kuadran I).',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku',
          isi: 'Dengan $P(3, 5)$ dan $r = 3$: $(x - 3)^2 + (y - 5)^2 = 3^2 = 9$.',
        },
        {
          judul: 'Langkah 4. Menguraikan ke persamaan umum',
          isi: '$(x^2 - 6x + 9) + (y^2 - 10y + 25) = 9 \\implies x^2 + y^2 - 6x - 10y + 34 - 9 = 0 \\implies x^2 + y^2 - 6x - 10y + 25 = 0$.',
        },
        {
          judul: 'Langkah 5. Menentukan opsi yang benar',
          isi: 'Persamaan umum yang sesuai adalah pilihan A.',
        },
      ],
      pemeriksaan:
        'Uji titik potong dengan sumbu $Y$ ($x = 0$): $y^2 - 10y + 25 = 0 \\implies (y - 5)^2 = 0 \\implies y = 5$ (menyinggung sumbu $Y$ di $(0, 5)$). Pusat $(3, 5)$ memenuhi $5 = 2(3) - 1$. Terbukti benar.',
      kesimpulan: 'Persamaan umum lingkaran tersebut adalah $x^2 + y^2 - 6x - 10y + 25 = 0$ (Opsi A).',
      ingatRumus: {
        formula: '(x - a)^2 + (y - b)^2 = a^2',
        catatan: 'Lingkaran berpusat di $(a, b)$ yang menyinggung sumbu $Y$ memiliki $r = |a|$.',
      },
    },
  },
  {
    id: 10,
    topic: 'Lingkaran',
    indicator: 'Menentukan persamaan lingkaran yang sepusat dengan lingkaran lain',
    stimulus:
      'Perhatikan ilustrasi dua lingkaran yang sepusat (konsentris), yaitu $L_1$ dan $L_2$. Lingkaran $L_1$ memiliki persamaan $x^2 + y^2 - 4x + 6y - 12 = 0$. Diketahui panjang jari-jari lingkaran $L_2$ adalah dua kali panjang jari-jari lingkaran $L_1$.',
    diagram: {
      kind: 'circle',
      xMin: -9,
      xMax: 13,
      yMin: -14,
      yMax: 8,
      circles: [
        { cx: 2, cy: -3, r: 5, label: 'L₁', dashed: true },
        { cx: 2, cy: -3, r: 10, label: 'L₂', primary: true },
      ],
      points: [{ x: 2, y: -3, label: 'P', labelPos: 'tr' }],
      caption: 'Dua lingkaran sepusat L₁ dan L₂ dengan pusat yang sama P',
    },
    prompt: 'Persamaan umum lingkaran $L_2$ adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 - 4x + 6y - 24 = 0$',
      B: '$x^2 + y^2 - 4x + 6y - 37 = 0$',
      C: '$x^2 + y^2 - 4x + 6y - 87 = 0$',
      D: '$x^2 + y^2 + 4x - 6y - 87 = 0$',
      E: '$x^2 + y^2 - 4x + 6y - 100 = 0$',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Lingkaran sepusat (konsentris), menentukan pusat dan jari-jari dari bentuk umum.',
      landasanTeori:
        'Dua lingkaran dikatakan sepusat apabila memiliki koordinat titik pusat yang sama $(a, b)$, sehingga koefisien $x$ dan koefisien $y$ pada persamaan bentuk umumnya sama, namun nilai konstanta $C$ berbeda karena perbedaan panjang jari-jari.',
      rumusPenting: [
        'P = \\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)',
        'r = \\sqrt{a^2 + b^2 - C}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat lingkaran $L_1$',
          isi: 'Dari $L_1: x^2 + y^2 - 4x + 6y - 12 = 0$, diperoleh $A = -4$, $B = 6$, dan $C_1 = -12$. Maka pusatnya $P = \\left(-\\frac{-4}{2}, -\\frac{6}{2}\\right) = (2, -3)$.',
        },
        {
          judul: 'Langkah 2. Menentukan jari-jari $L_1$ ($r_1$)',
          isi: 'Hitung $r_1 = \\sqrt{2^2 + (-3)^2 - (-12)} = \\sqrt{4 + 9 + 12} = \\sqrt{25} = 5$.',
        },
        {
          judul: 'Langkah 3. Menentukan jari-jari $L_2$ ($r_2$)',
          isi: 'Karena jari-jari $L_2$ adalah dua kali jari-jari $L_1$, maka $r_2 = 2r_1 = 2(5) = 10$, sehingga $r_2^2 = 100$.',
        },
        {
          judul: 'Langkah 4. Menyusun persamaan lingkaran $L_2$',
          isi: 'Karena $L_2$ sepusat di $P(2, -3)$, persamaannya $(x - 2)^2 + (y + 3)^2 = 100$. Jabarkan: $x^2 - 4x + 4 + y^2 + 6y + 9 - 100 = 0 \\implies x^2 + y^2 - 4x + 6y - 87 = 0$.',
        },
        {
          judul: 'Langkah 5. Kesimpulan',
          isi: 'Persamaan umum $L_2$ sesuai dengan pilihan C.',
        },
      ],
      pemeriksaan:
        'Dari $x^2 + y^2 - 4x + 6y - 87 = 0$, pusatnya tetap $(2, -3)$ dan $r_2 = \\sqrt{4 + 9 - (-87)} = \\sqrt{100} = 10 = 2 \\times 5$. Benar.',
      kesimpulan: 'Persamaan umum lingkaran $L_2$ adalah $x^2 + y^2 - 4x + 6y - 87 = 0$ (Opsi C).',
      ingatRumus: {
        formula: 'x^2 + y^2 + Ax + By + C_2 = 0 \\quad \\text{dengan } C_2 = a^2 + b^2 - r_2^2',
        catatan: 'Lingkaran sepusat memiliki nilai koefisien $A$ dan $B$ yang sama, hanya konstantanya yang berubah.',
      },
    },
  },
  {
    id: 11,
    topic: 'Lingkaran',
    indicator: 'Menentukan persamaan lingkaran yang sepusat dengan lingkaran lain',
    stimulus:
      'Suatu lingkaran $L$ sepusat dengan lingkaran $x^2 + y^2 + 8x - 2y - 8 = 0$ dan melalui titik $T(1, 5)$.',
    prompt: 'Persamaan umum lingkaran $L$ adalah $\\dots$',
    options: {
      A: '$x^2 + y^2 + 8x - 2y - 24 = 0$',
      B: '$x^2 + y^2 - 8x + 2y - 24 = 0$',
      C: '$x^2 + y^2 + 8x - 2y - 41 = 0$',
      D: '$x^2 + y^2 + 8x - 2y - 8 = 0$',
      E: '$x^2 + y^2 + 8x - 2y + 24 = 0$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Lingkaran sepusat yang melalui suatu titik tertentu.',
      landasanTeori:
        'Karena sepusat, lingkaran $L$ memiliki pusat $(a, b)$ yang sama dengan lingkaran acuan. Jari-jari $L$ ditentukan oleh jarak antara titik pusat tersebut dengan titik $T(1, 5)$ yang dilaluinya.',
      rumusPenting: [
        'P(a, b) = \\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)',
        'r^2 = (x_T - a)^2 + (y_T - b)^2',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat lingkaran acuan',
          isi: 'Dari $x^2 + y^2 + 8x - 2y - 8 = 0$, nilai $A = 8$ dan $B = -2$. Maka pusatnya $P = \\left(-\\frac{8}{2}, -\\frac{-2}{2}\\right) = (-4, 1)$.',
        },
        {
          judul: 'Langkah 2. Menghitung $r^2$ dari jarak $P(-4, 1)$ ke $T(1, 5)$',
          isi: 'Substitusikan ke rumus jarak: $r^2 = (1 - (-4))^2 + (5 - 1)^2 = 5^2 + 4^2 = 25 + 16 = 41$.',
        },
        {
          judul: 'Langkah 3. Menyusun persamaan baku lingkaran $L$',
          isi: 'Gunakan pusat $(-4, 1)$ dan $r^2 = 41$: $(x + 4)^2 + (y - 1)^2 = 41$.',
        },
        {
          judul: 'Langkah 4. Menguraikan ke persamaan umum',
          isi: 'Jabarkan: $(x^2 + 8x + 16) + (y^2 - 2y + 1) - 41 = 0 \\implies x^2 + y^2 + 8x - 2y - 24 = 0$.',
        },
        {
          judul: 'Langkah 5. Alternatif cepat dan kesimpulan',
          isi: 'Dapat juga langsung memisalkan $L: x^2 + y^2 + 8x - 2y + C = 0$ lalu substitusi $T(1, 5)$: $1 + 25 + 8 - 10 + C = 0 \\implies 24 + C = 0 \\implies C = -24$. Jadi pilihannya A.',
        },
      ],
      pemeriksaan:
        'Substitusi $T(1, 5)$ ke $x^2 + y^2 + 8x - 2y - 24 = 0$: $1 + 25 + 8 - 10 - 24 = 0$. Pusatnya $(-4, 1)$ sama dengan lingkaran acuan. Benar.',
      kesimpulan: 'Persamaan umum lingkaran $L$ adalah $x^2 + y^2 + 8x - 2y - 24 = 0$ (Opsi A).',
      ingatRumus: {
        formula: 'x^2 + y^2 + Ax + By + C = 0',
        catatan: 'Untuk mencari lingkaran sepusat yang melalui $(x_1, y_1)$, cukup pertahankan $Ax + By$ dan cari konstanta $C$ baru dengan substitusi titik.',
      },
    },
  },
  {
    id: 12,
    topic: 'Lingkaran',
    indicator: 'Menentukan pusat dan jari-jari lingkaran dari persamaan bentuk umum',
    stimulus: 'Diketahui sebuah lingkaran mempunyai persamaan umum $x^2 + y^2 + 10x - 14y + 38 = 0$.',
    prompt: 'Koordinat titik pusat $P$ dan panjang jari-jari $r$ lingkaran tersebut berturut-turut adalah $\\dots$',
    options: {
      A: '$P(5, -7)$ dan $r = 6$',
      B: '$P(-5, 7)$ dan $r = 6$',
      C: '$P(-5, 7)$ dan $r = 36$',
      D: '$P(-5, 7)$ dan $r = 4\\sqrt{7}$',
      E: '$P(-10, 14)$ dan $r = 6$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Menentukan pusat dan jari-jari lingkaran dari bentuk umum dengan melengkapkan kuadrat sempurna.',
      landasanTeori:
        'Persamaan umum $x^2 + y^2 + Ax + By + C = 0$ dapat diubah ke bentuk baku $(x - a)^2 + (y - b)^2 = r^2$ dengan melengkapkan kuadrat sempurna pada variabel $x$ dan $y$.',
      rumusPenting: [
        'P(a, b) = \\left(-\\frac{A}{2}, -\\frac{B}{2}\\right)',
        'r = \\sqrt{\\left(-\\frac{A}{2}\\right)^2 + \\left(-\\frac{B}{2}\\right)^2 - C}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Mengelompokkan suku $x$ dan suku $y$',
          isi: 'Tulis ulang persamaan menjadi $(x^2 + 10x) + (y^2 - 14y) = -38$.',
        },
        {
          judul: 'Langkah 2. Melengkapkan kuadrat sempurna',
          isi: 'Tambahkan $(\\frac{10}{2})^2 = 25$ untuk $x$ dan $(\\frac{-14}{2})^2 = 49$ untuk $y$ pada kedua ruas: $(x^2 + 10x + 25) + (y^2 - 14y + 49) = -38 + 25 + 49$.',
        },
        {
          judul: 'Langkah 3. Mengubah ke bentuk baku',
          isi: 'Sederhanakan kedua ruas: $(x + 5)^2 + (y - 7)^2 = 36$.',
        },
        {
          judul: 'Langkah 4. Mengidentifikasi pusat dan jari-jari',
          isi: 'Bentuk $(x - (-5))^2 + (y - 7)^2 = 6^2$ menunjukkan titik pusat $P(-5, 7)$ dan jari-jari $r = \\sqrt{36} = 6$.',
        },
      ],
      pemeriksaan:
        'Cek dengan rumus langsung: $a = -\\frac{10}{2} = -5$, $b = -\\frac{-14}{2} = 7$, dan $r = \\sqrt{(-5)^2 + 7^2 - 38} = \\sqrt{25 + 49 - 38} = \\sqrt{36} = 6$. Tepat.',
      kesimpulan: 'Titik pusatnya $P(-5, 7)$ dan jari-jarinya $r = 6$ (Opsi B).',
      ingatRumus: {
        formula: 'r = \\sqrt{\\frac{A^2}{4} + \\frac{B^2}{4} - C}',
        catatan: 'Jangan lupa mengambil akar kuadrat dari ruas kanan untuk memperoleh $r$.',
      },
    },
  },
  {
    id: 13,
    topic: 'Lingkaran',
    indicator: 'Menentukan pusat dan jari-jari lingkaran dari persamaan bentuk umum',
    stimulus:
      'Diketahui lingkaran $L \\equiv x^2 + y^2 - 12x + 16y + 51 = 0$. Sebuah persegi $ABCD$ dilukis di dalam lingkaran $L$ sehingga keempat titik sudutnya terletak tepat pada lingkaran $L$.',
    prompt: 'Panjang diagonal dan luas persegi $ABCD$ berturut-turut adalah $\\dots$',
    options: {
      A: '$7$ satuan dan $49$ satuan luas',
      B: '$14$ satuan dan $49$ satuan luas',
      C: '$14$ satuan dan $98$ satuan luas',
      D: '$14$ satuan dan $196$ satuan luas',
      E: '$7\\sqrt{2}$ satuan dan $98$ satuan luas',
    },
    correctOption: 'C',
    explanation: {
      konsep: 'Hubungan jari-jari lingkaran dengan diagonal persegi yang terlukis di dalamnya.',
      landasanTeori:
        'Jika keempat titik sudut suatu persegi berada pada lingkaran, maka pusat lingkaran berimpit dengan perpotongan kedua diagonal persegi. Dengan demikian, panjang diagonal persegi sama dengan panjang diameter lingkaran ($d = 2r$). Luas persegi yang diketahui panjang diagonalnya $d$ adalah $L = \\frac{1}{2}d^2$.',
      rumusPenting: [
        'r = \\sqrt{a^2 + b^2 - C}',
        'd_{\\text{persegi}} = 2r, \\quad L_{\\text{persegi}} = \\frac{d^2}{2}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat lingkaran $L$',
          isi: 'Dari $x^2 + y^2 - 12x + 16y + 51 = 0$, diperoleh $A = -12$, $B = 16$, $C = 51$. Maka pusat $P = \\left(-\\frac{-12}{2}, -\\frac{16}{2}\\right) = (6, -8)$.',
        },
        {
          judul: 'Langkah 2. Menghitung jari-jari lingkaran',
          isi: '$r = \\sqrt{6^2 + (-8)^2 - 51} = \\sqrt{36 + 64 - 51} = \\sqrt{100 - 51} = \\sqrt{49} = 7$.',
        },
        {
          judul: 'Langkah 3. Menghitung panjang diagonal persegi $ABCD$',
          isi: 'Karena diagonal persegi sama dengan diameter lingkaran luarnya, maka $d = 2r = 2(7) = 14\\text{ satuan}$.',
        },
        {
          judul: 'Langkah 4. Menghitung luas persegi $ABCD$',
          isi: 'Panjang sisi persegi $s = \\frac{d}{\\sqrt{2}} = 7\\sqrt{2}$, sehingga luasnya $L = s^2 = (7\\sqrt{2})^2 = 49 \\times 2 = 98\\text{ satuan luas}$ (atau langsung $L = \\frac{14^2}{2} = \\frac{196}{2} = 98$).',
        },
        {
          judul: 'Langkah 5. Kesimpulan',
          isi: 'Panjang diagonal $14$ satuan dan luasnya $98$ satuan luas, sesuai pilihan C.',
        },
      ],
      pemeriksaan:
        'Periksa panjang sisi persegi $s = 7\\sqrt{2}$: dengan Pythagoras, $d = \\sqrt{s^2 + s^2} = \\sqrt{98 + 98} = \\sqrt{196} = 14 = 2r$. Konsisten.',
      kesimpulan: 'Panjang diagonal adalah $14$ satuan dan luas persegi $ABCD$ adalah $98$ satuan luas (Opsi C).',
      ingatRumus: {
        formula: 'L_{\\text{persegi}} = \\frac{d^2}{2} = 2r^2',
        catatan: 'Persegi di dalam lingkaran berjari-jari $r$ memiliki diagonal $2r$ dan luas $2r^2$.',
      },
    },
  },
  {
    id: 14,
    topic: 'Lingkaran',
    indicator: 'Menentukan pusat dan jari-jari pada persamaan lingkaran dengan koefisien x² dan y² bukan 1',
    stimulus: 'Diketahui persamaan suatu lingkaran adalah $3x^2 + 3y^2 - 18x + 24y - 33 = 0$.',
    prompt: 'Koordinat titik pusat dan panjang jari-jari lingkaran tersebut berturut-turut adalah $\\dots$',
    options: {
      A: '$(3, -4)$ dan $r = 6$',
      B: '$(-3, 4)$ dan $r = 6$',
      C: '$(9, -12)$ dan $r = 6\\sqrt{7}$',
      D: '$(3, -4)$ dan $r = \\sqrt{14}$',
      E: '$(3, -4)$ dan $r = 2\\sqrt{14}$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Normalisasi persamaan umum lingkaran dengan koefisien $x^2$ dan $y^2$ tidak sama dengan $1$.',
      landasanTeori:
        'Rumus pusat $P(-\\frac{A}{2}, -\\frac{B}{2})$ dan jari-jari $r = \\sqrt{a^2 + b^2 - C}$ hanya berlaku apabila koefisien $x^2$ dan $y^2$ sama dengan $1$. Oleh sebab itu, seluruh suku persamaan $kx^2 + ky^2 + px + qy + s = 0$ wajib dibagi dengan $k$ terlebih dahulu.',
      rumusPenting: [
        'kx^2 + ky^2 + px + qy + s = 0 \\xrightarrow{:k} x^2 + y^2 + \\frac{p}{k}x + \\frac{q}{k}y + \\frac{s}{k} = 0',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Membagi seluruh persamaan dengan koefisien $x^2$ dan $y^2$',
          isi: 'Bagi kedua ruas dengan $3$: $\\frac{3x^2 + 3y^2 - 18x + 24y - 33}{3} = 0 \\implies x^2 + y^2 - 6x + 8y - 11 = 0$.',
        },
        {
          judul: 'Langkah 2. Mengidentifikasi koefisien $A, B,$ dan $C$',
          isi: 'Dari bentuk standar tersebut diperoleh $A = -6$, $B = 8$, dan $C = -11$.',
        },
        {
          judul: 'Langkah 3. Menentukan koordinat titik pusat',
          isi: '$a = -\\frac{-6}{2} = 3$ dan $b = -\\frac{8}{2} = -4$, sehingga titik pusatnya $P(3, -4)$.',
        },
        {
          judul: 'Langkah 4. Menghitung panjang jari-jari',
          isi: '$r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\sqrt{36} = 6$.',
        },
        {
          judul: 'Langkah 5. Kesimpulan',
          isi: 'Pusat $(3, -4)$ dan $r = 6$ berada pada opsi A.',
        },
      ],
      pemeriksaan:
        'Kalikan kembali $3[(x - 3)^2 + (y + 4)^2 - 36] = 3[x^2 - 6x + 9 + y^2 + 8y + 16 - 36] = 3x^2 + 3y^2 - 18x + 24y - 33 = 0$. Tepat sama.',
      kesimpulan: 'Titik pusat adalah $(3, -4)$ dan jari-jari $r = 6$ (Opsi A).',
      ingatRumus: {
        formula: 'x^2 + y^2 + Ax + By + C = 0',
        catatan: 'Pastikan koefisien $x^2$ dan $y^2$ sudah bernilai $1$ sebelum menentukan $A, B,$ dan $C$.',
      },
    },
  },
  {
    id: 15,
    topic: 'Lingkaran',
    indicator: 'Menentukan nilai parameter atau konstanta dalam persamaan lingkaran',
    stimulus:
      'Suatu lingkaran dengan persamaan $x^2 + y^2 - 8x + 6y + k = 0$ memiliki panjang jari-jari tepat $7\\text{ satuan}$.',
    prompt: 'Nilai konstanta $k$ yang memenuhi adalah $\\dots$',
    options: {
      A: '$-24$',
      B: '$24$',
      C: '$-18$',
      D: '$18$',
      E: '$-74$',
    },
    correctOption: 'A',
    explanation: {
      konsep: 'Menentukan konstanta $C$ pada persamaan umum lingkaran jika jari-jari diketahui.',
      landasanTeori:
        'Dalam persamaan umum $x^2 + y^2 + Ax + By + C = 0$, konstanta $C$ berkaitan langsung dengan koordinat pusat $(a, b)$ dan jari-jari $r$ melalui hubungan $r^2 = a^2 + b^2 - C$.',
      rumusPenting: [
        'r^2 = \\left(-\\frac{A}{2}\\right)^2 + \\left(-\\frac{B}{2}\\right)^2 - C',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menentukan pusat lingkaran',
          isi: 'Dari $x^2 + y^2 - 8x + 6y + k = 0$, nilai $A = -8$ dan $B = 6$, maka pusatnya $a = -\\frac{-8}{2} = 4$ dan $b = -\\frac{6}{2} = -3$.',
        },
        {
          judul: 'Langkah 2. Menyusun persamaan kuadrat jari-jari',
          isi: 'Diketahui $r = 7$, maka $r^2 = 49$. Substitusikan ke rumus $r^2 = a^2 + b^2 - k$: $49 = 4^2 + (-3)^2 - k$.',
        },
        {
          judul: 'Langkah 3. Menyelesaikan persamaan untuk $k$',
          isi: '$49 = 16 + 9 - k \\implies 49 = 25 - k \\implies k = 25 - 49 = -24$.',
        },
        {
          judul: 'Langkah 4. Kesimpulan',
          isi: 'Nilai $k$ yang memenuhi adalah $-24$ (Opsi A).',
        },
      ],
      pemeriksaan:
        'Dengan $k = -24$, persamaan menjadi $(x - 4)^2 + (y + 3)^2 = 16 + 9 - (-24) = 49$, sehingga $r = \\sqrt{49} = 7$. Benar.',
      kesimpulan: 'Nilai konstanta $k$ yang memenuhi adalah $-24$ (Opsi A).',
      ingatRumus: {
        formula: 'C = a^2 + b^2 - r^2',
        catatan: 'Perhatikan tanda negatif di depan $C$ pada rumus $r^2 = a^2 + b^2 - C$.',
      },
    },
  },
  {
    id: 16,
    topic: 'Lingkaran',
    indicator: 'Menentukan nilai parameter atau konstanta dalam persamaan lingkaran',
    stimulus:
      'Diketahui lingkaran $x^2 + y^2 + px - 6y - 7 = 0$ memiliki panjang jari-jari $5\\text{ satuan}$ dan titik pusatnya terletak di kuadran I.',
    prompt: 'Nilai parameter $p$ yang memenuhi kondisi tersebut adalah $\\dots$',
    options: {
      A: '$-12$',
      B: '$-6$',
      C: '$3$',
      D: '$6$',
      E: '$12$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Parameter koefisien linear pada persamaan umum lingkaran dan syarat kuadran titik pusat.',
      landasanTeori:
        'Nilai parameter $p$ memengaruhi absis pusat $a = -\\frac{p}{2}$ sekaligus jari-jari lingkaran. Karena kuadrat jari-jari menghasilkan dua nilai $p$ (positif dan negatif), informasi letak kuadran titik pusat digunakan untuk memilih tanda $p$ yang valid.',
      rumusPenting: [
        'P(a, b) = \\left(-\\frac{p}{2}, -\\frac{B}{2}\\right)',
        'r^2 = a^2 + b^2 - C',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menyatakan koordinat titik pusat dalam $p$',
          isi: 'Dari $x^2 + y^2 + px - 6y - 7 = 0$, diperoleh $a = -\\frac{p}{2}$ dan $b = -\\frac{-6}{2} = 3$. Karena pusat di kuadran I, harus berlaku $a > 0$, artinya $-\\frac{p}{2} > 0 \\implies p < 0$.',
        },
        {
          judul: 'Langkah 2. Menyusun persamaan jari-jari',
          isi: 'Diketahui $r = 5$ dan $C = -7$. Substitusikan ke $r^2 = a^2 + b^2 - C$: $5^2 = \\left(-\\frac{p}{2}\\right)^2 + 3^2 - (-7)$.',
        },
        {
          judul: 'Langkah 3. Menyelesaikan persamaan kuadrat dalam $p$',
          isi: '$25 = \\frac{p^2}{4} + 9 + 7 \\implies 25 = \\frac{p^2}{4} + 16 \\implies \\frac{p^2}{4} = 9 \\implies p^2 = 36 \\implies p = 6$ atau $p = -6$.',
        },
        {
          judul: 'Langkah 4. Menyeleksi nilai $p$ sesuai syarat kuadran',
          isi: 'Karena di Langkah 1 disyaratkan $p < 0$ agar $a = -\\frac{p}{2} > 0$ (kuadran I), nilai yang memenuhi adalah $p = -6$.',
        },
      ],
      pemeriksaan:
        'Jika $p = -6$, persamaan menjadi $x^2 + y^2 - 6x - 6y - 7 = 0$. Pusatnya $(3, 3)$ berada di kuadran I dan $r = \\sqrt{3^2 + 3^2 - (-7)} = \\sqrt{9 + 9 + 7} = \\sqrt{25} = 5$. Terbukti benar.',
      kesimpulan: 'Nilai parameter $p$ yang memenuhi adalah $-6$ (Opsi B).',
      ingatRumus: {
        formula: 'a = -\\frac{A}{2} > 0 \\iff A < 0',
        catatan: 'Pada kuadran I ($a > 0, b > 0$), koefisien $A$ dan $B$ pada bentuk umum harus bernilai negatif.',
      },
    },
  },
  {
    id: 17,
    topic: 'Lingkaran',
    indicator: 'Menentukan panjang tali busur lingkaran pada sumbu Y',
    stimulus:
      'Perhatikan ilustrasi lingkaran $x^2 + y^2 - 6x - 4y - 12 = 0$ yang memotong sumbu $Y$ di titik $A$ dan $B$, sehingga terbentuk tali busur $AB$ pada sumbu $Y$.',
    diagram: {
      kind: 'circle',
      xMin: -3,
      xMax: 9,
      yMin: -4,
      yMax: 8,
      circles: [{ cx: 3, cy: 2, r: 5, primary: true }],
      points: [
        { x: 0, y: 6, label: 'A', labelPos: 'tl' },
        { x: 0, y: -2, label: 'B', labelPos: 'bl' },
        { x: 3, y: 2, label: 'P', labelPos: 'tr' },
      ],
      segments: [{ x1: 0, y1: -2, x2: 0, y2: 6, highlight: true }],
      caption: 'Tali busur AB merupakan perpotongan lingkaran dengan sumbu Y',
    },
    prompt: 'Panjang tali busur $AB$ pada sumbu $Y$ tersebut adalah $\\dots$',
    options: {
      A: '$4\\text{ satuan}$',
      B: '$5\\text{ satuan}$',
      C: '$6\\text{ satuan}$',
      D: '$8\\text{ satuan}$',
      E: '$10\\text{ satuan}$',
    },
    correctOption: 'D',
    explanation: {
      konsep: 'Titik potong lingkaran dengan sumbu $Y$ ($x = 0$) dan panjang tali busur.',
      landasanTeori:
        'Setiap titik pada sumbu $Y$ memiliki absis $x = 0$. Dengan menyubstitusikan $x = 0$ ke persamaan lingkaran, diperoleh persamaan kuadrat dalam $y$ yang akar-akarnya adalah ordinat titik potong $A(0, y_1)$ dan $B(0, y_2)$. Panjang tali busur $AB$ adalah $|y_1 - y_2|$.',
      rumusPenting: [
        '\\text{Potong sumbu } Y \\implies x = 0',
        '|AB| = |y_1 - y_2| = 2\\sqrt{r^2 - a^2}',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menyubstitusikan $x = 0$ ke persamaan lingkaran',
          isi: 'Diperoleh $0^2 + y^2 - 6(0) - 4y - 12 = 0 \\implies y^2 - 4y - 12 = 0$.',
        },
        {
          judul: 'Langkah 2. Memfaktorkan persamaan kuadrat dalam $y$',
          isi: 'Cari dua bilangan yang jumlahnya $-4$ dan hasil kalinya $-12$, yaitu $-6$ dan $2$: $(y - 6)(y + 2) = 0$.',
        },
        {
          judul: 'Langkah 3. Menentukan koordinat titik potong $A$ dan $B$',
          isi: 'Diperoleh $y_1 = 6$ dan $y_2 = -2$, sehingga titik potongnya adalah $A(0, 6)$ dan $B(0, -2)$.',
        },
        {
          judul: 'Langkah 4. Menghitung panjang tali busur $AB$',
          isi: 'Karena kedua titik berada pada garis vertikal $x = 0$, jaraknya adalah $|AB| = |6 - (-2)| = |8| = 8\\text{ satuan}$.',
        },
      ],
      pemeriksaan:
        'Periksa dengan rumus geometri: pusatnya $(3, 2)$ berjarak $3$ satuan dari sumbu $Y$ dan $r = \\sqrt{9 + 4 + 12} = 5$. Dengan Pythagoras, setengah tali busur $= \\sqrt{5^2 - 3^2} = 4$, sehingga panjang total tali busur $2 \\times 4 = 8$. Cocok.',
      kesimpulan: 'Panjang tali busur $AB$ pada sumbu $Y$ adalah $8$ satuan (Opsi D).',
      ingatRumus: {
        formula: '|y_1 - y_2| = \\frac{\\sqrt{D}}{|a_{\\text{kuadrat}}|}',
        catatan: 'Untuk memotong sumbu $Y$, substitusi $x = 0$ lalu tentukan selisih kedua akar $y$.',
      },
    },
  },
  {
    id: 18,
    topic: 'Lingkaran',
    indicator: 'Menentukan kedudukan titik terhadap lingkaran',
    stimulus:
      'Diketahui suatu lingkaran memiliki persamaan $x^2 + y^2 - 4x + 2y - 15 = 0$. Titik $A(m, 1)$ disyaratkan harus terletak tepat **di dalam** lingkaran tersebut.',
    prompt: 'Batas-batas nilai $m$ yang memenuhi adalah $\\dots$',
    options: {
      A: '$-6 < m < 2$',
      B: '$-2 < m < 6$',
      C: '$m < -2 \\text{ atau } m > 6$',
      D: '$-2 \\le m \\le 6$',
      E: '$m < -6 \\text{ atau } m > 2$',
    },
    correctOption: 'B',
    explanation: {
      konsep: 'Kuasa titik terhadap lingkaran dan pertidaksamaan kuadrat.',
      landasanTeori:
        'Misalkan $K(x, y) = x^2 + y^2 + Ax + By + C$. Titik $(x_1, y_1)$ terletak di dalam lingkaran apabila jaraknya ke pusat lebih kecil daripada jari-jari, yang ekuivalen dengan $K(x_1, y_1) < 0$. (Pada lingkaran jika $= 0$, dan di luar jika $> 0$).',
      rumusPenting: [
        '\\text{Titik di dalam lingkaran} \\iff x_1^2 + y_1^2 + Ax_1 + By_1 + C < 0',
      ],
      langkah: [
        {
          judul: 'Langkah 1. Menerapkan syarat titik di dalam lingkaran',
          isi: 'Substitusikan titik $A(m, 1)$ ke ruas kiri persamaan lingkaran dengan tanda $< 0$: $m^2 + 1^2 - 4(m) + 2(1) - 15 < 0$.',
        },
        {
          judul: 'Langkah 2. Menyederhanakan pertidaksamaan kuadrat',
          isi: '$m^2 + 1 - 4m + 2 - 15 < 0 \\implies m^2 - 4m - 12 < 0$.',
        },
        {
          judul: 'Langkah 3. Menentukan pembuat nol dan memfaktorkan',
          isi: 'Faktorkan ruas kiri: $(m - 6)(m + 2) < 0$. Pembuat nolnya adalah $m = 6$ dan $m = -2$.',
        },
        {
          judul: 'Langkah 4. Menentukan interval penyelesaian pertidaksamaan',
          isi: 'Uji nilai $m = 0$ di antara $-2$ dan $6$: $(0 - 6)(0 + 2) = -12 < 0$ (memenuhi). Karena koefisien $m^2$ positif dan tanda pertidaksamaan $< 0$, himpunan penyelesaiannya berada di antara kedua akar, yaitu $-2 < m < 6$.',
        },
        {
          judul: 'Langkah 5. Kesimpulan',
          isi: 'Batas-batas nilai $m$ adalah $-2 < m < 6$ (Opsi B).',
        },
      ],
      pemeriksaan:
        'Lingkaran berpusat di $(2, -1)$ dengan $r^2 = 4 + 1 + 15 = 20$. Untuk $m = 0$, titik $(0, 1)$ berjarak kuadrat $(0-2)^2 + (1+1)^2 = 4 + 4 = 8 < 20$ (di dalam). Untuk $m = 6$, $(6-2)^2 + (1+1)^2 = 16 + 4 = 20$ (tepat pada lingkaran). Tepat.',
      kesimpulan: 'Batas-batas nilai $m$ yang memenuhi adalah $-2 < m < 6$ (Opsi B).',
      ingatRumus: {
        formula: 'x_1^2 + y_1^2 + Ax_1 + By_1 + C < 0',
        catatan: 'Tanda $< 0$ berarti di dalam, $= 0$ berarti pada lingkaran, dan $> 0$ berarti di luar lingkaran.',
      },
    },
  },
];
