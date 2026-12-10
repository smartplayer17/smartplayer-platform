import { Locale } from "@/i18n/translations";

export interface InnerFeature {
  title: string;
  desc: string;
  metric?: string;
}

export interface InnerPageContent {
  id: string;
  category: "product" | "solution" | "industry" | "company" | "legal";
  badgeGe: string;
  badgeEn: string;
  titleGe: string;
  titleAccentGe: string;
  titleEn: string;
  titleAccentEn: string;
  subtitleGe: string;
  subtitleEn: string;
  heroImage: string;
  kpisGe: { value: string; label: string }[];
  kpisEn: { value: string; label: string }[];
  featuresTitleGe: string;
  featuresTitleEn: string;
  featuresGe: InnerFeature[];
  featuresEn: InnerFeature[];
  useCasesTitleGe: string;
  useCasesTitleEn: string;
  useCasesGe: string[];
  useCasesEn: string[];
  ctaTitleGe?: string;
  ctaTitleEn?: string;
}

export const INNER_PAGES: Record<string, InnerPageContent> = {
  // ================= PRODUCTS (4) =================
  "products/cms": {
    id: "products/cms",
    category: "product",
    badgeGe: "პროდუქტი • CMS პლატფორმა",
    badgeEn: "Product • CMS Platform",
    titleGe: "კონტენტის ცენტრალიზებული ",
    titleAccentGe: "მართვის სისტემა (CMS)",
    titleEn: "Centralized Content ",
    titleAccentEn: "Management System (CMS)",
    subtitleGe:
      "მართეთ ასობით ეკრანი საქართველოს ნებისმიერ წერტილში ერთი ვებ-პანელიდან: დაგეგმეთ განრიგები, დაყავით ეკრანი ზონებად და აკონტროლეთ მოწყობილობების სტატუსი რეალურ დროში.",
    subtitleEn:
      "Control hundreds of displays across any location from a single web dashboard: schedule playlists, split screen zones, and monitor device health in real time.",
    heroImage: "/images/HeroSection2.jpg",
    kpisGe: [
      { value: "99.9%", label: "სისტემის უწყვეტი მუშაობა (Uptime)" },
      { value: "< 3 წმ", label: "კონტენტის სინქრონიზაციის სისწრაფე" },
      { value: "100%", label: "ავტონომიური Offline ჩვენება ინტერნეტის გარეშე" },
    ],
    kpisEn: [
      { value: "99.9%", label: "Platform Uptime SLA" },
      { value: "< 3 sec", label: "Content Sync Latency" },
      { value: "100%", label: "Autonomous Offline Playback" },
    ],
    featuresTitleGe: "CMS პლატფორმის ძირითადი შესაძლებლობები",
    featuresTitleEn: "Core CMS Capabilities",
    featuresGe: [
      {
        title: "ეკრანების დაჯგუფება და თეგირება",
        desc: "დაყავით ეკრანები ქალაქების, ფილიალების, სართულების ან ზონების მიხედვით და გაუშვით მიზნობრივი კამპანიები.",
      },
      {
        title: "მულტი-ზონალური განლაგება",
        desc: "გაყავით ეკრანი რამდენიმე დამოუკიდებელ ზონად: ძირითადი ვიდეო, მორბენალი სტრიქონი, ამინდი, ვალუტის კურსი და QR კოდი.",
      },
      {
        title: "ჭკვიანი განრიგი (Dayparting)",
        desc: "დაგეგმეთ კონტენტი კვირის დღეების, საათებისა და თარიღების მიხედვით წინასწარ მთელი თვის განმავლობაში.",
      },
      {
        title: "დისტანციური მონიტორინგი და სქრინშოთები",
        desc: "აკონტროლეთ თითოეული ეკრანის ჩართულობა, ტემპერატურა, მეხსიერება და მიიღეთ რეალური დროის სქრინშოთები.",
      },
      {
        title: "როლებისა და უფლებების მართვა",
        desc: "მიანიჭეთ განსხვავებული წვდომა მარკეტინგის გუნდს, რეგიონულ მენეჯერებსა და IT ადმინისტრატორებს.",
      },
      {
        title: "Proof-of-Play ანგარიშგება",
        desc: "დეტალური სტატისტიკა და ექსპორტირებადი რეპორტები თითოეული სარეკლამო რგოლის გაშვების რაოდენობასა და ხანგრძლივობაზე.",
      },
    ],
    featuresEn: [
      {
        title: "Screen Grouping & Tagging",
        desc: "Organize displays by city, branch, floor, or zone and publish targeted campaigns effortlessly.",
      },
      {
        title: "Multi-Zone Screen Layouts",
        desc: "Divide any screen into independent zones: main video, ticker tape, weather, exchange rates, and QR codes.",
      },
      {
        title: "Smart Dayparting & Scheduling",
        desc: "Schedule playlists by time of day, day of week, or campaign dates weeks in advance.",
      },
      {
        title: "Remote Monitoring & Live Screenshots",
        desc: "Track device connectivity, storage, and temperature with real-time remote screenshots.",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        desc: "Assign granular permissions for marketing teams, regional managers, and IT administrators.",
      },
      {
        title: "Proof-of-Play Analytics",
        desc: "Export detailed audit logs and playback reports for every promotional video and partner ad.",
      },
    ],
    useCasesTitleGe: "ვისთვის არის განკუთვნილი SmartPlayer CMS?",
    useCasesTitleEn: "Who Uses SmartPlayer CMS?",
    useCasesGe: [
      "საცალო ვაჭრობისა და სუპერმარკეტების ქსელები (10-დან 1000+ ეკრანამდე)",
      "კომერციული ბანკები და მიკროსაფინანსო ორგანიზაციები",
      "სავაჭრო ცენტრები, სასტუმროები და რესტორნების ქსელები",
      "კლინიკები, სააფთიაქო ქსელები და საგანმანათლებლო დაწესებულებები",
    ],
    useCasesEn: [
      "Retail & supermarket chains (from 10 to 1,000+ screens)",
      "Commercial banks & financial service branches",
      "Shopping malls, hospitality groups & QSR chains",
      "Healthcare clinics, pharmacies & university campuses",
    ],
  },

  "products/corptv": {
    id: "products/corptv",
    category: "product",
    badgeGe: "პროდუქტი • კორპორატიული TV",
    badgeEn: "Product • Corporate TV & IPTV",
    titleGe: "კორპორატიული ტელევიზია და ",
    titleAccentGe: "შიდა კომუნიკაცია (IPTV)",
    titleEn: "Corporate TV and ",
    titleAccentEn: "Internal Communications (IPTV)",
    subtitleGe:
      "გააერთიანეთ ოფისები, საწარმოო ობიექტები და ფილიალები ერთიან საინფორმაციო სივრცეში: KPI დაშბორდები, HR სიახლეები, ლაივ-სტრიმები და თანამშრომელთა ინფორმირება.",
    subtitleEn:
      "Unify offices, production facilities, and branches into a single communication channel: live KPI dashboards, HR news, townhall streams, and staff alerts.",
    heroImage: "/images/products-corptv.jpg",
    kpisGe: [
      { value: "3.5x", label: "თანამშრომელთა ჩართულობის ზრდა" },
      { value: "BI / ERP", label: "PowerBI, Grafana და 1C/SAP ინტეგრაცია" },
      { value: "Live", label: "HLS / RTSP / YouTube პირდაპირი ჩართვები" },
    ],
    kpisEn: [
      { value: "3.5x", label: "Higher Employee Engagement" },
      { value: "BI / ERP", label: "PowerBI, Grafana & ERP Integration" },
      { value: "Live", label: "HLS / RTSP / YouTube Live Streams" },
    ],
    featuresTitleGe: "კორპორატიული TV-ის შესაძლებლობები",
    featuresTitleEn: "Corporate TV Features",
    featuresGe: [
      {
        title: "KPI და BI დაშბორდების გამოტანა",
        desc: "გამოიტანეთ გაყიდვების, წარმოებისა და სერვისის მეტრიკები რეალურ დროში PowerBI, Tableau ან შიდა CRM-იდან.",
      },
      {
        title: "HR სიახლეები და დაბადების დღეები",
        desc: "ავტომატური მილოცვები, ახალი თანამშრომლების წარდგენა, ვაკანსიები და კომპანიის მიღწევები.",
      },
      {
        title: "უსაფრთხოებისა და საგანგებო შეტყობინებები",
        desc: "შრომის უსაფრთხოების ინსტრუქციები საწარმოებში და მყისიერი ევაკუაციის/განგაშის სიგნალის გაშვება ყველა ეკრანზე.",
      },
      {
        title: "მენეჯმენტის Live მიმართვები",
        desc: "ჩართეთ პირდაპირი ვიდეო-ტრანსლაცია ყველა ფილიალის ეკრანზე ერთდროულად.",
      },
    ],
    featuresEn: [
      {
        title: "Live KPI & BI Dashboards",
        desc: "Display real-time sales, production, and SLA metrics from PowerBI, Tableau, or internal CRMs.",
      },
      {
        title: "HR Announcements & Recognition",
        desc: "Automated birthday greetings, new hire introductions, internal vacancies, and company milestones.",
      },
      {
        title: "Safety Briefings & Emergency Alerts",
        desc: "Workplace safety reminders and instant full-screen emergency override broadcasts.",
      },
      {
        title: "Executive Townhall Live Streams",
        desc: "Broadcast live video streams to all branch offices simultaneously.",
      },
    ],
    useCasesTitleGe: "გამოყენების სცენარები",
    useCasesTitleEn: "Key Use Cases",
    useCasesGe: [
      "ბიზნეს ცენტრების ლობი და მისაღები ზონები",
      "საწარმოო ქარხნები და ლოგისტიკური ტერმინალები",
      "ქოლ-ცენტრები და გაყიდვების დეპარტამენტები",
      "სათაო ოფისების საკონფერენციო და მოსასვენებელი სივრცეები",
    ],
    useCasesEn: [
      "Business center lobbies and reception areas",
      "Manufacturing plants and logistics warehouses",
      "Call centers and sales floors",
      "Corporate headquarters and breakrooms",
    ],
  },

  "products/templates": {
    id: "products/templates",
    category: "product",
    badgeGe: "პროდუქტი • შაბლონები და ვიჯეტები",
    badgeEn: "Product • Templates & Widgets",
    titleGe: "ვიზუალური რედაქტორი, ",
    titleAccentGe: "შაბლონები და ვიჯეტები",
    titleEn: "Visual Editor, ",
    titleAccentEn: "Templates & Widgets",
    subtitleGe:
      "შექმენით პროფესიონალური ეკრანული კონტენტი დიზაინერისა და პროგრამისტის გარეშე: მზა შაბლონები, ეროვნული ბანკის ვალუტის კურსები, ამინდი, RSS სიახლეები და QR გენერატორი.",
    subtitleEn:
      "Design professional screen layouts without designers or developers: ready-made templates, live currency rates, weather, RSS feeds, and dynamic QR codes.",
    heroImage: "/images/HeroSection4.jpg",
    kpisGe: [
      { value: "50+", label: "მზა ინდუსტრიული შაბლონი" },
      { value: "15+", label: "ჩაშენებული დინამიკური ვიჯეტი" },
      { value: "0 კოდი", label: "Drag & Drop ვიზუალური კონსტრუქტორი" },
    ],
    kpisEn: [
      { value: "50+", label: "Ready Industry Templates" },
      { value: "15+", label: "Built-In Dynamic Widgets" },
      { value: "No-Code", label: "Drag & Drop Visual Builder" },
    ],
    featuresTitleGe: "ჩაშენებული ვიჯეტები და ინსტრუმენტები",
    featuresTitleEn: "Built-In Widgets & Tools",
    featuresGe: [
      {
        title: "ვალუტის კურსების ვიჯეტი (NBG / კომერციული)",
        desc: "საქართველოს ეროვნული ბანკისა და კომერციული კურსების ავტომატური განახლება ლარის (GEL) წყვილებთან.",
      },
      {
        title: "ამინდის პროგნოზი და საათი",
        desc: "თბილისის, ბათუმის, ქუთაისისა და საქართველოს ყველა ქალაქის ავტომატური ამინდის ვიჯეტი.",
      },
      {
        title: "ციფრული მენიუ ბორდის კონსტრუქტორი",
        desc: "ფასების, კერძების ფოტოებისა და აქციების მყისიერი რედაქტირება პირდაპირ ბრაუზერიდან.",
      },
      {
        title: "RSS სიახლეები, HTML5 და იფრეიმები",
        desc: "ნებისმიერი ვებ-გვერდის, სოციალური ქსელის კედლის ან საინფორმაციო არხის ჩაშენება ეკრანის ზონაში.",
      },
    ],
    featuresEn: [
      {
        title: "Currency Exchange Widget (NBG / Commercial)",
        desc: "Automated live exchange rate tables for GEL, USD, EUR, and GBP.",
      },
      {
        title: "Localized Weather & World Clock",
        desc: "Real-time weather forecasts for Tbilisi, Batumi, Kutaisi, and any custom location.",
      },
      {
        title: "Digital Menu Board Builder",
        desc: "Update prices, dish photos, and sold-out items instantly from your browser.",
      },
      {
        title: "RSS News, HTML5 & Web Widgets",
        desc: "Embed live web pages, social feeds, and custom HTML5 applications into any screen zone.",
      },
    ],
    useCasesTitleGe: "რატომ ზოგავს დროს ჩვენი რედაქტორი?",
    useCasesTitleEn: "Why Teams Love the Visual Editor",
    useCasesGe: [
      "ახალი აქციის ან ფასდაკლების გაშვება 2 წუთში დიზაინერის მოლოდინის გარეშე",
      "ბრენდბუქის ფერებისა და ქართული შრიფტების სრული მხარდაჭერა",
      "ვერტიკალური (Portrait) და ჰორიზონტალური (Landscape) ეკრანების ადაპტაცია",
    ],
    useCasesEn: [
      "Launch new store promotions in 2 minutes without waiting on design teams",
      "Full support for custom brand fonts (Georgian & Latin) and color palettes",
      "Seamless support for Portrait, Landscape, and custom LED aspect ratios",
    ],
  },

  "products/player": {
    id: "products/player",
    category: "product",
    badgeGe: "პროდუქტი • მედია პლეერი",
    badgeEn: "Product • Media Player App",
    titleGe: "უნივერსალური ",
    titleAccentGe: "SmartPlayer მედია პლეერი",
    titleEn: "Universal ",
    titleAccentEn: "SmartPlayer Media Player",
    subtitleGe:
      "ერთიანი კლიენტ-აპლიკაცია, რომელიც მუშაობს ოპერაციული სისტემების 95%-ზე: პროფესიონალურ SoC პანელებზე (Samsung Tizen, LG webOS) და ნებისმიერ გარე მედია-ბოქსზე.",
    subtitleEn:
      "A unified client application compatible with 95% of operating systems: native Smart TV System-on-Chip (Samsung Tizen, LG webOS) and external media players.",
    heroImage: "/images/HeroSection3.jpg",
    kpisGe: [
      { value: "95%", label: "ოპერაციულ სისტემებთან თავსებადობა" },
      { value: "4K / 60fps", label: "ულტრა-მაღალი გარჩევადობის მხარდაჭერა" },
      { value: "Offline", label: "ლოკალური ქეშირება და უწყვეტი ჩვენება" },
    ],
    kpisEn: [
      { value: "95%", label: "OS & Hardware Compatibility" },
      { value: "4K / 60fps", label: "Ultra-HD Hardware Acceleration" },
      { value: "Offline", label: "Local Caching & Zero-Black-Screen Playback" },
    ],
    featuresTitleGe: "მხარდაჭერილი პლატფორმები და ფუნქციები",
    featuresTitleEn: "Supported Platforms & Features",
    featuresGe: [
      {
        title: "Samsung Tizen და LG webOS (SoC)",
        desc: "პირდაპირი ინსტალაცია პროფესიონალურ ეკრანებზე გარე მედია-პლეერისა და ზედმეტი კაბელების გარეშე.",
      },
      {
        title: "Android, Windows, Linux და Raspberry Pi",
        desc: "სრული თავსებადობა ნებისმიერ TV Box-თან, მინი-PC-სთან და ინდუსტრიულ კომპიუტერებთან.",
      },
      {
        title: "BrightSign, Hisense, Lumien, Hikvision",
        desc: "სპეციალიზებული Digital Signage მოწყობილობებისა და LED კონტროლერების მხარდაჭერა.",
      },
      {
        title: "ავტომატური გადატვირთვა და თვითაღდგენა (Watchdog)",
        desc: "ელექტროენერგიის ან ინტერნეტის გათიშვის შემდეგ აპლიკაცია ავტომატურად ირთვება და აგრძელებს განრიგს.",
      },
    ],
    featuresEn: [
      {
        title: "Native Samsung Tizen & LG webOS (SoC)",
        desc: "Install directly onto commercial displays without external media boxes or extra cabling.",
      },
      {
        title: "Android, Windows, Linux & Raspberry Pi",
        desc: "Full support for Android TV boxes, mini-PCs, and industrial computers.",
      },
      {
        title: "BrightSign, Hisense, Lumien, Hikvision",
        desc: "Native integration with commercial signage hardware and LED controllers.",
      },
      {
        title: "Watchdog Auto-Recovery",
        desc: "Automatically restarts and resumes scheduled playback after power or network interruptions.",
      },
    ],
    useCasesTitleGe: "ტექნიკური უპირატესობები",
    useCasesTitleEn: "Technical Highlights",
    useCasesGe: [
      "კონტენტის წინასწარი ჩამოტვირთვა მოწყობილობის მეხსიერებაში",
      "ეკრანების კადრული სინქრონიზაცია ვიდეო კედლებისა და მენიუ ბორდებისთვის",
      "დისტანციური Firmware და აპლიკაციის განახლება (OTA)",
    ],
    useCasesEn: [
      "Pre-caching media files locally on internal storage",
      "Frame-accurate synchronization across multi-screen setups",
      "Over-the-air (OTA) remote app updates and configuration",
    ],
  },

  // ================= SOLUTIONS (4) =================
  "solutions/walls": {
    id: "solutions/walls",
    category: "solution",
    badgeGe: "გადაწყვეტილება • ვიდეო კედლები",
    badgeEn: "Solution • Video Walls",
    titleGe: "ვიდეო კედლები და ",
    titleAccentGe: "არასტანდარტული LED ეკრანები",
    titleEn: "Video Walls and ",
    titleAccentEn: "Custom LED Displays",
    subtitleGe:
      "მართეთ ნებისმიერი კონფიგურაციის ვიდეო კედელი (2x2, 3x3, პანორამული, ასიმეტრიული) კადრული სიზუსტითა და იდეალური სინქრონიზაციით.",
    subtitleEn:
      "Power any video wall configuration (2x2, 3x3, panoramic, or artistic layouts) with frame-accurate synchronization.",
    heroImage: "/images/screengridsection - Wall.jpg",
    kpisGe: [
      { value: "8K+", label: "კომბინირებული რეზოლუციის მხარდაჭერა" },
      { value: "< 10 მწმ", label: "ეკრანებს შორის კადრული სინქრონიზაცია" },
      { value: "ნებისმიერი", label: "მატრიცული და კასტომ განლაგება" },
    ],
    kpisEn: [
      { value: "8K+", label: "Combined Canvas Resolution" },
      { value: "< 10 ms", label: "Inter-Screen Frame Sync" },
      { value: "Custom", label: "Matrix & Artistic Topologies" },
    ],
    featuresTitleGe: "ვიდეო კედლების მართვის ფუნქციონალი",
    featuresTitleEn: "Video Wall Capabilities",
    featuresGe: [
      {
        title: "ერთიანი ტილო ან დამოუკიდებელი ეკრანები",
        desc: "გაუშვით ერთი პანორამული ვიდეო მთელ კედელზე ან დინამიკურად გადართეთ თითოეული ეკრანი ცალ-ცალკე რეჟიმზე.",
      },
      {
        title: "კონტროლერის გარეშე სინქრონიზაცია",
        desc: "SmartPlayer-ის პროგრამული სინქრონიზაცია საშუალებას გაძლევთ ააწყოთ ვიდეო კედელი ძვირადღირებული აპარატურული სპლიტერების გარეშე.",
      },
      {
        title: "ჩარჩოების კომპენსაცია (Bezel Compensation)",
        desc: "გამოსახულების გეომეტრიის ავტომატური კორექტირება ეკრანების გადაბმის ზოლებში.",
      },
      {
        title: "გარე და შიდა LED ფასადების მხარდაჭერა",
        desc: "არასტანდარტული პროპორციის LED პორტალების, სვეტებისა და მედია-ფასადების მართვა.",
      },
    ],
    featuresEn: [
      {
        title: "Unified Canvas or Independent Tiles",
        desc: "Play a single ultra-wide video across the entire wall or switch tiles to independent content zones on schedule.",
      },
      {
        title: "Software-Based Sync",
        desc: "Build synchronized video walls using standard SoC displays without expensive hardware matrix splitters.",
      },
      {
        title: "Bezel Compensation",
        desc: "Automatic pixel offset adjustment for seamless geometry across display seams.",
      },
      {
        title: "Indoor & Outdoor LED Portals",
        desc: "Support for custom pixel-pitch LED arches, columns, and building facades.",
      },
    ],
    useCasesTitleGe: "სად გამოიყენება ვიდეო კედლები?",
    useCasesTitleEn: "Ideal Applications",
    useCasesGe: [
      "ფლაგმანური მაღაზიების ვიტრინები და სავაჭრო მოლების ატრიუმები",
      "ავტოსალონები და დეველოპერული კომპანიების გაყიდვების ოფისები",
      "სიტუაციური ცენტრები, დისპეტჩერიზაცია და საკონფერენციო დარბაზები",
      "სპორტული არენები, კინოთეატრები და აეროპორტები",
    ],
    useCasesEn: [
      "Flagship retail storefronts and shopping mall atriums",
      "Automotive showrooms and real estate sales galleries",
      "Command centers, control rooms, and boardrooms",
      "Sports arenas, cinemas, and transport terminals",
    ],
  },

  "solutions/touchscreens": {
    id: "solutions/touchscreens",
    category: "solution",
    badgeGe: "გადაწყვეტილება • ინტერაქტიული კიოსკები",
    badgeEn: "Solution • Interactive Kiosks",
    titleGe: "ინტერაქტიული სენსორული ",
    titleAccentGe: "კიოსკები და პანელები",
    titleEn: "Interactive Touch ",
    titleAccentEn: "Kiosks & Displays",
    subtitleGe:
      "მიეცით მომხმარებელს საშუალება თავად დაათვალიეროს პროდუქტების კატალოგი, შეამოწმოს ფასი, იპოვოს სასურველი ობიექტი ან მიიღოს სერვისი თვითმომსახურების რეჟიმში.",
    subtitleEn:
      "Empower visitors to browse product catalogs, check prices, find directions, or complete self-service requests on touchscreens.",
    heroImage: "/images/screengridsection - Kiosk.jpg",
    kpisGe: [
      { value: "+35%", label: "მომხმარებლის ჩართულობისა და კონვერსიის ზრდა" },
      { value: "24/7", label: "ციფრული კონსულტანტი ფილიალში" },
      { value: "Idle Mode", label: "ლოდინის რეჟიმში სარეკლამო ვიდეოს გაშვება" },
    ],
    kpisEn: [
      { value: "+35%", label: "Higher Customer Conversion" },
      { value: "24/7", label: "Automated In-Store Digital Consultant" },
      { value: "Idle Mode", label: "Promotional Attract Loop When Idle" },
    ],
    featuresTitleGe: "ინტერაქტიული კიოსკების შესაძლებლობები",
    featuresTitleEn: "Interactive Kiosk Capabilities",
    featuresGe: [
      {
        title: "უსასრულო თარო (Endless Aisle) რითეილში",
        desc: "აჩვენეთ სრული ონლაინ კატალოგი მაღაზიაში, თუნდაც კონკრეტული ზომა ან მოდელი ფილიალში არ იყოს.",
      },
      {
        title: "სარეკლამო Screensaver რეჟიმი",
        desc: "როდესაც კიოსკს არავინ ეხება, ეკრანზე ავტომატურად ტრიალებს სარეკლამო რგოლები; შეხებისას იხსნება ინტერაქტიული მენიუ.",
      },
      {
        title: "უკუკავშირისა და შეფასების ფორმები (NPS)",
        desc: "შეაგროვეთ მომხმარებლის შეფასებები, ჩაატარეთ გამოკითხვები და დაარეგისტრირეთ ლოიალობის პროგრამაში.",
      },
      {
        title: "უსაფრთხო Kiosk Lockdown რეჟიმი",
        desc: "დაბლოკილია სისტემური მენიუ და გარე საიტებზე გადასვლა — მომხმარებელი ხედავს მხოლოდ ნებადართულ ინტერფეისს.",
      },
    ],
    featuresEn: [
      {
        title: "Endless Aisle Product Catalog",
        desc: "Showcase your full e-commerce inventory in-store even when specific sizes or models are out of stock.",
      },
      {
        title: "Smart Promotional Attract Loop",
        desc: "Plays scheduled video ads when idle and switches instantly to the interactive experience on touch.",
      },
      {
        title: "Customer Feedback & Loyalty Capture",
        desc: "Collect NPS ratings, run surveys, and enroll shoppers into loyalty programs.",
      },
      {
        title: "Secure Kiosk Lockdown",
        desc: "Prevents unauthorized OS access or external browsing with enterprise kiosk security.",
      },
    ],
    useCasesTitleGe: "გამოყენების სფეროები",
    useCasesTitleEn: "Common Deployments",
    useCasesGe: [
      "ტექნიკის, ტანსაცმლისა და კოსმეტიკის მაღაზიები",
      "საბანკო ფილიალები და სახელმწიფო სერვის-ცენტრები",
      "სასტუმროების ლობი, მუზეუმები და საგამოფენო სივრცეები",
      "სამედიცინო ცენტრები (ექიმთან ჩაწერა და სერვისების გზამკვლევი)",
    ],
    useCasesEn: [
      "Electronics, fashion, and cosmetics stores",
      "Bank branches and public service halls",
      "Hotel lobbies, museums, and exhibition centers",
      "Medical clinics (appointment check-in and directory)",
    ],
  },

  "solutions/menuboards": {
    id: "solutions/menuboards",
    category: "solution",
    badgeGe: "გადაწყვეტილება • ციფრული მენიუ ბორდები",
    badgeEn: "Solution • Digital Menu Boards",
    titleGe: "ციფრული მენიუ ბორდები ",
    titleAccentGe: "HoReCa-სა და სწრაფი კვებისთვის",
    titleEn: "Digital Menu Boards for ",
    titleAccentEn: "HoReCa & QSR Chains",
    subtitleGe:
      "გაზარდეთ საშუალო ჩეკი მადისაღმძვრელი ვიდეო-ანიმაციებით, შეცვალეთ მენიუ დღის მონაკვეთების მიხედვით (საუზმე/ლანჩი/ვახშამი) და დაასინქრონეთ ფასები POS სისტემასთან.",
    subtitleEn:
      "Boost average order value with dynamic video menus, automate breakfast/lunch/dinner dayparting, and sync prices directly with your POS.",
    heroImage: "/images/screengridsection - Meniu.jpg",
    kpisGe: [
      { value: "+28%", label: "საშუალო ჩეკისა და იმპულსური გაყიდვების ზრდა" },
      { value: "0 ₾", label: "ბეჭდური მენიუების განახლების ხარჯი" },
      { value: "POS Sync", label: "iiko, R-Keeper და ლოკალურ POS-თან ინტეგრაცია" },
    ],
    kpisEn: [
      { value: "+28%", label: "Average Order Value & Upsell Lift" },
      { value: "$0", label: "Print Menu Replacement Costs" },
      { value: "POS Sync", label: "iiko, R-Keeper & POS Price Sync" },
    ],
    featuresTitleGe: "ციფრული მენიუ ბორდების უპირატესობები",
    featuresTitleEn: "Digital Menu Board Advantages",
    featuresGe: [
      {
        title: "ავტომატური Dayparting (საუზმე → ლანჩი → ვახშამი)",
        desc: "მენიუ ავტომატურად იცვლება დათქმულ საათზე პერსონალის ჩარევის გარეშე.",
      },
      {
        title: "Stop-List და ფასების მყისიერი განახლება",
        desc: "თუ პროდუქტი ამოიწურა, იგი ავტომატურად იფარება ეკრანიდან ან იცვლება სხვა შეთავაზებით.",
      },
      {
        title: "სინქრონიზებული ვიდეო-ბანერი რამდენიმე ეკრანზე",
        desc: "გაუშვით ერთიანი ეფექტური პრომო-ანიმაცია სალაროს თავზე განთავსებულ 3, 4 ან 5 ეკრანზე ერთდროულად.",
      },
      {
        title: "Drive-Thru (გარე) და შიდა ეკრანების მართვა",
        desc: "მაღალი სიკაშკაშის გარე მენიუებისა და დარბაზის ეკრანების ერთიანი კონტროლი.",
      },
    ],
    featuresEn: [
      {
        title: "Automated Dayparting (Breakfast → Lunch → Dinner)",
        desc: "Menus switch automatically at scheduled hours without staff intervention.",
      },
      {
        title: "Instant Stop-List & Price Updates",
        desc: "Automatically hide sold-out items or update prices across all locations in seconds.",
      },
      {
        title: "Multi-Screen Synchronized Promo Takeovers",
        desc: "Run synchronized full-width food animations across 3, 4, or 5 over-the-counter displays.",
      },
      {
        title: "Indoor Counter & Outdoor Drive-Thru Support",
        desc: "Manage both indoor dining room boards and high-brightness drive-thru displays.",
      },
    ],
    useCasesTitleGe: "სად ინერგება?",
    useCasesTitleEn: "Where It Works Best",
    useCasesGe: [
      "სწრაფი კვების ობიექტები (QSR), ბურგერ-ბარები და პიცერიები",
      "ყავის ქსელები, საკონდიტროები და საცხობები",
      "კინოთეატრების ბარები და გასართობი ცენტრების ფუდ-კორტები",
      "ავტოგასამართი სადგურების კაფე-მარკეტები",
    ],
    useCasesEn: [
      "Quick service restaurants (QSR), burger bars & pizzerias",
      "Coffee shop chains, bakeries & cafes",
      "Cinema concession stands & shopping mall food courts",
      "Gas station convenience store cafes",
    ],
  },

  "solutions/navigations": {
    id: "solutions/navigations",
    category: "solution",
    badgeGe: "გადაწყვეტილება • ციფრული ნავიგაცია",
    badgeEn: "Solution • Digital Wayfinding",
    titleGe: "ინტერაქტიული ციფრული ",
    titleAccentGe: "ნავიგაციის სისტემები (Wayfinding)",
    titleEn: "Interactive Digital ",
    titleAccentEn: "Wayfinding & Directories",
    subtitleGe:
      "დაეხმარეთ სტუმრებსა და მომხმარებლებს მარტივად იპოვონ სასურველი მაღაზია, ოფისი, კაბინეტი ან გასასვლელი 2D/3D ინტერაქტიული რუკების საშუალებით.",
    subtitleEn:
      "Help visitors easily locate stores, offices, departments, or gates with interactive 2D/3D maps and smart directory screens.",
    heroImage: "/images/screengridsection - navigation.jpg",
    kpisGe: [
      { value: "2D / 3D", label: "სართულების ინტერაქტიული რუკები" },
      { value: "QR Route", label: "მარშრუტის გადატანა სმარტფონში QR კოდით" },
      { value: "Ad Monetization", label: "დამატებითი სარეკლამო შემოსავალი მოლებისთვის" },
    ],
    kpisEn: [
      { value: "2D / 3D", label: "Interactive Multi-Floor Maps" },
      { value: "QR Route", label: "Mobile Route Handoff via QR Code" },
      { value: "Ad Monetization", label: "Sponsored Search & Ad Placements" },
    ],
    featuresTitleGe: "ნავიგაციის სისტემის ფუნქციები",
    featuresTitleEn: "Wayfinding Capabilities",
    featuresGe: [
      {
        title: "მყისიერი ძიება კატეგორიებითა და სახელით",
        desc: "ობიექტების ძიება ქართულ და ინგლისურ ენებზე: მაღაზიები, რესტორნები, ბანკომატები, ლიფტები და პარკინგი.",
      },
      {
        title: "ოპტიმალური მარშრუტის დახაზვა (შშმ პირთა ადაპტაციით)",
        desc: "ანიმირებული მარშრუტი სართულებს შორის ესკალატორის ან ლიფტის არჩევის შესაძლებლობით.",
      },
      {
        title: "QR კოდით მარშრუტის ტელეფონში გახსნა",
        desc: "ვიზიტორი ასკანერებს QR კოდს და დახაზული მარშრუტი მიჰყვება მის სმარტფონში.",
      },
      {
        title: "მოიჯარეების აქციებისა და ბანერების მონეტიზაცია",
        desc: "გაყიდეთ სარეკლამო ადგილები ნავიგაციის პანელზე სავაჭრო ცენტრის მოიჯარეებზე.",
      },
    ],
    featuresEn: [
      {
        title: "Bilingual Search by Name & Category",
        desc: "Instant search in Georgian and English for shops, restaurants, ATMs, elevators, and parking.",
      },
      {
        title: "Animated Multi-Floor Routing (Accessible Routes)",
        desc: "Step-by-step animated paths with elevator-only accessible routing options.",
      },
      {
        title: "QR Code Mobile Handoff",
        desc: "Visitors scan a QR code on the kiosk to take the turn-by-turn route on their smartphone.",
      },
      {
        title: "Tenant Promotion & Ad Monetization",
        desc: "Monetize wayfinding screens with sponsored tenant listings and promotional banners.",
      },
    ],
    useCasesTitleGe: "სად გამოიყენება?",
    useCasesTitleEn: "Key Locations",
    useCasesGe: [
      "სავაჭრო და გასართობი ცენტრები (მოლები)",
      "მრავალფუნქციური ბიზნეს ცენტრები და ტექნოპარკები",
      "დიდი ჰოსპიტლები, კლინიკები და საუნივერსიტეტო კამპუსები",
      "აეროპორტები, რკინიგზის სადგურები და საგამოფენო პავილიონები",
    ],
    useCasesEn: [
      "Shopping malls and entertainment complexes",
      "Class-A business centers and tech parks",
      "Large hospitals, clinics, and university campuses",
      "Airports, train stations, and expo centers",
    ],
  },
};

