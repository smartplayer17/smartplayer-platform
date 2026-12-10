export type Locale = "ge" | "en";

// შეცვალეთ true-ზე "პროექტები" გვერდისა და მთავარი გვერდის სექციის გამოსაჩენად
export const SHOW_PROJECTS = false;

export interface IndustryItem {
  id: string;
  label: string;
  slug: string;
  image: string;
  description: string;
  badge: string;
}

export interface ScreenTypeItem {
  id: string;
  title: string;
  image: string;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  category: string;
  image: string;
  challengesTitle: string;
  challenges: string[];
  solutionTitle: string;
  solutionIntro: string;
  solutionBullets: string[];
  readMoreLabel: string;
  href: string;
}

export const ASSETS = {
  bulletSvg: "/images/sms-icon.png",
  stepArrowSvg:
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='none' stroke='%230098ff' stroke-width='2'><path d='M5 12h14M13 5l7 7-7 7'/></svg>",
  archDiagram1Small: "/images/rogor-mushaobs1-small.svg",
  archDiagram1Large: "/images/rogor-mushaobs1-large.svg",
  archDiagram1SmallPng: "/images/როგორ მუშაობს1 - პატარა.png",
  archDiagram1LargePng: "/images/როგორ მუშაობს1 - დიდი.png",
  archDiagram2Small: "/images/rogor-mushaobs2-small.svg",
  archDiagram2Large: "/images/rogor-mushaobs2-large.svg",
  archDiagram2SmallPng: "/images/როგორ მუშაობს2 - პატარა.png",
  archDiagram2LargePng: "/images/როგორ მუშაობს2 - დიდი.png",
  archDiagram3Small: "/images/rogor-mushaobs3-small.svg",
  archDiagram3Large: "/images/rogor-mushaobs3-large.svg",
  archDiagram3SmallPng: "/images/როგორ მუშაობს3 - პატარა.png",
  archDiagram3LargePng: "/images/როგორ მუშაობს3 - დიდი.png",
  heroSlides: [
    {
      id: "hero-1",
      image: "/images/HeroSection1.jpg",
      captionGe: "პრემიუმ ბუტიკებისა და ბრენდ-ზონების ეკრანები",
      captionEn: "Premium Boutique & Brand Zone Displays",
    },
    {
      id: "hero-2",
      image: "/images/HeroSection2.jpg",
      captionGe: "სავაჭრო ცენტრებისა და მოლების ერთიანი ქსელი",
      captionEn: "Shopping Mall & Retail Corridor Screen Network",
    },
    {
      id: "hero-3",
      image: "/images/HeroSection3.jpg",
      captionGe: "ავტოსალონებისა და შოურუმების ვიდეო კედლები",
      captionEn: "Automotive Showroom Panoramic Video Walls",
    },
    {
      id: "hero-4",
      image: "/images/HeroSection4.jpg",
      captionGe: "სუპერმარკეტებისა და თაროების სარეკლამო ეკრანები",
      captionEn: "Supermarket & Shelf-Header Promotional Signage",
    },
    {
      id: "hero-5",
      image: "/images/HeroSection5.jpg",
      captionGe: "მაღაზიის LED პორტალები და ინტერაქტიული კიოსკები",
      captionEn: "Storefront LED Portals & Interactive Kiosks",
    },
  ],
  clientLogos: [] as { name: string; image: string }[],
  osLogos: [
    {
      name: "Samsung Tizen",
      image: "/images/OScompact - SAMSUNG.jpg",
    },
    {
      name: "LG webOS",
      image: "/images/OScompact - LG.jpg",
    },
    {
      name: "Linux",
      image: "/images/OScompact - Linu.jpg",
    },
    {
      name: "Android",
      image: "/images/OScompact - Andro.jpg",
    },
    {
      name: "Windows",
      image: "/images/OScompact - Win.jpg",
    },
    {
      name: "Lumien",
      image: "/images/OScompact - Lumi.jpg",
    },
    {
      name: "Hisense",
      image: "/images/OScompact - Hisen.jpg",
    },
    {
      name: "BrightSign",
      image: "/images/OScompact - Brig.jpg",
    },
    {
      name: "Hikvision",
      image: "/images/OScompact - HIK.jpg",
    },
    {
      name: "Raspberry Pi",
      image: "/images/OScompact - Rasb.jpg",
    },
  ],
};

