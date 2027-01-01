import { Activity } from '../types'

export const ACTIVITIES_DATA: Activity[] = [
  {
    id: 'ta-psd',
    role: 'Teaching Assistant, Introduction to Data Science',
    organization: 'IPB University, Department of Statistics and Data Science',
    period: 'Aug 2025 - Dec 2025',
    startDate: '2025-08',
    category: 'teaching',
    summary: 'Taught introductory data science labs using Python and R.',
    highlights: [
      'Helped over 80 students practice exploratory data analysis, web scraping, and regression.',
      'Prepared grading rubrics, assessed programming assignments, and led weekly code reviews.',
      'Advised student teams on their final projects, from defining a research question to presenting their findings.',
    ],
    indonesian: {
      role: 'Asisten Praktikum Pengantar Sains Data',
      organization: 'Departemen Statistika and Sains Data, IPB University',
      period: 'Agu 2025 - Des 2025',
      summary: 'Membimbing mahasiswa dalam praktikum menggunakan Python dan R.',
      highlights: [
        'Mendampingi lebih dari 80 mahasiswa saat mengeksplorasi data, melakukan web scraping, dan menyusun model regresi.',
        'Menyusun rubrik penilaian, memeriksa tugas pemrograman, dan memimpin diskusi kode setiap minggu.',
        'Membimbing kelompok mahasiswa sejak merumuskan pertanyaan penelitian hingga mempresentasikan hasil proyek akhir.',
      ],
    },
  },
  {
    id: 'gsb',
    role: 'Merchant Specialist, External and Creative Economics Department',
    organization: 'Gamma Sigma Beta',
    period: 'Jan 2025 - Jan 2026',
    startDate: '2025-01',
    category: 'organization',
    summary: 'Managed alumni records and merchandise sales. I also coordinated a study visit with another university.',
    highlights: [
      'Sold over 100 items at the Statistics Alumni Gathering, which drew more than 200 attendees.',
      'Organized a study visit with the Statistics student association at Universitas Padjadjaran for 220 participants.',
      'Built and maintained a relational database covering alumni from the class of 2005 onward.',
    ],
    indonesian: {
      role: 'Staf Merchandise, Departemen Eksternal dan Ekonomi Kreatif',
      summary: 'Mengelola data alumni dan penjualan merchandise serta mengoordinasikan studi banding antaruniversitas.',
      highlights: [
        'Menjual lebih dari 100 produk pada acara temu alumni Statistika yang dihadiri lebih dari 200 orang.',
        'Menyelenggarakan studi banding bersama himpunan mahasiswa Statistika Universitas Padjadjaran yang diikuti 220 peserta.',
        'Membangun dan mengelola basis data relasional yang memuat catatan alumni sejak angkatan 2005.',
      ],
    },
    images: [
      {
        src: '/images/activities/gsb-1.jpg',
        srcSet: '/images/activities/gsb-1-480.webp 480w, /images/activities/gsb-1-960.webp 960w',
        alt: 'Gamma Sigma Beta External and Creative Economics team',
        altId: 'Tim Departemen Eksternal dan Ekonomi Kreatif Gamma Sigma Beta',
      },
      {
        src: '/images/activities/gsb-2.jpg',
        srcSet: '/images/activities/gsb-2-480.webp 480w, /images/activities/gsb-2-960.webp 960w',
        alt: 'Serving as MC during inter-university benchmarking with Undip',
        altId: 'Alden memandu studi banding bersama Undip',
      },
      {
        src: '/images/activities/gsb-3.jpg',
        srcSet: '/images/activities/gsb-3-480.webp 480w, /images/activities/gsb-3-960.webp 960w',
        alt: 'Gamma Sigma Beta and Undip Mathematics benchmarking visit group photo',
        altId: 'Foto bersama Gamma Sigma Beta dan mahasiswa Matematika Undip',
      },
      {
        src: '/images/activities/gsb-4.jpg',
        srcSet: '/images/activities/gsb-4-480.webp 480w, /images/activities/gsb-4-960.webp 960w',
        alt: 'ECE department team gathering during Statistrip',
        altId: 'Pertemuan tim ECE pada acara Statistrip',
      },
    ],
  },
  {
    id: 'sre',
    role: 'Head of External and Public Relations',
    organization: 'Society of Renewable Energy (SRE), IPB Chapter',
    period: 'Jan 2025 - Jan 2026',
    startDate: '2025-01',
    category: 'organization',
    summary: 'Managed media relations and coordinated activities with other student organizations.',
    highlights: [
      'Secured 10 media partnerships and organized two study visits.',
      'Our activities reached more than 100 community members.',
    ],
    indonesian: {
      role: 'Kepala Divisi Hubungan Eksternal dan Masyarakat',
      summary: 'Mengelola hubungan dengan media dan mengoordinasikan kegiatan bersama organisasi mahasiswa lain.',
      highlights: [
        'Menjalin kerja sama dengan 10 mitra media dan menyelenggarakan dua kegiatan studi banding.',
        'Kegiatan kami menjangkau lebih dari 100 anggota komunitas.',
      ],
    },
    images: [
      {
        src: '/images/activities/sre-1.jpg',
        srcSet: '/images/activities/sre-1-480.webp 480w, /images/activities/sre-1-960.webp 960w',
        alt: 'SRE IPB University chapter team gathering',
        altId: 'Pertemuan pengurus SRE IPB',
      },
      {
        src: '/images/activities/sre-2.jpg',
        srcSet: '/images/activities/sre-2-480.webp 480w, /images/activities/sre-2-960.webp 960w',
        alt: 'SRE IPB Chapter benchmarking visit with Telkom University',
        altId: 'Studi banding SRE IPB bersama Telkom University',
      },
      {
        src: '/images/activities/sre-3.jpg',
        srcSet: '/images/activities/sre-3-480.webp 480w, /images/activities/sre-3.jpg 720w',
        alt: 'External and Public Relations division at IPB University emblem',
        altId: 'Divisi Humas dan Eksternal di depan lambang IPB University',
      },
    ],
  },
  {
    id: 'stem',
    role: 'Project Leader',
    organization: 'STEM 2024',
    period: 'Jul 2024 - Nov 2024',
    startDate: '2024-07',
    category: 'committee',
    summary: 'Organized a seminar introducing high school students to computer science, design thinking, and AI.',
    highlights: [
      'Led a committee of 32 and coordinated three guest speakers.',
      'The seminar drew 77 students and received a satisfaction rating of 4.72/5.00.',
    ],
    indonesian: {
      role: 'Ketua Pelaksana',
      summary: 'Menyelenggarakan seminar pengantar ilmu komputer, design thinking, dan AI untuk siswa SMA.',
      highlights: [
        'Memimpin panitia beranggotakan 32 orang dan mengoordinasikan tiga pembicara.',
        'Sebanyak 77 siswa mengikuti seminar. Nilai kepuasan peserta mencapai 4,72 dari 5.',
      ],
    },
    images: [
      {
        src: '/images/activities/stem-1.jpg',
        srcSet: '/images/activities/stem-1-480.webp 480w, /images/activities/stem-1-960.webp 960w',
        alt: 'STEM 2024 seminar participants and committee group photo',
        altId: 'Peserta dan panitia seminar STEM 2024',
      },
      {
        src: '/images/activities/stem-2.jpg',
        srcSet: '/images/activities/stem-2-480.webp 480w, /images/activities/stem-2-960.webp 960w',
        alt: 'Design Thinking presentation session with BeyondResearch.id',
        altId: 'Sesi design thinking bersama BeyondResearch.id',
      },
      {
        src: '/images/activities/stem-3.jpg',
        srcSet: '/images/activities/stem-3-480.webp 480w, /images/activities/stem-3-960.webp 960w',
        alt: 'Facilitating brainstorming session with high school participants',
        altId: 'Diskusi ide bersama peserta SMA',
      },
      {
        src: '/images/activities/stem-4.jpg',
        srcSet: '/images/activities/stem-4-480.webp 480w, /images/activities/stem-4-960.webp 960w',
        alt: 'Introductory AI session at STEM 2024 auditorium',
        altId: 'Sesi pengantar AI di auditorium STEM 2024',
      },
    ],
  },
  {
    id: 'fesma',
    role: 'Public Relations and Talent Scouting Staff',
    organization: 'PASSIONxFesma 2024',
    period: 'Feb 2024 - Jun 2024',
    startDate: '2024-02',
    category: 'committee',
    summary: 'Recruited competition officials and served as a liaison for invited guests.',
    highlights: [
      'Coordinated 20 referees, judges, and commentators for sports and arts competitions and handled negotiations and signing of agreements.',
      'Served as the point of contact for three directorate officials and over 10 student executive board members.',
    ],
    indonesian: {
      role: 'Staf Humas dan Pencarian Talenta',
      summary: 'Mengurus perekrutan petugas lomba dan menjadi penghubung bagi tamu undangan.',
      highlights: [
        'Mengoordinasikan 20 wasit, juri, dan komentator untuk lomba olahraga dan seni serta mengurus negosiasi dan penandatanganan nota kesepahaman.',
        'Menjadi penghubung bagi tiga pejabat direktorat dan lebih dari 10 pengurus Badan Eksekutif Mahasiswa.',
      ],
    },
  },
  {
    id: 'pku',
    role: 'Head of Internal Relations Subdivision',
    organization: 'Executive PKU Student Organization',
    period: 'Dec 2023 - Dec 2024',
    startDate: '2023-12',
    category: 'organization',
    summary: 'Worked with student organizations to find speakers and performers for departmental events.',
    highlights: [
      'Coordinated with more than five student organizations outside PKU.',
      "Recruited over 10 speakers and performers based on each department's requirements.",
    ],
    indonesian: {
      role: 'Kepala Subdivisi Hubungan Internal',
      period: 'Des 2023 - Des 2024',
      summary: 'Bekerja sama dengan organisasi mahasiswa untuk mencari pembicara dan pengisi acara bagi setiap departemen.',
      highlights: [
        'Mengoordinasikan kerja sama dengan lebih dari lima organisasi mahasiswa di luar PKU.',
        'Merekrut lebih dari 10 pembicara dan pengisi acara sesuai kebutuhan tiap departemen.',
      ],
    },
    images: [
      {
        src: '/images/activities/pku-1.jpg',
        srcSet: '/images/activities/pku-1-480.webp 480w, /images/activities/pku-1-960.webp 960w',
        alt: 'Executive PKU Student Organization cabinet gathering',
        altId: 'Pertemuan pengurus organisasi mahasiswa PKU',
      },
      {
        src: '/images/activities/pku-2.jpg',
        srcSet: '/images/activities/pku-2-480.webp 480w, /images/activities/pku-2-960.webp 960w',
        alt: 'Anjangsana visit with SMAN 79 Jakarta at IPB University',
        altId: 'Kunjungan SMAN 79 Jakarta ke IPB University',
      },
      {
        src: '/images/activities/pku-3.jpg',
        srcSet: '/images/activities/pku-3-480.webp 480w, /images/activities/pku-3-960.webp 960w',
        alt: 'Inter-department benchmarking session with Executive PKU',
        altId: 'Studi banding antardepartemen bersama pengurus PKU',
      },
      {
        src: '/images/activities/pku-4.jpg',
        srcSet: '/images/activities/pku-4-480.webp 480w, /images/activities/pku-4-960.webp 960w',
        alt: 'Executive PKU welcoming party with division members',
        altId: 'Acara penyambutan anggota divisi PKU',
      },
    ],
  },
]
