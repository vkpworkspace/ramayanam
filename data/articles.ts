import type { Article, ArticleCategory } from "@/types";

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  {
    slug: "ramayana-study",
    label: { ml: "രാമായണ പഠനം", en: "Ramayana Study" },
  },
  {
    slug: "epic-personalities",
    label: { ml: "ഇതിഹാസ വ്യക്തിത്വങ്ങൾ", en: "Epic Personalities" },
  },
  {
    slug: "spiritual-reflections",
    label: { ml: "ആത്മീയ ചിന്തകൾ", en: "Spiritual Reflections" },
  },
  {
    slug: "history-heritage",
    label: { ml: "ചരിത്രവും പാരമ്പര്യവും", en: "History & Heritage" },
  },
  {
    slug: "ramayana-versions",
    label: { ml: "രാമായണത്തിലെ വ്യത്യസ്ത പതിപ്പുകൾ", en: "Versions of Ramayana" },
  },
];

export const ARTICLES: Article[] = [
  {
    id: "art-1",
    slug: "life-lessons-from-ramayana",
    category: "ramayana-study",
    title: {
      ml: "രാമായണം നൽകുന്ന കാലാതീത ജീവിതപാഠങ്ങൾ: ധർമ്മത്തിൽ നിന്ന് ദൈനംദിന വിവേകത്തിലേക്ക്",
      en: "Timeless Life Lessons from the Ramayana: From Dharma to Everyday Wisdom",
    },
    excerpt: {
      ml: "സത്യസന്ധത, കുടുംബബന്ധങ്ങൾ, ക്ഷമ, സൗഹൃദം എന്നിവയെ രാമായണം എങ്ങനെ കേവലം തത്ത്വങ്ങളായിട്ടല്ലാതെ ജീവിതമാതൃകകളായി അവതരിപ്പിക്കുന്നു.",
      en: "How the Ramayana presents integrity, family harmony, restraint, and friendship not as abstract theory, but as lived choices under pressure.",
    },
    author: {
      ml: "രാമായണം എഡിറ്റോറിയൽ സംഘം",
      en: "Ramayanam Editorial Desk",
    },
    publishedAt: "2026-11-05",
    readingTimeMinutes: 7,
    featured: true,
    image: {
      src: "/images/intro-heritage.jpg",
      alt: {
        ml: "നിലവിളക്കും താളിയോല ഗ്രന്ഥങ്ങളും",
        en: "Kerala brass nilavilakku lamp and palm-leaf manuscripts",
      },
      width: 1200,
      height: 900,
    },
    sections: [
      {
        id: "dharma-in-practice",
        heading: {
          ml: "1. സന്ദിഗ്ദ്ധ ഘട്ടങ്ങളിലെ ധർമ്മബോധം",
          en: "1. Dharma Under Moral Pressure",
        },
        paragraphs: {
          ml: [
            "രാമായണത്തിൽ ധർമ്മം എന്നത് എളുപ്പമുള്ള സാഹചര്യങ്ങളിൽ പാലിക്കാവുന്ന നിയമമല്ല; മറിച്ച് ഏറ്റവും പ്രയാസമേറിയ വ്യക്തിപരമായ നഷ്ടങ്ങൾക്കിടയിലും സത്യത്തോടൊപ്പം നിൽക്കാനുള്ള ആന്തരിക ബലമാണ്.",
            "അയോധ്യാകാണ്ഡത്തിൽ സിംഹാസനം നഷ്ടപ്പെട്ടപ്പോഴും രാമന്റെ മുഖത്ത് കോപമോ നിരാശയോ ഇല്ല. പ്രതികരണങ്ങളേക്കാൾ ആത്മസംയമനമാണ് ഒരു വ്യക്തിയുടെ പക്വത നിശ്ചയിക്കുന്നതെന്ന് ഈ അധ്യായം ഓർമ്മിപ്പിക്കുന്നു.",
          ],
          en: [
            "In the Ramayana, dharma is rarely tested when life is comfortable; it is revealed when upholding truth demands genuine personal sacrifice.",
            "During Ayodhya Kanda, Sri Rama meets sudden loss of his crown with calm equanimity rather than resentment—reminding modern readers that inner composure defines character more than outward status.",
          ],
        },
      },
      {
        id: "relationships-beyond-ego",
        heading: {
          ml: "2. അഹങ്കാരമില്ലാത്ത ബന്ധങ്ങൾ",
          en: "2. Relationships Free from Ego",
        },
        paragraphs: {
          ml: [
            "സഹോദരങ്ങളായ രാമനും ഭരതനും ലക്ഷ്മണനും ശത്രുഘ്നനും തമ്മിലുള്ള സ്നേഹം അധികാരത്തിനുവേണ്ടിയുള്ള മത്സരത്തിന്റെ നേർവിപരീതമാണ്. ലഭിച്ച സിംഹാസനം നിരസിച്ച ഭരതനും, ജ്യേഷ്ഠനെ സേവിക്കാൻ കാട്ടിലേക്ക് പോയ ലക്ഷ്മണനും ബന്ധങ്ങളുടെ പവിത്രത കാത്തുസൂക്ഷിച്ചു.",
            "അതുപോലെ തന്നെ ഗുഹൻ, ജടായു, ശബരി എന്നിവരോടുള്ള രാമന്റെ പെരുമാറ്റം, മനുഷ്യബന്ധങ്ങളിൽ സാമൂഹിക നിലവാരത്തേക്കാൾ ഹൃദയശുദ്ധിക്കാണ് സ്ഥാനമെന്ന് തെളിയിക്കുന്നു.",
          ],
          en: [
            "The bond among Rama, Bharata, Lakshmana, and Shatrughna stands as the antithesis of sibling rivalry for power. Bharata refuses an unearned throne while Lakshmana steps away from comfort to serve.",
            "Equally striking is Rama's kinship with Guha, Jatayu, and Shabari, demonstrating that respect belongs to sincerity of heart rather than social standing.",
          ],
        },
      },
      {
        id: "modern-reflection",
        heading: {
          ml: "3. ആധുനിക ജീവിതത്തിലെ പ്രസക്തി",
          en: "3. Relevance in Contemporary Life",
        },
        paragraphs: {
          ml: [
            "വേഗതയേറിയ ഇന്നത്തെ ലോകത്ത് വാക്കിന്റെ വിലയും ക്ഷമയും സത്യസന്ധമായ ഉപദേശങ്ങൾ കേൾക്കാനുള്ള സന്നദ്ധതയും നമുക്ക് പലപ്പോഴും നഷ്ടപ്പെടുന്നു. ആത്മപരിശോധനയ്ക്കും സമചിത്തതയ്ക്കും വഴികാട്ടിയായി രാമായണം ഇന്നും ജീവിക്കുന്നു.",
          ],
          en: [
            "In an era of instant reactions, the epic gently invites us back to thoughtful speech, patient listening, and steadfast responsibility.",
          ],
        },
      },
    ],
    references: {
      ml: [
        "വാല്മീകി രാമായണം – അയോധ്യാകാണ്ഡം (പൊതു അവലംബം)",
        "തുഞ്ചത്ത് രാമാനുജൻ എഴുത്തച്ഛൻ – അധ്യാത്മരാമായണം കിളിപ്പാട്ട്",
      ],
      en: [
        "Valmiki Ramayana – Ayodhya Kanda (narrative framework)",
        "Thunchathu Ezhuthachan – Adhyathmaramayanam Kilippattu",
      ],
    },
    editorialNote: {
      ml: "ഈ ലേഖനം പൊതുവായ സാംസ്കാരിക പഠനത്തിനായി തയ്യാറാക്കിയതാണ്; വ്യാഖ്യാനങ്ങൾ പരമ്പരാഗത കഥാസന്ദർഭങ്ങളെ ആസ്പദമാക്കിയുള്ളവയാണ്.",
      en: "Prepared for educational reading; interpretive reflections are clearly distinguished from primary narrative episodes.",
    },
    status: "published",
  },
  {
    id: "art-2",
    slug: "ezhuthachan-and-kerala-ramayana-tradition",
    category: "history-heritage",
    title: {
      ml: "എഴുത്തച്ഛനും കേരളത്തിലെ രാമായണ പാരമ്പര്യവും: കർക്കടക വായനയുടെ സാംസ്കാരിക വേരുകൾ",
      en: "Ezhuthachan and Kerala's Ramayana Heritage: Cultural Roots of Karkidaka Reading",
    },
    excerpt: {
      ml: "തുഞ്ചത്ത് എഴുത്തച്ഛന്റെ അധ്യാത്മരാമായണം കിളിപ്പാട്ട് മലയാള ഭാഷയെയും കേരളീയ ഭക്തിപാരമ്പര്യത്തെയും എങ്ങനെ രൂപപ്പെടുത്തി.",
      en: "How Thunchathu Ezhuthachan's Adhyathmaramayanam Kilippattu shaped Malayalam literature and household devotional traditions.",
    },
    author: {
      ml: "സാംസ്കാരിക ഗവേഷണ വിഭാഗം",
      en: "Cultural Heritage Desk",
    },
    publishedAt: "2026-11-10",
    readingTimeMinutes: 6,
    featured: true,
    image: {
      src: "/images/kandas/uttara-kanda.jpg",
      alt: {
        ml: "ദീപാലംകൃതമായ ക്ഷേത്രസന്നിധി",
        en: "Temple ghats illuminated by traditional lamps",
      },
      width: 1200,
      height: 675,
    },
    sections: [
      {
        id: "kilippattu-style",
        heading: {
          ml: "1. കിളിപ്പാട്ട് എന്ന കാവ്യസരണി",
          en: "1. The Kilippattu Poetic Form",
        },
        paragraphs: {
          ml: [
            "പതിനാറാം നൂറ്റാണ്ടിൽ ജീവിച്ചിരുന്ന തുഞ്ചത്ത് രാമാനുജൻ എഴുത്തച്ഛൻ സംസ്കൃത അധ്യാത്മരാമായണത്തെ ലളിതവും സംഗീതാത്മകവുമായ മലയാളത്തിലേക്ക് 'കിളിപ്പാട്ട്' രീതിയിൽ പുനരാവിഷ്കരിച്ചു.",
            "സാധാരണക്കാർക്കും സ്ത്രീകൾക്കും കുട്ടികൾക്കും വരെ ഇതിഹാസത്തിലെ ആത്മീയ സന്ദേശങ്ങൾ മനസ്സിലാക്കാൻ ഈ രചന സഹായകമായി.",
          ],
          en: [
            "Writing in the 16th century, Thunchathu Ezhuthachan rendered the Sanskrit Adhyatma Ramayana into lyrical Malayalam verse framed as a parrot's song (kilippattu).",
            "This accessible musical cadence opened philosophical and devotional poetry to households across Kerala.",
          ],
        },
      },
      {
        id: "karkidaka-ramayanam",
        heading: {
          ml: "2. കർക്കടക മാസവും രാമായണ പാരായണവും",
          en: "2. The Monsoon Tradition of Karkidakam",
        },
        paragraphs: {
          ml: [
            "കേരളത്തിൽ മഴക്കാലമായ കർക്കടക മാസത്തിൽ സന്ധ്യാദീപം തെളിയിച്ച് രാമായണം പാരായണം ചെയ്യുന്ന പാരമ്പര്യം കുടുംബങ്ങളിലെ ഒത്തുചേരലിന്റെയും മനഃശാന്തിയുടെയും ഭാഗമായി മാറി.",
          ],
          en: [
            "During the monsoon month of Karkidakam, lighting the brass nilavilakku at dusk and reading Ezhuthachan's verses became a cherished practice of reflection and family togetherness.",
          ],
        },
      },
    ],
    references: {
      ml: [
        "അധ്യാത്മരാമായണം കിളിപ്പാട്ട് – തുഞ്ചത്ത് എഴുത്തച്ഛൻ",
        "കേരള സാഹിത്യ ചരിത്ര പഠനങ്ങൾ",
      ],
      en: [
        "Adhyathmaramayanam Kilippattu – Thunchathu Ezhuthachan",
        "Historical surveys of Malayalam Bhakti literature",
      ],
    },
    status: "published",
  },
  {
    id: "art-3",
    slug: "many-ramayanas-across-traditions",
    category: "ramayana-versions",
    title: {
      ml: "രാമായണത്തിലെ വ്യത്യസ്ത പതിപ്പുകൾ: വാല്മീകി മുതൽ കമ്പരും എഴുത്തച്ഛനും വരെ",
      en: "Many Tellings of Ramayana: From Valmiki to Kamban and Ezhuthachan",
    },
    excerpt: {
      ml: "വാല്മീകി രാമായണം, അധ്യാത്മരാമായണം, കമ്പരാമായണം, രാമചരിതമാനസ് എന്നിവയിലെ ആഖ്യാനശൈലികളും സവിശേഷതകളും.",
      en: "Comparing narrative perspectives across Valmiki Ramayana, Adhyatma Ramayana, Kamba Ramayanam, and Ramcharitmanas.",
    },
    author: {
      ml: "രാമായണം എഡിറ്റോറിയൽ സംഘം",
      en: "Ramayanam Editorial Desk",
    },
    publishedAt: "2026-11-18",
    readingTimeMinutes: 8,
    featured: true,
    image: {
      src: "/images/kandas/bala-kanda.jpg",
      alt: {
        ml: "പ്രാചീന ആശ്രമസന്നിധി",
        en: "Ancient riverside ashram hall representing literary traditions",
      },
      width: 1200,
      height: 675,
    },
    sections: [
      {
        id: "valmiki-baseline",
        heading: {
          ml: "1. ആദികാവ്യമായ വാല്മീകി രാമായണം",
          en: "1. Valmiki's Foundational Epic",
        },
        paragraphs: {
          ml: [
            "സംസ്കൃതത്തിൽ രചിക്കപ്പെട്ട വാല്മീകി രാമായണമാണ് മറ്റു ഭാഷകളിലെ മിക്ക രാമായണങ്ങൾക്കും അടിസ്ഥാനം. ഇവിടെ മനുഷ്യവികാരങ്ങളുടെയും ധാർമ്മിക സന്ദിഗ്ദ്ധതകളുടെയും സ്വാഭാവികമായ ചിത്രീകരണമാണ് പ്രധാനം.",
          ],
          en: [
            "Valmiki's Sanskrit poem serves as the foundational narrative, notable for its grounded portrayal of human grief, political duty, and moral complexity.",
          ],
        },
      },
      {
        id: "regional-blooms",
        heading: {
          ml: "2. പ്രാദേശികവും ഭക്തിപരവുമായ പാരമ്പര്യങ്ങൾ",
          en: "2. Bhakti and Regional Traditions",
        },
        paragraphs: {
          ml: [
            "തമിഴിലെ കമ്പരാമായണവും മലയാളത്തിലെ അധ്യാത്മരാമായണവും അവധി ഭാഷയിലെ തുളസീദാസ രാമചരിതമാനസും തങ്ങളുടെ കാലത്തെയും സാംസ്കാരിക പശ്ചാത്തലത്തെയും ഉൾക്കൊണ്ട് രാമകഥയ്ക്ക് പുതിയ ഭാവാത്മകത നൽകി.",
            "അതുകൊണ്ടുതന്നെ, ഒരു ഉപകഥയോ വിശദാംശമോ ഏത് പാരമ്പര്യത്തിൽ നിന്നാണെന്ന് തിരിച്ചറിയുന്നത് രാമായണ പഠനത്തിൽ അത്യന്താപേക്ഷിതമാണ്.",
          ],
          en: [
            "Kamban in Tamil, Ezhuthachan in Malayalam, and Tulsidas in Awadhi each brought distinct poetic idioms and theological depth to the story.",
            "Recognizing which episode belongs to Valmiki versus a later regional telling enriches our appreciation without conflating traditions.",
          ],
        },
      },
    ],
    references: {
      ml: [
        "വാല്മീകി രാമായണം (നിർണ്ണായക പതിപ്പ് / പരമ്പരാഗത പാഠങ്ങൾ)",
        "കമ്പരാമായണം – തമിഴ് സാഹിത്യ പാരമ്പര്യം",
        "അധ്യാത്മരാമായണം കിളിപ്പാട്ട് – മലയാള പാരമ്പര്യം",
      ],
      en: [
        "Valmiki Ramayana textual tradition",
        "Kamba Ramayanam (Tamil literary tradition)",
        "Adhyathmaramayanam Kilippattu (Malayalam literary tradition)",
      ],
    },
    status: "published",
  },
  {
    id: "art-4",
    slug: "hanuman-and-the-art-of-humble-service",
    category: "epic-personalities",
    title: {
      ml: "ഹനുമാൻ: ശക്തിയും വിനയവും ചേരുന്ന സേവനദർശനം",
      en: "Hanuman: Where Boundless Strength Meets Humility",
    },
    excerpt: {
      ml: "അസാമാന്യ ശക്തിയുണ്ടായിട്ടും അഹന്ത ലേശമില്ലാതെ വിവേകത്തോടെ പ്രവർത്തിച്ച ഹനുമാന്റെ വ്യക്തിത്വവിശകലനം.",
      en: "A close look at Hanuman's eloquence, self-restraint, and selfless dedication across Kishkindha and Sundara Kandas.",
    },
    author: {
      ml: "രാമായണം എഡിറ്റോറിയൽ സംഘം",
      en: "Ramayanam Editorial Desk",
    },
    publishedAt: "2026-11-24",
    readingTimeMinutes: 5,
    featured: false,
    image: {
      src: "/images/kandas/sundara-kanda.jpg",
      alt: {
        ml: "സുന്ദരകാണ്ഡത്തിലെ അശോകവനിക",
        en: "Tranquil Ashoka grove landscape",
      },
      width: 1200,
      height: 675,
    },
    sections: [
      {
        id: "speech-and-wisdom",
        heading: {
          ml: "1. വാക്സാമർത്ഥ്യവും വിവേകവും",
          en: "1. Restraint and Eloquence",
        },
        paragraphs: {
          ml: [
            "കിഷ്കിന്ധയിൽ രാമലക്ഷ്മണന്മാരെ ആദ്യമായി കാണുമ്പോൾ ഹനുമാൻ ഉപയോഗിക്കുന്ന വാക്കുകളുടെ ശുദ്ധിയും വിനയവുമാണ് രാമനെ ഏറ്റവും ആകർഷിച്ചത്. ശക്തിക്കൊപ്പം ബുദ്ധിയും ചേരുമ്പോഴാണ് ദൗത്യങ്ങൾ വിജയിക്കുന്നത്.",
          ],
          en: [
            "When Hanuman first greets Rama and Lakshmana near Rishyamuka, Rama remarks on his grammatical precision, calm demeanor, and absence of boastfulness.",
          ],
        },
      },
      {
        id: "ego-free-devotion",
        heading: {
          ml: "2. 'ഞാൻ' എന്ന ഭാവമില്ലാത്ത സേവനം",
          en: "2. Action Without Ego",
        },
        paragraphs: {
          ml: [
            "ലങ്ക കണ്ടെത്തി മടങ്ങിയെത്തിയ ശേഷവും താൻ ചെയ്ത മഹാകാര്യത്തിന്റെ ക്രെഡിറ്റ് ഹനുമാൻ സ്വയം ഏറ്റെടുക്കുന്നില്ല; എല്ലാം രാമന്റെയും കൂട്ടായ പ്രയത്നത്തിന്റെയും വിജയമായി കാണുന്നു.",
          ],
          en: [
            "Upon returning from Lanka, Hanuman reports Sita's safety succinctly without self-aggrandizement—keeping the focus squarely on the mission.",
          ],
        },
      },
    ],
    references: {
      ml: [
        "വാല്മീകി രാമായണം – കിഷ്കിന്ധാകാണ്ഡം, സുന്ദരകാണ്ഡം",
      ],
      en: [
        "Valmiki Ramayana – Kishkindha Kanda & Sundara Kanda",
      ],
    },
    status: "published",
  },
  {
    id: "art-5",
    slug: "inner-silence-of-panchavati",
    category: "spiritual-reflections",
    title: {
      ml: "പഞ്ചവടിയുടെ ആന്തരിക ശാന്തി: ലളിതജീവിതവും മനഃശാന്തിയും",
      en: "The Inner Silence of Panchavati: Simplicity and Peace of Mind",
    },
    excerpt: {
      ml: "രാജകൊട്ടാരത്തിൽ നിന്ന് പർണ്ണശാലയിലേക്കുള്ള മാറ്റത്തെ ശാന്തിയോടെ സ്വീകരിച്ച ജീവിതദർശനത്തെക്കുറിച്ചുള്ള ആത്മീയ ചിന്ത.",
      en: "Spiritual reflections on how Panchavati represents contentment, closeness to nature, and detachment from excess.",
    },
    author: {
      ml: "ആത്മീയ പഠന വിഭാഗം",
      en: "Spiritual Reflections Desk",
    },
    publishedAt: "2026-12-01",
    readingTimeMinutes: 5,
    featured: false,
    image: {
      src: "/images/kandas/aranya-kanda.jpg",
      alt: {
        ml: "പഞ്ചവടി ആശ്രമം",
        en: "Panchavati forest hermitage in golden morning light",
      },
      width: 1200,
      height: 675,
    },
    sections: [
      {
        id: "contentment-in-simplicity",
        heading: {
          ml: "1. സൗകര്യങ്ങൾക്കപ്പുറമുള്ള സംതൃപ്തി",
          en: "1. Contentment Beyond Comfort",
        },
        paragraphs: {
          ml: [
            "ലക്ഷ്മണൻ കൈകൊണ്ട് നിർമ്മിച്ച പർണ്ണശാലയിൽ ഗോദാവരിയുടെ തീരത്ത് പ്രകൃതിയോടിണങ്ങി ജീവിച്ച ദിനങ്ങൾ രാമായണത്തിലെ ഏറ്റവും പ്രശാന്തമായ അധ്യായങ്ങളിലൊന്നാണ്.",
            "സന്തോഷം ഭൗതിക സൗകര്യങ്ങളുടെ അളവിലല്ല, ഉള്ളിലെ സംതൃപ്തിയിലും പരസ്പര കരുതലിലുമാണ് കുടികൊള്ളുന്നതെന്ന് പഞ്ചവടി പഠിപ്പിക്കുന്നു.",
          ],
          en: [
            "Living along the Godavari in a simple leaf-and-bamboo dwelling built by Lakshmana, the trio experienced deep harmony with nature before crisis intervened.",
            "Panchavati reminds us that serenity arises from inner balance and shared purpose rather than material excess.",
          ],
        },
      },
    ],
    references: {
      ml: [
        "വാല്മീകി രാമായണം – ആരണ്യകാണ്ഡം (പഞ്ചവടി വർണ്ണന)",
      ],
      en: [
        "Valmiki Ramayana – Aranya Kanda (Panchavati chapters)",
      ],
    },
    status: "published",
  },
];
