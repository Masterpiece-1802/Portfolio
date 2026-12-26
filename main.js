/* =========================================================
   Mohit Raju Shirsath — Portfolio Interactive Logic
   Themes: Cyber Obsidian (Dark Default) & Royal Jewel (Light)
   Features: EN/HI/MR i18n, Vanta.js, Scroll Reveal, Counters,
   3D Tilt & Spotlight, Timeline Draw, Case-Study Modal
   ========================================================= */

const STORAGE_THEME_KEY = "portfolio-theme";
const STORAGE_LANG_KEY = "portfolio-lang";

const LANG_LABELS = {
  en: "EN",
  hi: "हिं",
  mr: "मरा",
};

const TRANSLATIONS = {
  en: {
    page_title: "Mohit Raju Shirsath | Oracle JDE CNC at LTM & Founder of Rupraj",
    skip_to_content: "Skip to main content",
    nav_home: "Home",
    nav_about: "About",
    nav_skills: "Skills",
    nav_achievements: "Achievements",
    nav_projects: "Projects",
    nav_contact: "Contact",

    chapter_01: "01 // The Journey",
    chapter_02: "02 // The Arsenal",
    chapter_03: "03 // Milestones",
    chapter_04: "04 // Selected Work",
    chapter_05: "05 // Let's Connect",
    scroll_cue: "Scroll to explore",

    hero_badge: '<i class="fas fa-terminal"></i> Oracle JDE CNC at LTM &bull; Rupraj Founder',
    hero_greeting: "Hi, I'm",
    hero_name: "Mohit Raju Shirsath",
    hero_bio:
      "A passionate Computer Engineering graduate from Nashik, Maharashtra working in Oracle JDE CNC at LTM (formerly LTIMindtree). Founder of Rupraj, a Udyam-registered independent web studio crafting high-performance digital experiences.",
    hero_cta_contact: "Get In Touch",
    hero_cta_resume: "Download Resume",
    hero_cta_projects: "View Projects",
    typed_strings: [
      "Oracle JDE CNC at LTM",
      "Founder of Rupraj Studio",
      "SIH 2024 National Winner",
      "Computer Engineer",
      "State Level Sea Swimmer",
      "GATE CS Qualified",
    ],

    about_title: "About Me",
    about_subtitle:
      "Computer Engineering graduate with a passion for enterprise technology, custom web craft, and pushing boundaries both in code and in life.",
    about_heading: "From Nashik to the World of Technology",
    about_p1:
      "I'm a dedicated Computer Engineer from Amrutvahini College of Engineering. Currently working in Oracle JDE CNC (JD Edwards EnterpriseOne) at LTM (formerly LTIMindtree), supporting mission-critical enterprise systems and reliability.",
    about_p2:
      "Alongside enterprise IT, I founded Rupraj (rupraj.co.in) — a Udyam-registered MSME independent web studio building thoughtful, fast, custom websites for foundations, celebrations, and businesses worldwide.",
    about_p3:
      "My journey is built on discipline, resilience, and curiosity. As a state-level swimmer who has completed 2km and 5km sea swims, I bring the same determination to every engineering challenge.",
    stat_cgpa: "College CGPA",
    stat_wins: "Competition Wins",
    stat_swim: "Sea Swim",

    exp_heading: "Professional Journey",
    exp_ltm_title: 'LTM <span class="org-note">(formerly LTIMindtree)</span>',
    exp_ltm_period: "Nov 2025 - Present | Oracle JDE CNC",
    exp_ltm_desc:
      "Working in Oracle JD Edwards EnterpriseOne CNC administration, managing enterprise environments, package deployments, system health, and Oracle-backed solutions.",
    exp_ih_title: "Innovations Hub Nashik",
    exp_ih_period: "Jan 2024 | AWS / DevOps Intern",
    exp_ih_desc:
      "Hands-on experience with AWS services, CI/CD pipelines, and DevOps practices.",

    edu_heading: "Education",
    edu_avcoe_title: "Amrutvahini College of Engineering",
    edu_avcoe_period: "2021 - 2025 | B.E. Computer Engineering",
    edu_hs_title: "Shree A P Patel HighSchool",
    edu_hs_period: "2019 - 2021 | High School",
    edu_db_title: "Don Bosco School",
    edu_db_period: "2009 - 2019 | School",
    label_cgpa: "CGPA:",
    label_percentage: "Percentage:",
    label_rank: "Rank:",

    skills_title: "Skills & Expertise",
    skills_subtitle:
      "Enterprise ERP administration, software engineering, and web development skills gained through work, studio projects, and education.",
    skill_type_erp: "Enterprise ERP",
    skill_type_db: "Database",
    skill_type_backend: "Backend",
    skill_type_cloud: "Cloud",
    skill_type_ops: "Operations",
    skill_type_frontend: "Frontend",
    skill_type_prog: "Programming",
    skill_type_analytics: "Analytics",
    skill_type_pm: "Project Mgmt",

    languages_title: "Languages",
    lang_en_name: "English",
    lang_en_level: "Professional Proficiency",
    lang_hi_name: "Hindi",
    lang_hi_level: "Native Speaker",
    lang_mr_name: "Marathi",
    lang_mr_level: "Native Speaker",
    lang_braille_name: "Braille",
    lang_braille_level: "Basic Knowledge",

    ach_title: "Achievements",
    ach_subtitle:
      "Recognition and accomplishments in academics, national technology competitions, and beyond.",
    ach_sih24_title: "Smart India Hackathon 2024 Winner",
    ach_sih24_desc:
      "Led a team to victory in the national-level Smart India Hackathon 2024 with an innovative tech solution addressing a critical government problem.",
    ach_sih24_reward: "Reward: ₹1,00,000 cash prize + Internship offers",
    ach_sih24_cert: "Certificate of Excellence - National Level Winner",
    ach_sih22_title: "Smart India Hackathon 2022 Grand Finalist",
    ach_sih22_desc:
      "Selected as a grand finalist among top teams nationwide. Presented our solution to industry experts and government officials.",
    ach_sih22_cert: "Certificate of Participation - Grand Finalist",
    ach_gate_title: "GATE CS Qualified",
    ach_gate_desc:
      "Successfully qualified the Graduate Aptitude Test in Engineering (GATE) in Computer Science, demonstrating strong fundamentals.",
    ach_gate_cert: "GATE CS Qualified Certificate",
    ach_swim_title: "State Level Swimmer",
    ach_swim_desc:
      "Completed 2km and 5km long-distance sea swimming competitions at state level, demonstrating discipline and endurance.",
    ach_swim_cert: "Swimming Achievement Certificates",
    btn_view_cert: "View Certificate",
    btn_view_certs: "View Certificates",
    btn_more_ach: "More Achievements",
    btn_show_less: "Show Less",
    ach_sm1_title: "High School Topper",
    ach_sm1_desc: "Rank 1 in High School with 88.83%",
    ach_sm2_title: "Academic Excellence",
    ach_sm2_desc: "90.60% in School (Don Bosco)",
    ach_sm3_title: "MSME Founder",
    ach_sm3_desc: "Udyam-registered Rupraj Web Studio",
    ach_sm4_title: "Open Water Swimming",
    ach_sm4_desc: "2km & 5km sea swimming completions",

    proj_title: "Projects",
    proj_subtitle:
      "Live web studios, interactive celebration platforms, NGO portals, and wellness applications I've designed and shipped.",
    filter_all: "All Projects",
    filter_studio: "Studio & SaaS",
    filter_webapp: "Web Apps",
    filter_social: "NGO & Social",
    status_live: "Live",
    status_web: "Web Project",
    badge_msme: "MSME Registered",
    badge_product: "Rupraj Product",
    badge_ecommerce: "E-Commerce Store",
    badge_ngo: "NGO Client",
    badge_wellness: "Wellness App",
    badge_creative: "Literary Atelier",
    btn_visit_site: "Visit Live Site",
    btn_case_study: "Case Study",

    proj_rupraj_role: "Founder & Lead Dev &bull; UDYAM-MH-23-0456834",
    proj_rupraj_title: "Rupraj &mdash; Independent Web Studio",
    proj_rupraj_desc:
      "My Udyam-registered MSME independent web studio building custom, fast, and memorable websites for foundations, celebrations, and businesses worldwide. Features dark/light themes and EN / मराठी / हिन्दी language support.",
    proj_wish_meta: "Interactive Celebration Platform",
    proj_wish_title: "WishSite",
    proj_wish_desc:
      "Create personal, interactive wish-sites for birthdays, anniversaries, and milestones — blow out a candle with your mic, pop balloons, reveal photos & hidden messages. Free preview with one-time pricing starting at ₹49.",
    proj_col_meta: "Handmade Storefront by Rupraj",
    proj_col_title: "Rupraj Collection",
    proj_col_desc:
      "E-commerce storefront showcasing 51 handcrafted, washable & reusable woolen rangolis from Nashik — complete with live stock badges, cart & quick view, order tracking, WhatsApp checkout, and EN / हिं / म support.",
    proj_prem_meta: "Community & Elderly Care",
    proj_prem_title: "Prem Foundation Nashik",
    proj_prem_desc:
      "Official website for Prem Foundation Nashik, an NGO empowering communities since 2012 through rural education, women's livelihood programs, and elderly care at Premangan Old Age Home.",
    proj_hap_meta: "Team Captivators &bull; AVCOE",
    proj_hap_title: "Happitude",
    proj_hap_desc:
      'An interactive happiness and mental wellness web app ("How Happy Are You?") featuring a self-assessment quiz, practical mood-boosting insights, activities, curated quotes, and daily positivity tips.',
    proj_verse_meta: "Shayari, Ghazals & Poetry Studio",
    proj_verse_title: "VerseCraft",
    proj_verse_desc:
      "A literary atelier to craft, illustrate, recite, and share museum-grade shayari, ghazals, nazms, and poetry across English, Hinglish, Hindi, Urdu (Nastaliq), and Marathi — with AI Muse, semantic mood search, and live Mehfil rooms.",

    contact_title: "Get In Touch",
    contact_subtitle:
      "Open to enterprise opportunities, custom website inquiries through Rupraj, and interesting collaborations. Feel free to reach out!",
    contact_info_heading: "Contact Information",
    contact_info_desc:
      "Whether you have a project in mind, want to collaborate, or just want to say hello, I'd love to hear from you!",
    contact_loc_label: "Location",
    contact_loc_val: "Nashik, Maharashtra, India",
    contact_email_label: "Email",
    contact_studio_label: "Studio:",
    contact_response_time: "Response time: Within 24 hours",
    contact_connect_label: "Connect With Me",

    form_heading: "Send a Message",
    form_desc:
      "Have a question or want to work together? Fill out the form below and I'll get back to you as soon as possible.",
    form_name: "Your Name",
    form_email: "Your Email",
    form_subject: "Subject",
    form_message: "Your Message",
    form_submit: "Send Message",
    form_sent: "Message Sent!",

    footer_copy: "&copy; 2026 Mohit Raju Shirsath. All rights reserved.",
    footer_made:
      'Designed with passion &amp; code in Nashik &bull; Powered by <a href="https://rupraj.co.in" target="_blank" rel="noopener noreferrer" class="footer-link">Rupraj</a>',
    resume_tooltip: "Download Resume",

    theme_to_light: "Switch to royal light theme",
    theme_to_dark: "Switch to cyber dark theme",
    cert_preview_prefix: "Certificate Preview",
    cert_desc_label: "Description",
    cert_details_label: "Details",
    cert_note:
      "Official verified certificate available on request during hiring or verification.",
    certificates: {
      sih2024: {
        title: "Smart India Hackathon 2024 - Winner",
        description:
          "Certificate of Excellence awarded for winning the Smart India Hackathon 2024 at national level.",
        details:
          "Issued by: Ministry of Education, Government of India<br>Date: August 2024<br>Award: National Level Winner<br>Category: Software Edition<br>Role: Team Lead",
      },
      sih2022: {
        title: "Smart India Hackathon 2022 - Grand Finalist",
        description:
          "Certificate of Participation as Grand Finalist in Smart India Hackathon 2022.",
        details:
          "Issued by: Ministry of Education, Government of India<br>Date: August 2022<br>Achievement: Grand Finalist<br>Category: Software Edition<br>Role: Technical Lead",
      },
      gate: {
        title: "GATE CS Qualified",
        description:
          "Graduate Aptitude Test in Engineering (GATE) qualified in Computer Science.",
        details:
          "Issued by: Indian Institute of Science, Bangalore<br>Year: 2024<br>Score: Qualified<br>Paper: Computer Science & IT",
      },
      swimming: {
        title: "State Level Swimming Certificates",
        description:
          "Certificates for completing 2km and 5km long-distance sea swimming competitions.",
        details:
          "Issued by: Maharashtra State Swimming Association<br>Events: 2km & 5km Sea Swimming<br>Years: 2022, 2023<br>Category: Open Water Swimming",
      },
    },
    project_cases: {
      rupraj: {
        domain: "rupraj.co.in • MSME UDYAM-MH-23-0456834",
        title: "Rupraj — Independent Web Studio",
        summary:
          "Founded as a Micro Enterprise registered under Udyam (Government of India MSME), Rupraj crafts custom, fast, and story-driven websites for NGOs, celebration products, and ambitious businesses worldwide.",
        highlights: [
          "Official MSME Micro Enterprise registration (NIC 62012 - Web-page designing).",
          "Built with Light/Dark theming and English, Marathi & Hindi language support.",
          "Flagship studio behind Rupraj Collection, WishSite, VerseCraft & Prem Foundation Nashik.",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "SEO & Schema", "Multilingual", "Cloudflare"],
        url: "https://rupraj.co.in/",
      },
      wishsite: {
        domain: "wishsite.in • Rupraj Product",
        title: "WishSite — Interactive Celebrations",
        summary:
          "A playful alternative to static greeting cards: users craft personalized celebration links where loved ones blow out a birthday candle using their microphone, pop balloons, and uncover hidden photos & notes.",
        highlights: [
          "Real-time Web Audio API candle blowing interaction with mobile support.",
          "No forced account sign-up — free preview and permanent link sharing.",
          "Simple one-time pricing starting at ₹49 with WhatsApp & social sharing.",
        ],
        tech: ["Web Audio API", "Interactive UI", "JavaScript", "WhatsApp Share", "EN / हिं"],
        url: "https://wishsite.in/",
      },
      ruprajcollection: {
        domain: "ruprajcollection.pages.dev • E-Commerce Store",
        title: "Rupraj Collection — Handmade Woolen Rangoli",
        summary:
          "A full e-commerce storefront crafted by Rupraj for handmade, washable & reusable woolen rangolis from Nashik — featuring 51 artisanal designs including Lakshmi Pavle, Swastik Chaurang covers, Umbra Patti runners, and 4-ft mandalas.",
        highlights: [
          "51 handcrafted designs with live stock badges, quick view, and shopping cart.",
          "Order tracking, returns/shipping policies, and WhatsApp order assistance.",
          "Full English, Hindi & Marathi switching with free Pan-India delivery on ₹999+.",
        ],
        tech: ["E-Commerce UI", "Live Stock & Cart", "EN / हिं / म", "Cloudflare Pages"],
        url: "https://ruprajcollection.pages.dev/",
      },
      prem: {
        domain: "premfoundation.co.in • NGO Client",
        title: "Prem Foundation Nashik",
        summary:
          "A warm, accessible digital home for Prem Foundation Nashik — an NGO uplifting communities since 2012 through rural education, women's livelihood initiatives, and compassionate care at Premangan Old Age Home.",
        highlights: [
          "Clear storytelling across community care, education, and livelihood programs.",
          "Mobile-first responsive layout designed for donors, families, and volunteers.",
          "Search-optimized metadata for strong local Nashik discoverability.",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "Responsive Design", "Local SEO"],
        url: "https://premfoundation.co.in/",
      },
      happitude: {
        domain: "happitude.pages.dev • Team Captivators",
        title: "Happitude — Mental Wellness Web App",
        summary:
          "Created by Team Captivators at Amrutvahini College of Engineering, Happitude invites visitors to reflect with an interactive happiness self-test and explore practical insights, mood-boosting activities, and uplifting quotes.",
        highlights: [
          "Interactive 'How Happy Are You?' self-assessment quiz flow.",
          "Dedicated sections for Insights, Activities, Quotes, and daily positivity Tips.",
          "Fast global static delivery powered by Cloudflare Pages.",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "Quiz Engine", "Cloudflare Pages"],
        url: "https://happitude.pages.dev/",
      },
      versecraft: {
        domain: "versecraft.pages.dev • Literary Atelier",
        title: "VerseCraft — Shayari, Ghazals & Poetry",
        summary:
          "A museum-grade literary atelier crafted by Rupraj to write, illustrate, recite, and share shayari, ghazals, nazms, and poetry across English, Hinglish, Hindi (Devanagari), Urdu (Nastaliq), and Marathi — completely free on the web.",
        highlights: [
          "Interactive Canvas Studio for framing verses into shareable art.",
          "Free AI Muse assistant and Vectorize semantic mood search.",
          "Live Mehfil poetry rooms supporting 5 scripts and languages.",
        ],
        tech: ["Canvas Studio", "AI Muse", "Vector Mood Search", "Live Mehfil", "Cloudflare Pages"],
        url: "https://versecraft.pages.dev/",
      },
    },
  },

  hi: {
    page_title: "मोहित राजू शिरसाठ | LTM में Oracle JDE CNC और Rupraj के संस्थापक",
    skip_to_content: "मुख्य सामग्री पर जाएँ",
    nav_home: "होम",
    nav_about: "परिचय",
    nav_skills: "कौशल",
    nav_achievements: "उपलब्धियाँ",
    nav_projects: "प्रोजेक्ट्स",
    nav_contact: "संपर्क",

    chapter_01: "01 // मेरी यात्रा",
    chapter_02: "02 // कौशल समूह",
    chapter_03: "03 // प्रमुख उपलब्धियाँ",
    chapter_04: "04 // चयनित कार्य",
    chapter_05: "05 // संपर्क करें",
    scroll_cue: "नीचे स्क्रॉल करें",

    hero_badge: '<i class="fas fa-terminal"></i> LTM में Oracle JDE CNC &bull; Rupraj संस्थापक',
    hero_greeting: "नमस्ते, मैं हूँ",
    hero_name: "मोहित राजू शिरसाठ",
    hero_bio:
      "नाशिक, महाराष्ट्र से कंप्यूटर इंजीनियरिंग स्नातक। वर्तमान में LTM (पूर्व में LTIMindtree) में Oracle JDE CNC में कार्यरत। Rupraj (उद्यम-पंजीकृत MSME वेब स्टूडियो) का संस्थापक, जहाँ हम तेज़ और आधुनिक वेबसाइट बनाते हैं।",
    hero_cta_contact: "संपर्क करें",
    hero_cta_resume: "रिज़्यूमे डाउनलोड करें",
    hero_cta_projects: "प्रोजेक्ट्स देखें",
    typed_strings: [
      "LTM में Oracle JDE CNC",
      "Rupraj स्टूडियो संस्थापक",
      "SIH 2024 राष्ट्रीय विजेता",
      "कंप्यूटर इंजीनियर",
      "राज्य स्तरीय समुद्री तैराक",
      "GATE CS उत्तीर्ण",
    ],

    about_title: "मेरे बारे में",
    about_subtitle:
      "एंटरप्राइज़ टेक्नोलॉजी, कस्टम वेब डिज़ाइन और कोडिंग व जीवन दोनों में नई ऊँचाइयों को छूने के प्रति उत्साही कंप्यूटर इंजीनियर।",
    about_heading: "नाशिक से टेक्नोलॉजी की दुनिया तक",
    about_p1:
      "मैं अमृतवाहिनी कॉलेज ऑफ इंजीनियरिंग से कंप्यूटर इंजीनियर हूँ। वर्तमान में LTM (पूर्व में LTIMindtree) में Oracle JDE CNC (JD Edwards EnterpriseOne) में कार्य कर रहा हूँ और एंटरप्राइज़ सिस्टम की विश्वसनीयता व संचालन सँभालता हूँ।",
    about_p2:
      "एंटरप्राइज़ IT के साथ-साथ मैंने Rupraj (rupraj.co.in) की स्थापना की — एक उद्यम-पंजीकृत MSME स्वतंत्र वेब स्टूडियो जो संस्थाओं, उत्सवों और व्यवसायों के लिए कस्टम और यादगार वेबसाइट बनाता है।",
    about_p3:
      "मेरी यात्रा अनुशासन, धैर्य और जिज्ञासा पर आधारित है। एक राज्य स्तरीय तैराक के रूप में 2 किमी और 5 किमी समुद्री तैराकी पूरी करने का यही जज़्बा मैं हर तकनीकी चुनौती में लाता हूँ।",
    stat_cgpa: "कॉलेज CGPA",
    stat_wins: "प्रतियोगिता जीत",
    stat_swim: "समुद्री तैराकी",

    exp_heading: "व्यावसायिक यात्रा",
    exp_ltm_title: 'LTM <span class="org-note">(पूर्व में LTIMindtree)</span>',
    exp_ltm_period: "नवंबर 2025 - वर्तमान | Oracle JDE CNC",
    exp_ltm_desc:
      "Oracle JD Edwards EnterpriseOne CNC प्रशासन, एंटरप्राइज़ एनवायरनमेंट प्रबंधन, पैकेज डिप्लॉयमेंट, सिस्टम हेल्थ और Oracle आधारित समाधानों पर कार्य।",
    exp_ih_title: "इनोवेशन हब नाशिक",
    exp_ih_period: "जनवरी 2024 | AWS / DevOps इंटर्न",
    exp_ih_desc:
      "AWS सेवाओं, CI/CD पाइपलाइन और DevOps प्रक्रियाओं का व्यावहारिक अनुभव।",

    edu_heading: "शिक्षा",
    edu_avcoe_title: "अमृतवाहिनी कॉलेज ऑफ इंजीनियरिंग",
    edu_avcoe_period: "2021 - 2025 | बी.ई. कंप्यूटर इंजीनियरिंग",
    edu_hs_title: "श्री ए पी पटेल हाई स्कूल",
    edu_hs_period: "2019 - 2021 | उच्च माध्यमिक",
    edu_db_title: "डॉन बॉस्को स्कूल",
    edu_db_period: "2009 - 2019 | विद्यालय",
    label_cgpa: "CGPA:",
    label_percentage: "प्रतिशत:",
    label_rank: "रैंक:",

    skills_title: "कौशल और विशेषज्ञता",
    skills_subtitle:
      "कार्य अनुभव, स्टूडियो प्रोजेक्ट्स और शिक्षा के माध्यम से अर्जित एंटरप्राइज़ ERP, सॉफ्टवेयर और वेब डेवलपमेंट कौशल।",
    skill_type_erp: "एंटरप्राइज़ ERP",
    skill_type_db: "डेटाबेस",
    skill_type_backend: "बैकएंड",
    skill_type_cloud: "क्लाउड",
    skill_type_ops: "ऑपरेशंस",
    skill_type_frontend: "फ्रंटएंड",
    skill_type_prog: "प्रोग्रामिंग",
    skill_type_analytics: "एनालिटिक्स",
    skill_type_pm: "प्रोजेक्ट प्रबंधन",

    languages_title: "भाषाएँ",
    lang_en_name: "अंग्रेज़ी (English)",
    lang_en_level: "व्यावसायिक दक्षता",
    lang_hi_name: "हिन्दी",
    lang_hi_level: "मातृभाषा",
    lang_mr_name: "मराठी",
    lang_mr_level: "मातृभाषा",
    lang_braille_name: "ब्रेल (Braille)",
    lang_braille_level: "बुनियादी ज्ञान",

    ach_title: "उपलब्धियाँ",
    ach_subtitle: "शिक्षा, राष्ट्रीय तकनीकी प्रतियोगिताओं और खेलों में मिली प्रमुख उपलब्धियाँ।",
    ach_sih24_title: "स्मार्ट इंडिया हैकाथॉन 2024 विजेता",
    ach_sih24_desc:
      "सरकारी समस्या के अभिनव तकनीकी समाधान के लिए टीम का नेतृत्व करते हुए राष्ट्रीय स्तर पर विजेता बने।",
    ach_sih24_reward: "पुरस्कार: ₹1,00,000 नकद राशि + इंटर्नशिप अवसर",
    ach_sih24_cert: "उत्कृष्टता प्रमाणपत्र - राष्ट्रीय स्तर विजेता",
    ach_sih22_title: "स्मार्ट इंडिया हैकाथॉन 2022 ग्रैंड फाइनलिस्ट",
    ach_sih22_desc:
      "देश की शीर्ष टीमों में ग्रैंड फाइनलिस्ट के रूप में चयनित होकर उद्योग विशेषज्ञों के सामने समाधान प्रस्तुत किया।",
    ach_sih22_cert: "सहभागिता प्रमाणपत्र - ग्रैंड फाइनलिस्ट",
    ach_gate_title: "GATE CS उत्तीर्ण",
    ach_gate_desc:
      "कंप्यूटर साइंस में GATE परीक्षा उत्तीर्ण कर मजबूत तकनीकी आधार का परिचय दिया।",
    ach_gate_cert: "GATE CS उत्तीर्ण प्रमाणपत्र",
    ach_swim_title: "राज्य स्तरीय तैराक",
    ach_swim_desc:
      "राज्य स्तर पर 2 किमी और 5 किमी समुद्री तैराकी पूरी कर अनुशासन और सहनशक्ति का प्रदर्शन किया।",
    ach_swim_cert: "तैराकी उपलब्धि प्रमाणपत्र",
    btn_view_cert: "प्रमाणपत्र देखें",
    btn_view_certs: "प्रमाणपत्र देखें",
    btn_more_ach: "अधिक उपलब्धियाँ",
    btn_show_less: "कम दिखाएँ",
    ach_sm1_title: "हाई स्कूल टॉपर",
    ach_sm1_desc: "हाई स्कूल में 88.83% के साथ प्रथम रैंक",
    ach_sm2_title: "शैक्षणिक उत्कृष्टता",
    ach_sm2_desc: "स्कूल (डॉन बॉस्को) में 90.60%",
    ach_sm3_title: "MSME संस्थापक",
    ach_sm3_desc: "उद्यम-पंजीकृत Rupraj वेब स्टूडियो",
    ach_sm4_title: "ओपन वॉटर तैराकी",
    ach_sm4_desc: "2 किमी और 5 किमी समुद्री तैराकी पूर्ण",

    proj_title: "प्रोजेक्ट्स",
    proj_subtitle:
      "मेरे द्वारा डिज़ाइन और लॉन्च किए गए लाइव वेब स्टूडियो, इंटरैक्टिव सेलिब्रेशन प्लेटफॉर्म, NGO पोर्टल और वेब ऐप्स।",
    filter_all: "सभी प्रोजेक्ट्स",
    filter_studio: "स्टूडियो और SaaS",
    filter_webapp: "वेब ऐप्स",
    filter_social: "NGO और समाज",
    status_live: "लाइव",
    status_web: "वेब प्रोजेक्ट",
    badge_msme: "MSME पंजीकृत",
    badge_product: "Rupraj उत्पाद",
    badge_ecommerce: "ई-कॉमर्स स्टोर",
    badge_ngo: "NGO क्लाइंट",
    badge_wellness: "वेलनेस ऐप",
    badge_creative: "साहित्यिक स्टूडियो",
    btn_visit_site: "लाइव साइट देखें",
    btn_case_study: "विवरण देखें",

    proj_rupraj_role: "संस्थापक और प्रमुख डेवलपर &bull; UDYAM-MH-23-0456834",
    proj_rupraj_title: "Rupraj &mdash; स्वतंत्र वेब स्टूडियो",
    proj_rupraj_desc:
      "मेरा उद्यम-पंजीकृत MSME वेब स्टूडियो जो फाउंडेशन, सेलिब्रेशन और व्यवसायों के लिए तेज़, कस्टम और यादगार वेबसाइट बनाता है। डार्क/लाइट थीम और EN / मराठी / हिन्दी भाषा समर्थन के साथ।",
    proj_wish_meta: "इंटरैक्टिव सेलिब्रेशन प्लेटफॉर्म",
    proj_wish_title: "WishSite",
    proj_wish_desc:
      "जन्मदिन, सालगिरह और खास मौकों के लिए व्यक्तिगत इंटरैक्टिव विश-साइट बनाएँ — माइक से मोमबत्ती बुझाएँ, गुब्बारे फोड़ें, फ़ोटो और छुपे संदेश दिखाएँ। मुफ़्त प्रीव्यू, ₹49 से एकमुश्त मूल्य।",
    proj_col_meta: "Rupraj द्वारा हस्तनिर्मित स्टोर",
    proj_col_title: "Rupraj Collection",
    proj_col_desc:
      "नाशिक की 51 हस्तनिर्मित, धोने योग्य और पुनः उपयोगी ऊनी रंगोलियों का ई-कॉमर्स स्टोर — लाइव स्टॉक बैज, कार्ट, क्विक व्यू, ऑर्डर ट्रैकिंग, WhatsApp ऑर्डर और EN / हिं / म भाषा समर्थन के साथ।",
    proj_prem_meta: "सामुदायिक और वृद्ध सेवा",
    proj_prem_title: "प्रेम फाउंडेशन नाशिक",
    proj_prem_desc:
      "2012 से ग्रामीण शिक्षा, महिला आजीविका और प्रेमांगण वृद्धाश्रम के माध्यम से समाज सेवा करने वाले NGO प्रेम फाउंडेशन नाशिक की आधिकारिक वेबसाइट।",
    proj_hap_meta: "टीम कैप्टिवेटर्स &bull; AVCOE",
    proj_hap_title: "Happitude",
    proj_hap_desc:
      'एक इंटरैक्टिव खुशी और मानसिक स्वास्थ्य वेब ऐप ("How Happy Are You?") — क्विज़, मूड बेहतर करने की गतिविधियाँ, प्रेरक उद्धरण और सकारात्मक सुझावों के साथ।',
    proj_verse_meta: "शायरी, ग़ज़ल और कविता स्टूडियो",
    proj_verse_title: "VerseCraft",
    proj_verse_desc:
      "अंग्रेज़ी, हिंग्लिश, हिन्दी, उर्दू (नस्तलीक़) और मराठी में शानदार शायरी, ग़ज़ल, नज़्म और कविता रचने, सजाने और साझा करने का साहित्यिक स्टूडियो — AI Muse, मूड सर्च और लाइव महफ़िल रूम के साथ।",

    contact_title: "संपर्क करें",
    contact_subtitle:
      "एंटरप्राइज़ अवसरों, Rupraj के ज़रिए कस्टम वेबसाइट प्रोजेक्ट्स और सहयोग के लिए उपलब्ध। बेझिझक संपर्क करें!",
    contact_info_heading: "संपर्क जानकारी",
    contact_info_desc:
      "चाहे कोई नया प्रोजेक्ट हो, सहयोग करना हो या बस नमस्ते कहना हो — मुझे आपसे बात करके खुशी होगी!",
    contact_loc_label: "स्थान",
    contact_loc_val: "नाशिक, महाराष्ट्र, भारत",
    contact_email_label: "ईमेल",
    contact_studio_label: "स्टूडियो:",
    contact_response_time: "जवाब समय: 24 घंटे के भीतर",
    contact_connect_label: "मुझसे जुड़ें",

    form_heading: "संदेश भेजें",
    form_desc: "कोई सवाल हो या साथ काम करना चाहते हों? नीचे फ़ॉर्म भरें, मैं जल्द ही जवाब दूँगा।",
    form_name: "आपका नाम",
    form_email: "आपका ईमेल",
    form_subject: "विषय",
    form_message: "आपका संदेश",
    form_submit: "संदेश भेजें",
    form_sent: "संदेश भेजा गया!",

    footer_copy: "&copy; 2026 मोहित राजू शिरसाठ। सर्वाधिकार सुरक्षित।",
    footer_made:
      'नाशिक में जुनून और कोड से निर्मित &bull; <a href="https://rupraj.co.in" target="_blank" rel="noopener noreferrer" class="footer-link">Rupraj</a> द्वारा संचालित',
    resume_tooltip: "रिज़्यूमे डाउनलोड करें",

    theme_to_light: "रॉयल लाइट थीम पर जाएँ",
    theme_to_dark: "साइबर डार्क थीम पर जाएँ",
    cert_preview_prefix: "प्रमाणपत्र प्रीव्यू",
    cert_desc_label: "विवरण",
    cert_details_label: "जानकारी",
    cert_note: "सत्यापन के समय आधिकारिक प्रमाणपत्र अनुरोध पर उपलब्ध है।",
    certificates: {
      sih2024: {
        title: "स्मार्ट इंडिया हैकाथॉन 2024 - विजेता",
        description: "राष्ट्रीय स्तर पर स्मार्ट इंडिया हैकाथॉन 2024 जीतने पर उत्कृष्टता प्रमाणपत्र।",
        details:
          "जारीकर्ता: शिक्षा मंत्रालय, भारत सरकार<br>तिथि: अगस्त 2024<br>पुरस्कार: राष्ट्रीय स्तर विजेता<br>श्रेणी: सॉफ्टवेयर संस्करण<br>भूमिका: टीम लीड",
      },
      sih2022: {
        title: "स्मार्ट इंडिया हैकाथॉन 2022 - ग्रैंड फाइनलिस्ट",
        description: "स्मार्ट इंडिया हैकाथॉन 2022 में ग्रैंड फाइनलिस्ट के रूप में सहभागिता प्रमाणपत्र।",
        details:
          "जारीकर्ता: शिक्षा मंत्रालय, भारत सरकार<br>तिथि: अगस्त 2022<br>उपलब्धि: ग्रैंड फाइनलिस्ट<br>श्रेणी: सॉफ्टवेयर संस्करण<br>भूमिका: टेक्निकल लीड",
      },
      gate: {
        title: "GATE CS उत्तीर्ण",
        description: "कंप्यूटर साइंस में GATE परीक्षा उत्तीर्ण।",
        details:
          "जारीकर्ता: भारतीय विज्ञान संस्थान (IISc), बेंगलुरु<br>वर्ष: 2024<br>स्थिति: उत्तीर्ण<br>विषय: कंप्यूटर साइंस और IT",
      },
      swimming: {
        title: "राज्य स्तरीय तैराकी प्रमाणपत्र",
        description: "2 किमी और 5 किमी लंबी दूरी की समुद्री तैराकी पूरी करने के प्रमाणपत्र।",
        details:
          "जारीकर्ता: महाराष्ट्र राज्य तैराकी संघ<br>इवेंट: 2 किमी और 5 किमी समुद्री तैराकी<br>वर्ष: 2022, 2023<br>श्रेणी: ओपन वॉटर तैराकी",
      },
    },
    project_cases: {
      rupraj: {
        domain: "rupraj.co.in • MSME UDYAM-MH-23-0456834",
        title: "Rupraj — स्वतंत्र वेब स्टूडियो",
        summary:
          "भारत सरकार के MSME उद्यम में पंजीकृत मेरा स्वतंत्र वेब स्टूडियो, जो NGO, सेलिब्रेशन प्लेटफॉर्म और व्यवसायों के लिए कस्टम वेबसाइट डिज़ाइन करता है।",
        highlights: [
          "आधिकारिक उद्यम पंजीकरण (NIC 62012 - वेब-पेज डिज़ाइनिंग)।",
          "लाइट/डार्क थीम और अंग्रेज़ी, मराठी व हिन्दी भाषा समर्थन।",
          "Rupraj Collection, WishSite, VerseCraft और प्रेम फाउंडेशन नाशिक के पीछे का प्रमुख स्टूडियो।",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "SEO & Schema", "Multilingual", "Cloudflare"],
        url: "https://rupraj.co.in/",
      },
      wishsite: {
        domain: "wishsite.in • Rupraj उत्पाद",
        title: "WishSite — इंटरैक्टिव सेलिब्रेशन",
        summary:
          "स्थिर ग्रीटिंग कार्ड का आधुनिक विकल्प: अपने प्रियजनों के लिए व्यक्तिगत लिंक बनाएँ जहाँ वे माइक से मोमबत्ती बुझा सकते हैं, गुब्बारे फोड़ सकते हैं और छुपे फ़ोटो व संदेश देख सकते हैं।",
        highlights: [
          "मोबाइल सपोर्ट के साथ रीयल-टाइम Web Audio API मोमबत्ती इंटरैक्शन।",
          "मुफ़्त प्रीव्यू और बिना अकाउंट के स्थायी शेयर लिंक।",
          "₹49 से एकमुश्त मूल्य, WhatsApp और सोशल शेयरिंग।",
        ],
        tech: ["Web Audio API", "Interactive UI", "JavaScript", "WhatsApp Share", "EN / हिं"],
        url: "https://wishsite.in/",
      },
      ruprajcollection: {
        domain: "ruprajcollection.pages.dev • ई-कॉमर्स स्टोर",
        title: "Rupraj Collection — हस्तनिर्मित ऊनी रंगोली",
        summary:
          "नाशिक की 51 हस्तनिर्मित, धोने योग्य और पुनः उपयोगी ऊनी रंगोलियों के लिए Rupraj द्वारा निर्मित ई-कॉमर्स स्टोर — लक्ष्मी पावले, चौरंग कवर, उंबरा पट्टी और 4-फीट मंडला डिज़ाइन के साथ।",
        highlights: [
          "लाइव स्टॉक बैज, क्विक व्यू और शॉपिंग कार्ट के साथ 51 डिज़ाइन।",
          "ऑर्डर ट्रैकिंग, शिपिंग नीतियाँ और WhatsApp ऑर्डर सहायता।",
          "EN / हिं / म भाषा समर्थन और ₹999+ पर मुफ़्त डिलीवरी।",
        ],
        tech: ["E-Commerce UI", "Live Stock & Cart", "EN / हिं / म", "Cloudflare Pages"],
        url: "https://ruprajcollection.pages.dev/",
      },
      prem: {
        domain: "premfoundation.co.in • NGO क्लायंट",
        title: "प्रेम फाउंडेशन नाशिक",
        summary:
          "2012 से ग्रामीण शिक्षा, महिला आजीविका और प्रेमांगण वृद्धाश्रम के ज़रिए समाज की सेवा करने वाले NGO प्रेम फाउंडेशन नाशिक की वेबसाइट।",
        highlights: [
          "शिक्षा, आजीविका और वृद्ध सेवा की स्पष्ट प्रस्तुति।",
          "दानदाताओं और परिवारों के लिए मोबाइल-फ्रेंडली डिज़ाइन।",
          "नाशिक स्थानीय खोज के लिए SEO अनुकूलित।",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "Responsive Design", "Local SEO"],
        url: "https://premfoundation.co.in/",
      },
      happitude: {
        domain: "happitude.pages.dev • टीम कैप्टिवेटर्स",
        title: "Happitude — वेलनेस वेब ऐप",
        summary:
          "अमृतवाहिनी कॉलेज ऑफ इंजीनियरिंग की टीम कैप्टिवेटर्स द्वारा निर्मित इंटरैक्टिव खुशी और मानसिक स्वास्थ्य क्विज़ ऐप।",
        highlights: [
          "इंटरैक्टिव 'How Happy Are You?' स्व-मूल्यांकन क्विज़।",
          "इनसाइट्स, गतिविधियाँ, उद्धरण और सकारात्मक सुझाव अनुभाग।",
          "Cloudflare Pages पर तेज़ ग्लोबल होस्टिंग।",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "Quiz Engine", "Cloudflare Pages"],
        url: "https://happitude.pages.dev/",
      },
      versecraft: {
        domain: "versecraft.pages.dev • साहित्यिक स्टूडियो",
        title: "VerseCraft — शायरी, ग़ज़ल और कविता",
        summary:
          "अंग्रेज़ी, हिंग्लिश, हिन्दी (देवनागरी), उर्दू (नस्तलीक़) और मराठी में शायरी, ग़ज़ल, नज़्म और कविता लिखने, सजाने और साझा करने के लिए Rupraj द्वारा निर्मित साहित्यिक स्टूडियो।",
        highlights: [
          "कविताओं को कलात्मक कार्ड में ढालने वाला इंटरैक्टिव Canvas Studio।",
          "मुफ़्त AI Muse सहायक और सिमेंटिक मूड सर्च।",
          "5 भाषाओं के समर्थन के साथ लाइव महफ़िल रूम।",
        ],
        tech: ["Canvas Studio", "AI Muse", "Vector Mood Search", "Live Mehfil", "Cloudflare Pages"],
        url: "https://versecraft.pages.dev/",
      },
    },
  },

  mr: {
    page_title: "मोहित राजू शिरसाठ | LTM मध्ये Oracle JDE CNC आणि Rupraj चे संस्थापक",
    skip_to_content: "मुख्य मजकुरावर जा",
    nav_home: "होम",
    nav_about: "माझ्याबद्दल",
    nav_skills: "कौशल्ये",
    nav_achievements: "कामगिरी",
    nav_projects: "प्रकल्प",
    nav_contact: "संपर्क",

    chapter_01: "01 // माझा प्रवास",
    chapter_02: "02 // कौशल्य भांडार",
    chapter_03: "03 // महत्त्वाचे टप्पे",
    chapter_04: "04 // निवडक प्रकल्प",
    chapter_05: "05 // संपर्क साधा",
    scroll_cue: "खाली स्क्रोल करा",

    hero_badge: '<i class="fas fa-terminal"></i> LTM मध्ये Oracle JDE CNC &bull; Rupraj संस्थापक',
    hero_greeting: "नमस्कार, मी",
    hero_name: "मोहित राजू शिरसाठ",
    hero_bio:
      "नाशिक, महाराष्ट्र येथून कॉम्प्युटर इंजिनिअरिंग पदवीधर. सध्या LTM (पूर्वीचे LTIMindtree) मध्ये Oracle JDE CNC मध्ये कार्यरत. Rupraj या उद्यम-नोंदणीकृत MSME स्वतंत्र वेब स्टुडिओचा संस्थापक.",
    hero_cta_contact: "संपर्क साधा",
    hero_cta_resume: "रिझ्युमे डाउनलोड करा",
    hero_cta_projects: "प्रकल्प पहा",
    typed_strings: [
      "LTM मध्ये Oracle JDE CNC",
      "Rupraj स्टुडिओ संस्थापक",
      "SIH 2024 राष्ट्रीय विजेता",
      "कॉम्प्युटर इंजिनिअर",
      "राज्यस्तरीय समुद्री जलतरणपटू",
      "GATE CS उत्तीर्ण",
    ],

    about_title: "माझ्याबद्दल",
    about_subtitle:
      "एंटरप्राइझ तंत्रज्ञान, कस्टम वेब डिझाइन आणि कोडिंग व आयुष्य दोन्हीमध्ये मर्यादा ओलांडण्याची आवड असलेला कॉम्प्युटर इंजिनिअर.",
    about_heading: "नाशिकपासून तंत्रज्ञानाच्या जगापर्यंत",
    about_p1:
      "मी अमृतवाहिनी कॉलेज ऑफ इंजिनिअरिंगमधून कॉम्प्युटर इंजिनिअरिंग पूर्ण केले आहे. सध्या LTM (पूर्वीचे LTIMindtree) मध्ये Oracle JDE CNC (JD Edwards EnterpriseOne) मध्ये काम करत असून एंटरप्राइझ सिस्टिमची विश्वासार्हता आणि व्यवस्थापन सांभाळतो.",
    about_p2:
      "एंटरप्राइझ IT सोबतच मी Rupraj (rupraj.co.in) हा उद्यम-नोंदणीकृत MSME स्वतंत्र वेब स्टुडिओ सुरू केला — जिथे संस्था, उत्सव आणि व्यवसायांसाठी वेगवान व लक्षात राहणाऱ्या कस्टम वेबसाइट्स बनवल्या जातात.",
    about_p3:
      "माझा प्रवास शिस्त, चिकाटी आणि जिज्ञासेवर आधारित आहे. राज्यस्तरीय जलतरणपटू म्हणून २ किमी आणि ५ किमी समुद्री पोहणे पूर्ण केल्याचा तोच निर्धार मी प्रत्येक तांत्रिक आव्हानात वापरतो.",
    stat_cgpa: "कॉलेज CGPA",
    stat_wins: "स्पर्धा विजय",
    stat_swim: "समुद्री पोहणे",

    exp_heading: "व्यावसायिक प्रवास",
    exp_ltm_title: 'LTM <span class="org-note">(पूर्वीचे LTIMindtree)</span>',
    exp_ltm_period: "नोव्हेंबर 2025 - सध्या | Oracle JDE CNC",
    exp_ltm_desc:
      "Oracle JD Edwards EnterpriseOne CNC प्रशासन, एंटरप्राइझ एन्व्हायर्नमेंट व्यवस्थापन, पॅकेज डिप्लॉयमेंट, सिस्टिम हेल्थ आणि Oracle आधारित उपायांवर काम.",
    exp_ih_title: "इनोव्हेशन्स हब नाशिक",
    exp_ih_period: "जानेवारी 2024 | AWS / DevOps इंटर्न",
    exp_ih_desc:
      "AWS सेवा, CI/CD पाइपलाइन्स आणि DevOps पद्धतींचा प्रत्यक्ष अनुभव.",

    edu_heading: "शिक्षण",
    edu_avcoe_title: "अमृतवाहिनी कॉलेज ऑफ इंजिनिअरिंग",
    edu_avcoe_period: "2021 - 2025 | बी.ई. कॉम्प्युटर इंजिनिअरिंग",
    edu_hs_title: "श्री ए पी पटेल हायस्कूल",
    edu_hs_period: "2019 - 2021 | उच्च माध्यमिक",
    edu_db_title: "डॉन बॉस्को स्कूल",
    edu_db_period: "2009 - 2019 | शाळा",
    label_cgpa: "CGPA:",
    label_percentage: "टक्केवारी:",
    label_rank: "क्रमांक:",

    skills_title: "कौशल्ये आणि तज्ञता",
    skills_subtitle:
      "नोकरी, स्टुडिओ प्रकल्प आणि शिक्षणातून मिळवलेली एंटरप्राइझ ERP, सॉफ्टवेअर व वेब डेव्हलपमेंट कौशल्ये.",
    skill_type_erp: "एंटरप्राइझ ERP",
    skill_type_db: "डेटाबेस",
    skill_type_backend: "बॅकएंड",
    skill_type_cloud: "क्लाउड",
    skill_type_ops: "ऑपरेशन्स",
    skill_type_frontend: "फ्रंटएंड",
    skill_type_prog: "प्रोग्रामिंग",
    skill_type_analytics: "अ‍ॅनालिटिक्स",
    skill_type_pm: "प्रकल्प व्यवस्थापन",

    languages_title: "भाषा",
    lang_en_name: "इंग्रजी (English)",
    lang_en_level: "व्यावसायिक प्राविण्य",
    lang_hi_name: "हिंदी",
    lang_hi_level: "मातृभाषा",
    lang_mr_name: "मराठी",
    lang_mr_level: "मातृभाषा",
    lang_braille_name: "ब्रेल (Braille)",
    lang_braille_level: "मूलभूत ज्ञान",

    ach_title: "कामगिरी व सन्मान",
    ach_subtitle: "शिक्षण, राष्ट्रीय तंत्रज्ञान स्पर्धा आणि क्रीडा क्षेत्रातील उल्लेखनीय कामगिरी.",
    ach_sih24_title: "स्मार्ट इंडिया हॅकॅथॉन 2024 विजेता",
    ach_sih24_desc:
      "सरकारी समस्येवर नाविन्यपूर्ण तांत्रिक उपाय सादर करत संघाचे नेतृत्व करून राष्ट्रीय पातळीवर विजेतेपद मिळवले.",
    ach_sih24_reward: "बक्षीस: ₹1,00,000 रोख रक्कम + इंटर्नशिप संधी",
    ach_sih24_cert: "उत्कृष्टता प्रमाणपत्र - राष्ट्रीय स्तर विजेता",
    ach_sih22_title: "स्मार्ट इंडिया हॅकॅथॉन 2022 ग्रँड फायनलिस्ट",
    ach_sih22_desc:
      "देशातील सर्वोत्तम संघांमध्ये ग्रँड फायनलिस्ट म्हणून निवड होऊन उद्योग तज्ञांसमोर उपाय सादर केला.",
    ach_sih22_cert: "सहभाग प्रमाणपत्र - ग्रँड फायनलिस्ट",
    ach_gate_title: "GATE CS उत्तीर्ण",
    ach_gate_desc:
      "कॉम्प्युटर सायन्स विषयात GATE परीक्षा उत्तीर्ण करून मजबूत तांत्रिक पाया सिद्ध केला.",
    ach_gate_cert: "GATE CS उत्तीर्ण प्रमाणपत्र",
    ach_swim_title: "राज्यस्तरीय जलतरणपटू",
    ach_swim_desc:
      "राज्य स्तरावर २ किमी आणि ५ किमी समुद्री पोहण्याच्या स्पर्धा पूर्ण करून शिस्त व सहनशक्ती सिद्ध केली.",
    ach_swim_cert: "जलतरण कामगिरी प्रमाणपत्रे",
    btn_view_cert: "प्रमाणपत्र पहा",
    btn_view_certs: "प्रमाणपत्रे पहा",
    btn_more_ach: "अधिक कामगिरी",
    btn_show_less: "कमी दाखवा",
    ach_sm1_title: "हायस्कूल टॉपर",
    ach_sm1_desc: "हायस्कूलमध्ये 88.83% गुणांसह प्रथम क्रमांक",
    ach_sm2_title: "शैक्षणिक उत्कृष्टता",
    ach_sm2_desc: "शाळेत (डॉन बॉस्को) 90.60%",
    ach_sm3_title: "MSME संस्थापक",
    ach_sm3_desc: "उद्यम-नोंदणीकृत Rupraj वेब स्टुडिओ",
    ach_sm4_title: "ओपन वॉटर जलतरण",
    ach_sm4_desc: "२ किमी व ५ किमी समुद्री पोहणे पूर्ण",

    proj_title: "प्रकल्प",
    proj_subtitle:
      "मी डिझाइन आणि तयार केलेले लाइव्ह वेब स्टुडिओ, इंटरअ‍ॅक्टिव्ह सेलिब्रेशन प्लॅटफॉर्म, NGO पोर्टल आणि वेब अ‍ॅप्स.",
    filter_all: "सर्व प्रकल्प",
    filter_studio: "स्टुडिओ आणि SaaS",
    filter_webapp: "वेब अ‍ॅप्स",
    filter_social: "NGO आणि समाज",
    status_live: "लाइव्ह",
    status_web: "वेब प्रकल्प",
    badge_msme: "MSME नोंदणीकृत",
    badge_product: "Rupraj उत्पादन",
    badge_ecommerce: "ई-कॉमर्स स्टोअर",
    badge_ngo: "NGO क्लायंट",
    badge_wellness: "वेलनेस अ‍ॅप",
    badge_creative: "साहित्यिक स्टुडिओ",
    btn_visit_site: "लाइव्ह साइट पहा",
    btn_case_study: "सविस्तर माहिती",

    proj_rupraj_role: "संस्थापक व प्रमुख डेव्हलपर &bull; UDYAM-MH-23-0456834",
    proj_rupraj_title: "Rupraj &mdash; स्वतंत्र वेब स्टुडिओ",
    proj_rupraj_desc:
      "माझा उद्यम-नोंदणीकृत MSME वेब स्टुडिओ, जो फाउंडेशन्स, सेलिब्रेशन्स आणि व्यवसायांसाठी वेगवान व कस्टम वेबसाइट्स बनवतो. डार्क/लाइट थीम आणि EN / मराठी / हिन्दी भाषा समर्थनासह.",
    proj_wish_meta: "इंटरअ‍ॅक्टिव्ह सेलिब्रेशन प्लॅटफॉर्म",
    proj_wish_title: "WishSite",
    proj_wish_desc:
      "वाढदिवस, लग्नाचे वाढदिवस आणि खास क्षणांसाठी वैयक्तिक इंटरअ‍ॅक्टिव्ह विश-साइट तयार करा — माइकने मेणबत्ती विझवा, फुगे फोडा, फोटो व लपवलेले संदेश दाखवा. मोफत प्रीव्यू, ₹49 पासून एकवेळचे शुल्क.",
    proj_col_meta: "Rupraj निर्मित हस्तकला स्टोअर",
    proj_col_title: "Rupraj Collection",
    proj_col_desc:
      "नाशिकमधील 51 हस्तनिर्मित, धुण्यायोग्य व पुनर्वापर करता येणाऱ्या लोकरीच्या रांगोळ्यांचे ई-कॉमर्स स्टोअर — लाइव्ह स्टॉक बॅज, कार्ट, क्विक व्ह्यू, ऑर्डर ट्रॅकिंग, WhatsApp ऑर्डर आणि EN / हिं / म समर्थनासह.",
    proj_prem_meta: "सामाजिक कार्य आणि वृद्ध सेवा",
    proj_prem_title: "प्रेम फाउंडेशन नाशिक",
    proj_prem_desc:
      "2012 पासून ग्रामीण शिक्षण, महिला सक्षमीकरण आणि प्रेमांगण वृद्धाश्रमाच्या माध्यमातून समाजसेवा करणाऱ्या प्रेम फाउंडेशन नाशिक या NGO ची अधिकृत वेबसाइट.",
    proj_hap_meta: "टीम कॅप्टिव्हेटर्स &bull; AVCOE",
    proj_hap_title: "Happitude",
    proj_hap_desc:
      'एक इंटरअ‍ॅक्टिव्ह आनंद व मानसिक आरोग्य वेब अ‍ॅप ("How Happy Are You?") — क्विझ, मन प्रसन्न करणारे उपक्रम, प्रेरणादायी सुविचार आणि उपयुक्त टिप्ससह.',
    proj_verse_meta: "शायरी, गझल आणि कविता स्टुडिओ",
    proj_verse_title: "VerseCraft",
    proj_verse_desc:
      "इंग्रजी, हिंग्लिश, हिंदी, उर्दू (नस्तलीक) आणि मराठी भाषांमध्ये शायरी, गझल, नझ्म आणि कविता लिहिण्यासाठी, सजवण्यासाठी व शेअर करण्यासाठी साहित्यिक स्टुडिओ — AI Muse, मूड सर्च आणि लाइव्ह महफिल रूमसह.",

    contact_title: "संपर्क साधा",
    contact_subtitle:
      "एंटरप्राइझ संधी, Rupraj द्वारे कस्टम वेबसाइट चौकशी आणि सहकार्यासाठी उपलब्ध. नक्की संपर्क करा!",
    contact_info_heading: "संपर्क माहिती",
    contact_info_desc:
      "नवीन प्रकल्प असो, सहकार्य करायचे असो किंवा फक्त नमस्कार म्हणायचा असो — मला तुमच्याशी बोलायला नक्की आवडेल!",
    contact_loc_label: "ठिकाण",
    contact_loc_val: "नाशिक, महाराष्ट्र, भारत",
    contact_email_label: "ईमेल",
    contact_studio_label: "स्टुडिओ:",
    contact_response_time: "प्रतिसाद वेळ: २४ तासांच्या आत",
    contact_connect_label: "माझ्याशी जोडून घ्या",

    form_heading: "संदेश पाठवा",
    form_desc: "काही प्रश्न आहे का किंवा एकत्र काम करायचे आहे का? खालील फॉर्म भरा, मी लवकरच संपर्क साधेन.",
    form_name: "तुमचे नाव",
    form_email: "तुमचा ईमेल",
    form_subject: "विषय",
    form_message: "तुमचा संदेश",
    form_submit: "संदेश पाठवा",
    form_sent: "संदेश पाठवला!",

    footer_copy: "&copy; 2026 मोहित राजू शिरसाठ. सर्व हक्क राखीव.",
    footer_made:
      'नाशिकमध्ये आवड व कोडसह डिझाइन केलेले &bull; <a href="https://rupraj.co.in" target="_blank" rel="noopener noreferrer" class="footer-link">Rupraj</a> द्वारे समर्थित',
    resume_tooltip: "रिझ्युमे डाउनलोड करा",

    theme_to_light: "रॉयल लाइट थीम सुरू करा",
    theme_to_dark: "सायबर डार्क थीम सुरू करा",
    cert_preview_prefix: "प्रमाणपत्र प्रीव्यू",
    cert_desc_label: "वर्णन",
    cert_details_label: "तपशील",
    cert_note: "अधिकृत पडताळणीकृत प्रमाणपत्र आवश्यकतेनुसार उपलब्ध आहे.",
    certificates: {
      sih2024: {
        title: "स्मार्ट इंडिया हॅकॅथॉन 2024 - विजेता",
        description: "राष्ट्रीय स्तरावर स्मार्ट इंडिया हॅकॅथॉन 2024 जिंकल्याबद्दल उत्कृष्टता प्रमाणपत्र.",
        details:
          "जारीकर्ता: शिक्षण मंत्रालय, भारत सरकार<br>दिनांक: ऑगस्ट 2024<br>पुरस्कार: राष्ट्रीय स्तर विजेता<br>श्रेणी: सॉफ्टवेअर आवृत्ती<br>भूमिका: टीम लीड",
      },
      sih2022: {
        title: "स्मार्ट इंडिया हॅकॅथॉन 2022 - ग्रँड फायनलिस्ट",
        description: "स्मार्ट इंडिया हॅकॅथॉन 2022 मध्ये ग्रँड फायनलिस्ट म्हणून सहभाग प्रमाणपत्र.",
        details:
          "जारीकर्ता: शिक्षण मंत्रालय, भारत सरकार<br>दिनांक: ऑगस्ट 2022<br>कामगिरी: ग्रँड फायनलिस्ट<br>श्रेणी: सॉफ्टवेअर आवृत्ती<br>भूमिका: टेक्निकल लीड",
      },
      gate: {
        title: "GATE CS उत्तीर्ण",
        description: "कॉम्प्युटर सायन्समध्ये GATE परीक्षा उत्तीर्ण.",
        details:
          "जारीकर्ता: भारतीय विज्ञान संस्था (IISc), बेंगळुरू<br>वर्ष: 2024<br>स्थिती: उत्तीर्ण<br>विषय: कॉम्प्युटर सायन्स आणि IT",
      },
      swimming: {
        title: "राज्यस्तरीय जलतरण प्रमाणपत्रे",
        description: "२ किमी आणि ५ किमी समुद्री पोहण्याच्या स्पर्धा पूर्ण केल्याची प्रमाणपत्रे.",
        details:
          "जारीकर्ता: महाराष्ट्र राज्य जलतरण संघटना<br>स्पर्धा: २ किमी आणि ५ किमी समुद्री पोहणे<br>वर्ष: 2022, 2023<br>श्रेणी: ओपन वॉटर जलतरण",
      },
    },
    project_cases: {
      rupraj: {
        domain: "rupraj.co.in • MSME UDYAM-MH-23-0456834",
        title: "Rupraj — स्वतंत्र वेब स्टुडिओ",
        summary:
          "भारत सरकारच्या MSME उद्यम अंतर्गत नोंदणीकृत स्वतंत्र वेब स्टुडिओ, जो NGO, सेलिब्रेशन्स आणि व्यवसायांसाठी वेगवान व कस्टम वेबसाइट्स बनवतो.",
        highlights: [
          "अधिकृत उद्यम नोंदणी (NIC 62012 - वेब-पेज डिझायनिंग).",
          "लाइट/डार्क थीम आणि इंग्रजी, मराठी व हिंदी भाषा समर्थन.",
          "Rupraj Collection, WishSite, VerseCraft आणि प्रेम फाउंडेशन नाशिक निर्मिती करणारा स्टुडिओ.",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "SEO & Schema", "Multilingual", "Cloudflare"],
        url: "https://rupraj.co.in/",
      },
      wishsite: {
        domain: "wishsite.in • Rupraj उत्पादन",
        title: "WishSite — इंटरअ‍ॅक्टिव्ह सेलिब्रेशन्स",
        summary:
          "साध्या शुभेच्छा कार्डऐवजी खास वैयक्तिक वेब लिंक तयार करा — जिथे प्रियजन माइकने मेणबत्ती विझवू शकतात, फुगे फोडू शकतात आणि लपवलेले फोटो व संदेश पाहू शकतात.",
        highlights: [
          "मोबाइल समर्थनासह रिअल-टाइम Web Audio API मेणबत्ती संवाद.",
          "मोफत प्रीव्यू आणि खाते न काढता कायमस्वरूपी लिंक.",
          "₹49 पासून एकवेळचे शुल्क व WhatsApp शेअरिंग.",
        ],
        tech: ["Web Audio API", "Interactive UI", "JavaScript", "WhatsApp Share", "EN / हिं"],
        url: "https://wishsite.in/",
      },
      ruprajcollection: {
        domain: "ruprajcollection.pages.dev • ई-कॉमर्स स्टोअर",
        title: "Rupraj Collection — हस्तनिर्मित लोकरीच्या रांगोळ्या",
        summary:
          "नाशिकमधील 51 हस्तनिर्मित, धुण्यायोग्य व पुनर्वापर करण्यायोग्य लोकरीच्या रांगोळ्यांसाठी Rupraj निर्मित ई-कॉमर्स स्टोअर — लक्ष्मी पावले, स्वस्तिक चौरंग कव्हर, उंबरा पट्टी आणि 4-फूट मंडला डिझाइन्ससह.",
        highlights: [
          "लाइव्ह स्टॉक बॅज, क्विक व्ह्यू आणि शॉपिंग कार्टसह 51 डिझाइन्स.",
          "ऑर्डर ट्रॅकिंग, शिपिंग धोरणे व WhatsApp ऑर्डर मदत.",
          "EN / हिं / म भाषा समर्थन आणि ₹999+ वर मोफत डिलिव्हरी.",
        ],
        tech: ["E-Commerce UI", "Live Stock & Cart", "EN / हिं / म", "Cloudflare Pages"],
        url: "https://ruprajcollection.pages.dev/",
      },
      prem: {
        domain: "premfoundation.co.in • NGO क्लायंट",
        title: "प्रेम फाउंडेशन नाशिक",
        summary:
          "2012 पासून ग्रामीण शिक्षण, महिला सक्षमीकरण आणि प्रेमांगण वृद्धाश्रमाच्या माध्यमातून समाजसेवा करणाऱ्या प्रेम फाउंडेशन नाशिकची अधिकृत वेबसाइट.",
        highlights: [
          "शिक्षण, उपजीविका आणि वृद्ध सेवेचे प्रभावी सादरीकरण.",
          "देणगीदार व कुटुंबांसाठी मोबाइल-फ्रेंडली डिझाइन.",
          "नाशिक स्थानिक शोधासाठी SEO अनुकूलित.",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "Responsive Design", "Local SEO"],
        url: "https://premfoundation.co.in/",
      },
      happitude: {
        domain: "happitude.pages.dev • टीम कॅप्टिव्हेटर्स",
        title: "Happitude — वेलनेस वेब अ‍ॅप",
        summary:
          "अमृतवाहिनी कॉलेज ऑफ इंजिनिअरिंगच्या टीम कॅप्टिव्हेटर्सने तयार केलेले इंटरअ‍ॅक्टिव्ह आनंद व मानसिक आरोग्य क्विझ अ‍ॅप.",
        highlights: [
          "इंटरअ‍ॅक्टिव्ह 'How Happy Are You?' स्व-मूल्यांकन क्विझ.",
          "इनसाइट्स, उपक्रम, सुविचार आणि सकारात्मक टिप्स.",
          "Cloudflare Pages द्वारे वेगवान ग्लोबल होस्टिंग.",
        ],
        tech: ["HTML5 / CSS3", "JavaScript", "Quiz Engine", "Cloudflare Pages"],
        url: "https://happitude.pages.dev/",
      },
      versecraft: {
        domain: "versecraft.pages.dev • साहित्यिक स्टुडिओ",
        title: "VerseCraft — शायरी, गझल आणि कविता",
        summary:
          "इंग्रजी, हिंग्लिश, हिंदी (देवनागरी), उर्दू (नस्तलीक) आणि मराठीत शायरी, गझल, नझ्म आणि कविता लिहिण्यासाठी, सजवण्यासाठी व शेअर करण्यासाठी Rupraj निर्मित साहित्यिक स्टुडिओ.",
        highlights: [
          "कवितांना कलात्मक कार्ड्समध्ये रूपांतरित करणारा Canvas Studio.",
          "मोफत AI Muse सहाय्यक आणि सिमँटिक मूड सर्च.",
          "5 भाषांच्या समर्थनासह लाइव्ह महफिल रूम.",
        ],
        tech: ["Canvas Studio", "AI Muse", "Vector Mood Search", "Live Mehfil", "Cloudflare Pages"],
        url: "https://versecraft.pages.dev/",
      },
    },
  },
};

