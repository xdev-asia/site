import type { Content } from "./types";

const UPDATED = "Effective 24 December 2026";

export const en: Content = {
  meta: {
    home: { title: "Duy Tran: solution architect and app builder", description: "Duy Tran designs healthcare and insurance platforms and, through xDev, builds apps such as xEdge, an AI assistant that runs on the device, and Hungi, a language learning assistant." },
    apps: { title: "Apps · xDev", description: "The apps and developer tools from xDev: xEdge, Hungi, xDev UI and ML nhìn là hiểu." },
    xedge: {
      title: "xEdge: an AI assistant that runs on your device · xDev",
      description: "xEdge uses the Apple model built into your iPhone or iPad: ask about your documents, summarise recordings, scan papers, translate. No chat model to download. No account needed.",
      image: "/assets/apps/xedge/share.jpg",
      imageSize: [1024, 500],
    },
    "xedge-model": {
      title: "xEdge E2B v1: Gemma 4 tuned for on-device tool calls · xDev",
      description: "A fine-tune of Google's Gemma 4 E2B, made for xEdge 1.x, that calls the app's tools from Vietnamese requests: results on 61 test requests, how it was trained on a MacBook, and what is not done yet.",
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
    roadmap: {
      title: "Self-study roadmap: LLM, RAG and agents · xDev",
      description: "A 12-week roadmap built only from free courses: LLMs, embeddings, RAG, agents, MCP, security, evaluation and observability. Every week has a lab and a clear finish line.",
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
    research: "AI Research",
    seeRoadmap: "See the roadmap",
    home: "xDev home",
    theme: "Switch between light and dark theme",
    footer: "Site",
  },
  home: {
    title: "Duy Tran, solution architect and app builder",
    lead: "10+ years building software products. I design healthcare and insurance platforms, and through xDev I build AI tools and apps and share what I learn.",
    proof: "Building Hungi, a language learning assistant for iOS and Android.",
    apps: {
      title: "Apps from xDev.",
      more: "For learners and for developers.",
      toolsTitle: "For developers",
      items: {
        xedge: {
          label: "xEdge",
          title: "xEdge runs an AI assistant on your iPhone and iPad",
          body: "Ask about your documents, summarise recordings, scan papers and translate, with the Apple model built into your iPhone or iPad. There is no chat model to download and no account.",
          status: "On the App Store",
          cta: "See xEdge",
        },
        sayitok: {
          label: "Hungi",
          alt: "Morning at a small café by the sea in Phú Quốc: a woman in her fifties says an English sentence to her phone, and Hungi the puppy sits on the table with a paw behind his ear, listening.",
          status: "On the App Store",
          cta: "See Hungi",
          title: "Hungi teaches you to speak, listen, read and write",
          body: "A language learning assistant for Vietnamese learners: Hungi the puppy hears each sentence you say and scores it at once. Every lesson goes speak, listen, read, write. English from zero to C2, and the first Japanese lessons. Free on the App Store for iPhone and iPad; the Android version is in testing on Google Play.",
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
      body: "My articles are in Vietnamese. I also share what I learn as Học cùng Duy on Facebook.",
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
    lead: "Ask about your documents and photos, summarise recordings, scan papers and translate. xEdge uses the Apple model built into your iPhone or iPad, so there is no chat model to download.",
    chips: ["Runs on the device", "Uses Apple's built-in model", "No account needed"],
    heroAlt: "The Today screen: two to-dos from a recording that need a look, four buttons (Record & summarize, Scan documents, Translate, Ask about a photo), and the day's list with a to-do and the amount spent.",
    get: {
      ios: "Download on the App Store",
      iosNoLink: "On the App Store — search xEdge",
      note: "xEdge is on the App Store for iPhone and iPad.",
    },
    local: {
      title: "The AI is already on your device.",
      body: "xEdge uses the model that comes with Apple Intelligence. Once the model and the speech files for your language are on your device, these four work without an Internet connection.",
      items: [
        { title: "Chat", body: "Ask a question and the answer is written on your device." },
        { title: "Documents", body: "Add a PDF, Word, text or CSV file and ask about it. The answer names its source." },
        { title: "Photos", body: "Read the text in a photo. On iOS 27 or later, ask about the photo too." },
        { title: "Recordings", body: "Turn a recording into text and a summary." },
      ],
    },
    screens: {
      title: "Inside the app.",
      note: "Real screenshots of version 2.1, with sample data. Earlier versions look different.",
      items: [
        { key: "ask", caption: "Ask, and open the source of the answer.", alt: "The Ask screen: the question \"How much is the apartment deposit?\", the answer $1,900, and under it the document it came from, Apartment lease." },
        { key: "library", caption: "Recordings, scans, receipts and to-dos in one place.", alt: "The Library screen: a recording with two to-dos, a café receipt, a to-do and a scanned lease, each with its time and labels." },
        { key: "find", caption: "Every tool in one list.", alt: "The Find screen: a list of tools such as Scan documents, PDF, Receipt to expense, Scan code, Text in photos and Translate, each marked as working on every device or partly needing Apple AI." },
      ],
    },
    tools: {
      title: "Tools for everyday jobs.",
      body: "Each of these is a part of the app.",
      model: "An earlier experiment: a Gemma 4 model tuned for xEdge 1.x",
      items: [
        { title: "Recordings", body: "Record a meeting or a lecture, get the text and a summary." },
        { title: "Scan and PDF", body: "Turn paper into a searchable PDF; merge, split, compress and sign." },
        { title: "Receipts and trackers", body: "Snap a receipt to log the expense. Keep lists and habits too." },
        { title: "Text in photos", body: "Copy text from a photo, add an event to the calendar, or save a business card as a contact." },
        { title: "Translate and interpret", body: "Translate text, photos and signs, or talk in two languages." },
        { title: "Writing", body: "Summarise a text, or rewrite it to be shorter or more polite." },
        { title: "Reports", body: "Write a report from the documents you choose." },
        { title: "Photo cleanup", body: "Find duplicate and blurry photos. You choose what to delete, and iOS asks you to confirm." },
        { title: "Siri, widgets and sharing", body: "Start a tool with Siri or a widget, or share a file to xEdge from another app." },
      ],
    },
    optional: {
      title: "Connections you turn on yourself.",
      body: "xEdge uses these only when you choose to.",
      items: [
        { title: "Your cloud accounts", body: "Pick files and emails from Google Drive, Gmail, OneDrive, Outlook or Dropbox. They download straight to your device." },
        { title: "Web pages", body: "Give xEdge a link, and it downloads that page to read it." },
        { title: "Voice packs", body: "Extra files for transcribing and for telling speakers apart, downloaded once." },
        { title: "Backup", body: "An encrypted backup in your own iCloud Drive, with a password you choose. Part of the No ads plan." },
      ],
    },
    privacy: {
      title: "Private by design.",
      body: "Your chats, documents, photos and recordings are processed on your device. xDev does not receive them.",
      points: [
        "No account needed.",
        "The app sends usage statistics and crash reports to Google Firebase. You can turn them off in Settings.",
        "The free plan shows ads from Google AdMob. Your chats, documents, photos and recordings are not used for them.",
      ],
      policy: "Privacy Policy for xEdge",
      support: "Support",
    },
    plans: {
      title: "Free, or No ads.",
      body: "Chat has no daily limit on any plan.",
      plans: [
        { name: "Free", kind: "Every AI feature", lines: ["Banner ads, and an occasional full-screen ad after a task", "3 reports a day", "Recordings up to 30 minutes each", "1 connected cloud account"] },
        { name: "No ads", kind: "Monthly subscription", lines: ["No ads", "No limit on reports and cloud accounts", "Recordings up to 3 hours each", "Backup and app lock"] },
        { name: "No ads for life", kind: "One-time purchase", lines: ["Everything in No ads", "Does not renew"] },
      ],
      note: "Prices vary by region, so they are not listed here. The App Store shows the price before you buy. Limits may change.",
    },
    requirements: {
      title: "What you need.",
      items: [
        { term: "Device", value: "iPhone 15 Pro or later, iPad with M1 or later, or iPad mini (A17 Pro), on iOS 17 or later." },
        { term: "Chat, summaries and rewriting", value: "iOS 26 or later, with Apple Intelligence turned on and in a language it supports." },
        { term: "Questions about a photo", value: "iOS 27 or later, with Apple Intelligence turned on." },
        { term: "Without Apple Intelligence", value: "Scanning, PDF, text from photos, trackers and photo cleanup still work." },
      ],
    },
    contact: {
      title: "Get xEdge.",
      body: "Questions and feedback: [asia.xdev@gmail.com](mailto:asia.xdev@gmail.com?subject=xEdge).",
    },
  },

  xedgeModel: {
    kicker: "xEdge 1.x · experimental model",
    title: "A Gemma 4 model tuned to use the tools of xEdge 1.x",
    lead: "xEdge 1.x runs Google's Gemma 4 E2B on the phone. This is a fine-tuned version made for it, which picks the right tool for a Vietnamese request on the first try, without the slow thinking mode. It is an experiment, and the files are public. xEdge 2.0 and later use the Apple model built into iPhone and iPad, and do not load this one.",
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
        { title: "A file for phones", body: "The adapter is merged into the model and converted to a 3.12 GB .litertlm file with 4-bit weights, the format xEdge 1.x loads." },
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
        "The file has not been run inside xEdge 1.x on a phone.",
        "xEdge 1.x uses Google's released Gemma 4 models by default, not this one.",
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
          "These terms are an agreement between you and xDev (\"we\"). They cover every app, website and online service that we publish and that links to this page: the xDev account, the Hungi, xEdge, Hungi Words and Hungi Kanji apps and this website. Together we call them \"the apps\".",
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
          "The apps listed on this site are free to use. Two have optional paid plans, described in their sections below: Hungi Plus, and xEdge No ads. If we offer another paid plan or purchase, you will see the price and what it includes before you pay, and the terms shown at that point apply to the purchase.",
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
          "xEdge is xDev's AI assistant that runs on your iPhone or iPad. It is free to use and needs no account.",
          "**Free plan.** The free plan includes every AI feature. It shows ads: banners on the home screen and on list screens, an occasional full-screen ad after a task, report or image is finished, and rewarded ads that you can choose to watch. It has limits, such as the number of reports a day, the length of a recording and the number of connected cloud accounts; these limits may change.",
          "**No ads plan.** You can buy it as an auto-renewing monthly subscription or as a one-time purchase. It removes the ads, raises the limits and adds creating backups and app lock. You buy it through the App Store, and you see the price there before you pay. Billing and refunds follow Apple's rules. The subscription renews until you cancel it in your App Store account settings. If you bought Plus or Pro earlier, xEdge treats it as the No ads plan while the App Store shows that you own it.",
          "**AI models.** xEdge uses the Apple model built into your device. It needs iOS 26 or later, with Apple Intelligence turned on, in a language it supports. The voice packs you can download from Hugging Face keep their own licences.",
          "**Content made with AI.** Answers, summaries, translations, transcripts, reports and images can be made by AI. They can be wrong, incomplete or out of date. Check important information. xEdge is not professional advice, such as medical, legal or financial advice.",
          "**Actions you ask for.** When you ask, the assistant can add notes, tasks, reminders and calendar events. By default, it asks you before an action outside the app, such as a calendar event or an email.",
          "**Connected services.** Google Drive, Gmail, Microsoft 365 and Dropbox are covered by their own terms (see [Other companies' tools and services](#third-party)).",
          "**Version 1.x and the Android test version.** These versions download open AI models (such as Google's Gemma) from Hugging Face; each model keeps its own licence, named in the app. They can also use Agent Skills (from GitHub) and MCP servers made by others. Add only those you trust: their text and tool results go to the AI model and can steer its answers. xEdge only reads the text of a skill; it never runs code from it. On Android, purchases go through Google Play and follow its rules.",
          "Apple's standard licence ([EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/)) also applies to the iPhone and iPad version.",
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
      "We do not sell data. Our developer tools work on your device, with no advertising and no analytics. Hungi stores your account and learning progress on our server, uses Firebase statistics and crash reports (you can turn them off in the app), and its free version has ads; the Hungi section below lists each one. xEdge runs its AI on your device and keeps your chats, documents and recordings there; it uses Firebase statistics and crash reports (you can turn them off in the app), and its free plan has ads. Hungi Words and Hungi Kanji keep your game progress on your phone, have no account and no analytics, and show ads.",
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
              "No advertising, advertising identifiers or analytics, except in Hungi, xEdge, Hungi Words and Hungi Kanji (see their sections).",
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
        title: "xEdge (iPhone, iPad)",
        blocks: [
          "This section covers xEdge 2.0 and later on iPhone and iPad. xEdge answers with the Apple model built into your device, so there is no chat model to download and no xEdge account. Your chats, documents, photos and recordings are processed on your device; xDev does not receive them. For xEdge 1.x and the Android test version, see [xEdge 1.x](#xedge-1).",
          "**What stays in the app on your device**",
          {
            list: [
              "**Your content:** chats, notes, to-dos, reminders, trackers, reports, the text of documents and emails you add, scans and images you save, recordings and their transcripts, saved places, and what you let the assistant remember.",
              "**Recordings:** xEdge records only when you start a recording, and an active recording goes on with the screen locked until you stop it. Turning speech into text, telling speakers apart and summarising happen on your device. The audio stays in the app until you delete it; you can delete the audio and keep the text. xEdge does not record phone calls. Voice questions in chat are turned into text and the audio is then deleted.",
              "**Spotlight:** so you can find saved items from the Home Screen, xEdge gives iOS their title and the first line of their summary, for its search index on your device. Items recognised as identity documents and codes you scan are left out. Turning on App lock removes these entries.",
              "**Deleting:** deleting a chat, document or recording removes it from the app. Deleting the app removes the content it keeps on the device. Backups, files you exported, and anything you saved to Photos, Calendar or Contacts stay where they are until you delete them there.",
              "**Device backups:** if you back up your device to iCloud or a computer, that backup can include xEdge's data, including the sign-in tokens of accounts you connected. xEdge marks saved recording audio and voice packs to be left out.",
            ],
          },
          "**Permissions** are asked when you use the feature that needs them: microphone, speech recognition, camera, photos (Photo cleanup looks through your library on the device), calendar, contacts (to save a contact you confirm), notifications and Face ID. The tracking prompt is separate: on the free plan it appears when you first open the app.",
          "**xEdge backup (optional).** With the No ads plan you can back up to your own iCloud Drive, or to a file you save where you like. Restoring is free. The backup is encrypted on your device with a password you choose, and xDev does not receive it. It contains chats, notes, to-dos, reminders, trackers, the assistant's memory and schedules, and a few settings, including saved home and work addresses. It does not contain recordings, scans, documents, reports, photos, account sign-ins or purchases. The password is kept in this device's Keychain only while automatic backup is on; turning automatic backup off removes it. Without the password the backup cannot be opened. The file stays in the xEdge folder of your iCloud Drive until you delete it; Apple stores it under its own policy.",
          "**xEdge goes online for these:**",
          {
            list: [
              "**Voice packs, only if you download them:** the Whisper speech-to-text and speaker-separation files come from Hugging Face. Speech and translation language packs come from Apple. None of your content is sent.",
              "**Accounts you connect, off until you do:** Google Drive and Gmail, Microsoft 365 (OneDrive, Outlook) and Dropbox. You sign in on the provider's own page. xEdge lists and searches your files or emails and downloads the ones you pick straight to your device; it does not change or delete anything in these accounts. Words you search for there go to that provider. Sign-in tokens stay in the app's storage and are not sent to us. Signing out in xEdge removes the token from your device; to withdraw the permission itself, remove xEdge in your account settings with that provider.",
              "**Web pages you ask for:** when you give the writing tool a link, or turn on Read web pages for the assistant (off by default) and give it a link, xEdge downloads that page straight from its website. The site sees the request and your IP address, as with any browser; xEdge sends no cookies or account data with it.",
              "**Exchange rates:** when you ask to convert money, xEdge downloads the day's rate table from Frankfurter (api.frankfurter.dev). The amount and currencies you asked about are not sent.",
              "**App settings and updates:** when you open or return to the app, it may download two small settings files from xdev.asia and ask the App Store for the latest version, sending only your region's country code. xdev.asia is hosted on GitHub Pages, so GitHub receives your IP address.",
              "**Maps, calls and messages you ask for:** xEdge opens Google Maps or Apple Maps with the place, or Phone, Messages or Mail with the details filled in. The app that opens handles them under its own policy.",
              "**Create image:** this opens Apple's Image Playground. Apple, and any other provider whose style you choose there, handles your description under its own policy.",
              "**Ads, on the free plan only:** Google AdMob shows banner ads on the Today screen (the home screen in 2.0) and list screens, an occasional full-screen ad after a task, report or image is finished, and rewarded ads that you choose to watch. There are no ads inside a chat. To show ads, limit how often they appear and prevent fraud, AdMob receives device identifiers (such as the advertising ID, if you allow tracking), an approximate location from your IP address and your interactions with ads, under [Google's policy](https://policies.google.com/technologies/partner-sites). Ads are personalised only if you allow it: in the tracking prompt (change it in Settings → Privacy & Security → Tracking) and, where the law requires one, in Google's consent message. Otherwise xEdge asks for non-personalised ads, or shows none where consent is required. Your chats, documents, photos and recordings are not used for advertising. On the No ads plan xEdge loads no ads and does not start the ad software.",
              "**Purchases:** the No ads plan, monthly or one-time, is bought through the App Store. Apple handles the payment under its own policy. xEdge checks your purchase with the App Store on your device; xDev receives no payment details. The statistics below count when a purchase is started or completed, and which product it was.",
            ],
          },
          "**Google user data.** xEdge uses data from Google APIs only to show you your files and emails and to answer your questions on your device. It does not use this data for ads, does not sell it or pass it to others, and does not use it to train AI models. xEdge's use and transfer of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.",
          "**Statistics, performance and crash reports.** Firebase (Google) receives:",
          {
            list: [
              "usage statistics: screens opened, features used, the speed and error codes of the AI and speech models, purchases as described above, your device's memory range and the app language;",
              "performance timings (Firebase Performance Monitoring), such as how long the app takes to open. In versions before 2.1 these timings also include the address of network requests the app makes, without the part after \"?\". That can be the address of a web page you asked xEdge to read, the ID of a file or email in an account you connected, or words you searched for in OneDrive. Version 2.1 and later turn this off;",
              "crash reports with technical details of the error and the device (Firebase Crashlytics).",
            ],
          },
          "xEdge does not put the content of your chats, documents, notes, photos or recordings in these statistics, and sends no name, email address or account ID. Firebase gives the app install its own random ID, and Google works out a general location from the IP address. We do not use this data for ads or to track you. It is on by default; turn it off any time in Settings → Network and privacy → Send anonymous usage stats and Send anonymous crash reports.",
        ],
      },
      {
        id: "xedge-1",
        title: "xEdge 1.x (iPhone, iPad, Android)",
        blocks: [
          "This section covers xEdge 1.x on iPhone and iPad, and the Android test version. On iPhone and iPad, version 2.0 and later are described in [xEdge (iPhone, iPad)](#xedge).",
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
          "**Statistics, performance and crash reports (iOS, Android).** Firebase (Google) receives anonymous usage statistics (screens opened, features used, which built-in model you use, and the model's load time, speed and error codes, plus the device's RAM range and app language), performance timings (Firebase Performance Monitoring) and crash reports with technical details of the error and the device (Firebase Crashlytics). On iPhone and iPad, the performance timings can also include the address of network requests the app makes, without the part after \"?\": for example a web page you asked xEdge to read, the ID of a file or email in an account you connected, or words you searched for in OneDrive. xEdge does not put your chats, prompts, documents, notes or photos in this data, and sends no name, email or account ID. Firebase identifies the app install with its own random ID; this data is not linked to you, not used for ads and not used to track you. Advertising identifiers are used only for the ads on the free plan, described above. This is on by default; turn it off any time in the app: Settings → Privacy → Send anonymous usage stats and Send anonymous crash reports.",
          "**App settings.** The Android app downloads its settings from Firebase Remote Config, at most every 12 hours.",
        ],
      },
      {
        id: "hungi-words",
        title: "Hungi Words (iOS)",
        blocks: [
          "Hungi Words is a vocabulary game for English, Japanese and Chinese. It needs no account, and you can play it without an Internet connection. xDev has no server for it and receives none of your data.",
          {
            list: [
              "**Only on your phone:** the levels you finished, your points, stars and hints, the words you met and when to review them, the stories you read and your days in a row. Deleting the app deletes them.",
              "**Pronunciation** uses the voice built into your phone.",
              "**The microphone** is used only in Say it aloud (iOS 26 or later), after you allow it and tap the microphone button. Apple's speech recognition hears the word you say on the iPhone itself. The game does not save your voice and does not send it anywhere. If the iPhone does not have the speech model for that language yet, it downloads it from Apple after you tap Download. You can turn the microphone off at any time in Settings; the rest of the game works as before.",
              "**Ads:** Google AdMob shows full-screen ads between some levels and after some listening rounds, speaking rounds or stories, and rewarded ads that you choose to watch for a hint or a heart, to open a story early, or to keep your days in a row. To show ads, limit how often they appear, measure them and prevent fraud, AdMob receives device identifiers (such as the advertising ID), an approximate location from your IP address, how you interact with the ads, and technical data about the ad software such as its speed and crashes, under [Google's policy](https://policies.google.com/technologies/partner-sites). Ads are personalised only if you allow it: in the iPhone tracking prompt (change it in Settings → Privacy & Security → Tracking) and, where the law requires it, in Google's consent form; otherwise the game asks only for non-personalised ads.",
            ],
          },
          "The game has no analytics of its own and no in-app purchases.",
        ],
      },
      {
        id: "hungi-kanji",
        title: "Hungi Kanji (iOS)",
        blocks: [
          "Hungi Kanji is a puzzle game with Japanese and Chinese words. It needs no account, and you can play it without an Internet connection. xDev has no server for it and receives none of your data.",
          {
            list: [
              "**Only on your phone:** the levels you finished, the board you are playing, your stars, hints and settings. Deleting the app deletes them.",
              "**Pronunciation** uses the voice built into your phone.",
              "**Ads:** Google AdMob shows full-screen ads between some levels, and rewarded ads that you choose to watch for a hint. To show ads, limit how often they appear, measure them and prevent fraud, AdMob receives device identifiers (such as the advertising ID), an approximate location from your IP address, how you interact with the ads, and technical data about the ad software such as its speed and crashes, under [Google's policy](https://policies.google.com/technologies/partner-sites). Ads are personalised only if you allow it: in the iPhone tracking prompt (change it in Settings → Privacy & Security → Tracking) and, where the law requires it, in Google's consent form; otherwise the game asks only for non-personalised ads.",
            ],
          },
          "The game has no analytics of its own and no in-app purchases.",
        ],
      },
      {
        id: "websites",
        title: "This website",
        blocks: [
          "Apart from the ads and statistics on one page, described next, xdev.asia sets no cookies and runs no analytics. It is hosted on GitHub Pages; like any web host, GitHub receives your IP address when your browser loads a page, under [GitHub's privacy statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).",
          "**Ads on one page.** The [self-study roadmap for LLM, RAG and agents](/ai-research/lo-trinh-llm-rag-agent/) loads Google AdSense. On that page Google and its partners receive your IP address and use cookies to show and measure ads, including ads based on your earlier visits to this and other websites. You can turn off personalised ads in [Google's Ads Settings](https://www.google.com/settings/ads), and Google explains [how it uses information from sites that use its services](https://policies.google.com/technologies/partner-sites). No other page on xdev.asia loads ads.",
          "**Statistics on the same page.** The roadmap also loads Firebase (Google): Google Analytics counts page views and how visitors use the page, and Firebase Performance Monitoring measures how fast it loads. Google receives your IP address, your browser and device type and what you do on the page; Google Analytics sets its own cookies and Firebase keeps a random ID in your browser. Google signals and ad personalisation are turned off for these statistics, and the lab tasks you tick stay in your browser and are not sent. If your browser sends Global Privacy Control or Do Not Track, the page does not load Firebase. Google explains [how it uses information from sites that use its services](https://policies.google.com/technologies/partner-sites). No other page on xdev.asia loads statistics.",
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
        blocks: ["Our apps are for adults: developer tools, Hungi, xEdge, Hungi Words and Hungi Kanji. They are not directed at children, and we do not knowingly collect data from children under 13."],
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
              "xEdge: [duy@xdev.asia](mailto:duy@xdev.asia?subject=xEdge). Your chats, documents and recordings stay on your device: delete them in the app. Deleting the app removes what it keeps on the device, but not backups, files you exported, or items you saved to Photos, Calendar or Contacts.",
              "Hungi Words: [duy@xdev.asia](mailto:duy@xdev.asia?subject=Hungi%20Words). Your progress stays on your phone: delete the app to remove it.",
              "Hungi Kanji: [duy@xdev.asia](mailto:duy@xdev.asia?subject=Hungi%20Kanji). Your progress stays on your phone: delete the app to remove it.",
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

  roadmap: {
    kicker: "AI Research",
    title: "Self-study roadmap: LLM, RAG and agents",
    stamp: "12 weeks · free courses · updated 8 December 2026",
    summary:
      "A self-study path from how an LLM runs to a RAG app with an agent, evaluation and observability. Every week has free courses, a lab you build yourself, and one test that tells you the week is done.",
    how: {
      title: "How to use it",
      points: [
        "**Time:** about 7–10 hours a week, or 1–2 hours a day on 5 days. This is an estimate, not a measurement.",
        "**Each week:** take the courses, build the lab, then check yourself against **Done when**. Do not move on until it holds.",
        "**What you need first:** Python, Docker, calling an HTTP API, Git. Week 0 lets you check.",
        "**Tools:** open source, running on your own machine. A GPU is not required: small models are enough to learn with.",
        "**No framework lock-in:** write the loop yourself first, then use a library if you want one.",
        "**Lesson by lesson:** under each course is the list of lessons to take that week, each with its own link. The **Builds on** line says what the week takes from earlier weeks.",
        "**Videos:** I am making a video series that follows this roadmap on [Học cùng Duy on Facebook](https://www.facebook.com/duydev/). When a week has a video, its link is in that week.",
        "The checkboxes are kept in this browser and sent nowhere. They are lost if you change device or clear the browser's data, so copy what matters into your own notes.",
      ],
    },
    overview: {
      title: "The 12 weeks as a map",
      lede: "Read it from the top down. Select a week to open its courses, its lab and its done-test. Select a course to go to the course's own page.",
      heads: ["Courses", "Week", "Result"],
      legend: { required: "Core course", done: "Lab done" },
      phases: [
        { title: "Foundations", weeks: ["week-0", "week-1", "week-2"] },
        { title: "RAG", weeks: ["week-3", "week-4"] },
        { title: "Agents", weeks: ["week-5", "week-6", "week-7"] },
        { title: "Safety and measurement", weeks: ["week-8", "week-9"] },
        { title: "Going further and the final project", weeks: ["week-10", "week-11"] },
      ],
    },
    labels: { week: "Week", courses: "Courses", optional: "More, if you have time", lab: "Lab", done: "Done when", none: "No course of its own: use the links in the lab.", progress: "{done} of {total} lab tasks done", reset: "Clear checks", mapLab: "{total} lab tasks", mapCount: "Lab {done}/{total}", close: "Close", from: "Builds on", prev: "Previous week", next: "Next week", video: "This week's video", lessons: "{n} lessons this week", lessonsPlain: "Coursera has no public link per lesson: open the course and follow this order." },
    weeks: [
      {
        id: "week-0",
        week: "0",
        title: "Check your foundations",
        goal: "Make sure you have what the rest needs. If one task is hard, practise that first.",
        courses: [],
        lab: [
          "Run an app with 2 services using Docker Compose.",
          "Call an API with curl, sending and reading JSON.",
          "Write a Python script that calls an HTTP API and handles errors.",
          "Create a Git branch, commit, and open a pull request.",
        ],
        output: "Ready to start",
        done: "You can do all 4 tasks without looking up each step.",
      },
      {
        id: "week-1",
        week: "1",
        title: "LLMs, prompts and inference",
        goal: "Understand how an LLM produces text, write prompts on purpose, and know the numbers that matter when you run a model.",
        from: "Python and the HTTP API calls you checked in [week 0](#week-0).",
        courses: ["intro-llm", "hf-llm", "prompt-eng", "vllm"],
        optional: ["serving"],
        lab: [
          "Run [Ollama](https://ollama.com) with a small model on your machine.",
          "Call [Ollama's OpenAI-compatible API](https://docs.ollama.com/api/openai-compatibility). Change temperature and max tokens, and note the difference.",
          "Compare 3 ways to write a prompt for the same task.",
          "Write a command-line chat app that keeps the conversation history.",
        ],
        output: "A CLI chat on a local model",
        done: "You can explain 10 terms: token, context window, temperature, embedding, KV cache, batching, quantization, TTFT, hallucination, system prompt.",
      },
      {
        id: "week-2",
        week: "2",
        title: "Embeddings and vector databases",
        goal: "Turn text into vectors and search by meaning, not only by keyword.",
        from: "Ollama from [week 1](#week-1): it can also run an embedding model on your machine.",
        courses: ["vector-db"],
        lab: [
          "Embed 100 passages with a model that runs on your machine.",
          "Store them in [pgvector](https://github.com/pgvector/pgvector) or [Qdrant](https://qdrant.tech/documentation/).",
          "Find the 5 nearest passages for a question.",
          "Compare the results with cosine and dot product.",
        ],
        output: "A semantic search script",
        done: "Your semantic search script runs on your own data.",
      },
      {
        id: "week-3",
        week: "3",
        title: "RAG",
        goal: "Join search to an LLM to answer from your documents, with sources.",
        from: "the vector index from [week 2](#week-2) to find passages, and the model from [week 1](#week-1) to write the answer.",
        courses: ["zoomcamp"],
        lab: [
          "Split your documents into chunks of 2 sizes, then compare the answers.",
          "Answer with citations: which chunk, which document.",
          "Answer “I don't know” when nothing relevant is found.",
        ],
        output: "Q&A with sources",
        done: "The app answers with sources, and says “I don't know” when the documents hold no answer.",
      },
      {
        id: "week-4",
        week: "4",
        title: "Retrieval evaluation and RAG in your language",
        goal: "Measure retrieval with numbers, then improve it for a language other than English (Vietnamese, here).",
        from: "the question-answering app from [week 3](#week-3): this week measures its retrieval.",
        courses: ["zoomcamp"],
        lab: [
          "Build a golden set of at least 30 questions, each with its right chunk.",
          "Measure hit rate@5 and MRR.",
          "Compare hybrid search (BM25 + vector) with vector search alone.",
          "Try an embedding model that supports your language, and measure again.",
        ],
        output: "A before-and-after table",
        done: "You have a table of figures before and after each change, on the same questions.",
      },
      {
        id: "week-5",
        week: "5",
        title: "Agent design patterns",
        goal: "See that an agent is a loop: the model picks a tool, calls it, reads the result, then decides the next step.",
        from: "the RAG search from [week 3](#week-3), as one of the agent's tools.",
        courses: ["agents-beginners", "agentic-ng"],
        lab: [
          "Write the agent loop yourself, with no framework.",
          "Give the agent 2–3 tools, for example the RAG search from [week 3](#week-3), a calculator, one API.",
          "Set a step limit so the agent cannot run forever.",
          "Log every step: which tool the model called, with what arguments, and what came back.",
        ],
        output: "Your own agent, with logs",
        done: "The agent picks the right tool for 5 test questions, and the logs let you replay each step.",
      },
      {
        id: "week-6",
        week: "6",
        title: "MCP",
        goal: "Offer your tools to any client that speaks the Model Context Protocol, instead of wiring them into each app.",
        from: "the agent's tools from [week 5](#week-5): put 2 of them in the server.",
        courses: ["mcp-dlai", "anthropic-academy"],
        optional: ["hf-mcp"],
        lab: [
          "Read [the MCP architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture) and the [tools part of the specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) at [modelcontextprotocol.io](https://modelcontextprotocol.io).",
          "Write an MCP server with 2 tools using an official SDK, following [Build an MCP server](https://modelcontextprotocol.io/docs/2026-07-28/develop/build-server).",
          "Connect the server to an existing MCP client. Try it first with the [MCP Inspector](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector).",
          "Add authentication when the server runs over HTTP.",
        ],
        output: "Your own MCP server",
        done: "An existing MCP client can call the tools in your server.",
      },
      {
        id: "week-7",
        week: "7",
        title: "Queues and long-running tasks",
        goal: "Move slow work out of the request, so users do not wait and failed work runs again.",
        from: "the agent from [week 5](#week-5), run as a long task in a worker.",
        courses: ["celery"],
        lab: [
          "Read the lesson [AI Agents in Production](https://github.com/microsoft/ai-agents-for-beginners/tree/main/10-ai-agents-production) in AI Agents for Beginners.",
          "Set up Celery with Redis as the queue.",
          "Set a retry policy and a timeout on the task.",
          "Send a webhook when it finishes, signed with HMAC so the receiver can check it.",
        ],
        output: "A worker for long tasks",
        done: "The request returns at once, a worker does the job, and a failed job runs again.",
      },
      {
        id: "week-8",
        week: "8",
        title: "Security for LLM apps",
        goal: "Know the main risks of an LLM app, and attack your own.",
        from: "the RAG app from [week 3](#week-3) and the agent from [week 5](#week-5), as the targets to attack.",
        courses: ["owasp-llm", "quality-safety"],
        lab: [
          "Write at least 20 prompt-injection cases: direct ones, and ones hidden in RAG documents.",
          "Run all 20 against your app and record the results.",
          "Mask personal data (PII) before it is sent to the model.",
        ],
        output: "Results of 20 attacks",
        done: "You have a table of the 20 cases: which got through, why, and how to block them.",
      },
      {
        id: "week-9",
        week: "9",
        title: "Evaluation and observability",
        goal: "See what the app does and how well, with traces and automatic scores.",
        from: "the golden set from [week 4](#week-4) and the agent's step log from [week 5](#week-5).",
        courses: ["eval-agents", "llmops-testing", "llmops", "otel-genai", "langfuse-otel"],
        lab: [
          "Add OpenTelemetry so every request has a trace.",
          "Self-host [Langfuse](https://langfuse.com) [with Docker Compose](https://langfuse.com/self-hosting/deployment/docker-compose) and send the traces there.",
          "Score the RAG app automatically on the golden set from [week 4](#week-4).",
          "Build a dashboard: tokens, cost, TTFT, evaluation score.",
        ],
        output: "A dashboard with real data",
        done: "The dashboard shows real data from your app.",
      },
      {
        id: "week-10",
        week: "10",
        title: "Multimodal input",
        goal: "Take input that is not only text: images and speech.",
        from: "the RAG app from [week 3](#week-3), with image and speech input added.",
        courses: [],
        lab: [
          "Ask questions about an image with a vision model on your machine.",
          "Turn speech into text with an open-source model such as Whisper.",
          "Let the RAG app from [week 3](#week-3) take a question as speech or as an image.",
        ],
        output: "Image or voice input",
        done: "The app takes at least one kind of input that is not text.",
      },
      {
        id: "week-11",
        week: "11–12",
        title: "Final project",
        goal: "Put it all together in a small product that solves a real problem.",
        from: "RAG ([week 3](#week-3) and [week 4](#week-4)), agents ([week 5](#week-5)), MCP ([week 6](#week-6)), queues ([week 7](#week-7)), security ([week 8](#week-8)), evaluation and tracing ([week 9](#week-9)).",
        courses: [],
        optional: ["berkeley"],
        lab: [
          "Pick a real problem, yours or your team's.",
          "Combine RAG, an agent or MCP, evaluation and tracing.",
          "Write a README: architecture, how to run it, figures, limits.",
          "Present it in 10 minutes.",
        ],
        output: "A repo that runs, with figures",
        done: "Someone else can run the repo from its README and see the evaluation figures and the dashboard.",
      },
    ],
    notes: {
      title: "Notes",
      points: [
        "Links and free terms were checked on 8 December 2026 and can change. Check each course's own page.",
        "DeepLearning.AI lessons ask you to sign in before they open. The videos are free to watch; graded work and certificates may need a paid plan.",
        "Coursera courses: look for the free (audit) option on the course page. Free access usually has no certificate. This course has no public link per lesson, so the roadmap only names its parts.",
        "Which lesson goes in which week, and what each week builds on, is this roadmap's own split, not the courses'.",
        "The hours per week are estimates. Going slower is fine, as long as you do every lab.",
      ],
    },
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
    lede: "AI tools, apps and shared notes by Duy Tran.",
    appsTitle: "Apps",
    xdevTitle: "xDev",
    contactTitle: "Contact",
    trademarks: "Product names and logos are trademarks of their owners.",
  },
};
