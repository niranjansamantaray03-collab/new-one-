document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* =====================================================
     GENERAL ELEMENTS
  ===================================================== */

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  const contactModal = $("#contactModal");
  const serviceModal = $("#serviceModal");
  const progress = $("#pageProgress");
  const languageSelect = $("#languageSelect");

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();


  /* =====================================================
     MULTILINGUAL CONTENT
     English / Hindi / Odia
  ===================================================== */

  const translations = {

    en: {
      navHome: "Home",
      navOdisha: "Odisha",
      navAbout: "About Us",
      navJourney: "Our Journey",
      navServices: "Services",
      navIndustries: "Industries",
      navProcess: "Our Process",
      navFaq: "FAQ",
      connect: "Let's Connect ↗",

      heroEyebrow: "BHUBANESWAR · ODISHA · INDIA",
      heroTitle: "Building what's next.",
      heroEmphasis: "Rooted in possibility.",
      heroDescription: "We bring technology, creativity and engineering together to transform ideas into meaningful possibilities.",
      discoverOdisha: "Discover Odisha ↓",
      heroBeginning: "01 / THE BEGINNING",
      scrollExplore: "SCROLL TO EXPLORE ↓",

      odishaEyebrow: "01 — A PLACE THAT INSPIRES",
      odishaTitle: "Odisha,",
      odishaEmphasis: "in all its glory.",
      odishaDescription: "A land of timeless heritage, vibrant culture and places that inspire generations.",
      bhubaneswar: "Bhubaneswar",
      bhubaneswarDesc: "The Temple City",
      konark: "Konark",
      konarkDesc: "The Sun Temple",
      udayagiri: "Udayagiri",
      udayagiriDesc: "Ancient rock-cut heritage",
      chhenaPoda: "Chhena Poda",
      chhenaPodaDesc: "A taste of Odisha",

      brandTagline: "IDEAS INTO INNOVATION",
      aboutEyebrow: "02 — WHO WE ARE",
      aboutTitle: "Technology with",
      aboutEmphasis: "purpose.",
      aboutDescription: "Founded in 2017, Pararobo Infotech has rapidly established itself as one of the best in Nagpur for customized software solutions and digital marketing services. Over the years, the company has expanded its expertise, offering innovative web development, software development, and SEO strategies. With a strong commitment to excellence, Pararobo Infotech continues to empower businesses across various sectors, helping them achieve remarkable digital success.",
      tagSoftware: "Software Development",
      tagMarketing: "Digital Marketing",
      tagWeb: "Web Development",
      statClients: "Happy Clients",
      statProjects: "Projects Completed",
      statExperience: "Years Experience",
      statSupport: "Dedicated Support",

      journeyEyebrow: "03 — THE JOURNEY CONTINUES",
      journeyTitle: "Every great idea",
      journeyTitle2: "starts with a",
      journeyEmphasis: "road ahead.",
      journeyDescription: "Explore how curiosity becomes possibility.",
      roadOneLabel: "THE BEGINNING",
      roadOneTitle: "Ideas begin here.",
      roadOneText: "Every possibility starts with a question and the courage to imagine.",
      roadTwoLabel: "THE EXPLORATION",
      roadTwoTitle: "Think beyond limits.",
      roadTwoText: "We explore technology, creativity and new ways to approach challenges.",
      roadThreeLabel: "THE CREATION",
      roadThreeTitle: "Make ideas real.",
      roadThreeText: "We bring concepts to life through thoughtful engineering and innovation.",
      roadFourLabel: "THE DESTINATION",
      roadFourTitle: "Possibility defines us.",
      roadFourText: "We build technology that creates meaningful possibilities for tomorrow.",
      roadExplore: "Explore the services ahead ↓",
      roadEndingLabel: "THE ROAD DOESN'T END HERE",
      roadEndingTitle: "What's next is yours to imagine.",
      roadEndingButton: "Discover what we can build ↗",

      servicesEyebrow: "04 — WHAT WE DO",
      servicesTitle: "Technology that",
      servicesEmphasis: "moves things forward.",
      servicesDescription: "From the first sketch to the final solution, we explore technology with a practical mindset.",
      serviceRobotics: "Robotics & Engineering",
      serviceRoboticsDesc: "Robotic concepts, intelligent machines and engineering solutions.",
      serviceAI: "AI & Machine Learning",
      serviceAIDesc: "Intelligent systems that turn information into insight and action.",
      serviceWeb: "Web & App Development",
      serviceWebDesc: "Useful digital platforms, applications and online experiences.",
      serviceSTEM: "STEM & Innovation",
      serviceSTEMDesc: "Technology learning through experimentation and creative thinking.",
      serviceAutomation: "Automation & IoT",
      serviceAutomationDesc: "Connected devices, intelligent workflows and practical automation.",
      serviceDesign: "Digital Experiences",
      serviceDesignDesc: "Thoughtful interfaces and engaging digital experiences.",
      exploreService: "Explore this service ↗",

      industriesEyebrow: "05 — INDUSTRIES WE EXPLORE",
      industriesTitle: "Ideas that connect",
      industriesEmphasis: "across industries.",
      industriesDescription: "We explore how technology can create new possibilities across different sectors.",
      industryAgriculture: "Agriculture",
      industryCyber: "Cybersecurity",
      industryHealthcare: "Healthcare",
      industryHospitality: "Hospitality",
      industryFinance: "Finance",
      industryMedia: "Media",
      industryRealEstate: "Real Estate",
      industryStartups: "Startups",
      industryContact: "Explore a collaboration ↗",

      processEyebrow: "06 — HOW WE WORK",
      processTitle: "From a spark to",
      processEmphasis: "something extraordinary.",
      processDescription: "A thoughtful process turns ambitious ideas into practical outcomes.",
      processDiscover: "DISCOVER",
      processUnderstand: "Understand",
      processUnderstandDesc: "We listen, ask questions and understand the challenge.",
      processEnvision: "ENVISION",
      processImagine: "Imagine",
      processImagineDesc: "We explore approaches and define the direction.",
      processCreate: "CREATE",
      processEngineer: "Engineer",
      processEngineerDesc: "We design, develop, test and refine the solution.",
      processEvolve: "EVOLVE",
      processImprove: "Improve",
      processImproveDesc: "We learn from outcomes and keep making the experience better.",

      approachEyebrow: "07 — THE PARAROBO APPROACH",
      approachTitle: "Curiosity drives us.",
      approachEmphasis: "Possibility defines us.",
      approachDescription: "We believe great technology begins with understanding real-world challenges. Our approach brings ideas, engineering and creativity together.",
      approachPoint1: "✦ Think beyond the obvious",
      approachPoint2: "✦ Build with purpose",
      approachPoint3: "✦ Keep learning and evolving",
      approachPoint4: "✦ Turn ideas into meaningful experiences",
      approachButton: "Let's build something meaningful ↗",

      futureEyebrow: "08 — LOOKING AHEAD",
      futureTitle: "The future isn't something we wait for.",
      futureEmphasis: "It's something we build.",
      futureDescription: "Artificial intelligence, automation and connected technologies are changing how the world works. We believe in exploring these possibilities to solve real challenges.",
      futureButton: "Explore possibilities ↗",

      faqEyebrow: "09 — QUESTIONS & ANSWERS",
      faqTitle: "A few things",
      faqEmphasis: "you might wonder.",
      faqDescription: "Some useful information about ParaRobo and the way we work.",
      faqQuestion1: "What does ParaRobo do?",
      faqAnswer1: "ParaRobo explores technology and innovation through software development, digital solutions, AI, robotics and related services.",
      faqQuestion2: "Can I discuss a custom project?",
      faqAnswer2: "Yes. Use the Let's Connect button to share your project idea and enquiry.",
      faqQuestion3: "Does ParaRobo work with different industries?",
      faqAnswer3: "Our work and technology interests span multiple sectors, with solutions shaped around individual requirements.",
      faqQuestion4: "How can I get in touch?",
      faqAnswer4: "Open the contact form using any Let's Connect button on this page.",

      finalEyebrow: "THE FUTURE STARTS WITH AN IDEA",
      finalTitle: "Let's build something",
      finalEmphasis: "meaningful.",
      finalButton: "Start a conversation ↗",

      footerTagline: "Ideas into innovation.\nPossibilities into reality.",
      footerExplore: "EXPLORE",
      footerDiscover: "DISCOVER",
      footerConnect: "CONNECT",
      backTop: "BACK TO TOP ↑",

      serviceModalEyebrow: "EXPLORE OUR SERVICES",
      serviceEnquire: "Enquire about this service ↗",
      contactEyebrow: "LET'S START A CONVERSATION",
      contactTitle: "Tell us about your idea.",
      contactDescription: "Share a few details and let's explore what's possible.",
      formName: "Full Name",
      formEmail: "Email Address",
      formPhone: "Mobile Number",
      formInterest: "I'm interested in",
      formChoose: "Choose a service",
      formOther: "Other",
      formMessage: "Your Message",
      formSubmit: "Continue to Email ↗",

      robotFooter: "Powered by ParaRobo · Your digital guide",
      robotGreeting: "Hello! How are you? \nI'm your ParaRobo assistant. Which section would you like to explore today?",
      robotPrompt: "Choose a section below or type its name.",
      robotPlaceholder: "Ask me something...",
      robotOnline: "Online · Here to help",
      robotNotSure: "I didn't quite understand that. Please choose a section below or try asking about Services, Industries, Odisha, About Us or FAQ.",
      robotGoing: "Great! Taking you to",
      robotThanks: "You're welcome! Is there another section you'd like to explore?",
      robotHelp: "I can help you explore the website. Choose a section below.",
      robotSections: [
        ["Home", "home"],
        ["Odisha", "odisha"],
        ["About Us", "about"],
        ["Our Journey", "journey"],
        ["Services", "services"],
        ["Industries", "industries"],
        ["Our Process", "process"],
        ["FAQ", "faq"]
      ]
    },

    hi: {
      navHome: "होम",
      navOdisha: "ओडिशा",
      navAbout: "हमारे बारे में",
      navJourney: "हमारी यात्रा",
      navServices: "सेवाएँ",
      navIndustries: "उद्योग",
      navProcess: "हमारी प्रक्रिया",
      navFaq: "सामान्य प्रश्न",
      connect: "संपर्क करें ↗",

      heroEyebrow: "भुवनेश्वर · ओडिशा · भारत",
      heroTitle: "आने वाला कल बनाएँ।",
      heroEmphasis: "संभावनाओं से जुड़ी जड़ें।",
      heroDescription: "हम तकनीक, रचनात्मकता और इंजीनियरिंग को मिलाकर विचारों को सार्थक संभावनाओं में बदलते हैं।",
      discoverOdisha: "ओडिशा देखें ↓",
      heroBeginning: "01 / शुरुआत",
      scrollExplore: "आगे देखने के लिए स्क्रॉल करें ↓",

      odishaEyebrow: "01 — एक प्रेरणादायक स्थान",
      odishaTitle: "ओडिशा,",
      odishaEmphasis: "अपनी पूरी शान में।",
      odishaDescription: "समृद्ध विरासत, जीवंत संस्कृति और पीढ़ियों को प्रेरित करने वाली भूमि।",
      bhubaneswar: "भुवनेश्वर",
      bhubaneswarDesc: "मंदिरों का शहर",
      konark: "कोणार्क",
      konarkDesc: "सूर्य मंदिर",
      udayagiri: "उदयगिरि",
      udayagiriDesc: "प्राचीन शैल-कट विरासत",
      chhenaPoda: "छेना पोड़ा",
      chhenaPodaDesc: "ओडिशा का स्वाद",

      brandTagline: "विचारों से नवाचार तक",
      aboutEyebrow: "02 — हम कौन हैं",
      aboutTitle: "उद्देश्यपूर्ण",
      aboutEmphasis: "तकनीक।",
      aboutDescription: "2017 में स्थापित, ParaRobo Infotech ने नागपुर में कस्टम सॉफ्टवेयर समाधान और डिजिटल मार्केटिंग सेवाओं के क्षेत्र में अपनी पहचान बनाई है। कंपनी वेब डेवलपमेंट, सॉफ्टवेयर डेवलपमेंट और SEO जैसी सेवाएँ प्रदान करती है। उत्कृष्टता के प्रति प्रतिबद्धता के साथ, ParaRobo विभिन्न क्षेत्रों के व्यवसायों को डिजिटल सफलता प्राप्त करने में मदद करता है।",
      tagSoftware: "सॉफ्टवेयर डेवलपमेंट",
      tagMarketing: "डिजिटल मार्केटिंग",
      tagWeb: "वेब डेवलपमेंट",
      statClients: "खुश ग्राहक",
      statProjects: "पूरे किए गए प्रोजेक्ट",
      statExperience: "वर्षों का अनुभव",
      statSupport: "समर्पित सहायता",

      journeyEyebrow: "03 — यात्रा जारी है",
      journeyTitle: "हर महान विचार",
      journeyTitle2: "शुरू होता है एक",
      journeyEmphasis: "नई राह से।",
      journeyDescription: "जानें कैसे जिज्ञासा संभावनाओं में बदलती है।",
      roadOneLabel: "शुरुआत",
      roadOneTitle: "विचार यहीं शुरू होते हैं।",
      roadOneText: "हर संभावना एक सवाल और कल्पना करने के साहस से शुरू होती है।",
      roadTwoLabel: "खोज",
      roadTwoTitle: "सीमाओं से आगे सोचें।",
      roadTwoText: "हम तकनीक, रचनात्मकता और चुनौतियों के नए समाधानों की खोज करते हैं।",
      roadThreeLabel: "निर्माण",
      roadThreeTitle: "विचारों को साकार करें।",
      roadThreeText: "हम इंजीनियरिंग और नवाचार के माध्यम से विचारों को वास्तविकता बनाते हैं।",
      roadFourLabel: "मंज़िल",
      roadFourTitle: "संभावनाएँ हमारी पहचान हैं।",
      roadFourText: "हम आने वाले कल के लिए सार्थक संभावनाएँ बनाने वाली तकनीक विकसित करते हैं।",
      roadExplore: "हमारी सेवाएँ देखें ↓",
      roadEndingLabel: "यह रास्ता अभी समाप्त नहीं हुआ",
      roadEndingTitle: "आगे क्या होगा, यह आप सोच सकते हैं।",
      roadEndingButton: "आइए कुछ नया बनाएँ ↗",

      servicesEyebrow: "04 — हम क्या करते हैं",
      servicesTitle: "तकनीक जो",
      servicesEmphasis: "प्रगति को आगे बढ़ाए।",
      servicesDescription: "पहले विचार से अंतिम समाधान तक, हम व्यावहारिक सोच के साथ तकनीक की खोज करते हैं।",
      serviceRobotics: "रोबोटिक्स और इंजीनियरिंग",
      serviceRoboticsDesc: "रोबोटिक अवधारणाएँ, बुद्धिमान मशीनें और इंजीनियरिंग समाधान।",
      serviceAI: "AI और मशीन लर्निंग",
      serviceAIDesc: "ऐसी बुद्धिमान प्रणालियाँ जो जानकारी को उपयोगी समझ और कार्रवाई में बदलती हैं।",
      serviceWeb: "वेब और ऐप डेवलपमेंट",
      serviceWebDesc: "उपयोगी डिजिटल प्लेटफॉर्म, एप्लिकेशन और ऑनलाइन अनुभव।",
      serviceSTEM: "STEM और नवाचार",
      serviceSTEMDesc: "प्रयोग और रचनात्मक सोच के माध्यम से तकनीकी शिक्षा।",
      serviceAutomation: "ऑटोमेशन और IoT",
      serviceAutomationDesc: "कनेक्टेड डिवाइस, स्मार्ट वर्कफ्लो और व्यावहारिक ऑटोमेशन।",
      serviceDesign: "डिजिटल अनुभव",
      serviceDesignDesc: "सोच-समझकर बनाए गए इंटरफेस और आकर्षक डिजिटल अनुभव।",
      exploreService: "सेवा देखें ↗",

      industriesEyebrow: "05 — हमारे उद्योग",
      industriesTitle: "ऐसे विचार जो जुड़ते हैं",
      industriesEmphasis: "हर उद्योग से।",
      industriesDescription: "हम खोजते हैं कि तकनीक विभिन्न क्षेत्रों में नई संभावनाएँ कैसे बना सकती है।",
      industryAgriculture: "कृषि",
      industryCyber: "साइबर सुरक्षा",
      industryHealthcare: "स्वास्थ्य सेवा",
      industryHospitality: "हॉस्पिटैलिटी",
      industryFinance: "वित्त",
      industryMedia: "मीडिया",
      industryRealEstate: "रियल एस्टेट",
      industryStartups: "स्टार्टअप",
      industryContact: "सहयोग की संभावनाएँ देखें ↗",

      processEyebrow: "06 — हम कैसे काम करते हैं",
      processTitle: "एक छोटी शुरुआत से",
      processEmphasis: "कुछ असाधारण तक।",
      processDescription: "एक सुविचारित प्रक्रिया महत्वाकांक्षी विचारों को व्यावहारिक परिणामों में बदलती है।",
      processDiscover: "खोजें",
      processUnderstand: "समझें",
      processUnderstandDesc: "हम सुनते हैं, सवाल पूछते हैं और चुनौती को समझते हैं।",
      processEnvision: "कल्पना करें",
      processImagine: "सोचें",
      processImagineDesc: "हम अलग-अलग तरीकों की खोज कर दिशा तय करते हैं।",
      processCreate: "निर्माण करें",
      processEngineer: "इंजीनियरिंग",
      processEngineerDesc: "हम समाधान को डिजाइन, विकसित, परीक्षण और बेहतर बनाते हैं।",
      processEvolve: "विकसित करें",
      processImprove: "सुधारें",
      processImproveDesc: "हम परिणामों से सीखकर अनुभव को बेहतर बनाते रहते हैं।",

      approachEyebrow: "07 — PARAROBO का तरीका",
      approachTitle: "जिज्ञासा हमें प्रेरित करती है।",
      approachEmphasis: "संभावनाएँ हमारी पहचान हैं।",
      approachDescription: "हम मानते हैं कि बेहतरीन तकनीक वास्तविक चुनौतियों को समझने से शुरू होती है। हमारा तरीका विचारों, इंजीनियरिंग और रचनात्मकता को जोड़ता है।",
      approachPoint1: "✦ सामान्य सोच से आगे बढ़ें",
      approachPoint2: "✦ उद्देश्य के साथ निर्माण करें",
      approachPoint3: "✦ सीखते और विकसित होते रहें",
      approachPoint4: "✦ विचारों को सार्थक अनुभव बनाएँ",
      approachButton: "आइए कुछ सार्थक बनाएँ ↗",

      futureEyebrow: "08 — भविष्य की ओर",
      futureTitle: "भविष्य का इंतज़ार नहीं करते।",
      futureEmphasis: "हम इसे बनाते हैं।",
      futureDescription: "कृत्रिम बुद्धिमत्ता, ऑटोमेशन और कनेक्टेड तकनीकें दुनिया को बदल रही हैं। हम वास्तविक चुनौतियों के समाधान के लिए इन संभावनाओं को तलाशते हैं।",
      futureButton: "संभावनाएँ देखें ↗",

      faqEyebrow: "09 — सवाल और जवाब",
      faqTitle: "कुछ बातें",
      faqEmphasis: "जो आप जानना चाहेंगे।",
      faqDescription: "ParaRobo और हमारे काम करने के तरीके के बारे में उपयोगी जानकारी।",
      faqQuestion1: "ParaRobo क्या करता है?",
      faqAnswer1: "ParaRobo सॉफ्टवेयर डेवलपमेंट, डिजिटल समाधान, AI, रोबोटिक्स और संबंधित सेवाओं के माध्यम से तकनीक और नवाचार पर काम करता है।",
      faqQuestion2: "क्या मैं अपने प्रोजेक्ट पर चर्चा कर सकता हूँ?",
      faqAnswer2: "हाँ। अपने प्रोजेक्ट का विचार साझा करने के लिए संपर्क करें बटन का उपयोग करें।",
      faqQuestion3: "क्या ParaRobo अलग-अलग उद्योगों के साथ काम करता है?",
      faqAnswer3: "हमारी तकनीकी रुचि कई क्षेत्रों में है और समाधान आवश्यकताओं के अनुसार तैयार किए जाते हैं।",
      faqQuestion4: "मैं संपर्क कैसे कर सकता हूँ?",
      faqAnswer4: "इस पेज पर किसी भी संपर्क करें बटन से फॉर्म खोलें।",

      finalEyebrow: "भविष्य की शुरुआत एक विचार से होती है",
      finalTitle: "आइए कुछ",
      finalEmphasis: "सार्थक बनाएँ।",
      finalButton: "बातचीत शुरू करें ↗",

      footerTagline: "विचारों से नवाचार तक।\nसंभावनाओं को वास्तविकता तक।",
      footerExplore: "देखें",
      footerDiscover: "जानें",
      footerConnect: "संपर्क",
      backTop: "ऊपर जाएँ ↑",

      serviceModalEyebrow: "हमारी सेवाएँ देखें",
      serviceEnquire: "इस सेवा के बारे में पूछें ↗",
      contactEyebrow: "आइए बातचीत शुरू करें",
      contactTitle: "अपने विचार के बारे में बताएँ।",
      contactDescription: "कुछ जानकारी साझा करें और संभावनाएँ तलाशें।",
      formName: "पूरा नाम",
      formEmail: "ईमेल पता",
      formPhone: "मोबाइल नंबर",
      formInterest: "मेरी रुचि है",
      formChoose: "सेवा चुनें",
      formOther: "अन्य",
      formMessage: "आपका संदेश",
      formSubmit: "ईमेल पर आगे बढ़ें ↗",

      robotFooter: "ParaRobo द्वारा · आपका डिजिटल सहायक",
      robotGreeting: "नमस्ते! आप कैसे हैं? 👋\nमैं आपका ParaRobo सहायक हूँ। आज आप वेबसाइट का कौन-सा भाग देखना चाहेंगे?",
      robotPrompt: "नीचे कोई सेक्शन चुनें या उसका नाम लिखें।",
      robotPlaceholder: "मुझसे कुछ पूछें...",
      robotOnline: "ऑनलाइन · आपकी सहायता के लिए",
      robotNotSure: "मुझे आपका अनुरोध ठीक से समझ नहीं आया। कृपया नीचे से सेक्शन चुनें या Services, Industries, Odisha, About Us अथवा FAQ लिखें।",
      robotGoing: "बढ़िया! आपको यहाँ ले जा रहा हूँ:",
      robotThanks: "आपका स्वागत है! क्या आप कोई और सेक्शन देखना चाहेंगे?",
      robotHelp: "मैं वेबसाइट देखने में आपकी मदद कर सकता हूँ। नीचे कोई सेक्शन चुनें।",
      robotSections: [
        ["होम", "home"],
        ["ओडिशा", "odisha"],
        ["हमारे बारे में", "about"],
        ["हमारी यात्रा", "journey"],
        ["सेवाएँ", "services"],
        ["उद्योग", "industries"],
        ["प्रक्रिया", "process"],
        ["FAQ", "faq"]
      ]
    },

    or: {
      navHome: "ମୁଖ୍ୟ ପୃଷ୍ଠା",
      navOdisha: "ଓଡ଼ିଶା",
      navAbout: "ଆମ ବିଷୟରେ",
      navJourney: "ଆମ ଯାତ୍ରା",
      navServices: "ସେବା",
      navIndustries: "ଶିଳ୍ପ",
      navProcess: "ଆମ ପ୍ରକ୍ରିୟା",
      navFaq: "ସାଧାରଣ ପ୍ରଶ୍ନ",
      connect: "ଯୋଗାଯୋଗ କରନ୍ତୁ ↗",

      heroEyebrow: "ଭୁବନେଶ୍ୱର · ଓଡ଼ିଶା · ଭାରତ",
      heroTitle: "ଆଗାମୀକାଲି ଗଢ଼ିବା।",
      heroEmphasis: "ସମ୍ଭାବନାର ମୂଳରୁ।",
      heroDescription: "ଆମେ ପ୍ରଯୁକ୍ତିବିଦ୍ୟା, ସୃଜନଶୀଳତା ଏବଂ ଇଞ୍ଜିନିୟରିଂକୁ ଏକତ୍ର କରି ଚିନ୍ତାଧାରାକୁ ଅର୍ଥପୂର୍ଣ୍ଣ ସମ୍ଭାବନାରେ ପରିଣତ କରୁ।",
      discoverOdisha: "ଓଡ଼ିଶାକୁ ଆବିଷ୍କାର କରନ୍ତୁ ↓",
      heroBeginning: "୦୧ / ଆରମ୍ଭ",
      scrollExplore: "ଆଗକୁ ଦେଖିବାକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ ↓",

      odishaEyebrow: "୦୧ — ପ୍ରେରଣାର ଏକ ସ୍ଥାନ",
      odishaTitle: "ଓଡ଼ିଶା,",
      odishaEmphasis: "ତାହାର ସମସ୍ତ ଗୌରବରେ।",
      odishaDescription: "ଚିରନ୍ତନ ଐତିହ୍ୟ, ଜୀବନ୍ତ ସଂସ୍କୃତି ଏବଂ ପିଢ଼ିକୁ ପ୍ରେରଣା ଦେଉଥିବା ଭୂମି।",
      bhubaneswar: "ଭୁବନେଶ୍ୱର",
      bhubaneswarDesc: "ମନ୍ଦିରମାଳିନୀ ସହର",
      konark: "କୋଣାର୍କ",
      konarkDesc: "ସୂର୍ଯ୍ୟ ମନ୍ଦିର",
      udayagiri: "ଉଦୟଗିରି",
      udayagiriDesc: "ପ୍ରାଚୀନ ଶିଳା ଐତିହ୍ୟ",
      chhenaPoda: "ଛେନା ପୋଡ଼",
      chhenaPodaDesc: "ଓଡ଼ିଶାର ସ୍ୱାଦ",

      brandTagline: "ଚିନ୍ତାଧାରାରୁ ନବସୃଜନ",
      aboutEyebrow: "୦୨ — ଆମେ କିଏ",
      aboutTitle: "ଉଦ୍ଦେଶ୍ୟପୂର୍ଣ୍ଣ",
      aboutEmphasis: "ପ୍ରଯୁକ୍ତିବିଦ୍ୟା।",
      aboutDescription: "୨୦୧୭ ମସିହାରେ ପ୍ରତିଷ୍ଠିତ ParaRobo Infotech, କଷ୍ଟମ୍ ସଫ୍ଟୱେର୍ ସମାଧାନ ଏବଂ ଡିଜିଟାଲ୍ ମାର୍କେଟିଂ ସେବା କ୍ଷେତ୍ରରେ ନିଜର ପରିଚୟ ସୃଷ୍ଟି କରିଛି। କମ୍ପାନୀ ୱେବ୍ ଡେଭଲପମେଣ୍ଟ, ସଫ୍ଟୱେର୍ ଡେଭଲପମେଣ୍ଟ ଏବଂ SEO ସେବା ପ୍ରଦାନ କରେ। ଉତ୍କର୍ଷତା ପ୍ରତି ପ୍ରତିବଦ୍ଧ ରହି ParaRobo ବିଭିନ୍ନ କ୍ଷେତ୍ରର ବ୍ୟବସାୟକୁ ଡିଜିଟାଲ୍ ସଫଳତା ହାସଲ କରିବାରେ ସାହାଯ୍ୟ କରେ।",
      tagSoftware: "ସଫ୍ଟୱେର୍ ଡେଭଲପମେଣ୍ଟ",
      tagMarketing: "ଡିଜିଟାଲ୍ ମାର୍କେଟିଂ",
      tagWeb: "ୱେବ୍ ଡେଭଲପମେଣ୍ଟ",
      statClients: "ସନ୍ତୁଷ୍ଟ ଗ୍ରାହକ",
      statProjects: "ସମ୍ପୂର୍ଣ୍ଣ ପ୍ରକଳ୍ପ",
      statExperience: "ବର୍ଷର ଅଭିଜ୍ଞତା",
      statSupport: "ସମର୍ପିତ ସହାୟତା",

      journeyEyebrow: "୦୩ — ଯାତ୍ରା ଜାରି ରହିଛି",
      journeyTitle: "ପ୍ରତ୍ୟେକ ମହାନ ଚିନ୍ତାଧାରା",
      journeyTitle2: "ଆରମ୍ଭ ହୁଏ ଏକ",
      journeyEmphasis: "ନୂଆ ପଥରୁ।",
      journeyDescription: "କୌତୂହଳ କିପରି ସମ୍ଭାବନାରେ ପରିଣତ ହୁଏ ଜାଣନ୍ତୁ।",
      roadOneLabel: "ଆରମ୍ଭ",
      roadOneTitle: "ଚିନ୍ତାଧାରା ଏଠାରୁ ଆରମ୍ଭ ହୁଏ।",
      roadOneText: "ପ୍ରତ୍ୟେକ ସମ୍ଭାବନା ଏକ ପ୍ରଶ୍ନ ଏବଂ କଳ୍ପନା କରିବାର ସାହସରୁ ଆରମ୍ଭ ହୁଏ।",
      roadTwoLabel: "ଅନୁସନ୍ଧାନ",
      roadTwoTitle: "ସୀମାରୁ ଆଗକୁ ଚିନ୍ତା କରନ୍ତୁ।",
      roadTwoText: "ଆମେ ପ୍ରଯୁକ୍ତିବିଦ୍ୟା, ସୃଜନଶୀଳତା ଏବଂ ନୂତନ ସମାଧାନ ଅନୁସନ୍ଧାନ କରୁ।",
      roadThreeLabel: "ସୃଷ୍ଟି",
      roadThreeTitle: "ଚିନ୍ତାଧାରାକୁ ବାସ୍ତବ କରନ୍ତୁ।",
      roadThreeText: "ଆମେ ଇଞ୍ଜିନିୟରିଂ ଏବଂ ନବସୃଜନ ମାଧ୍ୟମରେ ଧାରଣାକୁ ବାସ୍ତବ ରୂପ ଦେଉ।",
      roadFourLabel: "ଗନ୍ତବ୍ୟସ୍ଥଳ",
      roadFourTitle: "ସମ୍ଭାବନା ଆମର ପରିଚୟ।",
      roadFourText: "ଆମେ ଆସନ୍ତାକାଲି ପାଇଁ ଅର୍ଥପୂର୍ଣ୍ଣ ସମ୍ଭାବନା ସୃଷ୍ଟି କରୁଥିବା ପ୍ରଯୁକ୍ତି ନିର୍ମାଣ କରୁ।",
      roadExplore: "ଆମ ସେବା ଦେଖନ୍ତୁ ↓",
      roadEndingLabel: "ଏହି ପଥ ଏଠାରେ ଶେଷ ହୁଏ ନାହିଁ",
      roadEndingTitle: "ଆଗକୁ କଣ ହେବ ଆପଣ କଳ୍ପନା କରନ୍ତୁ।",
      roadEndingButton: "ଆସନ୍ତୁ କିଛି ନୂଆ ଗଢ଼ିବା ↗",

      servicesEyebrow: "୦୪ — ଆମେ କଣ କରୁ",
      servicesTitle: "ପ୍ରଯୁକ୍ତିବିଦ୍ୟା ଯାହା",
      servicesEmphasis: "ପ୍ରଗତିକୁ ଆଗକୁ ନିଏ।",
      servicesDescription: "ପ୍ରଥମ ଧାରଣାରୁ ଅନ୍ତିମ ସମାଧାନ ପର୍ଯ୍ୟନ୍ତ, ଆମେ ବ୍ୟବହାରିକ ଚିନ୍ତାଧାରା ସହିତ ପ୍ରଯୁକ୍ତିର ଅନୁସନ୍ଧାନ କରୁ।",
      serviceRobotics: "ରୋବୋଟିକ୍ସ ଏବଂ ଇଞ୍ଜିନିୟରିଂ",
      serviceRoboticsDesc: "ରୋବୋଟିକ୍ ଧାରଣା, ବୁଦ୍ଧିମାନ ଯନ୍ତ୍ର ଏବଂ ଇଞ୍ଜିନିୟରିଂ ସମାଧାନ।",
      serviceAI: "AI ଏବଂ ମେସିନ୍ ଲର୍ଣ୍ଣିଂ",
      serviceAIDesc: "ସୂଚନାକୁ ଉପଯୋଗୀ ଜ୍ଞାନ ଏବଂ କାର୍ଯ୍ୟରେ ପରିଣତ କରୁଥିବା ବୁଦ୍ଧିମାନ ପ୍ରଣାଳୀ।",
      serviceWeb: "ୱେବ୍ ଏବଂ ଆପ୍ ଡେଭଲପମେଣ୍ଟ",
      serviceWebDesc: "ଉପଯୋଗୀ ଡିଜିଟାଲ୍ ପ୍ଲାଟଫର୍ମ, ଆପ୍ଲିକେସନ୍ ଏବଂ ଅନଲାଇନ୍ ଅନୁଭୂତି।",
      serviceSTEM: "STEM ଏବଂ ନବସୃଜନ",
      serviceSTEMDesc: "ପରୀକ୍ଷଣ ଏବଂ ସୃଜନଶୀଳ ଚିନ୍ତାଧାରା ମାଧ୍ୟମରେ ପ୍ରଯୁକ୍ତି ଶିକ୍ଷା।",
      serviceAutomation: "ଅଟୋମେସନ୍ ଏବଂ IoT",
      serviceAutomationDesc: "ସଂଯୁକ୍ତ ଉପକରଣ, ବୁଦ୍ଧିମାନ କାର୍ଯ୍ୟପ୍ରଣାଳୀ ଏବଂ ଅଟୋମେସନ୍।",
      serviceDesign: "ଡିଜିଟାଲ୍ ଅନୁଭୂତି",
      serviceDesignDesc: "ସୁନ୍ଦର ଇଣ୍ଟରଫେସ୍ ଏବଂ ଆକର୍ଷଣୀୟ ଡିଜିଟାଲ୍ ଅନୁଭୂତି।",
      exploreService: "ଏହି ସେବା ଦେଖନ୍ତୁ ↗",

      industriesEyebrow: "୦୫ — ଆମେ ଅନୁସନ୍ଧାନ କରୁଥିବା ଶିଳ୍ପ",
      industriesTitle: "ବିଭିନ୍ନ ଶିଳ୍ପକୁ ଯୋଡ଼ୁଥିବା",
      industriesEmphasis: "ଚିନ୍ତାଧାରା।",
      industriesDescription: "ବିଭିନ୍ନ କ୍ଷେତ୍ରରେ ପ୍ରଯୁକ୍ତି କିପରି ନୂତନ ସମ୍ଭାବନା ସୃଷ୍ଟି କରିପାରିବ ଆମେ ଅନୁସନ୍ଧାନ କରୁ।",
      industryAgriculture: "କୃଷି",
      industryCyber: "ସାଇବର ସୁରକ୍ଷା",
      industryHealthcare: "ସ୍ୱାସ୍ଥ୍ୟସେବା",
      industryHospitality: "ଆତିଥ୍ୟ",
      industryFinance: "ଆଇନ ଏବଂ ଅର୍ଥ",
      industryMedia: "ମିଡିଆ",
      industryRealEstate: "ରିଅଲ୍ ଇଷ୍ଟେଟ୍",
      industryStartups: "ଷ୍ଟାର୍ଟଅପ୍",
      industryContact: "ସହଯୋଗର ସମ୍ଭାବନା ଦେଖନ୍ତୁ ↗",

      processEyebrow: "୦୬ — ଆମେ କିପରି କାମ କରୁ",
      processTitle: "ଏକ ଛୋଟ ଆରମ୍ଭରୁ",
      processEmphasis: "ଅସାଧାରଣ କିଛି ପର୍ଯ୍ୟନ୍ତ।",
      processDescription: "ଏକ ସୁଚିନ୍ତିତ ପ୍ରକ୍ରିୟା ମହତ୍ତ୍ୱାକାଂକ୍ଷୀ ଧାରଣାକୁ ବ୍ୟବହାରିକ ଫଳାଫଳରେ ପରିଣତ କରେ।",
      processDiscover: "ଆବିଷ୍କାର",
      processUnderstand: "ବୁଝନ୍ତୁ",
      processUnderstandDesc: "ଆମେ ଶୁଣୁ, ପ୍ରଶ୍ନ କରୁ ଏବଂ ଆହ୍ୱାନକୁ ବୁଝୁ।",
      processEnvision: "କଳ୍ପନା",
      processImagine: "ଚିନ୍ତା କରନ୍ତୁ",
      processImagineDesc: "ଆମେ ବିଭିନ୍ନ ଉପାୟ ଅନୁସନ୍ଧାନ କରି ଦିଗ ନିର୍ଦ୍ଧାରଣ କରୁ।",
      processCreate: "ସୃଷ୍ଟି",
      processEngineer: "ଇଞ୍ଜିନିୟରିଂ",
      processEngineerDesc: "ଆମେ ସମାଧାନକୁ ଡିଜାଇନ୍, ବିକାଶ, ପରୀକ୍ଷା ଏବଂ ଉନ୍ନତ କରୁ।",
      processEvolve: "ବିକାଶ",
      processImprove: "ଉନ୍ନତ କରନ୍ତୁ",
      processImproveDesc: "ଆମେ ଫଳାଫଳରୁ ଶିଖି ଅନୁଭୂତିକୁ ଉନ୍ନତ କରୁ।",

      approachEyebrow: "୦୭ — PARAROBO ର ଆଭିମୁଖ୍ୟ",
      approachTitle: "କୌତୂହଳ ଆମକୁ ପ୍ରେରଣା ଦିଏ।",
      approachEmphasis: "ସମ୍ଭାବନା ଆମର ପରିଚୟ।",
      approachDescription: "ଆମେ ବିଶ୍ୱାସ କରୁ ଯେ ଉତ୍ତମ ପ୍ରଯୁକ୍ତିବିଦ୍ୟା ବାସ୍ତବ ସମସ୍ୟାକୁ ବୁଝିବାରୁ ଆରମ୍ଭ ହୁଏ। ଆମର ଆଭିମୁଖ୍ୟ ଚିନ୍ତାଧାରା, ଇଞ୍ଜିନିୟରିଂ ଏବଂ ସୃଜନଶୀଳତାକୁ ଏକତ୍ର କରେ।",
      approachPoint1: "✦ ସାଧାରଣ ଚିନ୍ତାଧାରାରୁ ଆଗକୁ ଯାଆନ୍ତୁ",
      approachPoint2: "✦ ଉଦ୍ଦେଶ୍ୟ ସହିତ ନିର୍ମାଣ କରନ୍ତୁ",
      approachPoint3: "✦ ଶିଖିବା ଏବଂ ବିକାଶ ଜାରି ରଖନ୍ତୁ",
      approachPoint4: "✦ ଚିନ୍ତାଧାରାକୁ ଅର୍ଥପୂର୍ଣ୍ଣ ଅନୁଭୂତି କରନ୍ତୁ",
      approachButton: "ଆସନ୍ତୁ କିଛି ଅର୍ଥପୂର୍ଣ୍ଣ ଗଢ଼ିବା ↗",

      futureEyebrow: "୦୮ — ଭବିଷ୍ୟତ ଆଡ଼କୁ",
      futureTitle: "ଭବିଷ୍ୟତକୁ ଆମେ ଅପେକ୍ଷା କରୁନାହୁଁ।",
      futureEmphasis: "ଆମେ ଏହାକୁ ଗଢ଼ୁ।",
      futureDescription: "କୃତ୍ରିମ ବୁଦ୍ଧିମତ୍ତା, ଅଟୋମେସନ୍ ଏବଂ ସଂଯୁକ୍ତ ପ୍ରଯୁକ୍ତିବିଦ୍ୟା ବିଶ୍ୱକୁ ବଦଳାଉଛି। ବାସ୍ତବ ସମସ୍ୟାର ସମାଧାନ ପାଇଁ ଆମେ ଏହି ସମ୍ଭାବନାଗୁଡ଼ିକୁ ଅନୁସନ୍ଧାନ କରୁ।",
      futureButton: "ସମ୍ଭାବନା ଦେଖନ୍ତୁ ↗",

      faqEyebrow: "୦୯ — ପ୍ରଶ୍ନ ଏବଂ ଉତ୍ତର",
      faqTitle: "କିଛି କଥା",
      faqEmphasis: "ଯାହା ଆପଣ ଜାଣିବାକୁ ଚାହିଁବେ।",
      faqDescription: "ParaRobo ଏବଂ ଆମ କାର୍ଯ୍ୟପ୍ରଣାଳୀ ବିଷୟରେ କିଛି ଉପଯୋଗୀ ସୂଚନା।",
      faqQuestion1: "ParaRobo କଣ କରେ?",
      faqAnswer1: "ParaRobo ସଫ୍ଟୱେର୍ ଡେଭଲପମେଣ୍ଟ, ଡିଜିଟାଲ୍ ସମାଧାନ, AI, ରୋବୋଟିକ୍ସ ଏବଂ ସମ୍ବନ୍ଧିତ ସେବା ମାଧ୍ୟମରେ ପ୍ରଯୁକ୍ତି ଓ ନବସୃଜନ ଉପରେ କାମ କରେ।",
      faqQuestion2: "ମୁଁ ଏକ କଷ୍ଟମ୍ ପ୍ରକଳ୍ପ ବିଷୟରେ ଆଲୋଚନା କରିପାରିବି କି?",
      faqAnswer2: "ହଁ। ଆପଣଙ୍କ ପ୍ରକଳ୍ପ ଧାରଣା ଜଣାଇବା ପାଇଁ ଯୋଗାଯୋଗ ବଟନ୍ ବ୍ୟବହାର କରନ୍ତୁ।",
      faqQuestion3: "ParaRobo ବିଭିନ୍ନ ଶିଳ୍ପ ସହିତ କାମ କରେ କି?",
      faqAnswer3: "ଆମର କାର୍ଯ୍ୟ ଏବଂ ପ୍ରଯୁକ୍ତିଗତ ଆଗ୍ରହ ବିଭିନ୍ନ କ୍ଷେତ୍ରରେ ବିସ୍ତାରିତ।",
      faqQuestion4: "ମୁଁ କିପରି ଯୋଗାଯୋଗ କରିପାରିବି?",
      faqAnswer4: "ଏହି ପୃଷ୍ଠାର ଯେକୌଣସି ଯୋଗାଯୋଗ ବଟନ୍ ଦ୍ୱାରା ଫର୍ମ ଖୋଲନ୍ତୁ।",

      finalEyebrow: "ଭବିଷ୍ୟତ ଏକ ଧାରଣାରୁ ଆରମ୍ଭ ହୁଏ",
      finalTitle: "ଆସନ୍ତୁ କିଛି",
      finalEmphasis: "ଅର୍ଥପୂର୍ଣ୍ଣ ଗଢ଼ିବା।",
      finalButton: "ଆଲୋଚନା ଆରମ୍ଭ କରନ୍ତୁ ↗",

      footerTagline: "ଚିନ୍ତାଧାରାରୁ ନବସୃଜନ।\nସମ୍ଭାବନାରୁ ବାସ୍ତବତା।",
      footerExplore: "ଅନୁସନ୍ଧାନ",
      footerDiscover: "ଆବିଷ୍କାର",
      footerConnect: "ଯୋଗାଯୋଗ",
      backTop: "ଉପରକୁ ଯାଆନ୍ତୁ ↑",

      serviceModalEyebrow: "ଆମ ସେବା ଦେଖନ୍ତୁ",
      serviceEnquire: "ଏହି ସେବା ବିଷୟରେ ପଚାରନ୍ତୁ ↗",
      contactEyebrow: "ଆସନ୍ତୁ ଆଲୋଚନା ଆରମ୍ଭ କରିବା",
      contactTitle: "ଆପଣଙ୍କ ଧାରଣା ବିଷୟରେ କୁହନ୍ତୁ।",
      contactDescription: "କିଛି ସୂଚନା ଦିଅନ୍ତୁ ଏବଂ ସମ୍ଭାବନା ଅନୁସନ୍ଧାନ କରିବା।",
      formName: "ପୂର୍ଣ୍ଣ ନାମ",
      formEmail: "ଇମେଲ୍ ଠିକଣା",
      formPhone: "ମୋବାଇଲ୍ ନମ୍ବର",
      formInterest: "ମୋର ଆଗ୍ରହ",
      formChoose: "ସେବା ବାଛନ୍ତୁ",
      formOther: "ଅନ୍ୟ",
      formMessage: "ଆପଣଙ୍କ ସନ୍ଦେଶ",
      formSubmit: "ଇମେଲ୍ କୁ ଆଗକୁ ବଢ଼ନ୍ତୁ ↗",

      robotFooter: "ParaRobo ଦ୍ୱାରା · ଆପଣଙ୍କ ଡିଜିଟାଲ୍ ସହାୟକ",
      robotGreeting: "ନମସ୍କାର! ଆପଣ କେମିତି ଅଛନ୍ତି? 👋\nମୁଁ ଆପଣଙ୍କ ParaRobo ସହାୟକ। ଆଜି ଆପଣ ୱେବସାଇଟ୍ ର କେଉଁ ବିଭାଗ ଦେଖିବାକୁ ଚାହାଁନ୍ତି?",
      robotPrompt: "ନିମ୍ନରୁ ଏକ ବିଭାଗ ବାଛନ୍ତୁ କିମ୍ବା ଏହାର ନାମ ଲେଖନ୍ତୁ।",
      robotPlaceholder: "ମୋତେ କିଛି ପଚାରନ୍ତୁ...",
      robotOnline: "ଅନଲାଇନ୍ · ସହାୟତା ପାଇଁ ପ୍ରସ୍ତୁତ",
      robotNotSure: "ମୁଁ ଆପଣଙ୍କ କଥା ବୁଝିପାରିଲି ନାହିଁ। ଦୟାକରି ନିମ୍ନରୁ ବିଭାଗ ବାଛନ୍ତୁ କିମ୍ବା Services, Industries, Odisha, About Us କିମ୍ବା FAQ ଲେଖନ୍ତୁ।",
      robotGoing: "ଭଲ! ଆପଣଙ୍କୁ ଏଠାକୁ ନେଉଛି:",
      robotThanks: "ଧନ୍ୟବାଦ! ଆପଣ ଆଉ କୌଣସି ବିଭାଗ ଦେଖିବାକୁ ଚାହାଁନ୍ତି କି?",
      robotHelp: "ମୁଁ ୱେବସାଇଟ୍ ଦେଖିବାରେ ଆପଣଙ୍କୁ ସାହାଯ୍ୟ କରିପାରିବି। ନିମ୍ନରୁ ଏକ ବିଭାଗ ବାଛନ୍ତୁ।",
      robotSections: [
        ["ମୁଖ୍ୟ ପୃଷ୍ଠା", "home"],
        ["ଓଡ଼ିଶା", "odisha"],
        ["ଆମ ବିଷୟରେ", "about"],
        ["ଆମ ଯାତ୍ରା", "journey"],
        ["ସେବା", "services"],
        ["ଶିଳ୍ପ", "industries"],
        ["ପ୍ରକ୍ରିୟା", "process"],
        ["FAQ", "faq"]
      ]
    }
  };


  /* =====================================================
     APPLY SELECTED LANGUAGE TO THE ENTIRE PAGE
  ===================================================== */

  let currentLanguage = "en";

  function translatePage(language) {
    currentLanguage = translations[language] ? language : "en";
    const dictionary = translations[currentLanguage];
    document.documentElement.lang = currentLanguage;
    const legal = {
      en: "Legal & Finance",
      hi: "कानून और वित्त",
      or: "ଆଇନ ଏବଂ ଅର୍ଥ"
    }[currentLanguage];
    $$("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (key === "industryLegal" || key === "industryFinance") {
        element.textContent = legal;
      } else if (typeof dictionary[key] === "string") {
        element.textContent = dictionary[key];
      }
    });
    const robotInput = $("#robotInput");
    if (robotInput) robotInput.placeholder = dictionary.robotPlaceholder;
    const robotOnlineText = $("#robotOnlineText");
    if (robotOnlineText) robotOnlineText.textContent = dictionary.robotOnline;
    if (languageSelect) languageSelect.value = currentLanguage;
    document.dispatchEvent(new CustomEvent("pararobo:languagechange", {
      detail: { language: currentLanguage }
    }));
  }
  if (languageSelect) {
    languageSelect.addEventListener("change", event => {
      translatePage(event.target.value);
    });
  }

  translatePage("en");


  /* =====================================================
     MOBILE NAVIGATION
  ===================================================== */

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    $$("a, button", mainNav).forEach(item => {
      item.addEventListener("click", () => {
        if (item.classList.contains("open-contact")) return;

        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", event => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }


  /* =====================================================
     HERO SLIDESHOW
  ===================================================== */

  const slides = $$(".hero-slide");
  const indicators = $("#heroIndicators");

  let slideIndex = 0;
  let slideTimer = null;

  function showSlide(index) {
    if (!slides.length) return;

    slideIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === slideIndex);
    });

    if (indicators) {
      $$("button", indicators).forEach((button, i) => {
        button.classList.toggle("active", i === slideIndex);
        button.setAttribute("aria-current",
          i === slideIndex ? "true" : "false");
      });
    }
  }

  function startSlideshow() {
    clearInterval(slideTimer);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    slideTimer = setInterval(() => {
      showSlide(slideIndex + 1);
    }, 3000);
  }

  if (slides.length) {

    if (indicators) {
      slides.forEach((slide, i) => {
        const button = document.createElement("button");

        button.type = "button";
        button.setAttribute("aria-label", `Show image ${i + 1}`);

        button.addEventListener("click", () => {
          showSlide(i);
          startSlideshow();
        });

        indicators.appendChild(button);
      });
    }

    showSlide(0);
    startSlideshow();

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        clearInterval(slideTimer);
      } else {
        startSlideshow();
      }
    });
  }


  /* =====================================================
     CONTACT MODAL
  ===================================================== */

  let lastFocusedElement = null;

  function openContact() {
    if (!contactModal) return;

    lastFocusedElement = document.activeElement;

    contactModal.classList.add("open");
    contactModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    setTimeout(() => {
      $("#fullName")?.focus();
    }, 150);
  }

  function closeContact() {
    if (!contactModal) return;

    contactModal.classList.remove("open");
    contactModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    lastFocusedElement?.focus?.();
  }

  $$(".open-contact").forEach(button => {
    button.addEventListener("click", openContact);
  });

  $$("[data-close-modal]").forEach(button => {
    button.addEventListener("click", closeContact);
  });


  /* =====================================================
     SERVICE MODAL
  ===================================================== */

  const serviceDetails = {

    robotics: {
      title: "Robotics & Engineering",
      text: "Explore robotic concepts, prototypes and engineering-led solutions. From concept development to integrating sensors, mechanisms and intelligent control, the focus is on turning practical challenges into working ideas."
    },

    ai: {
      title: "AI & Machine Learning",
      text: "Discover intelligent systems that can analyse information, recognise patterns and support better decisions. We explore practical AI and machine-learning applications shaped around real business and operational needs."
    },

    web: {
      title: "Web & App Development",
      text: "Build responsive websites, web platforms and mobile applications with clear user journeys, thoughtful interfaces and scalable foundations. Each experience is planned around the people who will use it."
    },

    stem: {
      title: "STEM & Innovation",
      text: "Encourage learning through making, testing and experimenting. STEM initiatives connect science, technology, engineering and mathematics with hands-on projects that build curiosity and creative problem-solving."
    },

    automation: {
      title: "Automation & IoT",
      text: "Connect devices, data and workflows to make processes more efficient. Explore sensor-based systems, connected products and automation ideas that reduce repetitive work and improve visibility."
    },

    design: {
      title: "Digital Experiences",
      text: "Create engaging digital experiences through user-centred design, visual systems and intuitive interactions. The goal is to make technology feel clear, useful and memorable."
    }
  };

  function openService(key) {
    const details = serviceDetails[key];

    if (!details || !serviceModal) return;

    lastFocusedElement = document.activeElement;

    $("#serviceTitle").textContent = details.title;
    $("#serviceDescription").textContent = details.text;

    serviceModal.classList.add("open");
    serviceModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    serviceModal.querySelector(".modal-close")?.focus();
  }

  function closeService() {
    if (!serviceModal) return;

    serviceModal.classList.remove("open");
    serviceModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    lastFocusedElement?.focus?.();
  }

  $$("[data-service]").forEach(button => {
    button.addEventListener("click", () => {
      openService(button.dataset.service);
    });
  });

  $$("[data-close-service]").forEach(button => {
    button.addEventListener("click", closeService);
  });

  $(".service-enquire")?.addEventListener("click", () => {
    closeService();
    openContact();
  });


  /* =====================================================
     WINDING ROAD — MOVING INDUSTRY LOGOS
  ===================================================== */

  const roadSvg = $(".road-svg");
  const roadPath = roadSvg?.querySelector(".road-line");
  const industryImages = $$(".industry-logo img");

  if (
    roadSvg &&
    roadPath &&
    typeof roadPath.getTotalLength === "function" &&
    typeof roadPath.getPointAtLength === "function" &&
    industryImages.length
  ) {

    const svgNS = "http://www.w3.org/2000/svg";
    const pathLength = roadPath.getTotalLength();

    const logoSize = 44;
    const speed = 58;
    const movingLogos = [];

    if (pathLength > 0) {

      let defs = roadSvg.querySelector("defs");

      if (!defs) {
        defs = document.createElementNS(svgNS, "defs");
        roadSvg.insertBefore(defs, roadSvg.firstChild);
      }

      industryImages.forEach((sourceImage, index) => {

        const source =
          sourceImage.currentSrc ||
          sourceImage.getAttribute("src");

        if (!source) return;

        const clipId = `road-logo-clip-${index}`;

        const clipPath = document.createElementNS(svgNS, "clipPath");
        clipPath.setAttribute("id", clipId);
        clipPath.setAttribute("clipPathUnits", "userSpaceOnUse");

        const clipCircle = document.createElementNS(svgNS, "circle");

        clipCircle.setAttribute("cx", String(logoSize / 2));
        clipCircle.setAttribute("cy", String(logoSize / 2));
        clipCircle.setAttribute("r", String(logoSize / 2 - 4));

        clipPath.appendChild(clipCircle);
        defs.appendChild(clipPath);

        const group = document.createElementNS(svgNS, "g");

        group.setAttribute("class", "road-moving-logo");
        group.setAttribute("aria-hidden", "true");

        const badge = document.createElementNS(svgNS, "circle");

        badge.setAttribute("cx", String(logoSize / 2));
        badge.setAttribute("cy", String(logoSize / 2));
        badge.setAttribute("r", String(logoSize / 2 - 1));
        badge.setAttribute("fill", "#ffffff");
        badge.setAttribute("stroke", "#176bff");
        badge.setAttribute("stroke-width", "2");

        const image = document.createElementNS(svgNS, "image");

        image.setAttribute("href", source);
        image.setAttribute("x", "4");
        image.setAttribute("y", "4");
        image.setAttribute("width", String(logoSize - 8));
        image.setAttribute("height", String(logoSize - 8));
        image.setAttribute("preserveAspectRatio", "xMidYMid meet");
        image.setAttribute("clip-path", `url(#${clipId})`);

        group.appendChild(badge);
        group.appendChild(image);

        roadSvg.appendChild(group);

        movingLogos.push({
          element: group,
          distance: (index / industryImages.length) * pathLength
        });

      });

      let previousTime = 0;
      let animationFrame = 0;

      function animateRoadLogos(timestamp) {

        if (!previousTime) previousTime = timestamp;

        const delta = Math.min(
          (timestamp - previousTime) / 1000,
          0.05
        );

        previousTime = timestamp;

        movingLogos.forEach(item => {

          item.distance =
            (item.distance + speed * delta) % pathLength;

          const point = roadPath.getPointAtLength(item.distance);

          item.element.setAttribute(
            "transform",
            `translate(${point.x - logoSize / 2}, ${point.y - logoSize / 2})`
          );

        });

        animationFrame = requestAnimationFrame(animateRoadLogos);
      }

      function startRoadAnimation() {

        if (
          !animationFrame &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          previousTime = 0;
          animationFrame = requestAnimationFrame(animateRoadLogos);
        }
      }

      function stopRoadAnimation() {

        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
          animationFrame = 0;
        }
      }

      startRoadAnimation();

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          stopRoadAnimation();
        } else {
          startRoadAnimation();
        }
      });

    }
  }


  /* =====================================================
     IMAGE GLOW INTERACTION
  ===================================================== */

  $$(".feature-image-wrap").forEach(box => {

    box.setAttribute("role", "button");
    box.setAttribute("tabindex", "0");
    box.setAttribute("aria-pressed", "false");

    function toggleImage() {

      const wasActive = box.classList.contains("is-glowing");

      $$(".feature-image-wrap").forEach(item => {
        item.classList.remove("is-glowing");
        item.setAttribute("aria-pressed", "false");
      });

      if (!wasActive) {
        box.classList.add("is-glowing");
        box.setAttribute("aria-pressed", "true");
      }
    }

    box.addEventListener("click", toggleImage);

    box.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleImage();
      }
    });

  });


  /* =====================================================
     INDUSTRY LOGO INTERACTION
  ===================================================== */

  $$(".industry-logo:not([aria-hidden='true'])").forEach(item => {

    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-pressed", "false");

    function toggleLogo() {

      const wasActive = item.classList.contains("is-glowing");

      $$(".industry-logo").forEach(logo => {
        logo.classList.remove("is-glowing");
        logo.setAttribute("aria-pressed", "false");
      });

      if (!wasActive) {
        item.classList.add("is-glowing");
        item.setAttribute("aria-pressed", "true");
      }
    }

    item.addEventListener("click", toggleLogo);

    item.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleLogo();
      }
    });

  });


  /* =====================================================
     ODISHA IMAGE GLOW
  ===================================================== */

  $$(".place-image").forEach(item => {
    item.addEventListener("click", () => {
      item.classList.toggle("is-glowing");
    });
  });


  /* =====================================================
     SCROLL REVEAL
  ===================================================== */

  const revealItems = $$(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => observer.observe(item));

  } else {

    revealItems.forEach(item => item.classList.add("visible"));

  }


  /* =====================================================
     SCROLL PROGRESS
  ===================================================== */

  function updateProgress() {

    if (!progress) return;

    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const amount = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progress.style.width = `${amount}%`;
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  updateProgress();


  /* =====================================================
     FAQ PLUS / MINUS
  ===================================================== */

  $$(".faq-list details").forEach(detail => {

    const symbol = $(".faq-symbol", detail);

    if (!symbol) return;

    detail.addEventListener("toggle", () => {
      symbol.textContent = detail.open ? "−" : "+";
    });

  });


  /* =====================================================
     ROBOT ASSISTANT — MULTILINGUAL VOICE GUIDE
  ===================================================== */

  const robotAssistant = $("#robotAssistant");
  const robotLauncher = $("#robotLauncher");
  const robotChat = $("#robotChat");
  const robotClose = $("#robotClose");
  const robotMessages = $("#robotMessages");
  const robotForm = $("#robotForm");
  const robotInput = $("#robotInput");

  // Odia recorded audio files
  // Recorded robot audio for all three languages
  const robotAudioFiles = {
    en: {
      greeting: "egreeting.mp3",
      prompt: "eprompt.mp3",
      about: "eabout.mp3",
      help: "ehelp.mp3",
      industries: "eindustries.mp3",
      notUnderstood: "enot-understood.mp3",
      odisha: "eodisha.mp3",
      services: "eservices.mp3",
      thanks: "ethanks.mp3"
    },
    hi: {
      greeting: "hgreetings.mp3",
      prompt: "hprompt.mp3",
      about: "habout.mp3",
      help: "hhelp.mp3",
      industries: "hindustries.mp3",
      notUnderstood: "hnot-understood.mp3",
      odisha: "hodisha.mp3",
      services: "hservices.mp3",
      thanks: "hthanks.mp3"
    },
    or: {
      greeting: "greetings.mp3",
      prompt: "oprompt.mp3",
      about: "oabout.mp3",
      help: "ohelp.mp3",
      industries: "oindustries.mp3",
      notUnderstood: "onot-understood.mp3",
      odisha: "oodisha.mp3",
      services: "oservices.mp3",
      thanks: "othanks.mp3"
    }
  };

  const ROBOT_AUDIO_PATH = "../audio/";


  let robotCurrentAudio = null;
  let robotAudioQueue = [];
  let robotIsPlayingAudio = false;

  function stopRobotAudio() {
    robotAudioQueue = [];
    robotIsPlayingAudio = false;

    if (robotCurrentAudio) {
      robotCurrentAudio.pause();
      robotCurrentAudio.currentTime = 0;
      robotCurrentAudio = null;
    }
  }

  function playNextRobotAudio() {
    if (robotIsPlayingAudio || robotAudioQueue.length === 0) return;

    const audioItem = robotAudioQueue.shift();
    const audioKey = audioItem.audioKey;
    const onEnded = audioItem.onEnded;

    const languageFiles = robotAudioFiles[currentLanguage];

    if (!languageFiles || !languageFiles[audioKey]) {
      onEnded?.();
      playNextRobotAudio();
      return;
    }

    const folder = {
      en: "english/",
      hi: "hindi/",
      or: "odia/"
    }[currentLanguage];

    robotIsPlayingAudio = true;

    const audio = new Audio(
      ROBOT_AUDIO_PATH + folder + languageFiles[audioKey]
    );

    robotCurrentAudio = audio;
    audio.volume = 1;

    let completed = false;

    function finishAudio() {
      if (completed) return;
      completed = true;

      robotCurrentAudio = null;
      robotIsPlayingAudio = false;

      onEnded?.();

      playNextRobotAudio();
    }

    audio.addEventListener("ended", finishAudio);

    audio.addEventListener("error", () => {
      console.error("Audio failed:", audio.src);
      finishAudio();
    });

    audio.play().catch(error => {
      console.warn("Audio playback failed:", error);
      finishAudio();
    });
  }

  function playRobotAudio(audioKey, onEnded = null) {
    if (!robotAudioFiles[currentLanguage]?.[audioKey]) {
      onEnded?.();
      return;
    }

    robotAudioQueue.push({
      audioKey,
      onEnded
    });

    playNextRobotAudio();
  }
  // Add microphone button if it does not already exist in HTML.
  let robotMic = $("#robotMic");

  if (robotForm && !robotMic) {
    robotMic = document.createElement("button");
    robotMic.type = "button";
    robotMic.id = "robotMic";
    robotMic.className = "robot-mic";
    robotMic.setAttribute("aria-label", "Start voice input");
    robotMic.title = "Speak to the assistant";

    robotMic.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="9" y="2" width="6" height="13" rx="3"
          fill="none" stroke="currentColor" stroke-width="1.8" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8"
          fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linecap="round" />
      </svg>`;

    const sendButton = robotForm.querySelector('button[type="submit"]');

    if (sendButton) {
      robotForm.insertBefore(robotMic, sendButton);
    } else {
      robotForm.appendChild(robotMic);
    }
  }

  let robotRecognition = null;
  let robotIsListening = false;
  let robotHasWelcomed = false;

  function getRobotSpeechLanguage() {
    return ({
      en: "en-IN",
      hi: "hi-IN",
      or: "or-IN"
    })[currentLanguage] || "en-IN";
  }

  function getRobotVoice() {
    if (!("speechSynthesis" in window)) return null;

    const voices = window.speechSynthesis.getVoices();

    const languagePrefix = getRobotSpeechLanguage()
      .split("-")[0]
      .toLowerCase();

    const matchingVoices = voices.filter(voice =>
      voice.lang.toLowerCase().startsWith(languagePrefix)
    );

    const preferredNames = [
      "female",
      "zira",
      "samantha",
      "heera",
      "veena",
      "susan",
      "karen",
      "moira",
      "tessa",
      "raveena",
      "lekha",
      "google हिन्दी"
    ];

    return matchingVoices.find(voice =>
      preferredNames.some(name =>
        voice.name.toLowerCase().includes(name)
      )
    ) || matchingVoices[0] || voices[0] || null;
  }

  // English/Hindi use browser speech.
  // Odia uses the supplied recorded audio files.
  function speakRobot(message, audioKey = null) {
    if (!message || !audioKey) return;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    playRobotAudio(audioKey);
  }

  function addRobotMessage(
    message,
    type = "bot",
    shouldSpeak = false,
    audioKey = null
  ) {
    if (!robotMessages) return null;

    const bubble = document.createElement("div");

    bubble.className =
      type === "user"
        ? "robot-message user"
        : "robot-message";

    bubble.textContent = message;

    robotMessages.appendChild(bubble);
    robotMessages.scrollTop = robotMessages.scrollHeight;

    if (type === "bot" && shouldSpeak) {
      speakRobot(message, audioKey);
    }

    return bubble;
  }

  function addRobotChoices() {
    if (!robotMessages) return;

    const dictionary = translations[currentLanguage];

    const choices = document.createElement("div");
    choices.className = "robot-choices";

    dictionary.robotSections.forEach(([label, section]) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "robot-choice";
      button.textContent = label;

      button.addEventListener("click", () => {
        addRobotMessage(label, "user");
        navigateRobot(section);
      });

      choices.appendChild(button);
    });

    robotMessages.appendChild(choices);
    robotMessages.scrollTop = robotMessages.scrollHeight;
  }
  function showRobotWelcome(shouldSpeak = true) {
    if (!robotMessages) return;

    const dictionary = translations[currentLanguage] || translations.en;

    stopRobotAudio();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    robotMessages.innerHTML = "";

    addRobotMessage(dictionary.robotGreeting);
    addRobotMessage(dictionary.robotPrompt);

    addRobotChoices();

    robotHasWelcomed = true;

    if (shouldSpeak) {
      playRobotAudio("greeting");
      playRobotAudio("prompt");
    }
  }

  function openRobot() {
    if (!robotAssistant || !robotChat) return;

    const alreadyOpen = robotAssistant.classList.contains("open");

    robotAssistant.classList.add("open");
    robotChat.classList.add("active");

    robotChat.setAttribute("aria-hidden", "false");

    robotLauncher?.setAttribute("aria-expanded", "true");

    if (!alreadyOpen || !robotHasWelcomed) {
      showRobotWelcome(true);
    }

    setTimeout(() => robotInput?.focus(), 250);
  }

  function stopRobotListening() {
    robotIsListening = false;

    robotMic?.classList.remove("listening");

    robotMic?.setAttribute(
      "aria-label",
      "Start voice input"
    );

    if (robotMic) {
      robotMic.title = "Speak to the assistant";
    }

    if (robotRecognition) {
      try {
        robotRecognition.stop();
      } catch (_) {
        // Already stopped.
      }
    }
  }

  function closeRobot() {
    if (!robotAssistant || !robotChat) return;

    stopRobotListening();
    stopRobotAudio();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    robotAssistant.classList.remove("open");
    robotChat.classList.remove("active");

    robotChat.setAttribute("aria-hidden", "true");

    robotLauncher?.setAttribute("aria-expanded", "false");
    robotLauncher?.focus();
  }

  robotLauncher?.addEventListener("click", () => {
    if (robotAssistant?.classList.contains("open")) {
      closeRobot();
    } else {
      openRobot();
    }
  });

  robotClose?.addEventListener("click", closeRobot);

  /* -----------------------------------------------------
     KEYWORD MATCHING — ENGLISH, HINDI AND ODIA
  ----------------------------------------------------- */

  const sectionAliases = {
    home: [
      "home", "homepage", "main page", "start",
      "मुख्य पृष्ठ", "होम",
      "ମୁଖ୍ୟ ପୃଷ୍ଠା", "ଆରମ୍ଭ"
    ],

    odisha: [
      "odisha", "orissa", "discover odisha",
      "ओडिशा", "उड़ीसा", "ଓଡ଼ିଶା"
    ],

    about: [
      "about", "about us", "company", "who we are",
      "हमारे बारे में", "हमारे बारेमे",
      "ଆମ ବିଷୟରେ"
    ],

    journey: [
      "journey", "our journey", "road", "story",
      "यात्रा", "हमारी यात्रा",
      "ଯାତ୍ରା", "ଆମ ଯାତ୍ରା"
    ],

    services: [
      "service", "services", "what you do",
      "what do you offer",
      "सेवा", "सेवाएं", "सेवाएँ", "सर्विस",
      "ସେବା", "ସର୍ଭିସ"
    ],

    industries: [
      "industry", "industries", "sector", "sectors",
      "agriculture", "cybersecurity", "healthcare",
      "hospitality", "legal", "finance", "media",
      "real estate", "startups",
      "उद्योग", "इंडस्ट्री", "इंडस्ट्रीज", "कृषि",
      "स्वास्थ्य",
      "ଶିଳ୍ପ", "ଇଣ୍ଡଷ୍ଟ୍ରି", "କୃଷି"
    ],

    process: [
      "process", "our process", "how you work", "workflow",
      "प्रक्रिया", "हमारी प्रक्रिया",
      "ପ୍ରକ୍ରିୟା", "ଆମ ପ୍ରକ୍ରିୟା"
    ],

    faq: [
      "faq", "frequently asked", "question", "questions",
      "सवाल", "प्रश्न", "सामान्य प्रश्न",
      "ପ୍ରଶ୍ନ", "ସାଧାରଣ ପ୍ରଶ୍ନ"
    ],

    innovation: [
      "future", "innovation", "technology future",
      "भविष्य", "नवाचार",
      "ଭବିଷ୍ୟତ", "ନବସୃଜନ"
    ]
  };

  function findRobotSection(message) {
    const input = message.toLocaleLowerCase().trim();

    const matches = Object.entries(sectionAliases)
      .flatMap(([section, aliases]) =>
        aliases.map(alias => ({ section, alias }))
      )
      .sort((a, b) => b.alias.length - a.alias.length);

    for (const item of matches) {
      if (input.includes(item.alias.toLocaleLowerCase())) {
        return item.section;
      }
    }

    return null;
  }

  function navigateRobot(section) {
    const dictionary = translations[currentLanguage];

    const target = document.getElementById(section);

    if (!target) {
      addRobotMessage(
        dictionary.robotNotSure,
        "bot",
        true,
        "notUnderstood"
      );

      addRobotChoices();
      return;
    }

    const sectionName = {
      home: dictionary.navHome,
      odisha: dictionary.navOdisha,
      about: dictionary.navAbout,
      journey: dictionary.navJourney,
      services: dictionary.navServices,
      industries: dictionary.navIndustries,
      process: dictionary.navProcess,
      faq: dictionary.navFaq,
      innovation: dictionary.futureEyebrow
    }[section] || section;

    const audioKey = {
      odisha: "odisha",
      about: "about",
      services: "services",
      industries: "industries"
    }[section] || null;

    stopRobotListening();

    // Stop any previous greeting or response audio.
    stopRobotAudio();

    // Display the navigation message without starting audio twice.
    addRobotMessage(
      `${dictionary.robotGoing} ${sectionName}`,
      "bot",
      false
    );

    function finishNavigation() {
      closeRobot();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    if (audioKey) {
      // Wait until the recorded MP3 finishes before closing.
      playRobotAudio(audioKey, finishNavigation);
    } else {
      // Sections without dedicated MP3 files.
      setTimeout(finishNavigation, 850);
    }
  }
  function handleRobotInput(message) {
    const dictionary = translations[currentLanguage];

    const cleanMessage = String(message || "").trim();

    if (!cleanMessage) return;

    addRobotMessage(cleanMessage, "user");

    const lower = cleanMessage.toLocaleLowerCase();

    if (
      /^(hi|hello|hey|namaste|नमस्ते|नमस्कार|ନମସ୍କାର|ହେଲୋ)/i
        .test(lower)
    ) {
      addRobotMessage(
        dictionary.robotGreeting,
        "bot",
        true,
        "greeting"
      );

      addRobotChoices();
      return;
    }

    // Section keyword detection comes before general responses.
    const section = findRobotSection(cleanMessage);

    if (section) {
      navigateRobot(section);
      return;
    }

    if (
      lower.includes("thank") ||
      lower.includes("धन्यवाद") ||
      lower.includes("ଧନ୍ୟବାଦ")
    ) {
      addRobotMessage(
        dictionary.robotThanks,
        "bot",
        true,
        "thanks"
      );

      addRobotChoices();
      return;
    }

    if (
      lower.includes("help") ||
      lower.includes("मदद") ||
      lower.includes("ସାହାଯ୍ୟ")
    ) {
      addRobotMessage(
        dictionary.robotHelp,
        "bot",
        true,
        "help"
      );

      addRobotChoices();
      return;
    }

    addRobotMessage(
      dictionary.robotNotSure,
      "bot",
      true,
      "notUnderstood"
    );

    addRobotChoices();
  }

  robotForm?.addEventListener("submit", event => {
    event.preventDefault();

    const message = robotInput?.value || "";

    if (!message.trim()) return;

    robotInput.value = "";

    handleRobotInput(message);
  });

  /* -----------------------------------------------------
     SPEECH RECOGNITION — MICROPHONE INPUT
  ----------------------------------------------------- */

  const SpeechRecognitionAPI =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (SpeechRecognitionAPI && robotMic) {
    robotRecognition = new SpeechRecognitionAPI();

    robotRecognition.continuous = false;
    robotRecognition.interimResults = false;
    robotRecognition.maxAlternatives = 3;

    robotRecognition.onstart = () => {
      robotIsListening = true;

      robotMic.classList.add("listening");

      robotMic.setAttribute(
        "aria-label",
        "Stop voice input"
      );

      robotMic.title = "Listening...";

      const listeningMessages = {
        en: "I'm listening. Tell me which section you want to explore.",

        hi: "मैं सुन रही हूँ। बताइए आप कौन-सा सेक्शन देखना चाहते हैं।",

        or: "ମୁଁ ଶୁଣୁଛି। ଆପଣ କେଉଁ ବିଭାଗ ଦେଖିବାକୁ ଚାହାଁନ୍ତି କୁହନ୍ତୁ।"
      };

      addRobotMessage(
        listeningMessages[currentLanguage] ||
        listeningMessages.en
      );
    };

    robotRecognition.onresult = event => {
      const result =
        event.results[event.results.length - 1];

      const transcript =
        result?.[0]?.transcript || "";

      stopRobotListening();

      if (robotInput) {
        robotInput.value = transcript;
      }

      handleRobotInput(transcript);
    };

    robotRecognition.onerror = event => {
      stopRobotListening();

      if (event.error === "aborted") return;

      const errorMessages = {
        en: "I couldn't hear you clearly. Please check microphone permission and try again.",

        hi: "मुझे आपकी आवाज़ साफ़ सुनाई नहीं दी। माइक्रोफ़ोन की अनुमति जाँचें और फिर कोशिश करें।",

        or: "ମୁଁ ଆପଣଙ୍କ କଥା ସ୍ପଷ୍ଟ ଶୁଣିପାରିଲି ନାହିଁ। ମାଇକ୍ରୋଫୋନ୍ ଅନୁମତି ଯାଞ୍ଚ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।"
      };

      addRobotMessage(
        errorMessages[currentLanguage] || errorMessages.en,
        "bot",
        true,
        "notUnderstood"
      );
    };

    robotRecognition.onend = () => {
      robotIsListening = false;

      robotMic.classList.remove("listening");

      robotMic.setAttribute(
        "aria-label",
        "Start voice input"
      );

      robotMic.title = "Speak to the assistant";
    };

    robotMic.addEventListener("click", () => {
      if (robotIsListening) {
        stopRobotListening();
        return;
      }

      stopRobotAudio();

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      robotRecognition.lang = getRobotSpeechLanguage();

      try {
        robotRecognition.start();
      } catch (error) {
        console.warn(
          "Robot microphone could not start:",
          error
        );

        addRobotMessage(
          "The microphone is busy. Please try again.",
          "bot",
          true
        );
      }
    });

  } else if (robotMic) {
    robotMic.addEventListener("click", () => {
      const unsupportedMessages = {
        en: "Voice input is not supported by this browser. Please use the latest Google Chrome.",

        hi: "यह ब्राउज़र वॉइस इनपुट को सपोर्ट नहीं करता। कृपया Google Chrome का उपयोग करें।",

        or: "ଏହି ବ୍ରାଉଜର୍ ଭଏସ୍ ଇନପୁଟ୍ ସମର୍ଥନ କରେ ନାହିଁ। Google Chrome ବ୍ୟବହାର କରନ୍ତୁ।"
      };

      addRobotMessage(
        unsupportedMessages[currentLanguage] ||
        unsupportedMessages.en,
        "bot",
        true
      );
    });
  }

  // Stop audio and speech when the visitor changes language.
  document.addEventListener(
    "pararobo:languagechange",
    () => {
      stopRobotListening();
      stopRobotAudio();

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      if (robotChat?.classList.contains("active")) {
        showRobotWelcome(true);
      }
    }
  );

  /* =====================================================
     CONTACT FORM VALIDATION
  ===================================================== */

  const contactForm = $("#contactForm");
  const nameInput = $("#fullName");
  const emailInput = $("#email");
  const phoneInput = $("#phone");
  const formStatus = $("#formStatus");

  function titleCaseName(value) {

    return value
      .trim()
      .replace(/\s+/g, " ")
      .toLocaleLowerCase("en-IN")
      .replace(/(^|[\s'-])([a-z])/g, (_, separator, letter) =>
        separator + letter.toLocaleUpperCase("en-IN")
      );

  }

  if (nameInput) {

    nameInput.addEventListener("blur", () => {
      nameInput.value = titleCaseName(nameInput.value);
      nameInput.setCustomValidity("");
    });

    nameInput.addEventListener("input", () => {
      nameInput.setCustomValidity("");
    });

  }

  function validateEmail() {

    if (!emailInput) return true;

    const email = emailInput.value.trim();

    const validEmail =
      /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i.test(email);

    emailInput.setCustomValidity(
      validEmail
        ? ""
        : "Please enter a valid email address."
    );

    return validEmail;
  }

  if (emailInput) {
    emailInput.addEventListener("input", validateEmail);
    emailInput.addEventListener("blur", validateEmail);
  }

  function validatePhone() {

    if (!phoneInput) return true;

    const phone = phoneInput.value.trim();

    let message = "";

    if (!phone) {
      message = "Please enter your 10-digit mobile number.";
    } else if (!/^[6-9]/.test(phone)) {
      message = "Indian mobile numbers must start with 6, 7, 8 or 9.";
    } else if (!/^[6-9][0-9]{9}$/.test(phone)) {
      message = "Please enter exactly 10 digits after +91.";
    }

    phoneInput.setCustomValidity(message);

    return !message;
  }

  if (phoneInput) {

    phoneInput.addEventListener("input", () => {

      phoneInput.value = phoneInput.value
        .replace(/\D/g, "")
        .slice(0, 10);

      validatePhone();

    });

    phoneInput.addEventListener("blur", validatePhone);

  }


  /* =====================================================
     CONTACT FORM SUBMISSION
  ===================================================== */

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (nameInput) {
        nameInput.value = titleCaseName(nameInput.value);
      }

      const emailValid = validateEmail();
      const phoneValid = validatePhone();

      if (
        !emailValid ||
        !phoneValid ||
        !contactForm.reportValidity()
      ) {

        if (formStatus) {
          formStatus.textContent = !emailValid
            ? "Please enter a valid email address."
            : "Please enter a valid 10-digit Indian mobile number.";
          formStatus.className = "form-status error";
        }

        return;
      }

      const name = nameInput?.value.trim() || "";
      const email = emailInput?.value.trim() || "";
      const phone = phoneInput?.value.trim() || "";

      const interest =
        $("#interest")?.value || "Not specified";

      const message =
        $("#message")?.value.trim() || "";

      const subject = encodeURIComponent(
        `Website enquiry — ${interest}`
      );

      const body = encodeURIComponent(
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Phone: +91 ${phone}\n` +
        `Interest: ${interest}\n\n` +
        `Message:\n${message}`
      );

      if (formStatus) {
        formStatus.textContent =
          "Opening your email application...";
        formStatus.className = "form-status success";
      }

      window.location.href =
        `mailto:info@pararobo.in?subject=${subject}&body=${body}`;

    });

  }


  /* =====================================================
     WHATSAPP BUTTON
     REPLACE THE NUMBER BELOW WITH THE BUSINESS NUMBER.
     Use country code + number, without + or spaces.
     Example format: 919876543210
  ===================================================== */

  const whatsappButton = $("#whatsappButton");

  const officialWhatsAppNumber = "";

  if (whatsappButton) {

    if (officialWhatsAppNumber.trim()) {

      whatsappButton.href =
        `https://wa.me/${officialWhatsAppNumber}?text=${encodeURIComponent(
          "Hello ParaRobo, I would like to discuss a project."
        )}`;

    } else {

      // Until the real business number is supplied,
      // open the website contact form instead.
      whatsappButton.addEventListener("click", event => {
        event.preventDefault();
        openContact();
      });

    }

  }


  /* =====================================================
     ESCAPE KEY CLOSES OPEN PANELS
  ===================================================== */

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeContact();
      closeService();

      if (robotAssistant?.classList.contains("open")) {
        closeRobot();
      }

    }

  });


  /* =====================================================
     END
  ===================================================== */

});