/* ---------- State ---------- */
let currentLang = "en";
let currentTheme = "dark";
let vantaNetInstance = null;
let vantaDotsInstance = null;
let typedTimer = null;
let stringIndex = 0;
let charIndex = 0;
let isDeleting = false;

try {
  const savedLang = localStorage.getItem(STORAGE_LANG_KEY);
  if (savedLang && TRANSLATIONS[savedLang]) currentLang = savedLang;
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") currentTheme = savedTheme;
} catch (e) {}

/* ---------- Vanta.js Background Management ---------- */
function getVantaColors(theme) {
  if (theme === "light") {
    // Royal Sapphire + Antique Gold on Champagne Silk
    return {
      netColor: 0x1d4ed8,
      netBg: 0xfbf3e4,
      dotsColor1: 0xc88a0a,
      dotsColor2: 0x7e22ce,
      dotsBg: 0xfbf3e4,
    };
  }
  return {
    netColor: 0x00d9ff,
    netBg: 0x070812,
    dotsColor1: 0x00d9ff,
    dotsColor2: 0x9d4edd,
    dotsBg: 0x070812,
  };
}

let vantaDotsLoaded = false;

function initVantaNet() {
  if (typeof VANTA === "undefined" || typeof THREE === "undefined") return;
  const colors = getVantaColors(currentTheme);

  try {
    if (vantaNetInstance) vantaNetInstance.destroy();
    const heroEl = document.getElementById("vanta-bg");
    if (heroEl && VANTA.NET) {
      vantaNetInstance = VANTA.NET({
        el: heroEl,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: colors.netColor,
        backgroundColor: colors.netBg,
        points: 13.0,
        maxDistance: 23.0,
        spacing: 21.0,
      });
    }
  } catch (e) {}
}

