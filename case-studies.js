(function () {
  "use strict";

  const CASES_CONTENT = {
    en: {
      heading: "Flagship Executive Case Studies",
      lead: "Click any engagement below to inspect the challenge, governance architecture, and verified outcomes.",
      toggleClosed: "Read Case ↓",
      toggleOpen: "Hide ↑",
      labels: {
        challenge: "Challenge",
        action: "Governance & Delivery Action",
        outcome: "Verified Impact"
      },
      items: [
        {
          metric: "89.06% · #24 / 235",
          title: "DGA Qiyas 2024 & NORA Readiness",
          hook: "Aligning enterprise architecture, business continuity, and KPI governance across 12 public-sector departments.",
          challenge: "Fragmented departmental reporting, manual compliance evidence gathering, and inconsistent architectural documentation ahead of national DGA Qiyas and ISO audits.",
          action: "Embedded NORA readiness checkpoints into existing delivery gates, standardized 50+ policy/SOP KPIs under COBIT 5 and PMBOK, and unified audit-ready evidence packs.",
          outcome: "Supported SIO's 89.06% DGA Qiyas 2024 ranking (#24 of 235 entities), achieved ISO/IEC 22301:2019 certification (Nov 2024), and cut monthly Steering Committee prep from 5 to 2 working days."
        },
        {
          metric: "100K Docs · -30% Cost",
          title: "OpenText Extended ECM for SAP Migration",
          hook: "137-day enterprise content migration preserving ACLs, metadata, and DGA data sovereignty SLAs.",
          challenge: "Legacy document silos carried high cloud archiving costs and fragmented access controls—risking broken permissions and compliance gaps during SAP integration.",
          action: "Directed end-to-end delivery governance across 100,000 enterprise documents (Sep 2024 – Mar 2025), validating metadata/ACL mapping before cutover and negotiating sovereign cloud SLAs.",
          outcome: "Zero critical data-loss incidents across 100K migrated documents, 30% reduction in cloud archiving costs, and unified SAP-linked enterprise document control."
        },
        {
          metric: "90M SAR · +20% Adoption",
          title: "AI-Enabled EPMO & SAP S/4HANA Governance",
          hook: "Moving from manual Excel rollups to Power BI scorecards and HITL Agentic AI across 1,800 IT users.",
          challenge: "157 concurrent IT projects (up from 61) managed via lagging weekly Excel rollups (13% PM tool maturity baseline) alongside rising demand for safe AI enablement.",
          action: "Replaced manual rollups with automated Power BI scorecards and SQL RAID tracking; authored SIO's 5-pillar Digital & AI Governance Roadmap (NIST AI RMF / SDAIA / PDPL) with HITL and prompt-injection guardrails.",
          outcome: "Saved 40+ executive admin hours monthly, raised SAP S/4HANA utilization by 20% via governed AI workflows, and gated 8 portfolio proposals against SDAIA, DGA, and EXPRO rules."
        }
      ]
    },
    ar: {
      heading: "دراسات حالة تنفيذية بارزة (قابلة للفتح)",
      lead: "اضغط على أي دراسة حالة أدناه لاستعراض التحدي، ومعمارية الحوكمة والتنفيذ، والأثر الموثّق.",
      toggleClosed: "عرض التفاصيل ↓",
      toggleOpen: "إخفاء ↑",
      labels: {
        challenge: "التحدي",
        action: "الحوكمة والتنفيذ",
        outcome: "الأثر الموثّق"
      },
      items: [
        {
          metric: "89.06% · المركز 24 / 235",
          title: "جاهزية نورا (NORA) ونتيجة قياس DGA ٢٠٢٤",
          hook: "مواءمة البنية المؤسسية واستمرارية الأعمال وحوكمة المؤشرات عبر ١٢ إدارة حكومية.",
          challenge: "تشتّت تقارير الإدارات وجمع أدلة الامتثال يدوياً مع تفاوت توثيق البنية المؤسسية قبل تقييمات قياس DGA وتدقيقات ISO.",
          action: "دمج نقاط فحص جاهزية NORA داخل بوابات المشاريع الحالية، وتوحيد أكثر من ٥٠ مؤشر سياسات وإجراءات وفق COBIT 5 وPMBOK في حزم أدلة جاهزة للتدقيق.",
          outcome: "دعم تحقيق ٨٩.٠٦٪ في قياس التحول الرقمي ٢٠٢٤ (المركز ٢٤ من ٢٣٥ جهة)، والحصول على شهادة ISO/IEC 22301:2019، وتقليص إعداد تقارير اللجنة التوجيهية من ٥ إلى يومي عمل."
        },
        {
          metric: "١٠٠ ألف وثيقة · -30% تكلفة",
          title: "ترحيل OpenText Extended ECM لنظام SAP",
          hook: "ترحيل مؤسسي خلال ١٣٧ يوماً مع الحفاظ الكامل على الصلاحيات والسيادة الوطنية للبيانات.",
          challenge: "جزر وثائقية قديمة ذات تكلفة أرشفة سحابية مرتفعة وصلاحيات مبعثرة قد تؤدي لفقدان السياق الأمني أثناء الربط مع SAP.",
          action: "حوكمة التنفيذ الكامل لترحيل ١٠٠,٠٠٠ وثيقة مؤسسية (سبتمبر ٢٠٢٤ – مارس ٢٠٢٥) مع التحقق من الصلاحيات والبيانات الوصفية قبل الانتقال والتفاوض على اتفاقيات سيادة البيانات مع DGA.",
          outcome: "ترحيل ١٠٠ ألف وثيقة بدون أي حادث فقدان بيانات حرج، وخفض تكاليف الأرشفة السحابية بنسبة ٣٠٪، وتوحيد ضبط الوثائق المرتبطة بـ SAP."
        },
        {
          metric: "90M SAR · +20% استخدام",
          title: "تحوّل EPMO المدعوم بالذكاء الاصطناعي وSAP S/4HANA",
          hook: "الانتقال من تقارير Excel الأسبوعية اليدوية إلى لوحات Power BI وحوكمة الوكلاء الذكيين لـ ١,٨٠٠ مستخدم.",
          challenge: "١٥٧ مشروعاً تقنياً متزامناً (ارتفاعاً من ٦١) تُدار عبر تجميع Excel يدوي (نضج أدوات ١٣٪) بالتوازي مع ضغط متزايد لتفعيل الذكاء الاصطناعي بأمان.",
          action: "استبدال التقارير اليدوية بلوحات Power BI وأتمتة سجلات RAID عبر SQL، وإعداد خارطة طريق الحوكمة الرقمية والذكاء الاصطناعي (٥ ركائز وفق NIST AI RMF وسدايا وPDPL) مع ضوابط HITL.",
          outcome: "توفير أكثر من ٤٠ ساعة إدارية شهرياً، ورفع استخدام SAP S/4HANA بنسبة ٢٠٪ عبر تدفقات AI محكومة، وتقييم ٨ مقترحات أمام بوابات سدايا وDGA وEXPRO."
        }
      ]
    }
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderCases() {
    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const pack = CASES_CONTENT[lang];
    const heading = document.getElementById("cases-heading");
    const lead = document.getElementById("cases-lead");
    const grid = document.getElementById("cases-grid");
    if (!grid) return;

    if (heading) heading.textContent = pack.heading;
    if (lead) lead.textContent = pack.lead;

    grid.innerHTML = "";
    pack.items.forEach(function (cs) {
      const details = el("details", "case-card");
      const summary = el("summary", "case-summary");
      const top = el("div", "case-top");
      top.appendChild(el("span", "case-metric", cs.metric));
      const toggle = el("span", "case-toggle", pack.toggleClosed);
      top.appendChild(toggle);
      summary.appendChild(top);
      summary.appendChild(el("h3", "case-title", cs.title));
      summary.appendChild(el("p", "case-hook", cs.hook));
      details.appendChild(summary);

      const body = el("div", "case-body");
      [
        [pack.labels.challenge, cs.challenge],
        [pack.labels.action, cs.action],
        [pack.labels.outcome, cs.outcome]
      ].forEach(function (pair) {
        const block = el("div", "case-block");
        block.appendChild(el("strong", "", pair[0]));
        block.appendChild(el("span", "", pair[1]));
        body.appendChild(block);
      });
      details.appendChild(body);

      details.addEventListener("toggle", function () {
        toggle.textContent = details.open ? pack.toggleOpen : pack.toggleClosed;
      });
      grid.appendChild(details);
    });
  }

  function init() {
    renderCases();
    const observer = new MutationObserver(function () {
      renderCases();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
