(function () {
  "use strict";

  const BASE_URL = "https://same7mousa-cmyk.github.io/";
  const VALID_TRACKS = ["ai-governance", "digital-transformation", "pmo"];

  const SHARED = {
    emailPrimary: "sameh@samehinsights.com",
    emailSecondary: "same7mousa@gmail.com",
    linkedin: "https://www.linkedin.com/in/samehmoussa/",
    newsletter: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7531096907964702720",
    website: "https://samehinsights.com",
    certificates: "https://samehinsights.com/certificates",
    articlesHub: "https://samehinsights.com/articles",
    resourcesHub: "https://samehinsights.com/resources",
    github: "https://github.com/same7mousa-cmyk",
    playbook: "https://github.com/same7mousa-cmyk/executive-pmo-ai-governance-playbook"
  };

  const CONTENT = {
    en: {
      ui: {
        topbarName: "Sameh Moussa",
        topbarSub: "Interactive Multi-Track Executive CV · Companion to SamehInsights.com",
        navSprintsBtn: "Hire Me Remotely",
        langToggle: "العربية (AR)",
        printBtn: "Print ATS Resume / PDF",
        contactHeading: "Executive Links & Contact",
        websiteBtn: "SamehInsights.com (Primary Hub)",
        certificatesBtn: "Verify Certificates (/certificates)",
        linkedinBtn: "LinkedIn Profile",
        newsletterBtn: "The Gate Review (Newsletter)",
        certsVerifyLink: "Verify Credentials on SamehInsights.com/certificates",
        shareLabel: "Shareable Track Deep-Link",
        copyBtn: "Copy Track Link",
        copiedBtn: "Link Copied",
        pillarsHeading: "Core Capabilities & Frameworks",
        experienceHeading: "Executive Experience",
        certsHeading: "Certifications & Licensure",
        eduHeading: "Education & Thought Leadership",
        sprintsHeading: "Executive Sprints — Hire Me Remotely",
        sprintsLead: "Fixed-scope, 3–7 day remote consulting sprints and weekly fractional leadership for KSA, GCC, European, and US organizations.",
        sprintsCtaEmail: "Book a 15-Min Scoping Call (Email)",
        sprintsCtaLinkedin: "Message on LinkedIn",
        insightsHeading: "Track-Matched Insights on SamehInsights.com",
        showcaseHeading: "Open-Source Playbooks & GitHub Showcase",
        footerText: "Eng. Sameh Moussa · Interactive Multi-Track Executive CV & Application Dossier — Companion to SamehInsights.com",
        locationMeta: "Saudi Arabia (KSA) & GCC",
        expMeta: "20 Years Enterprise Experience",
        sceMeta: "SCE Registered Specialist (Valid Aug 2027)",
        tabLabels: {
          "ai-governance": { label: "TRACK 01", title: "AI Governance & Risk", sub: "NIST AI RMF · SDAIA · PDPL · Agentic AI" },
          "digital-transformation": { label: "TRACK 02", title: "Digital Transformation", sub: "CIO Advisory · TOM · TOGAF · Vision 2030" },
          "pmo": { label: "TRACK 03", title: "Strategic PMO / SMO", sub: "90M SAR Portfolio · Stage-Gates · SPM" }
        }
      },
      tracks: {
        "ai-governance": {
          eyebrow: "Executive Track 01 · AI Governance & Risk",
          role: "AI Governance & Risk Consultant",
          summary: "AI Governance & Risk Consultant with 20 years of GCC enterprise experience. Authored Saudi Irrigation Organization's (SIO) 5-pillar Digital & AI Governance Roadmap, enforcing NIST AI RMF Trustworthy AI controls, PDPL privacy checks, and Agentic AI guardrails across 12 departments. Governs a 90M SAR digital portfolio (1,800 IT users), saving 40+ admin hours monthly via Power BI scorecards.",
          kpis: [
            { value: "90M SAR", label: "Digital portfolio governed at SIO across 12 departments & 1,800 IT users" },
            { value: "5-Pillar", label: "12-month Digital & AI Governance Roadmap (NIST AI RMF & ISO 31000)" },
            { value: "+20%", label: "SAP S/4HANA utilization lift via governed Agentic AI & HITL workflows" },
            { value: "89.06%", label: "DGA Qiyas 2024 score (#24 / 235) & ISO/IEC 22301:2019 (Nov 2024)" }
          ],
          pillars: [
            {
              title: "AI Governance & Trustworthy AI",
              items: [
                "NIST AI RMF", "SDAIA AI Ethics Principles", "NDMO & PDPL Data Privacy",
                "Model Risk Management (MRM)", "ISO 31000 AI Risk Gating", "Decision Audit Trails",
                "Vendor AI Risk Assessment", "Explainability & Bias Management"
              ]
            },
            {
              title: "Agentic Oversight, Red Teaming & Stack",
              items: [
                "Agentic AI Oversight (HITL & Tool Limits)", "Prompt Injection Testing",
                "Hallucination & Groundedness Checks", "Model / Concept Drift & Data Hygiene",
                "NCA-ECC, DGA & EXPRO Compliance", "COBIT 5, ITIL 4, PMBOK, PRINCE2",
                "SAP S/4HANA AI Agent Governance", "Power BI, SQL, OpenText, Jira"
              ]
            }
          ],
          experience: [
            {
              company: "Saudi Irrigation Organization (SIO)",
              location: "Saudi Arabia (KSA)",
              role: "Strategic Planning & Cost Efficiency Consultant | Portfolio Strategy & Governance",
              dates: "Aug 2025 – Present",
              bullets: [
                "Directed Agentic AI workflows for SAP S/4HANA across 12 departments (1,800 IT users), enforcing HITL oversight, tool access limits, PDPL privacy checks, prompt injection testing, and hallucination/groundedness thresholds to raise utilization 20%.",
                "Authored SIO's 12-month, 5-pillar Digital & AI Governance Roadmap embedding NIST AI RMF controls (explainability, bias management, resilience), ISO 31000 gating, model/concept drift & data hygiene checks, and vendor AI criteria (2 controls in pilot review).",
                "Evaluated 8 IT and AI portfolio proposals against SDAIA, PDPL, NDMO, DGA, and EXPRO compliance gates, flagging 3 for remediation, pausing 4 pending clearances, and driving 1 full redesign.",
                "Standardized Balanced Scorecard and KPI/KRI/OKR governance across 50+ policy and SOP indicators (PMBOK, COBIT 5), cutting monthly Steering Committee reporting prep from 5 to 2 working days."
              ]
            },
            {
              company: "Saudi Irrigation Organization (SIO)",
              location: "Saudi Arabia (KSA)",
              role: "IT-PMO Consultant",
              dates: "Aug 2024 – Jul 2025",
              bullets: [
                "Governed a 90M SAR digital portfolio (157 IT projects in 2024, up from 61 in 2023) for 1,800 IT users and 90+ IT staff through supportive and directive oversight protocols and stage-gates.",
                "Replaced manual weekly Excel rollups (Oct 2024 AS-IS: 13% PM tool maturity, 31% document control) with Power BI executive scorecards, saving 40+ administrative hours monthly.",
                "Prioritized the 16M SAR FY2025 cybersecurity budget scope (8 branches, 875 devices, 198 servers, 2 data centers), securing full Executive Committee approval.",
                "Delivered audit-ready reporting supporting SIO's ISO/IEC 22301:2019 certification (Nov 2024) and DGA Qiyas 2024 score (89.06%, #24 of 235 entities), and automated SQL RAID tracking."
              ]
            },
            {
              company: "ROSMIMAN",
              location: "EMEA Region",
              role: "EMEA Region Digital Transformation Consultant",
              dates: "Mar 2023 – Jul 2024",
              bullets: [
                "Built enterprise digital transformation roadmaps cutting rollout cycles by 30% (10 to 7 weeks) under responsible technology governance.",
                "Directed a multi-site Lean ERP transformation cutting annual operating overhead by 40% (1.5M to 900K SAR) and lead times by 20% (10 to 8 days)."
              ]
            },
            {
              company: "ESG",
              location: "MEA Region",
              role: "MEA Region Senior IT Projects Manager",
              dates: "May 2018 – Feb 2023",
              bullets: [
                "Grew digital channel revenue by 25% in 12 months ($1.2M to $1.5M) by leading CRM and e-commerce integration projects.",
                "Cut annual workflow production costs by 15% ($1.0M to $850K) using predictive automation models and sustained a 35% velocity gain (20 to 27 story points per team) across 4 Scrum teams (27 professionals) using Jira."
              ]
            },
            {
              company: "SALEHIYA HEALTHCARE",
              location: "Saudi Arabia (KSA)",
              role: "KSA Strategic IT PMO Lead (Olympus/PACS)",
              dates: "Feb 2010 – Mar 2018",
              bullets: [
                "Led enterprise PMO governance across 18 tier-1 hospital accounts (32 HIS/PACS projects across 122 operating rooms), enforcing ITIL-based SLAs and unified risk baselines.",
                "Cut commissioning defects by 22% under TUV standards and coached 5 engineers to PMP and ACMP certifications."
              ]
            }
          ],
          insights: [
            {
              tag: "SamehInsights.com · Article",
              title: "Replacing your strategy and analytics teams with AI will wreck your decision-making.",
              desc: "Why Human-in-the-Loop (HITL) governance and executive judgment remain essential when deploying AI.",
              url: "https://samehinsights.com/articles/ai-and-strategy-judgment",
              cta: "Read Article"
            },
            {
              tag: "SamehInsights.com · Article",
              title: "The 'Godfather of AI' Warns: 6 Shocking Truths About Our Future",
              desc: "Strategic risk, safety guardrails, and executive accountability takeaways for enterprise AI leaders.",
              url: "https://samehinsights.com/articles/the-ai-warning",
              cta: "Read Article"
            },
            {
              tag: "SamehInsights.com · Credentials",
              title: "Verified Credentials & Certificates Showcase",
              desc: "View verified PMP, PRINCE2, ITIL 4 Leader, COBIT 5, KPIP, OKR, CPHIMS, and SCE credentials.",
              url: "https://samehinsights.com/certificates",
              cta: "Verify Certificates"
            }
          ]
        },
        "digital-transformation": {
          eyebrow: "Executive Track 02 · Digital Transformation & Strategy",
          role: "Digital Transformation & Portfolio Strategy Consultant",
          summary: "PMP and PRINCE2-certified Digital Transformation & Portfolio Strategy Consultant with 20 years of GCC experience in CIO advisory, Project Portfolio Management (PPM), Target Operating Model (TOM) design, and Vision 2030 execution. Governs a 90M SAR portfolio at SIO, cutting cloud archiving costs 30% and saving 40+ admin hours monthly via Power BI while supporting DGA Qiyas 2024 (89.06%, #24 of 235).",
          kpis: [
            { value: "90M SAR", label: "Digital core portfolio governed across 157 IT projects in 2024 (up from 61)" },
            { value: "-30%", label: "Cloud archiving cost savings (137-day, 100K-doc OpenText SAP migration)" },
            { value: "40% / 30%", label: "Lean ERP overhead cut (1.5M to 900K SAR) & rollout cycles (10 to 7 wks)" },
            { value: "+25% / -15%", label: "ESG digital revenue ($1.2M to $1.5M) & workflow cost reduction ($1.0M to $850K)" }
          ],
          pillars: [
            {
              title: "Portfolio Strategy, TOM & Process Architecture",
              items: [
                "CIO Advisory & Digital Roadmapping", "Target Operating Model (TOM) Design",
                "70-20-10 Portfolio Balancing", "Multi-Criteria Scoring & Benefits Realization",
                "Vision 2030 & VRP Execution", "Business Process Reengineering (BPR) & APQC",
                "CX Journey Mapping", "Lean Six Sigma & Lean ERP"
              ]
            },
            {
              title: "Architecture, Cloud, Compliance & Stack",
              items: [
                "TOGAF Enterprise Architecture", "DGA (NORA/SEAM/Qiyas), NCA-ECC, EXPRO, SDAIA",
                "Cloud Strategy & Data Sovereignty (Azure, AWS)", "Data Governance & Quality Standards",
                "ADKAR & ACMP Change Management", "Forward Deployed Engineering (FDE) & RPA",
                "SAP S/4HANA & OpenText Extended ECM", "Power BI, SQL, Jira Align, Smartsheet"
              ]
            }
          ],
          experience: [
            {
              company: "Saudi Irrigation Organization (SIO)",
              location: "Saudi Arabia (KSA)",
              role: "Strategic Planning & Cost Efficiency Consultant | Portfolio Strategy & Governance",
              dates: "Aug 2025 – Present",
              bullets: [
                "Applied weighted multi-criteria scoring and 70-20-10 portfolio balancing to evaluate 8 digital and IT proposals against SDAIA, DGA, and EXPRO gates, flagging 3, pausing 4, and driving 1 full redesign.",
                "Governed enterprise SAP S/4HANA adoption across 12 departments (1,800 IT users) via Forward Deployed Engineering (FDE), AI agent workflows, CX journey mapping, and ADKAR change plans, raising utilization by 20%.",
                "Designed a Target Operating Model (TOM) and APQC / BPR process architecture cascading Vision 2030 / VRP mandates into unit KPIs/OKRs, cutting monthly Steering Committee reporting prep from 5 to 2 working days across 12 units.",
                "Established upstream Data Governance and data quality protocols alongside benefits realization tracking across 50+ policy and SOP indicators (PMBOK, COBIT 5), driving a 45% budget efficiency increase and 15% decision latency reduction."
              ]
            },
            {
              company: "Saudi Irrigation Organization (SIO)",
              location: "Saudi Arabia (KSA)",
              role: "IT-PMO Consultant",
              dates: "Aug 2024 – Jul 2025",
              bullets: [
                "Directed TOGAF architecture alignment and cloud migration strategy for a 90M SAR digital core portfolio (157 IT projects in 2024, up from 61 in 2023), running resource capacity planning across 90+ IT staff and 70+ delivery professionals.",
                "Governed the 137-day migration (Sep 2024 – Mar 2025) of 100,000 documents onto OpenText Extended ECM for SAP, negotiating DGA data sovereignty SLAs that cut cloud archiving costs by 30%.",
                "Replaced manual weekly Excel rollups (Oct 2024 AS-IS: 13% PM tool maturity, 60% project selection) with Power BI scorecards, saving 40+ admin hours monthly and supporting DGA Qiyas 2024 (89.06%, #24 of 235) and ISO/IEC 22301:2019 (Nov 2024).",
                "Prioritized the 16M SAR FY2025 cybersecurity budget scope (8 branches, 875 devices, 198 servers, 2 data centers), securing full Executive Committee approval."
              ]
            },
            {
              company: "ROSMIMAN",
              location: "EMEA Region",
              role: "EMEA Region Digital Transformation Consultant",
              dates: "Mar 2023 – Jul 2024",
              bullets: [
                "Defined future-state operating models, BPR workflows, and digital roadmaps cutting enterprise rollout cycles by 30% (10 to 7 weeks) while advancing capability maturity by 3 levels and securing 95% user adoption via OCM.",
                "Executed a multi-site Lean Six Sigma and Lean ERP transformation cutting annual operating overhead by 40% (1.5M to 900K SAR) and process lead times by 20% (10 to 8 days)."
              ]
            },
            {
              company: "ESG",
              location: "MEA Region",
              role: "MEA Region Senior IT Projects Manager",
              dates: "May 2018 – Feb 2023",
              bullets: [
                "Grew digital revenue by 25% in 12 months ($1.2M to $1.5M) via CRM, CX journey redesign, and e-commerce integrations, and cut production overhead by 15% ($1.0M to $850K) using RPA and predictive automation.",
                "Delivered 220+ executive dashboards to 2,200 end users and sustained a 35% sprint velocity gain (20 to 27 story points per team) across 4 Scrum teams (27 professionals) in 6 locations using SAFe, Jira, and Confluence."
              ]
            },
            {
              company: "SALEHIYA HEALTHCARE",
              location: "Saudi Arabia (KSA)",
              role: "KSA Strategic IT PMO Lead (Olympus/PACS)",
              dates: "Feb 2010 – Mar 2018",
              bullets: [
                "Directed enterprise digital portfolio delivery across 18 tier-1 hospital accounts (including King Faisal Specialist Hospital and Royal Commission Medical Center), architecting 32 HIS/PACS projects across 122 operating rooms.",
                "Governed technical commissioning under TUV standards, cutting defects by 22%, coached 5 engineers to PMP and ACMP certifications, and earned a PM Recommendation from the Royal Commission at Yanbu (RCMC)."
              ]
            }
          ],
          insights: [
            {
              tag: "SamehInsights.com · Article",
              title: "Value Engineering: The Strategic Blueprint for Vision 2030",
              desc: "Connecting strategic efficiency, capital discipline, and Vision 2030 transformation outcomes.",
              url: "https://samehinsights.com/articles/strategic-efficiency",
              cta: "Read Article"
            },
            {
              tag: "SamehInsights.com · Article",
              title: "The Strategic Guide to Leading Multi-Generational Teams",
              desc: "Change leadership and organizational alignment across diverse enterprise delivery teams.",
              url: "https://samehinsights.com/articles/modern-leadership",
              cta: "Read Article"
            },
            {
              tag: "SamehInsights.com · Resource",
              title: "Operational Excellence: The Ultimate Strategy for Efficiency and Quality",
              desc: "Executive resource on process architecture, lean delivery, and sustainable quality.",
              url: "https://samehinsights.com/resources/operational-excellence",
              cta: "Open Resource"
            }
          ]
        },
        "pmo": {
          eyebrow: "Executive Track 03 · Strategic PMO / SMO Leadership",
          role: "Head of PMO | SMO & IT PMO Leader",
          summary: "PMP and PRINCE2-certified PMO, SMO, and IT PMO leader with 20 years of GCC experience in Strategic Portfolio Management (SPM), TOM design, and Vision 2030 execution. Governs a 90M SAR portfolio across 12 departments at SIO under supportive and directive governance gates, saving 40+ admin hours monthly via Power BI scorecards. Brings 8 years of enterprise PMO leadership across 18 tier-1 Saudi hospital accounts.",
          kpis: [
            { value: "90M SAR", label: "Digital portfolio governed across 157 projects (up from 61) & 12 units" },
            { value: "40+ hrs/mo", label: "Saved via Power BI scorecards replacing manual Excel rollups" },
            { value: "5 -> 2 Days", label: "Monthly Steering Committee prep reduction across 50+ policy/SOP KPIs" },
            { value: "18 Hospitals", label: "32 HIS/PACS projects across 122 ORs with -22% commissioning defects" }
          ],
          pillars: [
            {
              title: "PMO, SMO & Strategic Portfolio Management",
              items: [
                "Strategic Portfolio Management (SPM)", "Supportive & Directive PMO Governance",
                "PMO Value Ring & PMMM Maturity", "Portfolio Intake & Stage-Gate Reviews",
                "Resource Capacity Planning (160+ Staff)", "Budget & Cost Control",
                "Benefits Realization & Chartering", "Executive Steering Committee Reporting"
              ]
            },
            {
              title: "Delivery Methodologies & Digital PMO Stack",
              items: [
                "PMBOK, PRINCE2 & SAFe (Agile/Hybrid/Scrum)", "ITIL 4 Leader & COBIT 5 Governance",
                "Balanced Scorecard (KPI/KRI/OKR) & RAID", "ADKAR & ACMP Change Management",
                "EXPRO, DGA, SDAIA & ISO/IEC 22301:2019", "Power BI & SQL Operational Extraction",
                "Jira, Jira Align & Confluence", "MS Project & Smartsheet"
              ]
            }
          ],
          experience: [
            {
              company: "Saudi Irrigation Organization (SIO)",
              location: "Saudi Arabia (KSA)",
              role: "Strategic Planning & Cost Efficiency Consultant | Portfolio Strategy & Governance",
              dates: "Aug 2025 – Present",
              bullets: [
                "Evaluated 8 IT and digital portfolio proposals against SDAIA, DGA, and EXPRO compliance gates, flagging 3 for remediation, pausing 4 pending clearances, and driving 1 full redesign.",
                "Standardized Balanced Scorecard and KPI/KRI/OKR governance across 50+ policy and SOP indicators (PMBOK, COBIT 5), cutting monthly Steering Committee reporting prep from 5 to 2 working days across 12 departments.",
                "Replaced ad-hoc departmental budgeting and tracking with supportive and directive stage-gate ownership models and ADKAR change transitions across 12 organizational units.",
                "Designed executive portfolio governance charters and benefits realization tracking, linking unit-level deliverables to Vision 2030 targets for Steering Committee sign-off."
              ]
            },
            {
              company: "Saudi Irrigation Organization (SIO)",
              location: "Saudi Arabia (KSA)",
              role: "IT-PMO Consultant",
              dates: "Aug 2024 – Jul 2025",
              bullets: [
                "Governed a 90M SAR digital portfolio (157 IT projects in 2024, up from 61 in 2023) for 1,800 IT users, running formal resource capacity planning across 90+ IT staff and 70+ delivery professionals.",
                "Replaced manual weekly Excel rollups (Oct 2024 AS-IS PMMM baseline: 13% PM tool maturity, 31% document control, 38% lifecycle) with Power BI scorecards, saving 40+ admin hours monthly.",
                "Prioritized the 16M SAR FY2025 cybersecurity budget scope (8 branches, 875 devices, 198 servers, 2 data centers), securing full Executive Committee approval.",
                "Delivered audit-ready reporting supporting SIO's ISO/IEC 22301:2019 certification (Nov 2024) and DGA Qiyas 2024 score (89.06%, #24 of 235 entities), while governing a 137-day, 100,000-document OpenText migration and automated SQL RAID tracking."
              ]
            },
            {
              company: "ROSMIMAN",
              location: "EMEA Region",
              role: "EMEA Region Digital Transformation Consultant",
              dates: "Mar 2023 – Jul 2024",
              bullets: [
                "Built enterprise digital transformation roadmaps and PMO Value Ring execution frameworks cutting rollout cycles by 30% (10 to 7 weeks).",
                "Directed a multi-site Lean ERP transformation cutting annual operating overhead by 40% (1.5M to 900K SAR) and lead times by 20% (10 to 8 days)."
              ]
            },
            {
              company: "ESG",
              location: "MEA Region",
              role: "MEA Region Senior IT Projects Manager",
              dates: "May 2018 – Feb 2023",
              bullets: [
                "Grew digital channel revenue by 25% in 12 months ($1.2M to $1.5M) via CRM and e-commerce integrations, and cut production overhead by 15% ($1.0M to $850K) using predictive automation.",
                "Delivered 220+ executive reports and dashboards to 2,200 end users, administering MS Project, Smartsheet, and Confluence reporting standards.",
                "Sustained a 35% sprint velocity gain (20 to 27 story points per team) across 4 Scrum teams (27 professionals) in 6 remote locations using SAFe, Jira, and Jira Align."
              ]
            },
            {
              company: "SALEHIYA HEALTHCARE",
              location: "Saudi Arabia (KSA)",
              role: "KSA Strategic IT PMO Lead (Olympus/PACS)",
              dates: "Feb 2010 – Mar 2018",
              bullets: [
                "Led enterprise PMO governance across 18 tier-1 hospital accounts (32 HIS/PACS projects across 122 operating rooms), setting unified risk baselines and enforcing ITIL-based SLAs.",
                "Cut commissioning defects by 22% under TUV standards, coached 5 engineers to PMP and ACMP certifications, and earned a Project Management Recommendation from the Royal Commission at Yanbu (RCMC)."
              ]
            }
          ],
          insights: [
            {
              tag: "SamehInsights.com · Article",
              title: "If your executive dashboard starts in a spreadsheet, it is already late.",
              desc: "Replacing manual weekly Excel rollups with automated Power BI portfolio scorecards.",
              url: "https://samehinsights.com/articles/from-excel-rollups-to-executive-scorecards",
              cta: "Read Article"
            },
            {
              tag: "SamehInsights.com · Article",
              title: "The biggest lie in consulting is that governance slows work down.",
              desc: "Why supportive and directive PMO stage-gates accelerate predictable execution.",
              url: "https://samehinsights.com/articles/governance-does-not-slow-work",
              cta: "Read Article"
            },
            {
              tag: "SamehInsights.com · Article",
              title: "Most portfolio problems are visible months before the status report says so.",
              desc: "Spotting leading portfolio risk signals early instead of relying on lagging RAG status.",
              url: "https://samehinsights.com/articles/why-pmos-fail-at-reporting-not-at-delivery",
              cta: "Read Article"
            }
          ]
        }
      },
      certifications: [
        { name: "PMP – Project Management Professional", issuer: "PMI" },
        { name: "PRINCE2 Foundation – Project Management", issuer: "PeopleCert / AXELOS" },
        { name: "Certified PMO Professional", issuer: "IABFM" },
        { name: "ITIL 4 Leader – Digital and IT Strategy", issuer: "PeopleCert / AXELOS" },
        { name: "COBIT 5 Foundation – IT Governance", issuer: "ISACA / COBIT" },
        { name: "KPI Professional (KPIP)", issuer: "The KPI Institute" },
        { name: "Certified OKR Professional", issuer: "The KPI Institute" },
        { name: "ACMP – Change Management (Coach Level Experience)", issuer: "ACMP" },
        { name: "CPHIMS – Healthcare Information & Management Systems", issuer: "HIMSS" },
        { name: "Saudi Council of Engineers (SCE) – Registered CIS Specialist", issuer: "SCE · Valid through Aug 2027" }
      ],
      education: [
        { title: "Mini MBA, Business Administration & Operations", sub: "London Institute of Business & Technology" },
        { title: "Master of Science (M.Sc.) in Neural Networks", sub: "Mansoura University" },
        { title: "Bachelor of Applied Science (B.Sc.), Systems Analysis & Design", sub: "Mansoura University" }
      ],
      endorsements: [
        {
          title: "Publisher of 'The Gate Review' — Executive LinkedIn Newsletter on Governance, PMO & Transformation",
          sub: "Subscribe on LinkedIn",
          url: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7531096907964702720"
        },
        {
          title: "Publication: \"The Algorithmic PMO: Stop Looking in the Rearview Mirror\"",
          sub: "Institute of Project Management (IPM)",
          url: "https://instituteprojectmanagement.com/blog/the-algorithmic-pmo/"
        },
        {
          title: "Executive Guidance: Agentic AI Governance (SDAIA & NCA alignment)",
          sub: "LinkedIn & samehinsights.com",
          url: "https://samehinsights.com/articles"
        },
        { title: "\"Role Model\" Performance Endorsement", sub: "Salehiya Medical" },
        { title: "Project Management Recommendation", sub: "Royal Commission at Yanbu (RCMC)" }
      ],
      showcase: [
        {
          title: "AI Governance Readiness & Risk Matrix",
          desc: "6 governance pillars, 4-tier AI risk classification, 5-level maturity model & risk register CSV.",
          url: SHARED.playbook + "/blob/main/frameworks/01-ai-governance-readiness-matrix.md",
          cta: "Open Framework"
        },
        {
          title: "Strategic PMO Stage-Gate Charter",
          desc: "Gate 0–4 portfolio lifecycle, objective RAG escalation rules & Steering Committee agenda.",
          url: SHARED.playbook + "/blob/main/frameworks/02-strategic-pmo-stage-gate-charter.md",
          cta: "Open Framework"
        },
        {
          title: "Digital Transformation TOM & OKR Scorecard",
          desc: "6-dimension TOM design, 90/180/365-day execution waves & outcome-driven OKR CSV.",
          url: SHARED.playbook + "/blob/main/frameworks/03-digital-transformation-tom-okr-scorecard.md",
          cta: "Open Framework"
        }
      ],
      sprints: [
        {
          duration: "5–7 Days · Fixed Scope",
          price: "$1,250 – $2,500",
          title: "Executive Power BI & Portfolio Scorecard Sprint",
          desc: "Replace manual weekly Excel rollups with an automated C-suite KPI/OKR Power BI executive dashboard.",
          deliverables: [
            "Executive KPI / OKR data model & DAX scorecard architecture",
            "Automated RAG & Steering Committee reporting pack (cuts prep from 5 to 2 days)",
            "Handover walkthrough + documentation for internal analysts"
          ],
          cta: "Request Power BI Sprint",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20Executive%20Power%20BI%20Scorecard"
        },
        {
          duration: "5 Days · Fixed Scope",
          price: "$1,500 – $3,000",
          title: "AI Governance & SDAIA / PDPL / NIST AI RMF Readiness Audit",
          desc: "Rapid governance assessment and practical guardrails for enterprises adopting GenAI, Copilots, or Agentic AI.",
          deliverables: [
            "AI Risk Register mapped to NIST AI RMF, SDAIA, PDPL & ISO 31000",
            "Human-in-the-Loop (HITL) & Agentic AI policy guardrails pack",
            "90-day prioritized executive compliance & remediation roadmap"
          ],
          cta: "Request AI Governance Audit",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20AI%20Governance%20Readiness%20Audit"
        },
        {
          duration: "7-Day Rescue or Weekly Retainer",
          price: "$1,200 – $2,000 / wk",
          title: "Fractional PMO Director / Stage-Gate Rescue Sprint",
          desc: "Senior remote PMO governance leadership (5–10 hrs/week) or 1-week portfolio recovery for slipping initiatives.",
          deliverables: [
            "Supportive/Directive Stage-Gate Charter & RAID escalation matrix",
            "Portfolio health diagnostic & capacity rebalancing plan",
            "Board-ready Steering Committee executive decision deck"
          ],
          cta: "Book Fractional PMO",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20Fractional%20PMO%20Director"
        },
        {
          duration: "3–5 Days · Per Proposal",
          price: "$1,000 – $2,500",
          title: "KSA Vision 2030 / DGA Qiyas / Healthcare IT RFP Bid Advisory",
          desc: "Executive review, compliance gating, and value engineering for tech vendors bidding on Saudi public/healthcare tenders.",
          deliverables: [
            "Technical proposal red-team review against DGA, EXPRO, NCA & SDAIA gates",
            "Delivery governance, SLA & ADKAR change-management sections",
            "Executive summary & value-realization positioning for tender scoring"
          ],
          cta: "Request RFP Advisory",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20KSA%20RFP%20%26%20Bid%20Advisory"
        }
      ]
    },

    ar: {
      ui: {
        topbarName: "سامح موسى",
        topbarSub: "سيرة ذاتية تنفيذية متعددة المسارات · مرافق لمنصة SamehInsights.com",
        navSprintsBtn: "خدمات تنفيذية عن بُعد",
        langToggle: "English (EN)",
        printBtn: "طباعة السيرة الذاتية (PDF / ATS)",
        contactHeading: "الروابط التنفيذية والتواصل",
        websiteBtn: "SamehInsights.com (المنصة الرئيسية)",
        certificatesBtn: "التحقق من الشهادات (/certificates)",
        linkedinBtn: "ملف LinkedIn",
        newsletterBtn: "النشرة البريدية: The Gate Review",
        certsVerifyLink: "عرض وتوثيق الشهادات عبر SamehInsights.com/certificates",
        shareLabel: "رابط مباشر قابل للمشاركة للمسار الحالي",
        copyBtn: "نسخ رابط المسار",
        copiedBtn: "تم نسخ الرابط",
        pillarsHeading: "القدرات الأساسية وأطر العمل",
        experienceHeading: "الخبرات التنفيذية",
        certsHeading: "الشهادات المهنية والاعتمادات",
        eduHeading: "التعليم والقيادة الفكرية",
        sprintsHeading: "خدمات تنفيذية سريعة عن بُعد (Executive Sprints)",
        sprintsLead: "باقات استشارية محددة النطاق والتسليم خلال ٣ إلى ٧ أيام أو قيادة PMO جزئية أسبوعية عن بُعد للشركات في السعودية والخليج وأوروبا وأمريكا.",
        sprintsCtaEmail: "احجز مكالمة تحديد نطاق (15 دقيقة)",
        sprintsCtaLinkedin: "تواصل مباشرة عبر LinkedIn",
        insightsHeading: "مقالات ورؤى منشورة على SamehInsights.com",
        showcaseHeading: "أطر العمل التنفيذية ومستودعات GitHub",
        footerText: "م. سامح موسى · سيرة ذاتية تنفيذية متعددة المسارات — مرافق لمنصة SamehInsights.com",
        locationMeta: "المملكة العربية السعودية ودول الخليج",
        expMeta: "٢٠ عاماً من الخبرة المؤسسية",
        sceMeta: "مسجل في الهيئة السعودية للمهندسين (ساري حتى أغسطس ٢٠٢٧)",
        tabLabels: {
          "ai-governance": { label: "المسار ٠١", title: "حوكمة الذكاء الاصطناعي والمخاطر", sub: "NIST AI RMF · سدايا · PDPL · الوكلاء الذكيون" },
          "digital-transformation": { label: "المسار ٠٢", title: "التحول الرقمي واستراتيجية المحافظ", sub: "استشارات CIO · TOM · TOGAF · رؤية ٢٠٣٠" },
          "pmo": { label: "المسار ٠٣", title: "مكتب إدارة المشاريع الاستراتيجي", sub: "محفظة ٩٠ مليون ريال · بوابات المراحل · SPM" }
        }
      },
      tracks: {
        "ai-governance": {
          eyebrow: "المسار التنفيذي الأول · حوكمة الذكاء الاصطناعي والمخاطر",
          role: "مستشار حوكمة الذكاء الاصطناعي وإدارة المخاطر",
          summary: "مستشار حوكمة الذكاء الاصطناعي والمخاطر بخبرة مؤسسية تمتد ٢٠ عاماً في دول الخليج. أعد خارطة طريق الحوكمة الرقمية والذكاء الاصطناعي ذات الركائز الخمس في المؤسسة العامة للري (SIO)، مع تطبيق ضوابط NIST AI RMF ونظام حماية البيانات الشخصية (PDPL) وحوكمة الوكلاء الذكيين عبر ١٢ إدارة، وإدارة محفظة رقمية بقيمة ٩٠ مليون ريال (١,٨٠٠ مستخدم) وتوفير أكثر من ٤٠ ساعة إدارية شهرياً عبر لوحات Power BI.",
          kpis: [
            { value: "90M SAR", label: "قيمة المحفظة الرقمية في المؤسسة العامة للري عبر ١٢ إدارة و١,٨٠٠ مستخدم" },
            { value: "5 ركائز", label: "خارطة طريق الحوكمة الرقمية والذكاء الاصطناعي (NIST AI RMF وISO 31000)" },
            { value: "+20%", label: "زيادة استخدام SAP S/4HANA عبر تدفقات Agentic AI وإشراف بشري HITL" },
            { value: "89.06%", label: "نتيجة قياس التحول الرقمي ٢٠٢٤ (المركز ٢٤ من ٢٣٥) وشهادة ISO/IEC 22301:2019" }
          ],
          pillars: [
            {
              title: "حوكمة الذكاء الاصطناعي والأنظمة الموثوقة",
              items: [
                "إطار NIST AI RMF", "مبادئ أخلاقيات الذكاء الاصطناعي (سدايا)", "الخصوصية وحوكمة البيانات (NDMO & PDPL)",
                "إدارة مخاطر النماذج (MRM)", "بوابات المخاطر وفق ISO 31000", "سجلات تدقيق القرارات",
                "تقييم مخاطر موردي الذكاء الاصطناعي", "الشفافية وإدارة التحيز"
              ]
            },
            {
              title: "إشراف الوكلاء الذكيين والاختبارات والمنصات",
              items: [
                "حوكمة Agentic AI والرقابة البشرية (HITL)", "اختبارات حقن الأوامر (Prompt Injection)",
                "قياس الهلوسة وموثوقية الاسترجاع", "رصد انحراف النماذج وجودة البيانات",
                "الامتثال لضوابط NCA-ECC وDGA وEXPRO", "COBIT 5 وITIL 4 وPMBOK وPRINCE2",
                "حوكمة وكلاء SAP S/4HANA", "Power BI وSQL وOpenText وJira"
              ]
            }
          ],
          experience: [
            {
              company: "المؤسسة العامة للري (SIO)",
              location: "المملكة العربية السعودية",
              role: "مستشار التخطيط الاستراتيجي وكفاءة الإنفاق | استراتيجية المحافظ والحوكمة",
              dates: "أغسطس ٢٠٢٥ – الحاضر",
              bullets: [
                "قيادة تدفقات Agentic AI لنظام SAP S/4HANA عبر ١٢ إدارة (١,٨٠٠ مستخدم)، مع فرض الرقابة البشرية (HITL)، وحدود وصول الأدوات، وفحوصات PDPL، واختبارات Prompt Injection ومعدلات الهلوسة مما رفع الاستخدام بنسبة ٢٠٪.",
                "إعداد خارطة طريق الحوكمة الرقمية والذكاء الاصطناعي (١٢ شهراً / ٥ ركائز) المدمجة بضوابط NIST AI RMF وبوابات ISO 31000 وفحص انحراف النماذج ومعايير موردي الذكاء الاصطناعي (ضابطان قيد المراجعة التجريبية).",
                "تقييم ٨ مقترحات تقنية وذكاء اصطناعي أمام بوابات سدايا وPDPL وNDMO وDGA وEXPRO (رصد ٣ للمعالجة، تعليق ٤ بانتظار الموافقات، وإعادة تصميم شاملة لمقترح واحد).",
                "توحيد بطاقات الأداء المتوازن ومؤشرات KPI/KRI/OKR عبر أكثر من ٥٠ مؤشر سياسات وإجراءات (PMBOK, COBIT 5)، وتقليص إعداد تقارير اللجنة التوجيهية الشهرية من ٥ إلى يومي عمل."
              ]
            },
            {
              company: "المؤسسة العامة للري (SIO)",
              location: "المملكة العربية السعودية",
              role: "مستشار مكتب إدارة مشاريع تقنية المعلومات (IT-PMO)",
              dates: "أغسطس ٢٠٢٤ – يوليو ٢٠٢٥",
              bullets: [
                "حوكمة محفظة رقمية بقيمة ٩٠ مليون ريال (١٥٧ مشروعاً في ٢٠٢٤ مقارنة بـ ٦١ في ٢٠٢٣) لخدمة ١,٨٠٠ مستخدم وأكثر من ٩٠ موظف تقنية عبر بوابات حوكمة داعمة وموجهة.",
                "استبدال تقارير Excel الأسبوعية اليدوية (نضج أدوات ١٣٪ وضبط وثائق ٣١٪ في أكتوبر ٢٠٢٤) بلوحات Power BI تنفيذية، مما وفر أكثر من ٤٠ ساعة إدارية شهرياً.",
                "ترتيب أولويات ميزانية الأمن السيبراني للعام المالي ٢٠٢٥ بقيمة ١٦ مليون ريال (٨ فروع، ٨٧٥ جهازاً، ١٩٨ خادماً، مركزا بيانات) والحصول على موافقة اللجنة التنفيذية.",
                "تقديم تقارير جاهزة للتدقيق دعمت شهادة ISO/IEC 22301:2019 (نوفمبر ٢٠٢٤) ونتيجة قياس DGA ٢٠٢٤ (٨٩.٠٦٪، المركز ٢٤ من ٢٣٥ جهة) وأتمتة سجلات RAID عبر SQL."
              ]
            },
            {
              company: "ROSMIMAN",
              location: "منطقة أوروبا والشرق الأوسط وأفريقيا (EMEA)",
              role: "مستشار التحول الرقمي الإقليمي",
              dates: "مارس ٢٠٢٣ – يوليو ٢٠٢٤",
              bullets: [
                "بناء خرائط طريق التحول الرقمي المؤسسي وتقليص دورات الإطلاق بنسبة ٣٠٪ (من ١٠ إلى ٧ أسابيع) ضمن حوكمة تقنية مسؤولة.",
                "قيادة تحول Lean ERP متعدد المواقع خفّض النفقات التشغيلية السنوية بنسبة ٤٠٪ (من ١.٥ مليون إلى ٩٠٠ ألف ريال) وزمن التنفيذ بنسبة ٢٠٪ (من ١٠ إلى ٨ أيام)."
              ]
            },
            {
              company: "ESG",
              location: "منطقة الشرق الأوسط وأفريقيا (MEA)",
              role: "مدير أول لمشاريع تقنية المعلومات الإقليمي",
              dates: "مايو ٢٠١٨ – فبراير ٢٠٢٣",
              bullets: [
                "تنمية الإيرادات الرقمية بنسبة ٢٥٪ خلال ١٢ شهراً (من ١.٢ إلى ١.٥ مليون دولار) عبر مشاريع تكامل CRM والتجارة الإلكترونية.",
                "خفض تكاليف إنتاج سير العمل السنوية بنسبة ١٥٪ (من ١.٠ مليون إلى ٨٥٠ ألف دولار) عبر نماذج الأتمتة التنبؤية وتحقيق زيادة ٣٥٪ في سرعة فرق Scrum الأربعة (٢٧ مختصاً)."
              ]
            },
            {
              company: "شركة الصالحية للرعاية الصحية",
              location: "المملكة العربية السعودية",
              role: "قائد مكتب إدارة المشاريع التقنية الاستراتيجي (Olympus/PACS)",
              dates: "فبراير ٢٠١٠ – مارس ٢٠١٨",
              bullets: [
                "قيادة حوكمة مكتب المشاريع المؤسسي عبر ١٨ مستشفى من الفئة الأولى (٣٢ مشروع HIS/PACS عبر ١٢٢ غرفة عمليات) مع تطبيق اتفاقيات مستوى الخدمة ITIL.",
                "خفض عيوب التشغيل التجريبي بنسبة ٢٢٪ وفق معايير TUV وتأهيل ٥ مهندسين للحصول على شهادتي PMP وACMP."
              ]
            }
          ],
          insights: [
            {
              tag: "SamehInsights.com · مورد عربي موثق",
              title: "أحد \"الآباء المؤسسين\" للذكاء الاصطناعي يحذر: 6 حقائق صادمة لم يخبرك بها أحد عن مستقبلنا",
              desc: "رؤى تنفيذية بالعربية حول أمان الذكاء الاصطناعي وضوابط المخاطر والمساءلة المؤسسية.",
              url: "https://samehinsights.com/resources/6",
              cta: "عرض المورد بالعربية"
            },
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "Replacing your strategy and analytics teams with AI will wreck your decision-making.",
              desc: "لماذا يظل الإشراف البشري (HITL) والحكم الاستراتيجي أساسياً عند تبني الذكاء الاصطناعي.",
              url: "https://samehinsights.com/articles/ai-and-strategy-judgment",
              cta: "قراءة المقال"
            },
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "The 'Godfather of AI' Warns: 6 Shocking Truths About Our Future",
              desc: "النسخة الإنجليزية: مخاطر الذكاء الاصطناعي والضوابط القيادية اللازمة.",
              url: "https://samehinsights.com/articles/the-ai-warning",
              cta: "قراءة المقال"
            },
            {
              tag: "SamehInsights.com · الشهادات",
              title: "بوابة الشهادات والاعتمادات الموثقة (/certificates)",
              desc: "استعراض الشهادات الموثقة في PMP وPRINCE2 وITIL 4 وCOBIT 5 وKPIP وOKR وCPHIMS وSCE.",
              url: "https://samehinsights.com/certificates",
              cta: "عرض الشهادات"
            }
          ]
        },
        "digital-transformation": {
          eyebrow: "المسار التنفيذي الثاني · التحول الرقمي واستراتيجية المحافظ",
          role: "مستشار التحول الرقمي واستراتيجية المحافظ",
          summary: "مستشار تحول رقمي واستراتيجية محافظ معتمد (PMP وPRINCE2) بخبرة ٢٠ عاماً في دول الخليج في استشارات CIO وإدارة محافظ المشاريع (PPM) وتصميم نماذج التشغيل المستهدفة (TOM) وتنفيذ مستهدفات رؤية ٢٠٣٠. يدير محفظة بقيمة ٩٠ مليون ريال في المؤسسة العامة للري مع خفض تكاليف الأرشفة السحابية ٣٠٪ وتوفير أكثر من ٤٠ ساعة شهرياً عبر Power BI ودعم نتيجة قياس DGA ٢٠٢٤ (٨٩.٠٦٪، المركز ٢٤ من ٢٣٥).",
          kpis: [
            { value: "90M SAR", label: "محفظة التحول الرقمي الأساسية (١٥٧ مشروعاً في ٢٠٢٤ مقابل ٦١ في ٢٠٢٣)" },
            { value: "-30%", label: "وفر تكاليف الأرشفة السحابية (ترحيل ١٠٠ ألف وثيقة OpenText خلال ١٣٧ يوماً)" },
            { value: "40% / 30%", label: "خفض التكلفة التشغيلية في Lean ERP وتقليص دورات الإطلاق من ١٠ إلى ٧ أسابيع" },
            { value: "+25% / -15%", label: "نمو الإيرادات الرقمية ($1.2M إلى $1.5M) وخفض تكاليف العمليات بنسبة ١٥٪" }
          ],
          pillars: [
            {
              title: "استراتيجية المحافظ ونماذج التشغيل والعمليات",
              items: [
                "استشارات CIO وخرائط التحول الرقمي", "تصميم نموذج التشغيل المستهدف (TOM)",
                "موازنة المحافظ 70-20-10 والتقييم متعدد المعايير", "تحقيق المنافع ودراسات الجدوى",
                "تنفيذ رؤية ٢٠٣٠ وبرامج الرؤية (VRP)", "إعادة هندسة العمليات (BPR) وAPQC",
                "رسم رحلات تجربة العميل (CX)", "Lean Six Sigma وLean ERP"
              ]
            },
            {
              title: "البنية المؤسسية والسحابة والامتثال",
              items: [
                "البنية المؤسسية TOGAF", "الامتثال لمعايير DGA (NORA/SEAM/قياس) وNCA-ECC وEXPRO",
                "استراتيجية السحابة وسيادة البيانات (Azure, AWS)", "حوكمة البيانات ومعايير الجودة",
                "إدارة التغيير ADKAR وACMP", "الهندسة الميدانية (FDE) والأتمتة RPA",
                "SAP S/4HANA وOpenText Extended ECM", "Power BI وSQL وJira Align وSmartsheet"
              ]
            }
          ],
          experience: [
            {
              company: "المؤسسة العامة للري (SIO)",
              location: "المملكة العربية السعودية",
              role: "مستشار التخطيط الاستراتيجي وكفاءة الإنفاق | استراتيجية المحافظ والحوكمة",
              dates: "أغسطس ٢٠٢٥ – الحاضر",
              bullets: [
                "تطبيق التقييم متعدد المعايير وموازنة المحافظ 70-20-10 لتقييم ٨ مقترحات رقمية أمام بوابات سدايا وDGA وEXPRO (رصد ٣، تعليق ٤، وإعادة تصميم ١).",
                "حوكمة تبني SAP S/4HANA عبر ١٢ إدارة (١,٨٠٠ مستخدم) باستخدام الهندسة الميدانية (FDE) ووكلاء الذكاء الاصطناعي وتجربة العميل وخطة ADKAR، مما رفع الاستخدام ٢٠٪.",
                "تصميم نموذج التشغيل المستهدف (TOM) وهندسة عمليات APQC/BPR لربط مستهدفات رؤية ٢٠٣٠ بمؤشرات الوحدات، وتقليص إعداد تقارير اللجنة التوجيهية من ٥ إلى يومي عمل.",
                "تأسيس حوكمة البيانات وجودتها وتتبع تحقيق المنافع عبر أكثر من ٥٠ مؤشراً، مما رفع كفاءة الميزانية بنسبة ٤٥٪ وخفض زمن اتخاذ القرار بنسبة ١٥٪."
              ]
            },
            {
              company: "المؤسسة العامة للري (SIO)",
              location: "المملكة العربية السعودية",
              role: "مستشار مكتب إدارة مشاريع تقنية المعلومات (IT-PMO)",
              dates: "أغسطس ٢٠٢٤ – يوليو ٢٠٢٥",
              bullets: [
                "توجيه مواءمة البنية المؤسسية TOGAF واستراتيجية الترحيل السحابي لمحفظة بقيمة ٩٠ مليون ريال (١٥٧ مشروعاً في ٢٠٢٤) مع تخطيط القدرات عبر ٩٠+ موظف تقنية و٧٠+ مختص تسليم.",
                "حوكمة ترحيل ١٠٠,٠٠٠ وثيقة خلال ١٣٧ يوماً إلى OpenText Extended ECM لنظام SAP مع اتفاقيات سيادة بيانات DGA خفضت تكاليف الأرشفة السحابية بنسبة ٣٠٪.",
                "استبدال تقارير Excel بلوحات Power BI لتوفير أكثر من ٤٠ ساعة إدارية شهرياً ودعم نتيجة قياس DGA ٢٠٢٤ (٨٩.٠٦٪، المركز ٢٤ من ٢٣٥) وشهادة ISO/IEC 22301:2019.",
                "ترتيب أولويات ميزانية الأمن السيبراني للعام المالي ٢٠٢٥ بقيمة ١٦ مليون ريال (٨ فروع، ٨٧٥ جهازاً، ١٩٨ خادماً، مركزا بيانات) واعتمادها من اللجنة التنفيذية."
              ]
            },
            {
              company: "ROSMIMAN",
              location: "منطقة أوروبا والشرق الأوسط وأفريقيا (EMEA)",
              role: "مستشار التحول الرقمي الإقليمي",
              dates: "مارس ٢٠٢٣ – يوليو ٢٠٢٤",
              bullets: [
                "تصميم نماذج التشغيل المستقبلية وعمليات BPR لتقليص دورات الإطلاق ٣٠٪ (من ١٠ إلى ٧ أسابيع) ورفع النضج المؤسسي ٣ مستويات مع تحقيق ٩٥٪ نسبة تبني عبر إدارة التغيير OCM.",
                "تنفيذ تحول Lean Six Sigma وLean ERP خفض النفقات التشغيلية السنوية بنسبة ٤٠٪ (١.٥ مليون إلى ٩٠٠ ألف ريال) وزمن الدورة بنسبة ٢٠٪ (١٠ إلى ٨ أيام)."
              ]
            },
            {
              company: "ESG",
              location: "منطقة الشرق الأوسط وأفريقيا (MEA)",
              role: "مدير أول لمشاريع تقنية المعلومات الإقليمي",
              dates: "مايو ٢٠١٨ – فبراير ٢٠٢٣",
              bullets: [
                "تنمية الإيرادات الرقمية بنسبة ٢٥٪ خلال ١٢ شهراً ($1.2M إلى $1.5M) عبر CRM وتجربة العميل والتجارة الإلكترونية، وخفض تكاليف العمليات ١٥٪ عبر RPA.",
                "تسليم أكثر من ٢٢٠ لوحة وتقرير تنفيذي إلى ٢,٢٠٠ مستخدم ورفع سرعة الإنجاز ٣٥٪ عبر ٤ فرق Scrum (٢٧ مختصاً) في ٦ مواقع."
              ]
            },
            {
              company: "شركة الصالحية للرعاية الصحية",
              location: "المملكة العربية السعودية",
              role: "قائد مكتب إدارة المشاريع التقنية الاستراتيجي (Olympus/PACS)",
              dates: "فبراير ٢٠١٠ – مارس ٢٠١٨",
              bullets: [
                "قيادة تسليم المحفظة الرقمية عبر ١٨ مستشفى من الفئة الأولى (منها مستشفى الملك فيصل التخصصي والمركز الطبي للهيئة الملكية) لـ ٣٢ مشروع HIS/PACS في ١٢٢ غرفة عمليات.",
                "خفض عيوب التشغيل التجريبي ٢٢٪ وفق معايير TUV وتأهيل ٥ مهندسين لشهادتي PMP وACMP والحصول على توصية إدارة مشاريع من الهيئة الملكية بينبع (RCMC)."
              ]
            }
          ],
          insights: [
            {
              tag: "SamehInsights.com · مورد عربي موثق",
              title: "الدليل الاستراتيجي لقيادة فرق العمل متعددة الأجيال",
              desc: "إطار قيادة التغيير ومواءمة الفرق متعددة الأجيال في برامج التحول المؤسسي.",
              url: "https://samehinsights.com/resources/diclmg2mfv",
              cta: "عرض المورد بالعربية"
            },
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "Value Engineering: The Strategic Blueprint for Vision 2030",
              desc: "ربط هندسة القيمة وكفاءة الإنفاق بمخرجات التحول الاستراتيجي لرؤية ٢٠٣٠.",
              url: "https://samehinsights.com/articles/strategic-efficiency",
              cta: "قراءة المقال"
            },
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "The Strategic Guide to Leading Multi-Generational Teams",
              desc: "النسخة الإنجليزية: قيادة التغيير ومواءمة الفرق في برامج التحول الرقمي.",
              url: "https://samehinsights.com/articles/modern-leadership",
              cta: "قراءة المقال"
            },
            {
              tag: "SamehInsights.com · مرجع تنفيذي",
              title: "Operational Excellence: The Ultimate Strategy for Efficiency and Quality",
              desc: "مرجع تنفيذي لهندسة العمليات والتميز التشغيلي ورفع الجودة المستدامة.",
              url: "https://samehinsights.com/resources/operational-excellence",
              cta: "عرض المرجع"
            }
          ]
        },
        "pmo": {
          eyebrow: "المسار التنفيذي الثالث · مكتب إدارة المشاريع الاستراتيجي",
          role: "رئيس مكتب إدارة المشاريع | قائد SMO وIT PMO",
          summary: "قائد مكتب إدارة المشاريع (PMO / SMO / IT PMO) معتمد في PMP وPRINCE2 بخبرة ٢٠ عاماً في دول الخليج في الإدارة الاستراتيجية للمحافظ (SPM) وتصميم نماذج التشغيل (TOM) وتنفيذ رؤية ٢٠٣٠. يدير محفظة بقيمة ٩٠ مليون ريال عبر ١٢ إدارة في المؤسسة العامة للري وفق بوابات الحوكمة الداعمة والموجهة مع توفير أكثر من ٤٠ ساعة شهرياً عبر Power BI، وخبرة ٨ سنوات في قيادة PMO عبر ١٨ مستشفى سعودياً.",
          kpis: [
            { value: "90M SAR", label: "إدارة محفظة رقمية من ١٥٧ مشروعاً في ٢٠٢٤ عبر ١٢ إدارة" },
            { value: "+40 ساعة/شهر", label: "وفر إداري عبر لوحات Power BI التنفيذية بدلاً من تقارير Excel" },
            { value: "5 -> 2 يوم", label: "تقليص وقت تحضير تقارير اللجنة التوجيهية عبر ٥٠+ مؤشر أداء" },
            { value: "18 مستشفى", label: "٣٢ مشروع HIS/PACS في ١٢٢ غرفة عمليات بخفض عيوب ٢٢٪" }
          ],
          pillars: [
            {
              title: "مكتب إدارة المشاريع والاستراتيجية (PMO / SMO)",
              items: [
                "الإدارة الاستراتيجية للمحافظ (SPM)", "حوكمة PMO الداعمة والموجهة",
                "نضج PMO Value Ring وPMMM", "فرز الطلبات وبوابات المراحل (Stage-Gates)",
                "تخطيط القدرات والموارد (١٦٠+ مختص)", "ضبط الميزانيات والتكاليف",
                "تحقيق المنافع ومواثيق المحافظ", "تقارير اللجان التوجيهية"
              ]
            },
            {
              title: "منهجيات التسليم وأدوات PMO الرقمية",
              items: [
                "PMBOK وPRINCE2 وSAFe (Agile/Hybrid)", "ITIL 4 Leader وحوكمة COBIT 5",
                "بطاقات الأداء المتوازن وسجلات RAID", "إدارة التغيير ADKAR وACMP",
                "الامتثال لـ EXPRO وDGA وسدايا وISO 22301", "لوحات Power BI واستخراج بيانات SQL",
                "Jira وJira Align وConfluence", "MS Project وSmartsheet"
              ]
            }
          ],
          experience: [
            {
              company: "المؤسسة العامة للري (SIO)",
              location: "المملكة العربية السعودية",
              role: "مستشار التخطيط الاستراتيجي وكفاءة الإنفاق | استراتيجية المحافظ والحوكمة",
              dates: "أغسطس ٢٠٢٥ – الحاضر",
              bullets: [
                "تقييم ٨ مقترحات تقنية ورقمية أمام بوابات سدايا وDGA وEXPRO (رصد ٣ للمعالجة، تعليق ٤ بانتظار الموافقات، وإعادة تصميم ١).",
                "توحيد بطاقات الأداء المتوازن ومؤشرات KPI/KRI/OKR عبر أكثر من ٥٠ مؤشراً (PMBOK, COBIT 5)، مما قلّص إعداد تقارير اللجنة التوجيهية من ٥ إلى يومي عمل عبر ١٢ إدارة.",
                "استبدال تتبع الميزانيات العشوائي بنماذج ملكية وبوابات مراحل داعمة وموجهة مع خطط تغيير ADKAR عبر ١٢ وحدة تنظيمية.",
                "تصميم مواثيق حوكمة المحافظ وتتبع تحقيق المنافع وربط مخرجات الوحدات بمستهدفات رؤية ٢٠٣٠ لاعتماد اللجنة التوجيهية."
              ]
            },
            {
              company: "المؤسسة العامة للري (SIO)",
              location: "المملكة العربية السعودية",
              role: "مستشار مكتب إدارة مشاريع تقنية المعلومات (IT-PMO)",
              dates: "أغسطس ٢٠٢٤ – يوليو ٢٠٢٥",
              bullets: [
                "حوكمة محفظة رقمية بقيمة ٩٠ مليون ريال (١٥٧ مشروعاً في ٢٠٢٤ مقابل ٦١ في ٢٠٢٣) لـ ١,٨٠٠ مستخدم مع تخطيط القدرات عبر ٩٠+ موظف تقنية و٧٠+ مختص تسليم.",
                "استبدال تقارير Excel اليدوية (خط أساس PMMM في أكتوبر ٢٠٢٤: ١٣٪ نضج الأدوات، ٣١٪ ضبط الوثائق، ٣٨٪ دورة الحياة) بلوحات Power BI لتوفير أكثر من ٤٠ ساعة شهرياً.",
                "ترتيب أولويات ميزانية الأمن السيبراني ٢٠٢٥ بقيمة ١٦ مليون ريال (٨ فروع، ٨٧٥ جهازاً، ١٩٨ خادماً، مركزا بيانات) واعتمادها من اللجنة التنفيذية.",
                "دعم شهادة ISO/IEC 22301:2019 (نوفمبر ٢٠٢٤) ونتيجة قياس DGA ٢٠٢٤ (٨٩.٠٦٪، المركز ٢٤ من ٢٣٥)، مع حوكمة ترحيل ١٠٠ ألف وثيقة OpenText وأتمتة سجلات RAID عبر SQL."
              ]
            },
            {
              company: "ROSMIMAN",
              location: "منطقة أوروبا والشرق الأوسط وأفريقيا (EMEA)",
              role: "مستشار التحول الرقمي الإقليمي",
              dates: "مارس ٢٠٢٣ – يوليو ٢٠٢٤",
              bullets: [
                "بناء أطر تنفيذ PMO Value Ring وخرائط التحول الرقمي لتقليص دورات الإطلاق بنسبة ٣٠٪ (من ١٠ إلى ٧ أسابيع).",
                "قيادة تحول Lean ERP متعدد المواقع خفض النفقات التشغيلية ٤٠٪ (١.٥ مليون إلى ٩٠٠ ألف ريال) وزمن التسليم ٢٠٪ (١٠ إلى ٨ أيام)."
              ]
            },
            {
              company: "ESG",
              location: "منطقة الشرق الأوسط وأفريقيا (MEA)",
              role: "مدير أول لمشاريع تقنية المعلومات الإقليمي",
              dates: "مايو ٢٠١٨ – فبراير ٢٠٢٣",
              bullets: [
                "نمو الإيرادات الرقمية ٢٥٪ خلال ١٢ شهراً ($1.2M إلى $1.5M) وخفض تكلفة العمليات ١٥٪ ($1.0M إلى $850K) باستخدام الأتمتة التنبؤية.",
                "إصدار أكثر من ٢٢٠ تقريراً ولوحة تنفيذية لـ ٢,٢٠٠ مستخدم وإدارة معايير MS Project وSmartsheet وConfluence.",
                "تحقيق زيادة ٣٥٪ في سرعة الإنجاز (٢٠ إلى ٢٧ نقطة قصة لكل فريق) عبر ٤ فرق Scrum (٢٧ مختصاً) في ٦ مواقع باستخدام SAFe وJira وJira Align."
              ]
            },
            {
              company: "شركة الصالحية للرعاية الصحية",
              location: "المملكة العربية السعودية",
              role: "قائد مكتب إدارة المشاريع التقنية الاستراتيجي (Olympus/PACS)",
              dates: "فبراير ٢٠١٠ – مارس ٢٠١٨",
              bullets: [
                "قيادة حوكمة PMO المؤسسي عبر ١٨ مستشفى من الفئة الأولى (٣٢ مشروع HIS/PACS عبر ١٢٢ غرفة عمليات) مع توحيد خطوط أساس المخاطر واتفاقيات ITIL.",
                "خفض عيوب التشغيل التجريبي ٢٢٪ وفق معايير TUV وتأهيل ٥ مهندسين لشهادتي PMP وACMP والحصول على توصية من الهيئة الملكية بينبع (RCMC)."
              ]
            }
          ],
          insights: [
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "If your executive dashboard starts in a spreadsheet, it is already late.",
              desc: "الانتقال من تقارير Excel اليدوية الأسبوعية إلى لوحات Power BI التنفيذية اللحظية.",
              url: "https://samehinsights.com/articles/from-excel-rollups-to-executive-scorecards",
              cta: "قراءة المقال"
            },
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "The biggest lie in consulting is that governance slows work down.",
              desc: "كيف تسرّع بوابات الحوكمة الداعمة والموجهة موثوقية التسليم المؤسسي.",
              url: "https://samehinsights.com/articles/governance-does-not-slow-work",
              cta: "قراءة المقال"
            },
            {
              tag: "SamehInsights.com · مقال منشور",
              title: "Most portfolio problems are visible months before the status report says so.",
              desc: "قراءة المؤشرات المبكرة لمخاطر المحافظ قبل ظهورها في تقارير الحالة المتأخرة.",
              url: "https://samehinsights.com/articles/why-pmos-fail-at-reporting-not-at-delivery",
              cta: "قراءة المقال"
            }
          ]
        }
      },
      certifications: [
        { name: "PMP – محترف إدارة المشاريع", issuer: "معهد إدارة المشاريع (PMI)" },
        { name: "PRINCE2 Foundation – إدارة المشاريع", issuer: "PeopleCert / AXELOS" },
        { name: "محترف مكتب إدارة المشاريع المعتمد (PMO Professional)", issuer: "IABFM" },
        { name: "ITIL 4 Leader – الاستراتيجية الرقمية وتقنية المعلومات", issuer: "PeopleCert / AXELOS" },
        { name: "COBIT 5 Foundation – حوكمة تقنية المعلومات", issuer: "ISACA / COBIT" },
        { name: "محترف مؤشرات الأداء الرئيسي (KPIP)", issuer: "معهد KPI" },
        { name: "محترف الأهداف والنتائج الرئيسية المعتمد (OKR Professional)", issuer: "معهد KPI" },
        { name: "ACMP – إدارة التغيير (خبرة مستوى مدرب)", issuer: "ACMP" },
        { name: "CPHIMS – محترف أنظمة معلومات وإدارة الرعاية الصحية", issuer: "HIMSS" },
        { name: "الهيئة السعودية للمهندسين (SCE) – أخصائي نظم معلومات حاسوبية مسجل", issuer: "ساري حتى أغسطس ٢٠٢٧" }
      ],
      education: [
        { title: "ماجستير إدارة أعمال مصغر (Mini MBA) في الإدارة والعمليات", sub: "معهد لندن للأعمال والتكنولوجيا" },
        { title: "ماجستير العلوم (M.Sc.) في الشبكات العصبية", sub: "جامعة المنصورة" },
        { title: "بكالوريوس العلوم التطبيقية (B.Sc.) في تحليل وتصميم النظم", sub: "جامعة المنصورة" }
      ],
      endorsements: [
        {
          title: "ناشر النشرة التنفيذية \"The Gate Review\" على LinkedIn حول الحوكمة وPMO والتحول",
          sub: "اشترك عبر LinkedIn",
          url: "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7531096907964702720"
        },
        {
          title: "مقال منشور: \"The Algorithmic PMO: Stop Looking in the Rearview Mirror\"",
          sub: "معهد إدارة المشاريع (IPM)",
          url: "https://instituteprojectmanagement.com/blog/the-algorithmic-pmo/"
        },
        {
          title: "توجيهات تنفيذية: حوكمة الوكلاء الذكيين (مواءمة سدايا وNCA)",
          sub: "LinkedIn وsamehinsights.com",
          url: "https://samehinsights.com/articles"
        },
        { title: "تقدير أداء \"قدوة\" (Role Model)", sub: "الصالحية الطبية" },
        { title: "خطاب توصية في إدارة المشاريع", sub: "الهيئة الملكية بينبع (RCMC)" }
      ],
      showcase: [
        {
          title: "مصفوفة جاهزية ومخاطر الذكاء الاصطناعي",
          desc: "٦ ركائز حوكمة، تصنيف مخاطر من ٤ مستويات، نموذج نضج خماسي وسجل مخاطر CSV.",
          url: SHARED.playbook + "/blob/main/frameworks/01-ai-governance-readiness-matrix.md",
          cta: "استعراض الإطار"
        },
        {
          title: "ميثاق بوابات مراحل مكتب إدارة المشاريع الاستراتيجي",
          desc: "دورة حياة المحفظة من البوابة ٠ إلى ٤ وقواعد تصعيد RAG وجدول اللجنة التوجيهية.",
          url: SHARED.playbook + "/blob/main/frameworks/02-strategic-pmo-stage-gate-charter.md",
          cta: "استعراض الإطار"
        },
        {
          title: "نموذج التشغيل المستهدف TOM وبطاقة OKR للتحول الرقمي",
          desc: "تصميم TOM سداسي الأبعاد وموجات تنفيذ ٩٠/١٨٠/٣٦٥ يوماً وبطاقة قياس OKR.",
          url: SHARED.playbook + "/blob/main/frameworks/03-digital-transformation-tom-okr-scorecard.md",
          cta: "استعراض الإطار"
        }
      ],
      sprints: [
        {
          duration: "٥–٧ أيام · نطاق محدد",
          price: "$1,250 – $2,500",
          title: "باقة لوحة القيادة التنفيذية (Power BI Scorecard Sprint)",
          desc: "استبدال تقارير Excel الأسبوعية اليدوية بلوحة Power BI تنفيذية آلية لمؤشرات KPI/OKR والمحافظ.",
          deliverables: [
            "تصميم نموذج البيانات ومؤشرات DAX لبطاقة الأداء التنفيذية",
            "حزمة تقارير اللجنة التوجيهية الآلية (تختصر الإعداد من ٥ إلى يومين)",
            "جلسة تسليم وتوثيق كاملة لفريقك الداخلي"
          ],
          cta: "اطلب باقة Power BI",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20Executive%20Power%20BI%20Scorecard"
        },
        {
          duration: "٥ أيام · نطاق محدد",
          price: "$1,500 – $3,000",
          title: "تدقيق جاهزية حوكمة الذكاء الاصطناعي (SDAIA / PDPL / NIST)",
          desc: "تقييم سريع وضوابط عملية للشركات التي تتبنى الذكاء الاصطناعي التوليدي أو الوكلاء الذكيين.",
          deliverables: [
            "سجل مخاطر الذكاء الاصطناعي المتوافق مع NIST AI RMF وسدايا وPDPL",
            "دليل ضوابط الإشراف البشري (HITL) وحوكمة الوكلاء الذكيين",
            "خارطة طريق امتثال ومعالجة تنفيذية لمدة ٩٠ يوماً"
          ],
          cta: "اطلب تدقيق حوكمة AI",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20AI%20Governance%20Readiness%20Audit"
        },
        {
          duration: "إنقاذ ٧ أيام أو عقد أسبوعي",
          price: "$1,200 – $2,000 / أسبوع",
          title: "قيادة PMO جزئية عن بُعد أو إنقاذ مشروع متعثر",
          desc: "قيادة تنفيذية لحوكمة المحافظ (٥–١٠ ساعات أسبوعياً) أو تدخل إنقاذ سريع خلال أسبوع واحد.",
          deliverables: [
            "ميثاق بوابات المراحل (Stage-Gate) ومصفوفة تصعيد المخاطر RAID",
            "تشخيص صحة المحفظة وإعادة توازن القدرات والموارد",
            "عرض قرارات تنفيذي جاهز للجنة التوجيهية ومجلس الإدارة"
          ],
          cta: "احجز قيادة PMO جزئية",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20Fractional%20PMO%20Director"
        },
        {
          duration: "٣–٥ أيام · لكل عرض",
          price: "$1,000 – $2,500",
          title: "استشارات وتأهيل العروض الفنية والمناقصات (رؤية ٢٠٣٠ / DGA)",
          desc: "مراجعة فنية ورفع تنافسية عروض شركات التقنية والقطاع الصحي المتقدمة لمناقصات السعودية والخليج.",
          deliverables: [
            "مراجعة امتثال العرض الفني أمام بوابات DGA وEXPRO وNCA وسدايا",
            "صياغة أقسام حوكمة التسليم وSLAs وإدارة التغيير ADKAR",
            "تحسين الملخص التنفيذي وهندسة القيمة لرفع درجة التقييم الفني"
          ],
          cta: "اطلب مراجعة عرض فني",
          url: "mailto:sameh@samehinsights.com?subject=Sprint%20Request%3A%20KSA%20RFP%20%26%20Bid%20Advisory"
        }
      ]
    }
  };

  let state = {
    track: "ai-governance",
    lang: "en"
  };

  function parseQueryState() {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("track");
    const l = params.get("lang");
    if (t && VALID_TRACKS.includes(t)) {
      state.track = t;
    }
    if (l === "ar" || l === "en") {
      state.lang = l;
    }
  }

  function syncUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("track", state.track);
    if (state.lang === "ar") {
      url.searchParams.set("lang", "ar");
    } else {
      url.searchParams.delete("lang");
    }
    try {
      window.history.replaceState({}, "", url.toString());
    } catch (_) {
      // Ignore if opened via file:// restrictions
    }
    const shareTarget = BASE_URL + "?track=" + state.track + (state.lang === "ar" ? "&lang=ar" : "");
    document.getElementById("share-url-display").textContent = shareTarget;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function render() {
    const langPack = CONTENT[state.lang];
    const ui = langPack.ui;
    const trackData = langPack.tracks[state.track];

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.body.dataset.track = state.track;

    document.title = (state.lang === "ar" ? "سامح موسى" : "Sameh Moussa") + " | " + trackData.role;

    // Topbar & Headings
    document.getElementById("topbar-name").textContent = ui.topbarName;
    document.getElementById("topbar-sub").textContent = ui.topbarSub;
    document.getElementById("nav-sprints-btn").textContent = ui.navSprintsBtn;
    document.getElementById("lang-toggle-label").textContent = ui.langToggle;
    document.getElementById("print-btn-label").textContent = ui.printBtn;
    document.getElementById("contact-heading").textContent = ui.contactHeading;
    document.getElementById("btn-website").textContent = ui.websiteBtn;
    document.getElementById("btn-certificates").textContent = ui.certificatesBtn;
    document.getElementById("btn-linkedin").textContent = ui.linkedinBtn;
    document.getElementById("btn-newsletter").textContent = ui.newsletterBtn;
    document.getElementById("certs-verify-link").textContent = ui.certsVerifyLink;
    document.getElementById("share-label").textContent = ui.shareLabel;
    document.getElementById("copy-link-btn").textContent = ui.copyBtn;
    document.getElementById("pillars-heading").textContent = ui.pillarsHeading;
    document.getElementById("experience-heading").textContent = ui.experienceHeading;
    document.getElementById("certs-heading").textContent = ui.certsHeading;
    document.getElementById("edu-heading").textContent = ui.eduHeading;
    document.getElementById("sprints-heading").textContent = ui.sprintsHeading;
    document.getElementById("sprints-lead").textContent = ui.sprintsLead;
    document.getElementById("sprints-cta-email").textContent = ui.sprintsCtaEmail;
    document.getElementById("sprints-cta-linkedin").textContent = ui.sprintsCtaLinkedin;
    document.getElementById("insights-heading").textContent = ui.insightsHeading;
    document.getElementById("showcase-heading").textContent = ui.showcaseHeading;
    document.getElementById("footer-text").textContent = ui.footerText;

    // Tabs
    const tabMap = { "ai-governance": "ai", "digital-transformation": "dt", "pmo": "pmo" };
    VALID_TRACKS.forEach(function (trk) {
      const suffix = tabMap[trk];
      const tMeta = ui.tabLabels[trk];
      document.getElementById("tab-label-" + suffix).textContent = tMeta.label;
      document.getElementById("tab-title-" + suffix).textContent = tMeta.title;
      document.getElementById("tab-sub-" + suffix).textContent = tMeta.sub;
    });

    document.querySelectorAll(".track-tab").forEach(function (btn) {
      const active = btn.dataset.track === state.track;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    // Hero & Print Header
    document.getElementById("hero-eyebrow").textContent = trackData.eyebrow;
    document.getElementById("hero-name").textContent = ui.topbarName;
    document.getElementById("hero-role").textContent = trackData.role;
    document.getElementById("hero-summary").textContent = trackData.summary;
    document.getElementById("print-name").textContent = ui.topbarName;
    document.getElementById("print-role-line").textContent = trackData.role;

    const metaRow = document.getElementById("hero-meta");
    metaRow.innerHTML = "";
    [ui.locationMeta, ui.expMeta, ui.sceMeta].forEach(function (item) {
      metaRow.appendChild(createEl("span", "meta-item", "• " + item));
    });

    // KPIs
    const kpiGrid = document.getElementById("kpi-grid");
    kpiGrid.innerHTML = "";
    trackData.kpis.forEach(function (kpi) {
      const card = createEl("div", "kpi-card");
      card.appendChild(createEl("div", "kpi-value", kpi.value));
      card.appendChild(createEl("div", "kpi-label", kpi.label));
      kpiGrid.appendChild(card);
    });

    // Pillars
    const pillarsGrid = document.getElementById("pillars-grid");
    pillarsGrid.innerHTML = "";
    trackData.pillars.forEach(function (p) {
      const box = createEl("div", "role-card");
      box.appendChild(createEl("h3", "role-title", p.title));
      const chips = createEl("div", "chip-group");
      chips.style.marginTop = "12px";
      p.items.forEach(function (it) {
        chips.appendChild(createEl("span", "chip", it));
      });
      box.appendChild(chips);
      pillarsGrid.appendChild(box);
    });

    // Experience Timeline
    const timeline = document.getElementById("experience-timeline");
    timeline.innerHTML = "";
    trackData.experience.forEach(function (job) {
      const card = createEl("article", "role-card");
      const header = createEl("div", "role-header");
      const left = createEl("div");
      left.appendChild(createEl("h3", "role-title", job.role));
      left.appendChild(createEl("div", "role-company", job.company + " · " + job.location));
      header.appendChild(left);
      header.appendChild(createEl("span", "role-dates", job.dates));
      card.appendChild(header);

      const ul = createEl("ul", "role-bullets");
      job.bullets.forEach(function (b) {
        ul.appendChild(createEl("li", "", b));
      });
      card.appendChild(ul);
      timeline.appendChild(card);
    });

    // Certifications
    const certsList = document.getElementById("certs-list");
    certsList.innerHTML = "";
    langPack.certifications.forEach(function (c) {
      const li = createEl("li");
      li.appendChild(createEl("strong", "", c.name));
      li.appendChild(createEl("span", "", c.issuer));
      certsList.appendChild(li);
    });

    // Education & Endorsements
    const eduList = document.getElementById("edu-list");
    eduList.innerHTML = "";
    langPack.education.forEach(function (e) {
      const li = createEl("li");
      li.appendChild(createEl("strong", "", e.title));
      li.appendChild(createEl("span", "", e.sub));
      eduList.appendChild(li);
    });

    const endList = document.getElementById("endorsements-list");
    endList.innerHTML = "";
    langPack.endorsements.forEach(function (en) {
      const li = createEl("li");
      if (en.url) {
        const strong = createEl("strong");
        const link = createEl("a", "", en.title);
        link.href = en.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        strong.appendChild(link);
        li.appendChild(strong);
      } else {
        li.appendChild(createEl("strong", "", en.title));
      }
      li.appendChild(createEl("span", "", en.sub));
      endList.appendChild(li);
    });

    // Executive Sprints — Hire Me Remotely
    const sprintsGrid = document.getElementById("sprints-grid");
    sprintsGrid.innerHTML = "";
    (langPack.sprints || []).forEach(function (sp) {
      const card = createEl("article", "sprint-card");
      const top = createEl("div");
      const meta = createEl("div", "sprint-meta");
      meta.appendChild(createEl("span", "sprint-duration", sp.duration));
      meta.appendChild(createEl("span", "sprint-price", sp.price));
      top.appendChild(meta);
      top.appendChild(createEl("h3", "", sp.title));
      top.appendChild(createEl("p", "", sp.desc));
      const ul = createEl("ul", "sprint-deliverables");
      sp.deliverables.forEach(function (d) {
        ul.appendChild(createEl("li", "", d));
      });
      top.appendChild(ul);
      card.appendChild(top);
      const cta = createEl("a", "btn", sp.cta);
      cta.href = sp.url;
      card.appendChild(cta);
      sprintsGrid.appendChild(card);
    });

    // Track-Matched Insights on SamehInsights.com
    const insightsGrid = document.getElementById("insights-grid");
    insightsGrid.innerHTML = "";
    (trackData.insights || []).forEach(function (item) {
      const card = createEl("div", "repo-card");
      const top = createEl("div");
      const tag = createEl("div", "track-tab-label", item.tag);
      top.appendChild(tag);
      top.appendChild(createEl("h3", "", item.title));
      top.appendChild(createEl("p", "", item.desc));
      card.appendChild(top);

      const link = createEl("a", "btn", item.cta);
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.appendChild(link);
      insightsGrid.appendChild(card);
    });

    // Showcase
    const showcaseGrid = document.getElementById("showcase-grid");
    showcaseGrid.innerHTML = "";
    langPack.showcase.forEach(function (repo) {
      const card = createEl("div", "repo-card");
      const top = createEl("div");
      top.appendChild(createEl("h3", "", repo.title));
      top.appendChild(createEl("p", "", repo.desc));
      card.appendChild(top);

      const link = createEl("a", "btn", repo.cta);
      link.href = repo.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      card.appendChild(link);
      showcaseGrid.appendChild(card);
    });

    syncUrl();
  }

  function init() {
    parseQueryState();
    render();

    document.querySelectorAll(".track-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextTrack = btn.dataset.track;
        if (VALID_TRACKS.includes(nextTrack) && nextTrack !== state.track) {
          state.track = nextTrack;
          render();
        }
      });
    });

    document.getElementById("lang-toggle-btn").addEventListener("click", function () {
      state.lang = state.lang === "en" ? "ar" : "en";
      render();
    });

    document.getElementById("print-btn").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("copy-link-btn").addEventListener("click", function () {
      const shareText = document.getElementById("share-url-display").textContent;
      const btn = document.getElementById("copy-link-btn");
      const copiedLabel = CONTENT[state.lang].ui.copiedBtn;
      const defaultLabel = CONTENT[state.lang].ui.copyBtn;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).then(function () {
          btn.textContent = copiedLabel;
          setTimeout(function () { btn.textContent = defaultLabel; }, 1800);
        }).catch(function () {});
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