function initVantaDots() {
  if (typeof VANTA === "undefined" || typeof THREE === "undefined") return;
  const aboutEl = document.getElementById("particles-about");
  if (!aboutEl || !VANTA.DOTS) return;
  const colors = getVantaColors(currentTheme);

  try {
    if (vantaDotsInstance) vantaDotsInstance.destroy();
    vantaDotsInstance = VANTA.DOTS({
      el: aboutEl,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: colors.dotsColor1,
      color2: colors.dotsColor2,
      backgroundColor: colors.dotsBg,
      size: 3.0,
      spacing: 42.0,
    });
    vantaDotsLoaded = true;
  } catch (e) {}
}

function initVanta() {
  initVantaNet();
  // Lazy-init second WebGL canvas only when user approaches #about
  const aboutEl = document.getElementById("particles-about");
  if (!aboutEl) return;
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries, observer) => {
        if (entries.some((e) => e.isIntersecting)) {
          initVantaDots();
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    obs.observe(aboutEl);
  } else {
    initVantaDots();
  }
}

function updateVantaTheme() {
  const colors = getVantaColors(currentTheme);
  let updated = false;
  try {
    if (vantaNetInstance && typeof vantaNetInstance.setOptions === "function") {
      vantaNetInstance.setOptions({
        color: colors.netColor,
        backgroundColor: colors.netBg,
      });
      updated = true;
    }
    if (vantaDotsInstance && typeof vantaDotsInstance.setOptions === "function") {
      vantaDotsInstance.setOptions({
        color: colors.dotsColor1,
        color2: colors.dotsColor2,
        backgroundColor: colors.dotsBg,
      });
    }
  } catch (e) {
    updated = false;
  }
  if (!updated && vantaNetInstance) initVantaNet();
  if (vantaDotsLoaded && !vantaDotsInstance) initVantaDots();
}

