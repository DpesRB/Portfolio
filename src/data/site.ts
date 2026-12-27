// Everything on the home page except the projects. Projects live in src/content/projects.

export const person = {
  name: 'Dipesh Ranabhat',
  email: 'dipeshrb.45@gmail.com',
  phone: '+977 9846816318',
  cv: '/Dipesh-Ranabhat-CV.pdf',
  // Google Apps Script that writes contact messages to the Google Sheet
  formUrl:
    'https://script.google.com/macros/s/AKfycbxIcM7IlN0y5_s-lZgz_HOEhqxoIg7Zbb7PfHdNRu8mVb3OrSWIyiPjww9CtXTo4ygX/exec',
};

export const social = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dipesh-ranabhat-0b4a30317/' },
  { label: 'GitHub', href: 'https://github.com/DpesRB' },
  { label: 'Facebook', href: 'https://www.facebook.com/paragon.dipesh.10' },
  { label: 'Instagram', href: 'https://www.instagram.com/notatall_1193/' },
];

// Positions on the 1000 x 586 map in NepalBoard.astro
export const places = [
  { name: 'Pokhara', x: 487, y: 315.6, side: 'top', text: 'Home base. The boards are designed, soldered and programmed here at Shanti Engineering, and I installed traffic lights in the city.' },
  { name: 'Surkhet', x: 208.6, y: 263.4, side: 'top', text: 'Four networked traffic controllers.', link: '/projects/traffic-controllers/' },
  { name: 'Chitwan', x: 538.9, y: 386.6, side: 'bottom', text: 'Six networked traffic controllers, the most in any one place.', link: '/projects/traffic-controllers/' },
  { name: 'Kathmandu', x: 643.8, y: 382.6, side: 'right', text: 'Two networked traffic controllers.', link: '/projects/traffic-controllers/' },
  { name: 'Bhairahawa', x: 419.3, y: 409.9, side: 'left', text: "A LoRa remote for the airport's bird-scaring system, tested at 1.5 km.", link: '/projects/lora-airport-remote/' },
];

export const digitalWorks = [
  {
    title: 'Project management system',
    client: 'Shanti Engineering',
    url: 'http://task.shantiengg.com.np',
    text: 'A full-stack platform that keeps the company\'s project records in one place, together with inventory, item tracking, purchases, expenses and receipts.',
    stack: ['Node.js', 'JavaScript', 'MariaDB', 'cPanel'],
  },
  {
    title: 'Blossom online store',
    client: 'Blossom Nepal',
    url: 'https://samagosain.com.np',
    text: 'An ethnic wear store with its own admin dashboard for managing inventory, the homepage slideshow and customer inquiries.',
    stack: ['Next.js', 'Supabase', 'Vercel'],
  },
  {
    title: 'Fuel monitoring dashboard',
    client: 'Shanti Engineering',
    url: 'http://oil.shantiengg.com.np',
    text: 'The web side of the fuel level monitoring project. It receives the sensor readings and displays them live, around the clock.',
    stack: ['PHP', 'HTML', 'SQL database', 'cPanel'],
  },
  {
    title: 'Corporate website',
    client: 'Shanti Engineering',
    url: 'https://shantiengg.com.np',
    text: 'The company\'s official website, presenting its metal fabrication and IoT automation work.',
    stack: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'This portfolio',
    client: 'Personal project',
    url: 'https://www.ranabhatdipesh.com.np',
    text: 'The site you are looking at, where I collect my embedded, web and software projects.',
    stack: ['Astro', 'CSS', 'JavaScript', 'Vercel'],
  },
];

