import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  BookOpen, 
  Award, 
  Terminal as TerminalIcon, 
  Cpu, 
  Network, 
  Server, 
  ExternalLink, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  Youtube, 
  FileText, 
  Search, 
  Filter, 
  CheckCircle, 
  Clock, 
  MapPin, 
  ArrowUpRight, 
  Code, 
  Info,
  Calendar,
  AlertTriangle,
  Lock,
  Compass,
  CornerDownRight
} from 'lucide-react';

// Define Interface for Badges
interface Badge {
  title: string;
  issuer: string;
  image: string;
  description: string;
  url: string;
  category: 'cisco' | 'coursera' | 'multicloud' | 'security' | 'other';
}

const BADGES_DATA: Badge[] = [
  {
    title: "Instructor 1 Year of Service",
    issuer: "Cisco",
    image: "https://images.credly.com/images/4802acaa-a2f7-49be-9a8e-666fa3f42e41/linkedin_thumb_C05-743250-00_Cisco_Networking_Academy_Badge_Instructor_v4a-01-no-year.png",
    description: "The 1 year of service badge recognizes an instructor for joining Cisco Networking Academy and teaching their first instructor-led course. It marks an impactful contribution to cybersecurity, networking, and cloud education.",
    url: "https://www.credly.com/badges/5d3f2b7d-d16c-4138-94d5-099418588835/public_url",
    category: "cisco"
  },
  {
    title: "CCNP: Advanced Routing",
    issuer: "Cisco",
    image: "https://images.credly.com/images/3bb1a127-e4e4-47ac-b83f-6a9fbf343f00/linkedin_thumb_CCNP_ENARSI.png",
    description: "Verifies successful completion of the professional-level Advanced Routing course. Validates skills in deploying, troubleshooting, and optimizing enterprise IPv4/IPv6 routing technologies, VPN services, and network automation security.",
    url: "https://www.credly.com/badges/873303f9-176a-48e8-bb9d-a5664aee75ac/public_url",
    category: "cisco"
  },
  {
    title: "Google Cybersecurity Professional Certificate V2",
    issuer: "Coursera / Google",
    image: "https://images.credly.com/images/0bf0f2da-a699-4c82-82e2-56dcf1f2e1c7/linkedin_thumb_image.png",
    description: "Demonstrates comprehensive command of foundational cybersecurity tactics, threat identification, and hands-on mitigation techniques using Python, Linux, SQL, SIEM tools, and Intrusion Detection Systems.",
    url: "https://www.credly.com/badges/78a3a417-9217-45dd-8919-754853ba6f15/public_url",
    category: "coursera"
  },
  {
    title: "Microsoft IT Support Specialist Professional Certificate",
    issuer: "Coursera / Microsoft",
    image: "https://images.credly.com/images/3d067b05-426f-4650-ab83-ae3014e7e0c1/linkedin_thumb_blob",
    description: "Validates technical proficiency in IT infrastructure, Windows and Microsoft 365 services, system administration, end-user technical troubleshooting, and enterprise network support protocols.",
    url: "https://www.credly.com/badges/60a3e6a2-b322-46e8-9a99-f5ecdb2cd910/public_url",
    category: "coursera"
  },
  {
    title: "Multicloud Network Associate",
    issuer: "Aviatrix",
    image: "https://images.credly.com/images/e3c001fd-161d-433a-a7a4-049556d6112d/linkedin_thumb_blob",
    description: "Validates understanding of multicloud network transit architectures and security designs across cloud computing environments including AWS, Microsoft Azure, Google Cloud Platform (GCP), and Oracle Cloud (OCI).",
    url: "https://www.credly.com/badges/ee279fd4-78e2-493a-ab58-4e8f0e96740f/public_url",
    category: "multicloud"
  },
  {
    title: "Google IT Support Certificate",
    issuer: "Coursera / Google",
    image: "https://images.credly.com/images/ae2f5bae-b110-4ea1-8e26-77cf5f76c81e/linkedin_thumb_GCC_badge_IT_Support_1000x1000.png",
    description: "Verifies hands-on proficiency in systems troubleshooting, network configuration, standard operating systems management, technical customer support, and cybersecurity risk fundamentals.",
    url: "https://www.credly.com/badges/b89c3626-4b78-4db2-9bd4-9dadc595a83c/public_url",
    category: "coursera"
  },
  {
    title: "Fortinet Certified Fundamentals Cybersecurity",
    issuer: "Fortinet",
    image: "https://images.credly.com/images/22a0ece5-ff05-4594-8320-25e55e9ae203/linkedin_thumb_image.png",
    description: "Validates mastery of foundational network security concepts, threat intelligence vectors, and modern endpoint and multi-layered web protection infrastructure in enterprise environments.",
    url: "https://www.credly.com/badges/2eeb928f-2880-4618-9618-0c0540278717/public_url",
    category: "security"
  },
  {
    title: "GitOps Fundamentals",
    issuer: "Codefresh",
    image: "https://images.credly.com/images/fbd71e9c-07f7-4a8b-a874-2bf5001a6dbf/linkedin_thumb_blob",
    description: "Certifies practical mastery of declarative application delivery using GitOps workflows, automated synchronizations via Argo CD, and progressive traffic routing control via Argo Rollouts in Kubernetes.",
    url: "https://www.credly.com/badges/b0013760-4c7f-4320-90ff-42be2f42279d/public_url",
    category: "other"
  },
  {
    title: "Getting Ready to Teach Cybersecurity Essentials",
    issuer: "Cisco",
    image: "https://images.credly.com/images/4f7b8e9d-bc9f-4041-a75b-e3b4a2b59fed/linkedin_thumb_blob",
    description: "Educator-level credential validating advanced pedagogical methodologies for instructing cybersecurity. Covers configuring access control lists (ACLs), active firewall architecture designs, and threat modeling strategies.",
    url: "https://www.credly.com/badges/9f7a9b0a-d94a-494c-a4b6-581cc3411f14/public_url",
    category: "cisco"
  },
  {
    title: "Industrial Cybersecurity Essentials",
    issuer: "Cisco",
    image: "https://images.credly.com/images/94557bc5-88cf-4607-a99b-88cb12f387cf/linkedin_thumb_blob",
    description: "Verifies comprehensive knowledge of Operational Technology (OT) and critical infrastructure network protection. Focuses on industrial security, risk assessments, and network hardening scenarios.",
    url: "https://www.credly.com/badges/485f9368-c565-4d7c-b779-04f66c2c2fd9/public_url",
    category: "cisco"
  },
  {
    title: "Cisco Certified Support Technician (CCST) Cybersecurity",
    issuer: "Cisco",
    image: "https://images.credly.com/images/4f7b8e9d-bc9f-4041-a75b-e3b4a2b59fed/linkedin_thumb_blob", // fall back
    description: "Verified Cisco CCST credential signifying deep command over core security architecture. Encompasses threat classification, network encryption standards, endpoints defense mechanisms, and secure authorization configurations.",
    url: "https://www.credly.com/badges/4c82909b-444a-486b-8b9d-a5664aee75ac/public_url",
    category: "cisco"
  },
  {
    title: "Meta Data Analyst Professional Certificate",
    issuer: "Coursera / Meta",
    image: "https://images.credly.com/images/4dd82f2c-e7eb-4b64-bb24-f4351f596220/linkedin_thumb_image.png",
    description: "Career-focused credential confirming expert skill in advanced statistical analysis, predictive data modeling via Python, structured SQL querying, and deploying generative AI systems for business intelligence.",
    url: "https://www.credly.com/badges/f23a378d-bf7c-4279-be78-3a2bfcc2962e/public_url",
    category: "coursera"
  }
];