/* ---------- Theme Switcher ---------- */
function applyTheme(theme, persist = true) {
  currentTheme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);

  const icon = document.getElementById("themeIcon");
  const btn = document.getElementById("themeToggleBtn");
  const metaTheme = document.getElementById("themeColorMeta");
  const dict = TRANSLATIONS[currentLang];

  if (icon) {
    icon.className = currentTheme === "dark" ? "fas fa-sun" : "fas fa-moon";
  }
  if (btn) {
    const label = currentTheme === "dark" ? dict.theme_to_light : dict.theme_to_dark;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }
  if (metaTheme) {
    metaTheme.setAttribute("content", currentTheme === "dark" ? "#070812" : "#fbf3e4");
  }
  if (persist) {
    try {
      localStorage.setItem(STORAGE_THEME_KEY, currentTheme);
    } catch (e) {}
  }
  updateVantaTheme();
}

/* ---------- Typed Effect ---------- */
function restartTypeWriter() {
  if (typedTimer) clearTimeout(typedTimer);
  stringIndex = 0;
  charIndex = 0;
  isDeleting = false;
  runTypeWriter();
}

function runTypeWriter() {
  const el = document.getElementById("typed-text");
  if (!el) return;
  const strings = TRANSLATIONS[currentLang].typed_strings;
  const currentString = strings[stringIndex % strings.length];
  let delay = 85;

  if (isDeleting) {
    charIndex = Math.max(0, charIndex - 1);
    delay = 40;
  } else {
    charIndex = Math.min(currentString.length, charIndex + 1);
    delay = 82;
  }

  const text = currentString.substring(0, charIndex);
  el.innerHTML = `${text}<span class="typed-cursor">|</span>`;

  if (!isDeleting && charIndex === currentString.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    stringIndex = (stringIndex + 1) % strings.length;
    delay = 360;
  }

  typedTimer = setTimeout(runTypeWriter, delay);
}

