/* TeknoMB Soft - ÖSYM kaynaklı tarihsel KPSS/DHBT istatistikleri.
   Bu dosya sayfada tablo olarak gösterilmez. Yalnızca veri katmanıdır.
   Eksik yıl/düzeyler bilerek null bırakılmıştır; tahminî veri eklenmez. */
window.TEKNO_KPSS_STATS = {
  schemaVersion: 1,
  range: [2006, 2026],
  years: {
    "2006": { status: "not_verified", records: {} },
    "2007": { status: "not_verified", records: {} },
    "2008": { status: "not_verified", records: {} },
    "2009": { status: "not_verified", records: {} },
    "2010": { status: "not_verified", records: {} },
    "2011": { status: "not_verified", records: {} },
    "2012": { status: "not_verified", records: {} },
    "2013": { status: "not_verified", records: {} },
    "2014": { status: "not_verified", records: {} },
    "2015": { status: "not_verified", records: {} },
    "2016": { status: "not_verified", records: {} },
    "2017": { status: "not_verified", records: {} },
    "2018": { status: "not_verified", records: {} },
    "2019": { status: "not_verified", records: {} },
    "2020": { status: "not_verified", records: {} },
    "2021": { status: "not_verified", records: {} },
    "2022": { status: "not_verified", records: {} },
    "2023": { status: "not_verified", records: {} },
    "2024": { status: "not_verified", records: {} },
    "2025": { status: "not_verified", records: {} },
    "2026": { status: "not_verified", records: {} }
  },
  verifiedRecords: [
    {
      year: 2006, exam: "KPSS/1", level: "genel", test: "GY",
      questionCount: 60, mean: 33.65547669, standardDeviation: 10.34828775,
      candidateCount: 440380, source: "https://www.osym.gov.tr/2006-kpss1-sonuclari-ile-ilgili-sayisal-bilgiler",
      sourceType: "OSYM", verification: "official_page", usableForModernP94P93: false
    },
    {
      year: 2006, exam: "KPSS/1", level: "genel", test: "GK",
      questionCount: 60, mean: 28.56681962, standardDeviation: 11.08426211,
      candidateCount: 439088, source: "https://www.osym.gov.tr/2006-kpss1-sonuclari-ile-ilgili-sayisal-bilgiler",
      sourceType: "OSYM", verification: "official_page", usableForModernP94P93: false
    },
    {
      year: 2008, exam: "KPSS", level: "ortaogretim", test: "GY",
      questionCount: 75, mean: 33.33763164, standardDeviation: 16.18628153,
      candidateCount: 1386714, source: "https://www.osym.gov.tr/2008kpss-ortaogretimonlisans-sonuclara-iliskin-sayisal-bilgiler",
      sourceType: "OSYM", verification: "official_page", usableForModernP94P93: false
    },
    {
      year: 2008, exam: "KPSS", level: "ortaogretim", test: "GK",
      questionCount: 75, mean: 24.51288593, standardDeviation: 12.69225168,
      candidateCount: 1384488, source: "https://www.osym.gov.tr/2008kpss-ortaogretimonlisans-sonuclara-iliskin-sayisal-bilgiler",
      sourceType: "OSYM", verification: "official_page", usableForModernP94P93: false
    },
    {
      year: 2008, exam: "KPSS", level: "onlisans", test: "GY",
      questionCount: 75, mean: 31.67652631, standardDeviation: 14.35174124,
      candidateCount: 361696, source: "https://www.osym.gov.tr/2008kpss-ortaogretimonlisans-sonuclara-iliskin-sayisal-bilgiler",
      sourceType: "OSYM", verification: "official_page", usableForModernP94P93: false
    },
    {
      year: 2008, exam: "KPSS", level: "onlisans", test: "GK",
      questionCount: 75, mean: 22.99617282, standardDeviation: 12.22232991,
      candidateCount: 360707, source: "https://www.osym.gov.tr/2008kpss-ortaogretimonlisans-sonuclara-iliskin-sayisal-bilgiler",
      sourceType: "OSYM", verification: "official_page", usableForModernP94P93: false
    },
    {
      year: 2014, exam: "DHBT", level: "ortaogretim", test: "DHBT-1",
      questionCount: 20, mean: 7.613, standardDeviation: 4.003, candidateCount: 100942,
      source: "https://dokuman.osym.gov.tr/pdfdokuman/2014/KPSSDHBT/2014-DHBTSayisalBilgiler28102014.pdf",
      sourceType: "OSYM", verification: "official_pdf", usableForModernDHBT: false
    },
    {
      year: 2014, exam: "DHBT", level: "ortaogretim", test: "DHBT-2",
      questionCount: 20, mean: 3.895, standardDeviation: 3.695, candidateCount: 100942,
      source: "https://dokuman.osym.gov.tr/pdfdokuman/2014/KPSSDHBT/2014-DHBTSayisalBilgiler28102014.pdf",
      sourceType: "OSYM", verification: "official_pdf", usableForModernDHBT: false
    },
    {
      year: 2014, exam: "DHBT", level: "onlisans", test: "DHBT-1",
      questionCount: 20, mean: 10.215, standardDeviation: 3.611, candidateCount: 40645,
      source: "https://dokuman.osym.gov.tr/pdfdokuman/2014/KPSSDHBT/2014-DHBTSayisalBilgiler28102014.pdf",
      sourceType: "OSYM", verification: "official_pdf", usableForModernDHBT: false
    },
    {
      year: 2014, exam: "DHBT", level: "onlisans", test: "DHBT-2",
      questionCount: 20, mean: 4.652, standardDeviation: 3.478, candidateCount: 40645,
      source: "https://dokuman.osym.gov.tr/pdfdokuman/2014/KPSSDHBT/2014-DHBTSayisalBilgiler28102014.pdf",
      sourceType: "OSYM", verification: "official_pdf", usableForModernDHBT: false
    },
    {
      year: 2014, exam: "DHBT", level: "lisans", test: "DHBT-1",
      questionCount: 20, mean: 11.339, standardDeviation: 3.356, candidateCount: 10396,
      source: "https://dokuman.osym.gov.tr/pdfdokuman/2014/KPSSDHBT/2014-DHBTSayisalBilgiler28102014.pdf",
      sourceType: "OSYM", verification: "official_pdf", usableForModernDHBT: false
    },
    {
      year: 2014, exam: "DHBT", level: "lisans", test: "DHBT-2",
      questionCount: 20, mean: 5.430, standardDeviation: 3.021, candidateCount: 10396,
      source: "https://dokuman.osym.gov.tr/pdfdokuman/2014/KPSSDHBT/2014-DHBTSayisalBilgiler28102014.pdf",
      sourceType: "OSYM", verification: "official_pdf", usableForModernDHBT: false
    }
  ],
  notes: [
    "2006 KPSS/1 genel test istatistikleri, güncel P94/P93 sınav formatıyla eşdeğer değildir.",
    "2008 testleri 75 sorudur; bugünkü 60 soruluk yapı ile doğrudan birleştirilemez.",
    "2014 DHBT istatistikleri eski sınav dönemine aittir; güncel puan için doğrudan katsayı değildir.",
    "2007 ve diğer yıllar, ilgili resmi sonuç sayısal tabloları tek tek doğrulanana kadar boş tutulur."
  ]
};