export type Lang = 'en' | 'ka'

const en = {
  nav: {
    links: [
      { label: 'Work', href: '#work' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: "Let's Talk",
  },
  hero: {
    label: 'Creative Developer',
    name: 'Badu Jgenti',
    tagline: 'Building experiences that move.',
    s2: { label: 'What I Do', line1: 'I build', accent: 'digital', line3: 'experiences.' },
    s3: { label: 'My Approach', line1: 'Bridging', accent: 'design', line3: '& engineering.' },
    scroll: 'Scroll',
  },
  about: {
    label: 'About',
    headline: 'Front-End Developer bridging design and performance — on mobile and the web.',
    bio1: "I'm Badu — based in Tbilisi, Georgia. I specialize in building scalable cross-platform applications with React Native and React. At ForGood, I led the modular refactor of a React Native social platform and drove a 30% reduction in screen rendering time through deep performance profiling.",
    bio2: 'Passionate about clean architecture and crafting experiences that feel as good as they look.',
    stats: [
      { value: '4+', label: 'Years of Experience' },
      { value: 'iOS\n& Android', label: 'Cross-Platform' },
      { value: '30%', label: 'Perf. Gain at DFG' },
    ],
  },
  projects: {
    label: 'Selected Work',
    title: 'Projects',
    visit: 'Visit',
    subtitles: {
      forgood:      'iOS & Android · Charity Social Platform',
      youtubeleague:'Creator Competition Platform',
      soniq:        'Data Visualization Dashboard',
      gaming:       'React Admin Dashboard',
    },
    descriptions: {
      forgood:
        'A mobile-first social platform connecting donors with charity causes — built in React Native for iOS and Android. Led the modular architecture refactor, integrated real-time donation tracking via Firebase, and delivered a 30% reduction in screen rendering time through systematic performance profiling.',
      youtubeleague:
        'A platform for YouTube creators to compete in leaderboard-driven leagues and track channel performance metrics. Built with React and TypeScript, featuring live rankings and a Tailwind-powered responsive UI.',
      soniq:
        'Complex data visualization interface with advanced state management and smooth interaction. Handles large datasets with performant chart rendering and real-time updates.',
      gaming:
        'Admin dashboard for managing three gaming features — Leaderboards, Raffles, and Prize Wheels. Built with a strict modular feature-based architecture where each feature is fully self-contained with its own API layer, forms, validation schemas, and types. Powered by a mock REST backend via json-server.',
    },
  },
  footer: {
    label: 'Get In Touch',
    line1: "Let's create",
    line2: 'something together.',
    cta: 'Start a project',
    rights: 'All rights reserved.',
  },
}

const ka: typeof en = {
  nav: {
    links: [
      { label: 'ნამუშევრები', href: '#work' },
      { label: 'ჩემ შესახებ', href: '#about' },
      { label: 'კონტაქტი', href: '#contact' },
    ],
    cta: 'გავისაუბროთ',
  },
  hero: {
    label: 'კრეატიული დეველოპერი',
    name: 'Badu Jgenti',
    tagline: 'ვქმნი დასამახსოვრებელ ციფრულ გამოცდილებას.',
    s2: { label: 'რას ვაკეთებ', line1: 'ვქმნი', accent: 'ციფრულ', line3: 'გამოცდილებას.' },
    s3: { label: 'ჩემი მიდგომა', line1: 'ვაერთიანებ', accent: 'დიზაინსა', line3: 'და ინჟინერიას.' },
    scroll: 'იხილე მეტი',
  },
  about: {
    label: 'ჩემ შესახებ',
    headline: 'Front-End დეველოპერი — ვაერთიანებ დიზაინსა და მაღალ წარმადობას მობაილსა და ვებში.',
    bio1: 'მე ვარ ბადუ — ვცხოვრობ თბილისში. ჩემი სპეციალიზაციაა სკალირებადი, კროსპლატფორმული აპლიკაციების შექმნა React-ისა და React Native-ის გამოყენებით. ForGood-ში ვხელმძღვანელობდი სოციალური პლატფორმის მოდულურ რეფაქტორინგს და აპლიკაციის წარმადობის დეტალური ოპტიმიზაციის ხარჯზე, ეკრანის დარენდერების დრო 30%-ით შევამცირე.',
    bio2: 'მიტაცებს სუფთა არქიტექტურა და ისეთი ციფრული გამოცდილების შექმნა, რომელიც იდეალურად მუშაობს და ვიზუალურადაც დახვეწილია.',
    stats: [
      { value: '4+', label: 'წელი გამოცდილება' },
      { value: 'iOS\n& Android', label: 'კროსპლატფორმული' },
      { value: '30%', label: 'წარმად. ზრდა DFG-ში' },
    ],
  },
  projects: {
    label: 'რჩეული ნამუშევრები',
    title: 'პროექტები',
    visit: 'ნახვა',
    subtitles: {
      forgood:      'iOS & Android · საქველმოქმედო სოციალური პლატფორმა',
      youtubeleague:'კრეატორების საკონკურსო პლატფორმა',
      soniq:        'მონაცემთა ვიზუალიზაციის ინფოპანელი',
      gaming:       'React-ის ადმინ-პანელი',
    },
    descriptions: {
      forgood:
        'მობილური სოციალური პლატფორმა, რომელიც დონორებს საქველმოქმედო ინიციატივებთან აკავშირებს — შექმნილია React Native-ით iOS-ისა და Android-ისთვის. ვხელმძღვანელობდი მოდულური არქიტექტურის რეფაქტორინგს, დავნერგე შეწირულებების real-time ტრეკინგი Firebase-ის გამოყენებით და 30%-ით შევამცირე ეკრანის დარენდერების დრო.',
      youtubeleague:
        'პლატფორმა YouTube კრეატორებისთვის, სადაც მათ შეუძლიათ ლიდერბორდებზე დაფუძნებულ ლიგებში მონაწილეობა და არხის მეტრიკების თვალყურის დევნება. შექმნილია React-ითა და TypeScript-ით, real-time რეიტინგებითა და Tailwind-ზე აწყობილი ინტერფეისით.',
      soniq:
        'მონაცემთა ვიზუალიზაციის კომპლექსური ინტერფეისი advanced state management-ითა და გლუვი ინტერაქციით. უზრუნველყოფს დიდი მოცულობის მონაცემების დამუშავებას ეფექტური ჩარტ-რენდერინგითა და real-time განახლებებით.',
      gaming:
        'სამი სათამაშო ფუნქციის — ლიდერბორდების, გათამაშებებისა (Raffles) და პრიზების ბორბლის (Prize Wheels) — სამართავი ადმინ-პანელი. შექმნილია მკაცრი მოდულური არქიტექტურით, სადაც თითოეული ფუნქცია სრულად დამოუკიდებელია — საკუთარი API შრით, ფორმებით, ვალიდაციის სქემებითა და ტიპებით. Backend-ად გამოყენებულია mock REST API json-server-ის მეშვეობით.',
    },
  },
  footer: {
    label: 'შემეხმიანე',
    line1: 'შევქმნათ',
    line2: 'რაიმე ერთად.',
    cta: 'პროექტის დაწყება',
    rights: 'ყველა უფლება დაცულია.',
  },
}

export const translations = { en, ka }