export default function App() {
  const [time, setTime] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'cisco' | 'coursera' | 'multicloud' | 'security' | 'other'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Subnet Calculator States
  const [ipAddress, setIpAddress] = useState<string>('192.168.1.1');
  const [cidr, setCidr] = useState<number>(24);
  const [calcResult, setCalcResult] = useState<any>(null);

  // Terminal States
  const [terminalInput, setTerminalInput] = useState<string>('');
  const [terminalHistory, setTerminalHistory] = useState<Array<{ type: 'input' | 'output'; text: string }>>([
    { type: 'output', text: 'H.M. Indrajith Bandara Network Lab Terminal [v1.0.0]' },
    { type: 'output', text: 'Type "help" to see available commands or "subnet" to start calculation.' },
  ]);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  // Dynamic Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format as UTC
      const utcString = now.toUTCString();
      setTime(utcString);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate subnet when inputs change
  useEffect(() => {
    calculateSubnet();
  }, [ipAddress, cidr]);

  // Scroll terminal to bottom
  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalHistory]);

  const calculateSubnet = () => {
    try {
      // Basic IP validation
      const parts = ipAddress.split('.').map(p => parseInt(p, 10));
      if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255) || cidr < 1 || cidr > 32) {
        setCalcResult({ error: "Invalid IP address or CIDR mask." });
        return;
      }

      const ipNum = (parts[0] << 24) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
      
      // Mask calculation
      let maskNum = 0;
      for (let i = 0; i < cidr; i++) {
        maskNum += (1 << (31 - i));
      }
      
      const maskParts = [
        (maskNum >>> 24) & 255,
        (maskNum >>> 16) & 255,
        (maskNum >>> 8) & 255,
        maskNum & 255
      ];
      const maskStr = maskParts.join('.');

      // Network address calculation
      const netNum = ipNum & maskNum;
      const netParts = [
        (netNum >>> 24) & 255,
        (netNum >>> 16) & 255,
        (netNum >>> 8) & 255,
        netNum & 255
      ];
      const netStr = netParts.join('.');

      // Total hosts calculation
      const totalHosts = Math.pow(2, 32 - cidr);
      const usableHosts = cidr >= 31 ? 0 : totalHosts - 2;

      // Broadcast calculation
      const broadNum = netNum + (totalHosts - 1);
      const broadParts = [
        (broadNum >>> 24) & 255,
        (broadNum >>> 16) & 255,
        (broadNum >>> 8) & 255,
        broadNum & 255
      ];
      const broadStr = broadParts.join('.');

      // First & Last Usable Address
      let firstUsable = "N/A";
      let lastUsable = "N/A";
      if (cidr < 31) {
        const firstParts = [...netParts];
        firstParts[3] += 1;
        firstUsable = firstParts.join('.');

        const lastParts = [...broadParts];
        lastParts[3] -= 1;
        lastUsable = lastParts.join('.');
      }

      setCalcResult({
        subnetMask: maskStr,
        networkAddress: netStr,
        broadcastAddress: broadStr,
        usableRange: cidr >= 31 ? "P2P (No Usable Host)" : `${firstUsable} - ${lastUsable}`,
        usableHosts: cidr >= 31 ? (cidr === 32 ? 1 : 2) : usableHosts,
        cidr: cidr,
        binaryMask: (maskNum >>> 0).toString(2).padStart(32, '0').match(/.{1,8}/g)?.join('.')
      });
    } catch (e) {
      setCalcResult({ error: "subnet calculation error." });
    }
  };

  // Handle Terminal Commands
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...terminalHistory, { type: 'input' as const, text: `guest@indrajith:~$ ${terminalInput}` }];

    switch (cmd) {
      case 'clear':
        setTerminalHistory([]);
        setTerminalInput('');
        return;
      case 'help':
        newHistory.push({ type: 'output', text: 'Available commands:\n  whoami     - Learn more about Indrajith Bandara\n  badges     - List featured digital badges\n  skills     - Display technical skills stack\n  projects   - Show key portfolio projects\n  subnet     - Calculate current subnet configuration\n  clear      - Clear the console\n  banner     - Reprint welcome message' });
        break;
      case 'whoami':
        newHistory.push({ type: 'output', text: 'Indrajith Bandara | Cybersecurity Advisor & Cisco Instructor Trainer\nBased in Diyathalawa, Sri Lanka 🇱🇰\nOn behalf of: Cisco Networking Academy\nFocus: Empowering students worldwide through high-impact technical guidance in Cybersecurity, Advanced Routing, and Cloud Architecture.' });
        break;
      case 'badges':
        newHistory.push({ type: 'output', text: `Featured Badges snapshot:\n${BADGES_DATA.map((b, i) => `  [${i+1}] ${b.title} (${b.issuer})`).join('\n')}` });
        break;
      case 'skills':
        newHistory.push({ type: 'output', text: 'Tech Stack Profile:\n  🛡️ Cybersecurity  : HTB, Ethical Hacking, Kalilinux, Palo Alto, Fortinet\n  🌐 Networking     : Cisco CCNA, CCNP Routing & Switching, Subnetting, CLI\n  ☁️ Cloud Platforms : AWS Academy, Oracle Cloud OCI, VMware Enterprise, RedHat\n  💻 Programming   : Python, Bash, JavaScript, Kotlin, C++\n  🐧 Systems & Tools : Linux Hardening, Kali, Ubuntu, Git, Docker, ArgoCD' });
        break;
      case 'projects':
        newHistory.push({ type: 'output', text: 'Featured Repositories:\n  1. Privacy Lock App (Kotlin & Jetpack Compose Android app with biometric authentication)\n  2. CLI Network Toolkit (subnet calculator, ping scanner, and system hardening suite)\n  3. Cybersecurity Dashboard (simulated network monitoring dashboard, live in React)' });
        break;
      case 'subnet':
        newHistory.push({ type: 'output', text: `Current Calculation Parameters:\n  IP Target: ${ipAddress}\n  Mask: /${cidr}\n  Subnet Mask: ${calcResult?.subnetMask || 'N/A'}\n  Network ID: ${calcResult?.networkAddress || 'N/A'}\n  Broadcast ID: ${calcResult?.broadcastAddress || 'N/A'}\n  Usable Range: ${calcResult?.usableRange || 'N/A'}\n  Usable Hosts: ${calcResult?.usableHosts || 'N/A'}` });
        break;
      case 'banner':
        newHistory.push(
          { type: 'output', text: 'H.M. Indrajith Bandara Network Lab Terminal [v1.0.0]' },
          { type: 'output', text: 'Type "help" to see available commands or "subnet" to start calculation.' }
        );
        break;
      default:
        // Try to handle subnet setting e.g. subnet 192.168.1.1/24
        if (cmd.startsWith('subnet ')) {
          const match = terminalInput.substring(7).trim().split('/');
          if (match.length === 2) {
            const newIp = match[0];
            const newCidr = parseInt(match[1], 10);
            if (newIp && !isNaN(newCidr)) {
              setIpAddress(newIp);
              setCidr(newCidr);
              newHistory.push({ type: 'output', text: `Subnet params updated! IP: ${newIp}, CIDR: /${newCidr}. Use "subnet" command to view recalculated results.` });
              break;
            }
          }
        }
        newHistory.push({ type: 'output', text: `Command not found: "${cmd}". Type "help" for a list of valid commands.` });
    }

    setTerminalHistory(newHistory);
    setTerminalInput('');
  };

  // Filter badges
  const filteredBadges = BADGES_DATA.filter(b => {
    const matchesCategory = activeTab === 'all' || b.category === activeTab;
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden" id="app_root">
      
      {/* Decorative Network Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" id="grid_overlay"></div>
      
      {/* Dynamic Glowing Radial Highlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" id="radial_glow_1"></div>
      <div className="absolute top-[800px] right-10 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" id="radial_glow_2"></div>

      {/* Top Banner with Clock & Location */}
      <div className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-colors" id="top_navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <Shield className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Indrajith Bandara
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs bg-slate-900 border border-slate-800 text-emerald-400 font-mono py-0.5 px-2 rounded-full">
                ASC/IT Advisor
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-emerald-400 transition-colors">About</a>
            <a href="#badges" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
              Badges <span className="bg-emerald-950 border border-emerald-900 text-[10px] text-emerald-400 px-1.5 py-0.2 rounded-full">12</span>
            </a>
            <a href="#labs" className="hover:text-emerald-400 transition-colors">Interactive Labs</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-emerald-400 transition-colors">Skills</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-400 font-mono">
              <Clock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>{time || "GMT/UTC Clock"}</span>
            </div>
            <a 
              href="#contact" 
              className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-medium text-xs sm:text-sm px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-1.5 hover:shadow-lg hover:shadow-emerald-500/20 shadow-sm"
              id="cta_contact"
            >
              Contact
              <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="about">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-950/40 border border-emerald-900/60 px-3.5 py-1.5 rounded-full text-xs text-emerald-400 font-mono" id="role_tag">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Acting on Behalf of Cisco Networking Academy
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight" id="hero_title">
              Securing the Future Through <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Networking & Cyber
              </span> Education
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed" id="hero_subtitle">
              Professional Cybersecurity Advisor, Cisco Instructor Trainer, and Cloud Computing mentor. Dedicated to empowering the next generation of engineers with real-world architectural design, network protection foundations, and certified knowledge.
            </p>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4" id="stats_panel">
              <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">273+</div>
                <div className="text-xs text-slate-400 mt-1">Verified Digital Badges</div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl backdrop-blur-sm">
                <div className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400">10+</div>
                <div className="text-xs text-slate-400 mt-1">Academy Partnerships</div>
              </div>
              <div className="bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl backdrop-blur-sm col-span-2 sm:col-span-1">
                <div className="text-2xl sm:text-3xl font-bold font-mono text-teal-400">Diyathalawa</div>
                <div className="text-xs text-slate-400 mt-1">Location (Sri Lanka 🇱🇰)</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#badges" 
                className="bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 hover:border-slate-700 px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 group shadow-md"
                id="cta_explore_badges"
              >
                Explore Badges
                <Award className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
              </a>
              <a 
                href="https://www.credly.com/users/indrajithbandara" 
                target="_blank" 
                rel="noreferrer"
                className="bg-emerald-400/10 hover:bg-emerald-400/20 text-emerald-400 border border-emerald-500/30 px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2"
                id="cta_view_credly"
              >
                View All 273+ Digital Badges
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Tech Badges Logos Row */}
            <div className="pt-6 border-t border-slate-900 space-y-2">
              <div className="text-xs text-slate-500 font-mono uppercase tracking-wider">Trusted Academy Partnerships</div>
              <div className="flex flex-wrap gap-3 items-center opacity-85">
                <span className="text-xs bg-slate-900 text-slate-400 px-2.5 py-1 rounded-md border border-slate-800">Cisco Networking Academy</span>
                <span className="text-xs bg-slate-900 text-slate-400 px-2.5 py-1 rounded-md border border-slate-800">Oracle Academy</span>
                <span className="text-xs bg-slate-900 text-slate-400 px-2.5 py-1 rounded-md border border-slate-800">AWS Academy</span>
                <span className="text-xs bg-slate-900 text-slate-400 px-2.5 py-1 rounded-md border border-slate-800">Palo Alto Networks</span>
                <span className="text-xs bg-slate-900 text-slate-400 px-2.5 py-1 rounded-md border border-slate-800">Red Hat Academy</span>
              </div>
            </div>
          </div>

          {/* Hero Right Code Card */}
          <div className="lg:col-span-5 relative" id="terminal_bento">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-60"></div>
            <div className="relative bg-slate-950 border border-slate-800/90 rounded-2xl overflow-hidden shadow-2xl">
              
              {/* Terminal Window Header */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <TerminalIcon className="w-3.5 h-3.5 text-emerald-400" />
                  indrajith@lab:~
                </div>
                <div className="w-12"></div>
              </div>

              {/* Terminal Python Body */}
              <div className="p-5 font-mono text-xs sm:text-sm space-y-4 text-slate-300">
                <div className="text-slate-500"># Herath Mudiyanselage Indrajith Bandara</div>
                
                <div>
                  <span className="text-emerald-400 font-semibold">class</span> <span className="text-cyan-300">IndrajithBandara</span>:
                  <div className="pl-4 mt-1">
                    <span className="text-purple-400">def</span> <span className="text-cyan-400">__init__</span>(self):
                    <div className="pl-4 mt-0.5 space-y-0.5">
                      <div>self.name = <span className="text-amber-300">"H. M. Indrajith Bandara"</span></div>
                      <div>self.role = <span className="text-amber-300">"Advisor (ASC/IT)"</span></div>
                      <div>self.location = <span className="text-amber-300">"Diyathalawa, Sri Lanka 🇱🇰"</span></div>
                      <div>self.academy = <span className="text-amber-300">"Cisco Networking Academy"</span></div>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-slate-500"># Focus Specialties</span>
                  <div className="text-teal-400 pl-4 mt-0.5">
                    self.specialties = [<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"🛡️ Cybersecurity Advisor"</span>,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"🌐 Cisco Instructor Trainer"</span>,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-amber-300">"☁️ Cloud Computing Systems"</span><br />
                    ]
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-xs text-slate-500">
                  <span>LOC: Diyathalawa, LK</span>
                  <span className="text-emerald-500 font-bold">● ONLINE</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Interactive Labs Section (Subnet Calc & Terminal Console) */}
      <section className="border-t border-slate-900 bg-slate-900/20 py-20" id="labs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-cyan-950 border border-cyan-900 text-cyan-400 px-3 py-1 rounded-full text-xs font-mono">
              <Cpu className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
              Active Lab Environments
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Interactive Networking & Labs Playground
            </h2>
            <p className="text-slate-400">
              Test subnet topologies or run shell diagnostic commands in real-time. Created to demonstrate practical Cisco Networking skills directly in your browser.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Interactive Subnet Calculator Widget */}
            <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between" id="subnet_calculator_module">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-6">
                  <div className="flex items-center gap-2">
                    <Network className="w-5 h-5 text-emerald-400" />
                    <span className="font-display font-semibold text-white">Subnet & Mask Calculator</span>
                  </div>
                  <span className="text-[10px] bg-emerald-950 border border-emerald-900 text-emerald-400 px-2 py-0.5 rounded font-mono">Cisco Lab Tool</span>
                </div>

                <div className="space-y-4">
                  {/* IP Input */}
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">IPv4 Address Target</label>
                    <input 
                      type="text" 
                      value={ipAddress} 
                      onChange={(e) => setIpAddress(e.target.value)}
                      placeholder="e.g., 192.168.1.1"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 font-mono text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors"
                      id="input_ip_address"
                    />
                  </div>

                  {/* CIDR Slider */}
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
                      <span>CIDR Prefix Mask</span>
                      <span className="text-emerald-400 font-bold">/{cidr}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="32" 
                      value={cidr}
                      onChange={(e) => setCidr(parseInt(e.target.value, 10))}
                      className="w-full accent-emerald-400 bg-slate-900 rounded-lg cursor-pointer h-1.5"
                      id="cidr_slider"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                      <span>/1</span>
                      <span>/8</span>
                      <span>/16</span>
                      <span>/24</span>
                      <span>/32</span>
                    </div>
                  </div>
                </div>

                {/* Subnet Calculation Result Sheet */}
                <div className="mt-6 p-4 bg-slate-900/60 border border-slate-800/80 rounded-xl space-y-3 font-mono text-xs text-slate-300" id="subnet_results_panel">
                  {calcResult?.error ? (
                    <div className="text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      <span>{calcResult.error}</span>
                    </div>
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Subnet Mask:</span>
                        <span className="text-slate-200 font-semibold">{calcResult?.subnetMask}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Network ID Address:</span>
                        <span className="text-emerald-400 font-semibold">{calcResult?.networkAddress}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Broadcast ID:</span>
                        <span className="text-cyan-400 font-semibold">{calcResult?.broadcastAddress}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Usable Hosts Range:</span>
                        <span className="text-slate-200 font-semibold">{calcResult?.usableRange}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Total Usable Hosts:</span>
                        <span className="text-teal-400 font-semibold">{calcResult?.usableHosts?.toLocaleString()}</span>
                      </div>
                      <div className="pt-2 border-t border-slate-900 text-[10px] text-slate-500 truncate">
                        Binary Mask: {calcResult?.binaryMask}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2 bg-slate-900/40 p-3 rounded-lg border border-slate-850">
                <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Subnetting is the foundation of network segment hardening and broadcast domain containment. Used heavily across CCNP Advanced Routing setups.
                </p>
              </div>
            </div>

            {/* Simulated Interactive Cisco/Cyber Terminal Console */}
            <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col justify-between shadow-xl min-h-[400px]" id="diagnostic_terminal_console">
              
              {/* Terminal Tab Header */}
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b border-slate-800/80 rounded-t-2xl">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                  <span className="text-xs font-mono text-slate-400">diagnostics_console.sh</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Connected to Localhost
                </div>
              </div>

              {/* Terminal Scroll Area */}
              <div className="p-5 font-mono text-xs space-y-2 text-slate-300 overflow-y-auto max-h-[300px] flex-grow">
                {terminalHistory.map((item, index) => (
                  <div key={index} className="whitespace-pre-wrap leading-relaxed">
                    {item.type === 'input' ? (
                      <span className="text-emerald-400 font-semibold">{item.text}</span>
                    ) : (
                      <span className="text-slate-300">{item.text}</span>
                    )}
                  </div>
                ))}
                <div ref={terminalBottomRef} />
              </div>

              {/* Terminal Form Input */}
              <form onSubmit={handleTerminalSubmit} className="border-t border-slate-900 bg-slate-950 px-4 py-3 rounded-b-2xl flex items-center">
                <span className="text-emerald-400 font-mono text-xs font-bold mr-2">guest@indrajith:~$</span>
                <input 
                  type="text" 
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  placeholder="Type a command (e.g. whoami, skills, badges)..."
                  className="w-full bg-transparent border-none text-slate-200 font-mono text-xs focus:outline-none focus:ring-0 placeholder:text-slate-600"
                  id="terminal_cmd_input"
                />
                <button type="submit" className="text-slate-400 hover:text-emerald-400 p-1">
                  <CornerDownRight className="w-4 h-4" />
                </button>
              </form>

            </div>

          </div>

        </div>
      </section>

      {/* Featured Digital Badges Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16" id="badges">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1 bg-emerald-950 border border-emerald-900 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono">
              <Award className="w-3.5 h-3.5" />
              Verified Credentials
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Featured Digital Badges
            </h2>
            <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
              A curated collection of industry-validated credentials spanning Cisco CCNP, enterprise cyber safety, multi-cloud network routing, and foundational IT support systems.
            </p>
          </div>
          <div className="shrink-0">
            <a 
              href="https://www.credly.com/users/indrajithbandara" 
              target="_blank" 
              rel="noreferrer"
              className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold px-5 py-3 rounded-xl text-sm transition-all duration-200 flex items-center gap-2 shadow-lg shadow-emerald-400/10"
              id="cta_full_credly_section"
            >
              View All 273+ Digital Badges
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Filters and Search Bar Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pb-8 border-b border-slate-900 mb-8">
          
          {/* Active Tabs */}
          <div className="flex flex-wrap gap-2 w-full sm:w-auto" id="badge_filters">
            {(['all', 'cisco', 'coursera', 'multicloud', 'security', 'other'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-medium font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab 
                    ? 'bg-slate-800 text-emerald-400 border border-slate-700/80' 
                    : 'bg-slate-950 text-slate-400 border border-slate-900 hover:border-slate-800 hover:text-slate-200'
                }`}
                id={`filter_tab_${tab}`}
              >
                {tab === 'all' ? 'All Credentials' : tab}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72" id="badge_search_container">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search credentials..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/80 focus:ring-1 focus:ring-emerald-500/80 transition-colors"
              id="badge_search_input"
            />
          </div>

        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="badges_card_grid">
          {filteredBadges.length > 0 ? (
            filteredBadges.map((badge, idx) => (
              <div 
                key={idx} 
                className="group relative bg-slate-900/30 border border-slate-850 hover:border-slate-750 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/80"
                id={`badge_card_${idx}`}
              >
                
                {/* Accent Top Bar */}
                <div className={`absolute top-0 inset-x-0 h-1 rounded-t-2xl bg-gradient-to-r opacity-50 transition-opacity group-hover:opacity-100 ${
                  badge.category === 'cisco' ? 'from-cyan-500 to-blue-500' :
                  badge.category === 'coursera' ? 'from-amber-500 to-emerald-500' :
                  badge.category === 'multicloud' ? 'from-rose-500 to-orange-500' :
                  'from-slate-500 to-slate-400'
                }`}></div>

                <div>
                  {/* Badge Header: Issuer & Image */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-450 bg-slate-900/80 border border-slate-800 px-2 py-1 rounded">
                      {badge.issuer}
                    </span>
                    
                    {/* Badge Image Cover */}
                    <div className="w-14 h-14 shrink-0 rounded-lg overflow-hidden bg-slate-950/60 flex items-center justify-center p-1 border border-slate-850 group-hover:border-slate-750 transition-colors">
                      {badge.image ? (
                        <img 
                          src={badge.image} 
                          alt={badge.title} 
                          className="max-w-full max-h-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            // Fallback if image fails to load
                            (e.target as HTMLImageElement).src = "https://images.credly.com/images/4f7b8e9d-bc9f-4041-a75b-e3b4a2b59fed/linkedin_thumb_blob";
                          }}
                        />
                      ) : (
                        <Award className="w-8 h-8 text-slate-500" />
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display font-bold text-white text-base sm:text-lg mb-2 leading-snug group-hover:text-emerald-400 transition-colors">
                    {badge.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-4">
                    {badge.description}
                  </p>
                </div>

                {/* Card CTA Footer Button */}
                <div className="pt-6 border-t border-slate-900 mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                    Verified Earned
                  </div>
                  <a 
                    href={badge.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
                  >
                    Verify Badge
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-slate-500 font-mono border border-slate-900 rounded-2xl" id="no_badges_found">
              <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto mb-3" />
              <span>No credentials matched current filters or search terms.</span>
            </div>
          )}
        </div>

      </section>

      {/* Featured Projects Showcase Section */}
      <section className="border-t border-slate-900 py-20 bg-slate-900/10" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-900 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono">
              <Code className="w-3.5 h-3.5" />
              Featured Projects & Repositories
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Practical Development & Lab Utilities
            </h2>
            <p className="text-slate-400 max-w-2xl">
              Showcasing systems administration tools, secure Android development repositories, and custom scripts programmed to simplify complex infrastructure diagnostics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Project 1: Privacy Lock App */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl" id="project_privacy_lock">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-emerald-950 border border-emerald-900/60 rounded-xl flex items-center justify-center">
                    <Lock className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-850">Kotlin / Compose</span>
                </div>
                
                <h3 className="font-display font-bold text-white text-lg mb-2">Privacy Lock App</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                  An Android application designed to lock down sensitive applications with zero tracking. Leverages advanced biometric authorization APIs and secure local storage mechanisms.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-900 flex items-center justify-between">
                <a 
                  href="https://github.com/indrajithbandara/Privacy-Lock-App" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  GitHub Repository
                  <Github className="w-3.5 h-3.5" />
                </a>
                <span className="text-[10px] text-slate-500 font-mono">Production Ready</span>
              </div>
            </div>

            {/* Project 2: CLI Network Diagnostics Toolkit */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl" id="project_network_toolkit">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-cyan-950 border border-cyan-900/60 rounded-xl flex items-center justify-center">
                    <TerminalIcon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-850">Python / Bash</span>
                </div>
                
                <h3 className="font-display font-bold text-white text-lg mb-2">CLI Network Tools</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                  A comprehensive Command Line interface toolkit for network engineers. Features rapid subnet calculating matrices, ping sweep multi-threading modules, and active TCP port scanning protocols.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-900 flex items-center justify-between">
                <a 
                  href="https://github.com/indrajithbandara" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  GitHub Organization
                  <Github className="w-3.5 h-3.5" />
                </a>
                <span className="text-[10px] text-slate-500 font-mono">Open Source</span>
              </div>
            </div>

            {/* Project 3: Linux Hardening & Audit Scripts */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl" id="project_linux_utility">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-teal-950 border border-teal-900/60 rounded-xl flex items-center justify-center">
                    <Server className="w-5 h-5 text-teal-400" />
                  </div>
                  <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-850">Shell Scripting</span>
                </div>
                
                <h3 className="font-display font-bold text-white text-lg mb-2">Linux Hardening Utilities</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                  Automated security shell scripts designed for Linux server environments. Includes SSH config hardening processes, firewall configuration scripts, and active server system log auditing filters.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-900 flex items-center justify-between">
                <a 
                  href="https://github.com/indrajithbandara" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  GitHub Organization
                  <Github className="w-3.5 h-3.5" />
                </a>
                <span className="text-[10px] text-slate-500 font-mono">Verified Scripting</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Skills Inventory Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="skills">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-emerald-950/40 border border-emerald-900 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono">
            <Cpu className="w-3.5 h-3.5" />
            Skill Matrices
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Comprehensive Skills & Technologies
          </h2>
          <p className="text-slate-400">
            A comprehensive overview of certifications, systems platforms, specialized networking protocols, and automation tools utilized across standard teaching and consulting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="skills_grid">
          
          {/* Skill Group 1 */}
          <div className="bg-slate-900/30 border border-slate-850 rounded-2xl p-6" id="skills_card_sec">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-emerald-400" />
              <h3 className="font-display font-bold text-white text-lg">Cybersecurity & SecOps</h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Ethical Hacking & Vulnerability Analysis (Kali Linux)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Firewall configuration (Palo Alto, Fortinet)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Endpoint security & threat vector hunting
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                APIsec Ambassador - Advanced API Security Protocols
              </li>
            </ul>
          </div>

          {/* Skill Group 2 */}
          <div className="bg-slate-900/30 border border-slate-850 rounded-2xl p-6" id="skills_card_net">
            <div className="flex items-center gap-2 mb-4">
              <Network className="w-5 h-5 text-cyan-400" />
              <h3 className="font-display font-bold text-white text-lg">Networking Protocols</h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                Advanced Routing & VPN deployment (OSPF, BGP, IPsec)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                Subnet calculation, IPAM, and VLAN segmentation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                Cisco CLI commands, IOS operations, Packet Tracer labs
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                IoT architecture & hardware gateway interfaces
              </li>
            </ul>
          </div>

          {/* Skill Group 3 */}
          <div className="bg-slate-900/30 border border-slate-850 rounded-2xl p-6" id="skills_card_cloud">
            <div className="flex items-center gap-2 mb-4">
              <Server className="w-5 h-5 text-teal-400" />
              <h3 className="font-display font-bold text-white text-lg">Cloud Platforms</h3>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                AWS Cloud Practitioner & Cloud Academy Trainer
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                Oracle Cloud Foundations OCI certified
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                Broadcom VMware virtualization, vSphere operations
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                Multicloud network transit planning (Aviatrix Ace)
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Academy & Mentorship Section */}
      <section className="bg-slate-900/40 border-y border-slate-900 py-16" id="partnerships">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">Academy Instructor & Counselor</h2>
          <p className="text-slate-450 text-sm max-w-2xl mx-auto leading-relaxed">
            H. M. Indrajith Bandara actively partners with major global education programs to deliver world-class technology curriculum, providing training excellence and mentorship across:
          </p>
          <div className="flex flex-wrap gap-4 items-center justify-center pt-2">
            <span className="text-xs bg-slate-950 border border-slate-800 text-slate-350 px-4 py-2 rounded-xl">Cisco Academy Instructor Trainer</span>
            <span className="text-xs bg-slate-950 border border-slate-800 text-slate-350 px-4 py-2 rounded-xl">AWS Authorized Academy Mentor</span>
            <span className="text-xs bg-slate-950 border border-slate-800 text-slate-350 px-4 py-2 rounded-xl">Oracle Academy Certified Instructor</span>
            <span className="text-xs bg-slate-950 border border-slate-800 text-slate-350 px-4 py-2 rounded-xl">Red Hat certified Specialist Partner</span>
            <span className="text-xs bg-slate-950 border border-slate-800 text-slate-350 px-4 py-2 rounded-xl">CodePath Mentor Network</span>
          </div>
        </div>
      </section>

      {/* Footer / Connect Form */}
      <footer className="bg-slate-950 pt-20 pb-8 border-t border-slate-900 scroll-mt-12" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
            
            {/* Footer Left */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Shield className="w-4 h-4 text-slate-950" />
                </div>
                <span className="font-display font-bold text-lg text-white">H. M. Indrajith Bandara</span>
              </div>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Empowering international students and technical professionals with validated cybersecurity, infrastructure routing design, and multicloud integration.
              </p>
              
              <div className="space-y-2 pt-2 text-xs sm:text-sm font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Diyathalawa, Badulla District, Sri Lanka 🇱🇰</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href="mailto:indrajithbandarasl@gmail.com" className="hover:text-emerald-300">indrajithbandarasl@gmail.com</a>
                </div>
              </div>

              {/* Social Channels Row */}
              <div className="flex items-center gap-4 pt-4">
                <a href="https://www.linkedin.com/in/indrajithbandara" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-900 hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/20 rounded-xl flex items-center justify-center text-slate-450 hover:text-emerald-400 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://github.com/indrajithbandara" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-900 hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/20 rounded-xl flex items-center justify-center text-slate-450 hover:text-emerald-400 transition-colors">
                  <Github className="w-4 h-4" />
                </a>
                <a href="https://x.com/HeyIndrajith" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-900 hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/20 rounded-xl flex items-center justify-center text-slate-450 hover:text-emerald-400 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://youtube.com/@IndrajithBandara" target="_blank" rel="noreferrer" className="w-10 h-10 bg-slate-900 hover:bg-emerald-500/10 border border-slate-800 hover:border-emerald-500/20 rounded-xl flex items-center justify-center text-slate-450 hover:text-emerald-400 transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Footer Right - Elegant Quick Contact Anchor Card */}
            <div className="lg:col-span-7 bg-slate-900/20 border border-slate-850 p-6 sm:p-8 rounded-2xl flex flex-col justify-between" id="footer_contact_bento">
              <div className="space-y-4">
                <h3 className="font-display font-bold text-white text-lg">Send Technical Inquiry or Connect</h3>
                <p className="text-slate-450 text-xs sm:text-sm leading-relaxed">
                  Have a consulting project, teaching assignment, cloud configuration request, or looking to schedule a guest academy lecture? Drop an email query directly or send a message on LinkedIn.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-900 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">ASC/IT Advisor & Instructor Training</span>
                <a 
                  href="mailto:indrajithbandarasl@gmail.com"
                  className="bg-emerald-400 hover:bg-emerald-300 text-slate-950 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-colors flex items-center gap-1.5 w-full sm:w-auto justify-center"
                >
                  Send Direct Email
                  <Mail className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

          </div>

          {/* Copyright Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
            <span>© {new Date().getFullYear()} H. M. Indrajith Bandara. All rights reserved.</span>
            <div className="flex gap-4">
              <span>Verified via Credly Profile API</span>
              <span>Diyathalawa Laboratory Workspace</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