export interface IndustryPageDetail {
  slug: string;
  titleGe: string;
  titleEn: string;
  subtitleGe: string;
  subtitleEn: string;
  image: string;
  kpiValue: string;
  kpiLabelGe: string;
  kpiLabelEn: string;
  bulletsGe: string[];
  bulletsEn: string[];
}

export const ALL_INDUSTRIES: IndustryPageDetail[] = [
  {
    slug: "retail",
    titleGe: "რითეილი და სავაჭრო ქსელები",
    titleEn: "Retail & Supermarket Chains",
    subtitleGe:
      "გაზარდეთ გაყიდვები ვიტრინის, სალაროს ზონისა და თაროების ციფრული ეკრანების ცენტრალიზებული მართვით.",
    subtitleEn:
      "Drive in-store sales with centralized control of window displays, checkout screens, and digital shelf headers.",
    image: "/images/industriessection - retail.jpg",
    kpiValue: "+28%",
    kpiLabelGe: "პრომო-პროდუქციის გაყიდვების ზრდა",
    kpiLabelEn: "Promotional Item Sales Lift",
    bulletsGe: [
      "აქციებისა და ფასდაკლებების მყისიერი გაშვება ყველა ფილიალში",
      "მომწოდებლების (FMCG ბრენდების) სარეკლამო სლოტების მონეტიზაცია Proof-of-Play რეპორტებით",
      "ფონური მუსიკისა და აუდიო-ანონსების ერთიანი მართვა სავაჭრო დარბაზში",
    ],
    bulletsEn: [
      "Instant nationwide rollout of price promotions and seasonal campaigns",
      "Monetize in-store screen time for FMCG supplier brands with Proof-of-Play reports",
      "Unified background music and promotional audio announcements",
    ],
  },
  {
    slug: "banks",
    titleGe: "ბანკები და საფინანსო სექტორი",
    titleEn: "Banks & Financial Sector",
    subtitleGe:
      "ფილიალების თანამედროვე ციფრული ტრანსფორმაცია: ვალუტის კურსების ავტომატიზაცია, რიგის მართვა და საბანკო პროდუქტების შეთავაზება.",
    subtitleEn:
      "Modernize bank branches with automated exchange rate boards, queue display integration, and targeted financial promotions.",
    image: "/images/industriessection - BANK.jpg",
    kpiValue: "100%",
    kpiLabelGe: "კურსებისა და ტარიფების ავტომატური სინქრონიზაცია",
    kpiLabelEn: "Automated Rate & Tariff Synchronization",
    bulletsGe: [
      "ეროვნული და კომერციული ვალუტის კურსების ავტომატური გამოტანა API-ით",
      "On-Premise (შიდა სერვერზე) ინსტალაციის მხარდაჭერა საბანკო უსაფრთხოების სტანდარტებით",
      "ლოდინის ზონაში იპოთეკური, სადეპოზიტო და ბიზნეს პროდუქტების მიზნობრივი კომუნიკაცია",
    ],
    bulletsEn: [
      "Automated live currency exchange rates via API integration",
      "On-Premise deployment meeting strict banking security standards",
      "Targeted mortgage, deposit, and business loan promotions in waiting areas",
    ],
  },
  {
    slug: "education",
    titleGe: "საგანმანათლებლო დაწესებულებები",
    titleEn: "Educational Institutions",
    subtitleGe:
      "უნივერსიტეტების, სკოლებისა და ტრენინგ-ცენტრების ერთიანი საინფორმაციო ეკოსისტემა.",
    subtitleEn:
      "Unified campus communication for universities, schools, and training centers.",
    image: "/images/industriessection - Education.jpg",
    kpiValue: "< 5 წმ",
    kpiLabelGe: "ცხრილებისა და განცხადებების განახლება მთელ კამპუსში",
    kpiLabelEn: "Campus-Wide Schedule & Alert Updates",
    bulletsGe: [
      "ლექციებისა და აუდიტორიების დინამიკური განრიგი",
      "სტუდენტური ღონისძიებების, კონფერენციებისა და სიახლეების ანონსები",
      "კამპუსის ინტერაქტიული ნავიგაცია და საგანგებო შეტყობინებების სისტემა",
    ],
    bulletsEn: [
      "Dynamic lecture schedules and classroom occupancy displays",
      "Student events, conferences, and academic announcements",
      "Interactive campus wayfinding and emergency broadcast alerts",
    ],
  },
  {
    slug: "gasstations",
    titleGe: "ავტოგასამართი სადგურები",
    titleEn: "Gas Stations & Convenience Stores",
    subtitleGe:
      "სადგურების ქსელის, მინი-მარკეტებისა და ყავის კუთხეების ეკრანების ცენტრალიზებული მართვა მთელი ქვეყნის მასშტაბით.",
    subtitleEn:
      "Centralized screen management for fuel stations, convenience stores, and coffee corners nationwide.",
    image: "/images/industriessection - GAS.jpg",
    kpiValue: "+32%",
    kpiLabelGe: "მინი-მარკეტისა და ყავა/კომბო შეთავაზებების ზრდა",
    kpiLabelEn: "Convenience Store & Coffee Combo Upsell",
    bulletsGe: [
      "სალაროსთან და ყავის აპარატებთან განთავსებული მენიუ ეკრანების მართვა",
      "ლოიალობის ბარათებისა და საწვავის აქციების კომუნიკაცია",
      "უწყვეტი Offline მუშაობა რეგიონულ და მაგისტრალურ სადგურებზე სუსტი ინტერნეტის პირობებშიც",
    ],
    bulletsEn: [
      "Checkout and coffee zone digital menu boards",
      "Loyalty program and fuel discount promotions",
      "Reliable offline playback at highway locations with unstable connectivity",
    ],
  },
  {
    slug: "sport",
    titleGe: "სპორტული და ფიტნეს ცენტრები",
    titleEn: "Sports Facilities & Fitness Clubs",
    subtitleGe:
      "შექმენით ენერგიული ატმოსფერო და გაზარდეთ დამატებითი სერვისების გაყიდვები ფიტნეს კლუბებსა და სპორტულ არენებზე.",
    subtitleEn:
      "Energize members and boost personal training and bar sales across fitness clubs and sports arenas.",
    image: "/images/industriessection - sport.jpg",
    kpiValue: "+24%",
    kpiLabelGe: "პერსონალური ვარჯიშებისა და ფიტნეს-ბარის გაყიდვები",
    kpiLabelEn: "Personal Training & Supplement Bar Sales",
    bulletsGe: [
      "ჯგუფური ვარჯიშების განრიგი და ტრენერების პროფილები",
      "ფიტნეს-ბარის ციფრული მენიუ და აბონემენტის განახლების აქციები",
      "სავარჯიშო ზონების მოტივაციური ვიდეო და აუდიო ფონი",
    ],
    bulletsEn: [
      "Live group class schedules and trainer profiles",
      "Smoothie bar digital menus and membership renewal offers",
      "Motivational workout video and synchronized background audio",
    ],
  },
  {
    slug: "offices",
    titleGe: "ოფისები და ბიზნეს ცენტრები",
    titleEn: "Offices & Business Centres",
    subtitleGe:
      "თანამედროვე კორპორატიული კომუნიკაცია, ვიზიტორთა მისალმება და ბიზნეს ცენტრის ნავიგაცია.",
    subtitleEn:
      "Modern corporate communications, lobby welcome screens, and business center directories.",
    image: "/images/industriessection - corp.jpg",
    kpiValue: "3.5x",
    kpiLabelGe: "შიდა კომუნიკაციის ეფექტურობა",
    kpiLabelEn: "Internal Communication Reach",
    bulletsGe: [
      "ლობის მისასალმებელი ეკრანები და სართულების ციფრული დირექტორია",
      "შეხვედრების ოთახების (Meeting Rooms) დაჯავშნის ეკრანები კალენდართან სინქრონიზაციით",
      "შიდა კორპორატიული TV, KPI დაშბორდები და HR სიახლეები",
    ],
    bulletsEn: [
      "Lobby welcome displays and digital tenant directories",
      "Meeting room booking tablets synced with corporate calendars",
      "Corporate TV, live KPI dashboards, and HR announcements",
    ],
  },
  {
    slug: "medicine",
    titleGe: "სამედიცინო დაწესებულებები და ფარმაცია",
    titleEn: "Healthcare & Pharmacy Networks",
    subtitleGe:
      "გააუმჯობესეთ პაციენტების გამოცდილება კლინიკებში და გაზარდეთ პრომო-პროდუქციის გაყიდვები სააფთიაქო ქსელებში.",
    subtitleEn:
      "Enhance patient experience in clinics and drive promotional sales across pharmacy chains.",
    image: "/images/industriessection - healt.jpg",
    kpiValue: "-40%",
    kpiLabelGe: "ლოდინის აღქმული დროის შემცირება კლინიკებში",
    kpiLabelEn: "Reduction in Perceived Waiting Time",
    bulletsGe: [
      "ექიმების განრიგი, კაბინეტების ნავიგაცია და რიგის ნომრების ინტეგრაცია",
      "სააფთიაქო ქსელებში სეზონური და დერმო-კოსმეტიკური აქციების მართვა",
      "პროფილაქტიკური კვლევებისა და ჩექ-აფ პაკეტების პოპულარიზაცია",
    ],
    bulletsEn: [
      "Doctor schedules, room wayfinding, and queue system integration",
      "Seasonal and dermo-cosmetic promotions across pharmacy chains",
      "Preventive check-up package awareness in waiting areas",
    ],
  },
  {
    slug: "transport",
    titleGe: "ტრანსპორტი და სატრანსპორტო ჰაბები",
    titleEn: "Transport & Transit Hubs",
    subtitleGe:
      "მგზავრთა რეალურ დროში ინფორმირება, რეისების ტაბლოები და სარეკლამო ქსელების მართვა.",
    subtitleEn:
      "Real-time passenger information displays, departure boards, and transit advertising networks.",
    image: "/images/industriessection - transport.jpg",
    kpiValue: "24/7",
    kpiLabelGe: "უწყვეტი მაუწყებლობა მაღალი დატვირთვის რეჟიმში",
    kpiLabelEn: "Mission-Critical 24/7 Operation",
    bulletsGe: [
      "განრიგების, ბაქნებისა და გასასვლელების რეალურ დროში განახლება",
      "მრავალენოვანი სანავიგაციო და საინფორმაციო პანელები",
      "სარეკლამო ეკრანების ცენტრალიზებული მართვა სადგურებსა და ტერმინალებში",
    ],
    bulletsEn: [
      "Real-time schedule, platform, and gate updates",
      "Multilingual wayfinding and passenger information boards",
      "Centralized ad network management across terminals",
    ],
  },
  {
    slug: "hotels",
    titleGe: "სასტუმროები და კურორტები",
    titleEn: "Hotels & Resorts",
    subtitleGe:
      "პრემიუმ სტუმართმოყვარეობის გამოცდილება: ლობის ეკრანები, საკონფერენციო განრიგი, SPA/რესტორნის პრომო და სასტუმროს TV.",
    subtitleEn:
      "Elevate guest experience with lobby displays, conference schedules, SPA/dining promotions, and hospitality TV.",
    image: "/images/industriessection - Hotel.jpg",
    kpiValue: "+22%",
    kpiLabelGe: "SPA, რესტორნისა და დამატებითი სერვისების გაყიდვები",
    kpiLabelEn: "Ancillary SPA & Dining Revenue Lift",
    bulletsGe: [
      "საკონფერენციო დარბაზების წინ ღონისძიებების ავტომატური განრიგი",
      "რესტორნების, აუზის, SPA-სა და ტურების შეთავაზება ლობისა და ლიფტის ეკრანებზე",
      "ამინდის პროგნოზი, კურორტის რუკა და ვალუტის კურსები სტუმრებისთვის",
    ],
    bulletsEn: [
      "Automated event schedules outside conference and banquet halls",
      "Upsell dining, SPA treatments, and tours on lobby and elevator screens",
      "Live resort weather, ski/beach conditions, and exchange rates",
    ],
  },
  {
    slug: "malls",
    titleGe: "სავაჭრო ცენტრები (მოლები)",
    titleEn: "Shopping Malls",
    subtitleGe:
      "გააერთიანეთ მოლის ვიდეო კედლები, ინტერაქტიული ნავიგაცია და სარეკლამო პილონები ერთ მომგებიან მედია-ქსელში.",
    subtitleEn:
      "Unify mall video walls, interactive wayfinding kiosks, and ad totems into a high-margin retail media network.",
    image: "/images/HeroSection2.jpg",
    kpiValue: "ROI < 8 თვე",
    kpiLabelGe: "სარეკლამო ქსელის სრული უკუგება მოიჯარეების რეკლამით",
    kpiLabelEn: "Payback via Tenant Ad Monetization",
    bulletsGe: [
      "ატრიუმის LED ეკრანებისა და სარეკლამო ტოტემების ცენტრალიზებული მართვა",
      "2D/3D ინტერაქტიული ნავიგაცია მაღაზიებისა და რესტორნების საძიებლად",
      "Proof-of-Play რეპორტები რეკლამის დამკვეთებისთვის",
    ],
    bulletsEn: [
      "Centralized control of atrium LED walls and digital ad totems",
      "Interactive 2D/3D wayfinding directories for shoppers",
      "Automated Proof-of-Play reporting for advertisers and tenants",
    ],
  },
  {
    slug: "horeca",
    titleGe: "კაფეები, ბარები და რესტორნები (HoReCa)",
    titleEn: "Cafés, Bars & Restaurants (HoReCa)",
    subtitleGe:
      "დინამიკური ციფრული მენიუ ბორდები, სეზონური შეთავაზებები და აუდიო-ვიზუალური ატმოსფეროს მართვა.",
    subtitleEn:
      "Dynamic digital menu boards, seasonal promotions, and synchronized audio-visual ambiance.",
    image: "/images/industriessection - Horeca.jpg",
    kpiValue: "+28%",
    kpiLabelGe: "კომბო-მენიუებისა და მაღალმარჟიანი პოზიციების გაყიდვები",
    kpiLabelEn: "High-Margin Combo & Upsell Growth",
    bulletsGe: [
      "საუზმის, ლანჩისა და ვახშმის მენიუს ავტომატური ცვლილება",
      "POS სისტემასთან (iiko, R-Keeper) ფასებისა და Stop-List-ის სინქრონიზაცია",
      "დარბაზის ტელევიზორებისა და ფონური მუსიკის ცენტრალიზებული კონტროლი",
    ],
    bulletsEn: [
      "Automated breakfast, lunch, and dinner menu switching",
      "POS synchronization for live pricing and out-of-stock items",
      "Centralized control of dining room TVs and background music playlists",
    ],
  },
  {
    slug: "culture",
    titleGe: "მუზეუმები და კულტურული ცენტრები",
    titleEn: "Museums, Galleries & Cultural Centres",
    subtitleGe:
      "თანამედროვე მულტიმედიური ექსპოზიციები, სენსორული საინფორმაციო სტენდები და აფიშების ციფრული მართვა.",
    subtitleEn:
      "Immersive multimedia exhibitions, interactive information kiosks, and digital event posters.",
    image: "/images/industriessection - Musei.jpg",
    kpiValue: "4K + Audio",
    kpiLabelGe: "სინქრონიზებული მულტიმედიური ინსტალაციები",
    kpiLabelEn: "Synchronized Multimedia Installations",
    bulletsGe: [
      "ინტერაქტიული სენსორული გიდები ქართულ და უცხოურ ენებზე",
      "ვიდეო კედლებისა და პროექციების სინქრონული გაშვება დარბაზებში",
      "ბილეთების სალაროსა და ლობის ციფრული აფიშების მართვა",
    ],
    bulletsEn: [
      "Multilingual interactive touchscreen exhibition guides",
      "Synchronized video walls and projection mapping playback",
      "Box office and lobby digital event schedules",
    ],
  },
];

