/**
 * ============================================================================
 * MANTHAN BHADALIYA — CENTRALIZED PORTFOLIO CONFIGURATION
 * ============================================================================
 * Every editable personal detail, social URL, resume path, image path, project
 * repository link, live demo link, and publication URL lives in this single file.
 *
 * Quick customization checklist:
 *   1. Update `profile.email` with your real email and set `isEmailPlaceholder: false`.
 *   2. Add your resume PDF at `public/Manthan_Bhadaliya_Resume.pdf` and set
 *      `profile.resumeAvailable: true`.
 *   3. Drop your portrait photo at `public/profile.jpg` (optional) and change
 *      `profile.avatar` from '/images/avatar-placeholder.png' to '/profile.jpg'.
 *   4. Add individual `githubUrl` / `demoUrl` values on any project below.
 *   5. Once SmartCom 2026 publishes, update `research.featured.publicationUrl`.
 * ============================================================================
 */

export type ProjectCategory =
  | 'AWS & Cloud'
  | 'Full Stack'
  | 'Mobile'
  | 'AI & DevOps';

export interface ArchNode {
  id: string;
  label: string;
  sublabel?: string;
  tone?: 'cloud' | 'cyan' | 'indigo' | 'emerald' | 'amber' | 'neutral';
  icon?:
    | 'activity'
    | 'trail'
    | 'event'
    | 'lambda'
    | 'db'
    | 'alert'
    | 'api'
    | 'globe'
    | 'shield'
    | 'server'
    | 'scale'
    | 'file'
    | 'scan'
    | 'brain'
    | 'search'
    | 'lock'
    | 'users'
    | 'container'
    | 'layers';
}

export interface ArchitectureColumn {
  /** Optional small heading above stacked nodes (e.g., "Availability Zone 1") */
  groupLabel?: string;
  /** Optional dashed boundary around stacked nodes for VPC / AZ feel */
  groupTone?: 'cloud' | 'cyan' | 'indigo' | 'emerald' | 'neutral';
  nodes: ArchNode[];
}

export interface ArchitectureSpec {
  caption: string;
  columns: ArchitectureColumn[];
  /** Optional secondary/auxiliary flow rendered neatly beneath main pipeline */
  secondaryFlow?: {
    label: string;
    nodes: ArchNode[];
  };
  /** Optional architectural highlight notes under diagram */
  notes?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle?: string;
  featured: boolean;
  /** Primary display tag(s) shown on the card */
  badges: string[];
  /** Filter bucket for Part B (and cross-reference) */
  category: ProjectCategory;
  /** Accent color theme for subtle top highlight / borders */
  accent: 'sky' | 'cyan' | 'indigo' | 'emerald' | 'amber';
  /** Optional generated raster image inside `public/images/` */
  coverImage?: string;
  /** One-line card summary */
  summary: string;
  /** Detailed modal overview */
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture: ArchitectureSpec;
  /** Mandatory disclaimers or context notes (e.g. academic non-clinical note) */
  disclaimer?: string;
  /** Highlight ribbon (e.g. "Hackathon Top 50", "Internship Project") */
  highlight?: string;
  /** EDIT: Replace `null` with your GitHub repository URL when ready */
  githubUrl: string | null;
  /** EDIT: Replace `null` with your live demo URL when ready */
  demoUrl: string | null;
  /** Optional custom status label if URLs are not yet published */
  linkStatusNote?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  code: string;
  accent: 'sky' | 'cyan' | 'indigo' | 'emerald' | 'slate';
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  detail?: string;
  highlight?: boolean;
}

export interface AchievementItem {
  title: string;
  organization: string;
  description: string;
  badge?: string;
}