/* ---------- Language Switcher (i18n) ---------- */
function applyLanguage(lang, persist = true, skipDomIfEnglish = false) {
  if (!TRANSLATIONS[lang]) lang = "en";
  currentLang = lang;
  const dict = TRANSLATIONS[lang];

  document.documentElement.setAttribute("lang", lang);
  document.title = dict.page_title;

  if (!(skipDomIfEnglish && lang === "en")) {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
        el.setAttribute("aria-label", dict[key]);
      }
    });
  }

  const moreAchievements = document.getElementById("moreAchievements");
  const toggleBtn = document.getElementById("toggleAchievements");
  if (toggleBtn && moreAchievements) {
    const isActive = moreAchievements.classList.contains("active");
    const span = toggleBtn.querySelector("span");
    if (span) span.textContent = isActive ? dict.btn_show_less : dict.btn_more_ach;
  }

  const labelEl = document.getElementById("currentLangLabel");
  if (labelEl) labelEl.textContent = LANG_LABELS[lang];

  document.querySelectorAll(".lang-option").forEach((opt) => {
    opt.classList.toggle("active", opt.getAttribute("data-lang") === lang);
  });

  applyTheme(currentTheme, false);

  if (persist) {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch (e) {}
  }

  restartTypeWriter();
}

/* ---------- Auto-Scrolling Skills ---------- */
function setupAutoScrollingSkills() {
  const skillsTrack = document.querySelector(".skills-track");
  if (!skillsTrack || skillsTrack.dataset.cloned === "true") return;
  const originals = skillsTrack.innerHTML;
  skillsTrack.innerHTML = originals + originals;
  skillsTrack.dataset.cloned = "true";

  const halfWidth = skillsTrack.scrollWidth / 2;
  const duration = Math.max(28, halfWidth / 48);
  skillsTrack.style.animationDuration = `${duration}s`;
}