export const COMPANY_PAGES = {
  partners: {
    badgeGe: "B2B ეკოსისტემა • პარტნიორული პროგრამა",
    badgeEn: "B2B Ecosystem • Partner Program",
    titleGe: "გახდით SmartPlayer.ge-ის ",
    titleAccentGe: "პარტნიორი",
    titleEn: "Become a ",
    titleAccentEn: "SmartPlayer.ge Partner",
    subtitleGe:
      "სპეციალური პირობები სისტემური ინტეგრატორებისთვის, AV აღჭურვილობის მომწოდებლებისთვის და სარეკლამო სააგენტოებისთვის საქართველოში.",
    subtitleEn:
      "Special conditions for system integrators, AV hardware suppliers, and advertising agencies in Georgia.",
    benefitsGe: [
      {
        title: "პარტნიორული ფასდაკლება",
        desc: "მიიღეთ სპეციალური B2B პირობები.",
      },
      {
        title: "ტექნიკური მხარდაჭერა",
        desc: "ჩვენი გუნდი გეხმარებათ პროექტის დაგეგმარებაში და პრეზენტაციების დემონსტრირებაში.",
      },
      {
        title: "სწავლება და მხარდაჭერა",
        desc: "ტრენინგები თქვენი ინჟინრებისა და გაყიდვების მენეჯერებისთვის თბილისში ან ონლაინ.",
      },
      {
        title: "ერთობლივი პროექტები",
        desc: "ჩაერთეთ სხვადასხვა პროექტებში როგორც აპარატურული ან ინტეგრატორი პარტნიორი.",
      },
    ],
    benefitsEn: [
      {
        title: "Partner Discount",
        desc: "Receive special B2B conditions.",
      },
      {
        title: "Technical Support",
        desc: "Our team assists you in project planning and presentation demonstrations.",
      },
      {
        title: "Training & Support",
        desc: "Training sessions for your engineers and sales managers in Tbilisi or online.",
      },
      {
        title: "Joint Projects",
        desc: "Participate in various projects as a hardware or system integrator partner.",
      },
    ],
  },

  faq: {
    badgeGe: "ცოდნის ბაზა • FAQ",
    badgeEn: "Knowledge Base • FAQ",
    titleGe: "ხშირად დასმული ",
    titleAccentGe: "კითხვები",
    titleEn: "Frequently Asked ",
    titleAccentEn: "Questions",
    itemsGe: [
      {
        q: "რა აღჭურვილობა მჭირდება SmartPlayer-ის გასაშვებად?",
        a: "SmartPlayer თავსებადია ოპერაციული სისტემების 95%-თან. თუ გაქვთ პროფესიონალური პანელები (Samsung Tizen, LG webOS, Hisense, Philips, Lumien), აპლიკაცია პირდაპირ ეკრანზე ყენდება დამატებითი მოწყობილობის გარეშე. ჩვეულებრივი ტელევიზორების შემთხვევაში შეგიძლიათ გამოიყენოთ ნებისმიერი Android TV Box, Windows ან Linux მინი-კომპიუტერი.",
      },
      {
        q: "რა მოხდება, თუ ობიექტზე ინტერნეტი გაითიშება?",
        a: "კონტენტი წინასწარ იტვირთება და ინახება მოწყობილობის შიდა მეხსიერებაში. ინტერნეტის გათიშვის შემთხვევაშიც კი ეკრანები შეუფერხებლად აგრძელებენ მუშაობას გაწერილი განრიგის მიხედვით.",
      },
      {
        q: "შესაძლებელია თუ არა სისტემის დაყენება ჩვენს შიდა (On-Premise) სერვერზე?",
        a: "დიახ. გთავაზობთ როგორც ღრუბლოვან (Cloud) ვერსიას სწრაფი სტარტისთვის, ისე კომპანიის შიდა სერვერზე (On-Premise) სრულ იზოლირებულ ინსტალაციას ბანკებისა და მსხვილი კორპორაციებისთვის.",
      },
      {
        q: "როგორ ხდება პროექტის ღირებულების დათვლა?",
        a: "ღირებულება დამოკიდებულია ეკრანების რაოდენობაზე, არჩეულ არქიტექტურაზე (Cloud / On-Premise) და საჭირო ინტეგრაციებზე. დაგვიტოვეთ მოთხოვნა და ჩვენი სპეციალისტი მოგიმზადებთ ინდივიდუალურ შეთავაზებასა და უფასო სატესტო დემოს.",
      },
      {
        q: "შეგვიძლია თუ არა ეკრანებისა და ფონური მუსიკის ერთდროულად მართვა?",
        a: "დიახ, SmartPlayer გაძლევთ საშუალებას ერთი პლატფორმიდან მართოთ როგორც ვიდეო/გრაფიკული ეკრანები, ისე ობიექტის ფონური მუსიკა და სარეკლამო აუდიო-რგოლები.",
      },
      {
        q: "უზრუნველყოფთ თუ არა ტექნიკურ მხარდაჭერას საქართველოში?",
        a: "დიახ, Smart Media Systems უზრუნველყოფს სრულ ქართულენოვან კონსულტაციას, დანერგვას, პერსონალის ტრენინგსა და მუდმივ ტექნიკურ მხარდაჭერას.",
      },
    ],
    itemsEn: [
      {
        q: "What hardware do I need to run SmartPlayer?",
        a: "SmartPlayer is compatible with 95% of operating systems. On commercial displays (Samsung Tizen, LG webOS, Hisense, Lumien), our app installs directly on the built-in SoC without external boxes. For standard TVs, you can connect any Android TV box, Windows mini-PC, Linux player, or BrightSign device.",
      },
      {
        q: "What happens if the internet connection drops at a store?",
        a: "All media files and schedules are cached locally on the device. Playback continues uninterrupted according to schedule even during complete network outages.",
      },
      {
        q: "Can SmartPlayer be deployed On-Premise on our own servers?",
        a: "Yes. We offer both Cloud hosting for rapid rollout and fully isolated On-Premise server installations for banks and enterprise clients.",
      },
      {
        q: "How is project pricing calculated?",
        a: "Each project is tailored based on screen count, deployment model (Cloud vs On-Premise), and custom integrations. Contact our team for a personalized consultation and free pilot demo.",
      },
      {
        q: "Can we manage both digital screens and background music?",
        a: "Yes, SmartPlayer manages both visual displays and synchronized background audio/voice announcements from the same dashboard.",
      },
      {
        q: "Do you provide local support in Georgia?",
        a: "Yes, Smart Media Systems provides full local consulting, onboarding, staff training, and technical support in Georgia.",
      },
    ],
  },

  news: {
    badgeGe: "სიახლეები და განახლებები",
    badgeEn: "News & Platform Updates",
    titleGe: "SmartPlayer.ge-ის ",
    titleAccentGe: "სიახლეები და ბლოგი",
    titleEn: "SmartPlayer.ge ",
    titleAccentEn: "News & Insights",
    postsGe: [
      {
        date: "2026",
        tag: "პლატფორმა",
        title: "SmartPlayer.ge ოფიციალურად ხელმისაწვდომია ქართული B2B ბაზრისთვის",
        excerpt:
          "Smart Media Systems წარმოგიდგენთ Digital Signage და ეკრანების ცენტრალიზებული მართვის სრულ ეკოსისტემას ქართულ და ინგლისურ ენებზე.",
        image: "/images/HeroSection1.jpg",
      },
      {
        date: "2026",
        tag: "რითეილი",
        title: "როგორ ზრდის ციფრული ეკრანები და თაროს ბანერები სუპერმარკეტის გაყიდვებს 28%-ით",
        excerpt:
          "დინამიკური ფასდაკლებების, დროზე მორგებული შეთავაზებებისა და FMCG მომწოდებლების სარეკლამო მონეტიზაციის პრაქტიკული გზამკვლევი.",
        image: "/images/HeroSection4.jpg",
      },
      {
        date: "2026",
        tag: "ტექნოლოგია",
        title: "ვიდეო კედლების პროგრამული სინქრონიზაცია ძვირადღირებული კონტროლერების გარეშე",
        excerpt:
          "როგორ ავაწყოთ პანორამული LED და LCD ვიდეო კედლები სტანდარტულ SoC პანელებზე SmartPlayer-ის კადრული სინქრონიზაციით.",
        image: "/images/HeroSection3.jpg",
      },
    ],
    postsEn: [
      {
        date: "2026",
        tag: "Platform",
        title: "SmartPlayer.ge Launches Full Digital Signage Ecosystem for Georgia",
        excerpt:
          "Smart Media Systems brings enterprise screen management, localized widgets, and dedicated local B2B support to the Georgian market.",
        image: "/images/HeroSection1.jpg",
      },
      {
        date: "2026",
        tag: "Retail",
        title: "How Digital Signage & Shelf Displays Boost Supermarket Sales by 28%",
        excerpt:
          "A practical guide to dynamic promotions, dayparted offers, and Retail Media Network monetization for grocery chains.",
        image: "/images/HeroSection4.jpg",
      },
      {
        date: "2026",
        tag: "Technology",
        title: "Software-Synchronized Video Walls Without Expensive Hardware Controllers",
        excerpt:
          "Build seamless multi-screen video walls using standard SoC commercial displays with frame-accurate synchronization.",
        image: "/images/HeroSection3.jpg",
      },
    ],
  },

  about: {
    badgeGe: "ჩვენ შესახებ • Smart Media Systems",
    badgeEn: "About Us • Smart Media Systems",
    titleGe: "ციფრული ეკრანების მართვის ",
    titleAccentGe: "ლიდერი პლატფორმა",
    titleEn: "Leading Digital Signage ",
    titleAccentEn: "Management Platform",
    subtitleGe:
      "SmartPlayer.ge (Smart Media Systems) ეხმარება ქართულ და საერთაშორისო კომპანიებს გააერთიანონ ციფრული ეკრანები, ვიდეო კედლები, მენიუ ბორდები და ინტერაქტიული კიოსკები ერთ მძლავრ სამართავ სისტემაში.",
    subtitleEn:
      "SmartPlayer.ge (Smart Media Systems) empowers businesses in Georgia to unify digital screens, video walls, menu boards, and interactive kiosks into a single centralized platform.",
    pillarsGe: [
      {
        title: "50 000+ მიერთებული ეკრანი",
        desc: "მრავალწლიანი გამოცდილება მსხვილი საცალო ქსელების, ბანკების, მოლებისა და კორპორაციების ციფრულ ტრანსფორმაციაში.",
      },
      {
        title: "ადგილობრივი გუნდი და მხარდაჭერა საქართველოში",
        desc: "პროექტის სრული ციკლი თბილისსა და რეგიონებში: აუდიტი, არქიტექტურის შერჩევა, დანერგვა, ტრენინგი და SLA მხარდაჭერა.",
      },
      {
        title: "დამოუკიდებლობა აღჭურვილობისგან",
        desc: "ჩვენ არ გზღუდავთ ერთი კონკრეტული ბრენდის ეკრანით — პლატფორმა მუშაობს ბაზარზე არსებული მოწყობილობების 95%-ზე.",
      },
    ],
    pillarsEn: [
      {
        title: "50,000+ Connected Screens",
        desc: "Proven enterprise reliability across retail chains, banks, shopping malls, and corporate networks.",
      },
      {
        title: "Local Team & Support in Georgia",
        desc: "End-to-end project delivery across Tbilisi and regions: consulting, deployment, staff training, and SLA support.",
      },
      {
        title: "Hardware Agnostic (95% OS Compatibility)",
        desc: "Never get locked into a single hardware vendor — run across Samsung, LG, Android, Windows, Linux, and BrightSign.",
      },
    ],
  },
};

