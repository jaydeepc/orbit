export const MockUser = {
  id: "u1",
  name: "Anand Piramal",
  initials: "AP",
  role: "Board Member",
  email: "anand.piramal@piramal.com",
  avatarBg: "bg-gradient-brand"
};

export const MockBoardMembers = [
  { id: "u1", name: "Anand Piramal", email: "anand.piramal@piramal.com", role: "Board Member", initials: "AP" },
  { id: "u2", name: "Ajay Piramal", email: "ajay.piramal@piramal.com", role: "Chairman", initials: "AP" },
  { id: "u3", name: "Swati Piramal", email: "swati.piramal@piramal.com", role: "Vice Chairperson", initials: "SP" },
  { id: "u4", name: "Nandini Piramal", email: "nandini.piramal@piramal.com", role: "Board Member", initials: "NP" },
  { id: "u5", name: "Jairam Sridharan", email: "jairam.sridharan@piramal.com", role: "MD & CEO", initials: "JS" },
  { id: "u6", name: "Upendra Punde", email: "upendra.punde@piramal.com", role: "CFO", initials: "UP" }
];

export const MockAdmin = {
  id: "a1",
  name: "Company Secretary",
  initials: "CS",
  role: "Admin",
  avatarBg: "bg-piramal-main-blue text-white"
};

export const MockMeetings = [
  {
    id: "m1",
    title: "Q3 Strategy & Performance Review",
    date: "2026-04-15",
    time: "10:00 AM - 02:00 PM IST",
    status: "Upcoming",
    location: "Mumbai HQ - Boardroom A / Virtual",
    description: "Quarterly review of financial performance, strategic initiatives, and AI operations roadmap.",
    hasTranscripts: false,
    attendees: ["anand.piramal@piramal.com", "ajay.piramal@piramal.com", "swati.piramal@piramal.com", "jairam.sridharan@piramal.com", "upendra.punde@piramal.com"],
    agendaItems: [
      { id: "a1", time: "10:00 AM", title: "Opening Remarks & Previous Minutes", speaker: "Chairman" },
      { id: "a2", time: "10:30 AM", title: "Q3 Financial Performance", speaker: "CFO" },
      { id: "a3", time: "11:30 AM", title: "AI Operations Roadmap", speaker: "Head of AI" },
      { id: "a4", time: "01:00 PM", title: "Open Discussion & AOB", speaker: "All" }
    ],
    documents: [
      { id: "d1", title: "Q3 Financials Deck", type: "pdf", pages: 45, readStatus: "unread", category: "Financials" },
      { id: "d2", title: "IndiaRF AI Operations Roadmap", type: "pptx", pages: 24, readStatus: "unread", fileUrl: "/IndiaRF_AI_Operations_Roadmap.pptx", category: "Strategy" },
      { id: "d3", title: "Minutes of Previous Meeting", type: "pdf", pages: 5, readStatus: "read", category: "Legal & Compliance" }
    ]
  },
  {
    id: "m2",
    title: "Risk Management Committee",
    date: "2026-05-10",
    time: "11:00 AM - 01:00 PM IST",
    status: "Scheduled",
    location: "Virtual",
    description: "Bi-annual review of enterprise risk framework and compliance updates.",
    hasTranscripts: false,
    attendees: ["anand.piramal@piramal.com", "nandini.piramal@piramal.com", "upendra.punde@piramal.com"],
    agendaItems: [
      { id: "r1", time: "11:00 AM", title: "Opening & Compliance Overview", speaker: "CRO" },
      { id: "r2", time: "11:45 AM", title: "Cybersecurity Posture", speaker: "CISO" }
    ],
    documents: [
      { id: "d4", title: "Enterprise Risk Framework 2026", type: "pdf", pages: 60, readStatus: "unread", category: "Legal & Compliance" },
      { id: "d5", title: "Cybersecurity Internal Audit", type: "pdf", pages: 18, readStatus: "unread", category: "Technology" }
    ]
  },
  {
    id: "m3",
    title: "Annual General Meeting 2025",
    date: "2025-12-10",
    time: "10:00 AM - 04:00 PM IST",
    status: "Completed",
    location: "Mumbai HQ",
    description: "End of year financial disclosures and shareholder updates. Full transcripts and intelligence enabled.",
    hasTranscripts: true,
    attendees: ["anand.piramal@piramal.com", "ajay.piramal@piramal.com", "swati.piramal@piramal.com", "nandini.piramal@piramal.com", "jairam.sridharan@piramal.com", "upendra.punde@piramal.com"],
    agendaItems: [
      { id: "c1", time: "10:00 AM", title: "Chairman's Address", speaker: "Chairman" },
      { id: "c2", time: "11:30 AM", title: "Annual Financial Report", speaker: "CFO" }
    ],
    documents: [
      { id: "d6", title: "AGM 2025 Full Report", type: "pdf", pages: 110, readStatus: "read", category: "Financials" }
    ]
  }
];

export const MockAllDocuments = [
  ...MockMeetings.flatMap(m => m.documents.map(d => ({...d, meetingTitle: m.title, meetingId: m.id}))),
  { id: "d10", title: "Annual Report 2025", type: "pdf", pages: 120, readStatus: "read", meetingTitle: "Annual General Meeting", meetingId: "agm25", category: "Financials" },
  { id: "d11", title: "Board Charter Updates", type: "pdf", pages: 12, readStatus: "read", meetingTitle: "Governance Committee", meetingId: "gov1", category: "Legal & Compliance" },
  { id: "d12", title: "Q2 Financial Summaries", type: "pptx", pages: 30, readStatus: "read", meetingTitle: "Q2 Performance Review", meetingId: "q2rev", category: "Financials" }
];

export const MockActionItems = [
  { id: "act1", task: "Review & Sign off on Q3 Audit Report", deadline: "2026-04-12", status: "Pending", priority: "High", meetingRef: "Q2 Performance Review" },
  { id: "act2", task: "Provide feedback on new IndiaRF AI integration plan", deadline: "2026-04-14", status: "Pending", priority: "Medium", meetingRef: "Q3 Strategy & Performance Review", meetingId: "m1", fileId: "d2" },
  { id: "act3", task: "Complete Cyber Awareness Board Training module", deadline: "2026-04-30", status: "Overdue", priority: "High", meetingRef: "Risk Management Committee", meetingId: "m2", fileId: "d5" },
  { id: "act4", task: "Approve Board Charter Amendments", deadline: "2026-03-15", status: "Completed", priority: "Low", meetingRef: "Governance Committee" }
];