/* ---------- Project Category Filters ---------- */
function setupProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#projectsGrid .project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden-card", !match);
        card.style.transform = "";
        if (match) {
          card.style.transitionDelay = "0ms";
          card.classList.add("revealed");
        }
      });
    });
  });
}

/* ---------- Certificate Modal ---------- */
function setupCertificateModal() {
  const modal = document.getElementById("certificateModal");
  const closeBtn = document.getElementById("closeModal");
  const links = document.querySelectorAll(".view-certificate");
  if (!modal) return;

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const certId = link.getAttribute("data-certificate");
      const dict = TRANSLATIONS[currentLang];
      const cert = dict.certificates[certId];
      if (!cert) return;

      document.getElementById("certificateTitle").textContent = cert.title;
      document.getElementById("certificateDetails").innerHTML = `
        <p><strong>${dict.cert_desc_label}:</strong> ${cert.description}</p>
        <p><strong>${dict.cert_details_label}:</strong><br>${cert.details}</p>
      `;
      document.getElementById("certificateImageContainer").innerHTML = `
        <div style="text-align: center; padding: 24px; background: var(--surface-soft); border-radius: var(--border-radius); border: 1px dashed var(--card-border-hover);">
          <i class="fas fa-certificate" style="font-size: 3.6rem; color: var(--gold); margin-bottom: 14px;"></i>
          <p style="color: var(--light); font-weight: 600;">${dict.cert_preview_prefix} &mdash; ${cert.title}</p>
          <p style="color: var(--gray); font-size: 0.86rem; margin-top: 8px; margin-bottom: 0;">${dict.cert_note}</p>
        </div>
      `;

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });
}

