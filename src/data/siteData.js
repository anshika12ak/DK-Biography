export const remoteImage = (path) => `https://pragyarthee.org${path}`;
export const localImage = (path) => `${process.env.PUBLIC_URL}${path}`;

export const person = {
  name: "Dhananjaya Kumar",
  role: "Founder and Chairman",
  site: "Pragyarthee.org",
  portrait: localImage("/images/dhananjaya-kumar-hero.jpg"),
  logo: remoteImage("/images/pragyarthee-logo.png"),
  intro:
    "Economist, education reformer, yoga teacher, author, and cultural thinker whose work spans economics, education, wellness, literature, and culture.",
  quote: "Child education creates adult mindset. Adult mindset creates society and culture.",
};

export const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Books", "/books"],
  ["Blog / Article", "/articles"],
  ["Gallery", "/gallery"],
  ["Awards & Certifications", "/awards-certifications"],
  ["Contact", "/contact"],
];

export const languageLinks = [
  ["English", "/"],
  ["Hindi", "/hi"],
];

export const visionCards = [
  {
    title: "One Cause and One Solution",
    category: "All",
    image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&w=1100&q=85",
    text:
      "Pragyarthee sees many human problems as mistakes of intelligence. Higher intelligence directed toward constructive, creative, and visionary action becomes the solution.",
  },
  {
    title: "The Cost of Inaction",
    category: "Education",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1100&q=85",
    text:
      "Existing education systems often do not awaken deep problem-solving, changed mindsets, alternate futures, or advanced culture and civilization.",
  },
  {
    title: "From Knowledge to Wisdom",
    category: "Pragyalay",
    image: remoteImage("/images/vision-img.jpg"),
    text:
      "Pragyalay supplements academic learning with enquiry, curiosity, observation, imagination, collective welfare, healthy lifestyle, and preservation of nature.",
  },
];

export const bookCategories = ["All", "Poetry", "Stories", "Yoga", "Drama", "Magazine"];

export const books = [
  {
    title: "Adhuri Baat",
    category: "Poetry",
    image: localImage("/images/books/png/adhuri-baat.png"),
    text: "A Hindi poetry collection by Dhananjaya Kumar.",
  },
  {
    title: "Barf Ki Deewar",
    category: "Poetry",
    image: localImage("/images/books/png/barf-ki-deewar.png"),
    text: "A poetry collection by Dhananjaya Kumar.",
  },
  {
    title: "From Valley to Mountain",
    category: "Drama",
    image: localImage("/images/books/png/from-valley-to-mountain.png"),
    text: "Two plays from politics and divinity by Dhananjaya Kumar.",
  },
  {
    title: "Dishantar",
    category: "Stories",
    image: localImage("/images/books/png/dishantar.png"),
    text: "Hindi writings from America, edited by Dhananjaya Kumar, Gulshan Madhur, and Madhu Maheshwari.",
  },
  {
    title: "Adhkhuli Khidki",
    category: "Poetry",
    image: localImage("/images/books/png/adhkhuli-khidki.png"),
    text: "A poetry collection by Dhananjaya Kumar.",
  },
  {
    title: "Lambi Udan Tak",
    category: "Poetry",
    image: localImage("/images/books/png/lambi-udaan-tak.png"),
    text: "A ghazal collection by Dhananjaya Kumar.",
  },
  {
    title: "Kathaantar",
    category: "Stories",
    image: localImage("/images/books/png/kathaantar.png"),
    text: "Hindi stories from America by Dhananjaya Kumar and Gulshan Madhur.",
  },
  {
    title: "Guftgu: Dhananjaya Kumar Special",
    category: "Magazine",
    image: localImage("/images/books/png/guftgu-2023.png"),
    text: "September 2023 special issue of Guftgu focused on poetry and yoga.",
  },
  {
    title: "Soul Speaks to the Seeker",
    category: "Yoga",
    image: localImage("/images/books/png/soul-speaks-to-seeker.png"),
    text: "Over 1,500 inspiring quotes compiled by Dhananjaya Kumar.",
  },
  {
    title: "Yoga Therapy",
    category: "Yoga",
    image: localImage("/images/books/png/yoga-therapy.png"),
    text: "A reference manual for yoga therapists, teachers, and professionals.",
  },
  {
    title: "Guided Deep Relaxation (Yoga Nidra)",
    category: "Yoga",
    image: localImage("/images/books/png/guided-deep-relaxation.png"),
    text: "Produced and narrated by Dhananjaya Kumar.",
  },
  {
    title: "Guftgu Literary Issue",
    category: "Magazine",
    image: localImage("/images/books/png/guftgu-special.png"),
    text: "A Hindustani literature quarterly issue featuring Dhananjaya Kumar.",
  },
];

export const spectrum = [
  ["Knowledge Abode", "Wisdom Abode"],
  ["Information", "Knowledge"],
  ["Knowledge", "Expertise"],
  ["Expertise", "Intelligence"],
  ["Intelligence", "Understanding"],
  ["Understanding", "Consciousness"],
  ["Material Knowledge", "Self Knowledge"],
  ["Selfishness", "Philanthropy"],
  ["Exploitation", "Nourishment"],
  ["Competition", "Cooperation"],
  ["Thought", "Contemplation"],
  ["Concentration", "Meditation"],
  ["Anxiety", "Encouragement"],
  ["Conflict", "Peace"],
  ["Personal gain", "Public Interest"],
  ["Loneliness", "Togetherness"],
  ["Prior knowledge", "Curiosity"],
  ["Knowledge acquisition", "Knowledge Creation"],
  ["Right", "Responsibility"],
  ["Imagination", "Structure"],
  ["Violence", "Mercy"],
  ["Suffocation", "Expression"],
  ["Language", "Literature"],
];

export const learningPoints = [
  "Avoiding mistake of intelligence (Pragya Aparaadh) as the root cause of problems.",
  "Stress-free learning without exams, deadlines, and competition.",
  "Problem-solving, critical thinking, far-sightedness, open-mindedness, and outside-the-box puzzles.",
  "Self-actualization by recognizing individual talent, potential, inspiration, and character.",
  "Self-expression through reading, writing, speaking, essays, stories, poetry, and biography.",
  "Personal, family, emotional, social, cultural, and civilizational value systems.",
  "Collective welfare, organization, value-addition, and learning beyond selfishness.",
  "Nature connect through compassion, preservation, deep learning, and oneness.",
  "Personal health, lifestyle, social responsibility, yoga, meditation, and spiritual growth.",
  "Learning from role models and brilliant men and women of the world.",
];

