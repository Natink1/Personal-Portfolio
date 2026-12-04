import laravelBusiness from "@/assets/proj-laravel-business.jpg";
import laravelApi from "@/assets/proj-laravel-api.jpg";
import adminDashboard from "@/assets/proj-admin-dashboard.jpg";
import network from "@/assets/proj-network.jpg";
import cctv from "@/assets/proj-cctv.jpg";
import biotime from "@/assets/proj-biotime.jpg";
import logos from "@/assets/proj-logos.jpg";
import brand from "@/assets/proj-brand.jpg";
import social from "@/assets/proj-social.jpg";
import demandLink from "@/data/Projects/deman-link.jpg";
import emr1 from "@/data/Projects/emr1.png";
import emr2 from "@/data/Projects/emr2.png";
import mohActivityTracker from "@/data/Projects/Moh-activity tracker.png";
import licenseTracker from "@/data/Projects/license-tracker.png";

export const categories = ["All", "Backend", "IT Systems", "Branding"];

export const projects = [
  {
    id: 1,
    title: "Physiotherapy EMR",
    description:
      "Backend architecture and clinical workflows for a multi-branch Physiotherapy EMR—managing patient records, specialized assessments, treatment sessions, and branch analytics.",
    features: [
      "Multi-branch analytics dashboard & patient demographics",
      "Specialized physiotherapy & neuro-motor assessment forms",
      "Patient check-in, sessions, vital signs & prescriptions",
      "Role-based access control across clinic branches",
    ],
    category: "Backend",
    tags: ["Laravel", "PHP", "MySQL", "Backend", "Healthcare"],
    image: emr1,
    images: [
      { src: emr1, label: "Dashboard" },
      { src: emr2, label: "Patient List" },
    ],
  },
  {
    id: 2,
    title: "Droga Demand Link",
    description:
      "Backend APIs and architecture for Droga Pharma's mobile field companion—powering pharmacy management, order tracking, wholesaler routing, and real-time team operations.",
    features: [
      "Analytics dashboard & regional sales metrics",
      "Pharmacy directory with Grade A/B/C & Maps routing",
      "Real-time order flow & wholesaler directory",
      "Pharmaceutical product catalog & digital monographs",
      "Rep performance tracking, chat & RBAC user management",
    ],
    category: "Backend",
    tags: ["Laravel", "REST API", "Backend", "MySQL", "RBAC"],
    image: demandLink,
    mockup: "mobile",
  },
  {
    id: 3,
    title: "MoH Activity Tracker",
    description:
      "Laravel backend for the Ministry of Health (Health & Innovation LEO) employee and department activity tracker—powering PMS workflows, fiscal-year KPIs, and performance reporting.",
    features: [
      "Employee & department activity tracking (PMS)",
      "Fiscal-year KPI & monthly comparative trends",
      "Organization structure & role-based access",
      "Departmental performance & compliance reports",
    ],
    category: "Backend",
    tags: ["Laravel", "PHP", "MySQL", "REST API", "PMS"],
    image: mohActivityTracker,
  },
  {
    id: 4,
    title: "License Tracker App",
    description:
      "Full-stack automated license and subscription tracker built with Laravel, MySQL, and Filament PHP—storing product keys, SIM & fiscal printer numbers, and sending expiry alerts.",
    features: [
      "Automated renewal & near-expiry notifications",
      "Key vault for telecom SIMs, fiscal printers & cloud subscriptions",
      "Company, category & device status analytics",
      "Full-stack Laravel, MySQL & Filament PHP dashboard",
    ],
    category: "Backend",
    tags: ["Laravel", "Filament PHP", "MySQL", "Full-Stack", "Automation"],
    image: licenseTracker,
  },
  {
    id: 5,
    title: "20+ Website Admin Dashboards",
    description:
      "Built custom admin panels for over 20 production websites using Laravel and Filament PHP—delivering RBAC permissions, CMS/CRUD workflows, and real-time analytics.",
    features: [
      "20+ production website admin panels delivered",
      "Role-based access control (RBAC) & user management",
      "Custom Filament PHP resources, forms & tables",
      "Analytics widgets, media management & audit logs",
    ],
    category: "Backend",
    tags: ["Filament PHP", "Laravel", "MySQL", "RBAC"],
    image: adminDashboard,
  },
  {
    id: 6,
    title: "25+ Site CCTV Installations",
    description:
      "Full-perimeter IP camera surveillance deployed across 25+ sites with Hikvision equipment, NVR network storage, and remote mobile/desktop monitoring.",
    features: [
      "25+ commercial & residential sites deployed",
      "Hikvision IP camera & NVR network setup",
      "Structured cabling, PoE switching & power backup",
      "Remote mobile & desktop live monitoring",
    ],
    category: "IT Systems",
    tags: ["Hikvision", "IP CCTV", "NVR", "Security Ops"],
    image: cctv,
  },
  {
    id: 7,
    title: "Datacenter Installation",
    description:
      "End-to-end datacenter infrastructure deployment: server rack assembly, cable management, patch panel termination, managed switches, and uninterrupted power setup.",
    category: "IT Systems",
    tags: ["Datacenter", "Rack Servers", "Managed Switches", "Networking"],
    image: network,
  },
  {
    id: 8,
    title: "Biotime Attendance Machine Installation and Configuration",
    description:
      "Biometric attendance system rollout integrating ZKTeco BioTime hardware, access control door strike systems, and automated HR attendance report sync.",
    category: "IT Systems",
    tags: ["ZKTeco", "BioTime", "Access Control", "Biometrics"],
    image: biotime,
  },
  {
    id: 9,
    title: "Logo and Branding Projects",
    description:
      "Distinctive corporate visual identities, vector logo designs, brand guideline books, color schemes, and stationery collateral across tech and retail ventures.",
    category: "Branding",
    tags: ["Logo Design", "Brand Identity", "Illustrator", "Typography"],
    image: logos,
  },
  {
    id: 10,
    title: "Social Media Design and Management",
    description:
      "Strategic social media marketing assets, carousel graphics, promotional campaign creatives, and brand presence design optimized for engagement.",
    category: "Branding",
    tags: ["Photoshop", "Social Media", "Visual Content", "Campaigns"],
    image: social,
  },
];
