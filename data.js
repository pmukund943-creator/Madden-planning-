const LOCATIONS = [
  { name: "Boiler", color: "#f59e0b", req: 5 },
  { name: "Evap / Hydro Jetting", color: "#ef4444", req: 11 },
  { name: "Fabshop", color: "#a855f7", req: 2 },
  { name: "Maaden Day", color: "#22c55e", req: 3 },
  { name: "Maaden Night", color: "#6366f1", req: 3 },
  { name: "OFF", color: "#dc2626", req: 1 },
  { name: "Office/Mgmt", color: "#3b82f6", req: 2 },
  { name: "Standby", color: "#64748b", req: 14 },
  { name: "Vacation", color: "#eab308", req: 1 },
  { name: "Water Plant Ingot", color: "#06b6d4", req: 7 },
  { name: "Water Plant Slab", color: "#0ea5e9", req: 11 },
  { name: "Wet Sucker - 5179", color: "#10b981", req: 8 },
  { name: "Wet Sucker - 5207", color: "#14b8a6", req: 8 },
  { name: "Training", color: "#f97316", req: 0 }
];

const STATUS_LIST = ["D", "N", "P", "OFF", "SB", "NR", "FAB", "VAC", "A", "TRG"];
const STORAGE_KEY = "AYTB_MAADEN_GOLD_PLANNER_FULL_V2";