export function getPageDataByKey(
  pageKey: string,
  locale: Locale
): {
  badge: string;
  titleStart: string;
  titleAccent: string;
  subtitle: string;
  heroImage: string;
  kpis: { value: string; label: string }[];
  featuresTitle: string;
  features: InnerFeature[];
  useCasesTitle: string;
  useCases: string[];
} | null {
  const direct = INNER_PAGES[pageKey];
  if (direct) {
    return {
      badge: locale === "ge" ? direct.badgeGe : direct.badgeEn,
      titleStart: locale === "ge" ? direct.titleGe : direct.titleEn,
      titleAccent: locale === "ge" ? direct.titleAccentGe : direct.titleAccentEn,
      subtitle: locale === "ge" ? direct.subtitleGe : direct.subtitleEn,
      heroImage: direct.heroImage,
      kpis: locale === "ge" ? direct.kpisGe : direct.kpisEn,
      featuresTitle:
        locale === "ge" ? direct.featuresTitleGe : direct.featuresTitleEn,
      features: locale === "ge" ? direct.featuresGe : direct.featuresEn,
      useCasesTitle:
        locale === "ge" ? direct.useCasesTitleGe : direct.useCasesTitleEn,
      useCases: locale === "ge" ? direct.useCasesGe : direct.useCasesEn,
    };
  }
  return null;
}
