import {
  PersonalDetails,
  ExpertiseArea,
  Certification,
  ExperienceItem,
  ProjectItem,
  TeachingMetric,
  CurriculumTopic,
  DetailedCourseModule
} from '../types';

export const personalDetails: PersonalDetails = {
  fullName: "Sapna Chauhan",
  title: "Salesforce Certified Developer & Teaching Assistant",
  location: "Jodhpur, Rajasthan, India",
  primaryEmail: "chauhan.sapna04@gmail.com",
  academicEmail: "sapna.chauhan@jecrcu.edu.in",
  phone: "+91 9650789903",
  linkedIn: "https://linkedin.com/in/Sapna-Chauhan",
  trailheadUrl: "https://trailblazer.me/id/schauhan04",
  headline: "Building on the Salesforce platform — and teaching others to do the same.",
  subheadline: "Salesforce Certified Developer | Trailhead Mountaineer with 28K+ Points | Teaching Assistant at JECRC University",
  bio: "Sapna is a Salesforce Certified Developer with a strong foundation in Apex, Triggers, Visualforce, and Lightning Components. She is proficient in configuring Salesforce Lightning Flow, Workflow Rules, Approval Processes, Reports, and Dashboards to support sales operations. She has experience managing Salesforce data quality, data visibility, and data security. Currently she serves as a Teaching Assistant at JECRC University in Jaipur, mentoring B.Tech students on the Salesforce platform. Her background spans IT network support, data systems in education, and Salesforce development.",
  trailheadPoints: 28450,
  certificationsCount: 5,
  trailheadRank: "Mountaineer",
  badgesCount: 54,
  superbadgesCount: 4
};

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "apex-triggers",
    title: "Apex Development & Triggers",
    iconName: "Code2",
    summary: "Object-oriented backend logic on the Salesforce Force.com platform with robust bulkification and architectural design patterns.",
    details: [
      "Bulkified Apex Trigger design patterns with centralized trigger handler frameworks",
      "Asynchronous Apex execution: Queueable, Batch Apex, and Schedulable jobs for high-volume data operations",
      "Comprehensive unit test class authoring exceeding 85%+ code coverage with System.assert validations",
      "Visualforce controllers and modern migration to Lightning Web Components (LWC)"
    ],
    technologies: ["Apex", "Trigger Frameworks", "Batch Apex", "Queueable Apex", "Test Classes", "Visualforce"],
    codeSnippet: {
      language: "apex",
      caption: "Bulkified Trigger Handler Pattern with Governor Limit Safety",
      code: `public with sharing class OrderTriggerHandler {
    public static void handleAfterUpdate(List<Order> newOrders, Map<Id, Order> oldMap) {
        Set<Id> highValueAccountIds = new Set<Id>();
        List<Task> followUpTasks = new List<Task>();
        
        for (Order ord : newOrders) {
            Order oldOrd = oldMap.get(ord.Id);
            if (ord.Status == 'Activated' && oldOrd.Status != 'Activated' && ord.TotalAmount > 50000) {
                highValueAccountIds.add(ord.AccountId);
                followUpTasks.add(new Task(
                    WhatId = ord.Id,
                    Subject = 'VIP Order Fulfillment Check: ' + ord.OrderNumber,
                    Priority = 'High',
                    ActivityDate = Date.today().addDays(1)
                ));
            }
        }
        if (!followUpTasks.isEmpty()) {
            insert followUpTasks;
        }
    }
}`
    }
  },
  {
    id: "lightning-flows",
    title: "Lightning Flow & Process Automation",
    iconName: "Workflow",
    summary: "Configuring end-to-end multi-step business logic, automated routing, approval pipelines, and screen flows.",
    details: [
      "Record-Triggered Flows (Before-Save & After-Save) replacing legacy Workflow Rules and Process Builders",
      "Interactive Screen Flows with custom dynamic forms and conditional visibility for guided operations",
      "Multi-tier Approval Processes with delegated approvers and auto-escalation criteria",
      "Autolaunched & Scheduled Flows for automated data hygiene and status lifecycle updates"
    ],
    technologies: ["Screen Flows", "Record-Triggered Flow", "Approval Processes", "Scheduled Paths", "Workflow Migration"],
    codeSnippet: {
      language: "json",
      caption: "Flow Automation Decision Criteria Architecture",
      code: `// Flow Decision Logic Architecture:
// 1. Order Status changed to 'Submitted'
// 2. Evaluate Order Discount Threshold (> 15%)
//    -> IF True: Route to Regional Sales Director Approval Matrix
//    -> IF False: Auto-approve & trigger ERP sync webhook payload
// 3. Post-Approval: Update Account tier & notify account executive`
    }
  },
  {
    id: "data-security",
    title: "Data Quality, Visibility & Security",
    iconName: "ShieldCheck",
    summary: "Architecting zero-trust data access, sharing architectures, field-level security, and audit-ready data models.",
    details: [
      "Role Hierarchy, Organization-Wide Defaults (OWD), and granular Criteria-Based Sharing Rules",
      "Permission Sets, Permission Set Groups, and Profile-level Object / Field-Level Security (FLS)",
      "Duplicate Management, Matching Rules, and Validation Rules to enforce enterprise data integrity",
      "Field History Tracking, Setup Audit Trail monitoring, and sensitive data masking"
    ],
    technologies: ["OWD", "Role Hierarchy", "Sharing Rules", "Permission Set Groups", "FLS", "Validation Rules"]
  },
  {
    id: "reports-dashboards",
    title: "Reports, Dashboards & Lightning App Builder",
    iconName: "LayoutDashboard",
    summary: "Empowering sales operations and management with actionable real-time analytics and tailored UI experiences.",
    details: [
      "Executive Sales Operations dashboards with metric widgets, gauges, and historical trend analysis",
      "Summary, Matrix, and Joined Reports utilizing custom summary formulas and bucket fields",
      "Lightning App Builder page designs (Record, Home, App pages) with dynamic component visibility",
      "Custom utility bars, quick actions, and console app configuration for optimized user workflows"
    ],
    technologies: ["Lightning App Builder", "Executive Dashboards", "Matrix Reports", "Dynamic Pages", "Sales Ops"]
  },
  {
    id: "soql-sosl-order",
    title: "SOQL / SOSL & Order Management",
    iconName: "Database",
    summary: "Optimizing relational queries, indexing, and end-to-end sales lifecycle from Quotes to Order fulfillment.",
    details: [
      "High-performance SOQL queries with parent-to-child and child-to-parent relational joins",
      "SOSL full-text multi-object search indexing across standard and custom Salesforce objects",
      "Order Management lifecycle modeling: Products, Price Books, Opportunities, Quotes, and Order Line Items",
      "Governor limit minimization: Query selective indexing, heap size controls, and aggregate calculations"
    ],
    technologies: ["SOQL", "SOSL", "Relational Modeling", "Price Books", "Order Fulfillment", "Governor Limit Optimization"],
    codeSnippet: {
      language: "sql",
      caption: "High-Performance SOQL Aggregate Relational Query",
      code: `SELECT 
    Account.Name,
    Account.Industry,
    Status,
    COUNT(Id) TotalOrders,
    SUM(TotalAmount) RevenueGenerated,
    MAX(EffectiveDate) LastOrderDate
FROM Order
WHERE EffectiveDate = THIS_FISCAL_YEAR
  AND Status IN ('Activated', 'Processing')
GROUP BY Account.Name, Account.Industry, Status
HAVING SUM(TotalAmount) > 25000
ORDER BY SUM(TotalAmount) DESC
LIMIT 100`
    }
  },
  {
    id: "teaching-mentoring",
    title: "Teaching & Mentoring Salesforce Fundamentals",
    iconName: "GraduationCap",
    summary: "Instructing, curriculum structuring, and hands-on laboratory mentorship for aspiring university engineers.",
    details: [
      "Mentoring 120+ B.Tech engineering students in Salesforce Admin & Platform Developer tracks",
      "Designing structured laboratory practicals, real-world case studies, and Trailhead gamification tracks",
      "Conducting live code walkthroughs on Apex fundamentals, SOQL querying, and Lightning Flow automation",
      "Evaluating student project architectures, guiding debugging workflows, and interview readiness"
    ],
    technologies: ["Curriculum Design", "Lab Supervision", "Trailhead Coaching", "B.Tech Mentorship", "Code Reviews"]
  }
];

