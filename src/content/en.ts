import type { Content } from "./types";

const UPDATED = "Effective 6 December 2026";

export const en: Content = {
  meta: {
    home: { title: "Duy Tran: solution architect and app builder", description: "Duy Tran designs healthcare and insurance platforms and, through xDev, builds apps such as xEdge, an AI assistant that runs on the device, and Hungi, a language learning assistant." },
    apps: { title: "Apps · xDev", description: "The apps and developer tools from xDev: xEdge, Hungi, xDev UI and ML nhìn là hiểu." },
    xedge: {
      title: "xEdge: an AI assistant that runs on your device · xDev",
      description: "xEdge runs Google's Gemma 4 model on your phone: chat, questions about your documents and photos, voice transcription. Works offline after a one-time model download. No account needed.",
      image: "/assets/apps/xedge/share.jpg",
      imageSize: [1024, 500],
    },
    "xedge-model": {
      title: "xEdge E2B v1: Gemma 4 tuned for on-device tool calls · xDev",
      description: "A fine-tune of Google's Gemma 4 E2B that calls xEdge's tools from Vietnamese requests: results on 61 test requests, how it was trained on a MacBook, and what is not done yet.",
    },
    "xedge-dataset": {
      title: "xEdge tool-call dataset: 3,000 synthetic conversations · xDev",
      description: "Browse the 3,000 synthetic Vietnamese and English tool-calling conversations and the 61 test requests behind the model fine-tuned for xEdge.",
    },
    terms: { title: "Terms of Use · xDev", description: "The terms that apply to every xDev app, website and service." },
    privacy: { title: "Privacy Policy · xDev", description: "What each xDev app, website and service does with your data." },
    support: { title: "Support · xDev", description: "How to get help with an xDev app." },
    "delete-account": { title: "Delete your Hungi account · xDev", description: "How to delete your Hungi account and learning data, with or without the app." },
    brand: { title: "Brand · xDev", description: "The xDev logo, the marks of its systems, colours and rules, with files to download." },
    hungi: {
      title: "Hungi AI: a language learning assistant · xDev",
      description: "Hungi AI teaches English to Vietnamese speakers: say, hear, read and write in one lesson, call Hungi to practise a real situation, review words as play. Coming soon.",
      image: "/assets/hungi/page/share.jpg",
    },
    notFound: { title: "Page not found · xDev", description: "This page does not exist." },
  },
  nav: {
    skip: "Skip to content",
    menu: "Menu",
    main: "Main",
    apps: "Apps",
    work: "Platforms",
    personas: "Personas",
    writing: "Writing",
    brand: "Brand",
    terms: "Terms",
    privacy: "Privacy",
    support: "Support",
    deleteAccount: "Delete account",
    legal: "Legal",
    contents: "On this page",
    otherLang: "Tiếng Việt",
    email: "Email Duy",
    seeApps: "See the apps",
    home: "xDev home",
    theme: "Switch between light and dark theme",
    footer: "Site",
  },
  home: {
    title: "Duy Tran, solution architect and app builder",
    lead: "10+ years building software products. I design healthcare and insurance platforms, and through xDev I build AI tools and apps and teach.",
    proof: "Building Hungi, a language learning assistant for iOS and Android.",
    apps: {
      title: "Apps from xDev.",
      more: "For learners and for developers.",
      toolsTitle: "For developers",
      items: {
        xedge: {
          label: "xEdge",
          title: "xEdge runs an AI assistant on your phone",
          body: "Chat, ask about your documents and photos, and transcribe voice recordings with Google's Gemma 4 model, on the device. It works offline after a one-time model download and needs no account.",
          status: "On the App Store · Android in closed testing",
          cta: "See xEdge",
        },
        sayitok: {
          label: "Hungi",
          status: "Coming soon",
          cta: "See Hungi",
          title: "Hungi teaches you to speak, listen, read and write",
          body: "A language learning assistant for Vietnamese learners: Hungi the puppy hears each sentence you say and scores it at once. Every lesson goes speak, listen, read, write. English from zero to C2, and the first Japanese lessons. Not in the stores yet.",
        },
        ui: {
          label: "xDev UI",
          title: "xDev UI styles xDev apps",
          body: "Design tokens and React components for xDev apps. Docs at [ui.xdev.asia](https://ui.xdev.asia), source on [GitHub](https://github.com/xdev-asia/xdev-ui).",
        },
        ml: {
          label: "ML nhìn là hiểu",
          title: "ML nhìn là hiểu teaches AI",
          body: "Machine learning through algorithms written from scratch in Python. The code is on [GitHub](https://github.com/tdduydev/ml-nhin-la-hieu).",
        },
      },
    },
    work: {
      title: "Healthcare and insurance platforms",
      body: "As a solution architect I design these platforms end to end: the architecture, the integrations between systems and the infrastructure they run on.",
      link: { label: "Read my profile on LinkedIn", href: "https://www.linkedin.com/in/duydev" },
      portraitAlt: "Duy Tran in a dark blazer, arms crossed, smiling",
      figures: [
        { value: "10+", label: "years building software products" },
        { value: "13", label: "machine-learning algorithms written from scratch" },
        { value: "600", label: "points at the top of the Hungi test, on CEFR" },
      ],
    },
    personas: {
      title: "Four personas from my own art.",
      more: "The roles I switch between: leading, architecture, AI and design.",
      items: [
        { name: "Duy Tran", role: "Cyber CEO", alt: "Duy Tran as the Cyber CEO, in round sunglasses before a neon city" },
        { name: "Code Duy", role: "System Architect", alt: "Code Duy, the System Architect, in a hoodie before green code" },
        { name: "Neo Tran", role: "AI Engineer", alt: "Neo Tran, the AI Engineer, in clear glasses before a network diagram" },
        { name: "Pixel Duy", role: "Cyber Designer", alt: "Pixel Duy, the Cyber Designer, in a beanie and headphones" },
      ],
    },
    writing: {
      title: "Writing on software and AI",
      body: "My articles are in Vietnamese. I also teach as Học cùng Duy on Facebook.",
      items: [
        { title: "Who is responsible for what AI produces?", source: "chungta.vn, in Vietnamese", href: "https://chungta.vn/goc-nhin/ai-se-chiu-trach-nhiem-cho-ket-qua-tu-ai-1141602.html" },
        { title: "Học cùng Duy", source: "Facebook", href: "https://www.facebook.com/duydev/" },
      ],
      photoAlt: "Duy Tran in a dark hoodie, arms crossed, smiling",
    },
    close: {
      title: "Partnerships, architecture advice and app feedback",
      line: "Write in English or Vietnamese to duy@xdev.asia.",
    },
  },

  apps: {
    title: "Apps from xDev",
    lede: "Two apps for your phone, and two open-source projects for developers.",
  },

  xedge: {
    name: "xEdge, an AI assistant that runs on your device",
    lead: "Chat, ask questions about your documents and photos, and transcribe voice recordings. Google's Gemma 4 model does the work on your phone, so xEdge keeps working without an Internet connection.",
    chips: ["Runs on the device", "Offline after one download", "No account needed"],
    heroAlt: "The xEdge chat screen in Vietnamese: a glowing orb, the question \"What do you need today?\", the line \"Every answer is made on your device, no Internet needed\", and four example requests.",
    get: {
      ios: "Download on the App Store",
      iosNoLink: "On the App Store — search xEdge",
      android: "Join the Android test",
      note: "xEdge is on the App Store for iPhone and iPad. The Android version is in closed testing on Google Play.",
    },
    local: {
      title: "The model runs on your phone.",
      body: "xEdge runs Google's Gemma 4 model (Apache-2.0 licence) through LiteRT-LM. You download the model once, about 2.6 GB over Wi-Fi. After that, these four work offline.",
      items: [
        { title: "Chat", body: "Ask a question and the answer is written on your device." },
        { title: "Documents", body: "Add a PDF, Word or TXT file and ask questions about it." },
        { title: "Photos", body: "Ask a question about a photo." },
        { title: "Voice", body: "Turn a voice recording into text, on the device." },
      ],
    },
    screens: {
      title: "Inside the app.",
      note: "Real screenshots of the app, in its dark theme and Vietnamese interface.",
      items: [
        { key: "chat", caption: "Chat with the model on your device.", alt: "The chat screen: the Gemma 4 E2B model is selected, with example requests such as writing a leave email, adding a task and a percentage sum, and buttons for 15 tools and for documents." },
        { key: "notebook", caption: "The notebook keeps tasks, reminders and notes.", alt: "The notebook screen: two tasks to do, an empty reminders list and an empty notes list, each with an example of what to say." },
        { key: "settings", caption: "Settings for the model, language and theme.", alt: "The settings screen: the model Gemma 4 E2B, the context window (automatic, 4K, 8K, 16K), language (Vietnamese or English), theme (dark, light, system) and reading answers aloud." },
      ],
    },
    tools: {
      title: "Tools around the assistant.",
      body: "The assistant can do more than answer. Each of these is a part of the app.",
      model: "The model tuned to use these tools",
      items: [
        { title: "Agent tools", body: "Tasks, notes, reminders, calendar, calculator and device status, used by the assistant when you ask." },
        { title: "Reports", body: "Reports written from the documents you choose." },
        { title: "Charts in chat", body: "Bar, line and pie charts, drawn in the conversation." },
        { title: "Image creation", body: "Images made on the device." },
        { title: "Interpreter", body: "Vietnamese–English, with the translation read aloud." },
        { title: "Image editing", body: "Describe the change, and xEdge edits the image." },
        { title: "Prompt lab", body: "A place to try prompts." },
        { title: "Model benchmark", body: "Measure a model on your own device." },
        { title: "ML Lab", body: "Try a .tflite model." },
      ],
    },
    optional: {
      title: "Connections you turn on yourself.",
      body: "Each of these is optional and uses your own account or server.",
      items: [
        { title: "Agent Skills", body: "SKILL.md files from GitHub, used as context for the prompt." },
        { title: "Web search", body: "Search the web through an MCP server (Exa)." },
        { title: "Cloud sources", body: "Read-only access to your own Google Drive, Gmail, OneDrive, Outlook or Dropbox account." },
        { title: "Cloud models", body: "Connect your own OpenAI-compatible server with its URL and API key. A banner shows when messages leave the device." },
      ],
    },
    privacy: {
      title: "Private by design.",
      body: "Chat, document questions, photos and voice transcription run locally with the model on your device.",
      points: [
        "No account needed.",
        "Web search, cloud sources and cloud models are optional. A banner shows when messages leave the device for a cloud model.",
        "The free plan shows ads. Plus and Pro have none.",
      ],
      policy: "Privacy Policy for xEdge",
      support: "Support",
    },
    plans: {
      title: "Free, Plus and Pro.",
      body: "Chat and on-device models are unlimited on the free plan.",
      plans: [
        { name: "Free", kind: "Every feature", lines: ["One banner ad on Home", "10 web searches a day", "5 images a day", "3 reports a day"] },
        { name: "Plus", kind: "One-time purchase", lines: ["No ads", "Higher limits"] },
        { name: "Pro", kind: "Monthly, yearly or lifetime", lines: ["No ads", "The highest limits"] },
      ],
      note: "Prices vary by store and region, so they are not listed here. The store shows the price before you buy.",
    },
    android: {
      title: "Try the Android version.",
      body: "The Android version is in closed testing on Google Play. You need a Google account, and you do these steps once.",
      steps: [
        { title: "Join the Google Group", body: "Signed in with the Google account you use on your Android phone, open the [xEdge Testers group](https://groups.google.com/g/xedge-testers) and choose Join group. You are in at once, with no approval step." },
        { title: "Become a tester", body: "With the same account, open the [test page on Google Play](https://play.google.com/apps/testing/asia.xdev.xedge) and choose Become a tester." },
        { title: "Install from Google Play", body: "Open [xEdge on Google Play](https://play.google.com/store/apps/details?id=asia.xdev.xedge) and choose Install. It can take a few hours after you join before the app shows." },
        { title: "Send feedback", body: "Send bugs and suggestions to [asia.xdev@gmail.com](mailto:asia.xdev@gmail.com?subject=xEdge%20Android). New versions update through Google Play like any app." },
      ],
      note: "You can leave the test at any time on that test page, and leave the group in Google Groups.",
    },
    requirements: {
      title: "What you need.",
      items: [
        { term: "iPhone and iPad", value: "iOS 17 or later. iPhone 15 Pro or later, iPad with M1 or later, or iPad mini (A17 Pro)." },
        { term: "Android", value: "Android 8 or later (arm64), with enough RAM for the model." },
        { term: "Model download", value: "About 2.6 GB, once, over Wi-Fi." },
      ],
    },
    contact: {
      title: "Get xEdge.",
      body: "Questions and feedback: [asia.xdev@gmail.com](mailto:asia.xdev@gmail.com?subject=xEdge).",
    },
  },

  xedgeModel: {
    kicker: "xEdge · experimental model",
    title: "A Gemma 4 model tuned to use xEdge's tools",
    lead: "xEdge runs Google's Gemma 4 E2B on the phone. This is a fine-tuned version that picks the right tool for a Vietnamese request on the first try, without the slow thinking mode. It is an experiment: the files are public, and the app does not use it by default.",
    chips: [
      "Based on Gemma 4 E2B",
      "Vietnamese and English",
      "Apache-2.0",
    ],
    links: {
      model: "Model on Hugging Face",
      dataset: "Dataset on Hugging Face",
      code: "Scripts on GitHub",
      browse: "Browse the training data",
    },
    results: {
      title: "Results on 61 requests.",
      body: "Each request is sent once with the app's system prompt and 15 tools. A request passes when the model's first tool call names the right tool with the right arguments, or when it calls no tool for a request that needs none.",
      columns: [
        "Setup",
        "Right tool",
        "Right tool and arguments",
        "Time for 61 requests",
      ],
      setups: [
        "Gemma 4 E2B as released",
        "Gemma 4 E2B, with tool rules added to the prompt",
        "Gemma 4 E2B, with thinking on",
        "xEdge E2B v1 (fine-tuned)",
      ],
      caveats: [
        "The training data was generated for the same 15 tools and the same kinds of request as the test, after reading where the released model failed. No test request is in the training data, but the test is not independent of it: read 97% as an upper estimate.",
        "The scores are for full-precision weights on a MacBook. The 4-bit file made for phones has not been scored, and has not been run on a phone.",
        "61 requests and one run each: a difference of a few points is noise.",
        "Only tool calls were measured. Ordinary chat, images and audio were not tested after the fine-tune.",
      ],
    },
    how: {
      title: "How it was made.",
      body: "Everything ran on one MacBook (M3 Max, 36 GB of memory). The scripts and the data are public.",
      items: [
        { title: "Synthetic data", body: "3,000 conversations written by a script from sentence templates: about 95% Vietnamese and 5% English, across 15 tools. No real user conversations." },
        { title: "A small adapter", body: "A rank-16 LoRA on the attention layers of the language model: 5.4 million trained parameters out of 5.1 billion. The vision and audio parts are untouched." },
        { title: "Two and a half hours", body: "185 steps of 8 conversations, half of the data once. The loss on 40 held-out conversations fell from 0.35 to 0.057." },
        { title: "A file for phones", body: "The adapter is merged into the model and converted to a 3.12 GB .litertlm file with 4-bit weights, the format xEdge loads." },
      ],
    },
    samples: {
      title: "What the data looks like.",
      body: "Two of the 3,000 training conversations: the request, the tool call the model must write, the result the app returns, and the reply.",
    },
    limits: {
      title: "What is not done yet.",
      body: "This is a first version, published so the work can be checked.",
      points: [
        "The file has not been run inside xEdge on a phone.",
        "xEdge still uses Google's released Gemma 4 models by default.",
        "The file is 0.5 GB larger than Google's own build of the same model, which uses a mixed 2, 4 and 8-bit scheme.",
        "A fresh test set, written without looking at the training data, is still to be made.",
      ],
    },
    browser: {
      title: "The xEdge tool-call dataset",
      lead: "Every training conversation and every test request behind the fine-tuned model. The data is synthetic: a script wrote it from templates, and it holds no real user conversations.",
      noscript: "This browser needs JavaScript. The same files can be read on Hugging Face, in the dataset xdev-asia/xedge-tool-calls-vi.",
      back: "About the model",
      tabTrain: "Training conversations",
      tabTest: "Test set and results",
      search: "Search",
      searchHint: "Text in any message",
      language: "Language",
      all: "All",
      vietnamese: "Vietnamese",
      english: "English",
      tool: "Tool called",
      noTool: "(no tool call)",
      loading: "Loading the conversations…",
      error: "The data could not be loaded. Reload the page to try again.",
      empty: "No conversation matches these filters.",
      count: "{n} of {total} conversations",
      page: "Page {n} of {total}",
      prev: "Previous",
      next: "Next",
      toolCall: "Tool call",
      result: "Result",
      offered: "{n} tools offered",
      context: "System prompt and tools offered",
      testNote: "61 requests, each scored on the model's first tool call. ✓ right tool and arguments, ~ right tool with wrong arguments, ✗ wrong. Select a row to read what each setup wrote.",
      request: "Request",
      expected: "Expected tool",
      total: "Right tool and arguments",
      none: "(none)",
      or: "or",
      runs: [
        "As released",
        "With rules",
        "Thinking on",
        "Fine-tuned",
      ],
    },
  },

  hungi: {
    name: "Hungi AI: a language learning assistant",
    method: "Say it and you can hear it. Read it and you can write it.",
    lead: "Hungi is a Phú Quốc puppy who is hungry for words. A few minutes a day, you say a sentence in English; Hungi listens, scores it at once and shows what to fix.",
    soon: "Coming soon to the App Store and Google Play",
    seeInside: "See how Hungi teaches",
    heroAlt: "Morning at a small café by the sea in Phú Quốc: a woman in her fifties says an English sentence to her phone, and Hungi the puppy sits on the table with a paw behind his ear, listening.",
    intro: {
      title: "An English learning assistant for Vietnamese speakers.",
      body: "Hungi is for adults, also those who start from zero or have not studied for years. Each screen has one thing to do: say the next sentence. Then you see one score and the words to fix. The first release teaches English, and every explanation is in Vietnamese. The app's name on the stores is Hungi AI: Trợ lý học ngôn ngữ.",
      facts: [
        { title: "A few minutes a day", body: "Short lessons, with a reminder at the time you choose." },
        { title: "Every sentence scored", body: "Hungi hears you speak, gives a score and colours the words to fix." },
        { title: "Free to learn", body: "Every lesson, the dictionary and review are free." },
      ],
    },
    skills: {
      title: "Four skills in one lesson.",
      body: "Every lesson takes four steps, always in the same order. You say the sentences first, then hear the same sentences again, then read and write.",
      alt: "Four Hungis in a row: one speaking, one with a paw behind his ear to hear, one reading a book, one writing in a notebook with his pencil.",
      items: [
        { name: "Say", body: "Hear the model sentence and say it. Hungi scores it and shows what to fix." },
        { name: "Hear", body: "Hear the same sentences at natural speed and choose the meaning." },
        { name: "Read", body: "A short reading or one grammar point of the lesson." },
        { name: "Write", body: "Write one of the lesson's sentences. At the first levels you write by hand on the screen." },
      ],
      end: "At the end of a lesson Hungi ticks two pairs: said and heard, read and written.",
    },
    call: {
      title: "Call Hungi to practise a real situation.",
      body: "Choose a real situation and call Hungi. You speak, Hungi answers, corrects a sentence gently and explains in Vietnamese.",
      points: [
        "Hungi remembers a sentence you got wrong and steers the next call back to it.",
        "When you say that sentence right, Hungi praises you in one line and stops bringing it up.",
        "The free plan has 3 calls a day.",
      ],
      alt: "Evening at home: a man of about sixty sits on a sofa and talks to his phone. Hungi sits beside him and listens; above them is an airport check-in desk, the situation they practise.",
    },
    lookup: {
      title: "Look a word up, or photograph the text.",
      body: "Type a new word into the dictionary. For text on a menu, a sign or a page, take a photograph or choose one you have, and Hungi reads the text in it so you can look words up.",
      points: [
        "Each word has its phonetic spelling, with a British and an American voice.",
        "Save a word to your word book, and Hungi brings it back for review.",
        "The photograph is read on the phone and is not kept.",
      ],
      alt: "A food stall in Phú Quốc: a woman holds up her phone to photograph the menu board, and Hungi stands on a plastic stool beside her, studying the board through a magnifying glass.",
    },
    play: {
      title: "Review words as play.",
      body: "A word you learnt comes back just before you would forget it. Hungi turns the review into a short game: no clock, and nothing is lost on a wrong answer.",
      points: [
        "**Ghép cặp (pairs).** At the end of a review you match each word with its meaning. On a right pair, Hungi eats the word.",
        "**Cho Hungi ăn chữ (feed Hungi).** A round of a few minutes with the words due today, eight at most.",
        "A word you got wrong is served once more at the end of the round.",
      ],
      alt: "Hungi munches happily in front of a blue bowl full of word tiles; beside him lie three pairs of matched tiles.",
    },
    path: {
      title: "One course, from zero to C2.",
      body: "You start at Foundation with survival sentences, the alphabet, numbers and final sounds, then go up level by level. If you do not know your level, take the placement test and Hungi finds where you start.",
      points: ["A section named Khó nhớ (hard to remember) collects what Vietnamese learners mix up: make and do, say and tell, in, on, at, irregular verbs, final sounds, word stress."],
      alt: "A hillside by the sea in Phú Quốc with seven broad terraces up to a lighthouse. Hungi stands on the second one and waves to two learners who step onto the first.",
      stages: ["Foundation", "A1", "A2", "B1", "B2", "C1", "C2"],
      packsTitle: "Topic packs",
      packs: ["Everyday talk", "Travel", "Restaurants and shopping", "Office work", "Job interviews", "Health", "IT", "IELTS Speaking warm-up"],
    },
    plus: {
      title: "Free to learn. Plus to speak more.",
      body: "Hungi locks no lesson. Plus is for learners who want to speak with Hungi as much as they like, with no ads.",
      plans: [
        { name: "Free", price: "0đ", per: "", lines: ["The whole course, the dictionary, review and the placement test", "3 calls to Hungi a day", "Ads, never during a lesson or while you speak"] },
        { name: "Plus Monthly", price: "99,000đ", per: "a month", lines: ["Speak with Hungi as much as you like, no ads", "First month 29,000đ"] },
        { name: "Plus Yearly", price: "790,000đ", per: "a year", lines: ["Speak with Hungi as much as you like, no ads", "7-day free trial"] },
        { name: "Plus Family", price: "1,190,000đ", per: "a year", lines: ["Plus for up to 6 people in your family", "7-day free trial"] },
      ],
      notes: [
        "Prices for Vietnam on the App Store. The price shown in the app when you buy is the right one. The first-month price and the trial are for a first subscription.",
        "Plus is bought on iPhone and iPad, and managed or cancelled in the device's Settings. Details are in the [Terms of Use](/terms/#sayitok).",
      ],
    },
    more: {
      title: "Coming soon.",
      body: "Hungi is being prepared for the App Store and Google Play. Until then, you can read how Hungi keeps your data.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      support: "Support",
      deleteAccount: "Delete your Hungi account",
    },
  },

  terms: {
    title: "Terms of Use",
    stamp: `All xDev apps, websites and services · ${UPDATED}`,
    summary:
      "You may use xDev apps for your own work, at home or at your job. Open-source parts keep their own licences. The apps come as they are, without warranty. Keep a backup before you let any app change or remove files.",
    sections: [
      {
        id: "scope",
        title: "What these terms cover",
        blocks: [
          "These terms are an agreement between you and xDev (\"we\"). They cover every app, website and online service that we publish and that links to this page: the xDev account, the Hungi and xEdge apps and this website. Together we call them \"the apps\".",
          "By installing or using an app you accept these terms. If you do not accept them, do not use the apps.",
          "An app may add terms of its own, shown in the app or on its store page. Where those differ from this page, the app's own terms apply to that app.",
        ],
      },
      {
        id: "licence",
        title: "Your licence to use the apps",
        blocks: [
          "We give you a personal, non-exclusive, non-transferable licence to install and use each app on devices you own or control, for personal or business use.",
          "You may not sell, rent or sublicense an app, remove its notices, or present it as your own product. This does not limit what an open-source licence allows you (see the next section).",
        ],
      },
      {
        id: "open-source",
        title: "Open-source software",
        blocks: [
          "Parts of the apps are open source. Their source code is at [github.com/xdev-asia](https://github.com/xdev-asia), and each repository names its licence (for example Apache-2.0 for xDev UI).",
          "For that source code, the open-source licence applies and wins over these terms. These terms still cover the built apps we distribute and our online services.",
        ],
      },
      {
        id: "accounts",
        title: "Accounts",
        blocks: [
          "Most apps work without an account. Some services need an xDev account, which you create by signing in with GitHub, Google or an email link.",
          "Keep your sign-in safe and tell us if you think someone else is using your account. You can delete your account at any time in the app or by writing to us.",
        ],
      },
      {
        id: "paid",
        title: "Paid features",
        blocks: [
          "The apps listed on this site are free to use. Two have optional paid plans, described in their sections below: Hungi Plus, and xEdge Plus and Pro. If we offer another paid plan or purchase, you will see the price and what it includes before you pay, and the terms shown at that point apply to the purchase.",
        ],
      },
      {
        id: "sayitok",
        title: "Hungi",
        blocks: [
          "Hungi is xDev's language learning app. The app teaches English today; Japanese has its first lessons.",
          "All Hungi lessons, the dictionary, reviews and the placement test are free. The free version shows ads (iPhone and Android) and limits AI tutor, AI advisor and server translation use per day.",
          "**Hungi Plus** is an auto-renewing subscription: monthly, yearly, or a yearly Family plan (shared through Apple Family Sharing).",
          {
            list: [
              "Payment is charged to your Apple ID when you confirm the purchase. The plan renews unless auto-renew is turned off at least 24 hours before the end of the current period; your account is charged for the next period within the 24 hours before the current one ends.",
              "The yearly plan may include a 7-day free trial for your first subscription. If you do not cancel before the trial ends, the plan becomes paid. Any unused trial ends when you buy another plan.",
              "Manage or cancel in iPhone Settings → your name → Subscriptions, or in the app under Tôi → Cài đặt → Gói học (Me → Settings → Plan). Refunds are handled by Apple under App Store policy.",
              "Apple's standard licence ([EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)) also applies to the iPhone version.",
            ],
          },
          "**Content made with AI.** Some content in Hungi is written or graded with AI: example sentences, dictionary entries outside the app's own word list, the replies of the AI tutor and advisor, and the scoring of your speaking and writing. It can be wrong or incomplete. Hungi is a practice aid, not professional advice, and it does not replace a teacher.",
          "**Level results are estimates.** The CEFR level from the entry test and the 0–600 score from the proficiency test (\"Kiểm tra trình độ\") are estimates to guide your practice. They are not an official certificate and do not replace an exam such as IELTS, TOEIC or Cambridge.",
          {
            id: "sayitok-sources",
            text: "**Dictionary checks.** Dictionary entries written by AI are checked automatically against open data sources:",
          },
          {
            list: [
              "parts of speech against [Open English WordNet](https://github.com/globalwordnet/english-wordnet), licensed CC BY 4.0;",
              "US pronunciation against the [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict), under a BSD-style licence.",
            ],
          },
          "An entry that fails the check can still be shown, and it is queued for a person to review. Vietnamese meanings are reviewed by people over time.",
          "**Accepting these terms.** You accept these terms and the [Privacy Policy](/privacy/) when you tick the box while creating your account in the app. If you keep using the app after these terms change, you accept the new version from the effective date shown at the top of this page.",
        ],
      },
      {
        id: "xedge",
        title: "xEdge",
        blocks: [
          "xEdge is xDev's AI assistant that runs on your phone. It is free to use and needs no account.",
          "**Free plan.** The free plan includes every feature. It shows ads: one banner on Home, and rewarded ads that you can choose to watch. It has daily limits on web searches, image creation and reports; these limits may change.",
          "**Plus and Pro.** Plus is a one-time purchase. Pro is an auto-renewing subscription, monthly or yearly, or a one-time lifetime purchase. Both remove the ads and raise the daily limits. You buy them through the App Store or Google Play, and you see the price there before you pay. Billing and refunds follow the store's rules. A subscription renews until you cancel it in your store account settings.",
          "**AI models.** xEdge downloads open AI models (such as Google's Gemma) from Hugging Face and runs them on your device. Each model keeps its own licence, named in the app.",
          "**Content made with AI.** Answers, summaries, translations, transcripts and edited photos are made by AI on your device. They can be wrong, incomplete or out of date. Check important information. xEdge is not professional advice, such as medical, legal or financial advice.",
          "**Actions you ask for.** When you ask, the agent can add notes, tasks, reminders and calendar events. Each answer shows the steps it took, so you can check them.",
          "**Skills and MCP servers you add.** Agent Skills (from GitHub) and MCP servers are made by others. Add only those you trust: their text and tool results go to the AI model and can steer its answers. xEdge only reads the text of a skill; it never runs code from it.",
          "**Connected services.** Google Drive, Gmail, Microsoft 365, Dropbox and any MCP server you turn on are covered by their own terms (see [Other companies' tools and services](#third-party)).",
          "Apple's standard licence ([EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)) also applies to the iPhone version.",
        ],
      },
      {
        id: "your-data",
        title: "Your files and content",
        blocks: [
          "Your code, files and other content stay yours. We claim no rights over them.",
          "The [Privacy Policy](/privacy/) says what each app reads, stores or sends.",
        ],
      },
      {
        id: "files",
        title: "Apps that change or remove files",
        blocks: [
          "Some apps may act on your files or run commands for you.",
          "You decide what an app does: review what it shows you before you confirm. Keep backups of anything you cannot afford to lose. We are not responsible for data that is lost because of an action you confirmed.",
        ],
      },
      {
        id: "acceptable-use",
        title: "Acceptable use",
        blocks: [
          {
            list: [
              "Do not use the apps to break the law or to harm other people.",
              "Do not try to break, overload or get unauthorised access to our online services.",
              "Do not use our services to send spam or malware.",
            ],
          },
          "We may suspend an account that does any of these.",
        ],
      },
      {
        id: "third-party",
        title: "Other companies' tools and services",
        blocks: [
          "The apps can work with tools and services from other companies, such as coding agents, GitHub, Docker, Google Drive or Hugging Face. Your use of those is covered by their own terms, and we are not responsible for them.",
        ],
      },
      {
        id: "warranty",
        title: "No warranty",
        blocks: [
          "The apps are provided \"as is\" and \"as available\", without warranty of any kind, whether express or implied, including fitness for a particular purpose and non-infringement. Preview versions may have faults and may change without notice.",
          "Some laws do not allow these exclusions. Where that is the case, they apply only as far as the law allows.",
        ],
      },
      {
        id: "liability",
        title: "Limit of liability",
        blocks: [
          "As far as the law allows, xDev is not liable for indirect, incidental or consequential damages, or for loss of data, profits or business, that come from using or not being able to use the apps.",
          "Our total liability for any claim about an app is limited to the amount you paid us for that app in the 12 months before the claim.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        blocks: [
          "We may change, add or stop an app or a feature. We may also change these terms. We post the new version on this page with a new effective date. If you keep using the apps after that date, you accept the new terms.",
        ],
      },
      {
        id: "ending",
        title: "Ending these terms",
        blocks: [
          "You can stop at any time by removing the apps and deleting your account. Your licence ends if you break these terms. The sections on warranty and liability continue to apply after the terms end.",
        ],
      },
      {
        id: "contact",
        title: "Contact",
        blocks: [
          "Questions about these terms: [duy@xdev.asia](mailto:duy@xdev.asia), or open an issue at [github.com/xdev-asia](https://github.com/xdev-asia).",
          "These terms are written in English and Vietnamese. If the two versions differ, the English version applies.",
        ],
      },
    ],
  },

  privacy: {
    title: "Privacy Policy",
    stamp: `All xDev apps, websites and services · ${UPDATED}`,
    summary:
      "We do not sell data. Our developer tools work on your device, with no advertising and no analytics. Hungi stores your account and learning progress on our server, uses Firebase statistics and crash reports (you can turn them off in the app), and its free version has ads; the Hungi section below lists each one. xEdge runs its AI on your phone and keeps your chats and documents there; its free plan has ads.",
    sections: [
      {
        id: "scope",
        title: "Who we are and what this covers",
        blocks: [
          "This policy is from xDev (\"we\"). It covers every app, website and online service that we publish and that links to this page. Each has its own section below, because each handles different data.",
          "Before we release a new app, we add its section here.",
        ],
      },
      {
        id: "all-apps",
        title: "What is true for every app",
        blocks: [
          {
            list: [
              "We do not sell or rent personal data.",
              "No advertising, advertising identifiers or analytics, except in Hungi and, for ads on its free plan, xEdge (see their sections).",
              "Your files and code are processed on your device. We do not receive them.",
            ],
          },
        ],
      },
      {
        id: "account",
        title: "xDev account",
        blocks: [
          "If you create an xDev account, we store:",
          {
            list: [
              "your name, email address and avatar URL;",
              "your account ids at GitHub or Google, if you sign in with them;",
              "your sessions: IP address, browser user agent, and the device name for desktop sessions.",
            ],
          },
          "We use this to sign you in and to show you your sessions. Sessions are deleted when they expire or when you sign out. Everything is deleted when you delete your account.",
          "The service runs on Cloudflare, which processes this data for us as our hosting provider. The account site uses a cookie to keep you signed in, and remembers your language choice in your browser.",
        ],
      },
      {
        id: "sayitok",
        title: "Hungi (iOS, Android)",
        blocks: [
          "Hungi stores on our server:",
          {
            list: [
              "**Account:** your xDev user ID, and the email and display name that Apple or Google give us when you sign in.",
              "**Learning:** how you want to be addressed, your goal, the language you are learning, test results, lesson progress, vocabulary, points and badges.",
              "**AI conversations:** the text of what you said (after speech recognition) and the replies, so the tutor and advisor keep the context.",
              "**AI use:** how many AI calls each feature made, how long they took and their token counts, tied to your account to apply the daily limits. This record holds no question or answer text.",
              "**Subscription (iPhone):** the Apple transaction ID, plan and expiry date. We never receive card numbers or payment details.",
            ],
          },
          "The app stores when you accepted the terms and which version.",
          "**Voice.** On iPhone, speech is recognised by Apple's engine: on the device when it supports that language, otherwise through Apple's servers under Apple's policy. On Android, the app uses the phone's built-in speech recognition service (usually Google's), which handles the audio under its provider's policy. The app never sends voice recordings to our server, only the recognised text when it needs scoring or an AI reply.",
          "**Camera, photos and translation.** \"Chụp chữ để học\" reads text in a photo on the phone itself (Apple Vision or Google ML Kit). Photos are not stored and never sent to our server; the app asks for the camera only when you tap to take a picture. Translation uses the phone's own translator (Apple Translation or ML Kit) when it is available, and that works offline. When the phone cannot translate, the text to translate (never voice or photos) goes through xDev's AI server to a language model provider; a short sentence (up to 160 characters) and its translation are kept for reuse, not tied to your account.",
          "**AI.** When it can, the AI runs on your device. When a stronger model is needed, the text of your question goes through xDev's AI server to a language model provider to write the reply.",
          "**Learning your habits.** The app learns on the phone when you usually study and how long your finished lessons are, to pick the reminder time and the minutes it suggests. Only aggregate numbers (lessons per hour and weekday, whether reminders were followed, total minutes) are stored encrypted on the phone and synced to our server so your devices share them; no lesson content, voice or per-session timestamps are sent. This is on by default; turning off Tôi → Cài đặt → Học theo thói quen của tôi deletes this data on the phone and on the server.",
          "**Statistics and crash reports (iOS, Android).** Firebase (Google) collects anonymous usage statistics (action names such as lesson started or finished, with a few numbers, and first-run choices such as the language you picked or where you heard of the app) and crash reports when the app fails; we send only an internal user ID, never your email, name, voice or answers. This is on by default; turn it off any time in the app: Tôi → Cài đặt → Gửi báo lỗi và thống kê.",
          "**Ads (free version, iPhone and Android).** Google AdMob shows ads in the free version. On iPhone, personalised ads are used only if you allow tracking in the iOS prompt, which you can turn off in Settings → Privacy & Security → Tracking. On Android the app always asks for non-personalised ads; AdMob still receives the device's advertising ID, an approximate location from the IP address and device information to show ads, cap their frequency and prevent fraud, under Google's policy. Plus members see no ads.",
          "The Hungi service runs on our own server, reached through Cloudflare. Data is shared only with the providers named here, as far as needed to run the app.",
          "**Deleting your data.** In the app: Tôi → Cài đặt → Xoá tài khoản (Me → Settings → Delete account). Without the app: see [Delete your Hungi account](/delete-account/). All the data above is removed from our server when the account is deleted.",
        ],
      },
      {
        id: "xedge",
        title: "xEdge (iOS, Android)",
        blocks: [
          "xEdge runs its AI model on your phone. xDev has no server for xEdge and receives none of your data.",
          {
            list: [
              "**On your phone only:** chats, voice questions, photos, the documents and emails you add, notes, tasks, reminders, and the calendar events it reads or adds. Deleting a chat, a document or the app deletes them.",
              "**Permissions** are asked only when you use the feature: microphone, camera and photos, calendar, speech recognition (on the device) and notifications.",
            ],
          },
          "xEdge goes online only for these:",
          {
            list: [
              "**Model download:** model files from Hugging Face. No data of yours is sent.",
              "**Cloud sources, off until you connect them:** Google Drive and Gmail, Microsoft 365 (OneDrive, Outlook) and Dropbox, with read-only access. The app signs in to your account with OAuth, lists your files or emails and downloads the ones you pick straight to the phone. Sign-in tokens stay in the app's storage on the phone and are never sent to us.",
              "**Agent Skills:** reads public SKILL.md files from GitHub.",
              "**Web search with MCP, off until you turn it on:** what the agent sends to the tool, such as a search query, goes to the server you turned on (for example Exa), under that provider's policy.",
              "**Read web pages, off until you turn it on:** when the agent reads a link you give it (a web page or an RSS feed), xEdge downloads that page straight from its website. The site sees the request and your IP address, as with any browser; xEdge sends no account or other personal data with it.",
              "**Ads, on the free plan only:** the free plan shows one banner ad on Home and rewarded ads that you choose to watch, from Google AdMob. To show ads, limit how often they appear and prevent fraud, AdMob receives device identifiers (such as the advertising ID), an approximate location from your IP address and your interactions with ads, under [Google's policy](https://policies.google.com/technologies/partner-sites). Ads are personalised only if you allow it: in the tracking prompt on iPhone (change it in Settings → Privacy & Security → Tracking) and, where the law requires one, in Google's consent message; otherwise xEdge asks for non-personalised ads. Your chats, documents and photos are never used for advertising. On the Plus and Pro plans xEdge loads no ads and does not start the ad software.",
              "**Purchases:** Plus and Pro are bought through the App Store or Google Play. Apple or Google handles the payment under its own policy. xEdge checks your purchases with the store on your phone to unlock the plan; xDev receives no payment details and keeps no record of your purchases.",
              "**Cloud models, off until you add one:** you can add your own OpenAI-compatible server by entering its URL and API key. While you chat with a model on that server, your messages are sent to that server, under its operator's policy, and a banner in the app says so. The API key stays in the app's storage on the phone and is sent only to that server. xEdge comes with no cloud model and no key.",
            ],
          },
          "**Google user data.** xEdge uses data from Google APIs only to show you your files and emails and to answer your questions on your phone. It does not use this data for ads, does not sell it or pass it to others, and does not use it to train AI models. xEdge's use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
          "**No usage analytics.** xEdge has no usage analytics. Advertising identifiers are used only for the ads on the free plan, described above.",
          "**Crash reports (Android only).** If you turn on Settings → Send anonymous crash reports, Firebase Crashlytics (Google) receives technical details of a crash and of the device, never your chats, notes or photos. It is off by default. The Android app also downloads its settings from Firebase Remote Config, at most every 12 hours. The iPhone app uses neither.",
        ],
      },
      {
        id: "websites",
        title: "This website",
        blocks: [
          "xdev.asia sets no cookies and runs no analytics. It is hosted on GitHub Pages; like any web host, GitHub receives your IP address when your browser loads a page, under [GitHub's privacy statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).",
        ],
      },
      {
        id: "support-data",
        title: "When you contact us",
        blocks: [
          "If you email us, we keep your message and address for as long as we need to answer and follow up. If you open an issue on GitHub, it is public and GitHub's privacy statement applies.",
        ],
      },
      {
        id: "rights",
        title: "Your choices and rights",
        blocks: [
          "You can see, change or delete your xDev account in the app. You can also ask us for a copy of the data we hold about you, or ask us to correct or delete it, by writing to [duy@xdev.asia](mailto:duy@xdev.asia).",
        ],
      },
      {
        id: "children",
        title: "Children",
        blocks: ["Our apps are for adults: developer tools, Hungi and xEdge. They are not directed at children, and we do not knowingly collect data from children under 13."],
      },
      {
        id: "changes",
        title: "Changes and contact",
        blocks: [
          "We post any change to this policy on this page with a new effective date.",
          "Questions about your data: [duy@xdev.asia](mailto:duy@xdev.asia).",
          "This policy is written in English and Vietnamese. If the two versions differ, the English version applies.",
        ],
      },
    ],
  },

  support: {
    title: "Support",
    stamp: "Help with xDev apps",
    summary: "The fastest way to reach us is a GitHub issue in the app's repository. Tell us your system version and the app version.",
    sections: [
      {
        id: "contact",
        title: "Get help",
        blocks: [
          {
            list: [
              "Hungi: [duy@xdev.asia](mailto:duy@xdev.asia). To delete your account, see [Delete your Hungi account](/delete-account/).",
              "xEdge: [duy@xdev.asia](mailto:duy@xdev.asia?subject=xEdge). Your chats and documents stay on your phone: delete them in the app, or delete the app to remove everything.",
              "xDev UI: [open an issue](https://github.com/xdev-asia/xdev-ui/issues)",
              "Your account or your data: [duy@xdev.asia](mailto:duy@xdev.asia)",
            ],
          },
          "Please include your operating system version and the app version (in the app's About window).",
        ],
      },
      {
        id: "legal",
        title: "Terms and privacy",
        blocks: ["The [Terms of Use](/terms/) and the [Privacy Policy](/privacy/) apply to every xDev app."],
      },
    ],
  },

  "delete-account": {
    title: "Delete your Hungi account",
    stamp: `Hungi by xDev · ${UPDATED}`,
    summary: "You can delete your Hungi account and all your learning data at any time, in the app or by email.",
    sections: [
      {
        id: "in-app",
        title: "Option 1: in the app",
        blocks: [{ list: ["Open Hungi and sign in.", "Go to **Tôi → Cài đặt → Xoá tài khoản (Me → Settings → Delete account)** and confirm. The account and its data are deleted at once."] }],
      },
      {
        id: "by-email",
        title: "Option 2: without the app",
        blocks: [
          "Email [duy@xdev.asia](mailto:duy@xdev.asia?subject=Delete%20my%20Hungi%20account) with the subject \"Delete my Hungi account\", from the email address you sign in with (Apple or Google). We confirm and delete it within 30 days.",
        ],
      },
      {
        id: "what",
        title: "What is deleted",
        blocks: [
          {
            list: [
              "Account: user ID, email, display name.",
              "Learning: form of address, goal, test results, progress, vocabulary, points, badges, AI conversations.",
              "Subscription: transaction ID, plan, expiry date.",
            ],
          },
          "We keep no copy after deletion, except the server's automatic backups, which are overwritten within 14 days.",
        ],
      },
      {
        id: "subscription",
        title: "Your subscription",
        blocks: ["Deleting the account does not cancel a Hungi Plus subscription on the App Store. Cancel it in iPhone Settings → your name → Subscriptions."],
      },
    ],
  },

  notFound: { title: "Page not found", body: "There is nothing at this address.", home: "Go to the home page" },
  brand: {
    eyebrow: "xdev.asia / brand",
    title: "Brand",
    lede: "The xDev logo is two folded blades that cross into an x. The blue blade is you. The orange blade is the agent. Where they meet, the mark lights up.",
    logoTitle: "Logo",
    versions: {
      icon: { name: "Icon", body: "The main form: a dark ground, blades lit from above, a bright core. Use it from 48 px up." },
      blue: { name: "Blue icon", body: "A second form, for the parent brand only, where a dark icon does not fit." },
      lit: { name: "Lit mark", body: "The mark without a ground, for dark surfaces." },
      flat: { name: "Flat mark", body: "For light surfaces, print and one colour. Your blade takes the text colour." },
      tile: { name: "Small tile", body: "Flat, for 16 to 32 px: favicons and small avatars." },
    },
    download: "Download SVG",
    systemsTitle: "Systems",
    systemsIntro: "Every xDev system keeps your blade in the same place. Only the agent side changes. No system has a colour of its own.",
    systems: {
      xdev: { body: "The parent mark: xDev as a whole, and every app that has no mark of its own.", shape: "The orange blade: the agent crosses your line." },
      ui: { body: "Design tokens and React components shared by every xDev interface.", shape: "Four squares in four tones, like a row of tokens." },
    },
    colourTitle: "Colour",
    colours: {
      blue: { name: "xDev blue", use: "Your blade in the flat mark, and the accent of the interface." },
      orange: { name: "Agent orange", use: "The agent side of every mark. Used nowhere else." },
      you: { name: "Your blade, lit", use: "Light at the top, darker below the fold." },
      agent: { name: "Agent blade, lit", use: "The same fold, in orange." },
      ground: { name: "Icon ground", use: "Dark, with a blue glow on your side and an orange glow on the agent's side." },
      core: { name: "Core", use: "Where the blades overlap. The brightest point of the mark." },
    },
    typeTitle: "Type",
    type: [
      "The name is set in **Be Vietnam Pro 800**. The name of a system follows in weight 500, one step lighter in colour: **xDev** UI.",
    ],
    rulesTitle: "Rules",
    rules: [
      "Keep clear space around the mark of at least the width of one blade.",
      "Do not recolour the agent side. It is always #ff7a3d.",
      "Do not swap the blades. You are on the left.",
      "Do not show an agent shape without your blade.",
      "Do not stretch or rotate the icon, or add other effects to it.",
    ],
    filesTitle: "Files",
    files: [
      "Each picture on this page links to its SVG file. Use these files; do not redraw the mark.",
      "The full set, with the app icons for iOS and Android, is in the design system: [xdev-ui/assets/brand](https://github.com/xdev-asia/xdev-ui/tree/main/assets/brand).",
    ],
  },
  footer: {
    lede: "AI tools, apps and teaching by Duy Tran.",
    appsTitle: "Apps",
    xdevTitle: "xDev",
    contactTitle: "Contact",
    trademarks: "Product names and logos are trademarks of their owners.",
  },
};
