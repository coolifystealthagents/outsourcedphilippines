export const site = {
  domain: 'OutsourcedPhilippines.com',
  slug: 'outsourcedphilippines',
  brand: 'Outsourced Philippines',
  primary: 'outsourced Philippines staffing',
  audience: 'companies hiring Filipino talent based in the Philippines',
  angle: 'Filipino roles, planning, working hours, access rules, and quality checks',
  style: 'Philippines role room',
  dark: '#16382f',
  color: '#c7b8f7',
  accent: '#e35f3e',
  heroImage: '/philippines-team-workroom.jpg',
  serviceImage: '/philippines-team-workroom.jpg',
  alt: 'Colleagues discussing work around monitors in an open office',
  badge: 'PH only',
} as const;

export const services = [
  {
    slug: 'operations-support',
    title: 'Operations Support',
    desc: 'Hire Filipino operations support for recurring admin work, vendor follow-up, SOP upkeep, and weekly reporting.',
    buyerProblem: 'Work keeps sitting with the owner because no one has turned repeat tasks into a clear handoff plan.',
    bestTasks: ['daily task board cleanup', 'vendor follow-up and reminders', 'SOP updates from recorded steps', 'weekly status reports'],
    controls: ['owner approval list for exceptions', 'sample-work review before more access', 'Friday scorecard for speed, accuracy, and blockers'],
    launchPlan: ['Pick 5 recurring admin tasks', 'Record one sample walkthrough', 'Give tool access only for those tasks', 'Review output daily for the first week'],
    faqs: [
      { question: 'What operations work should a Philippines staff member start with?', answer: 'Start with repeat work that has examples: updates, follow-up, SOP cleanup, reporting, and task-board hygiene. Keep vendor decisions and money approval with your manager.' },
      { question: 'How do we avoid a messy handoff?', answer: 'Use one task list, one sample file, one review owner, and a short daily note. Do not hand over ten unrelated jobs on day one.' },
    ],
  },
  {
    slug: 'customer-support',
    title: 'Customer Support',
    desc: 'Build a Filipino customer support role around ticket triage, approved replies, order updates, and clear escalation rules.',
    buyerProblem: 'Tickets, chats, and follow-up messages need faster replies, but the team still needs clear rules for refunds, complaints, and edge cases.',
    bestTasks: ['ticket triage and tagging', 'first replies from approved macros', 'order-status updates', 'daily complaint and refund summary'],
    controls: ['approved answer bank', 'escalation rules for refunds and angry customers', 'QA review of first 20 replies'],
    launchPlan: ['Choose 10 common customer questions', 'Write approved replies', 'Set refund and complaint escalation rules', 'Review the first replies before solo coverage'],
    faqs: [
      { question: 'Can outsourced Philippines staff handle live customer support?', answer: 'Yes, if the answers, escalation rules, and coverage hours are clear. Start with common questions before giving complex complaint ownership.' },
      { question: 'Who should approve refunds or policy exceptions?', answer: 'Keep those decisions with your manager until the rules are written and tested. The support hire can collect facts and draft the reply.' },
    ],
  },
  {
    slug: 'admin-support',
    title: 'Admin Support',
    desc: 'Plan a Filipino admin support role for calendars, inboxes, CRM updates, meeting notes, and follow-up drafts.',
    buyerProblem: 'Calendar, inbox, document, and CRM tasks are small on their own, but together they pull leaders away from sales and client work.',
    bestTasks: ['calendar cleanup', 'inbox sorting', 'CRM data updates', 'meeting notes and follow-up drafts'],
    controls: ['private-email boundaries', 'send-draft approval rules', 'daily done-list with links to completed work'],
    launchPlan: ['List the admin tasks that repeat weekly', 'Write what the assistant can send versus draft', 'Share safe templates and examples', 'Review the done-list each afternoon'],
    faqs: [
      { question: 'What admin work is safe to delegate first?', answer: 'Start with scheduling support, inbox sorting, document formatting, CRM updates, and follow-up drafts. Keep legal, pricing, hiring, and payment decisions with the owner.' },
      { question: 'How much access should the assistant get?', answer: 'Give the least access needed for the first tasks. Add more access only after the first week of clean work.' },
    ],
  },
  {
    slug: 'reporting-and-qa',
    title: 'Reporting and QA',
    desc: 'Use Filipino reporting and QA support to prepare clean reports, check samples, and keep an issue log for manager review.',
    buyerProblem: 'Managers need clean numbers and quality checks, but they do not need another meeting or a complicated dashboard.',
    bestTasks: ['daily KPI pull', 'spreadsheet cleanup', 'call or ticket QA sampling', 'weekly issue log'],
    controls: ['source link for every number', 'QA checklist with pass/fail reasons', 'manager review before reports go to clients'],
    launchPlan: ['Pick the five numbers you trust', 'Build one report template', 'QA ten sample items together', 'Send the first weekly report to the manager only'],
    faqs: [
      { question: 'Can a Philippines staff member own reporting?', answer: 'They can prepare reports, check data, and flag problems. A manager should still approve client-facing numbers and decisions.' },
      { question: 'What makes QA work well offshore?', answer: 'Use a short checklist, real examples, source links, and a weekly review. Vague quality notes create rework.' },
    ],
  },
] as const;