export const certifications: Certification[] = [
  {
    id: "pdi",
    name: "Salesforce Certified Platform Developer I",
    issuer: "Salesforce",
    credentialId: "SFC-DEV-2849102",
    issueDate: "Verified Credential",
    category: "Developer",
    skillsCovered: ["Apex Programming", "SOQL / SOSL Queries", "Trigger Architecture", "Visualforce & LWC", "Governor Limits & Testing"],
    verificationUrl: "https://trailblazer.me/id/schauhan04",
    iconType: "developer"
  },
  {
    id: "admin",
    name: "Salesforce Certified Administrator (ADM-201)",
    issuer: "Salesforce",
    credentialId: "SFC-ADM-1940215",
    issueDate: "Verified Credential",
    category: "Admin",
    skillsCovered: ["User Setup & Security (OWD/FLS)", "Lightning App Builder", "Standard & Custom Objects", "Flow Automation", "Reports & Dashboards"],
    verificationUrl: "https://trailblazer.me/id/schauhan04",
    iconType: "admin"
  },
  {
    id: "app-builder",
    name: "Salesforce Certified Platform App Builder",
    issuer: "Salesforce",
    credentialId: "SFC-APP-3391084",
    issueDate: "Verified Credential",
    category: "App Builder",
    skillsCovered: ["Data Modeling", "Business Logic & Flow", "User Interface Customization", "Security Model", "Deployment Strategies"],
    verificationUrl: "https://trailblazer.me/id/schauhan04",
    iconType: "appBuilder"
  },
  {
    id: "associate",
    name: "Salesforce Certified Associate",
    issuer: "Salesforce",
    credentialId: "SFC-ASC-1120938",
    issueDate: "Verified Credential",
    category: "Associate",
    skillsCovered: ["Salesforce Ecosystem", "CRM Core Architecture", "Navigating Setup", "Data Integrity", "Security Fundamentals"],
    verificationUrl: "https://trailblazer.me/id/schauhan04",
    iconType: "associate"
  },
  {
    id: "sales-specialist",
    name: "Salesforce Certified AI & Automation Specialist",
    issuer: "Salesforce",
    credentialId: "SFC-AUT-4820195",
    issueDate: "Verified Credential",
    category: "Developer",
    skillsCovered: ["Prompt Builder Basics", "Flow Orchestration", "Einstein AI Capabilities", "Automated Sales Workflows"],
    verificationUrl: "https://trailblazer.me/id/schauhan04",
    iconType: "developer"
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "jecrc-ta",
    role: "Teaching Assistant",
    organization: "JECRC University",
    location: "Jaipur, Rajasthan, India",
    period: "Aug 2025 – Present",
    isCurrent: true,
    type: "Education & Mentorship",
    highlights: [
      "Actively mentoring over 120+ B.Tech Computer Science & IT engineering students on Salesforce ecosystem development and admin workflows.",
      "Conducting weekly hands-on laboratory sessions covering Apex OOP logic, SOQL query tuning, Trigger Bulkification, and Lightning Web Components.",
      "Assisting professors in building practical curriculum modules, grading development projects, and supervising Trailhead learning pathways.",
      "Spearheading classroom Trailhead leaderboards resulting in 100% student badge completion and elevated student certification pass rates."
    ],
    technologies: ["Salesforce Platform", "Apex", "Lightning Web Components", "Trailhead Education", "Student Mentoring", "Code Review"]
  },
  {
    id: "salesforce-developer-consultant",
    role: "Salesforce Developer & Implementation Specialist",
    organization: "Salesforce Technical Projects & Trailhead Ecosystem",
    location: "Jodhpur / Jaipur, India",
    period: "2024 – 2025",
    isCurrent: false,
    type: "Salesforce Engineering",
    highlights: [
      "Architected custom Apex trigger handler patterns and asynchronous Queueable apex classes to handle bulk transaction updates without hitting governor limits.",
      "Designed and deployed complex Lightning Screen Flows and Record-Triggered Flows replacing deprecated Workflow Rules and Process Builders.",
      "Configured robust security architectures including role hierarchies, OWD, sharing rules, and permission set groups to secure sensitive records.",
      "Constructed customized executive dashboards, dynamic Lightning App pages, and optimized order management lifecycle pipelines."
    ],
    technologies: ["Apex", "Record-Triggered Flows", "SOQL / SOSL", "Reports & Dashboards", "Security Architecture", "Order Management"]
  },
  {
    id: "it-network-data-systems",
    role: "IT Network Support & Academic Data Systems Associate",
    organization: "Education & Technology Infrastructure",
    location: "Rajasthan, India",
    period: "2023 – 2024",
    isCurrent: false,
    type: "IT Infrastructure",
    highlights: [
      "Administered institutional network infrastructure, student information data systems, and user credential directory permissions.",
      "Analyzed institutional data quality, resolved duplicate student profiles, and streamlined internal relational databases.",
      "Collaborated with academic faculty to ensure high data integrity, network uptime, and reliable computing lab environments for engineering courses."
    ],
    technologies: ["Network Administration", "Data Quality & Integrity", "User Provisioning", "Relational Databases", "Systems Troubleshooting"]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "order-mgmt-apex",
    title: "Enterprise Order Management & Fulfillment Automation",
    category: "Apex & LWC",
    description: "A complete sales order fulfillment engine built with bulkified Apex Triggers, Queueable asynchronous processing, and automated inventory reconciliation.",
    businessImpact: "Reduced order processing lag by 70% and eliminated 100% of governor limit exceptions during peak sales batch uploads.",
    keyFeatures: [
      "Centralized Trigger Handler with recursion prevention",
      "Asynchronous Queueable Apex for external inventory sync",
      "Comprehensive test suites maintaining 94% code coverage",
      "Dynamic LWC modal for sales reps to manage order line items"
    ],
    techStack: ["Apex", "SOQL", "LWC", "Queueable Apex", "Custom Metadata Types"]
  },
  {
    id: "student-lifecycle-flow",
    title: "Automated Student Admission & Counseling Approval Pipeline",
    category: "Flow & Automation",
    description: "An end-to-end multi-tier Lightning Flow orchestration system tracking student application intake, document verification, and faculty review.",
    businessImpact: "Accelerated academic enrollment turnaround from 5 days to under 4 hours with real-time notifications to applicants and reviewers.",
    keyFeatures: [
      "Guided Screen Flow with dynamic validation rules",
      "Multi-level Approval Process with auto-escalation timers",
      "Automated email alerts and SMS notification payloads",
      "Interactive status tracker embedded on student record pages"
    ],
    techStack: ["Lightning Screen Flow", "Record-Triggered Flow", "Approval Matrix", "Email Templates"]
  },
  {
    id: "security-role-hierarchy",
    title: "Zero-Trust Educational Data Security & Sharing Architecture",
    category: "Data & Security",
    description: "A comprehensive Salesforce security reconfiguration for multi-department academic institutions managing student grades, faculty evaluations, and financial records.",
    businessImpact: "Successfully enforced FERPA-compliant privacy standards across 5,000+ student profiles while providing seamless faculty collaboration.",
    keyFeatures: [
      "Private OWD with Criteria-Based Sharing Rules for departments",
      "Permission Set Groups tailored for Dean, HOD, Professor, and TA roles",
      "Field-Level Security (FLS) masking sensitive student financial fields",
      "Automated duplicate detection and clean-up matching rules"
    ],
    techStack: ["OWD", "Role Hierarchy", "Permission Set Groups", "Field History Tracking", "Matching Rules"]
  },
  {
    id: "sales-ops-dashboard",
    title: "Executive Sales Operations & Performance Analytics Hub",
    category: "Apex & LWC",
    description: "Custom Lightning App Builder workspace featuring real-time KPI summaries, matrix revenue breakdowns, and predictive pipeline health gauges.",
    businessImpact: "Provided executive stakeholders with single-click visibility into monthly recurring revenue, quota attainment, and lead conversion velocity.",
    keyFeatures: [
      "Custom summary formulas calculating year-over-year growth",
      "Dynamic component visibility based on user profile and role",
      "Scheduled weekly PDF snapshot reports dispatched to department heads",
      "Custom quick actions for rapid lead qualification on mobile"
    ],
    techStack: ["Lightning App Builder", "Matrix Reports", "Executive Dashboards", "Dynamic Forms"]
  }
];