const SEED_WORKERS = [
  ["32212","Majed Munif","Pr Manager","Office/Mgmt","D","P","","",""],
  ["32280","Ali Baqar","Pr Admin","Office/Mgmt","D","P","","",""],
  ["44369","Osama","Pr Engineer","Water Plant Slab","D","P","","",""],
  ["44081","Vishnu","Supervisor","Water Plant Slab","D","P","","",""],
  ["35193","Ash Mohammad","HSE","Water Plant Slab","D","P","","",""],
  ["28924","Radhe Shyam","Pipe Fitter","Water Plant Slab","D","P","","","SB-OK"],
  ["23730","Phool Chand","JR/FM/FW","Water Plant Slab","D","P","2303248369","0592985356","10K | FW | FM"],
  ["39847","Govind Singh","Jetter/FW","Water Plant Slab","D","P","","","20K | FW"],
  ["44219","Tek Bahadur Thappa","Jetter","Water Plant Slab","D","P","","",""],
  ["36439","Manish Kumar","Jetter","Water Plant Slab","D","P","","",""],
  ["39669","Karthick Murugan","Fitter","Water Plant Slab","D","P","","",""],
  ["29958","Siya Ram","Jetter","Water Plant Slab","D","P","2408266936","0544185033",""],
  ["44246","Indra Bahadur Bisho","Jetter","Water Plant Slab","D","P","2603767381","0570608481","10K"],
  ["39671","Ravikumar","Supervisor","OFF","D","OFF","","",""],
  ["47777","Mahesh Kasturi","Supervisor","Maaden Day","D","P","","",""],
  ["33157","Antonio","HSE","Maaden Day","D","P","2465043335","0540729831",""],
  ["26973","Anilkumar","Driver","Maaden Day","D","P","2356885174","0592386288",""],
  ["47459","Santosh Gupta","Supervisor","Water Plant Ingot","D","P","","",""],
  ["23244","Zambra","WPR","Water Plant Ingot","D","P","","",""],
  ["43970","Om Prakash","Helper","Water Plant Ingot","D","P","","",""],
  ["28851","Mohammad Amam","PF/FM/FW","Water Plant Ingot","N","P","","","10K | FW | FM | SB-OK"],
  ["44218","Yuba Raj Baraili","Jetter/FW","Water Plant Ingot","D","P","","","20K | FW"],
  ["28711","Rakesh Kumar","Jetter","Water Plant Ingot","D","OFF","","",""],
  ["34062","Ambar Bahadur","Jetter","Water Plant Ingot","N","P","2475774739","0593014244",""],
  ["23995","Prem Singh Dhami","Supervisor","Vacation","D","VAC","","",""],
  ["46983","Mukund Pal","Supervisor","Maaden Night","N","P","","",""],
  ["46840","Hafeez Ullah","HSE","Maaden Night","N","P","","",""],
  ["47477","Krishna Prasad Ojha","Driver","Maaden Night","N","P","","",""],
  ["35603","Enoch","HSE","Fabshop","D","P","","",""],
  ["PIS","Mohammad Shaqip","Supervisor","Fabshop","D","P","","",""],
  ["25738","Mahendran Singh","WPR","Evap / Hydro Jetting","D","P","","","10K"],
  ["36038","Jaydev Singh","WPR","Evap / Hydro Jetting","D","P","","","20K"],
  ["25283","Dipendra Nepal","Forman","Evap / Hydro Jetting","D","P","","",""],
  ["23726","Rajkumar Ramkaran","Jetter/FW","Evap / Hydro Jetting","D","P","","","20K | FW"],
  ["28244","Shahabudadin","Jetter/FM","Evap / Hydro Jetting","D","P","","","10K | FM"],
  ["34054","Bir Bahadur Tamang","JR/FM/FW","Evap / Hydro Jetting","D","P","","","20K | FW | FM"],
  ["34061","Ramkumar Ale","JR/FM","Evap / Hydro Jetting","D","P","","","20K | FM"],
  ["34692","Praduman Kahar","Jetter/FW","Evap / Hydro Jetting","D","P","","","20K | FW"],
  ["44220","Tika Ram","Jetter/FW","Evap / Hydro Jetting","D","P","","","20K | FW"],
  ["34051","Bachchu","Jetter","Evap / Hydro Jetting","D","P","2475677494","0573209612","20K"],
  ["34694","Indra Bahadur Magar","Jetter","Evap / Hydro Jetting","D","P","","",""],
  ["44921","Mohammad Fayis","WPR","Wet Sucker - 5179","D","P","","",""],
  ["47738","Abdul Hafeez","WPR","Wet Sucker - 5179","D","P","2644470169","0575239043",""],
  ["43972","Dika Bahadur","Helper","Wet Sucker - 5179","D","P","","",""],
  ["43973","Dhan Bahadur","Helper /FM","Wet Sucker - 5179","D","P","","","FM"],
  ["44256","Samid Saphi","Helper","Wet Sucker - 5179","D","P","","",""],
  ["37585","Kundan Singh","JR/FM","Wet Sucker - 5179","D","P","","","10K | FM"],
  ["42129","Vishnu Harikumar","Driver","Wet Sucker - 5179","D","P","2589319934","0570026327",""],
  ["31068","Showkat Ali","Driver","Wet Sucker - 5179","D","P","","",""],
  ["43256","Vijaykrishna","WPR","Standby","D","SB","","",""],
  ["36037","Harish","WPR","Standby","D","SB","","",""],
  ["43968","Hum Bahadur","Helper /FM","Standby","D","SB","","","FM"],
  ["47478","Anil Das","Helper","Standby","D","SB","","",""],
  ["34063","Amresh Kumar","JR/FM","Standby","D","SB","2475774762","0576251448","20K | FM"],
  ["34052","Benukumar","Jetter/FM","Standby","D","SB","","","FW | FM | SB-PEND"],
  ["44214","Sundar","Driver","Standby","D","SB","","",""],
  ["44213","Pramod Kumar","Driver","Standby","D","SB","","",""],
  ["35920","Murad Ali","Driver","Standby","D","SB","","",""],
  ["37192","MD Noorian Khan","Driver","Standby","D","SB","","",""],
  ["28566","George","Driver","Standby","D","SB","","",""],
  ["34518","Basanta","Driver","Standby","D","SB","","",""],
  ["48237","Amir Dip","Driver","Standby","D","SB","","",""],
  ["NA","Praveen Kumar","Driver","Standby","D","SB","","",""],
  ["35394","Mikidadi","WPR","Wet Sucker - 5207","D","P","2510043876","0564947884",""],
  ["26492","Fayazududdin","WPR","Wet Sucker - 5207","D","P","2341170997","0571136236",""],
  ["47479","Ram Charan","Helper","Wet Sucker - 5207","D","P","","",""],
  ["36218","Deepak Singh","JR/FM","Wet Sucker - 5207","D","P","2520354107","0573438146","10K | FM"],
  ["29769","Sanjay Panda","Jetter","Wet Sucker - 5207","D","P","","",""],
  ["36028","Dharmendra Singh","Jetter/FM","Wet Sucker - 5207","D","P","2517963589","0573299242","FM"],
  ["36881","Meraj Ahmad","Driver","Wet Sucker - 5207","D","P","2530635719","0564081473",""],
  ["44216","Lal Bahadur","Driver","Wet Sucker - 5207","D","P","2603485646","0571817474",""],
  ["44286","Deepak Pandy","WPR","Boiler","D","P","2605328323","0538204749",""],
  ["35393","Kenneth","Helper","Boiler","D","P","","",""],
  ["43975","Suman Katuwal","Helper","Boiler","D","P","","",""],
  ["23731","Rakesh Daia Ram","JR/FM","Boiler","D","P","2303248195","0571278615","10K | FW | FM | SB-PEND"],
  ["36027","Kishan Singh","Jetter/FW","Boiler","D","P","2517963845","0573199691","FW | SB-PEND"]
];