export const blogPosts = [
  {
    "slug": "business-processing-outsourcing-services",
    "title": "Business Processing Outsourcing Services",
    "excerpt": "An insightful guide to business processing outsourcing services, detailing service types, evaluation criteria, and practical advice for selecting the best BPO companies.",
    "minutes": 5,
    "publishedAt": "2026-12-30",
    "heroImage": "/thumbnails/december-30/business-processing-outsourcing-services.png"
  },
  {
    "slug": "business-process-outsourcing",
    "title": "Business Process Outsourcing",
    "excerpt": "A comprehensive overview of business process outsourcing, highlighting its services, industry applications, benefits, and guidance on choosing the right provider.",
    "minutes": 5,
    "publishedAt": "2026-12-29",
    "heroImage": "/thumbnails/december-19/business-process-outsourcing.png"
  },
  {
    "slug": "offshore-staffing-agency",
    "title": "Offshore Staffing Agency",
    "excerpt": "Explore offshore staffing agency with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 7,
    "publishedAt": "2026-12-18",
    "heroImage": "/thumbnails/december-18/offshore-staffing-agency.png"
  },
  {
    "slug": "virtual-assistant-from-the-philippines",
    "title": "Virtual Assistants from the Philippines",
    "excerpt": "Explore virtual assistant from the philippines with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 6,
    "publishedAt": "2026-12-17",
    "heroImage": "/thumbnails/december-17/virtual-assistant-from-the-philippines.png"
  },
  {
    "slug": "philippines-call-center",
    "title": "Philippines Call Center Industry",
    "excerpt": "Explore philippines call center with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 4,
    "publishedAt": "2026-12-16",
    "heroImage": "/thumbnails/december-16/philippines-call-center.png"
  },
  {
    "slug": "bpo-industry-in-philippines",
    "title": "BPO Industry in the Philippines",
    "excerpt": "Explore bpo industry in philippines with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 6,
    "publishedAt": "2026-12-15",
    "heroImage": "/thumbnails/december-15/bpo-industry-in-philippines.png"
  },
  {
    "slug": "philippines-virtual-assistant-calendar-management",
    "title": "Philippines virtual assistant calendar management checklist",
    "excerpt": "Set safe rules for scheduling, rescheduling, meeting notes, and calendar privacy.",
    "minutes": 10
  },
  {
    "slug": "philippines-virtual-assistant-travel-planning",
    "title": "Philippines virtual assistant travel planning workflow",
    "excerpt": "Coordinate research, draft itineraries, and booking details while keeping final travel decisions with the owner.",
    "minutes": 10
  },
  {
    "slug": "top-50-virtual-assistant-companies",
    "title": "Top 50 virtual assistant companies for specialized remote support",
    "excerpt": "Compare 50 VA companies by niche, useful services, and the kind of work each one is built to support.",
    "minutes": 24
  }
];

type BlogDetail = {
  takeaways: string[];
  questionRows: {question: string; usefulAnswer: string; warning: string}[];
  sections: {title: string; paragraphs: string[]; checks: string[]}[];
  callScript: string[];
  faqs: {question: string; answer: string}[];
  sources: {name: string; url: string; note: string}[];
};
export const blogDetails: Record<string, BlogDetail> = {};