export const team = [
  { name: "Dhananjaya Kumar", role: "Founder and Chairman", image: remoteImage("/images/dhananjaya-kumar.jpeg") },
  { name: "Vandana Rai", role: "Coordinator", image: remoteImage("/images/rai-vandana.jpeg") },
  { name: "Rajnish Mishra", role: "Technical Manager", image: remoteImage("/images/mishra-rajnish.jpeg") },
  { name: "Adip Garg", role: "Director", image: remoteImage("/images/default-image.jpg") },
  { name: "Sunil Bhatnagar", role: "Director", image: remoteImage("/images/default-image.jpg") },
];

export const activityCards = [
  {
    title: "Wisdom Learning Circles",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
    text: "Sessions for curiosity, observation, imagination, open mind, and problem-solving.",
  },
  {
    title: "Yoga and Healthy Living",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=85",
    text: "Lifestyle, yoga, meditation, and spiritual growth for balanced learning.",
  },
  {
    title: "Community Awareness",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85",
    text: "Activities that connect education with collective welfare and social responsibility.",
  },
];

export const galleryItems = [
  { title: "School Resource Support", category: "Education", image: localImage("/images/gallery/pragyarthee-gallery-01.jpeg"), imagePosition: "center 42%" },
  { title: "Learning Materials Distribution", category: "Education", image: localImage("/images/gallery/pragyarthee-gallery-02.jpeg"), imagePosition: "center 45%" },
  { title: "Classroom Learning Session", category: "Learning", image: localImage("/images/gallery/pragyarthee-gallery-03.jpeg"), imagePosition: "center 50%" },
  { title: "Pragyalay School Visit", category: "Pragyalay", image: localImage("/images/gallery/pragyarthee-gallery-04.jpeg"), imagePosition: "center 50%" },
  { title: "Community Learning Circle", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-05.jpeg"), imagePosition: "center 48%" },
  { title: "Student Interaction", category: "Learning", image: localImage("/images/gallery/pragyarthee-gallery-06.jpeg"), imagePosition: "center 48%" },
  { title: "Education Outreach", category: "Education", image: localImage("/images/gallery/pragyarthee-gallery-07.jpeg"), imagePosition: "center 50%" },
  { title: "Literary Gathering", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-08.jpeg"), imagePosition: "center 35%" },
  { title: "Classroom Dialogue", category: "Education", image: localImage("/images/gallery/pragyarthee-gallery-09.jpeg"), imagePosition: "center 45%" },
  { title: "Wisdom Session", category: "Learning", image: localImage("/images/gallery/pragyarthee-gallery-10.jpeg"), imagePosition: "center 52%" },
  { title: "Rural School Visit", category: "Education", image: localImage("/images/gallery/pragyarthee-gallery-11.jpeg"), imagePosition: "center 50%" },
  { title: "Community Resource Support", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-12.jpeg"), imagePosition: "center 42%" },
  { title: "Family Cultural Event", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-13.jpeg"), imagePosition: "center 45%" },
  { title: "International School Event", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-14.jpeg"), imagePosition: "center 45%" },
  { title: "Literary Address", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-15.jpeg"), imagePosition: "center 40%" },
  { title: "Literary Magazine Event", category: "Community", image: localImage("/images/gallery/pragyarthee-gallery-16.jpeg"), imagePosition: "center 35%" },
  { title: "Dhananjaya Kumar", category: "Founder", image: remoteImage("/images/dhananjaya-kumar.jpeg"), imagePosition: "center 18%" },
  { title: "Wisdom Learning", category: "Learning", image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85", imagePosition: "center 45%" },
  { title: "Yoga and Balance", category: "Wellbeing", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1000&q=85", imagePosition: "center 52%" },
  { title: "Community Awareness", category: "Community", image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1000&q=85", imagePosition: "center 44%" },
];

export const awards = [
  {
    title: "Viraasat Icon Award",
    issuer: "Viraasat UK",
    year: "6-7 June 2026",
    image: localImage("/images/awards/viraasat-icon-award-plaque-2026.jpeg"),
    text: "Icon award presented to Yogacharya Dhananjaya Kumar, honouring excellence, legacy, and lasting contribution.",
  },
  {
    title: "Viraasat Icon Award Certificate",
    issuer: "Viraasat UK",
    year: "6-7 June 2026",
    image: localImage("/images/awards/viraasat-icon-award-certificate-2026.jpeg"),
    text: "Certificate recognizing outstanding contribution to yoga, meditation, holistic well-being, and spiritual knowledge.",
  },
  {
    title: "International Society of Poets Recognition",
    issuer: "The International Society of Poets",
    year: "Literary Honour",
    image: localImage("/images/awards/image1.jpg"),
    text: "Recognition connected with poetry and literary contribution.",
  },
  {
    title: "Bachelor of Arts",
    issuer: "University of Allahabad",
    year: "Academic",
    image: localImage("/images/awards/image11.jpg"),
    text: "Academic degree awarded to Dhananjaya Kumar.",
  },
  {
    title: "Strategic Decision Making and Critical Thinking",
    issuer: "Cornell University",
    year: "1997",
    image: localImage("/images/awards/cornell-strategic-decision-critical-thinking-1997.jpg"),
    text: "Certificate for completing the Strategic Decision Making and Critical Thinking Program at Cornell University.",
  },
  {
    title: "Strategic Marketing Management",
    issuer: "Harvard University Graduate School of Business Administration",
    year: "1997",
    image: localImage("/images/awards/harvard-strategic-marketing-management-1997.jpg"),
    text: "Certificate for successfully completing Strategic Marketing Management, June 15-27, 1997.",
  },
  {
    title: "Energy Investments in the 80s Seminar",
    issuer: "Stanford University",
    year: "1983",
    image: localImage("/images/awards/stanford-energy-investments-1983.jpg"),
    text: "Seminar certificate from Stanford University's Department of Engineering-Economic Systems.",
  },
  {
    title: "Forecasting Techniques",
    issuer: "The George Washington University",
    year: "1976",
    image: localImage("/images/awards/george-washington-forecasting-techniques.jpg"),
    text: "Certificate awarded for successful completion of the Advanced Engineering Education short noncredit course in Forecasting Techniques.",
  },
  {
    title: "Government Recognition",
    issuer: "Department of Posts, Government of India",
    year: "Certificate",
    image: localImage("/images/awards/image15.jpg"),
    text: "Certificate of recognition connected with official public service records.",
  },
  {
    title: "Narmada Kavya Yog Samman",
    issuer: "Narmada Kavya Yog",
    year: "Literary Honour",
    image: localImage("/images/awards/image16.jpg"),
    text: "Literary recognition for poetry and cultural contribution.",
  },
  {
    title: "Paridhi Forever Award",
    issuer: "Paridhi",
    year: "Award",
    image: localImage("/images/awards/image17.jpg"),
    text: "Public recognition through an award trophy.",
  },
  {
    title: "Guftgu Sahitya Samman",
    issuer: "Guftgu",
    year: "03 September 2023",
    image: localImage("/images/awards/image22.jpg"),
    text: "Sahitya samman presented in connection with literary work.",
  },
  {
    title: "Kavya-Yog Special Issue",
    issuer: "Guftgu",
    year: "September 2023",
    image: localImage("/images/awards/image25.jpg"),
    text: "Magazine recognition as a special issue focused on Dhananjaya Kumar's poetry and yoga work.",
  },
  {
    title: "Book Enrichment of Blanks",
    issuer: "Certificate of Appreciation",
    year: "Literary Work",
    image: localImage("/images/awards/image27.jpg"),
    text: "Certificate of appreciation for literary and social contribution.",
  },
  {
    title: "Sahitya Sadhak Samman",
    issuer: "Hasraj College",
    year: "12-13 January 2026",
    image: localImage("/images/awards/image28.jpg"),
    text: "Recognition for Hindi language and literature work.",
  },
  {
    title: "Hansraj College National Honour",
    issuer: "Hansraj College, University of Delhi",
    year: "National Youth Day",
    image: localImage("/images/awards/hansraj-college-national-honour.jpg"),
    text: "Recognition ceremony connected with National Youth Day at Hansraj College, University of Delhi.",
  },
  {
    title: "Kailash Gautam Samman Recognition",
    issuer: "Guftgu",
    year: "Literary Honour",
    image: localImage("/images/awards/kailash-gautam-samman-news.jpg"),
    text: "Hindi newspaper coverage noting Dhananjaya Kumar among writers selected for Kailash Gautam Samman.",
  },
  {
    title: "Book Distribution and Education Outreach",
    issuer: "Composite Vidyalaya Nadi",
    year: "Public Service",
    image: localImage("/images/awards/school-book-distribution-news.jpg"),
    text: "Newspaper coverage of books and educational resources provided to children in India.",
  },
  {
    title: "Hindi and Nature Language Coverage",
    issuer: "Jagran",
    year: "Media Coverage",
    image: localImage("/images/awards/hindi-prakriti-language-news.jpg"),
    text: "Media coverage highlighting Dhananjaya Kumar's views on Hindi, nature, and cultural connection.",
  },
  {
    title: "Literary Review: Kahi Ye Na Samjho",
    issuer: "Kailash Gautam",
    year: "Literary Review",
    image: localImage("/images/awards/kahi-ye-na-samjho-review.jpg"),
    text: "Published literary review and appreciation connected with Dhananjaya Kumar's poetic work.",
  },
  {
    title: "Literary and Cultural Event",
    issuer: "Public Programme",
    year: "Recognition",
    image: localImage("/images/awards/literary-event-photo.jpg"),
    text: "Photograph from a literary and cultural event connected with Dhananjaya Kumar's public work.",
  },
  {
    title: "World Congress on Yoga",
    issuer: "International Yoga Federation",
    year: "Diploma",
    image: localImage("/images/awards/image5.png"),
    text: "Yoga-related diploma and international recognition.",
  },
  {
    title: "Integral Yoga",
    issuer: "Babylon",
    year: "Yoga",
    image: localImage("/images/awards/image6.jpg"),
    text: "Yoga diploma connected with integral yoga training.",
  },
  {
    title: "Certificate of Social Service",
    issuer: "Bharat Sevashram Sangha",
    year: "Social Service",
    image: localImage("/images/awards/image31.jpg"),
    text: "Recognition for social service and community contribution.",
  },
];

export const importantLinks = [
  {
    title: "Pragyarthee Trust",
    type: "Website",
    text: "Official Pragyarthee Trust website.",
    href: "https://www.pragyarthee.org/",
  },
  {
    title: "Facebook",
    type: "Social Profile",
    text: "Follow Dhananjaya Kumar and the community work of Pragyarthee.",
    href: "https://www.facebook.com/dhananjaya.kumar.54390",
  },
  {
    title: "Yogacharya Dhananjaya Kumar",
    type: "YouTube Channel",
    text: "Yoga, education, wisdom, and community thought videos.",
    href: "https://youtube.com/@yogacharyadhananjayakumar?si=NuebwPkJhbjXCVi",
  },
  {
    title: "Yogic Dimensions",
    type: "YouTube Channel",
    text: "Yoga and spiritual learning videos.",
    href: "https://youtube.com/@yogicdimensions?si=L0SnXJuENwg2TYJj",
  },
  {
    title: "Pragyarthee",
    type: "YouTube Channel",
    text: "Pragyarthee learning and community videos.",
    href: "https://youtube.com/@pragyarthee?si=sfKvhViRV6LNOxdb",
  },
  {
    title: "RENEW",
    type: "Website",
    text: "RENEW website.",
    href: "https://www.renew1.org",
  },
  {
    title: "India Cultural and Spiritual Center",
    type: "Website",
    text: "India Cultural and Spiritual Center website.",
    href: "https://www.indiaschool.org",
  },
  {
    title: "Yoga System",
    type: "Website",
    text: "Yoga System website.",
    href: "https://www.yogasystem.com",
  },
];

export const articleItems = [
  {
    title: "Education as the Cultivation of Wisdom",
    category: "Education",
    text: "Reflections on moving beyond information toward intelligence, understanding, character, and consciousness.",
  },
  {
    title: "Yoga, Culture and Integrated Living",
    category: "Yoga",
    text: "Thoughts on yoga as a complete way of life that connects health, inner discipline, creativity, and service.",
  },
  {
    title: "A Vision for a Better Society",
    category: "Vision",
    text: "Ideas from Dhananjaya Kumar's work on education, social responsibility, nature, and human development.",
  },
];

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.58, ease: "easeOut" } },
};

const hiPerson = {
  ...person,
  name: "धनंजय कुमार",
  role: "संस्थापक और अध्यक्ष",
  intro:
    "प्रज्ञार्थी का उद्देश्य बुद्धि-केंद्रित शिक्षा, स्वस्थ जीवन, प्रकृति से जुड़ाव और सामाजिक जिम्मेदारी के माध्यम से बच्चों की बुद्धिमत्ता और भविष्य की मानवता को उन्नत करना है।",
  quote: "बाल शिक्षा वयस्क मानसिकता बनाती है। वयस्क मानसिकता समाज और संस्कृति बनाती है।",
};

const hiNavItems = [
  ["मुख्य पृष्ठ", "/"],
  ["परिचय", "/about"],
  ["पुस्तकें", "/books"],
  ["ब्लॉग / लेख", "/articles"],
  ["गैलरी", "/gallery"],
  ["पुरस्कार और प्रमाणपत्र", "/awards-certifications"],
  ["संपर्क", "/contact"],
];

const hiVisionCards = [
  {
    ...visionCards[0],
    title: "एक कारण और एक समाधान",
    category: "सभी",
    text:
      "प्रज्ञार्थी कई मानवीय समस्याओं को बुद्धि की भूल मानता है। रचनात्मक, सृजनशील और दूरदर्शी कार्य में लगी उच्च बुद्धि ही समाधान बनती है।",
  },
  {
    ...visionCards[1],
    title: "निष्क्रियता की कीमत",
    category: "शिक्षा",
    text:
      "वर्तमान शिक्षा व्यवस्था अक्सर गहरी समस्या-समाधान क्षमता, बदली हुई मानसिकता, वैकल्पिक भविष्य और उन्नत संस्कृति को जागृत नहीं कर पाती।",
  },
  {
    ...visionCards[2],
    title: "ज्ञान से प्रज्ञा तक",
    category: "प्रज्ञालय",
    text:
      "प्रज्ञालय शैक्षणिक पढ़ाई के साथ जिज्ञासा, अवलोकन, कल्पना, सामूहिक कल्याण, स्वस्थ जीवनशैली और प्रकृति संरक्षण को जोड़ता है।",
  },
];

const hiSpectrum = [
  ["ज्ञान निवास", "प्रज्ञा निवास"],
  ["सूचना", "ज्ञान"],
  ["ज्ञान", "विशेषज्ञता"],
  ["विशेषज्ञता", "बुद्धिमत्ता"],
  ["बुद्धिमत्ता", "समझ"],
  ["समझ", "चेतना"],
  ["भौतिक ज्ञान", "आत्मज्ञान"],
  ["स्वार्थ", "परोपकार"],
  ["शोषण", "पोषण"],
  ["प्रतिस्पर्धा", "सहयोग"],
  ["विचार", "चिंतन"],
  ["एकाग्रता", "ध्यान"],
  ["चिंता", "प्रोत्साहन"],
  ["संघर्ष", "शांति"],
  ["निजी लाभ", "जनहित"],
  ["अकेलापन", "साथ"],
  ["पूर्व ज्ञान", "जिज्ञासा"],
  ["ज्ञान प्राप्ति", "ज्ञान सृजन"],
  ["अधिकार", "जिम्मेदारी"],
  ["कल्पना", "संरचना"],
  ["हिंसा", "दया"],
  ["घुटन", "अभिव्यक्ति"],
  ["भाषा", "साहित्य"],
];

const hiLearningPoints = [
  "समस्याओं के मूल कारण के रूप में बुद्धि की भूल यानी प्रज्ञा अपराध से बचना।",
  "परीक्षा, समयसीमा और प्रतियोगिता के दबाव के बिना तनाव-मुक्त सीखना।",
  "समस्या-समाधान, आलोचनात्मक सोच, दूरदर्शिता, खुला मन और अलग ढंग की पहेलियां।",
  "व्यक्तिगत प्रतिभा, क्षमता, प्रेरणा और चरित्र को पहचानकर आत्म-विकास।",
  "पढ़ने, लिखने, बोलने, निबंध, कहानी, कविता और जीवनी के माध्यम से आत्म-अभिव्यक्ति।",
  "व्यक्तिगत, पारिवारिक, भावनात्मक, सामाजिक, सांस्कृतिक और सभ्यतागत मूल्य।",
  "स्वार्थ से आगे बढ़कर सामूहिक कल्याण, संगठन और मूल्य-वृद्धि।",
  "करुणा, संरक्षण, गहन सीख और एकत्व के साथ प्रकृति से जुड़ाव।",
  "स्वास्थ्य, जीवनशैली, सामाजिक जिम्मेदारी, योग, ध्यान और आध्यात्मिक विकास।",
  "दुनिया के प्रेरक पुरुषों और महिलाओं से सीखना।",
];

const hiTeam = team.map((member) => ({
  ...member,
  role:
    {
      "Founder and Chairman": "संस्थापक और अध्यक्ष",
      Coordinator: "समन्वयक",
      "Technical Manager": "तकनीकी प्रबंधक",
      Director: "निदेशक",
    }[member.role] || member.role,
}));

const hiActivityCards = [
  {
    ...activityCards[0],
    title: "प्रज्ञा सीखने के समूह",
    text: "जिज्ञासा, अवलोकन, कल्पना, खुले मन और समस्या-समाधान के लिए सत्र।",
  },
  {
    ...activityCards[1],
    title: "योग और स्वस्थ जीवन",
    text: "संतुलित सीखने के लिए जीवनशैली, योग, ध्यान और आध्यात्मिक विकास।",
  },
  {
    ...activityCards[2],
    title: "सामुदायिक जागरूकता",
    text: "ऐसी गतिविधियां जो शिक्षा को सामूहिक कल्याण और सामाजिक जिम्मेदारी से जोड़ती हैं।",
  },
];

const hiGalleryItems = galleryItems.map((item) => ({
  ...item,
  title:
    {
      "Dhananjaya Kumar": "धनंजय कुमार",
      "Wisdom Learning": "प्रज्ञा सीखना",
      "Yoga and Balance": "योग और संतुलन",
      "Community Awareness": "सामुदायिक जागरूकता",
    }[item.title] || item.title,
  category:
    {
      Founder: "संस्थापक",
      Education: "शिक्षा",
      Learning: "सीखना",
      Wellbeing: "स्वास्थ्य",
      Community: "समुदाय",
      Pragyalay: "प्रज्ञालय",
    }[item.category] || item.category,
}));

const hiAwards = awards.map((award) => ({
  ...award,
  title:
    {
      "Founder and Chairman": "संस्थापक और अध्यक्ष",
      "Yoga and Lifestyle Guidance": "योग और जीवनशैली मार्गदर्शन",
      "Education and Social Awareness": "शिक्षा और सामाजिक जागरूकता",
    }[award.title] || award.title,
  year: award.year === "Ongoing" ? "निरंतर" : award.year === "Public Work" ? "लोक कार्य" : "सामुदायिक कार्य",
  text:
    {
      "Founder and Chairman": "बच्चों और समुदायों के लिए प्रज्ञा-केंद्रित शिक्षा पहल बनाने में नेतृत्व।",
      "Yoga and Lifestyle Guidance": "योग, ध्यान, स्वस्थ जीवन और आध्यात्मिक विकास से जुड़ा सार्वजनिक शिक्षण और मीडिया कार्य।",
      "Education and Social Awareness": "सीखने, आत्म-अभिव्यक्ति, प्रकृति से जुड़ाव और सामाजिक जिम्मेदारी में योगदान।",
    }[award.title] || award.text,
}));

const hiImportantLinks = importantLinks.map((item) => ({
  ...item,
  title:
    {
      "Yogacharya Dhananjaya Kumar": "योगाचार्य धनंजय कुमार",
      "Facebook Community": "फेसबुक समुदाय",
    }[item.title] || item.title,
  type:
    {
      "YouTube Channel": "यूट्यूब चैनल",
      "Social Updates": "सामाजिक अपडेट",
      "Social Presence": "सोशल उपस्थिति",
    }[item.type] || item.type,
  text:
    {
      "Yogacharya Dhananjaya Kumar": "योग, शिक्षा, प्रज्ञा और सामुदायिक विचार से जुड़े सार्वजनिक वीडियो।",
      "Pragyarthee on X": "प्रज्ञार्थी और प्रज्ञालय पहल के अपडेट।",
      "Facebook Community": "धनंजय कुमार और प्रज्ञार्थी के सामुदायिक कार्य से जुड़े रहें।",
    }[item.title] || item.text,
}));

const hiArticleItems = [
  {
    title: "शिक्षा और प्रज्ञा का विकास",
    category: "शिक्षा",
    text: "सूचना से आगे बढ़कर बुद्धिमत्ता, समझ, चरित्र और चेतना की ओर जाने पर विचार।",
  },
  {
    title: "योग, संस्कृति और समग्र जीवन",
    category: "योग",
    text: "योग को स्वास्थ्य, अनुशासन, रचनात्मकता और सेवा से जोड़ने वाले जीवन-दर्शन के रूप में देखने वाले विचार।",
  },
  {
    title: "बेहतर समाज की दृष्टि",
    category: "दृष्टि",
    text: "शिक्षा, सामाजिक जिम्मेदारी, प्रकृति और मानव विकास पर धनंजय कुमार के कार्य से जुड़े विचार।",
  },
];

export const languageContent = {
  en: {
    languageName: "English",
    person,
    navItems,
    bookCategories,
    books,
    visionCards,
    spectrum,
    learningPoints,
    team,
    activityCards,
    galleryItems,
    awards,
    importantLinks,
    articleItems,
    labels: {
      by: "By",
      readMore: "Read More",
      quickLinks: "Quick Links",
      follow: "Follow",
      copyright: "(c) 2024 Pragyarthee. All Rights Reserved.",
      search: "Search",
      searchLinks: "Search links",
      activity: "Activity",
      featuredMedia: "Featured Media",
      sendMessage: "Send Message",
      name: "Name",
      email: "Email",
      phone: "Phone",
      subject: "Subject",
      message: "Message",
      subscribe: "Subscribe",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    home: {
      seoTitle: "Dhananjaya Kumar",
      roles: ["Founder", "Chairman", "Educator", "Yoga Teacher"],
      primaryButton: "Read More",
      secondaryButton: "Explore Books",
      stats: [
        ["50 +", "awards received"],
        ["50 k", "readers"],
        ["15 +", "books published"],
      ],
      discoverEyebrow: "Discover My Books",
      discoverTitle: "Explore the Vibrant Universe of Dhananjaya Kumar",
      featureEyebrow: "Pragyalay",
      featureTitle: "From information to consciousness",
      featureText:
        "Pragyarthee believes education is a transformative journey from information to knowledge, expertise, intelligence, understanding, and consciousness.",
      featureButton: "View Magazine",
      newsletterEyebrow: "Newsletter",
      newsletterTitle: "Stay updated with Pragyarthee",
      newsletterSuccess: "Thank you for subscribing.",
      contactCta: "Connect for activities, goals, education, donation, and community work.",
      contactButton: "Get In Touch",
    },
    pages: {
      about: {
        seoTitle: "About | Dhananjaya Kumar",
        seoDescription: "About Yogacharya Dhananjaya Kumar, economist, education reformer, yoga teacher, author, and cultural thinker.",
        eyebrow: "About Us",
        title: "Yogacharya Dhananjaya Kumar",
        text: "Economist, education reformer, yoga teacher, author, and cultural thinker whose work spans economics, education, wellness, literature, and culture.",
        bioEyebrow: "Profile",
        bioTitle: "A Life Dedicated to Human Development",
        bioParagraphs: [
          "Yogacharya Dhananjaya Kumar is an economist, education reformer, yoga teacher, author, and cultural thinker whose work reflects a lifelong commitment to human development. Over the past five decades, he has brought together insights from economics, education, wellness, literature, and culture to promote a more holistic and value-based approach to life and learning.",
          "Born in India and later becoming a U.S. citizen, Dhananjaya Kumar began his academic journey with a Bachelor of Arts from the University of Allahabad, followed by a Master's degree in Economics from Howard University. Driven by an enduring passion for learning, he continued to pursue advanced studies and executive programs at some of the world's most respected institutions.",
          "These multidisciplinary studies strengthened his understanding of economics, management, policy analysis, strategic leadership, and technological change.",
          "Dhananjaya Kumar spent nearly twenty-five years at the World Bank as a Senior Industrial Economist, where he worked on issues related to industrial development, trade policy, financial reforms, and public sector management. His assignments took him across Asia, Africa, the Middle East, and Europe, giving him firsthand exposure to diverse societies and development challenges. Over the years, he has traveled to more than 50 countries across five continents, studying economic systems, infrastructure, education, and cultural traditions.",
          "A lifelong learner, he has undertaken extensive study of the world's leading education systems, explored the lives and ideas of great thinkers and educators, and developed a deep appreciation for Vedic philosophy, spirituality, science, mathematics, astronomy, technology, and healthcare. These diverse influences have shaped his conviction that education must nurture character, creativity, and social responsibility alongside intellectual growth.",
          "Alongside his work at the World Bank, he designed and conducted international training programs through the World Bank Economic Development Institute and later taught economics, quantitative methods, and decision-making at institutions in the United States.",
          "Following his retirement from the World Bank in 1998, Dhananjaya Kumar devoted himself fully to yoga, education, and social service. A certified senior yoga instructor and yoga therapist, he views yoga as a science of integrated living that promotes harmony of body, mind, and spirit.",
          "His commitment to preserving and sharing India's cultural heritage began even earlier. In 1982, he established a cultural center in the United States dedicated to Indian performing arts, yoga, and languages. Through its programs and outreach, the center has served nearly 100,000 families and inspired many more.",
          "For more than two decades, Dhananjaya Kumar has focused his energies on educational transformation, cultural awareness, and community development. He is the Founder and Director of India International School, the Founder of RENEW (Reform Education for a New World), a U.S.-based nonprofit organization, and the Founder of Pragyarthee Trust, India. Through these initiatives, he has worked to promote value-based education, character development, and innovative learning models for a rapidly changing world.",
          "His contributions to education and society include the publication of 15 books, hundreds of articles, and the creation of more than 1,000 educational videos. He has spoken at numerous international conferences, personally visited dozens of schools, interacted with hundreds of teachers, and remained connected with thousands of educators and institutions through his outreach efforts.",
          "Dhananjaya Kumar is also an accomplished poet, playwright, and author whose literary works reflect a deep engagement with Indian culture and human values. His contributions to Hindi literature have earned him numerous honors and awards from different states across India.",
          "In addition, he has worked as a writer, producer, and director in film and television and has created multilingual educational content for international platforms, including the Discovery Channel.",
          "Whether as an economist, educator, yogacharya, author, or social visionary, Dhananjaya Kumar's work has been guided by a simple belief: education is not merely the transmission of knowledge, but the cultivation of wisdom, character, and a sense of responsibility toward humanity. Through his continuing efforts, he seeks to inspire individuals and institutions to build a more enlightened, compassionate, and sustainable world.",
        ],
        bioCredentialsTitle: "Professional Diplomas from Prestigious Universities",
        bioCredentials: [
          { institution: "Harvard University Graduate School of Business Administration", program: "Strategic Marketing Management" },
          { institution: "Cornell University", program: "Strategic Decision Making and Critical Thinking" },
          { institution: "Stanford University", program: "Energy Investments" },
          { institution: "George Washington University", program: "Advanced Engineering Education" },
        ],
        visionEyebrow: "Our Vision",
        visionTitle: "Higher intelligence for constructive, creative, and visionary action.",
        teamEyebrow: "Our Team",
        teamTitle: "People Behind Pragyarthee",
      },
      books: {
        seoTitle: "Books | Dhananjaya Kumar",
        seoDescription: "Explore books, poetry, yoga, drama, magazines, and literary work by Dhananjaya Kumar.",
        eyebrow: "Books",
        title: "Books, Poetry, Yoga and Literary Work",
        text: "A curated shelf of Dhananjaya Kumar's Hindi and English publications, magazine features, yoga resources, poetry, stories, and plays.",
        sectionEyebrow: "Discover My Books",
        sectionTitle: "Explore Dhananjaya Kumar's Published Work",
      },
      articles: {
        seoTitle: "Blog and Articles | Dhananjaya Kumar",
        seoDescription: "Read articles, reflections, and thought pieces by Dhananjaya Kumar.",
        eyebrow: "Blog / Article",
        title: "Articles, Essays and Reflections",
        text: "A focused reading space for Dhananjaya Kumar's ideas on education, wisdom, yoga, culture, and social transformation.",
        sectionEyebrow: "Writing",
        sectionTitle: "Featured Articles",
      },
      gallery: {
        seoTitle: "Gallery | Dhananjaya Kumar",
        seoDescription: "Gallery of Dhananjaya Kumar and Pragyarthee education, yoga, and community work.",
        eyebrow: "Gallery",
        title: "Moments from Pragyarthee",
        text: "A visual collection of education, wisdom learning, yoga, community awareness, and Pragyarthee's ongoing vision.",
        sectionEyebrow: "Gallery",
        sectionTitle: "Explore the Journey in Pictures",
      },
      awards: {
        seoTitle: "Awards and Certifications | Dhananjaya Kumar",
        seoDescription: "Awards, academic certificates, yoga diplomas, literary honours, and public recognition for Dhananjaya Kumar.",
        eyebrow: "Awards & Certifications",
        title: "Awards, Certificates and Recognitions",
        text: "Academic achievements, professional certificates, yoga diplomas, literary honours, and public recognitions connected with Dhananjaya Kumar.",
        sectionEyebrow: "Recognition",
        sectionTitle: "Awards & Certifications",
        sectionText: "A visual record of certificates, honours, awards, diplomas, and literary recognitions.",
      },
      goals: {
        seoTitle: "Goals | Dhananjaya Kumar",
        seoDescription: "Pragyarthee goals and learning spectrum from knowledge abode to wisdom abode.",
        eyebrow: "Our Goals",
        title: "From Knowledge Abode to Wisdom Abode",
        text: "A transformative journey from information to knowledge, intelligence, understanding, and consciousness.",
        sectionEyebrow: "Learning Spectrum",
        sectionTitle: "Transitions that shape deeper intelligence",
        sectionText: "Pragyarthee works on a learning spectrum to enhance a student's learning curve.",
        priorityEyebrow: "Learning Priorities",
        priorityTitle: "What the spectrum develops",
      },
      links: {
        seoTitle: "Important Links | Dhananjaya Kumar",
        seoDescription: "Important public links and social channels for Dhananjaya Kumar and Pragyarthee.",
        eyebrow: "Important Links",
        title: "Media, Social Channels and Public Updates",
        text: "Follow Pragyarthee and Dhananjaya Kumar through public channels and community platforms.",
      },
      activities: {
        seoTitle: "Activities | Dhananjaya Kumar",
        seoDescription: "Activities by Pragyarthee around wisdom learning, yoga, and community awareness.",
        eyebrow: "Activities",
        title: "Education, Yoga and Community Awareness",
        text: "Activities connect learning with curiosity, self-expression, health, social responsibility, and nature.",
        mediaTitle: "Talks and public learning resources",
        mediaText: "Use this section for videos, interviews, community talks, and educational media connected with Dhananjaya Kumar.",
      },
      contact: {
        seoTitle: "Contact | Dhananjaya Kumar",
        seoDescription: "Contact Pragyarthee by phone, email, or contact form.",
        eyebrow: "Contact",
        title: "Get In Touch",
        text: "",
        success: "Message sent successfully.",
        ready: "EmailJS is ready. Add your service, template, and public key to send real emails.",
      },
      donate: {
        seoTitle: "Donate | Dhananjaya Kumar",
        seoDescription: "Support Pragyarthee's education, activities, and social awareness work.",
        eyebrow: "Donate Now",
        title: "Support Wisdom-Centered Education",
        text: "Your support helps Pragyarthee continue education, activities, and social awareness work for children and communities.",
        cardTitle: "Contribute to Pragyarthee",
        cardText: "For donation details, contact Pragyarthee directly. The original site also links a Donate Now section for supporters.",
        originalButton: "Open Original Donate Page",
        contactButton: "Contact First",
      },
    },
  },
  hi: {
    languageName: "हिन्दी",
    person: hiPerson,
    navItems: hiNavItems,
    bookCategories: ["सभी", "शिक्षा", "प्रज्ञालय", "दृष्टि"],
    books,
    visionCards: hiVisionCards,
    spectrum: hiSpectrum,
    learningPoints: hiLearningPoints,
    team: hiTeam,
    activityCards: hiActivityCards,
    galleryItems: hiGalleryItems,
    awards: hiAwards,
    importantLinks: hiImportantLinks,
    articleItems: hiArticleItems,
    labels: {
      by: "द्वारा",
      readMore: "और पढ़ें",
      quickLinks: "त्वरित लिंक",
      follow: "फॉलो करें",
      copyright: "(c) 2024 प्रज्ञार्थी. सर्वाधिकार सुरक्षित.",
      search: "खोजें",
      searchLinks: "लिंक खोजें",
      activity: "गतिविधि",
      featuredMedia: "विशेष मीडिया",
      sendMessage: "संदेश भेजें",
      name: "नाम",
      email: "ईमेल",
      phone: "फोन",
      subject: "विषय",
      message: "संदेश",
      subscribe: "सदस्यता लें",
      openMenu: "मेन्यू खोलें",
      closeMenu: "मेन्यू बंद करें",
    },
    home: {
      seoTitle: "धनंजय कुमार | प्रज्ञार्थी",
      roles: ["संस्थापक", "अध्यक्ष", "शिक्षक", "योग शिक्षक"],
      primaryButton: "और पढ़ें",
      secondaryButton: "कार्य देखें",
      stats: [
        ["50 +", "प्राप्त पुरस्कार"],
        ["50 k", "पाठक"],
        ["15 +", "प्रकाशित पुस्तकें"],
      ],
      discoverEyebrow: "मेरी पुस्तकें",
      discoverTitle: "प्रज्ञार्थी की जीवंत दुनिया देखें",
      featureEyebrow: "प्रज्ञालय",
      featureTitle: "सूचना से चेतना तक",
      featureText:
        "प्रज्ञार्थी मानता है कि शिक्षा सूचना से ज्ञान, विशेषज्ञता, बुद्धिमत्ता, समझ और चेतना तक की परिवर्तनकारी यात्रा है।",
      featureButton: "पत्रिका देखें",
      newsletterEyebrow: "न्यूजलेटर",
      newsletterTitle: "प्रज्ञार्थी से जुड़े अपडेट पाएं",
      newsletterSuccess: "सदस्यता लेने के लिए धन्यवाद।",
      contactCta: "गतिविधियों, लक्ष्यों, शिक्षा, दान और सामुदायिक कार्य के लिए जुड़ें।",
      contactButton: "संपर्क करें",
    },
    pages: {
      about: {
        seoTitle: "धनंजय कुमार परिचय | प्रज्ञार्थी",
        seoDescription: "प्रज्ञार्थी, उसकी दृष्टि, टीम और संस्थापक धनंजय कुमार का परिचय।",
        eyebrow: "हमारा परिचय",
        title: "बुद्धिमान बच्चों और बेहतर भविष्य की मानवता का निर्माण",
        text: "प्रज्ञार्थी शिक्षा के माध्यम से बुद्धिमत्ता, प्रज्ञा और रचनात्मक संस्कृति बनाने के लिए समर्पित है।",
        visionEyebrow: "हमारी दृष्टि",
        visionTitle: "रचनात्मक, सृजनशील और दूरदर्शी कार्य के लिए उच्च बुद्धिमत्ता।",
        teamEyebrow: "हमारी टीम",
        teamTitle: "प्रज्ञार्थी के पीछे के लोग",
      },
      books: {
        seoTitle: "पुस्तकें | धनंजय कुमार",
        seoDescription: "धनंजय कुमार के प्रज्ञार्थी विचारों को पुस्तक शैली में देखें।",
        eyebrow: "पुस्तकें",
        title: "प्रज्ञार्थी की जीवंत दुनिया देखें",
        text: "धनंजय कुमार की शिक्षा, प्रज्ञा और सामाजिक दृष्टि के लिए पुस्तक शैली का पृष्ठ।",
        sectionEyebrow: "मेरी पुस्तकें",
        sectionTitle: "धनंजय कुमार का कार्य देखें",
      },
      articles: {
        seoTitle: "ब्लॉग और लेख | धनंजय कुमार",
        seoDescription: "धनंजय कुमार के शिक्षा, प्रज्ञा, योग, संस्कृति और सामाजिक परिवर्तन से जुड़े विचार पढ़ें।",
        eyebrow: "ब्लॉग / लेख",
        title: "लेख, निबंध और विचार",
        text: "धनंजय कुमार के शिक्षा, प्रज्ञा, योग, संस्कृति और सामाजिक परिवर्तन से जुड़े विचारों के लिए एक केंद्रित पाठन स्थान।",
        sectionEyebrow: "लेखन",
        sectionTitle: "प्रमुख लेख",
      },
      gallery: {
        seoTitle: "गैलरी | धनंजय कुमार",
        seoDescription: "धनंजय कुमार और प्रज्ञार्थी के शिक्षा, योग और सामुदायिक कार्य की गैलरी।",
        eyebrow: "गैलरी",
        title: "प्रज्ञार्थी के क्षण",
        text: "शिक्षा, प्रज्ञा सीखने, योग, सामुदायिक जागरूकता और प्रज्ञार्थी की यात्रा का दृश्य संग्रह।",
        sectionEyebrow: "गैलरी",
        sectionTitle: "यात्रा को चित्रों में देखें",
      },
      awards: {
        seoTitle: "पुरस्कार और प्रमाणपत्र | धनंजय कुमार",
        seoDescription: "धनंजय कुमार और प्रज्ञार्थी से जुड़े पुरस्कार, प्रमाणपत्र और सार्वजनिक कार्य।",
        eyebrow: "पुरस्कार और प्रमाणपत्र",
        title: "सम्मान, प्रमाणपत्र और सार्वजनिक कार्य",
        text: "धनंजय कुमार के नेतृत्व, शिक्षा कार्य, योग मार्गदर्शन और सामुदायिक योगदान से जुड़े मुख्य बिंदु।",
        sectionEyebrow: "सम्मान",
        sectionTitle: "पुरस्कार और प्रमाणपत्र",
        sectionText: "यहां प्रमाणपत्र, सम्मान, पहचान और सार्वजनिक उपलब्धियां दिखाएं।",
      },
      goals: {
        seoTitle: "लक्ष्य | प्रज्ञार्थी",
        seoDescription: "ज्ञान निवास से प्रज्ञा निवास तक प्रज्ञार्थी के लक्ष्य और सीखने का विस्तार।",
        eyebrow: "हमारे लक्ष्य",
        title: "ज्ञान निवास से प्रज्ञा निवास तक",
        text: "सूचना से ज्ञान, बुद्धिमत्ता, समझ और चेतना तक की परिवर्तनकारी यात्रा।",
        sectionEyebrow: "सीखने का विस्तार",
        sectionTitle: "गहरी बुद्धिमत्ता बनाने वाले बदलाव",
        sectionText: "प्रज्ञार्थी विद्यार्थी की सीखने की क्षमता बढ़ाने के लिए इस विस्तार पर काम करता है।",
        priorityEyebrow: "सीखने की प्राथमिकताएं",
        priorityTitle: "यह विस्तार क्या विकसित करता है",
      },
      links: {
        seoTitle: "महत्वपूर्ण लिंक | प्रज्ञार्थी",
        seoDescription: "धनंजय कुमार और प्रज्ञार्थी के सार्वजनिक लिंक और सोशल चैनल।",
        eyebrow: "महत्वपूर्ण लिंक",
        title: "मीडिया, सोशल चैनल और सार्वजनिक अपडेट",
        text: "सार्वजनिक चैनलों और सामुदायिक मंचों के माध्यम से प्रज्ञार्थी और धनंजय कुमार से जुड़ें।",
      },
      activities: {
        seoTitle: "गतिविधियां | प्रज्ञार्थी",
        seoDescription: "प्रज्ञा सीखने, योग और सामुदायिक जागरूकता से जुड़ी प्रज्ञार्थी की गतिविधियां।",
        eyebrow: "गतिविधियां",
        title: "शिक्षा, योग और सामुदायिक जागरूकता",
        text: "गतिविधियां सीखने को जिज्ञासा, आत्म-अभिव्यक्ति, स्वास्थ्य, सामाजिक जिम्मेदारी और प्रकृति से जोड़ती हैं।",
        mediaTitle: "वार्ताएं और सार्वजनिक सीखने के संसाधन",
        mediaText: "यहां धनंजय कुमार से जुड़े वीडियो, साक्षात्कार, सामुदायिक वार्ता और शैक्षिक मीडिया दिखाएं।",
      },
      contact: {
        seoTitle: "संपर्क | प्रज्ञार्थी",
        seoDescription: "फोन, ईमेल या संपर्क फॉर्म से प्रज्ञार्थी से संपर्क करें।",
        eyebrow: "संपर्क",
        title: "संपर्क करें",
        text: "गतिविधियों, लक्ष्यों, शिक्षा, दान और सामुदायिक कार्य के लिए प्रज्ञार्थी से जुड़ें।",
        success: "संदेश सफलतापूर्वक भेजा गया।",
        ready: "EmailJS तैयार है। वास्तविक ईमेल भेजने के लिए अपनी service, template और public key जोड़ें।",
      },
      donate: {
        seoTitle: "दान | प्रज्ञार्थी",
        seoDescription: "प्रज्ञार्थी की शिक्षा, गतिविधियों और सामाजिक जागरूकता कार्य का समर्थन करें।",
        eyebrow: "दान करें",
        title: "प्रज्ञा-केंद्रित शिक्षा का समर्थन करें",
        text: "आपका सहयोग बच्चों और समुदायों के लिए शिक्षा, गतिविधियों और सामाजिक जागरूकता कार्य को आगे बढ़ाता है।",
        cardTitle: "प्रज्ञार्थी में योगदान दें",
        cardText: "दान विवरण के लिए सीधे प्रज्ञार्थी से संपर्क करें। मूल साइट पर समर्थकों के लिए Donate Now अनुभाग भी है।",
        originalButton: "मूल दान पृष्ठ खोलें",
        contactButton: "पहले संपर्क करें",
      },
    },
  },
};