function defaultState() {
  const workers = SEED_WORKERS.map(([bn,name,pos,loc,shift,att,iqama,phone,cards], idx) => ({
    id: (bn && bn !== "NA" && bn !== "PIS") ? "W_" + bn : "W_TMP_" + idx,
    bn, name, pos, loc, prevLoc: loc, shift, att,
    ot: 0, basic: 0, otRate: 0, allow: 0, ded: 0,
    iqama: iqama || "", phone: phone || "", bank: "", iban: "", email: "", cards: cards || "",
    manualLock: bn === "43973", movedFlag: false, movedAt: "",
    extra1: "", extra2: "", extra3: "", extra4: "", extra5: "",
    nameHistory: []
  }));
  const date = "2026-12-22";
  const matrix = {};
  workers.forEach(w => { matrix[w.id] = { [date]: w.att }; });
  return {
    activeDate: date,
    activeMainTab: "sheet",
    activeSubTab: "",
    welcomeEntered: false,
    fontScale: 1,
    targetStrength: 76,
    firebaseUrl: "https://aytb-maaden-planner-default-rtdb.firebaseio.com",
    driveWebhook: "https://script.google.com/macros/s/AKfycbzSjreiLdn3SQ4ORfSM2kfA9lA2MbTVBf94C7EVituVkZYrDN87Ko28FqvM1fd-Ui_5Ig/exec",
    waFields: { name:true, pos:true, cards:true, shift:true, bn:false, iqama:false, phone:false },
    officeFields: { name:true, pos:true, cards:true, shift:true, bn:true, iqama:true, phone:true },
    waShiftFilter: "ALL",
    waSelectedLocs: LOCATIONS.map(l => l.name),
    locOrder: LOCATIONS.map(l => l.name),
    waPreviewCustom: "",
    officePreviewCustom: "",
    reportLogs: {},
    proofPhotos: [],
    signatureData: "",
    preparedBy: "Er. Mukund Pal",
    designation: "Senior Supervisor",
    managerApproval: "Pending",
    historyFilter: "day",
    historySnapshots: { [date]: { date, workers: JSON.parse(JSON.stringify(workers)), updatedAt: new Date().toISOString() } },
    workers,
    matrix,
    matrixSource: {},
    otOverrides: {},
    waNameAliases: {},
    reqs: Object.fromEntries(LOCATIONS.map(l => [l.name, l.req])),
    reportFilters: { fromDate: date, toDate: date, shift: "ALL", locs: LOCATIONS.map(l => l.name), includePhotos: true, sigText: "" },
    waSections: ["plan", "off-next", "standby", "kpi"],
    officeSections: ["plan", "off-next", "standby", "kpi"],
    locFilters: { loc: "ALL", shift: "ALL", status: "ALL", card: "ALL", search: "" },
    masterFilters: { loc: "ALL", shift: "ALL", role: "ALL", card: "ALL", missing: "ALL", search: "" },
    matrixFilter: "",
    bulkNotif: "",
    nextDayPlan: {},
    futureSlots: Array.from({length: 150}, (_, i) => ({ slotNo: i + 1, name: "", bn: "", pos: "", loc: "Standby", shift: "D", att: "SB", iqama: "", phone: "", cards: "", photoData: "", source: "", addedDate: "" })),
    customLogo: "",
    guideLang: "hi",
    guideFontScale: 1,
    waBulkFilter: "ALL",
    customLocations: [],
    csvUpdateLog: "Abhi koi CSV import nahi hui hai.",
    driveSecretToken: "AYTB_MAADEN_SECRET_2026",
    alertSoundEnabled: true,
    appShareLink: "",
    filters: { loc: "ALL", shift: "ALL", role: "ALL", search: "" },
    // === V11.1 RBAC, APPROVAL & CONTROL SYSTEM ===
    rbac: {
      adminPin: "46983",
      editors: [
        { slot: 1, name: "Editor 1", pin: "1111", active: true },
        { slot: 2, name: "Editor 2", pin: "2222", active: true },
        { slot: 3, name: "Editor 3", pin: "3333", active: true }
      ],
      lockedDates: [],
      showMovedInRightCol: false,
      hideSalaryInSelfView: true,
      maxPinAttempts: 5,
      lockoutMinutes: 10,
      extraLabels: {
        extra1: "Extra 1 (PPE)",
        extra2: "Extra 2 (Medical)",
        extra3: "Extra 3 (Permit)",
        extra4: "Extra 4 (Room)",
        extra5: "Extra 5 (Notes)"
      }
    },
    pendingApprovals: [],
    pinSecurity: { failedAttempts: 0, lockedUntil: 0 },
    auditLog: []
  };
}

const ROLE_CATEGORIES = [
  { key: "office", label: "Office Staff", color: "#3b82f6" },
  { key: "supervisor", label: "Supervisor", color: "#0ea5e9" },
  { key: "foreman", label: "Foreman", color: "#8b5cf6" },
  { key: "wpr", label: "WPR", color: "#14b8a6" },
  { key: "safety", label: "Safety (HSE)", color: "#22c55e" },
  { key: "fitter", label: "Fitter", color: "#f59e0b" },
  { key: "helper", label: "Helper", color: "#64748b" },
  { key: "jetter", label: "Jetter", color: "#ef4444" },
  { key: "driver", label: "Driver", color: "#a855f7" }
];

function getRoleCategory(pos) {
  const p = String(pos || "").toLowerCase();
  if (p.includes("manager") || p.includes("admin") || p.includes("engineer")) return "office";
  if (p.includes("supervisor")) return "supervisor";
  if (p.includes("forman") || p.includes("foreman")) return "foreman";
  if (p.includes("wpr")) return "wpr";
  if (p.includes("hse") || p.includes("safety")) return "safety";
  if (p.includes("fitter") || p.includes("pf/")) return "fitter";
  if (p.includes("helper")) return "helper";
  if (p.includes("driver")) return "driver";
  if (p.includes("jetter") || p.includes("jr/")) return "jetter";
  return "helper";
}
