// PhoneBox interface translations for the Fal-e Hafez widget. See docs/DEVELOPMENT.md for locale checks.
// Merged deeply into the other packs (check-release.py parses the JSON literal below).
function pbHafezMerge(prev, extra) {
  const next = { ...prev };
  for (const [lang, pack] of Object.entries(extra)) {
    const old = next[lang] || {};
    next[lang] = {
      ...old,
      ...(pack.strings && { strings: { ...old.strings, ...pack.strings } }),
      ...(pack.catalog && { catalog: { ...old.catalog, ...pack.catalog } }),
      ...(pack.panel && { panel: { ...old.panel, ...pack.panel } }),
    };
  }
  return next;
}
window.PhoneBoxLocaleData = Object.assign(pbHafezMerge(window.PhoneBoxLocaleData || {}, {
  "tr": {
    "catalog": {
      "Fal-e Hafez": "Hafız falı",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Rastgele seçilen bir Hafız gazeli: niyet tut, dokun ve oku. Çevrimdışı çalışır."
    },
    "panel": {
      "Fal-e Hafez": "Hafız falı",
      "Make a wish, then tap": "Niyet tut, sonra dokun",
      "Ghazal {n}": "Gazel {n}",
      "Tap for another fal": "Başka bir fal için dokun"
    }
  },
  "de": {
    "catalog": {
      "Fal-e Hafez": "Hafis-Orakel",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Ein zufällig gewähltes Ghasel von Hafis: Wunsch fassen, tippen, lesen. Funktioniert offline."
    },
    "panel": {
      "Fal-e Hafez": "Hafis-Orakel",
      "Make a wish, then tap": "Wünsch dir etwas und tippe",
      "Ghazal {n}": "Ghasel {n}",
      "Tap for another fal": "Für ein neues Orakel tippen"
    }
  },
  "fr": {
    "catalog": {
      "Fal-e Hafez": "Oracle de Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Un ghazal de Hafez tiré au hasard : faites un vœu, touchez, lisez. Fonctionne hors ligne."
    },
    "panel": {
      "Fal-e Hafez": "Oracle de Hafez",
      "Make a wish, then tap": "Faites un vœu, puis touchez",
      "Ghazal {n}": "Ghazal {n}",
      "Tap for another fal": "Touchez pour un autre oracle"
    }
  },
  "es": {
    "catalog": {
      "Fal-e Hafez": "Oráculo de Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Un gazal de Hafez elegido al azar: pide un deseo, toca y lee. Funciona sin conexión."
    },
    "panel": {
      "Fal-e Hafez": "Oráculo de Hafez",
      "Make a wish, then tap": "Pide un deseo y toca",
      "Ghazal {n}": "Gazal {n}",
      "Tap for another fal": "Toca para otro oráculo"
    }
  },
  "it": {
    "catalog": {
      "Fal-e Hafez": "Oracolo di Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Un ghazal di Hafez scelto a caso: esprimi un desiderio, tocca e leggi. Funziona offline."
    },
    "panel": {
      "Fal-e Hafez": "Oracolo di Hafez",
      "Make a wish, then tap": "Esprimi un desiderio, poi tocca",
      "Ghazal {n}": "Ghazal {n}",
      "Tap for another fal": "Tocca per un altro oracolo"
    }
  },
  "pt": {
    "catalog": {
      "Fal-e Hafez": "Oráculo de Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Um gazal de Hafez escolhido ao acaso: pede um desejo, toca e lê. Funciona offline."
    },
    "panel": {
      "Fal-e Hafez": "Oráculo de Hafez",
      "Make a wish, then tap": "Pede um desejo e toca",
      "Ghazal {n}": "Gazal {n}",
      "Tap for another fal": "Toca para outro oráculo"
    }
  },
  "pt-BR": {
    "catalog": {
      "Fal-e Hafez": "Oráculo de Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Um gazal de Hafez escolhido ao acaso: faça um pedido, toque e leia. Funciona offline."
    },
    "panel": {
      "Fal-e Hafez": "Oráculo de Hafez",
      "Make a wish, then tap": "Faça um pedido e toque",
      "Ghazal {n}": "Gazal {n}",
      "Tap for another fal": "Toque para outro oráculo"
    }
  },
  "ro": {
    "catalog": {
      "Fal-e Hafez": "Oracolul lui Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Un ghazal de Hafez ales la întâmplare: pune-ți o dorință, atinge și citește. Funcționează offline."
    },
    "panel": {
      "Fal-e Hafez": "Oracolul lui Hafez",
      "Make a wish, then tap": "Pune-ți o dorință, apoi atinge",
      "Ghazal {n}": "Ghazal {n}",
      "Tap for another fal": "Atinge pentru alt oracol"
    }
  },
  "nl": {
    "catalog": {
      "Fal-e Hafez": "Hafez-orakel",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Een willekeurig gekozen ghazal van Hafez: doe een wens, tik en lees. Werkt offline."
    },
    "panel": {
      "Fal-e Hafez": "Hafez-orakel",
      "Make a wish, then tap": "Doe een wens en tik",
      "Ghazal {n}": "Ghazal {n}",
      "Tap for another fal": "Tik voor een nieuw orakel"
    }
  },
  "pl": {
    "catalog": {
      "Fal-e Hafez": "Wyrocznia Hafeza",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Losowo wybrany gazel Hafeza: pomyśl życzenie, dotknij i czytaj. Działa offline."
    },
    "panel": {
      "Fal-e Hafez": "Wyrocznia Hafeza",
      "Make a wish, then tap": "Pomyśl życzenie i dotknij",
      "Ghazal {n}": "Gazel {n}",
      "Tap for another fal": "Dotknij, aby wylosować kolejny"
    }
  },
  "ru": {
    "catalog": {
      "Fal-e Hafez": "Гадание по Хафизу",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Случайная газель Хафиза: загадайте желание, коснитесь и читайте. Работает без сети."
    },
    "panel": {
      "Fal-e Hafez": "Гадание по Хафизу",
      "Make a wish, then tap": "Загадайте желание и коснитесь",
      "Ghazal {n}": "Газель {n}",
      "Tap for another fal": "Коснитесь, чтобы погадать ещё"
    }
  },
  "el": {
    "catalog": {
      "Fal-e Hafez": "Χρησμός του Χαφέζ",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Ένα τυχαίο γκαζάλ του Χαφέζ: κάντε μια ευχή, πατήστε και διαβάστε. Λειτουργεί χωρίς σύνδεση."
    },
    "panel": {
      "Fal-e Hafez": "Χρησμός του Χαφέζ",
      "Make a wish, then tap": "Κάντε μια ευχή και πατήστε",
      "Ghazal {n}": "Γκαζάλ {n}",
      "Tap for another fal": "Πατήστε για νέο χρησμό"
    }
  },
  "vi": {
    "catalog": {
      "Fal-e Hafez": "Bói thơ Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Một bài ghazal của Hafez chọn ngẫu nhiên: ước một điều, chạm và đọc. Hoạt động ngoại tuyến."
    },
    "panel": {
      "Fal-e Hafez": "Bói thơ Hafez",
      "Make a wish, then tap": "Hãy ước một điều rồi chạm",
      "Ghazal {n}": "Bài ghazal {n}",
      "Tap for another fal": "Chạm để bói lần nữa"
    }
  },
  "zh": {
    "catalog": {
      "Fal-e Hafez": "哈菲兹占卜",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "随机抽取一首哈菲兹的加扎勒：许个愿，轻点，然后阅读。可离线使用。"
    },
    "panel": {
      "Fal-e Hafez": "哈菲兹占卜",
      "Make a wish, then tap": "许个愿，然后轻点",
      "Ghazal {n}": "第 {n} 首加扎勒",
      "Tap for another fal": "轻点再占一次"
    }
  },
  "ja": {
    "catalog": {
      "Fal-e Hafez": "ハーフェズ占い",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "ハーフェズのガザルを1篇ランダムに選びます。願い事をしてタップし、読んでください。オフラインで動作します。"
    },
    "panel": {
      "Fal-e Hafez": "ハーフェズ占い",
      "Make a wish, then tap": "願い事をしてタップ",
      "Ghazal {n}": "ガザル {n}",
      "Tap for another fal": "タップしてもう一度占う"
    }
  },
  "ko": {
    "catalog": {
      "Fal-e Hafez": "하페즈 점",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "무작위로 고른 하페즈의 가잘 한 편: 소원을 빌고 탭한 뒤 읽어 보세요. 오프라인으로 작동합니다."
    },
    "panel": {
      "Fal-e Hafez": "하페즈 점",
      "Make a wish, then tap": "소원을 빌고 탭하세요",
      "Ghazal {n}": "가잘 {n}",
      "Tap for another fal": "탭해서 다시 점치기"
    }
  },
  "id": {
    "catalog": {
      "Fal-e Hafez": "Ramalan Hafez",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Sebuah ghazal Hafez yang dipilih acak: buat permohonan, ketuk, lalu baca. Berfungsi offline."
    },
    "panel": {
      "Fal-e Hafez": "Ramalan Hafez",
      "Make a wish, then tap": "Buat permohonan, lalu ketuk",
      "Ghazal {n}": "Ghazal {n}",
      "Tap for another fal": "Ketuk untuk ramalan lain"
    }
  },
  "th": {
    "catalog": {
      "Fal-e Hafez": "เสี่ยงทายฮาเฟซ",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "กาซัลของฮาเฟซที่สุ่มเลือก: อธิษฐาน แตะ แล้วอ่าน ใช้งานได้แบบออฟไลน์"
    },
    "panel": {
      "Fal-e Hafez": "เสี่ยงทายฮาเฟซ",
      "Make a wish, then tap": "อธิษฐานแล้วแตะ",
      "Ghazal {n}": "กาซัลที่ {n}",
      "Tap for another fal": "แตะเพื่อเสี่ยงทายอีกครั้ง"
    }
  },
  "uk": {
    "catalog": {
      "Fal-e Hafez": "Ворожіння на Гафізі",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Випадкова газель Гафіза: загадайте бажання, торкніться й читайте. Працює без мережі."
    },
    "panel": {
      "Fal-e Hafez": "Ворожіння на Гафізі",
      "Make a wish, then tap": "Загадайте бажання й торкніться",
      "Ghazal {n}": "Газель {n}",
      "Tap for another fal": "Торкніться, щоб поворожити ще"
    }
  },
  "hi": {
    "catalog": {
      "Fal-e Hafez": "हाफ़िज़ फ़ाल",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "हाफ़िज़ की एक बेतरतीब चुनी गई ग़ज़ल: मन्नत माँगें, टैप करें और पढ़ें। ऑफ़लाइन काम करता है।"
    },
    "panel": {
      "Fal-e Hafez": "हाफ़िज़ फ़ाल",
      "Make a wish, then tap": "मन्नत माँगें, फिर टैप करें",
      "Ghazal {n}": "ग़ज़ल {n}",
      "Tap for another fal": "दूसरे फ़ाल के लिए टैप करें"
    }
  },
  "cs": {
    "catalog": {
      "Fal-e Hafez": "Háfizova věštba",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "Náhodně vybraný ghazal od Háfize: přejte si něco, klepněte a čtěte. Funguje offline."
    },
    "panel": {
      "Fal-e Hafez": "Háfizova věštba",
      "Make a wish, then tap": "Přejte si něco a klepněte",
      "Ghazal {n}": "Ghazal {n}",
      "Tap for another fal": "Klepněte pro další věštbu"
    }
  },
  "ar": {
    "catalog": {
      "Fal-e Hafez": "فأل حافظ",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "غزلية لحافظ تُختار عشوائيًا: تمنَّ أمنية، ثم انقر واقرأ. تعمل دون اتصال."
    },
    "panel": {
      "Fal-e Hafez": "فأل حافظ",
      "Make a wish, then tap": "تمنَّ أمنية ثم انقر",
      "Ghazal {n}": "الغزلية {n}",
      "Tap for another fal": "انقر لفأل آخر"
    }
  },
  "zh-Hant": {
    "catalog": {
      "Fal-e Hafez": "哈菲茲占卜",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "隨機抽取一首哈菲茲的加扎勒：許個願，輕點，然後閱讀。可離線使用。"
    },
    "panel": {
      "Fal-e Hafez": "哈菲茲占卜",
      "Make a wish, then tap": "許個願，然後輕點",
      "Ghazal {n}": "第 {n} 首加扎勒",
      "Tap for another fal": "輕點再占一次"
    }
  },
  "fa": {
    "catalog": {
      "Fal-e Hafez": "فال حافظ",
      "A ghazal of Hafez picked at random: make a wish, tap, and read. Works offline.": "یک غزل حافظ که تصادفی انتخاب می‌شود: نیت کن، بزن و بخوان. بدون اینترنت کار می‌کند.",
      "Personal": "شخصی"
    },
    "panel": {
      "Fal-e Hafez": "فال حافظ",
      "Make a wish, then tap": "نیت کن و بزن",
      "Ghazal {n}": "غزل {n}",
      "Tap for another fal": "برای فال دیگر بزن"
    }
  }
}));