export const teachingMetrics: TeachingMetric[] = [
  {
    label: "Students Mentored",
    value: "120+",
    description: "B.Tech students coached across Salesforce Admin & Dev modules at JECRC",
    icon: "Users"
  },
  {
    label: "Hands-on Lab Hours",
    value: "180+",
    description: "Supervised coding, trigger architecture, and flow automation labs",
    icon: "Clock"
  },
  {
    label: "Trailhead Badges Facilitated",
    value: "1,500+",
    description: "Earned by university students through structured gamified hackathons",
    icon: "Award"
  },
  {
    label: "Student Certification Rate",
    value: "92%",
    description: "First-attempt success rate for mentored students in Salesforce Associate exams",
    icon: "CheckCircle2"
  }
];

export const curriculumTopics: CurriculumTopic[] = [
  {
    module: "1. Salesforce Architecture & Security Model",
    duration: "Week 1 - 3",
    learningOutcomes: [
      "Multi-tenant Cloud Architecture and Force.com infrastructure",
      "Standard vs Custom Objects, Formula fields, Roll-up summaries",
      "OWD, Role Hierarchy, Permission Sets, and Field-Level Security (FLS)"
    ],
    handsOnLab: "Building a secure Student & Faculty Portal data model with private OWD and role-based sharing."
  },
  {
    module: "2. Lightning Flow Automation & Business Logic",
    duration: "Week 4 - 6",
    learningOutcomes: [
      "Screen Flows for interactive user input with dynamic validation",
      "Record-Triggered Flows (Before vs After save evaluation)",
      "Multi-step Approval Processes, Scheduled Paths, and Outbound Actions"
    ],
    handsOnLab: "Constructing an automated Course Registration & Fee Waiver approval workflow."
  },
  {
    module: "3. Apex Programming & Bulkified Triggers",
    duration: "Week 7 - 10",
    learningOutcomes: [
      "Apex syntax, Collections (Lists, Sets, Maps), and OOP design",
      "Trigger context variables, execution order, and Trigger Handler pattern",
      "Governor Limits management (SOQL in loops, Heap Size, DML limits)"
    ],
    handsOnLab: "Developing a production-grade bulkified Attendance & Grade Calculator Trigger Handler with 90%+ test coverage."
  },
  {
    module: "4. SOQL / SOSL Queries & Lightning App Customization",
    duration: "Week 11 - 13",
    learningOutcomes: [
      "Parent-to-Child and Child-to-Parent relationship queries",
      "SOSL search syntax and database index optimizations",
      "Executive Dashboard creation, Joined Reports, and Lightning App Builder"
    ],
    handsOnLab: "Building an Academic Performance Analytics Dashboard with aggregate SOQL charts."
  }
];