export const blogBasics = {
  "outsourced-Philippines-staffing-planning": {
    "intro": "A useful role brief says what the person will do, when the work happens, which tools they need, and who checks the result. Write those details before you compare candidates or providers.",
    "sections": [
      {
        "title": "Start with work that repeats",
        "paragraphs": [
          "List the tasks that return every day or week. Add a finished example beside each one. If you cannot show what done looks like, keep the task with your manager until the process is clearer.",
          "Group related tasks into one starting role. Calendar updates, inbox sorting, and meeting follow-up can fit an admin role. Ticket replies and order updates belong in a customer support role."
        ],
        "checks": [
          "Which tasks repeat each week?",
          "What finished example can the new hire copy?",
          "Who answers questions about the work?"
        ]
      },
      {
        "title": "Write the hours and decision limits",
        "paragraphs": [
          "State the working hours in one time zone and note any overlap your team needs. Then list the decisions that stay with your manager, such as refunds, price changes, hiring choices, or payments.",
          "Give access in small steps. The first tool list should include only the accounts needed for the first tasks, with an owner responsible for adding and removing permissions."
        ],
        "checks": [
          "Which hours need live coverage?",
          "What always needs approval?",
          "Who owns each account and permission?"
        ]
      },
      {
        "title": "Name the first reviewer",
        "paragraphs": [
          "One person should review early work, record corrections, and decide when the task is ready for less supervision. Without that owner, feedback gets scattered and the Filipino team member has to guess which comment matters."
        ],
        "checks": [
          "Who reviews the first five examples?",
          "Where are corrections recorded?",
          "When can the role take on another task?"
        ]
      }
    ]
  },
  "outsourced-Philippines-staffing-tasks-to-outsource": {
    "intro": "The best first tasks are easy to show, easy to check, and low risk when a mistake happens. Start there before handing over sensitive decisions or work that changes every day.",
    "sections": [
      {
        "title": "Choose visible, repeatable work",
        "paragraphs": [
          "Good starting tasks include inbox sorting, CRM cleanup, ticket tagging, order updates, report preparation, and follow-up drafts. Each task can use a sample, checklist, or approved reply.",
          "Keep work that depends on private judgment with your manager. Pricing exceptions, refunds, bank changes, legal decisions, and final hiring calls still need a clear approval line."
        ],
        "checks": [
          "Does the task have a finished example?",
          "Can a manager check it quickly?",
          "Can mistakes be corrected before they reach a customer?"
        ]
      },
      {
        "title": "Build one task lane at a time",
        "paragraphs": [
          "Give the Filipino team member a small group of related tasks and review the first attempts closely. Add more work after the output is steady, not because the job description still has empty space."
        ],
        "checks": [
          "Which task comes first?",
          "How many samples will the manager review?",
          "What must happen before another task is added?"
        ]
      },
      {
        "title": "Keep an exception list",
        "paragraphs": [
          "Write down the cases that come back to your team. A short exception list is more useful than telling someone to use good judgment without explaining where their authority ends."
        ],
        "checks": [
          "Which requests need approval?",
          "Who handles urgent exceptions?",
          "Where should the worker record a blocked task?"
        ]
      }
    ]
  },
  "philippines-virtual-assistant-calendar-management": {
    "intro": "A useful calendar management role starts with a small, visible task lane. Give the Philippines-based team member examples, a named reviewer, and written limits before adding more work.",
    "sections": [
      {
        "title": "Define the starting lane",
        "paragraphs": [
          "List the first tasks in order and attach one finished example to each. The starting lane should be repeatable and easy for a manager to check. Begin with calendar triage, then add the next task only after the first output is steady.",
          "Keep decisions about money, pricing, legal matters, hiring, and policy exceptions with your manager. The role can collect facts and prepare a draft, but the owner should approve consequential changes."
        ],
        "checks": [
          "Which meetings need approval?",
          "What can be moved?",
          "Who sees private events?"
        ]
      },
      {
        "title": "Set the handoff and review",
        "paragraphs": [
          "Use one task board, one source-of-truth folder, and one short daily note. The worker should link completed work and record any item that cannot be finished. Review the first five examples against the same checklist.",
          "Add exactly the access required for the starting tasks. Use named accounts, multi-factor authentication where available, and a removal owner. Review permissions before expanding the role."
        ],
        "checks": [
          "Which meetings need approval?",
          "What can be moved?",
          "Who sees private events?",
          "Who removes access when the work ends?"
        ]
      },
      {
        "title": "Improve after the first week",
        "paragraphs": [
          "At the end of the first week, compare accuracy, completeness, timeliness, and open questions. Turn repeated corrections into a short SOP or example. This keeps the role useful without making the brief vague.",
          "Keep a decision log for exceptions and update the review owner when responsibility changes. A clear escalation path protects both the business and the Philippines-based worker."
        ],
        "checks": [
          "Which meetings need approval?",
          "What can be moved?",
          "Who sees private events?",
          "What evidence supports adding another task?"
        ]
      }
    ]
  },
  "philippines-virtual-assistant-travel-planning": {
    "intro": "A useful travel planning role starts with a small, visible task lane. Give the Philippines-based team member examples, a named reviewer, and written limits before adding more work.",
    "sections": [
      {
        "title": "Define the starting lane",
        "paragraphs": [
          "List the first tasks in order and attach one finished example to each. The starting lane should be repeatable and easy for a manager to check. Begin with collect preferences, then add the next task only after the first output is steady.",
          "Keep decisions about money, pricing, legal matters, hiring, and policy exceptions with your manager. The role can collect facts and prepare a draft, but the owner should approve consequential changes."
        ],
        "checks": [
          "Which details are confirmed?",
          "Who approves the itinerary?",
          "Which purchases require owner action?"
        ]
      },
      {
        "title": "Set the handoff and review",
        "paragraphs": [
          "Use one task board, one source-of-truth folder, and one short daily note. The worker should link completed work and record any item that cannot be finished. Review the first five examples against the same checklist.",
          "Add exactly the access required for the starting tasks. Use named accounts, multi-factor authentication where available, and a removal owner. Review permissions before expanding the role."
        ],
        "checks": [
          "Which details are confirmed?",
          "Who approves the itinerary?",
          "Which purchases require owner action?",
          "Who removes access when the work ends?"
        ]
      },
      {
        "title": "Improve after the first week",
        "paragraphs": [
          "At the end of the first week, compare accuracy, completeness, timeliness, and open questions. Turn repeated corrections into a short SOP or example. This keeps the role useful without making the brief vague.",
          "Keep a decision log for exceptions and update the review owner when responsibility changes. A clear escalation path protects both the business and the Philippines-based worker."
        ],
        "checks": [
          "Which details are confirmed?",
          "Who approves the itinerary?",
          "Which purchases require owner action?",
          "What evidence supports adding another task?"
        ]
      }
    ]
  }
};