export const skills = [
  { group: 'Hardware', icon: 'M14 14h20v20H14zM20 14V6M28 14V6M20 42v-8M28 42v-8M14 20H6M14 28H6M42 20h-8M42 28h-8', items: ['PCB design in EasyEDA', 'SMD and through-hole soldering', 'Fault tracing with oscilloscope and multimeter', 'On-site wiring and installation'] },
  { group: 'Firmware', icon: 'M16 14L6 24l10 10M32 14l10 10-10 10M27 9l-6 30', items: ['Embedded C', 'STM32, ESP32 and WT32', 'Arduino IDE', 'Tasmota'] },
  { group: 'Communication', icon: 'M24 26v16M18 42h12M24 22a2 2 0 1 0 0 .1M16 30a11 11 0 0 1 0-16M32 14a11 11 0 0 1 0 16M10 36a19 19 0 0 1 0-28M38 8a19 19 0 0 1 0 28', items: ['RS485 and Modbus', 'Ethernet', 'LoRa', 'MQTT', 'Bluetooth', '4G and GPS modules'] },
  { group: 'Software', icon: 'M6 9h36v30H6zM6 18h36M12 13.5h.1M18 13.5h.1M14 25l5 4-5 4M24 33h9', items: ['HTML, CSS and JavaScript', 'Node.js and PHP', 'Next.js', 'MariaDB and Supabase', 'WordPress', 'Python (coursework)'] },
];

export const jobs = [
  {
    role: 'Embedded System Designer',
    org: 'Shanti Engineering, Pokhara',
    period: 'April 2026 to now',
    points: [
      'Built and deployed 12 networked traffic controllers, and a LoRa remote now in use at an international airport.',
      'Design, assemble and fault-trace custom PCBs at component level.',
      'Installed automated gates and smart locks (Tuya Smart, TT Lock) for more than 30 homes and businesses.',
      'Built the company website, its project management system and its fuel monitoring dashboard.',
    ],
  },
  {
    role: 'Embedded System Intern',
    org: 'Shanti Engineering, Pokhara',
    period: 'December 2025 to March 2026',
    points: ['Designed and soldered prototype boards, and was offered a full-time job after three months.'],
  },
];

export const education = [
  {
    role: 'Bachelor of Information Technology',
    org: 'Gandaki University, Pokhara',
    period: 'April 2022 to April 2026',
    points: ['CGPA 3.47 out of 4.0, on a full-tuition merit scholarship.'],
  },
  {
    role: 'Higher Secondary, Science',
    org: 'Amar Singh Secondary School, Pokhara',
    period: '2019 to 2021',
    points: ['GPA 3.64 out of 4.0 in physics, chemistry and mathematics.'],
  },
  {
    role: 'Volunteer, Bee-IT Hive Club',
    org: 'Gandaki University',
    period: 'May 2024 to November 2025',
    points: ['Helped organise guest talks, a logo design competition and exhibitions.'],
  },
];

// To show a scan, upload it to public/certificates named after the id below,
// for example internship.jpg or degree.pdf. The link then appears by itself.
export const certificates: { id: string; title: string; issuer: string; date: string; link?: string; linkLabel?: string; scanOnly?: boolean }[] = [
  {
    id: 'scholarship',
    title: 'Full-tuition merit scholarship, four years',
    issuer: 'Gandaki University',
    date: 'April 2022',
    link: 'https://www.gandakiuniversity.edu.np/news-posts/%E0%A4%A8%E0%A4%A4%E0%A4%BF%E0%A4%9C-%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%95%E0%A4%BE%E0%A4%B6%E0%A4%A8-%E0%A4%B8%E0%A4%AE%E0%A5%8D%E0%A4%AC%E0%A4%A8%E0%A5%8D%E0%A4%A7%E0%A5%80-%E0%A4%B8%E0%A5%81/',
    linkLabel: 'Read the notice',
  },
  {
    id: 'workshop',
    title: 'IoT Product and App Development workshop',
    issuer: 'Yarsa Tech',
    date: 'June 2025',
    link: 'https://yarsa.tech/workshops/2025/gu-iot-1',
    linkLabel: 'About the workshop',
  },
  { id: 'internship', title: 'Internship completion', issuer: 'Shanti Engineering', date: 'March 2026', link: 'https://lnkd.in/p/g2Mvms4g', linkLabel: 'See the post on LinkedIn' },
  // Appears once degree.jpg (or .pdf) is uploaded
  { id: 'degree', title: 'Bachelor of Information Technology', issuer: 'Gandaki University', date: 'December 2026', scanOnly: true },
];