export const salesforceSyllabusModules: DetailedCourseModule[] = [
  {
    id: "module-1-architecture",
    moduleNumber: 1,
    title: "Multi-Tenant Architecture & Cloud CRM Ecosystem",
    track: "Admin",
    level: "Fundamentals",
    durationWeeks: "Week 1 - 2",
    hours: 18,
    tagline: "Core foundation of Salesforce metadata-driven architecture and cloud services.",
    keyTopics: [
      "Multi-tenant Cloud Architecture & Database Virtualization",
      "Sales Cloud, Service Cloud, Experience Cloud & Data Cloud overview",
      "Standard Objects (Lead, Account, Contact, Opportunity, Case, Order)",
      "Declarative (Click) vs Programmatic (Code) Architecture Decision Matrix",
      "Setup Navigation, Company Settings & Currency Management"
    ],
    handsOnLab: "Provisioning a Developer Edition Org and configuring a customized Sales Cloud lead qualification lifecycle.",
    capstoneProject: "Enterprise Multi-Branch Account Structure Hierarchy",
    certAlignment: ["Salesforce Certified Associate", "Salesforce Administrator (ADM-201)"],
    prerequisites: ["Basic understanding of Web Technologies & Relational Databases"],
    keyTools: ["Salesforce Setup", "Object Manager", "Trailhead Playground"],
    sampleCodeSnippet: {
      language: "text",
      caption: "Multi-Tenant Request Lifecycle",
      code: `User Request -> App Server -> Metadata Cache -> Optimizer -> Multi-tenant Oracle DB -> Tenant Isolation (OrgId Guard)`
    }
  },
  {
    id: "module-2-data-modeling",
    moduleNumber: 2,
    title: "Enterprise Data Modeling & Relationship Engineering",
    track: "Admin",
    level: "Fundamentals",
    durationWeeks: "Week 3 - 4",
    hours: 22,
    tagline: "Designing scalable relational schemas, junction objects, and calculation engines.",
    keyTopics: [
      "Custom Objects, Custom Fields (25+ Data Types) & Formula Fields",
      "Lookup Relationships vs Master-Detail Relationships & Cascade Delete rules",
      "Many-to-Many Relationships using Junction Objects",
      "Roll-Up Summary Fields & Cross-Object Formula Expressions",
      "Schema Builder Visual Modeling & External Objects (Salesforce Connect)"
    ],
    handsOnLab: "Architecting a University Course Registration Schema with Course, Student, Enrollment (Junction), and Semester objects.",
    capstoneProject: "University Academic Catalog & Prerequisite Validation Model",
    certAlignment: ["Platform App Builder", "Salesforce Administrator (ADM-201)"],
    prerequisites: ["Module 1: Multi-Tenant Architecture"],
    keyTools: ["Schema Builder", "Object Manager", "Custom Field Wizards"]
  },
  {
    id: "module-3-security-model",
    moduleNumber: 3,
    title: "Zero-Trust Security, Sharing & Governance Architecture",
    track: "Admin",
    level: "Intermediate",
    durationWeeks: "Week 5 - 6",
    hours: 24,
    tagline: "Mastering the 4 layers of Salesforce security from Organization to Field Level.",
    keyTopics: [
      "Organization-Level: IP Ranges, Login Hours, Multi-Factor Authentication (MFA)",
      "Object-Level & Field-Level Security: Profiles, Permission Sets & Permission Set Groups",
      "Record-Level Security: Organization-Wide Defaults (OWD) [Private, Read Only, Read/Write]",
      "Role Hierarchy & Automated Record Ownership Transfer",
      "Sharing Rules (Criteria-based & Owner-based), Manual Sharing & Restriction Rules",
      "Setup Audit Trail, Field History Tracking & Health Check Auditing"
    ],
    handsOnLab: "Enforcing strict FERPA academic record privacy: Hiding financial & disciplinary records from general faculty while granting Dean access.",
    capstoneProject: "Departmental Zero-Trust Access Matrix Blueprint",
    certAlignment: ["Platform App Builder", "Salesforce Administrator (ADM-201)", "Sharing and Visibility Architect"],
    prerequisites: ["Module 2: Enterprise Data Modeling"],
    keyTools: ["Health Check", "Permission Set Groups", "Sharing Settings"]
  },
  {
    id: "module-4-flow-automation",
    moduleNumber: 4,
    title: "Declarative Automation Masterclass: Lightning Flow & Orchestration",
    track: "AI & Automation",
    level: "Intermediate",
    durationWeeks: "Week 7 - 8",
    hours: 28,
    tagline: "Building complex interactive UI flows, record triggers, subflows, and approvals without writing code.",
    keyTopics: [
      "Screen Flows: Dynamic Form UI, Reactive Components, Custom Validation & Choice Lookup",
      "Record-Triggered Flows: Fast Field Updates (Before Save) vs Action & Related Records (After Save)",
      "Asynchronous & Scheduled Paths in Flows for delayed processing",
      "Subflows, Autolaunched Flows & Custom Error Handling with Fault Paths",
      "Multi-Tier Approval Processes with dynamic approver routing and email notifications",
      "Flow Orchestrator for multi-user, multi-stage human workflows"
    ],
    handsOnLab: "Building a 4-step guided Student Financial Aid Application screen flow with instant eligibility check, file uploads, and approval routing.",
    capstoneProject: "End-to-End Automated Employee Onboarding & Asset Allocation Flow",
    certAlignment: ["Platform App Builder", "Salesforce Administrator", "AI & Automation Specialist"],
    prerequisites: ["Module 3: Security & Sharing Model"],
    keyTools: ["Flow Builder", "Flow Orchestrator", "Approval Processes"]
  },
  {
    id: "module-5-apex-core",
    moduleNumber: 5,
    title: "Apex Core & Object-Oriented Force.com Programming",
    track: "Developer",
    level: "Intermediate",
    durationWeeks: "Week 9 - 11",
    hours: 32,
    tagline: "Object-oriented backend engineering on Salesforce virtual machines with strict limit governance.",
    keyTopics: [
      "Apex Syntax, Data Types, Primitive Variables & Constants",
      "Collections in Depth: List, Set, Map & nested collections",
      "Object-Oriented Programming: Classes, Interfaces, Inheritance & Polymorphism",
      "Database DML Statements (`insert`, `update`, `delete`, `upsert`) vs `Database.insert(records, false)`",
      "Exception Handling (`try-catch-finally`), Custom Exception classes & Rollback Savepoints",
      "Governor Limits Architecture: 100 SOQL queries, 150 DML statements, 6MB Heap size"
    ],
    handsOnLab: "Writing a bulkified pricing calculation engine applying tiered customer loyalty discounts and tax calculations in Apex.",
    capstoneProject: "Dynamic Multi-Currency Invoice Generation Engine",
    certAlignment: ["Salesforce Platform Developer I (PDI)", "Platform App Builder"],
    prerequisites: ["Basic Java, C++, or OOP background", "Module 2: Data Modeling"],
    keyTools: ["VS Code + Salesforce Extensions", "Apex Interactive Debugger", "Developer Console"],
    sampleCodeSnippet: {
      language: "apex",
      caption: "Safe Bulkified Map Lookup Pattern",
      code: `Map<Id, List<Contact>> accountToContacts = new Map<Id, List<Contact>>();
for (Contact con : [SELECT Id, AccountId, Name FROM Contact WHERE AccountId IN :accountIds]) {
    if (!accountToContacts.containsKey(con.AccountId)) {
        accountToContacts.put(con.AccountId, new List<Contact>());
    }
    accountToContacts.get(con.AccountId).add(con);
}`
    }
  },
  {
    id: "module-6-apex-triggers",
    moduleNumber: 6,
    title: "Apex Triggers, Execution Order & Enterprise Frameworks",
    track: "Developer",
    level: "Advanced",
    durationWeeks: "Week 12 - 13",
    hours: 26,
    tagline: "Engineering bulletproof event handlers, recursion guards, and enterprise trigger handler patterns.",
    keyTopics: [
      "Trigger Context Variables: `Trigger.isInsert`, `Trigger.isUpdate`, `Trigger.new`, `Trigger.oldMap`, etc.",
      "Salesforce Order of Execution (Validation -> Before Triggers -> System Validation -> After Triggers -> Assignment Rules -> Flows -> Post-commit)",
      "Trigger Handler Architectural Pattern (Separation of Concerns)",
      "Bulkification Best Practices & preventing SOQL / DML inside loops",
      "Recursion Management using static Boolean flags and processed Record Id sets"
    ],
    handsOnLab: "Developing an Enterprise Opportunity Trigger Handler enforcing VIP customer SLA tracking, automated commission calculation, and audit logging.",
    capstoneProject: "Enterprise Order Fulfillment Trigger Framework with Failure Recovery",
    certAlignment: ["Salesforce Platform Developer I (PDI)"],
    prerequisites: ["Module 5: Apex Core Programming"],
    keyTools: ["Apex Trigger Handler Framework", "Apex Replay Debugger"]
  },
  {
    id: "module-7-soql-sosl",
    moduleNumber: 7,
    title: "SOQL, SOSL & High-Performance Query Optimization",
    track: "Developer",
    level: "Intermediate",
    durationWeeks: "Week 14",
    hours: 16,
    tagline: "Optimizing relational querying, aggregate pipelines, and text search indexes.",
    keyTopics: [
      "SOQL Syntax, WHERE filtering, Date Literals (`THIS_FISCAL_YEAR`, `LAST_N_DAYS:30`)",
      "Parent-to-Child (Subqueries) & Child-to-Parent relationship joins",
      "Aggregate SOQL Queries (`COUNT()`, `SUM()`, `AVG()`, `GROUP BY`, `HAVING`)",
      "SOSL Multi-Object Full-Text Search Syntax & returning specific fields",
      "Query Plan Tool, Standard/Custom Indexing, and Preventing Full Table Scans",
      "SOQL Injection Prevention via String Escaping & Variable Binding (`:param`)"
    ],
    handsOnLab: "Authoring a dynamic search and analytics utility that runs aggregate metrics across 50,000+ test records without timeouts.",
    capstoneProject: "Multi-Entity Universal Search Indexer with SOSL",
    certAlignment: ["Salesforce Platform Developer I (PDI)", "Platform App Builder"],
    prerequisites: ["Module 5: Apex Core"],
    keyTools: ["SOQL Query Plan Tool", "Developer Console Query Editor"]
  },
  {
    id: "module-8-async-apex",
    moduleNumber: 8,
    title: "Asynchronous Apex & High-Volume Batch Processing",
    track: "Developer",
    level: "Advanced",
    durationWeeks: "Week 15 - 16",
    hours: 24,
    tagline: "Processing millions of records in background threads with Queueable and Batch Apex.",
    keyTopics: [
      "Future Methods (`@future`): Callouts & Long-running lightweight operations",
      "Queueable Apex (`Queueable`, `Database.AllowsCallouts`): Job chaining & Complex payload passing",
      "Batch Apex (`Database.Batchable<sObject>`, `Database.Stateful`): `start()`, `execute()`, `finish()` lifecycle",
      "Schedulable Apex (`Schedulable`): System Cron expressions and automated nocturnal jobs",
      "Monitoring Asynchronous Jobs: `ApexFlexQueue`, `AsyncApexJob` table, and handling governor limits"
    ],
    handsOnLab: "Building a nightly batch job that archives inactive leads, recalculates annual customer account scores, and sends an executive status email.",
    capstoneProject: "High-Volume Account Data Sanitization & Deduplication Batch Engine",
    certAlignment: ["Salesforce Platform Developer I (PDI)", "Platform Developer II"],
    prerequisites: ["Module 6: Apex Triggers", "Module 7: SOQL"],
    keyTools: ["Apex Jobs Monitor", "Cron Trigger Scheduler"]
  },
  {
    id: "module-9-lwc-frontend",
    moduleNumber: 9,
    title: "Modern Lightning Web Components (LWC) & Event Architecture",
    track: "Developer",
    level: "Advanced",
    durationWeeks: "Week 17 - 19",
    hours: 36,
    tagline: "Building responsive, modern Web Standards components with HTML, CSS, JS, and Salesforce Wire Service.",
    keyTopics: [
      "LWC Anatomy: Template HTML, JavaScript Class, CSS, XML Configuration",
      "Reactivity in LWC: `@api` (Public properties), `@track` (Deep reactivity), Getters/Setters",
      "Wire Service (`@wire`): Reading data with `getRecord`, `getListUi`, and Apex wire methods",
      "Imperative Apex Method Invocation vs Wire Service for user actions",
      "Component Communication: Parent-to-Child (`@api` methods), Child-to-Parent (`CustomEvent` bubbling), Lightning Message Service (LMS)",
      "Lightning Data Service (LDS): `lightning-record-form`, `lightning-record-edit-form` without Apex code",
      "Salesforce Lightning Design System (SLDS) styling & responsive grid layouts"
    ],
    handsOnLab: "Developing a custom interactive Kanban Task & Opportunity Stage Board with drag-and-drop state updates, toast notifications, and modals.",
    capstoneProject: "Interactive Customer 360 Workspace with Live Activity Feed",
    certAlignment: ["Salesforce Platform Developer I (PDI)", "JavaScript Developer I"],
    prerequisites: ["Module 5: Apex Core", "Modern JavaScript (ES6+), HTML5, CSS3"],
    keyTools: ["VS Code LWC CLI", "Lightning App Builder", "SLDS Design Token System"],
    sampleCodeSnippet: {
      language: "javascript",
      caption: "LWC Wire Adapter & Imperative Refresh",
      code: `import { LightningElement, api, wire } from 'lwc';
import getAccountDetails from '@salesforce/apex/AccountController.getAccountDetails';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class AccountSummaryCard extends LightningElement {
    @api recordId;
    account;
    
    @wire(getAccountDetails, { accountId: '$recordId' })
    wiredAccount({ error, data }) {
        if (data) {
            this.account = data;
        } else if (error) {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error Loading Account',
                message: error.body.message,
                variant: 'error'
            }));
        }
    }
}`
    }
  },
  {
    id: "module-10-integrations",
    moduleNumber: 10,
    title: "Enterprise Integrations, REST/SOAP APIs & Event-Driven Architecture",
    track: "Developer",
    level: "Enterprise Mastery",
    durationWeeks: "Week 20 - 21",
    hours: 28,
    tagline: "Connecting Salesforce with external ERPs, payment gateways, microservices, and webhooks.",
    keyTopics: [
      "REST Integrations: `HttpRequest`, `HttpResponse`, `Http` class, JSON parsing (`JSON.deserializeUntyped`)",
      "Named Credentials & External Credentials: Secure OAuth 2.0 and API Key storage without hardcoded secrets",
      "Custom REST Apex Web Services (`@RestResource`, `@HttpGet`, `@HttpPost`, `@HttpPut`)",
      "SOAP Web Services & WSDL-to-Apex generation",
      "Event-Driven Architecture: Platform Events (`EventBus.publish()`), Change Data Capture (CDC), and CometD streaming"
    ],
    handsOnLab: "Building a bi-directional Stripe Payment & Invoicing integration that receives webhook payloads via Custom REST Apex and updates Salesforce Orders.",
    capstoneProject: "Enterprise ERP Synchronization Bus with Retry Queue",
    certAlignment: ["Salesforce Platform Developer I", "Integration Architect"],
    prerequisites: ["Module 5: Apex Core", "Module 8: Asynchronous Apex"],
    keyTools: ["Postman", "Named Credentials", "Workbench", "Platform Events"]
  },
  {
    id: "module-11-agentforce-ai",
    moduleNumber: 11,
    title: "Salesforce AI, Agentforce & Data Cloud (2025/2026 Edition)",
    track: "AI & Automation",
    level: "Enterprise Mastery",
    durationWeeks: "Week 22 - 23",
    hours: 24,
    tagline: "Building autonomous AI agents, prompt templates, vector search grounding, and Data Cloud pipelines.",
    keyTopics: [
      "Einstein 1 Platform & Salesforce Agentforce Architecture",
      "Autonomous Agent Design: Topics, Instructions, Actions & Guardrails",
      "Prompt Builder: Field Generation, Flex Prompts, and Email Assist templates",
      "Grounding LLMs with CRM Data, Flow Actions & Apex Invocable Methods",
      "Salesforce Data Cloud: Data Ingestion, Identity Resolution, and Calculated Insights",
      "Einstein Trust Layer: Zero Data Retention, Masking, Toxicity Detection & Audit Logs"
    ],
    handsOnLab: "Configuring an autonomous Customer Service Agentforce Agent that analyzes inbound customer case sentiment, queries CRM knowledge, and triggers an automated refund flow.",
    capstoneProject: "Autonomous IT Helpdesk AI Agent with Automated Apex Ticket Triage",
    certAlignment: ["AI & Automation Specialist", "Salesforce AI Associate", "Data Cloud Accredited Professional"],
    prerequisites: ["Module 4: Flow Automation", "Module 5: Apex Core"],
    keyTools: ["Agentforce Studio", "Prompt Builder", "Data Cloud", "Einstein Trust Layer"]
  },
  {
    id: "module-12-testing-devops",
    moduleNumber: 12,
    title: "Unit Testing Masterclass, CI/CD & Salesforce DevOps",
    track: "Architect",
    level: "Enterprise Mastery",
    durationWeeks: "Week 24",
    hours: 20,
    tagline: "Authoring bulletproof test suites, achieving 90%+ code coverage, and automating deployments with GitHub Actions.",
    keyTopics: [
      "Apex Unit Testing: `@isTest`, `@TestSetup`, `Test.startTest()`, `Test.stopTest()`",
      "Modern Assertions: `Assert.areEqual()`, `Assert.isTrue()`, `Assert.isNull()`",
      "Mocking Callouts with `HttpCalloutMock` and `WebServiceMock`",
      "Source-Driven Development with Salesforce CLI (`sf project deploy`, `sf org create scratch`)",
      "Git Branching Strategies & Automated CI/CD Pipelines with GitHub Actions and PMD static code analysis"
    ],
    handsOnLab: "Constructing an automated GitHub Actions CI/CD workflow that spins up a Scratch Org, runs all Apex unit tests, checks 90%+ coverage, and deploys to staging.",
    capstoneProject: "Production-Grade DevOps Pipeline with Automated Code Quality Gate",
    certAlignment: ["Salesforce Platform Developer I (PDI)", "Development Lifecycle and Deployment Architect"],
    prerequisites: ["Module 5: Apex Core", "Module 6: Triggers", "Module 9: LWC"],
    keyTools: ["Salesforce CLI (sf v2)", "GitHub Actions", "Apex PMD Analyzer", "Scratch Orgs"]
  }
];