export const TRANSLATIONS = {
  ge: {
    meta: {
      title: "SmartPlayer.ge — Digital Signage და ეკრანების მართვის პლატფორმა",
      description:
        "გააერთიანეთ თქვენი ეკრანები ერთიან ქსელში და მართეთ კონტენტი ცენტრალიზებულად SmartPlayer Digital Signage პლატფორმით საქართველოში.",
    },
    logoSwitcher: {
      label: "ლოგოს ვარიანტი:",
      variants: [
        { id: "v1", name: "1. SMS ორიგინალი + .GE" },
        { id: "v2", name: "2. SmartPlayer.ge ჰორიზონტალური" },
        { id: "v3", name: "3. Smart Media Systems (სრული)" },
        { id: "v4", name: "4. ეკრანის ჩარჩო + Play-S" },
      ],
    },
    nav: {
      products: "პროდუქტები",
      industries: "ინდუსტრიები",
      solutions: "გადაწყვეტილებები",
      projects: "პროექტები",
      knowledgeBase: "ცოდნის ბაზა",
      information: "ინფორმაცია",
      partnerBtn: "პარტნიორული პროგრამა",
      demoBtn: "სისტემაში შესვლა",
      productItems: [
        { label: "კონტენტის მართვა (CMS)", href: "/products/cms" },
        { label: "კორპორატიული TV და IPTV", href: "/products/corptv" },
        { label: "შაბლონები და ვიჯეტები", href: "/products/templates" },
        { label: "მედია პლეერი", href: "/products/player" },
      ],
      industryItems: [
        { label: "რითეილი და სავაჭრო ქსელები", href: "/industries/retail" },
        { label: "ბანკები და საფინანსო სექტორი", href: "/industries/banks" },
        { label: "საგანმანათლებლო დაწესებულებები", href: "/industries/education" },
        { label: "ავტოგასამართი სადგურები", href: "/industries/gasstations" },
        { label: "სპორტული და ფიტნეს ცენტრები", href: "/industries/sport" },
        { label: "ოფისები და ბიზნეს ცენტრები", href: "/industries/offices" },
        { label: "სამედიცინო დაწესებულებები", href: "/industries/medicine" },
        { label: "ტრანსპორტი და სატრანსპორტო ჰაბები", href: "/industries/transport" },
        { label: "სასტუმროები და კურორტები", href: "/industries/hotels" },
        { label: "სავაჭრო ცენტრები (მოლები)", href: "/industries/malls" },
        { label: "კაფეები, ბარები და რესტორნები (HoReCa)", href: "/industries/horeca" },
        { label: "მუზეუმები და კულტურული ცენტრები", href: "/industries/culture" },
      ],
      solutionItems: [
        { label: "ვიდეო კედლები (Video Walls)", href: "/solutions/walls" },
        { label: "ინტერაქტიული კიოსკები", href: "/solutions/touchscreens" },
        { label: "ციფრული მენიუ ბორდები", href: "/solutions/menuboards" },
        { label: "ნავიგაციის სისტემები", href: "/solutions/navigations" },
      ],
      infoItems: [
        { label: "ხშირად დასმული კითხვები (FAQ)", href: "/faq" },
        { label: "სიახლეები", href: "/news" },
        { label: "საკონტაქტო ინფორმაცია", href: "/contacts" },
        { label: "ჩვენ შესახებ", href: "/about" },
      ],
    },
    hero: {
      titleStart: "თქვენი ეკრანები ქმნიან ",
      titleAccent: "უპირატესობას",
      subtitleStart:
        "გააერთიანეთ თქვენი ეკრანები ერთიან ქსელში და მართეთ ცენტრალიზებულად ",
      subtitleAccent: "თქვენი ბიზნესის გასაძლიერებლად",
      subtitleEnd: " SmartPlayer-ის Digital Signage პლატფორმის დახმარებით.",
      primaryCta: "რეგისტრაცია",
      secondaryCta: "ავტორიზაცია",
      kpis: [
        {
          value: "28%-დან",
          highlight: "გაყიდვების ზრდის ტემპი",
          rest: " სავაჭრო ობიექტებში ჩვენი Digital Signage და ეკრანების მართვის სისტემის დანერგვის შედეგად.",
        },
        {
          value: "92%",
          Prefix: "კომპანიების წილი, რომლებიც აღნიშნავენ ",
          highlight: "გაყიდვებისა და ეფექტურობის მნიშვნელოვან ზრდას",
          rest: " Digital Signage-ისა და დისტანციური მართვის გამოყენებით.",
        },
        {
          value: "74%",
          Prefix: "კომპანიების წილი, რომლებიც აღწევენ ",
          highlight: "ინვესტიციის სრულ უკუგებას (ROI)",
          rest: " პირველივე წელს ხარჯების შემცირებისა და გაყიდვების ოპტიმიზაციის ხარჯზე.",
        },
      ],
    },
    industries: {
      titleStart: "SmartPlayer პლატფორმა: ",
      titleAccent: "მორგებულია ყველა ინდუსტრიაზე",
      subtitleStart: "აქციეთ თქვენი ციფრული ეკრანები ",
      subtitleAccent: "გაყიდვების მძლავრ ინსტრუმენტად",
      subtitleEnd: " ბიზნესის ნებისმიერ სფეროში",
      seeAllBtn: "სრული სიის ნახვა ➞",
      items: [
        {
          id: "retail",
          label: "რითეილი",
          slug: "retail",
          image: "/images/industriessection - retail.jpg",
          badge: "სუპერმარკეტები, მოლები, ბუტიკები",
          description:
            "მართეთ აქციები, ფასდაკლებები და სარეკლამო ვიდეოები მთელი საქართველოს მასშტაბით არსებულ ფილიალებში ერთი ღილაკით.",
        },
        {
          id: "banks",
          label: "ბანკები",
          slug: "banks",
          image: "/images/industriessection - BANK.jpg",
          badge: "ფილიალები და სერვის-ცენტრები",
          description:
            "ვალუტის კურსების ავტომატური განახლება, რიგის მართვის ინტეგრაცია და საბანკო პროდუქტების დინამიკური შეთავაზება.",
        },
        {
          id: "education",
          label: "განათლება",
          slug: "education",
          image: "/images/industriessection - Education.jpg",
          badge: "უნივერსიტეტები, სკოლები, კამპუსები",
          description:
            "ლექციების ცხრილები, ღონისძიებების ანონსები, კამპუსის ნავიგაცია და საგანგებო შეტყობინებების მყისიერი ჩვენება.",
        },
        {
          id: "horeca",
          label: "HoReCa",
          slug: "horeca",
          image: "/images/industriessection - Horeca.jpg",
          badge: "რესტორნები, კაფეები, სწრაფი კვება",
          description:
            "ციფრული მენიუ ბორდები დროის მიხედვით (საუზმე/ლანჩი/ვახშამი), POS სისტემასთან სინქრონიზაცია და სპეციალური კომბო-შეთავაზებები.",
        },
        {
          id: "gas",
          label: "ავტოგასამართი სადგურები",
          slug: "gasstations",
          image: "/images/industriessection - GAS.jpg",
          badge: "სადგურები და მარკეტების ქსელები",
          description:
            "საწვავის ტაბლოების, მინი-მარკეტის ეკრანებისა და სალაროსთან განთავსებული მონიტორების ცენტრალიზებული მართვა.",
        },
        {
          id: "healthcare",
          label: "მედიცინა",
          slug: "medicine",
          image: "/images/industriessection - healt.jpg",
          badge: "კლინიკები, ჰოსპიტლები, აფთიაქები",
          description:
            "პაციენტების ინფორმირება, კაბინეტების ნავიგაცია, რიგის ნომრები და სააფთიაქო ქსელების პრომო-კამპანიები.",
        },
        {
          id: "offices",
          label: "ოფისები და კორპ. TV",
          slug: "offices",
          image: "/images/industriessection - corp.jpg",
          badge: "ბიზნეს ცენტრები და ჰოლდინგები",
          description:
            "შიდა კორპორატიული ტელევიზია, KPI დაშბორდების რეალურ დროში გამოტანა, HR სიახლეები და ვიზიტორთა მისალმება.",
        },
        {
          id: "sports",
          label: "სპორტი და ფიტნესი",
          slug: "sport",
          image: "/images/industriessection - sport.jpg",
          badge: "ფიტნეს კლუბები და სპორტული არენები",
          description:
            "ჯგუფური ვარჯიშების განრიგი, ტრენერების პროფილები, აბონემენტების აქციები და სავარჯიშო ზონების აუდიო-ვიზუალური ფონი.",
        },
        {
          id: "transport",
          label: "ტრანსპორტი",
          slug: "transport",
          image: "/images/industriessection - transport.jpg",
          badge: "აეროპორტები, სადგურები, სატრანსპორტო ჰაბები",
          description:
            "მგზავრთა რეალურ დროში ინფორმირება, რეისების დინამიკური ტაბლოები, სანავიგაციო სქემები და სარეკლამო ქსელების ცენტრალიზებული მართვა.",
        },
        {
          id: "hotels",
          label: "სასტუმროები",
          slug: "hotels",
          image: "/images/industriessection - Hotel.jpg",
          badge: "სასტუმროები, კურორტები, აპარტ-ჰოტელები",
          description:
            "ლობის მისასალმებელი ეკრანები, საკონფერენციო დარბაზების განრიგი, SPA/რესტორნის შეთავაზებები და სასტუმროს შიდა სატელევიზიო არხი.",
        },
        {
          id: "culture",
          label: "მუზეუმები",
          slug: "culture",
          image: "/images/industriessection - Musei.jpg",
          badge: "მუზეუმები, გალერეები, კულტურული ცენტრები",
          description:
            "თანამედროვე მულტიმედიური ექსპოზიციები, მრავალენოვანი სენსორული გიდები, ვიდეო ინსტალაციების სინქრონიზაცია და ციფრული აფიშები.",
        },
      ] as IndustryItem[],
    },
    architecture: {
      titleAccent: "მარტივი მართვა",
      titleEnd: ", ტექნიკური ცოდნის გარეშე",
      subtitle:
        "კონტენტის სამართავად არ გჭირდებათ პროგრამირების ან სპეციალური ტექნიკური უნარები",
      bullets: [
        "დაუკავშირდით პლატფორმას ნებისმიერი ბრაუზერიდან",
        "მარტივად ატვირთეთ და დაარედაქტირეთ კონტენტი ინტუიციურ რედაქტორში",
        "დაგეგმეთ განრიგი და გამოაქვეყნეთ კონტენტი ავტომატურად",
      ],
      diagram: {
        badge: "როგორ მუშაობს",
        step1Title: "ერთი ობიექტის შემთხვევაში",
        step1Desc: "ერთი ობიექტის ეკრანებისა და smartplayer-ის ერთიანი სქემა",
        step2Title: "რამდენიმე ობიექტის შემთხვევაში",
        step2Desc: "ობიექტების ქსელის ცენტრალიზებული მართვა ერთიანი smartplayer-ით",
        step3Title: "წვდომა ნებისმიერი მოწყობილობით ნებისმიერ ადგილას",
        step3Desc: "კომპიუტერი, პლანშეტი, სმარტფონი",
        step4Title: "4. ეკრანების ერთიანი ქსელი",
        step4Items: [
          "ელ. საფასარები",
          "დისპლეები",
          "ინტერაქტიული ეკრანები",
          "ბარის მენიუები",
          "სალაროს ზონის ეკრანები",
          "თვითმომსახურების სალაროები",
          "გარე LED ეკრანი",
        ],
        zoomHint: "როგორ მუშაობს",
      },
    },
    ctaBanner: {
      text: "მოგვიყევით თქვენი მიზნების შესახებ და ჩვენ შეგირჩევთ იდეალურ გადაწყვეტას",
      button: "სცადეთ ახლავე",
    },
    screens: {
      titleStart: "მართეთ კონტენტი ",
      titleAccent: "ნებისმიერი ტიპის",
      titleEnd: " ციფრულ ეკრანზე",
      items: [
        {
          id: "tv",
          title: "ტელევიზორები",
          image: "/images/screengridsection - TV.jpg",
        },
        {
          id: "videowalls",
          title: "ვიდეო კედლები",
          image: "/images/screengridsection - Wall.jpg",
        },
        {
          id: "led",
          title: "LED ეკრანები",
          image: "/images/screengridsection - Led screen.jpg",
        },
        {
          id: "kiosks",
          title: "ინტერაქტიული კიოსკები",
          image: "/images/screengridsection - Kiosk.jpg",
        },
        {
          id: "menuboards",
          title: "მენიუ ბორდები",
          image: "/images/screengridsection - Meniu.jpg",
        },
        {
          id: "tablets",
          title: "პლანშეტები",
          image: "/images/screengridsection - Tablete.jpg",
        },
        {
          id: "shelf",
          title: "თაროს ეკრანები",
          image: "/images/screengridsection - Shelf.jpg",
        },
        {
          id: "navigations",
          title: "ნავიგაციის სისტემები",
          image: "/images/screengridsection - navigation.jpg",
        },
      ] as ScreenTypeItem[],
    },
    marketLeaders: {
      title: "ციფრული ეკრანების გამოყენების სფეროები და ნიმუშები",
      stat1Value: "50 000+",
      stat1Label: "SmartPlayer-ზე მიერთებული ციფრული ეკრანი",
      stat2Value: "1500",
      stat2Label: "სავაჭრო ობიექტი",
      stat3Value: "400",
      stat3Label: "კორპორატიული კლიენტი",
      sectors: [
        { label: "აფთიაქი", video: "/video1/pharmacy.mp4" },
        { label: "კაფე-ბარი", video: "/video1/horeca.mp4" },
        { label: "მარკეტი", video: "/video1/market.mp4" },
        { label: "ტრანსპორტი", video: "/video1/transport.mp4" },
        { label: "თეატრი", video: "/video1/theater.mp4" },
        { label: "მუზეუმი", video: "/video1/museum.mp4" },
        { label: "ბანკი", video: "/video1/bank.mp4" },
        { label: "სასტუმრო", video: "/video1/hotel.mp4" },
        { label: "სპორტი", video: "/video1/sport.mp4" },
        { label: "კლინიკა", video: "/video1/clinic.mp4" },
        { label: "რითეილი", video: "/video1/retail.mp4" },
        { label: "განათლება", video: "/video1/education.mp4" },
      ],
    },
    osCompatibility: {
      title: "SmartPlayer თავსებადია ოპერაციული სისტემების 95%-თან",
      subtitle:
        "იმუშავეთ პირდაპირ Smart TV-ის ჩაშენებულ სისტემაზე (SoC) დამატებითი მედია-პლეერების გარეშე ან ნებისმიერ გარე მოწყობილობაზე.",
    },
    onboarding: {
      step1Title: "დატოვეთ მოთხოვნა",
      step1Desc:
        "დაგიკავშირდებით, ვუპასუხებთ თქვენს კითხვებს და დაგეხმარებით ოპტიმალური გადაწყვეტის შერჩევაში",
      step1Cta: "დაწყება",
      step2Title: "პირადი კაბინეტი",
      step2Desc:
        "ატვირთეთ კონტენტი ჩვენს რედაქტორში, გამოიყენეთ მზა შაბლონები და მართეთ ყველაფერი დისტანციურად ნებისმიერი ბრაუზერიდან",
      step3Title: "გაშვება და ჩვენება",
      step3Desc:
        "თქვენი კონტენტი ავტომატურად გაეშვება გაწერილი განრიგის მიხედვით, სადაც არ უნდა მდებარეობდეს თქვენი ეკრანები",
    },
    cases: {
      title: "პროექტები და წარმატების ისტორიები",
      items: [
        {
          id: "asian-cinema",
          client: "Asian Cinema",
          category: "კინოთეატრებისა და გასართობი ცენტრების ქსელი",
          image: "/images/industriessection - Musei.jpg",
          challengesTitle: "გამოწვევები",
          challenges: [
            "კონტენტის მექანიკური განახლება საჭიროებდა დიდ დროსა და IT პერსონალის ჩართულობას.",
            "სხვადასხვა რეზოლუციისა და ფორმატის ეკრანებზე (ვიდეო კედლები, ლობის ეკრანები, სალაროს მონიტორები) სინქრონული ჩვენების სირთულე.",
            "სეანსების განრიგისა და სარეკლამო ტრეილერების დინამიკური მართვის აუცილებლობა.",
          ],
          solutionTitle: "გადაწყვეტა",
          solutionIntro:
            "SmartPlayer-ის ცენტრალიზებული პლატფორმის დანერგვით სრულად ავტომატიზდა ეკრანების მართვა:",
          solutionBullets: [
            "ერთიანი სამართავი პანელიდან ტრეილერების, აფიშებისა და მენიუ ბორდების მყისიერი განახლება.",
            "საშუალო ჩეკის ზრდა ლობისა და ბარის ზონაში დროზე მორგებული პრომო-კამპანიების ხარჯზე.",
          ],
          readMoreLabel: "დეტალურად / კონსულტაციის მოთხოვნა ➞",
          href: "#application",
        },
        {
          id: "ultrahuman",
          client: "Ultrahuman Retail",
          category: "საერთაშორისო რითეილ და ფლაგმანური შოურუმები",
          image: "/images/industriessection - retail.jpg",
          challengesTitle: "გამოწვევები",
          challenges: [
            "სხვადასხვა ქალაქსა და სავაჭრო ცენტრში განთავსებულ ობიექტებზე კონტენტის არათანმიმდევრული ჩვენება.",
            "ახალი პროდუქტების კამპანიების გაშვებისას ფლეშ-დრაივებით განახლება და მაღალი საოპერაციო ხარჯი.",
            "ეკრანების სტატუსის რეალურ დროში მონიტორინგის არარსებობა.",
          ],
          solutionTitle: "გადაწყვეტა",
          solutionIntro:
            "SmartPlayer-მა გააერთიანა ყველა სავაჭრო წერტილის ეკრანი ერთიან ღრუბლოვან სისტემაში:",
          solutionBullets: [
            "100%-ით დისტანციური მონიტორინგი (ეკრანის სქრინშოთები და ტექნიკური სტატუსი რეალურ დროში).",
            "მარკეტინგის გუნდი დამოუკიდებლად ცვლის კამპანიებს წუთებში, ტექნიკური ჯგუფის გარეშე.",
          ],
          readMoreLabel: "დეტალურად / კონსულტაციის მოთხოვნა ➞",
          href: "#application",
        },
      ] as CaseStudyItem[],
    },
    footer: {
      ctaTitle: "გაქვთ კითხვები?",
      ctaSubtitle:
        "მოითხოვეთ კონტაქტი და განიხილეთ პროექტის დეტალები ჩვენს სპეციალისტთან.",
      formName: "თქვენი სახელი",
      formCompany: "კომპანია",
      formEmail: "ელ.ფოსტა",
      formPhone: "ტელეფონი (+995 ...)",
      formSubmit: "მოითხოვე უკუკავშირი",
      formSubmitting: "იგზავნება...",
      successTitle: "მოთხოვნა წარმატებით გაიგზავნა!",
      successDesc:
        "თქვენი სარეგისტრაციო მონაცემები გადაგზავნილია მისამართზე info.smartplayer@gmail.com. ჩვენი სპეციალისტი მალე დაგიკავშირდებათ.",
      formConsent:
        "ღილაკზე დაჭერით თქვენ ეთანხმებით პერსონალურ მონაცემთა დამუშავების წესებსა და კონფიდენციალურობის პოლიტიკას.",
      contactLabel: "დაგვიკავშირდით:",
      email: "info.smartplayer@gmail.com",
      location: "თბილისი, საქართველო • Smart Media Systems",
      copyright: "© 2017–2026 SmartPlayer.ge. ყველა უფლება დაცულია.",
      columns: {
        products: "პროდუქტები",
        resources: "რესურსები",
        solutions: "გადაწყვეტილებები",
        legal: "სამართლებრივი დოკუმენტები",
        industries: "ინდუსტრიები",
      },
      legalLinks: [
        "მოხმარების წესები და პირობები",
        "კონფიდენციალურობის პოლიტიკა",
        "Cookie ფაილების პოლიტიკა",
        "პერსონალურ მონაცემთა დამუშავების შეთანხმება",
        "სასაქონლო ნიშნისა და ბრენდის გამოყენების წესი",
      ],
    },
    modals: {
      quickTitle: "რეგისტრაცია და პროექტის კონფიგურაცია",
      quickSubtitle:
        "უპასუხეთ კითხვარს და შეავსეთ სარეგისტრაციო მონაცემები — ჩვენი გუნდი შეგირჩევთ ოპტიმალურ Digital Signage გადაწყვეტას და გაგიაქტიურებთ პლატფორმის წვდომას.",
      contactSectionTitle: "სარეგისტრაციო და საკონტაქტო მონაცემები",
      regPasswordPlaceholder: "პაროლი",
      regConfirmPasswordPlaceholder: "გაიმეორეთ პაროლი",
      passwordMismatchError: "შეყვანილი პაროლები არ ემთხვევა!",
      submitBtn: "რეგისტრაცია და მოთხოვნის გაგზავნა",
      switchToAuth: "უკვე გაქვთ ანგარიში? გაიარეთ ავტორიზაცია →",
      successTitle: "რეგისტრაციის მოთხოვნა წარმატებით გაიგზავნა!",
      successDesc:
        "თქვენი სარეგისტრაციო მონაცემები და კითხვარის პასუხები გადაგზავნილია მისამართზე info.smartplayer@gmail.com. ჩვენი სპეციალისტი მალე დაგიკავშირდებათ.",
      closeBtn: "დახურვა",
      auth: {
        badge: "SmartPlayer CMS • პირადი კაბინეტი",
        title: "სისტემაში ავტორიზაცია",
        subtitle:
          "შეიყვანეთ თქვენი მომხმარებლის მონაცემები SmartPlayer CMS პლატფორმაში შესასვლელად.",
        emailLabel: "ელ.ფოსტა ან მომხმარებელი",
        emailPlaceholder: "name@company.ge",
        passwordLabel: "პაროლი",
        passwordPlaceholder: "••••••••",
        serverLabel: "სერვერის გარემო",
        serverCloud: "Cloud სერვერი (cms.smartplayer.org)",
        serverOnPrem: "On-Premise (ლოკალური სერვერი)",
        serverUrlPlaceholder: "https://cms.yourcompany.ge",
        rememberMe: "დამიმახსოვრე",
        forgotPassword: "დაგავიწყდათ პაროლი?",
        submitBtn: "ავტორიზაცია",
        switchToRegister: "არ გაქვთ ანგარიში? გაიარეთ რეგისტრაცია →",
        resetTitle: "პაროლის აღდგენა",
        resetSubtitle:
          "შეიყვანეთ თქვენი რეგისტრირებული ელ.ფოსტა პაროლის აღდგენის ბმულის მისაღებად.",
        resetSubmitBtn: "აღდგენის ბმულის გაგზავნა",
        backToLogin: "← ავტორიზაციაზე დაბრუნება",
        authSuccessTitle: "ავტორიზაციის მონაცემები მიღებულია",
        authSuccessDesc:
          "მიმდინარეობს SmartPlayer CMS სამართავ პანელთან დაკავშირება.",
        openCmsBtn: "CMS პანელში გადასვლა ↗",
        resetSuccessTitle: "ინსტრუქცია გამოგზავნილია!",
        resetSuccessDesc:
          "პაროლის აღდგენის ბმული გამოგზავნილია მითითებულ ელ.ფოსტაზე.",
      },
      quiz: {
        badge: "რეგისტრაცია • კონსულტაცია და კითხვარი",
        title: "უპასუხეთ რამდენიმე კითხვას თქვენი პროექტის შესაფასებლად",
        nextBtn: "შემდეგი კითხვა ➞",
        prevBtn: "← წინა კითხვა",
        submitBtn: "რეგისტრაცია და გაგზავნა",
        steps: [
          {
            question: "1. რამდენი ეკრანი გაქვთ (ან გეგმავთ)?",
            type: "single" as const,
            options: ["1–5", "5–20", "20–50", "50–100", "100–500", "500+"],
          },
          {
            question: "2. რამდენ ობიექტზე/ფილიალშია განთავსებული ეკრანები?",
            type: "single" as const,
            options: ["1–5 ობიექტი", "5–50 ობიექტი", "50+ ობიექტი"],
          },
          {
            question: "3. რომელ ინდუსტრიაში საქმიანობთ?",
            type: "single" as const,
            options: [
              "რითეილი / სავაჭრო ქსელი",
              "ბანკები და ფინანსები",
              "HoReCa (რესტორნები / კაფეები)",
              "სასტუმროები და კურორტები",
              "მედიცინა / ფარმაცია",
              "ოფისები / კორპორატიული TV",
              "სხვა სფერო",
            ],
          },
          {
            question: "4. პლატფორმის რომელი ფუნქციონალი გაინტერესებთ?",
            type: "multi" as const,
            options: [
              "ეკრანებისა და კონტენტის დისტანციური მართვა",
              "კონტენტის განრიგით დაგეგმარება",
              "ვიდეო კედლები და არასტანდარტული გაფართოებები",
              "ფონური მუსიკისა და აუდიოს მართვა",
              "აუდიტორიის ანალიტიკა და ინტეგრაციები",
            ],
          },
          {
            question:
              "5. გჭირდებათ თუ არა ინდივიდუალური დეველოპმენტი ან შიდა სისტემებთან ინტეგრაცია?",
            type: "single" as const,
            options: ["დიახ", "არა", "საჭიროებს კონსულტაციას"],
          },
          {
            question: "6. დაკავშირების რომელი მეთოდია თქვენთვის მოსახერხებელი?",
            type: "single" as const,
            options: ["სატელეფონო ზარი", "ელ.ფოსტა", "WhatsApp / Telegram", "ონლაინ შეხვედრა (Zoom/Meet)"],
          },
          {
            question: "7. სერვისის გარემო:",
            type: "single" as const,
            options: ["1. Cloud CMS", "2. On-Premise"],
          },
        ],
      },
    },
  },
  en: {
    meta: {
      title: "SmartPlayer.ge — Digital Signage & Screen Management Platform",
      description:
        "Connect your screens to a unified network and manage them centrally to enhance your business with the SmartPlayer Digital Signage platform in Georgia.",
    },
    logoSwitcher: {
      label: "Logo Variant:",
      variants: [
        { id: "v1", name: "1. SMS Original + .GE" },
        { id: "v2", name: "2. SmartPlayer.ge Horizontal" },
        { id: "v3", name: "3. Smart Media Systems (Full)" },
        { id: "v4", name: "4. Screen Frame + Play-S" },
      ],
    },
    nav: {
      products: "Products",
      industries: "Industries",
      solutions: "Solutions",
      projects: "Projects",
      knowledgeBase: "Knowledge Base",
      information: "Information",
      partnerBtn: "Partner Program",
      demoBtn: "Log in",
      productItems: [
        { label: "Content Management (CMS)", href: "/products/cms" },
        { label: "Corporate TV and IPTV", href: "/products/corptv" },
        { label: "Templates and Widgets", href: "/products/templates" },
        { label: "Media Player", href: "/products/player" },
      ],
      industryItems: [
        { label: "Retail", href: "/industries/retail" },
        { label: "Banks & Banking Sector", href: "/industries/banks" },
        { label: "Educational Institutions", href: "/industries/education" },
        { label: "Gas Stations", href: "/industries/gasstations" },
        { label: "Sports Facilities & Fitness", href: "/industries/sport" },
        { label: "Offices & Business Centres", href: "/industries/offices" },
        { label: "Healthcare Facilities", href: "/industries/medicine" },
        { label: "Transport & Transport Hubs", href: "/industries/transport" },
        { label: "Hotels & Resorts", href: "/industries/hotels" },
        { label: "Shopping Malls", href: "/industries/malls" },
        { label: "Cafés, Bars & Restaurants (HoReCa)", href: "/industries/horeca" },
        { label: "Museums & Cultural Centres", href: "/industries/culture" },
      ],
      solutionItems: [
        { label: "Video Walls", href: "/solutions/walls" },
        { label: "Interactive Kiosks", href: "/solutions/touchscreens" },
        { label: "Menu Boards", href: "/solutions/menuboards" },
        { label: "Navigations", href: "/solutions/navigations" },
      ],
      infoItems: [
        { label: "FAQ", href: "/faq" },
        { label: "News", href: "/news" },
        { label: "Contact Information", href: "/contacts" },
        { label: "About Us", href: "/about" },
      ],
    },
    hero: {
      titleStart: "Your Screens Make a ",
      titleAccent: "Difference",
      subtitleStart:
        "Connect your screens to a unified network and manage them centrally ",
      subtitleAccent: "to enhance your business",
      subtitleEnd: " with the SmartPlayer Digital Signage platform.",
      primaryCta: "Registration",
      secondaryCta: "Sign In",
      kpis: [
        {
          value: "From 28%",
          highlight: "Sales growth rate",
          rest: " achieved on marketplaces with our Digital Signage and screen management system.",
        },
        {
          value: "92%",
          Prefix: "Percentage of companies reporting significant ",
          highlight: "sales growth and increased efficiency",
          rest: " using Digital Signage and remote management.",
        },
        {
          value: "74%",
          Prefix: "Percentage of companies ",
          highlight: "achieving full ROI",
          rest: " on Digital Signage within a year by reducing costs and optimizing sales.",
        },
      ],
    },
    industries: {
      titleStart: "SmartPlayer Platform: ",
      titleAccent: "Suitable for All Industries",
      subtitleStart: "Transform your digital screens into a ",
      subtitleAccent: "powerful sales tool",
      subtitleEnd: " across any industry",
      seeAllBtn: "See Full List ➞",
      items: [
        {
          id: "retail",
          label: "Retail",
          slug: "retail",
          image: "/images/industriessection - retail.jpg",
          badge: "Supermarkets, Malls, Boutiques",
          description:
            "Manage promotions, dynamic pricing, and promotional videos across all store locations nationwide with a single click.",
        },
        {
          id: "banks",
          label: "Banks",
          slug: "banks",
          image: "/images/industriessection - BANK.jpg",
          badge: "Branches & Financial Service Centers",
          description:
            "Automated currency exchange widgets, queue management integration, and targeted banking product promotions.",
        },
        {
          id: "education",
          label: "Education",
          slug: "education",
          image: "/images/industriessection - Education.jpg",
          badge: "Universities, Schools, Campuses",
          description:
            "Digital lecture schedules, campus event announcements, wayfinding maps, and instant emergency broadcast alerts.",
        },
        {
          id: "horeca",
          label: "HoReCa",
          slug: "horeca",
          image: "/images/industriessection - Horeca.jpg",
          badge: "Restaurants, Cafés, QSR Chains",
          description:
            "Dayparted digital menu boards (breakfast/lunch/dinner), POS price synchronization, and high-margin combo highlights.",
        },
        {
          id: "gas",
          label: "Gas Stations",
          slug: "gasstations",
          image: "/images/industriessection - GAS.jpg",
          badge: "Fuel Stations & Convenience Stores",
          description:
            "Centralized control of outdoor displays, convenience store screens, and checkout promotional monitors.",
        },
        {
          id: "healthcare",
          label: "Healthcare",
          slug: "medicine",
          image: "/images/industriessection - healt.jpg",
          badge: "Clinics, Hospitals, Pharmacies",
          description:
            "Patient information screens, room navigation, queue status boards, and pharmacy promotional campaigns.",
        },
        {
          id: "offices",
          label: "Offices & Corp. TV",
          slug: "offices",
          image: "/images/industriessection - corp.jpg",
          badge: "Business Centers & Enterprises",
          description:
            "Internal Corporate TV, live KPI dashboards, HR announcements, and personalized lobby welcome screens.",
        },
        {
          id: "sports",
          label: "Sports & Fitness",
          slug: "sport",
          image: "/images/industriessection - sport.jpg",
          badge: "Fitness Clubs & Sports Arenas",
          description:
            "Group workout schedules, trainer profiles, membership promotions, and synchronized audio-visual ambiance.",
        },
        {
          id: "transport",
          label: "Transport",
          slug: "transport",
          image: "/images/industriessection - transport.jpg",
          badge: "Airports, Stations & Transit Hubs",
          description:
            "Real-time passenger information displays, departure boards, multilingual wayfinding, and transit advertising networks.",
        },
        {
          id: "hotels",
          label: "Hotels",
          slug: "hotels",
          image: "/images/industriessection - Hotel.jpg",
          badge: "Hotels, Resorts & Hospitality",
          description:
            "Lobby welcome displays, conference room schedules, SPA & dining upsell promotions, and in-room hospitality TV.",
        },
        {
          id: "culture",
          label: "Museums",
          slug: "culture",
          image: "/images/industriessection - Musei.jpg",
          badge: "Museums, Galleries & Cultural Centers",
          description:
            "Immersive multimedia exhibitions, multilingual interactive touchscreen guides, synchronized video installations, and digital posters.",
        },
      ] as IndustryItem[],
    },
    architecture: {
      titleAccent: "Simple to Use",
      titleEnd: ", No Technical Skills Required",
      subtitle:
        "You don’t need any technical or programming skills to manage your content",
      bullets: [
        "Connect from any browser",
        "Upload and edit content easily in an intuitive editor",
        "Schedule and publish your content",
      ],
      diagram: {
        badge: "How It Works",
        step1Title: "Single Location Setup",
        step1Desc: "Unified diagram of screens & smartplayer in one facility",
        step2Title: "Multiple Locations Setup",
        step2Desc: "Centralized management of multiple locations via a single smartplayer",
        step3Title: "Access from Any Device, Anywhere",
        step3Desc: "Computer, Tablet, Smartphone",
        step4Title: "4. Unified Screen Network",
        step4Items: [
          "Electronic Price Tags",
          "Displays",
          "Interactive Screens",
          "Bar Menu Boards",
          "Checkout Zone Screens",
          "Self-Service Checkouts",
          "Outdoor LED Screen",
        ],
        zoomHint: "How It Works",
      },
    },
    ctaBanner: {
      text: "Tell us about your goals, and we’ll find the perfect solution for you",
      button: "Try It Out",
    },
    screens: {
      titleStart: "Manage Content ",
      titleAccent: "Across Any",
      titleEnd: " Digital Screens",
      items: [
        {
          id: "tv",
          title: "TV screens",
          image: "/images/screengridsection - TV.jpg",
        },
        {
          id: "videowalls",
          title: "Video walls",
          image: "/images/screengridsection - Wall.jpg",
        },
        {
          id: "led",
          title: "LED screens",
          image: "/images/screengridsection - Led screen.jpg",
        },
        {
          id: "kiosks",
          title: "Interactive kiosks",
          image: "/images/screengridsection - Kiosk.jpg",
        },
        {
          id: "menuboards",
          title: "Menu boards",
          image: "/images/screengridsection - Meniu.jpg",
        },
        {
          id: "tablets",
          title: "Tablets",
          image: "/images/screengridsection - Tablete.jpg",
        },
        {
          id: "shelf",
          title: "Shelf displays",
          image: "/images/screengridsection - Shelf.jpg",
        },
        {
          id: "navigations",
          title: "Navigations",
          image: "/images/screengridsection - navigation.jpg",
        },
      ] as ScreenTypeItem[],
    },
    marketLeaders: {
      title: "Digital Screen Applications & Examples",
      stat1Value: "50 000+",
      stat1Label: "Digital Surfaces connected to SmartPlayer",
      stat2Value: "1500",
      stat2Label: "Marketplaces",
      stat3Value: "400",
      stat3Label: "Corporate Clients",
      sectors: [
        { label: "Pharmacy", video: "/video1/pharmacy.mp4" },
        { label: "Cafe & Bar", video: "/video1/horeca.mp4" },
        { label: "Market", video: "/video1/market.mp4" },
        { label: "Transport", video: "/video1/transport.mp4" },
        { label: "Theater", video: "/video1/theater.mp4" },
        { label: "Museum", video: "/video1/museum.mp4" },
        { label: "Bank", video: "/video1/bank.mp4" },
        { label: "Hotel", video: "/video1/hotel.mp4" },
        { label: "Sport", video: "/video1/sport.mp4" },
        { label: "Clinic", video: "/video1/clinic.mp4" },
        { label: "Retail", video: "/video1/retail.mp4" },
        { label: "Education", video: "/video1/education.mp4" },
      ],
    },
    osCompatibility: {
      title: "SmartPlayer is Compatible with 95% Operating Systems",
      subtitle:
        "Run directly on built-in Smart TV System-on-Chip (SoC) without external boxes, or connect any external media player.",
    },
    onboarding: {
      step1Title: "Leave a Request",
      step1Desc:
        "We’ll contact you, answer your questions, and help you find the right solution",
      step1Cta: "Get Started",
      step2Title: "Personal Account",
      step2Desc:
        "Upload content in our editor, use templates, and manage everything remotely from any browser, on any device",
      step3Title: "Launch and Play",
      step3Desc:
        "Your content will automatically play according to the schedule, wherever your screens are located",
    },
    cases: {
      title: "Projects and Success Stories",
      items: [
        {
          id: "asian-cinema",
          client: "Asian Cinema",
          category: "Cinema & Entertainment Network",
          image: "/images/industriessection - Musei.jpg",
          challengesTitle: "Challenges",
          challenges: [
            "Manual content updates required significant time and technical staff intervention.",
            "Difficulty synchronizing playback across mixed screen formats (video walls, lobby displays, ticket counters).",
            "Need for dynamic scheduling of movie trailers and concession promotions.",
          ],
          solutionTitle: "Solution",
          solutionIntro:
            "Deploying SmartPlayer automated the entire cinema screen network:",
          solutionBullets: [
            "Instant updates of trailers, posters, and digital menu boards from a single dashboard.",
            "Higher concession sales through time-targeted lobby and bar promotions.",
          ],
          readMoreLabel: "Read more ➞",
          href: "#application",
        },
        {
          id: "ultrahuman",
          client: "Ultrahuman Retail",
          category: "Global Retail & Flagship Showrooms",
          image: "/images/industriessection - retail.jpg",
          challengesTitle: "Challenges",
          challenges: [
            "Inconsistent content playback across multiple retail locations and malls.",
            "High operational overhead updating screens manually with USB drives during campaign launches.",
            "Lack of real-time screen health and playback verification.",
          ],
          solutionTitle: "Solution",
          solutionIntro:
            "SmartPlayer unified all retail store displays into a centralized cloud workspace:",
          solutionBullets: [
            "100% remote monitoring with live screenshots and device status alerts.",
            "Marketing teams launch global campaigns in minutes without IT support.",
          ],
          readMoreLabel: "Read more ➞",
          href: "#application",
        },
      ] as CaseStudyItem[],
    },
    footer: {
      ctaTitle: "Have Questions?",
      ctaSubtitle:
        "Request a contact and discuss your project details with our specialist.",
      formName: "Name",
      formCompany: "Company",
      formEmail: "Email",
      formPhone: "Phone",
      formSubmit: "Request a Callback",
      formSubmitting: "Sending...",
      successTitle: "Request Sent Successfully!",
      successDesc:
        "Your registration details have been sent to info.smartplayer@gmail.com. Our specialist will contact you shortly.",
      formConsent:
        "By clicking the button, you agree to the Personal Data Processing Policy and Privacy Policy.",
      contactLabel: "Contact Us:",
      email: "info.smartplayer@gmail.com",
      location: "Tbilisi, Georgia • Smart Media Systems",
      copyright: "© 2017–2026 SmartPlayer.ge. All Rights Reserved.",
      columns: {
        products: "Products",
        resources: "Resources",
        solutions: "Solutions",
        legal: "Legal Documents",
        industries: "Industries",
      },
      legalLinks: [
        "Terms of Use",
        "Privacy Policy",
        "Cookie Policy",
        "Personal Data Processing Agreement",
        "Trademark and Brand Usage Policy",
      ],
    },
    modals: {
      quickTitle: "Registration & Project Configuration",
      quickSubtitle:
        "Answer the project questionnaire and fill in your registration details — our team will configure the optimal Digital Signage solution and activate your platform access.",
      contactSectionTitle: "Registration & Contact Details",
      regPasswordPlaceholder: "Password",
      regConfirmPasswordPlaceholder: "Repeat Password",
      passwordMismatchError: "Passwords do not match!",
      submitBtn: "Register & Send Request",
      switchToAuth: "Already have an account? Sign In →",
      successTitle: "Registration Request Sent Successfully!",
      successDesc:
        "Your registration details and questionnaire answers have been sent to info.smartplayer@gmail.com. Our specialist will contact you shortly.",
      closeBtn: "Close",
      auth: {
        badge: "SmartPlayer CMS • Personal Account",
        title: "Sign In to System",
        subtitle:
          "Enter your account credentials to access the SmartPlayer CMS platform.",
        emailLabel: "Email or Username",
        emailPlaceholder: "name@company.com",
        passwordLabel: "Password",
        passwordPlaceholder: "••••••••",
        serverLabel: "Server Environment",
        serverCloud: "Cloud Server (cms.smartplayer.org)",
        serverOnPrem: "On-Premise (Local Server)",
        serverUrlPlaceholder: "https://cms.yourcompany.com",
        rememberMe: "Remember me",
        forgotPassword: "Forgot password?",
        submitBtn: "Sign In",
        switchToRegister: "Don't have an account? Register →",
        resetTitle: "Password Recovery",
        resetSubtitle:
          "Enter your registered email address to receive a password reset link.",
        resetSubmitBtn: "Send Recovery Link",
        backToLogin: "← Back to Sign In",
        authSuccessTitle: "Credentials Verified",
        authSuccessDesc:
          "Connecting to the SmartPlayer CMS management dashboard.",
        openCmsBtn: "Open CMS Dashboard ↗",
        resetSuccessTitle: "Recovery Instructions Sent!",
        resetSuccessDesc:
          "A password recovery link has been sent to the specified email address.",
      },
      quiz: {
        badge: "Registration • Consultation & Project Quiz",
        title: "Answer a few questions to tailor your configuration",
        nextBtn: "Next Question ➞",
        prevBtn: "← Previous",
        submitBtn: "Register & Send",
        steps: [
          {
            question: "1. How many screens do you have?",
            type: "single" as const,
            options: ["1–5", "5–20", "20–50", "50–100", "100–500", "500+"],
          },
          {
            question: "2. What is the number of outlets with screens?",
            type: "single" as const,
            options: ["1–5 outlets", "5–50 outlets", "50+ outlets"],
          },
          {
            question: "3. What industry do you work in?",
            type: "single" as const,
            options: [
              "Retail",
              "Banks & Finance",
              "HoReCa (Restaurants / Cafés)",
              "Hotels & Resorts",
              "Healthcare / Pharmacy",
              "Offices / Corporate TV",
              "Other",
            ],
          },
          {
            question: "4. What platform features are you interested in?",
            type: "multi" as const,
            options: [
              "Remote Screen & Content Management",
              "Content Scheduling",
              "Video Walls & Custom Resolutions",
              "Background Music Management",
              "Audience Analytics & Integrations",
            ],
          },
          {
            question: "5. Do you need custom enhancements or integrations?",
            type: "single" as const,
            options: ["Yes", "No", "Need Consultation"],
          },
          {
            question: "6. What method of contact is convenient for you?",
            type: "single" as const,
            options: ["Phone Call", "Email", "WhatsApp / Telegram", "Online Demo (Zoom/Meet)"],
          },
          {
            question: "7. Service Environment:",
            type: "single" as const,
            options: ["1. Cloud CMS", "2. On-Premise"],
          },
        ],
      },
    },
  },
};
