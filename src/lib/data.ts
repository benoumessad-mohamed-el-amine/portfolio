export const portfolioData = {
  name: "Mohamed El Amine Benoumessad",
  title: "AI Engineer — Applied AI in Security Engineering",
  email: "benoumessadmohamedelamine@gmail.com",
  phone: "+213 775 056 465",
  location: "Boumerdès, Algeria",
  socials: {
    linkedin: "benoumessad-mohamed-el-amine-6a3285302",
    github: "benoumessad-mohamed-el-amine",
  },
  about: [
    "AI engineer building agentic and machine-learning systems, with a focus on LLM agents, multi-agent pipelines and anomaly detection.",
    "Background in security engineering, which I apply to making AI systems reliable and safe to deploy. Open to relocation within Europe.",
  ],
  education: [
    {
      degree: "Master's in Applied Artificial Intelligence",
      institution: "M'Hamed Bougara University of Boumerdès (UMBB)",
      duration: "2026 – Present",
    },
    {
      degree: "Bachelor's in Computer Science (Information Systems)",
      institution: "M'Hamed Bougara University of Boumerdès (UMBB)",
      duration: "2023 – 2026",
    },
  ],
  experience: [
    {
      role: "Cybersecurity & AI Engineering Intern",
      company: "Soficlef",
      location: "Algeria",
      period: "Jan 2026 – Jun 2026",
      points: [
        "Designed and deployed Sentinel Flow — a dual-engine NIDS combining a 4-tier signature rule set with a Scikit-learn anomaly detection pipeline trained on live packet telemetry.",
        "Built a hardened Django backend to ingest, parse and inspect network packet streams with low latency.",
      ],
    },
    {
      role: "Server Infrastructure Security Audit Intern",
      company: "Société Badis",
      location: "Algeria",
      period: "Aug 2026 – Sep 2026",
      points: [
        "Audited production servers against CIS benchmarks, identifying 32 misconfigurations (5 high severity).",
        "Wrote remediation playbooks to standardize security posture across infrastructure.",
      ],
    },
    {
      role: "Cybersecurity Department Lead & Instructor",
      company: "DevUp Scientific Club, UMBB",
      location: "Boumerdès, Algeria",
      period: "2025 – Present",
      points: [
        "Lead the cybersecurity department; designed the syllabus and ran 10+ hands-on workshops on threat mitigation for 23 active members.",
      ],
    },
  ],
  skillCategories: [
    {
      title: "AI & Agentic Systems",
      skills: [
        "LangGraph",
        "LangChain",
        "Ollama",
        "MCP",
        "Scikit-learn",
        "PyTorch",
        "TensorFlow",
        "NLP",
        "Anomaly Detection",
      ],
    },
    {
      title: "Engineering",
      skills: [
        "Python",
        "TypeScript",
        "JavaScript",
        "Bash",
        "C",
        "Django",
        "Flask",
        "Express",
        "REST APIs",
        "Docker",
        "Linux",
        "Git",
      ],
    },
    {
      title: "Security",
      skills: [
        "NIDS",
        "SOAR",
        "Wireshark",
        "Nmap",
        "Scapy",
        "Metasploit",
        "Pentesting",
        "Web Audit",
        "Network Audit",
        "CTF",
      ],
    },
  ],
  projects: [
    {
      title: "firewall-warden: Deterministic Firewall for AI Agent Tool Calls",
      description:
        "Offline firewall and MCP proxy that intercepts dangerous tool calls in multi-agent systems (LangGraph, CrewAI, AutoGen, OpenAI Agents SDK). Heuristic risk classification, homoglyph normalization and cross-call taint tracking — 100% recall/precision on a 298-sample, 25-family attack corpus with ~58µs verdicts.",
      tags: ["AI Security", "Node.js", "MCP", "Agentic Systems"],
      link: "https://github.com/benoumessad-mohamed-el-amine/firewall-warden",
    },
    {
      title: "NetSpector Pro: Offline PCAP & Network Log Triage",
      description:
        "Zero-dependency Python forensic triage engine with 12 automated detectors (C2 beaconing, credential sniffing, lateral movement, exfiltration, DGA/entropy, TCP state auditing), Kill Chain timelines and STIX 2.1 export.",
      tags: ["Network Forensics", "PCAP", "Python", "STIX"],
      link: "https://github.com/benoumessad-mohamed-el-amine/NetSpector-Pro",
    },
    {
      title: "Network Guardian: ML-Based IDS Dashboard",
      description:
        "Full-stack NIDS with live Scapy packet capture and a two-tier hierarchical Random Forest (anomaly detection, then port scan / SYN flood / DDoS / brute-force classifiers). Django REST backend with a React/TypeScript live dashboard.",
      tags: ["NIDS", "Scikit-learn", "Django", "React"],
      link: "https://github.com/benoumessad-mohamed-el-amine/network-guardian-dashboard",
    },
    {
      title: "SilentFracture: SOAR Platform",
      description:
        "Security orchestration, automation & response platform for centralized alert triage and automated containment, built in a 38-hour sprint at InnoByte 2.0 by a team of 4. Led backend implementation and system design.",
      tags: ["SOAR", "Security", "Python", "Automation"],
    },
    {
      title: "File Integrity Monitor (FIM)",
      description:
        "Linux host-based FIM combining real-time inotify hooks, auditd kernel events for user/process attribution and cryptographic hash baselines.",
      tags: ["Linux", "Bash", "auditd", "Host Security"],
      link: "https://github.com/benoumessad-mohamed-el-amine/file-monitoring-integrity-FIM-",
    },
    {
      title: "Product Intelligence System: Multi-Agent Market Analysis",
      description:
        "LangGraph/LangChain multi-agent pipeline that parses unstructured product PDFs to generate market viability and pricing models.",
      tags: ["LangGraph", "LangChain", "Multi-Agent", "AI"],
    },
  ],
  aiResearch: [
    {
      title: "Shellmates miniCTF (2025) — 3rd Place Overall",
      description:
        "Competed in the Shellmates miniCTF at ESI Algiers, placing 3rd overall across all challenge categories.",
      tags: ["CTF", "Security", "Competitive"],
    },
    {
      title: "InnoByte 2.0 — SecDevOps Hackathon Finalist",
      description:
        "Finalist at InnoByte 2.0 hackathon at ESTIN Béjaïa, competing in the SecDevOps track.",
      tags: ["Hackathon", "SecDevOps", "Finalist"],
    },
    {
      title: "Hackini 2.0 — Pentest CTF Competitor",
      description:
        "Competed in Hackini 2.0 pentest-focused CTF at ESI Algiers, applying offensive security skills in a competitive environment.",
      tags: ["CTF", "Pentesting", "Offensive Security"],
    },
  ],
  languages: [
    { name: "Arabic", level: "Native", percentage: 100 },
    {
      name: "English",
      level: "B2 – Upper Intermediate",
      percentage: 75,
    },
    {
      name: "French",
      level: "B2 – Upper Intermediate",
      percentage: 75,
    },
  ],
  philosophy:
    "Building AI systems that are not just capable, but trustworthy — Applying Zero Trust from the kernel up — avoiding opaque software I can't inspect under the hood.",
};