/* ---------- Project Case-Study Modal ---------- */
function setupProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("closeProjectModal");
  const detailBtns = document.querySelectorAll(".project-detail-btn");
  if (!modal) return;

  function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  detailBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project");
      const data = TRANSLATIONS[currentLang].project_cases[id];
      if (!data) return;

      document.getElementById("projectModalDomain").textContent = data.domain;
      document.getElementById("projectModalTitle").textContent = data.title;
      document.getElementById("projectModalSummary").textContent = data.summary;
      document.getElementById("projectModalHighlights").innerHTML = data.highlights
        .map(
          (item) =>
            `<div class="modal-hl-item"><i class="fas fa-star" aria-hidden="true"></i><span>${item}</span></div>`
        )
        .join("");
      document.getElementById("projectModalTech").innerHTML = data.tech
        .map((t) => `<span class="tech-tag">${t}</span>`)
        .join("");
      document.getElementById("projectModalLink").setAttribute("href", data.url);

      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });
}

/* ---------- Scroll Progress, Header State, Reveal Choreography & Counters ---------- */
function setupScrollAnimations() {
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("header");
  let maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  let ticking = false;

  const recalcMaxScroll = () => {
    maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };
  window.addEventListener("resize", recalcMaxScroll, { passive: true });
  window.addEventListener("load", recalcMaxScroll, { passive: true });

  function onScrollFrame() {
    const scrollTop = window.scrollY;
    if (progressBar) {
      const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
    if (header) header.classList.toggle("scrolled", scrollTop > 50);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(onScrollFrame);
        ticking = true;
      }
    },
    { passive: true }
  );
  onScrollFrame();

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll("[data-reveal]");

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("revealed"));
    document.querySelectorAll("[data-timeline]").forEach((t) => t.classList.add("in-view"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-reveal-delay") || 0;
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // Animated timeline rail draw
  const timelineObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );
  document.querySelectorAll("[data-timeline]").forEach((t) => timelineObserver.observe(t));

  // Animated stat number counters
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-count") || "0");
        const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 1200;
        const start = performance.now();

        function step(now) {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const val = (target * eased).toFixed(decimals);
          el.textContent = `${val}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );
  document.querySelectorAll("[data-count]").forEach((c) => counterObserver.observe(c));

  // Active nav link highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-links a[data-nav]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((a) =>
            a.classList.toggle("active-link", a.getAttribute("data-nav") === id)
          );
        }
      });
    },
    { threshold: 0.32 }
  );
  sections.forEach((sec) => navObserver.observe(sec));
}

/* ---------- 3D Card Tilt, Spotlight Glare & Ambient Cursor Glow ---------- */
function setupInteractiveDepth() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow) {
    let glowX = -999;
    let glowY = -999;
    let glowRaf = false;
    document.addEventListener(
      "pointermove",
      (e) => {
        glowX = e.clientX;
        glowY = e.clientY;
        if (!glowRaf) {
          glowRaf = true;
          requestAnimationFrame(() => {
            cursorGlow.style.opacity = "0.75";
            cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
            glowRaf = false;
          });
        }
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    let cachedRect = null;
    let rafId = false;
    let lastX = 0;
    let lastY = 0;

    card.addEventListener("pointerenter", () => {
      cachedRect = card.getBoundingClientRect();
    });

    card.addEventListener(
      "pointermove",
      (e) => {
        if (!cachedRect) cachedRect = card.getBoundingClientRect();
        lastX = e.clientX;
        lastY = e.clientY;
        if (rafId) return;
        rafId = true;
        requestAnimationFrame(() => {
          const x = lastX - cachedRect.left;
          const y = lastY - cachedRect.top;
          card.style.setProperty("--mx", `${x}px`);
          card.style.setProperty("--my", `${y}px`);

          if (card.classList.contains("tilt-card")) {
            const rotateY = (x / cachedRect.width - 0.5) * 6;
            const rotateX = (y / cachedRect.height - 0.5) * -6;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
          }
          rafId = false;
        });
      },
      { passive: true }
    );

    card.addEventListener("pointerleave", () => {
      cachedRect = null;
      if (card.classList.contains("tilt-card")) {
        card.style.transform = "";
      }
    });
  });
}

/* ---------- Initialize Everything ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang, false, true);
  setupAutoScrollingSkills();
  setupProjectFilters();
  setupCertificateModal();
  setupProjectModal();
  setupScrollAnimations();
  setupInteractiveDepth();

  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark", true);
    });
  }

  const langSwitcher = document.getElementById("langSwitcher");
  const langToggleBtn = document.getElementById("langToggleBtn");
  if (langSwitcher && langToggleBtn) {
    langToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = langSwitcher.classList.toggle("open");
      langToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".lang-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLanguage(opt.getAttribute("data-lang"), true);
        langSwitcher.classList.remove("open");
        langToggleBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!langSwitcher.contains(e.target)) {
        langSwitcher.classList.remove("open");
        langToggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("active");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
      mobileMenuBtn.innerHTML = open
        ? '<i class="fas fa-times" aria-hidden="true"></i>'
        : '<i class="fas fa-bars" aria-hidden="true"></i>';
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  const toggleAchBtn = document.getElementById("toggleAchievements");
  const moreAch = document.getElementById("moreAchievements");
  if (toggleAchBtn && moreAch) {
    toggleAchBtn.addEventListener("click", () => {
      const isOpen = moreAch.classList.toggle("active");
      toggleAchBtn.classList.toggle("active", isOpen);
      const dict = TRANSLATIONS[currentLang];
      const span = toggleAchBtn.querySelector("span");
      if (span) span.textContent = isOpen ? dict.btn_show_less : dict.btn_more_ach;
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        window.scrollTo({
          top: targetEl.offsetTop - 74,
          behavior: "smooth",
        });
      }
    });
  });

  const contactForm = document.querySelector(".contact-form form");
  if (contactForm) {
    contactForm.addEventListener("submit", function () {
      const btn = this.querySelector('button[type="submit"]');
      if (!btn) return;
      const originalHTML = btn.innerHTML;
      setTimeout(() => {
        const msg = TRANSLATIONS[currentLang].form_sent;
        btn.innerHTML = `<i class="fas fa-check" aria-hidden="true"></i> ${msg}`;
        btn.style.background = "var(--success)";
        btn.style.color = "#0a0a0f";
        btn.disabled = true;

        setTimeout(() => {
          btn.innerHTML = originalHTML;
          btn.style.background = "";
          btn.style.color = "";
          btn.disabled = false;
        }, 3200);
      }, 300);
    });
  }
});

window.addEventListener("load", () => {
  const loader = document.getElementById("loading");
  if (loader) {
    requestAnimationFrame(() => loader.classList.add("hidden"));
  }
  if ("requestIdleCallback" in window) {
    requestIdleCallback(initVanta, { timeout: 1200 });
  } else {
    setTimeout(initVanta, 0);
  }
});