export const PORTFOLIO = {
  profile: {
    brandMark: 'MB',
    fullName: 'Manthan Bhadaliya',
    legalName: 'Bhadaliya Manthan Tapanbhai',
    firstName: 'Manthan',
    statusPill: 'AWS Certified Cloud Practitioner (CLF-C02) · B.Tech IT 2023–2027',
    roleLine:
      'Cloud Engineer · AWS Certified · DevOps & Full-Stack Developer',
    heroIntro:
      'Entry-level Cloud and DevOps enthusiast with hands-on experience in AWS, Linux, Docker, CI/CD, full-stack development, and applied AI/ML. Pursuing B.Tech in Information Technology at CHARUSAT University.',
    location: 'Gujarat, India',
    campusLocation: 'Changa, Anand, Gujarat, India',
    email: 'manthanbhadaliya123@gmail.com',
    isEmailPlaceholder: false,
    phone: '+91 8799175320',
    phoneHref: 'tel:+918799175320',
    githubUrl: 'https://github.com/Manthann07',
    githubLabel: 'github.com/Manthann07',
    linkedinUrl: 'https://linkedin.com/in/manthan-bhadaliya',
    linkedinLabel: 'linkedin.com/in/manthan-bhadaliya',
    leetcodeUrl: 'https://leetcode.com/u/Manthan_07/',
    leetcodeLabel: 'leetcode.com/u/Manthan_07',
    codolioUrl: 'https://codolio.com/profile/Manthan_07',
    codolioLabel: 'codolio.com/profile/Manthan_07',
    // EDIT: Place your PDF inside public/Manthan_Bhadaliya_Resume.pdf and set resumeAvailable: true
    resumePath: '/Manthan_Bhadaliya_Resume.pdf',
    resumeAvailable: true,
    avatar: '/images/profile.jpg',
    avatarCaption: 'Manthan Bhadaliya',
    // EDIT: Optional Formspree / backend endpoint for live form submission (leave null for mailto draft mode)
    contactFormEndpoint: null as string | null,
    heroImage: '/images/profile.jpg',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Research', href: '#research' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  heroBadges: [
    { label: 'AWS Serverless', tone: 'sky' as const },
    { label: 'Multi-AZ VPC', tone: 'cyan' as const },
    { label: 'SmartCom 2026', tone: 'indigo' as const },
    { label: 'Top 50 Hackathon', tone: 'emerald' as const },
  ],

  about: {
    paragraphs: [
      "I'm Manthan Bhadaliya, a B.Tech Information Technology student at CSPIT, CHARUSAT University (Gujarat, India). My work sits at the intersection of cloud architecture, full-stack engineering, and applied machine learning.",
      'From designing event-driven AWS threat correlation pipelines and fault-tolerant Multi-AZ VPC topologies to building full-stack web apps and Indic OCR research tools, I enjoy breaking down ambiguous engineering problems into clean, dependable systems.',
      'I learn best by shipping practical projects, documenting the architecture behind them, and continuously sharpening my fundamentals across cloud security, networking, software engineering, and modern AI workflows.',
    ],
    careerGoal: {
      eyebrow: 'CAREER DIRECTION',
      title: 'Growing into a Cloud & Security Engineer',
      description:
        'Focused on Cloud Engineering, AWS Architecture, Cloud Security, DevOps automation, and designing reliable, scalable infrastructure that supports resilient software products.',
      pillars: [
        'AWS Architecture',
        'Cloud Security',
        'DevOps & Automation',
        'Scalable Infrastructure',
      ],
    },
    interests: [
      {
        title: 'Cloud Computing & AWS Architecture',
        icon: 'cloud' as const,
      },
      {
        title: 'Programming & Problem Solving',
        icon: 'code' as const,
      },
      {
        title: 'AI & Deep Learning',
        icon: 'cpu' as const,
      },
      {
        title: 'Reading & Learning',
        icon: 'book' as const,
      },
      {
        title: 'Building Innovative Projects',
        icon: 'rocket' as const,
      },
    ],
  },

  skillGroups: [
    {
      id: 'cloud-aws',
      title: 'Cloud & AWS',
      code: 'INFRA // 01',
      accent: 'sky',
      description: 'Serverless event pipelines, networking, IAM security, and monitoring.',
      skills: [
        'Amazon EC2',
        'Amazon S3',
        'AWS IAM',
        'Amazon VPC',
        'AWS CloudTrail',
        'Amazon EventBridge',
        'AWS Lambda',
        'Amazon DynamoDB',
        'Amazon SNS',
        'Amazon CloudWatch',
        'AWS Config',
        'ALB',
        'Auto Scaling',
        'NAT Gateway',
        'API Gateway',
        'Amazon Athena',
        'AWS CloudFormation',
      ],
    },
    {
      id: 'languages',
      title: 'Programming Languages',
      code: 'CORE // 02',
      accent: 'cyan',
      description: 'Core languages for DSA, backend APIs, scripting, and AI workflows.',
      skills: ['Python', 'Java', 'C++', 'C', 'JavaScript'],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      code: 'UI // 03',
      accent: 'indigo',
      description: 'Responsive web interfaces and cross-platform mobile apps.',
      skills: [
        'HTML5',
        'CSS3',
        'React.js',
        'Vite',
        'Tailwind CSS',
        'Responsive Design',
        'Flutter',
        'Dart',
      ],
    },
    {
      id: 'backend-devops',
      title: 'Backend & DevOps',
      code: 'OPS // 04',
      accent: 'emerald',
      description: 'RESTful services, authentication flows, Linux servers, and delivery.',
      skills: [
        'Node.js',
        'Express.js',
        'FastAPI',
        'REST APIs',
        'JWT',
        'OAuth 2.0',
        'Docker (Basic)',
        'Linux',
        'Nginx',
        'PM2',
        'CI/CD',
      ],
    },
    {
      id: 'databases',
      title: 'Databases',
      code: 'DATA // 05',
      accent: 'sky',
      description: 'Relational, document, and managed cloud data stores.',
      skills: ['MongoDB', 'Mongoose', 'MySQL', 'Firebase'],
    },
    {
      id: 'ai-ml',
      title: 'AI, ML & Deep Learning',
      code: 'ML // 06',
      accent: 'indigo',
      description: 'Computer vision detection, OCR extraction, and Indic NLP search.',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'TensorFlow',
        'Keras',
        'VGG16',
        'OCR',
        'Tesseract',
        'EasyOCR',
        'IndicBERT',
        'NLP',
        'Data Visualization',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      code: 'TOOL // 07',
      accent: 'cyan',
      description: 'Version control, API inspection, prototyping, and IDEs.',
      skills: [
        'Git',
        'GitHub',
        'Postman',
        'VS Code',
        'Figma',
        'Canva',
        'Android Studio',
      ],
    },
    {
      id: 'soft-skills',
      title: 'Soft Skills',
      code: 'TEAM // 08',
      accent: 'slate',
      description: 'Engineering collaboration, structured execution, and adaptability.',
      skills: [
        'Problem Solving',
        'Analytical Thinking',
        'Team Collaboration',
        'Communication',
        'Time Management',
        'Adaptability',
        'Continuous Learning',
        'Project Management',
      ],
    },
  ] as SkillGroup[],

  projects: [
    // ------------------------------------------------------------------------
    // PART A: FEATURED PROJECTS (large showcase cards — AWS first!)
    // ------------------------------------------------------------------------
    {
      id: 'cloudsentinel-aws-security',
      title: 'CloudSentinel – AWS Cloud Security Monitoring & Automated Threat Response',
      shortTitle: 'CloudSentinel',
      featured: true,
      badges: ['Cloud Security', 'Automated Response'],
      category: 'AWS & Cloud',
      accent: 'emerald',
      highlight: 'Flagship Security Framework',
      summary:
        'Making cloud security proactive, intelligent, and automated — continuously monitors AWS resources, detects misconfigurations, correlates suspicious CloudTrail events, and automates threat remediation.',
      overview:
        'CloudSentinel is an AWS-based cloud security framework designed to continuously monitor cloud infrastructure, detect security misconfigurations, identify suspicious activities, and automate threat remediation. It leverages AWS security and serverless services to build a proactive security environment that protects cloud resources from vulnerabilities and unauthorized access.',
      problem:
        'Cloud environments change rapidly, and manual security reviews cannot keep pace with exposed S3 buckets, overly permissive SSH security groups, or multi-step suspicious IAM activity hidden across raw CloudTrail logs.',
      solution:
        'Combined AWS Config continuous compliance checks with CloudTrail event monitoring, routed through EventBridge to Python-based AWS Lambda functions that correlate attack chains, persist state in DynamoDB, automatically remediate common misconfigurations, and send real-time SNS alerts.',
      features: [
        'Security Monitoring: Monitors AWS resources and configuration changes to identify risks',
        'Threat Detection: Detects suspicious activities and potentially dangerous AWS operations',
        'Automated Remediation: Fixes publicly accessible S3 buckets and overly permissive SSH rules',
        'Threat Correlation: Analyzes sequences of CloudTrail events to identify attack patterns',
        'Real-Time Alerts: Sends security notifications through Amazon SNS',
        'Event-Driven Architecture: Uses EventBridge and Lambda for automated detection & response',
      ],
      stack: [
        'AWS Config',
        'AWS CloudTrail',
        'Amazon EventBridge',
        'AWS Lambda',
        'Amazon DynamoDB',
        'Amazon SNS',
        'Amazon S3',
        'AWS IAM',
        'Python',
      ],
      architecture: {
        caption: 'CloudSentinel — proactive monitoring, correlation, and automated remediation pipeline',
        columns: [
          {
            groupLabel: 'Detection Sources',
            groupTone: 'cloud',
            nodes: [
              { id: 'cs-config', label: 'AWS Config', sublabel: 'Drift & Compliance', tone: 'cloud', icon: 'shield' },
              { id: 'cs-trail', label: 'AWS CloudTrail', sublabel: 'API Audit Events', tone: 'cyan', icon: 'trail' },
            ],
          },
          {
            nodes: [
              { id: 'cs-eb', label: 'EventBridge', sublabel: 'Event Routing', tone: 'indigo', icon: 'event' },
            ],
          },
          {
            groupLabel: 'Serverless Engine',
            groupTone: 'emerald',
            nodes: [
              { id: 'cs-lambda-corr', label: 'Lambda (Python)', sublabel: 'Threat Correlation', tone: 'emerald', icon: 'lambda' },
              { id: 'cs-lambda-rem', label: 'Lambda (Python)', sublabel: 'Auto-Remediation', tone: 'amber', icon: 'shield' },
            ],
          },
          {
            nodes: [
              { id: 'cs-ddb', label: 'DynamoDB', sublabel: 'Event State & Risk', tone: 'cyan', icon: 'db' },
            ],
          },
          {
            nodes: [
              { id: 'cs-sns', label: 'Amazon SNS', sublabel: 'Real-Time Alerts', tone: 'amber', icon: 'alert' },
            ],
          },
        ],
        notes: [
          'Proactively remediates public S3 buckets and unrestricted SSH (0.0.0.0/0) security group rules.',
          'Correlates CloudTrail event sequences in DynamoDB to surface multi-step attack patterns.',
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote: 'Repository link configurable in src/data/portfolio.ts',
    },
    {
      id: 'aws-threat-correlation',
      title: 'Event-Driven AWS Threat Correlation & Attack Chain Detection Platform',
      shortTitle: 'AWS Threat Correlation Platform',
      featured: true,
      badges: ['Cloud Security', 'AWS Serverless'],
      category: 'AWS & Cloud',
      accent: 'sky',
      coverImage: '/images/project-threat-correlation.png',
      summary:
        'Serverless security monitoring platform that captures CloudTrail activity, correlates multi-step attack chains via EventBridge & Lambda, scores risk in DynamoDB, and alerts via SNS with a live dashboard.',
      overview:
        'An event-driven serverless cloud security platform built on AWS to continuously monitor account activity, detect high-risk misconfigurations and suspicious IAM behavior, correlate related events into potential attack chains, compute risk scores, and trigger timely alerts alongside guided manual remediation steps.',
      problem:
        'Raw AWS CloudTrail logs produce high-volume isolated events. Without correlation and risk scoring, individual misconfigurations (such as a newly exposed S3 bucket or suspicious IAM access key usage) can easily be missed until they escalate into a multi-step incident.',
      solution:
        'Designed a decoupled serverless ingestion and correlation pipeline using CloudTrail, EventBridge, and Lambda. Events are evaluated against security rules, scored, persisted in DynamoDB for attack-chain state tracking, and dispatched via SNS when risk thresholds are exceeded. Findings are surfaced through an API Gateway + S3 dashboard.',
      features: [
        'Real-time AWS account activity monitoring via CloudTrail & EventBridge',
        'Public S3 bucket exposure detection',
        'Unrestricted SSH Security Group (0.0.0.0/0) detection',
        'Suspicious IAM access-key creation & usage monitoring',
        'Multi-event attack-chain correlation across related API calls',
        'Dynamic risk scoring with threshold-based SNS alerting',
        'API Gateway + Amazon S3 lightweight monitoring dashboard',
        'Actionable manual remediation guidance per finding type',
      ],
      stack: [
        'AWS CloudTrail',
        'Amazon EventBridge',
        'AWS Lambda',
        'Amazon DynamoDB',
        'Amazon SNS',
        'AWS IAM',
        'Amazon CloudWatch',
        'API Gateway',
        'Amazon S3',
      ],
      architecture: {
        caption: 'Event-driven serverless threat correlation & risk-scoring pipeline',
        columns: [
          {
            nodes: [
              {
                id: 'aws-activity',
                label: 'AWS Account Activity',
                sublabel: 'IAM · S3 · EC2 APIs',
                tone: 'neutral',
                icon: 'activity',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'cloudtrail',
                label: 'CloudTrail',
                sublabel: 'Audit Event Capture',
                tone: 'cloud',
                icon: 'trail',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'eventbridge',
                label: 'EventBridge',
                sublabel: 'Rule-Based Routing',
                tone: 'cyan',
                icon: 'event',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'lambda',
                label: 'AWS Lambda',
                sublabel: 'Evaluation & Risk Scoring',
                tone: 'amber',
                icon: 'lambda',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'dynamodb',
                label: 'DynamoDB',
                sublabel: 'Correlated Findings Store',
                tone: 'indigo',
                icon: 'db',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'threshold',
                label: 'Threshold Check',
                sublabel: 'Attack-Chain Score Gate',
                tone: 'amber',
                icon: 'shield',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'sns',
                label: 'SNS Alerts',
                sublabel: 'Operator Notification',
                tone: 'emerald',
                icon: 'alert',
              },
            ],
          },
        ],
        secondaryFlow: {
          label: 'DASHBOARD & VISIBILITY PLANE',
          nodes: [
            {
              id: 'db-read',
              label: 'DynamoDB Findings',
              sublabel: 'Scored Events & Chains',
              tone: 'indigo',
              icon: 'db',
            },
            {
              id: 'apigw',
              label: 'API Gateway + Lambda',
              sublabel: 'Read-Only JSON API',
              tone: 'cloud',
              icon: 'api',
            },
            {
              id: 's3-ui',
              label: 'Amazon S3 Dashboard',
              sublabel: 'Findings & Remediation UI',
              tone: 'cyan',
              icon: 'globe',
            },
          ],
        },
        notes: [
          'CloudWatch captures Lambda execution logs and pipeline health metrics.',
          'Least-privilege IAM roles restrict read/write access per microservice step.',
        ],
      },
      // EDIT: Add your repo / live demo URL when published
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository & demo links not added yet — update in src/data/portfolio.ts',
    },
    {
      id: 'multi-az-vpc',
      title: 'Enterprise-Grade Multi-AZ AWS Infrastructure',
      shortTitle: 'Multi-AZ AWS Infrastructure',
      featured: true,
      badges: ['AWS Networking', 'High Availability'],
      category: 'AWS & Cloud',
      accent: 'cyan',
      coverImage: '/images/project-multi-az-vpc.png',
      summary:
        'Fault-tolerant custom VPC spanning two Availability Zones, strictly separating public ingress from private Auto Scaling EC2 compute using an ALB, redundant NAT Gateways, and a Bastion Host.',
      overview:
        'A production-inspired, highly available AWS networking architecture that distributes compute across two Availability Zones inside a custom VPC. Public-facing ingress is isolated inside public subnets, while application servers run inside private subnets with zero direct inbound internet exposure.',
      problem:
        'Single-AZ deployments and publicly exposed EC2 instances create single points of failure and expand the network attack surface, leaving applications vulnerable to both infrastructure outages and unauthorized direct access.',
      solution:
        'Architected a custom VPC CIDR partitioned into public and private subnets across AZ-1 and AZ-2. Traffic enters solely through an Internet Gateway and Application Load Balancer, routes to private Auto Scaling EC2 instances, uses redundant per-AZ NAT Gateways for outbound patching/updates, and permits controlled admin access via a Bastion Host.',
      features: [
        'Custom VPC CIDR block with segmented route tables',
        'Public and private subnets isolated across 2 Availability Zones',
        'Internet Gateway (IGW) + Application Load Balancer (ALB) public ingress',
        'Private EC2 instances managed by an Auto Scaling Group (ASG)',
        'Redundant NAT Gateways (one per AZ) for resilient outbound traffic',
        'Layered Security Groups enforcing least-privilege ingress/egress',
        'Bastion Host pattern for controlled administrative access',
      ],
      stack: [
        'Amazon VPC',
        'EC2',
        'Application Load Balancer',
        'Auto Scaling',
        'NAT Gateway',
        'Internet Gateway',
        'Security Groups',
        'Availability Zones',
      ],
      architecture: {
        caption: 'Multi-AZ high-availability VPC isolating private compute behind an ALB',
        columns: [
          {
            nodes: [
              {
                id: 'internet',
                label: 'Internet',
                sublabel: 'Client Traffic',
                tone: 'neutral',
                icon: 'globe',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'igw',
                label: 'Internet Gateway',
                sublabel: 'VPC Edge Ingress',
                tone: 'cloud',
                icon: 'shield',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'alb',
                label: 'ALB',
                sublabel: 'Multi-AZ Load Balancer',
                tone: 'cyan',
                icon: 'scale',
              },
            ],
          },
          {
            groupLabel: 'PRIVATE SUBNETS · 2 AZs',
            groupTone: 'cloud',
            nodes: [
              {
                id: 'az1',
                label: 'AZ-1 · Private EC2 / ASG',
                sublabel: 'Paired with NAT GW-1',
                tone: 'emerald',
                icon: 'server',
              },
              {
                id: 'az2',
                label: 'AZ-2 · Private EC2 / ASG',
                sublabel: 'Paired with NAT GW-2',
                tone: 'emerald',
                icon: 'server',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'outbound',
                label: 'Outbound Internet',
                sublabel: 'Patches & External APIs',
                tone: 'neutral',
                icon: 'globe',
              },
            ],
          },
        ],
        notes: [
          'Security Groups restrict EC2 inbound traffic exclusively to the ALB security group.',
          'Dedicated Bastion Host in the public tier enables audited administrative access without exposing app servers.',
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Architecture documentation & repo link configurable in src/data/portfolio.ts',
    },
    {
      id: 'gujarati-word-spotting',
      title: 'Gujarati Word Spotting System',
      shortTitle: 'Gujarati Word Spotting',
      featured: true,
      badges: ['AI / NLP / OCR', 'Research Project'],
      category: 'AI & DevOps',
      accent: 'indigo',
      coverImage: '/images/project-gujarati-ocr.png',
      summary:
        'Intelligent document-search platform extracting Gujarati text from PDFs and images via Tesseract & EasyOCR, enabling exact keyword and IndicBERT contextual semantic search across 500+ documents.',
      overview:
        'A full-stack Indic document retrieval platform tailored for Gujarati PDFs and scanned images. Combining dual OCR extraction with IndicBERT embeddings, the system bridges traditional exact-match keyword lookup with semantic meaning-based search across 500+ Gujarati documents.',
      problem:
        'Low-resource regional language PDFs and scanned archives are difficult to search reliably. Pure string matching misses morphological variations, synonyms, and OCR noise common in Gujarati scripts.',
      solution:
        'Built a React + Vite frontend with a built-in Gujarati virtual keyboard paired with a FastAPI backend running Tesseract OCR and EasyOCR pipelines. Extracted text is indexed for both exact keyword/phrase matching and IndicBERT semantic retrieval, returning highlighted matches with search history.',
      features: [
        'PDF and image document upload pipeline',
        'Dual Gujarati OCR text extraction (Tesseract OCR & EasyOCR)',
        'Exact keyword and phrase search across 500+ Gujarati documents',
        'Contextual semantic search powered by IndicBERT embeddings',
        'Built-in Gujarati virtual keyboard for seamless script input',
        'Highlighted match previews inside retrieved results',
        'Search history tracking for repeated queries',
      ],
      stack: [
        'Python',
        'React.js',
        'Vite',
        'FastAPI',
        'Tesseract OCR',
        'EasyOCR',
        'IndicBERT',
        'NLP',
      ],
      architecture: {
        caption: 'Dual-engine Gujarati OCR ingestion with exact and semantic retrieval',
        columns: [
          {
            nodes: [
              {
                id: 'doc',
                label: 'Gujarati PDF / Image',
                sublabel: '500+ Document Corpus',
                tone: 'neutral',
                icon: 'file',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'upload',
                label: 'FastAPI Upload',
                sublabel: 'React + Vite Client',
                tone: 'cloud',
                icon: 'api',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'ocr',
                label: 'Tesseract / EasyOCR',
                sublabel: 'Gujarati Text Extraction',
                tone: 'cyan',
                icon: 'scan',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'preprocess',
                label: 'Text Processing',
                sublabel: 'Cleanup & Indexing',
                tone: 'neutral',
                icon: 'layers',
              },
            ],
          },
          {
            groupLabel: 'HYBRID RETRIEVAL',
            groupTone: 'indigo',
            nodes: [
              {
                id: 'exact',
                label: 'Exact Search',
                sublabel: 'Keyword & Phrase Match',
                tone: 'sky' as 'cloud',
                icon: 'search',
              },
              {
                id: 'semantic',
                label: 'Semantic Search',
                sublabel: 'IndicBERT Embeddings',
                tone: 'indigo',
                icon: 'brain',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'results',
                label: 'Highlighted Results',
                sublabel: 'Matches + History UI',
                tone: 'emerald',
                icon: 'file',
              },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository & demo links not added yet — update in src/data/portfolio.ts',
    },
    {
      id: 'brain-tumor-detection',
      title: 'Brain Tumor Detection System',
      shortTitle: 'Brain Tumor Detection',
      featured: true,
      badges: ['Deep Learning', 'Computer Vision'],
      category: 'AI & DevOps',
      accent: 'emerald',
      coverImage: '/images/project-brain-mri.png',
      summary:
        'Transfer-learning MRI classification system using VGG16 (TensorFlow/Keras) served via a Flask web interface to classify scans into Glioma, Meningioma, Pituitary Tumor, and Normal.',
      overview:
        'An academic computer vision web application applying VGG16 transfer learning in TensorFlow/Keras to classify brain MRI images across four categories. Delivered with a clean Flask interface supporting upload validation, preprocessing, predicted label output, and confidence display.',
      problem:
        'Exploring how pre-trained convolutional feature extractors perform on multi-class medical imaging datasets requires careful preprocessing, consistent input normalization, and an accessible inference interface for testing predictions.',
      solution:
        'Built an end-to-end VGG16 transfer-learning pipeline with image preprocessing and NumPy array handling, topped with a 4-class classification head. Wrapped the trained model inside a Flask web application featuring input validation, error handling, and confidence-score visualization.',
      features: [
        'MRI image upload with format validation and error handling',
        'VGG16 transfer-learning feature extraction pipeline',
        '4-class classification: Glioma, Meningioma, Pituitary Tumor, Normal',
        'Prediction confidence score display per uploaded scan',
        'Consistent image resizing and preprocessing pipeline',
        'Flask web UI for straightforward interactive inference',
      ],
      stack: [
        'Python',
        'TensorFlow',
        'Keras',
        'VGG16',
        'CNN',
        'Flask',
        'NumPy',
      ],
      architecture: {
        caption: 'Transfer-learning VGG16 MRI classification inference pipeline',
        columns: [
          {
            nodes: [
              {
                id: 'mri',
                label: 'MRI Image',
                sublabel: 'Validated Upload',
                tone: 'neutral',
                icon: 'file',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'prep',
                label: 'Preprocessing',
                sublabel: 'Resize & Normalize',
                tone: 'cyan',
                icon: 'scan',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'vgg',
                label: 'VGG16 Backbone',
                sublabel: 'Transfer Learning CNN',
                tone: 'indigo',
                icon: 'brain',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'head',
                label: 'Classification Layer',
                sublabel: '4-Class Softmax Output',
                tone: 'cloud',
                icon: 'layers',
              },
            ],
          },
          {
            groupLabel: 'PREDICTED CLASSES',
            groupTone: 'emerald',
            nodes: [
              { id: 'c1', label: 'Glioma', tone: 'neutral' },
              { id: 'c2', label: 'Meningioma', tone: 'neutral' },
              { id: 'c3', label: 'Pituitary Tumor', tone: 'neutral' },
              { id: 'c4', label: 'Normal', tone: 'emerald' },
            ],
          },
          {
            nodes: [
              {
                id: 'flask',
                label: 'Flask Web UI',
                sublabel: 'Label & Confidence',
                tone: 'cloud',
                icon: 'globe',
              },
            ],
          },
        ],
      },
      disclaimer:
        'Academic classification project — not a clinically validated diagnostic tool.',
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository & demo links not added yet — update in src/data/portfolio.ts',
    },

    // ------------------------------------------------------------------------
    // PART B: MORE PROJECTS (Filterable grid — all open the rich Detail Modal)
    // ------------------------------------------------------------------------
    {
      id: 'self-healing-guardrails',
      title: 'Self-Healing Cloud Guardrails',
      featured: false,
      badges: ['AWS Config', 'Auto-Remediation'],
      category: 'AWS & Cloud',
      accent: 'sky',
      summary:
        'Continuous AWS Config compliance monitoring that detects public S3 buckets and unrestricted SSH security groups, automatically remediating drift via Lambda and notifying via SNS.',
      overview:
        'An automated cloud governance project enforcing baseline security posture inside AWS. Rather than relying solely on periodic manual audits, AWS Config continuously evaluates resource compliance and automatically restores secure configurations whenever risky drift occurs.',
      problem:
        'Manual configuration reviews leave dangerous windows where accidentally exposed S3 buckets or overly permissive port-22 Security Groups remain live in production or lab environments.',
      solution:
        'Wired AWS Config compliance-change rules into EventBridge to invoke scoped Lambda remediation functions that lock down non-compliant S3 buckets and SSH Security Group rules, then send instant confirmation alerts through Amazon SNS.',
      features: [
        'Continuous resource compliance evaluation via AWS Config',
        'Automatic detection of public S3 bucket policies/ACLs',
        'Automatic detection of unrestricted SSH Security Groups',
        'Scoped AWS Lambda auto-remediation execution',
        'Real-time Amazon SNS notification after remediation',
        'Least-privilege IAM role boundaries for safe automation',
      ],
      stack: [
        'AWS Config',
        'Amazon EventBridge',
        'AWS Lambda',
        'Amazon SNS',
        'AWS IAM',
        'Amazon EC2',
        'Amazon S3',
      ],
      architecture: {
        caption: 'Continuous compliance drift detection & automated Lambda remediation loop',
        columns: [
          {
            nodes: [
              {
                id: 'res',
                label: 'S3 & EC2 SGs',
                sublabel: 'Monitored Resources',
                tone: 'neutral',
                icon: 'server',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'cfg',
                label: 'AWS Config',
                sublabel: 'Compliance Rules',
                tone: 'cloud',
                icon: 'shield',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'eb',
                label: 'EventBridge',
                sublabel: 'NON_COMPLIANT Event',
                tone: 'cyan',
                icon: 'event',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'rem',
                label: 'AWS Lambda',
                sublabel: 'Auto-Remediation',
                tone: 'amber',
                icon: 'lambda',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'sns2',
                label: 'SNS Alerts',
                sublabel: 'Remediation Notice',
                tone: 'emerald',
                icon: 'alert',
              },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository link configurable in src/data/portfolio.ts',
    },
    {
      id: 'cloud-file-storage',
      title: 'Cloud-Based File Storage System',
      featured: false,
      highlight: 'Internship Project',
      badges: ['Internship Project', 'Amazon S3'],
      category: 'AWS & Cloud',
      accent: 'cyan',
      summary:
        'Secure cloud storage implementation built during the Codec Technologies internship focusing on Amazon S3 bucket policies, IAM access control, OAuth 2.0 concepts, and file versioning.',
      overview:
        'Developed as part of the Cloud Computing Internship at Codec Technologies, this project explores practical cloud object-storage design using Amazon S3 combined with fine-grained IAM access policies, bucket-level permissions, OAuth 2.0 authentication concepts, and version management.',
      problem:
        'Storing files securely in object storage requires disciplined permission boundaries, prevention of accidental overwrites, and clear separation between identity authentication and resource policies.',
      solution:
        'Configured Amazon S3 storage workflows with structured bucket policies, IAM role/permission controls, file versioning to preserve historical object states, and OAuth 2.0 authentication concepts explored through the AWS Management Console.',
      features: [
        'Amazon S3 object storage organization and lifecycle basics',
        'Bucket policy authoring and explicit access-permission tuning',
        'AWS IAM identity and least-privilege access exploration',
        'OAuth 2.0 authentication flow study and integration concepts',
        'S3 file version management for recovery and change tracking',
      ],
      stack: [
        'Amazon S3',
        'AWS IAM',
        'OAuth 2.0',
        'AWS Management Console',
        'Cloud Computing',
      ],
      architecture: {
        caption: 'Identity-aware Amazon S3 storage & version management workflow',
        columns: [
          {
            nodes: [
              {
                id: 'client',
                label: 'User / Client',
                sublabel: 'File Operations',
                tone: 'neutral',
                icon: 'users',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'auth',
                label: 'OAuth 2.0 / IAM',
                sublabel: 'Auth & Access Control',
                tone: 'amber',
                icon: 'lock',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'policy',
                label: 'Bucket Policies',
                sublabel: 'Permission Evaluation',
                tone: 'cloud',
                icon: 'shield',
              },
            ],
          },
          {
            nodes: [
              {
                id: 's3',
                label: 'Amazon S3',
                sublabel: 'Versioned Object Store',
                tone: 'emerald',
                icon: 'db',
              },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Internship project documentation link configurable in src/data/portfolio.ts',
    },
    {
      id: 'nutrivista',
      title: 'Nutrivista (NutriPlan)',
      featured: false,
      highlight: 'Hackathon Top 50',
      badges: ['Hackathon Top 50', 'AI + MERN'],
      category: 'Full Stack',
      accent: 'emerald',
      summary:
        'AI-powered nutrition and meal planning platform integrating Spoonacular, Google Gemini, and FatSecret APIs. Selected among Top 50 from 900+ participants at Odoo x MSU Hackathon.',
      overview:
        'A full-stack personalized nutrition and meal-planning application created for the Odoo x MSU Hackathon, where the project was selected among the Top 50 teams out of 900+ participants. It combines structured nutrition databases with generative AI suggestions.',
      problem:
        'Users looking to plan balanced meals often jump between calorie calculators, recipe databases, and dietary advice tools with little personalization.',
      solution:
        'Integrated Spoonacular, FatSecret, and Google Gemini APIs inside a React + Vite and Node.js/Express/MongoDB application protected with JWT authentication to offer unified meal discovery and AI-assisted planning.',
      features: [
        'AI-assisted meal planning via Google Gemini API',
        'Recipe and nutritional lookup using Spoonacular & FatSecret APIs',
        'Authenticated user profiles backed by JWT & MongoDB',
        'Responsive React + Vite frontend experience',
        'Recognized among Top 50 / 900+ participants (Odoo x MSU Hackathon)',
      ],
      stack: [
        'React.js',
        'Vite',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT',
        'Spoonacular API',
        'Google Gemini API',
        'FatSecret API',
      ],
      architecture: {
        caption: 'Full-stack nutrition platform uniting external food APIs and Gemini AI',
        columns: [
          {
            nodes: [
              {
                id: 'ui',
                label: 'React + Vite UI',
                sublabel: 'Planner Dashboard',
                tone: 'cyan',
                icon: 'globe',
              },
            ],
          },
          {
            nodes: [
              {
                id: 'api',
                label: 'Node / Express API',
                sublabel: 'JWT Protected Routes',
                tone: 'cloud',
                icon: 'api',
              },
            ],
          },
          {
            groupLabel: 'DATA & EXTERNAL APIs',
            groupTone: 'emerald',
            nodes: [
              { id: 'mongo', label: 'MongoDB', sublabel: 'Users & Plans', tone: 'emerald', icon: 'db' },
              { id: 'gemini', label: 'Google Gemini', sublabel: 'AI Meal Suggestions', tone: 'indigo', icon: 'brain' },
              { id: 'food', label: 'Spoonacular & FatSecret', sublabel: 'Nutrition Data', tone: 'amber', icon: 'layers' },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository & demo links configurable in src/data/portfolio.ts',
    },
    {
      id: 'duplication-defender',
      title: 'DuplicationDefender',
      featured: false,
      badges: ['Data Hygiene', 'Full Stack'],
      category: 'Full Stack',
      accent: 'sky',
      summary:
        'Spreadsheet deduplication workspace supporting CSV/XLS/XLSX uploads, similarity-threshold detection, side-by-side comparison, merge/keep decisions, and clean export.',
      overview:
        'A practical full-stack data hygiene platform allowing teams to upload tabular files (CSV, XLS, XLSX), tune similarity thresholds to surface near-duplicate records, inspect matches side by side, decide what to merge or keep, and export clean datasets.',
      problem:
        'Real-world CSV and Excel datasets frequently accumulate fuzzy duplicates (typos, formatting differences, partial overlaps) that break reporting and waste manual cleanup hours.',
      solution:
        'Built an intuitive React + Chart.js dashboard backed by Node.js, Express, MongoDB, and JWT/Clerk authentication that scores duplicate candidates, visualizes findings, supports human-in-the-loop merge/keep decisions, and exports deduplicated files.',
      features: [
        'CSV, XLS, and XLSX file ingestion',
        'Configurable similarity-threshold duplicate detection',
        'Side-by-side duplicate record comparison interface',
        'Manual merge or keep resolution controls',
        'Chart.js visual breakdown and clean dataset export',
        'Authenticated workspace with JWT / Clerk integration',
      ],
      stack: [
        'React.js',
        'Vite',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT / Clerk',
        'Chart.js',
        'REST APIs',
      ],
      architecture: {
        caption: 'Tabular upload, fuzzy similarity detection & clean export workflow',
        columns: [
          {
            nodes: [
              { id: 'file', label: 'CSV / XLS / XLSX', sublabel: 'Dataset Upload', tone: 'neutral', icon: 'file' },
            ],
          },
          {
            nodes: [
              { id: 'detect', label: 'Express API Engine', sublabel: 'Similarity Thresholds', tone: 'cloud', icon: 'scan' },
            ],
          },
          {
            nodes: [
              { id: 'review', label: 'Side-by-Side UI', sublabel: 'Merge / Keep Review', tone: 'cyan', icon: 'layers' },
            ],
          },
          {
            nodes: [
              { id: 'export', label: 'Clean Export', sublabel: 'Chart.js + MongoDB', tone: 'emerald', icon: 'db' },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository link configurable in src/data/portfolio.ts',
    },
    {
      id: 'campusflow',
      title: 'CampusFlow – Faculty Appointment App',
      featured: false,
      badges: ['Flutter', 'Mobile App'],
      category: 'Mobile',
      accent: 'indigo',
      summary:
        'Cross-platform Flutter mobile app streamlining student-faculty appointments with availability scheduling, booking approvals, push/local notifications, and profile uploads.',
      overview:
        'A campus productivity mobile application built with Flutter and Dart backed by Node.js, Express, MongoDB, and Firebase Authentication to replace ad-hoc emails and hallway waits when booking faculty office hours.',
      problem:
        'Coordinating student-faculty meetings across conflicting class schedules often creates missed messages, double bookings, and poor visibility into appointment status.',
      solution:
        'Created a role-aware Flutter app where faculty manage availability slots and approve or reject requests while students browse slots, book meetings, upload profile images, and receive local / FCM notifications.',
      features: [
        'Faculty availability slot publishing and management',
        'Student appointment booking with approval/rejection workflows',
        'Firebase Auth identity verification',
        'Local Notifications / FCM status alerts',
        'User profile image upload support',
      ],
      stack: [
        'Flutter',
        'Dart',
        'Firebase Auth',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Local Notifications / FCM',
      ],
      architecture: {
        caption: 'Mobile client backed by Firebase Auth, REST APIs, and MongoDB',
        columns: [
          {
            nodes: [
              { id: 'app', label: 'Flutter Mobile App', sublabel: 'Student & Faculty Views', tone: 'indigo', icon: 'users' },
            ],
          },
          {
            nodes: [
              { id: 'fb', label: 'Firebase Auth', sublabel: 'Identity & FCM Push', tone: 'amber', icon: 'lock' },
            ],
          },
          {
            nodes: [
              { id: 'srv', label: 'Node / Express API', sublabel: 'Booking Workflows', tone: 'cloud', icon: 'api' },
            ],
          },
          {
            nodes: [
              { id: 'db', label: 'MongoDB', sublabel: 'Slots & Appointments', tone: 'emerald', icon: 'db' },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository link configurable in src/data/portfolio.ts',
    },
    {
      id: 'smart-college-event',
      title: 'Smart College Event Management System',
      featured: false,
      badges: ['Node.js', 'Full Stack'],
      category: 'Full Stack',
      accent: 'cyan',
      summary:
        'Centralized campus event platform covering registrations, QR-code attendance check-in, budget tracking, participant feedback collection, and certificate workflows.',
      overview:
        'An end-to-end web system built to organize college events from initial publishing through post-event feedback and certificates, replacing scattered spreadsheets and manual attendance registers.',
      problem:
        'Student clubs and departments typically juggle separate forms for registration, paper sheets for attendance, ad-hoc budget notes, and manual certificate emails.',
      solution:
        'Unified the full event lifecycle using Node.js and MongoDB with online registrations, QR-based check-in attendance, budget tracking, feedback forms, and certificate generation support.',
      features: [
        'Event creation and centralized listing',
        'Participant registration management',
        'QR-code attendance verification',
        'Event budget tracking utilities',
        'Feedback collection and certificate handling',
      ],
      stack: ['Node.js', 'MongoDB', 'Web Development', 'QR Attendance'],
      architecture: {
        caption: 'Unified campus event operations lifecycle',
        columns: [
          {
            nodes: [
              { id: 'reg', label: 'Registration', sublabel: 'Event Discovery', tone: 'cyan', icon: 'users' },
            ],
          },
          {
            nodes: [
              { id: 'qr', label: 'QR Attendance', sublabel: 'Check-In Validation', tone: 'cloud', icon: 'scan' },
            ],
          },
          {
            nodes: [
              { id: 'ops', label: 'Node.js + MongoDB', sublabel: 'Budgets & Feedback', tone: 'emerald', icon: 'db' },
            ],
          },
          {
            nodes: [
              { id: 'cert', label: 'Certificates', sublabel: 'Post-Event Output', tone: 'indigo', icon: 'file' },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository link configurable in src/data/portfolio.ts',
    },
    {
      id: 'skillswap',
      title: 'SkillSwap',
      featured: false,
      badges: ['React.js', 'Full Stack'],
      category: 'Full Stack',
      accent: 'sky',
      summary:
        'Peer-to-peer skill-exchange web platform featuring a structured dashboard to discover, organize, and manage ongoing skill-swapping activities.',
      overview:
        'A collaborative full-stack web application connecting peers who want to trade skills. Built with React.js, Node.js, and REST APIs around an approachable dashboard for tracking active exchanges.',
      problem:
        'Students eager to learn adjacent skills often struggle to find peers willing to trade knowledge in a structured, trackable space.',
      solution:
        'Implemented a React.js dashboard backed by Node.js REST APIs to streamline listing skills offered/wanted and organizing ongoing peer swap activities.',
      features: [
        'Skill discovery and listing management',
        'Interactive dashboard for active swap activities',
        'Clean REST API architecture with React.js frontend',
      ],
      stack: ['React.js', 'Node.js', 'REST APIs'],
      architecture: {
        caption: 'React dashboard communicating with Node.js REST endpoints',
        columns: [
          {
            nodes: [
              { id: 'ui', label: 'React Dashboard', sublabel: 'Swap Management', tone: 'cyan', icon: 'globe' },
            ],
          },
          {
            nodes: [
              { id: 'rest', label: 'REST APIs', sublabel: 'Node.js Backend', tone: 'cloud', icon: 'api' },
            ],
          },
          {
            nodes: [
              { id: 'state', label: 'Skill Exchanges', sublabel: 'Offers & Requests', tone: 'emerald', icon: 'layers' },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository link configurable in src/data/portfolio.ts',
    },
    {
      id: 'mern-expense-docker',
      title: 'MERN Expense Tracker – Docker Practical',
      featured: false,
      badges: ['Docker', 'DevOps Practical'],
      category: 'AI & DevOps',
      accent: 'amber',
      summary:
        'Containerized React.js and MongoDB expense tracker demonstrating repeatable Docker builds, container orchestration basics, and Docker Hub image publishing.',
      overview:
        'A hands-on containerization practical packaging a React.js expense-tracking frontend alongside a MongoDB database into reproducible Docker environments published via Docker Hub.',
      problem:
        'Environment drift across local machines makes running full-stack web apps and local databases inconsistent during setup and grading.',
      solution:
        'Dockerized the application frontend and MongoDB setup to deliver isolated, portable containers and practiced publishing and pulling container images using Docker Hub.',
      features: [
        'Containerized React.js frontend setup',
        'Containerized MongoDB database service',
        'Docker Hub image workflow practice',
        'Repeatable local development environment',
      ],
      stack: ['React.js', 'MongoDB', 'Docker', 'Docker Hub'],
      architecture: {
        caption: 'Containerized frontend and database workflow published to Docker Hub',
        columns: [
          {
            nodes: [
              { id: 'hub', label: 'Docker Hub', sublabel: 'Image Registry', tone: 'cloud', icon: 'container' },
            ],
          },
          {
            nodes: [
              { id: 'fe', label: 'React Container', sublabel: 'Expense Tracker UI', tone: 'cyan', icon: 'globe' },
            ],
          },
          {
            nodes: [
              { id: 'mdb', label: 'MongoDB Container', sublabel: 'Persistent Expense Data', tone: 'emerald', icon: 'db' },
            ],
          },
        ],
      },
      githubUrl: null,
      demoUrl: null,
      linkStatusNote:
        'Repository link configurable in src/data/portfolio.ts',
    },
  ] as ProjectItem[],

  additionalCoursework: [
    { name: 'MERN E-Commerce Store', tech: 'MERN' },
    { name: 'Loan Management System', tech: 'Java — loan & EMI calculation' },
    { name: 'AttendX Test Scripts', tech: 'Python — attendance testing' },
  ],

  experience: [
    {
      role: 'Data Analyst Intern (Cloud & AWS)',
      company: 'Prodigy InfoTech',
      badge: 'INTERNSHIP',
      period: 'May 2025 – June 2025',
      location: 'Remote',
      projectTitle: 'AWS Cloud Data Pipelines & Athena Analytics',
      projectId: null as string | null,
      summary:
        'Assisted in building cloud-based data pipelines on AWS to automate data ingestion, storage, and structured querying for analytical reporting.',
      highlights: [
        'Assisted in building cloud-based data pipelines using AWS services (S3, Lambda, Athena) to automate data ingestion, storage, and querying of large datasets.',
        'Generated reports and analytical insights by querying structured data with Amazon Athena and preparing outputs for visualization.',
      ],
      stack: ['AWS S3', 'AWS Lambda', 'Amazon Athena', 'Data Pipelines', 'Cloud Analytics'],
    },
    {
      role: 'Cloud Computing Intern',
      company: 'Codec Technologies',
      badge: 'INTERNSHIP',
      period: 'Internship Project',
      location: 'Remote',
      projectTitle: 'Cloud-Based File Storage System',
      projectId: 'cloud-file-storage' as string | null,
      summary:
        'Gained hands-on cloud engineering exposure working with Amazon S3 storage management, IAM permissions, OAuth 2.0 concepts, and core AWS Management Console workflows.',
      highlights: [
        'Worked with Amazon S3 for cloud storage management.',
        'Explored AWS IAM for identity and access management.',
        'Learned OAuth 2.0 authentication concepts.',
        'Worked with bucket policies and access permissions.',
        'Explored file version management.',
        'Gained practical exposure to AWS Management Console and cloud services.',
      ],
      stack: ['AWS', 'Amazon S3', 'IAM', 'OAuth 2.0', 'Cloud Computing'],
    },
  ],

  openSource: {
    organization: 'GDG CHARUSAT',
    fullOrganization: 'Google Developer Groups (GDG) CHARUSAT',
    role: 'Open Source Contributor',
    badge: 'Merged PRs',
    summary:
      'Contributed to open-source projects under Google Developer Groups (GDG) CHARUSAT, focusing on improving application functionality, backend reliability, and security.',
    contributions: [
      {
        project: 'PDF QA Bot',
        area: 'Frontend · State Persistence',
        description:
          'Implemented persistent chat history and session management using localStorage, ensuring conversation continuity and maintaining uploaded document context across page refreshes.',
      },
      {
        project: 'Zaplink Backend',
        area: 'Backend · Storage Security',
        description:
          'Improved Cloudinary storage security by replacing predictable public IDs with randomized NanoID identifiers, reducing URL predictability and preventing original filename exposure.',
      },
    ],
    stack: [
      'React',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'localStorage',
      'NanoID',
      'Cloudinary',
      'Git',
      'GitHub',
    ],
    highlight:
      'Successfully merged pull requests through collaborative open-source development.',
  },

  research: {
    featured: {
      eyebrow: 'SELECTED PAPER · SMARTCOM 2026',
      title:
        "From Brick-and-Mortar to Digital Agility: Walmart's Agile Journey and Its Edge Over Traditional US Retailers",
      conference:
        '10th International Conference on Smart Trends in Computing and Communications (SmartCom 2026)',
      dateLocation: '19 – 21 January 2026 · Pune, India',
      publisher: 'Springer Nature',
      institution: 'Charotar University of Science and Technology, India',
      coAuthors: ['Manthan Bhadaliya', 'Bimal Patel', 'Yugm Chaudhary'],
      researchAreas: ['Digital Agility', 'Agile Transformation', 'Retail Strategy'],
      models: ['SmartCom 2026', 'Pune, India'],
      coverImage: null as string | null,
      statusBadge: 'SmartCom 2026 · Springer Nature',
      linkLabel: 'Springer Nature Link — Available Upon Publication',
      // EDIT: Replace null with official Springer DOI/URL once published
      publicationUrl: null as string | null,
      abstract:
        "Examines Walmart's agile digital transformation from traditional brick-and-mortar retail to digital agility and analyzes its competitive edge over traditional US retailers. Presented at SmartCom 2026 (19–21 January 2026, Pune, India).",
    },
    companion: {
      eyebrow: 'RESEARCH PROJECT',
      title: 'Gujarati Word Spotting in PDF Documents',
      description:
        'An Indic document-search research platform built with React + Vite, FastAPI, Tesseract OCR, EasyOCR, and IndicBERT supporting exact keyword and contextual semantic search across 500+ Gujarati documents.',
      stack: ['React + Vite', 'FastAPI', 'Tesseract OCR', 'EasyOCR', 'IndicBERT'],
      projectId: 'gujarati-word-spotting',
    },
  },

  problemSolving: {
    questionsSolved: '900',
    activeDays: '388',
    maxStreak: '304',
    contests: '15',
    contestsBreakdown: '7 LeetCode · 8 CodeChef',
    rating: '1505',
  },

  certifications: [
    {
      title: 'AWS Certified Cloud Practitioner (CLF-C02)',
      issuer: 'Amazon Web Services (AWS)',
      detail: 'Certified',
      highlight: true,
    },
    {
      title: 'Data Structures and Algorithms Using Java',
      issuer: 'NPTEL',
      detail: '78% · Silver Medal',
      highlight: true,
    },
    {
      title: 'Programming in C',
      issuer: 'NPTEL',
    },
    {
      title: 'Database Management Systems',
      issuer: 'NPTEL',
      detail: '55%',
    },
    {
      title: 'Introduction to Python',
      issuer: 'DataCamp',
    },
    {
      title: 'Intermediate Python',
      issuer: 'DataCamp',
    },
    {
      title: 'Machine Learning with Python v2',
      issuer: 'IBM / Coursera',
    },
    {
      title: 'Certificate of Appreciation (July 2025)',
      issuer: 'AWS Cloud Clubs (CHARUSAT & KDPIT)',
      highlight: true,
    },
    {
      title: 'Project Management Milestone (21 November)',
      issuer: 'LinkedIn Learning',
    },
  ] as CertificationItem[],

  achievements: [
    {
      title: 'Top 50 — Odoo x MSU Hackathon',
      organization: 'Odoo x MSU',
      badge: 'TOP 50 / 900+',
      description:
        'Selected among the Top 50 from 900+ participants for the Nutrition Planner Website (Nutrivista / NutriPlan).',
    },
    {
      title: 'NPTEL Silver Medal',
      organization: 'NPTEL',
      badge: '78%',
      description:
        'Achieved 78% in Data Structures and Algorithms Using Java.',
    },
    {
      title: 'SmartCom 2026',
      organization: 'Springer · CHARUSAT',
      badge: 'SELECTED',
      description:
        'Research paper selected for the 10th International Conference on Smart Trends in Computing and Communications (Springer).',
    },
    {
      title: 'Flipkart GRID 6.0',
      organization: 'Flipkart',
      badge: 'PARTICIPANT',
      description:
        'Participated with teammates Shail Patel and Jaimin Raval.',
    },
    {
      title: 'AWS Cloud Clubs Recognition',
      organization: 'CHARUSAT & KDPIT',
      badge: 'JULY 2025',
      description:
        'Certificate of Appreciation through CHARUSAT & KDPIT AWS Cloud Clubs activities (July 2025).',
    },
  ] as AchievementItem[],

  education: {
    institution: 'CSPIT – Charotar University of Science and Technology (CHARUSAT)',
    degree: 'Bachelor of Technology (B.Tech) – Information Technology',
    period: '2023 – 2027',
    cgpa: '9.70 / 10 (up to 6th Semester)',
    location: 'Changa, Anand, Gujarat, India',
    coursework: [
      'Data Structures and Algorithms',
      'Database Management Systems',
      'Object-Oriented Programming',
      'Software Engineering',
      'Computer Networks',
      'Cloud Computing',
      'Software Testing',
      'Artificial Intelligence and Machine Learning',
    ],
  },
} as const;