export const stats = [
  { label: 'Talent source', value: 'Philippines', note: 'the staffing model is limited to Filipino talent based in the Philippines' },
  { label: 'Pilot shape', value: 'One role', note: 'a narrow first lane is easier to teach and review' },
  { label: 'Start with', value: 'Clear tasks', note: 'finished examples beat a vague job description' },
] as const;

export const staffingOffer = {
  partner: 'a Philippines staffing partner',
  promise: 'Get a role brief built around the work you want a Filipino team member to handle.',
  fit: [
    'business owners who want Filipino talent but need help turning tasks into one clear role',
    'teams that want onboarding notes, access limits, and a named review path',
    'companies planning Philippines-based support for admin, operations, customer service, bookkeeping, development, or marketing work',
  ],
  included: [
    'a role brief that turns the task list into a focused starting scope',
    'matching notes based on skills, working hours, tools, and communication needs',
    'onboarding notes for examples, scorecards, reporting, and safe tool access',
    'a review path so quality, attendance, and fit questions have a named owner',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'Turn the loose task list into one role with outcomes, tools, limits, and a first-week checklist.' },
  { step: '2', title: 'Match Filipino talent', body: 'A Philippines staffing partner can compare the role with Filipino talent based on the work, hours, communication style, and skill level you need.' },
  { step: '3', title: 'Launch with control', body: 'Start with examples, limited access, frequent review, and a short scorecard so quality is easy to see.' },
  { step: '4', title: 'Widen the lane', body: 'Once the first tasks are steady, add more work only where the handoff still makes sense.' },
] as const;

export const staffingFitNote = 'Every role depends on its tasks, working hours, skills, tools, and review needs. Send the details and a Philippines staffing partner can discuss Filipino talent that fits the brief.';