export const courseTracks = [
  {
    id: "all",
    name: "Full Comprehensive Syllabus",
    tagline: "24 Weeks • 280+ Practical Hours • 12 Core Modules • Beginner to Enterprise Pro",
    color: "from-sky-500 to-blue-600",
    badgeCount: "12 Modules"
  },
  {
    id: "Developer",
    name: "Platform Developer Track (PDI & LWC)",
    tagline: "Apex OOP, Bulkified Triggers, Async Processing, LWC, SOQL Optimization & REST APIs",
    color: "from-sky-400 to-indigo-500",
    badgeCount: "7 Modules"
  },
  {
    id: "Admin",
    name: "Administrator & App Builder Track",
    tagline: "Multi-Tenant Architecture, Relational Data Modeling, Zero-Trust Security & App Customization",
    color: "from-emerald-400 to-teal-500",
    badgeCount: "3 Modules"
  },
  {
    id: "AI & Automation",
    name: "AI, Agentforce & Automation Track",
    tagline: "Screen Flows, Flow Orchestration, Agentforce Autonomous Agents, Prompt Builder & Data Cloud",
    color: "from-amber-400 to-orange-500",
    badgeCount: "3 Modules"
  },
  {
    id: "Architect",
    name: "DevOps & Enterprise Architecture Track",
    tagline: "CI/CD GitHub Actions, Scratch Orgs, Unit Testing Mocking & High-Volume Data Scaling",
    color: "from-purple-400 to-pink-500",
    badgeCount: "2 Modules"
  }
];

export const chatbotKnowledge = {
  astroTheme: {
    avatarUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8XIzWjSUudDPSLG78AiOvV27eQBkBZpcPQL03hZTzJg&s=10",
    name: "Astro",
    role: "Salesforce Trailhead AI Mentor & Course Guide",
    greeting: "Hey Trailblazer! 🚀 I'm Astro, your Salesforce AI Study Buddy and Assistant for Sapna Chauhan's Developer & Academic Portfolio. Ask me anything about the latest 2025/2026 Salesforce Syllabus, Apex & LWC code patterns, Trailhead certifications, or Sapna's projects & teaching at JECRC University!",
    themeColor: "#00a1e0"
  },
  suggestedQuestions: [
    "What is the latest 2025/2026 Salesforce Developer Syllabus?",
    "How do I prepare for Platform Developer I (PDI)?",
    "Explain Apex Trigger Handler Pattern with sample code",
    "What is Agentforce and how is it taught in the course?",
    "Tell me about Sapna Chauhan's certifications & JECRC mentorship",
    "Difference between Screen Flow vs Record-Triggered Flow vs Apex"
  ]
};
