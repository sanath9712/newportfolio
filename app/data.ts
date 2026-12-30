// Everything the site says lives here. Edit this file to update the content.

export const links = {
  // Put your email between the quotes to show it in the contact section.
  email: "",
  github: "https://github.com/sanath9712",
  linkedin: "https://www.linkedin.com/in/sanathbhimsen/",
  resume: "/resume/resume.pdf",
};

// Logos live in public/logos. `color` is the brand color used around each one,
// `mono` marks one-color logos that turn white in dark mode, `dark` is a separate file for
// dark mode, and `onDark` keeps a dark plate because that logo only comes in white.
export type Logo = { src: string; width: number; height: number; mono?: boolean; dark?: string; onDark?: boolean };

type Job = {
  when: string;
  org: string;
  note?: string;
  role: string;
  body?: string;
  points?: string[];
  tech: string;
  href: string;
  color: string;
  logo?: Logo;
};

type School = { when: string; org: string; role: string; place: string; href: string; color: string; logo?: Logo };

export const experience: Job[] = [
  {
    when: "2025 – now",
    org: "DigitalOcean",
    role: "Software Engineer II, Network Services",
    // The current job gets the big panel, with a few points instead of one line.
    points: [
      "Develop backend services in Go for private networking (VPC), which connects customers’ servers.",
      "Work on the services that assign and manage IP addresses, including reserved IPs.",
      "Help test, release and monitor networking services, including cloud firewalls.",
    ],
    tech: "Go, gRPC, SQL, Kubernetes, Prometheus",
    href: "https://www.digitalocean.com",
    color: "#0069ff",
    logo: { src: "/logos/digitalocean.svg", width: 60, height: 60, mono: true },
  },
  {
    when: "2024 – 2025",
    org: "Boston University",
    role: "Research Assistant",
    body: "Cleaned and standardized a large dataset on U.S. hiring and pay.",
    tech: "Python, OpenAI API",
    href: "https://www.bu.edu",
    color: "#cc0000",
    logo: { src: "/logos/bu.svg", width: 94, height: 42 },
  },
  {
    when: "2023",
    org: "Infinera",
    note: "now part of Nokia",
    role: "Firmware Data Engineer Intern",
    body: "Built a framework and dashboard for collecting firmware metrics.",
    tech: "Python, React, Chart.js",
    href: "https://www.nokia.com",
    color: "#005aff",
    logo: { src: "/logos/nokia.svg", width: 96, height: 23, mono: true },
  },
  {
    when: "2019 – 2022",
    org: "Sophos",
    role: "Software Engineer",
    body: "Built VPN features for the XG Firewall, including connections to AWS and log streaming.",
    tech: "Java, Node.js, React, AWS",
    href: "https://www.sophos.com",
    color: "#2066af",
    logo: { src: "/logos/sophos.svg", width: 98, height: 17, mono: true },
  },
  {
    when: "2019",
    org: "Perfios",
    role: "Data Science Intern",
    body: "Made interactive visualizations of banking data.",
    tech: "Python, d3.js",
    href: "https://perfios.ai",
    color: "#007a55",
    logo: { src: "/logos/perfios.svg", width: 90, height: 24, onDark: true },
  },
];

export const education: School[] = [
  {
    when: "2022 – 2024",
    org: "Boston University",
    role: "M.S., Computer Science",
    place: "Boston, Massachusetts",
    href: "https://www.bu.edu",
    color: "#cc0000",
    logo: { src: "/logos/bu.svg", width: 190, height: 85 },
  },
  {
    when: "2015 – 2019",
    org: "PES University",
    role: "B.Tech., Computer Science",
    place: "Bengaluru, India",
    href: "https://pes.edu",
    color: "#c45a08",
    logo: { src: "/logos/pes.png", width: 158, height: 72, dark: "/logos/pes-on-dark.png" },
  },
];

export const skills = [
  { group: "Languages", items: "Go, Python, Java, JavaScript, TypeScript, SQL" },
  { group: "Networking", items: "VPC, IP address management, firewalls, IPv4 and IPv6, DNS, IPsec VPN, tcpdump" },
  {
    group: "Infrastructure and data",
    items: "Kubernetes, Docker, gRPC, AWS, Chef, CI/CD, MySQL, PostgreSQL, Redis, Kafka",
  },
  { group: "Monitoring", items: "Prometheus, Grafana" },
];

type Project = {
  title: string;
  body: string;
  tech: string;
  href: string;
  /** A drawing from components/, or a picture from public/images. */
  art?: "burst" | "trip";
  image?: { src: string; width: number; height: number; alt: string; small?: boolean };
};

export const projects: Project[] = [
  {
    title: "Cloud bursting in Apache Flink",
    body: "When a data stream spikes past what Flink can handle, the extra work goes to AWS Lambda. Back pressure dropped to 0% under high load.",
    tech: "Java, Apache Flink, AWS Lambda",
    href: "https://github.com/sanath9712/Apache-Flink-Cloud-Bursting",
    art: "burst",
  },
  {
    title: "Emotion-based music recommender",
    body: "Type how you feel and it suggests a song. It picks up more than 15 different emotions from what you write.",
    tech: "Python, Flask, BERT, OpenAI API",
    href: "https://github.com/sanath9712/EmotionBasedMusicRecommender",
    image: { src: "/images/emotion-music.webp", width: 1400, height: 794, alt: "The recommender’s screen, with a mood typed in and a song suggested" },
  },
  {
    title: "Plan My Trip",
    body: "Android app that builds travel itineraries around where you are, with live updates.",
    tech: "Kotlin, Firebase, Google Maps",
    href: "https://github.com/sanath9712/PlanMyTrip20",
    art: "trip",
  },
  {
    title: "Banking system",
    body: "Desktop banking app with a clean model-view-controller design.",
    tech: "Java, Swing, MySQL",
    href: "https://github.com/sanath9712/Final-Project-ATM",
    // This screenshot is small, so it sits at its own size on a tinted panel.
    image: { src: "/images/banking.webp", width: 301, height: 201, alt: "The app’s window, with buttons to withdraw, deposit, transfer and check a balance", small: true },
  },
];
