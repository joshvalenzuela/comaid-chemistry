import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Award,
  Atom,
  Beaker,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Check,
  CircleHelp,
  FlaskConical,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Menu,
  Minus,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001/api";
const XP_REWARDS = { lesson: 20, knowledgeCheck: 5, assessmentPoint: 2 };

const lessonSections = [
  {
    id: "definition",
    label: "What is chemistry?",
    duration: "15 min",
    icon: Beaker,
    heading: "Chemistry is the study of matter and its changes.",
    body: "Your phone, clothing, drinking water, and even the air around you are matter. Chemistry studies matter's composition, structure, properties, and changes. It is often called the central science because it connects biology, physics, medicine, and environmental science.",
    fact: "Composition asks what something is made of. Structure asks how its particles are arranged. Properties describe how it behaves. Changes describe what happens when conditions or substances interact.",
    ideaTitle: "Four ways to investigate matter",
    idea: "Explore each concept card, then use the particle and atom controls to see how invisible structures explain what we observe.",
    prompt: "Which particle determines an atom's element?",
    options: ["Proton", "Neutron", "Electron"],
    answer: "Proton",
  },
  {
    id: "importance",
    label: "Why chemistry matters",
    duration: "12 min",
    icon: Lightbulb,
    heading: "Chemistry helps us understand and improve the world.",
    body: "Modern medicine, clean drinking water, batteries, fertilizers, and soap all draw on chemistry. It helps solve problems, create materials, improve technology, and understand nature. Responsible chemistry also considers safety, waste, and effects on people and the planet.",
    fact: "Green chemistry designs products and processes that reduce waste and hazards while using resources more efficiently.",
    ideaTitle: "Be the problem solver",
    idea: "Choose a response to each community challenge. Look for solutions that are measured, effective, and considerate of the environment.",
    prompt:
      "A farmer wants healthier crops without polluting nearby waterways. What is the best first step?",
    options: [
      "Test soil and apply appropriate nutrients",
      "Apply as much fertilizer as possible",
      "Stop monitoring the soil",
    ],
    answer: "Test soil and apply appropriate nutrients",
  },
  {
    id: "branches",
    label: "Branches of chemistry",
    duration: "14 min",
    icon: FlaskConical,
    heading: "Different branches ask different chemistry questions.",
    body: "Chemistry includes fields that focus on different questions, and real research often combines them. Explore the five major branches, then match each scientist's question to the field that would lead the investigation.",
    fact: "A battery project can combine materials, measurement, molecular structure, energy, and chemical reactions.",
    ideaTitle: "Connect the branches",
    idea: "Read the five branch summaries, then match each research task to its closest field. More than one branch may contribute to real research.",
    prompt: "Which branch studies chemical processes in living organisms?",
    options: ["Biochemistry", "Inorganic chemistry", "Analytical chemistry"],
    answer: "Biochemistry",
  },
  {
    id: "everyday",
    label: "Chemistry in everyday life",
    duration: "15 min",
    icon: Sparkles,
    heading: "Chemistry is already part of your daily routine.",
    body: "Cooking, cleaning, charging a phone, and breathing all involve chemistry. Some changes only alter form or state; others make new substances. Explore familiar examples, and remember that labels and safe handling matter when using household products.",
    fact: "A candle shows both kinds of change: wax melting is physical, while wax vapor burning is chemical. Clues such as gas, lasting color, heat, or a new smell can be evidence of a chemical change.",
    ideaTitle: "Look for the evidence",
    idea: "Try the apple-browning activity and the household safety check. Notice which conditions change a process and which choices keep people safe.",
    prompt: "Which situation is a chemical change?",
    options: ["An iron nail rusting", "Ice cream melting", "Glass breaking"],
    answer: "An iron nail rusting",
  },
];

const finalQuiz = [
  {
    type: "choice",
    question: "Which statement best describes chemistry?",
    options: [
      "The study of matter, its properties, and its changes",
      "The study of planets only",
      "The study of numbers",
    ],
    answer: "The study of matter, its properties, and its changes",
  },
  {
    type: "choice",
    question: "Which particle determines the identity of an element?",
    options: ["Proton", "Neutron", "Electron", "Molecule"],
    answer: "Proton",
  },
  {
    type: "choice",
    question: "Which branch studies chemical processes in living organisms?",
    options: [
      "Organic chemistry",
      "Physical chemistry",
      "Biochemistry",
      "Analytical chemistry",
    ],
    answer: "Biochemistry",
  },
  {
    type: "choice",
    question: "Which is a chemical change?",
    options: ["Melting ice", "Cutting paper", "Rusting iron", "Freezing water"],
    answer: "Rusting iron",
  },
  {
    type: "choice",
    question: "Which branch identifies and measures substances in water?",
    options: [
      "Analytical chemistry",
      "Organic chemistry",
      "Biochemistry",
      "Physical chemistry",
    ],
    answer: "Analytical chemistry",
  },
  {
    type: "choice",
    question: "Why is chemistry called the central science?",
    options: [
      "It connects and supports many scientific fields",
      "It is the only branch of science",
      "It studies living things only",
      "It avoids using evidence from other fields",
    ],
    answer: "It connects and supports many scientific fields",
  },
  {
    type: "choice",
    question: "Why can soap help lift grease so it rinses away?",
    options: [
      "Its regions interact with both water and oily substances",
      "It turns grease into metal",
      "It removes the need for water",
      "It always heats the surface",
    ],
    answer: "Its regions interact with both water and oily substances",
  },
  {
    type: "trueFalse",
    question: "Matter must be visible to exist.",
    options: ["True", "False"],
    answer: "False",
  },
  {
    type: "trueFalse",
    question: "Melting ice changes water into a different chemical substance.",
    options: ["True", "False"],
    answer: "False",
  },
  {
    type: "trueFalse",
    question: "Chemistry contributes to medicines and modern technologies.",
    options: ["True", "False"],
    answer: "True",
  },
  {
    type: "trueFalse",
    question: "Changing an atom's number of protons changes its element.",
    options: ["True", "False"],
    answer: "True",
  },
  {
    type: "matching",
    question: "Match each branch to its primary focus.",
    pairs: [
      { prompt: "Carbon-based compounds", answer: "Organic chemistry" },
      { prompt: "Metals, minerals, and salts", answer: "Inorganic chemistry" },
      { prompt: "Energy and chemical behavior", answer: "Physical chemistry" },
      {
        prompt: "Identifying and measuring substances",
        answer: "Analytical chemistry",
      },
      { prompt: "Chemical processes in living things", answer: "Biochemistry" },
    ],
    options: [
      "Organic chemistry",
      "Inorganic chemistry",
      "Physical chemistry",
      "Analytical chemistry",
      "Biochemistry",
    ],
  },
  {
    type: "matching",
    question: "Classify each example as a physical or chemical change.",
    pairs: [
      { prompt: "Burning wood", answer: "Chemical" },
      { prompt: "Melting chocolate", answer: "Physical" },
      { prompt: "Rusting metal", answer: "Chemical" },
      { prompt: "Breaking glass", answer: "Physical" },
    ],
    options: ["Physical", "Chemical"],
  },
  {
    type: "atom",
    question: "Build a neutral oxygen-16 atom.",
    answer: { protons: 8, neutrons: 8, electrons: 8 },
  },
  {
    type: "kitchen",
    question: "Match three kitchen examples with the chemistry involved.",
    pairs: [
      { prompt: "Cooking an egg", answer: "Heat changes protein structure" },
      { prompt: "Bread rising", answer: "Yeast releases carbon dioxide" },
      {
        prompt: "Apple browning",
        answer: "Enzymes react after exposure to oxygen",
      },
      {
        prompt: "Soap lifting grease",
        answer: "Molecules interact with oil and water",
      },
    ],
    options: [
      "Heat changes protein structure",
      "Yeast releases carbon dioxide",
      "Enzymes react after exposure to oxygen",
      "Molecules interact with oil and water",
    ],
  },
];

const periodicElementData = `
H|Hydrogen
He|Helium
Li|Lithium
Be|Beryllium
B|Boron
C|Carbon
N|Nitrogen
O|Oxygen
F|Fluorine
Ne|Neon
Na|Sodium
Mg|Magnesium
Al|Aluminium
Si|Silicon
P|Phosphorus
S|Sulfur
Cl|Chlorine
Ar|Argon
K|Potassium
Ca|Calcium
Sc|Scandium
Ti|Titanium
V|Vanadium
Cr|Chromium
Mn|Manganese
Fe|Iron
Co|Cobalt
Ni|Nickel
Cu|Copper
Zn|Zinc
Ga|Gallium
Ge|Germanium
As|Arsenic
Se|Selenium
Br|Bromine
Kr|Krypton
Rb|Rubidium
Sr|Strontium
Y|Yttrium
Zr|Zirconium
Nb|Niobium
Mo|Molybdenum
Tc|Technetium
Ru|Ruthenium
Rh|Rhodium
Pd|Palladium
Ag|Silver
Cd|Cadmium
In|Indium
Sn|Tin
Sb|Antimony
Te|Tellurium
I|Iodine
Xe|Xenon
Cs|Caesium
Ba|Barium
La|Lanthanum
Ce|Cerium
Pr|Praseodymium
Nd|Neodymium
Pm|Promethium
Sm|Samarium
Eu|Europium
Gd|Gadolinium
Tb|Terbium
Dy|Dysprosium
Ho|Holmium
Er|Erbium
Tm|Thulium
Yb|Ytterbium
Lu|Lutetium
Hf|Hafnium
Ta|Tantalum
W|Tungsten
Re|Rhenium
Os|Osmium
Ir|Iridium
Pt|Platinum
Au|Gold
Hg|Mercury
Tl|Thallium
Pb|Lead
Bi|Bismuth
Po|Polonium
At|Astatine
Rn|Radon
Fr|Francium
Ra|Radium
Ac|Actinium
Th|Thorium
Pa|Protactinium
U|Uranium
Np|Neptunium
Pu|Plutonium
Am|Americium
Cm|Curium
Bk|Berkelium
Cf|Californium
Es|Einsteinium
Fm|Fermium
Md|Mendelevium
No|Nobelium
Lr|Lawrencium
Rf|Rutherfordium
Db|Dubnium
Sg|Seaborgium
Bh|Bohrium
Hs|Hassium
Mt|Meitnerium
Ds|Darmstadtium
Rg|Roentgenium
Cn|Copernicium
Nh|Nihonium
Fl|Flerovium
Mc|Moscovium
Lv|Livermorium
Ts|Tennessine
Og|Oganesson
`
  .trim()
  .split(/\r?\n/)
  .map((entry) => entry.split("|"));

function getElementCategory(atomicNumber) {
  if ([3, 11, 19, 37, 55, 87].includes(atomicNumber)) return "Alkali metal";
  if ([4, 12, 20, 38, 56, 88].includes(atomicNumber))
    return "Alkaline earth metal";
  if (atomicNumber >= 57 && atomicNumber <= 71) return "Lanthanide";
  if (atomicNumber >= 89 && atomicNumber <= 103) return "Actinide";
  if (
    (atomicNumber >= 21 && atomicNumber <= 30) ||
    (atomicNumber >= 39 && atomicNumber <= 48) ||
    (atomicNumber >= 72 && atomicNumber <= 80) ||
    (atomicNumber >= 104 && atomicNumber <= 112)
  )
    return "Transition metal";
  if ([5, 14, 32, 33, 51, 52].includes(atomicNumber)) return "Metalloid";
  if ([9, 17, 35, 53, 85, 117].includes(atomicNumber)) return "Halogen";
  if ([2, 10, 18, 36, 54, 86, 118].includes(atomicNumber)) return "Noble gas";
  if ([1, 6, 7, 8, 15, 16, 34].includes(atomicNumber))
    return "Reactive nonmetal";
  return "Post-transition metal";
}

function getElementPosition(atomicNumber) {
  if (atomicNumber === 1) return { period: 1, group: 1 };
  if (atomicNumber === 2) return { period: 1, group: 18 };
  if (atomicNumber <= 10)
    return {
      period: 2,
      group: atomicNumber <= 4 ? atomicNumber - 2 : atomicNumber + 8,
    };
  if (atomicNumber <= 18)
    return {
      period: 3,
      group: atomicNumber <= 12 ? atomicNumber - 10 : atomicNumber,
    };
  if (atomicNumber <= 36) return { period: 4, group: atomicNumber - 18 };
  if (atomicNumber <= 54) return { period: 5, group: atomicNumber - 36 };
  if (atomicNumber <= 56) return { period: 6, group: atomicNumber - 54 };
  if (atomicNumber <= 71) return { period: 8, group: atomicNumber - 54 };
  if (atomicNumber <= 86) return { period: 6, group: atomicNumber - 68 };
  if (atomicNumber <= 88) return { period: 7, group: atomicNumber - 86 };
  if (atomicNumber <= 103) return { period: 9, group: atomicNumber - 86 };
  return { period: 7, group: atomicNumber - 100 };
}

const periodicElements = periodicElementData.map(([symbol, name], index) => {
  const atomicNumber = index + 1;
  const position = getElementPosition(atomicNumber);
  const category = getElementCategory(atomicNumber);
  return {
    atomicNumber,
    symbol,
    name,
    category,
    ...position,
    block:
      category === "Lanthanide" || category === "Actinide"
        ? "f-block"
        : position.group <= 2
          ? "s-block"
          : position.group >= 13
            ? "p-block"
            : "d-block",
  };
});

const leaderboard = [
  { rank: 1, name: "Maya Chen", initials: "MC", points: 1240, color: "yellow" },
  {
    rank: 2,
    name: "Noah Williams",
    initials: "NW",
    points: 1175,
    color: "blue",
  },
  { rank: 3, name: "Aisha Patel", initials: "AP", points: 1080, color: "teal" },
];

const rankLevels = [
  { name: "Hydrogen", symbol: "H", threshold: 0, color: "violet" },
  { name: "Helium", symbol: "He", threshold: 100, color: "teal" },
  { name: "Lithium", symbol: "Li", threshold: 250, color: "blue" },
  { name: "Beryllium", symbol: "Be", threshold: 500, color: "yellow" },
  { name: "Boron", symbol: "B", threshold: 800, color: "violet" },
  { name: "Carbon", symbol: "C", threshold: 1200, color: "teal" },
  { name: "Nitrogen", symbol: "N", threshold: 1700, color: "blue" },
  { name: "Oxygen", symbol: "O", threshold: 2300, color: "yellow" },
  { name: "Fluorine", symbol: "F", threshold: 3000, color: "violet" },
  { name: "Neon", symbol: "Ne", threshold: 4000, color: "teal" },
];

function getRank(points) {
  return (
    [...rankLevels].reverse().find((rank) => points >= rank.threshold) ||
    rankLevels[0]
  );
}
function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
function nextRankText(points) {
  const next = rankLevels.find((rank) => rank.threshold > points);
  return next
    ? `${next.threshold - points} XP to ${next.name}`
    : "Top element reached";
}
function App() {
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState("dashboard");
  const [activeSection, setActiveSection] = useState("definition");
  const [completedSections, setCompletedSections] = useState([]);
  const [points, setPoints] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [periodicTableOpen, setPeriodicTableOpen] = useState(false);
  const [leaderboardRows, setLeaderboardRows] = useState([]);
  const rank = getRank(points);
  useEffect(() => {
    const token = localStorage.getItem("valengog-token");
    if (token) {
      fetch(`${API_BASE}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((response) => {
          if (!response.ok) throw new Error("Session expired");
          return response.json();
        })
        .then(({ user: account }) => {
          setUser({ ...account, token });
          setPoints(account.xp || 0);
          setCompletedSections([
            ...(account.completedSections || []),
            ...(account.completedQuizzes || []).map((quizId) =>
              quizId === "final" ? "final-quiz" : `${quizId}-quiz`,
            ),
          ]);
        })
        .catch(() => localStorage.removeItem("valengog-token"));
    }
    let active = true;
    const refreshLeaderboard = async () => {
      try {
        const response = await fetch(`${API_BASE}/leaderboard`);
        if (response.ok) {
          const data = await response.json();
          if (active) setLeaderboardRows(data.leaderboard || []);
        }
      } catch {}
    };
    refreshLeaderboard();
    const interval = setInterval(refreshLeaderboard, 15000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);
  const persistProgress = (nextPoints, nextSections, progress = {}) => {
    const amount = Math.max(nextPoints - points, 0);
    setPoints(nextPoints);
    setCompletedSections(nextSections);
    if (user?.token && (amount > 0 || progress.lessonId || progress.quizId))
      fetch(`${API_BASE}/progress/xp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(progress),
      })
        .then((response) => {
          if (!response.ok) throw new Error("Could not save progress");
          return response.json();
        })
        .then(async ({ user: account }) => {
          setUser((current) => ({ ...current, ...account }));
          setPoints(account.xp);
          const leaderboardResponse = await fetch(`${API_BASE}/leaderboard`);
          if (!leaderboardResponse.ok) return;
          const data = await leaderboardResponse.json();
          setLeaderboardRows(data.leaderboard || []);
        })
        .catch(() => {});
  };
  const login = (account) => {
    setUser(account);
    setPoints(account.xp || 0);
    setCompletedSections([
      ...(account.completedSections || []),
      ...(account.completedQuizzes || []).map((quizId) =>
        quizId === "final" ? "final-quiz" : `${quizId}-quiz`,
      ),
    ]);
    localStorage.setItem("valengog-token", account.token);
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("valengog-token");
  };
  if (!user) return <AuthScreen onAuthenticated={login} />;
  const openSection = (id) => {
    setActiveSection(id);
    setActiveView("lesson");
    setMobileOpen(false);
  };
  const completeCurrent = () => {
    const nextSections = completedSections.includes(activeSection)
      ? completedSections
      : [...completedSections, activeSection];
    persistProgress(
      points +
        (completedSections.includes(activeSection) ? 0 : XP_REWARDS.lesson),
      nextSections,
      { lessonId: activeSection },
    );
    const currentIndex = lessonSections.findIndex(
      (section) => section.id === activeSection,
    );
    if (currentIndex < lessonSections.length - 1)
      setActiveSection(lessonSections[currentIndex + 1].id);
    else setActiveView("quiz");
  };
  const awardMiniQuiz = (answer) => {
    const section = lessonSections.find((item) => item.id === activeSection);
    if (
      answer === section.answer &&
      !completedSections.includes(`${activeSection}-quiz`)
    )
      persistProgress(
        points + XP_REWARDS.knowledgeCheck,
        [...completedSections, `${activeSection}-quiz`],
        { quizId: `${activeSection}-quiz`, score: 1 },
      );
  };
  const navigate = (view) => {
    setActiveView(view);
    setMobileOpen(false);
  };
  const progress = Math.round(
    (completedSections.filter((item) =>
      lessonSections.some((section) => section.id === item),
    ).length /
      lessonSections.length) *
      100,
  );
  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        navigate={navigate}
        openSection={openSection}
        activeSection={activeSection}
        completedSections={completedSections}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <div className="breadcrumb">
            <span>My learning</span>
            <ChevronRight size={15} />
            <strong>
              {activeView === "dashboard"
                ? "Dashboard"
                : activeView === "intro"
                  ? "Module introduction"
                  : activeView === "lesson"
                    ? "Module 1"
                    : activeView === "quiz"
                      ? "Final assessment"
                      : "Leaderboard"}
            </strong>
          </div>
          <div className="topbar-actions">
            <div className="profile-menu">
              <button
                className="profile-button"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <span className="avatar avatar-violet">
                  {getInitials(user.name)}
                </span>
                <span className="profile-name">{user.name}</span>
                <ChevronDown size={15} />
              </button>
              {profileOpen && (
                <div className="profile-dropdown">
                  <div>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                  <button onClick={logout}>
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        {activeView === "dashboard" && (
          <Dashboard
            user={user}
            points={points}
            rank={rank}
            progress={progress}
            completedSections={completedSections}
            openSection={openSection}
            navigate={navigate}
          />
        )}
        {activeView === "intro" && (
          <ModuleIntro
            completedSections={completedSections}
            progress={progress}
            openSection={openSection}
          />
        )}
        {activeView === "lesson" && (
          <Lesson
            activeSection={activeSection}
            setActiveSection={setActiveSection}
            completedSections={completedSections}
            progress={progress}
            openSection={openSection}
            completeCurrent={completeCurrent}
            awardMiniQuiz={awardMiniQuiz}
          />
        )}
        {activeView === "quiz" && (
          <ModuleQuiz
            points={points}
            completedSections={completedSections}
            persistProgress={persistProgress}
            navigate={navigate}
            user={user}
          />
        )}
        {activeView === "leaderboard" && (
          <Leaderboard
            points={points}
            rank={rank}
            user={user}
            leaderboardRows={leaderboardRows}
          />
        )}
      </main>
      <button
        className="periodic-table-launcher"
        onClick={() => setPeriodicTableOpen(true)}
        aria-haspopup="dialog"
      >
        <Atom size={18} />
        <span>Periodic table</span>
      </button>
      {periodicTableOpen && (
        <PeriodicTableModal onClose={() => setPeriodicTableOpen(false)} />
      )}
    </div>
  );
}

function PeriodicTableModal({ onClose }) {
  const [activeElement, setActiveElement] = useState(periodicElements[0]);
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);
  const selectElement = (element) => setActiveElement(element);
  return (
    <div
      className="periodic-table-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <section
        className="periodic-table-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="periodic-table-title"
      >
        <header className="periodic-table-header">
          <div>
            <p className="eyebrow">Chemistry reference</p>
            <h2 id="periodic-table-title">Periodic table of elements</h2>
          </div>
          <button
            className="periodic-table-close"
            onClick={onClose}
            aria-label="Close periodic table"
            autoFocus
          >
            <X size={20} />
          </button>
        </header>
        <div className="periodic-table-layout">
          <div className="periodic-table-scroll">
            <div className="periodic-table-grid" aria-label="Periodic table">
              {Array.from({ length: 18 }, (_, index) => (
                <span
                  className="periodic-group-number"
                  key={`group-${index + 1}`}
                  style={{ gridColumn: index + 1, gridRow: 1 }}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
              ))}
              <span
                className="periodic-series-label"
                style={{ gridColumn: "1 / span 2", gridRow: 9 }}
              >
                Lanthanides
              </span>
              <span
                className="periodic-series-label"
                style={{ gridColumn: "1 / span 2", gridRow: 10 }}
              >
                Actinides
              </span>
              {periodicElements.map((element) => (
                <button
                  key={element.atomicNumber}
                  className={`periodic-element category-${element.category.toLowerCase().replaceAll(" ", "-")} ${activeElement.atomicNumber === element.atomicNumber ? "element-active" : ""}`}
                  style={{
                    gridColumn: element.group,
                    gridRow: element.period + 1,
                  }}
                  onMouseEnter={() => selectElement(element)}
                  onFocus={() => selectElement(element)}
                  onClick={() => selectElement(element)}
                  aria-label={`${element.name}, ${element.symbol}, atomic number ${element.atomicNumber}, ${element.category}`}
                  title={`${element.name} (${element.symbol})`}
                >
                  <small>{element.atomicNumber}</small>
                  <strong>{element.symbol}</strong>
                </button>
              ))}
            </div>
          </div>
          <aside className="periodic-element-details" aria-live="polite">
            <span
              className={`periodic-detail-category category-${activeElement.category.toLowerCase().replaceAll(" ", "-")}`}
            >
              {activeElement.category}
            </span>
            <div className="periodic-detail-symbol">
              <small>{activeElement.atomicNumber}</small>
              <strong>{activeElement.symbol}</strong>
            </div>
            <h3>{activeElement.name}</h3>
            <dl>
              <div>
                <dt>Atomic number</dt>
                <dd>{activeElement.atomicNumber}</dd>
              </div>
              <div>
                <dt>Group</dt>
                <dd>
                  {activeElement.category === "Lanthanide" ||
                  activeElement.category === "Actinide"
                    ? "f-block series"
                    : activeElement.group}
                </dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>
                  {activeElement.period === 8
                    ? "6 (lanthanide series)"
                    : activeElement.period === 9
                      ? "7 (actinide series)"
                      : activeElement.period}
                </dd>
              </div>
              <div>
                <dt>Block</dt>
                <dd>{activeElement.block}</dd>
              </div>
            </dl>
            <p>Move over or focus another element to inspect it.</p>
          </aside>
        </div>
      </section>
    </div>
  );
}

function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const response = await fetch(
        `${API_BASE}/auth/${mode === "login" ? "login" : "register"}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        },
      );
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not authenticate");
      onAuthenticated({ ...data.user, token: data.token });
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  return (
    <div className="auth-shell">
      <div className="auth-art">
        <div className="brand auth-brand">
          <div className="brand-mark">
            <FlaskConical size={22} />
          </div>
          <div>
            <strong>VALENGOG</strong>
            <small>LABS</small>
          </div>
        </div>

        <p>
          Learn.
          <br />
          <strong>Know more about chemistry.</strong>
        </p>
        <span className="auth-caption">
          A chemistry adventure, one element at a time.
        </span>
      </div>
      <div className="auth-panel">
        <div className="auth-panel-inner">
          <p className="eyebrow">Your learning lab</p>
          <h1>{mode === "login" ? "Welcome back." : "Start your journey."}</h1>
          <p className="subheading">
            {mode === "login"
              ? "Sign in to pick up where you left off."
              : "Create an account and begin at Hydrogen."}
          </p>
          <form onSubmit={submit}>
            {mode === "register" && (
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full name"
                required
              />
            )}
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              minLength="6"
              required
            />
            <button className="primary-button" type="submit">
              {mode === "login" ? "Sign in" : "Create account"}{" "}
              <ChevronRight size={16} />
            </button>
            {error && <p className="form-error">{error}</p>}
          </form>
          <div className="auth-switch">
            {mode === "login" ? "New to Valengog?" : "Already have an account?"}{" "}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </div>
          <div className="auth-note">
            <ShieldCheck size={15} /> Footer text.
          </div>
        </div>
      </div>
    </div>
  );
}

function Sidebar({
  activeView,
  navigate,
  openSection,
  activeSection,
  completedSections,
  mobileOpen,
  setMobileOpen,
}) {
  const isModuleActive = ["intro", "lesson", "quiz"].includes(activeView);
  const [moduleOpen, setModuleOpen] = useState(isModuleActive);
  useEffect(() => {
    if (isModuleActive) setModuleOpen(true);
  }, [isModuleActive]);
  return (
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-mark">
          <FlaskConical size={22} />
        </div>
        <div>
          <strong>VALENGOG</strong>
          <small>LABS</small>
        </div>
      </div>
      <nav className="nav-links">
        <div className="nav-label">Workspace</div>
        <NavItem
          icon={LayoutDashboard}
          label="Dashboard"
          active={activeView === "dashboard"}
          onClick={() => navigate("dashboard")}
        />
        <button
          className={`nav-item module-disclosure ${isModuleActive ? "active" : ""}`}
          onClick={() => setModuleOpen((open) => !open)}
          aria-expanded={moduleOpen}
          aria-controls="module-1-navigation"
        >
          <BookOpen size={17} />
          <span>Module 1</span>
          <ChevronDown
            className={`module-disclosure-chevron ${moduleOpen ? "expanded" : ""}`}
            size={15}
          />
        </button>
        <div
          className="module-nav-children"
          id="module-1-navigation"
          hidden={!moduleOpen}
        >
          <button
            className={`nav-item module-nav-item ${activeView === "intro" ? "active" : ""}`}
            onClick={() => navigate("intro")}
          >
            <BookOpen size={17} />
            <span>Introduction</span>
          </button>
          {lessonSections.map((section, index) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                className={`nav-item module-nav-item ${activeView === "lesson" && activeSection === section.id ? "active" : ""}`}
                onClick={() => openSection(section.id)}
              >
                <span className="module-nav-number">
                  {completedSections.includes(section.id) ? (
                    <ShieldCheck size={14} />
                  ) : (
                    `0${index + 1}`
                  )}
                </span>
                <span>{section.label}</span>
                <Icon size={15} />
              </button>
            );
          })}
          <button
            className={`nav-item module-nav-item ${activeView === "quiz" ? "active" : ""}`}
            onClick={() => navigate("quiz")}
          >
            <Trophy size={17} />
            <span>Final assessment</span>
          </button>
        </div>
        <NavItem
          icon={Trophy}
          label="Leaderboard"
          active={activeView === "leaderboard"}
          onClick={() => navigate("leaderboard")}
        />
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-footer">
          <span>© 2026 Valengog</span>
          <span className="online-dot">● Online</span>
        </div>
      </div>
    </aside>
  );
}

function ModuleIntro({ completedSections, progress, openSection }) {
  const objectives = [
    "Explain what chemistry studies",
    "Describe where chemistry helps society",
    "Recognize five major branches",
    "Distinguish physical and chemical changes",
    "Explore atoms and states of matter",
  ];
  return (
    <div className="page module-intro-page">
      <section className="intro-hero">
        <div className="intro-copy">
          <p className="eyebrow">Module 1 · 4 lessons · 56 minutes</p>
          <h1>Chemistry is everywhere.</h1>
          <p>
            Why does ice melt, an apple brown, or food smell different after
            cooking? Soap, rust, and the air you breathe all tell a chemistry
            story. Let’s explore the matter and changes behind everyday life.
          </p>
          <button
            className="primary-button"
            onClick={() => openSection(lessonSections[0].id)}
          >
            Start exploring <ChevronRight size={16} />
          </button>
        </div>
        <div className="intro-progress">
          <span>Module progress</span>
          <strong>{progress}%</strong>
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
          <small>
            {
              completedSections.filter((item) =>
                lessonSections.some((section) => section.id === item),
              ).length
            }{" "}
            of 4 lessons complete
          </small>
        </div>
      </section>
      <section className="intro-objectives">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Your learning goals</p>
            <h2>By the end, you can…</h2>
          </div>
        </div>
        <div className="objective-list">
          {objectives.map((objective) => (
            <span key={objective}>
              <Check size={15} /> {objective}
            </span>
          ))}
        </div>
      </section>
      <section className="intro-lessons">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The learning path</p>
            <h2>Four ways to look at matter</h2>
          </div>
        </div>
        <div className="intro-lesson-grid">
          {lessonSections.map((section, index) => {
            const Icon = section.icon;
            const done = completedSections.includes(section.id);
            return (
              <button
                className="intro-lesson"
                key={section.id}
                onClick={() => openSection(section.id)}
              >
                <span className="intro-lesson-top">
                  <span className={`lesson-icon lesson-icon-${index + 1}`}>
                    {done ? <ShieldCheck size={18} /> : <Icon size={18} />}
                  </span>
                  <span>{done ? "Complete" : `0${index + 1}`}</span>
                </span>
                <strong>{section.label}</strong>
                <span>{section.heading}</span>
                <small>
                  {section.duration} · +{XP_REWARDS.lesson} XP
                </small>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, onClick, badge }) {
  return (
    <button className={`nav-item ${active ? "active" : ""}`} onClick={onClick}>
      <Icon size={18} />
      <span>{label}</span>
      {badge && <span className="nav-badge">{badge}</span>}
    </button>
  );
}

function Dashboard({
  user,
  points,
  rank,
  progress,
  completedSections,
  openSection,
  navigate,
}) {
  const completed = completedSections.filter((item) =>
    lessonSections.some((section) => section.id === item),
  ).length;
  const miniQuizCount = completedSections.filter(
    (item) => item.endsWith("-quiz") && item !== "final-quiz",
  ).length;
  const moduleMaximum =
    lessonSections.length * (XP_REWARDS.lesson + XP_REWARDS.knowledgeCheck) +
    finalQuiz.length * XP_REWARDS.assessmentPoint;
  const moduleEarned = Math.min(points, moduleMaximum);
  const moduleRemaining = Math.max(moduleMaximum - moduleEarned, 0);
  const nextSection = lessonSections.find(
    (section) => !completedSections.includes(section.id),
  );
  return (
    <div className="page page-dashboard">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">Thursday, October 15, 2026</p>
          <h1>
            Welcome back, {user.name.split(" ")[0]}{" "}
            <span className="wave">✦</span>
          </h1>
          <p className="subheading">You are {rank.name}.</p>
        </div>
        <button
          className="primary-button"
          onClick={() =>
            nextSection ? openSection(nextSection.id) : navigate("quiz")
          }
        >
          <Play size={16} fill="currentColor" />{" "}
          {nextSection ? "Continue learning" : "Take module quiz"}
        </button>
      </section>
      <section className="stats-grid stats-grid-compact">
        <StatCard
          icon={Zap}
          value={points.toLocaleString()}
          label="Total XP"
          detail="Keep climbing"
          tone="yellow"
        />
        <StatCard
          icon={BookOpen}
          value={`${progress}%`}
          label="Module progress"
          detail={`${completed}/4 lessons complete`}
          tone="blue"
        />
      </section>
      <div className="dashboard-grid">
        <section className="surface module-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Your current module</p>
              <h2>Module 1: Introduction to Chemistry</h2>
            </div>
            <span className="status-chip">
              <span className="status-dot" />{" "}
              {progress === 100 ? "Ready for quiz" : "In progress"}
            </span>
          </div>
          <div className="module-visual">
            <div className="visual-copy">
              <span>01 · FOUNDATION</span>
              <strong>
                Explore
                <br />
                the science
                <br />
                of change.
              </strong>
            </div>
          </div>
          <div className="module-footer">
            <div>
              <strong>
                {progress === 100 ? "All lessons complete" : "Module Content"}
              </strong>
              <span>4 lessons · 4 knowledge checks · 15-point assessment</span>
            </div>
            <div className="module-xp-counter">
              <strong>{moduleEarned} XP earned</strong>
              <span>{moduleRemaining} XP remaining</span>
            </div>
            <div className="progress-wrap">
              <div className="progress-label">
                <span>{progress}% complete</span>
                <span>{completed}/4</span>
              </div>
              <div className="progress-track">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
          </div>
        </section>
        <section className="surface activity-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Up next</p>
              <h2>Lesson path</h2>
            </div>
            <button className="text-button" onClick={() => navigate("lesson")}>
              View all <ChevronRight size={15} />
            </button>
          </div>
          <div className="lesson-list">
            {lessonSections.map((section, index) => (
              <LessonRow
                key={section.id}
                section={section}
                index={index}
                completed={completedSections.includes(section.id)}
                active={
                  !completedSections.includes(section.id) && completed === index
                }
                onClick={() => openSection(section.id)}
              />
            ))}
            <button
              className="lesson-row quiz-row"
              onClick={() => navigate("quiz")}
            >
              <span className="lesson-icon lesson-icon-quiz">
                <Trophy size={17} />
              </span>
              <span className="lesson-row-copy">
                <strong>Module 1 final quiz</strong>
                <span>15 items · up to 30 XP</span>
              </span>
              <span className="start-label">
                Take quiz <ChevronRight size={13} />
              </span>
            </button>
          </div>
        </section>
      </div>
      <section className="bottom-grid">
        <section className="surface mini-rank">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Community challenge</p>
              <h2>Leaderboard</h2>
            </div>
            <button
              className="text-button"
              onClick={() => navigate("leaderboard")}
            >
              Full board <ChevronRight size={15} />
            </button>
          </div>
          <div className="mini-rank-row">
            <span className="rank-number">
              {user.leaderboardRank
                ? String(user.leaderboardRank).padStart(2, "0")
                : "--"}
            </span>
            <span className="avatar avatar-violet">
              {getInitials(user.name)}
            </span>
            <div>
              <strong>{user.name}</strong>
              <span>
                {points.toLocaleString()} XP · {rank.name}
              </span>
            </div>
            <span className="rank-change">Keep going</span>
          </div>
        </section>
      </section>
    </div>
  );
}
function StatCard({ icon: Icon, value, label, detail, tone }) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <div className="stat-top">
        <div className="stat-icon">
          <Icon size={17} />
        </div>
        <span className="stat-detail">{detail}</span>
      </div>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
function LessonRow({ section, index, completed, active, onClick }) {
  const Icon = section.icon;
  return (
    <button
      className={`lesson-row ${active ? "lesson-active" : ""}`}
      onClick={onClick}
    >
      <span className={`lesson-icon lesson-icon-${index + 1}`}>
        {completed ? <ShieldCheck size={17} /> : <Icon size={17} />}
      </span>
      <span className="lesson-row-copy">
        <strong>{section.label}</strong>
        <span>
          {section.duration} · +{XP_REWARDS.lesson} XP
        </span>
      </span>
      {active ? (
        <span className="start-label">
          Start <Play size={12} fill="currentColor" />
        </span>
      ) : completed ? (
        <span className="complete-label">Complete</span>
      ) : (
        <span className="lesson-lock">{index + 1}</span>
      )}
    </button>
  );
}

function Lesson({
  activeSection,
  setActiveSection,
  completedSections,
  progress,
  openSection,
  completeCurrent,
  awardMiniQuiz,
}) {
  const section = lessonSections.find((item) => item.id === activeSection);
  const currentIndex = lessonSections.findIndex(
    (item) => item.id === activeSection,
  );
  const [miniAnswer, setMiniAnswer] = useState(null);
  const [rewardNotice, setRewardNotice] = useState(null);
  const [moduleNavOpen, setModuleNavOpen] = useState(true);
  const miniDone = completedSections.includes(`${activeSection}-quiz`);
  const isCompleted = completedSections.includes(activeSection);
  return (
    <div className="page lesson-page">
      <div className="lesson-header">
        <div>
          <p className="eyebrow">Module 1 / Introduction to Chemistry</p>
          <h1>{section.label}</h1>
          <p className="subheading">
            Lesson {currentIndex + 1} of 4 · {section.duration}
          </p>
        </div>
        <div className="lesson-progress">
          <span>Module progress</span>
          <strong>{progress}%</strong>
          <div className="progress-track">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
      <button
        className="module-nav-toggle"
        onClick={() => setModuleNavOpen(!moduleNavOpen)}
      >
        <Menu size={15} />{" "}
        {moduleNavOpen ? "Hide module navigation" : "Show module navigation"}
      </button>
      <div
        className={`lesson-layout module-workspace ${moduleNavOpen ? "module-nav-open" : "module-nav-closed"}`}
      >
        <aside className="lesson-sidebar surface">
          <p className="eyebrow">Module 1</p>
          <h3>
            Introduction
            <br />
            to Chemistry
          </h3>
          <div className="lesson-steps">
            {lessonSections.map((item, index) => (
              <button
                key={item.id}
                className={`lesson-step ${item.id === activeSection ? "step-active" : ""}`}
                onClick={() => {
                  openSection(item.id);
                  setMiniAnswer(null);
                  setRewardNotice(null);
                }}
              >
                <span className="step-number">
                  {completedSections.includes(item.id) ? (
                    <ShieldCheck size={14} />
                  ) : (
                    `0${index + 1}`
                  )}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="lesson-score">
            <Zap size={16} fill="currentColor" />
            <div>
              <strong>+{XP_REWARDS.lesson} XP</strong>
              <span>lesson completion</span>
            </div>
          </div>
        </aside>
        <article className="lesson-content surface">
          <div className="lesson-art art-chemistry"></div>
          <div className="lesson-copy">
            <p className="eyebrow accent-eyebrow">
              {currentIndex === 0
                ? "Start with the basics"
                : currentIndex === 1
                  ? "Make it matter"
                  : currentIndex === 2
                    ? "Five connected fields"
                    : "Look around you"}
            </p>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
            <div className="key-idea">
              <div className="idea-icon">
                <CircleHelp size={17} strokeWidth={2} />
              </div>
              <div>
                <strong>{section.ideaTitle}</strong>
                <span>
                  {section.fact} {section.idea}
                </span>
              </div>
            </div>
            <LessonActivity sectionId={section.id} />
            <div className="mini-quiz">
              <div>
                <span className="eyebrow accent-eyebrow">
                  +{XP_REWARDS.knowledgeCheck} XP knowledge check
                </span>
                <strong>{section.prompt}</strong>
              </div>
              <div className="quiz-options">
                {section.options.map((option) => (
                  <button
                    key={option}
                    className={
                      miniAnswer === option
                        ? option === section.answer
                          ? "selected correct"
                          : "selected"
                        : ""
                    }
                    onClick={() => {
                      setMiniAnswer(option);
                      setRewardNotice(
                        option === section.answer
                          ? miniDone
                            ? `Correct! +${XP_REWARDS.knowledgeCheck} XP already claimed.`
                            : `Correct! +${XP_REWARDS.knowledgeCheck} XP added.`
                          : `Keep thinking. Hint: ${section.fact}`,
                      );
                      awardMiniQuiz(option);
                    }}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {miniAnswer && (
                <small
                  className={
                    miniAnswer === section.answer
                      ? "quiz-correct"
                      : "quiz-wrong"
                  }
                >
                  {rewardNotice}
                </small>
              )}
            </div>
            <div className="lesson-action-row">
              <button
                className="secondary-button"
                disabled={currentIndex === 0}
                onClick={() =>
                  setActiveSection(lessonSections[currentIndex - 1].id)
                }
              >
                Previous
              </button>
              <button
                className="primary-button"
                onClick={() => completeCurrent()}
              >
                {isCompleted
                  ? "Continue"
                  : currentIndex === lessonSections.length - 1
                    ? "Finish lessons"
                    : "Complete lesson"}{" "}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

function LessonActivity({ sectionId }) {
  const [temperature, setTemperature] = useState(20);
  const [atom, setAtom] = useState({ protons: 1, neutrons: 0, electrons: 1 });
  const [changeAnswers, setChangeAnswers] = useState({});
  const [scenarioAnswers, setScenarioAnswers] = useState({});
  const [branchMatches, setBranchMatches] = useState({});
  const [appleTreatment, setAppleTreatment] = useState("air");
  const [appleTime, setAppleTime] = useState(30);
  const [soapStep, setSoapStep] = useState(0);
  const [safetyAnswers, setSafetyAnswers] = useState({});

  if (sectionId === "definition") {
    const topics = [
      {
        title: "Composition",
        question: "What is it made of?",
        detail:
          "Water is made from hydrogen and oxygen: each molecule has two hydrogen atoms bonded to one oxygen atom.",
      },
      {
        title: "Structure",
        question: "How is it arranged?",
        detail:
          "Diamond and graphite are both carbon, but their atoms connect differently. Their structure explains why one is hard and the other is soft.",
      },
      {
        title: "Properties",
        question: "How does it behave?",
        detail:
          "Copper conducts electricity. Water freezes near 0°C at standard pressure. Iron can react with oxygen and moisture to form rust.",
      },
      {
        title: "Changes",
        question: "What happens to it?",
        detail:
          "Ice melts into liquid water when heated. Burning wood produces new substances, so it is a chemical change.",
      },
    ];
    const phase =
      temperature < 0 ? "solid" : temperature < 100 ? "liquid" : "gas";
    const phaseDescription =
      phase === "solid"
        ? "Particles are close together and vibrate in place."
        : phase === "liquid"
          ? "Particles stay close but move past one another."
          : "Particles move freely and spread through the container.";
    const element =
      [
        "No element yet",
        "Hydrogen",
        "Helium",
        "Lithium",
        "Beryllium",
        "Boron",
        "Carbon",
        "Nitrogen",
        "Oxygen",
      ][atom.protons] || "Element";
    const symbols = ["", "H", "He", "Li", "Be", "B", "C", "N", "O"];
    const challenge = (protons, neutrons, electrons) =>
      setAtom({ protons, neutrons, electrons });
    const counter = (label, key, max) => (
      <div className="atom-counter" key={key}>
        <span>{label}</span>
        <div>
          <button
            aria-label={`Remove ${label.toLowerCase()}`}
            onClick={() =>
              setAtom((current) => ({
                ...current,
                [key]: Math.max(0, current[key] - 1),
              }))
            }
          >
            <Minus size={14} />
          </button>
          <strong>{atom[key]}</strong>
          <button
            aria-label={`Add ${label.toLowerCase()}`}
            onClick={() =>
              setAtom((current) => ({
                ...current,
                [key]: Math.min(max, current[key] + 1),
              }))
            }
          >
            <Plus size={14} />
          </button>
        </div>
      </div>
    );
    const changeScenarios = [
      ["Ice cream melting", "Physical"],
      ["Paper being torn", "Physical"],
      ["A candle wick burning", "Chemical"],
      ["An iron nail rusting", "Chemical"],
      ["Water freezing", "Physical"],
      ["An egg being cooked", "Chemical"],
      ["Glass breaking", "Physical"],
      ["Fruit decomposing", "Chemical"],
    ];
    return (
      <section
        className="activity-stack"
        aria-label="Matter and atoms activities"
      >
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Explore the idea</span>
            <h3>Four questions chemists ask</h3>
          </div>
          <div className="discussion-sections concept-sections">
            {topics.map((topic, index) => (
              <section className="discussion-section" key={topic.title}>
                <span className="discussion-index">0{index + 1}</span>
                <div>
                  <h4>{topic.title}</h4>
                  <strong>{topic.question}</strong>
                  <p>{topic.detail}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Simulation 01</span>
            <h3>
              <Thermometer size={19} /> Heat it up
            </h3>
            <p>Adjust heat and watch water particles change state.</p>
          </div>
          <div className="activity-guide">
            <strong>
              Before you begin: what changes when water is heated?
            </strong>
            <p>
              In ice, water particles are close together and vibrate around
              fixed positions. In liquid water they stay close but slide past
              one another. In water vapor they move freely through the
              container. Heating raises their average kinetic energy; cooling
              lowers it. At standard pressure, water melts/freezes around 0°C
              and boils/condenses around 100°C. These are approximate model
              boundaries, not exact predictions for every situation.
            </p>
          </div>
          <div
            className={`particle-vessel phase-${phase}`}
            aria-label={`Simplified water model in the ${phase} state`}
          >
            {Array.from({ length: 12 }, (_, index) => (
              <span className="particle-dot" key={index} />
            ))}
          </div>
          <div className="simulation-controls">
            <label htmlFor="water-temperature">
              Temperature: <strong>{temperature}°C</strong>
            </label>
            <input
              id="water-temperature"
              type="range"
              min="-20"
              max="120"
              step="5"
              value={temperature}
              onChange={(event) => setTemperature(Number(event.target.value))}
            />
            <div className="phase-readout">
              <strong>{phase[0].toUpperCase() + phase.slice(1)}</strong>
              <span>
                {temperature < 0
                  ? "Freezing"
                  : temperature === 0
                    ? "Melting / freezing"
                    : temperature < 100
                      ? "Liquid water"
                      : temperature === 100
                        ? "Vaporizing / condensing"
                        : "Water vapor"}
              </span>
            </div>
            <small>
              {phaseDescription} Simplified water model at standard pressure;
              other substances have different phase-change temperatures.
            </small>
          </div>
        </div>
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Simulation 02</span>
            <h3>Build your own atom</h3>
            <p>Change the particles and see how the atom responds.</p>
          </div>
          <div className="activity-guide">
            <strong>Meet the particles inside an atom</strong>
            <p>
              Protons carry a positive charge and neutrons have no charge; both
              are in the nucleus. Negatively charged electrons occupy regions
              around it. Proton count is the atomic number and names the
              element. Protons plus neutrons make the mass number; protons minus
              electrons give the net charge. Try a challenge, then change one
              particle type at a time to see what changes.
            </p>
          </div>
          <div className="atom-builder">
            <div className="atom-counters">
              {counter("Protons +", "protons", 8)}
              {counter("Neutrons 0", "neutrons", 8)}
              {counter("Electrons −", "electrons", 10)}
            </div>
            <div className="atom-readout">
              <strong>
                {element} {symbols[atom.protons] || ""}
              </strong>
              <span>
                Atomic number {atom.protons} · Mass number{" "}
                {atom.protons + atom.neutrons} · Net charge{" "}
                {atom.protons - atom.electrons > 0 ? "+" : ""}
                {atom.protons - atom.electrons}
              </span>
            </div>
            <div className="challenge-row">
              <span>Challenges</span>
              <button onClick={() => challenge(1, 0, 1)}>Hydrogen</button>
              <button onClick={() => challenge(2, 2, 2)}>Helium-4</button>
              <button onClick={() => challenge(6, 6, 6)}>Carbon-12</button>
              <button onClick={() => challenge(3, 4, 2)}>Lithium ion</button>
            </div>
            <small>
              Changing protons changes the element; neutrons change the isotope;
              electrons change the charge. Simplified model: real electrons do
              not follow fixed circular paths.
            </small>
          </div>
        </div>
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Knowledge activity</span>
            <h3>Physical or chemical?</h3>
            <p>
              Select a category for each scenario. A burning candle involves
              both: wax melting is physical; wax vapor burning is chemical.
            </p>
          </div>
          <div className="activity-guide">
            <strong>First ask: did a new substance form?</strong>
            <p>
              A physical change alters size, shape, or state while the substance
              keeps its chemical identity: melting ice is still H₂O. A chemical
              change rearranges particles into new substances, as when iron
              reacts with oxygen and moisture to form rust. Color, gas, heat, or
              a new smell can be clues, but consider all the evidence. The
              candle example contains both kinds of change.
            </p>
          </div>
          <div className="change-list">
            {changeScenarios.map(([scenario, answer]) => (
              <label key={scenario}>
                <span>{scenario}</span>
                <select
                  value={changeAnswers[scenario] || ""}
                  onChange={(event) =>
                    setChangeAnswers((current) => ({
                      ...current,
                      [scenario]: event.target.value,
                    }))
                  }
                >
                  <option value="">Choose…</option>
                  <option>Physical</option>
                  <option>Chemical</option>
                </select>
                {changeAnswers[scenario] && (
                  <small
                    className={
                      changeAnswers[scenario] === answer
                        ? "feedback-correct"
                        : "feedback-wrong"
                    }
                  >
                    {changeAnswers[scenario] === answer
                      ? "Correct"
                      : `Try again: this is ${answer.toLowerCase()}.`}
                  </small>
                )}
              </label>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (sectionId === "importance") {
    const applications = [
      [
        "Health and medicine",
        "Chemistry helps develop medicines, vaccines, disinfectants, and diagnostic tests. Pain relievers contain compounds that interact with processes involved in pain.",
      ],
      [
        "Food and agriculture",
        "Chemistry explains nutrients, preservation, cooking, and plant growth. Refrigeration slows processes that contribute to food spoilage.",
      ],
      [
        "Environment",
        "Scientists use chemistry to study air pollution, water contamination, climate, and waste. Water treatment combines physical and chemical methods.",
      ],
      [
        "Technology and innovation",
        "Batteries, phones, solar panels, and computer chips depend on chemical knowledge. Rechargeable batteries store and release energy through reactions.",
      ],
      [
        "Industry and manufacturing",
        "Chemistry supports construction materials, clothing, cosmetics, and cleaning products. Protective coatings help slow corrosion.",
      ],
      [
        "Responsible innovation",
        "Green chemistry reduces waste and hazards. Read labels, consider a product’s full life cycle, and choose safer processes where possible.",
      ],
    ];
    const scenarios = [
      [
        "A community has contaminated drinking water.",
        "Use appropriate filtration and disinfection methods.",
        "Filtration can remove some particles, while suitable disinfection reduces harmful microorganisms. Water must be tested so the treatment matches the contaminant.",
      ],
      [
        "A farmer wants healthier crops without harming waterways.",
        "Test soil and apply appropriate amounts of nutrients.",
        "Soil testing helps identify which nutrients are needed. Applying only appropriate amounts supports crops and lowers nutrient runoff into waterways.",
      ],
      [
        "A company wants to reduce the impact of its products.",
        "Develop safer materials and reduce manufacturing waste.",
        "Green chemistry considers hazards, waste, and resource use while designing a product and the process that makes it.",
      ],
    ];
    return (
      <section className="activity-stack">
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Where chemistry helps</span>
            <h3>Explore an application</h3>
            <p>
              Read how chemistry connects microscopic interactions to everyday
              outcomes. Notice the example, then ask who benefits and what
              safety or environmental trade-offs matter.
            </p>
          </div>
          <div className="discussion-sections application-sections">
            {applications.map(([title, detail], index) => (
              <section className="discussion-section" key={title}>
                <span className="discussion-index">0{index + 1}</span>
                <div>
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Decision lab</span>
            <h3>Be the problem solver</h3>
            <p>
              Choose the response that uses evidence and reduces harm. After
              each choice, read why testing, careful measurement, and prevention
              matter.
            </p>
          </div>
          {scenarios.map(([scenario, answer, explanation], index) => (
            <label className="scenario-row" key={scenario}>
              <strong>
                {index + 1}. {scenario}
              </strong>
              <select
                value={scenarioAnswers[index] || ""}
                onChange={(event) =>
                  setScenarioAnswers((current) => ({
                    ...current,
                    [index]: event.target.value,
                  }))
                }
              >
                <option value="">Choose a response…</option>
                <option value={answer}>{answer}</option>
                <option value="unsafe">
                  Ignore testing and use the quickest option
                </option>
                <option value="harmful">
                  Dispose of the problem without treatment
                </option>
              </select>
              {scenarioAnswers[index] && (
                <small
                  className={
                    scenarioAnswers[index] === answer
                      ? "feedback-correct"
                      : "feedback-wrong"
                  }
                >
                  {scenarioAnswers[index] === answer
                    ? explanation
                    : "Consider safety, evidence, and environmental impact."}
                </small>
              )}
            </label>
          ))}
        </div>
      </section>
    );
  }

  if (sectionId === "branches") {
    const branches = [
      [
        "Organic chemistry",
        "Carbon-based compounds",
        "Medicines, plastics, fuels, cosmetics, and food molecules",
        "What makes up the compounds in cooking oil, gasoline, and many medicines?",
      ],
      [
        "Inorganic chemistry",
        "Metals, minerals, salts, and many materials",
        "Metals and alloys, ceramics, fertilizers, and electronic materials",
        "Why do some metals conduct electricity better than others?",
      ],
      [
        "Physical chemistry",
        "Energy and the behavior of chemical processes",
        "Batteries, reaction rates, energy production, and thermodynamics",
        "Why do many reactions happen faster at higher temperatures?",
      ],
      [
        "Analytical chemistry",
        "Identifying substances and measuring their amounts",
        "Water quality, food safety, forensics, medical tests, and monitoring",
        "How can scientists check whether water contains harmful substances?",
      ],
      [
        "Biochemistry",
        "Chemical substances and processes in living things",
        "DNA, nutrition, metabolism, medicine, and enzymes",
        "How does your body turn food into usable energy?",
      ],
    ];
    const tasks = [
      ["Identify pollutants in a water sample", "Analytical chemistry"],
      ["Study how enzymes break down food", "Biochemistry"],
      ["Develop a carbon-based plastic", "Organic chemistry"],
      ["Investigate a metal alloy", "Inorganic chemistry"],
      ["Measure how temperature changes reaction speed", "Physical chemistry"],
      ["Measure sugar in a drink", "Analytical chemistry"],
      ["Investigate how cells produce energy", "Biochemistry"],
    ];
    return (
      <section className="activity-stack">
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Branch explorer</span>
            <h3>Five fields, connected questions</h3>
            <p>
              Read each branch summary to compare its focus, applications, and
              guiding question.
            </p>
          </div>
          <div className="activity-guide">
            <strong>Five branches, five starting questions</strong>
            <p>
              Organic chemistry focuses on carbon-based compounds. Inorganic
              chemistry explores metals, minerals, salts, and many materials.
              Physical chemistry explains energy and how processes happen.
              Analytical chemistry identifies substances and measures how much
              is present. Biochemistry studies chemistry in living things. Real
              investigations often combine several branches.
            </p>
          </div>
          <div className="discussion-sections branch-sections">
            {branches.map(([name, focus, applications, question], index) => (
              <section className="discussion-section" key={name}>
                <span className="discussion-index">0{index + 1}</span>
                <div>
                  <h4>{name}</h4>
                  <strong>{focus}</strong>
                  <p>{applications}</p>
                  <small>Think about it: {question}</small>
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="activity-panel">
          <div className="activity-heading">
            <span className="eyebrow">Matching activity</span>
            <h3>Which chemist would investigate this?</h3>
            <p>
              Choose the branch whose main question best fits each task. When
              you answer, compare the explanation with the task; the match is a
              useful starting point, not a rule that other chemists cannot
              contribute.
            </p>
          </div>
          <div className="change-list">
            {tasks.map(([task, answer]) => (
              <label key={task}>
                <span>{task}</span>
                <select
                  value={branchMatches[task] || ""}
                  onChange={(event) =>
                    setBranchMatches((current) => ({
                      ...current,
                      [task]: event.target.value,
                    }))
                  }
                >
                  <option value="">Choose a branch…</option>
                  {branches.map(([name]) => (
                    <option key={name}>{name}</option>
                  ))}
                </select>
                {branchMatches[task] && (
                  <small
                    className={
                      branchMatches[task] === answer
                        ? "feedback-correct"
                        : "feedback-wrong"
                    }
                  >
                    {branchMatches[task] === answer
                      ? "A strong match. Other fields may contribute too."
                      : `This task is most directly linked to ${answer}.`}
                  </small>
                )}
              </label>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const treatments = [
    [
      "air",
      "Open air",
      "Oxygen is available, so browning proceeds more readily.",
    ],
    [
      "lemon",
      "Lemon juice",
      "Acidity can slow the enzyme-driven browning reactions.",
    ],
    [
      "cold",
      "Refrigeration",
      "Lower temperature slows many chemical and biological processes.",
    ],
    ["covered", "Less oxygen", "Reducing oxygen exposure slows browning."],
  ];
  const activeTreatment = treatments.find(([id]) => id === appleTreatment);
  const safety = [
    ["Read the product label before use", "Safe"],
    ["Mix unfamiliar cleaning products", "Unsafe"],
    ["Keep chemicals in labeled containers", "Safe"],
    ["Pour cleaner into a drink bottle", "Unsafe"],
    ["Follow ventilation instructions", "Safe"],
    ["Taste a substance to identify it", "Unsafe"],
  ];
  return (
    <section className="activity-stack">
      <div className="activity-panel">
        <div className="activity-heading">
          <span className="eyebrow">Kitchen simulation</span>
          <h3>Keep the apple fresh</h3>
          <p>
            Compare how conditions can influence browning. Results are
            illustrative, not exact experimental measurements.
          </p>
        </div>
        <div className="activity-guide">
          <strong>Why does a cut apple turn brown?</strong>
          <p>
            Cutting exposes the fruit's cells to oxygen. Enzymes help reactions
            form brown-colored substances. Lemon juice changes acidity,
            refrigeration lowers temperature, and covering limits oxygen; each
            can slow browning in different ways. Use the treatment buttons and
            time slider to compare the model, then explain which condition
            changed and why.
          </p>
        </div>
        <div className={`apple-sim apple-${appleTreatment}`}>
          <span className="apple-slice">●</span>
          <span className="apple-status">
            {appleTreatment === "air" && appleTime > 50
              ? "More brown"
              : appleTreatment === "air" && appleTime > 20
                ? "Starting to brown"
                : "Looks fresh"}
          </span>
        </div>
        <div className="treatment-row">
          {treatments.map(([id, label]) => (
            <button
              className={id === appleTreatment ? "selected" : ""}
              key={id}
              onClick={() => setAppleTreatment(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="simulation-controls" htmlFor="apple-time">
          Time exposed: {appleTime} minutes
          <input
            id="apple-time"
            type="range"
            min="0"
            max="90"
            step="5"
            value={appleTime}
            onChange={(event) => setAppleTime(Number(event.target.value))}
          />
        </label>
        <p className="activity-feedback">{activeTreatment[2]}</p>
        <div className="science-note">
          <strong>From kitchen to chemistry</strong>
          <span>
            Cooking unfolds and reconnects egg proteins. Yeast ferments sugars
            and releases carbon dioxide in bread. Your body uses enzymes to
            digest food and cellular respiration to transfer energy into ATP.
          </span>
        </div>
        <div className="equation-note">
          C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy
        </div>
      </div>
      <div className="activity-panel">
        <div className="activity-heading">
          <span className="eyebrow">Molecular model</span>
          <h3>How soap lifts grease</h3>
          <p>Advance the model from water to a rinse, one step at a time.</p>
        </div>
        <div className="activity-guide">
          <strong>Two regions help soap connect oil and water</strong>
          <p>
            A soap molecule has a hydrophilic region that interacts favorably
            with water and a hydrophobic region that interacts with oil and
            grease. Water alone does not mix well with grease. Add soap, lift
            and surround the grease with soap molecules, then rinse the
            dispersed material away. This diagram is a simplified model of a
            process involving many molecules.
          </p>
        </div>
        <div className={`soap-demo soap-step-${soapStep}`}>
          <span className="grease-drop">Grease</span>
          <span className="soap-molecules">
            {soapStep > 0 ? "○—●   ○—●   ○—●" : ""}
          </span>
          <span className="water-label">
            {soapStep === 3 ? "Rinsed away" : "Water"}
          </span>
        </div>
        <div className="demo-controls">
          <button
            disabled={soapStep === 0}
            onClick={() => setSoapStep((step) => Math.max(0, step - 1))}
          >
            <Minus size={14} /> Back
          </button>
          <span>
            {["Water alone", "Add soap", "Lift grease", "Rinse"][soapStep]}
          </span>
          <button
            disabled={soapStep === 3}
            onClick={() => setSoapStep((step) => Math.min(3, step + 1))}
          >
            Next <ChevronRight size={14} />
          </button>
          <button aria-label="Reset soap model" onClick={() => setSoapStep(0)}>
            <RotateCcw size={14} />
          </button>
        </div>
        <small>
          Soap molecules have a water-attracting region and an oil-attracting
          region. Together they help disperse grease for rinsing.
        </small>
      </div>
      <div className="activity-panel">
        <div className="activity-heading">
          <span className="eyebrow">Everyday safety</span>
          <h3>Safe or unsafe?</h3>
          <p>
            Use labels and manufacturer directions as your evidence. Never taste
            unknown substances or mix unfamiliar cleaners; some combinations
            release dangerous gases.
          </p>
        </div>
        <div className="change-list">
          {safety.map(([practice, answer]) => (
            <label key={practice}>
              <span>{practice}</span>
              <select
                value={safetyAnswers[practice] || ""}
                onChange={(event) =>
                  setSafetyAnswers((current) => ({
                    ...current,
                    [practice]: event.target.value,
                  }))
                }
              >
                <option value="">Choose…</option>
                <option>Safe</option>
                <option>Unsafe</option>
              </select>
              {safetyAnswers[practice] && (
                <small
                  className={
                    safetyAnswers[practice] === answer
                      ? "feedback-correct"
                      : "feedback-wrong"
                  }
                >
                  {safetyAnswers[practice] === answer
                    ? "Correct. Keep following product labels and safety guidance."
                    : `This practice is ${answer.toLowerCase()}.`}
                </small>
              )}
            </label>
          ))}
        </div>
        <p className="safety-warning">
          Never mix bleach with ammonia-based or acidic cleaners. Keep products
          labeled and out of drinking containers.
        </p>
      </div>
    </section>
  );
}

function ModuleQuiz({
  points,
  completedSections,
  persistProgress,
  navigate,
  user,
}) {
  const [answers, setAnswers] = useState({});
  const [atom, setAtom] = useState({ protons: 0, neutrons: 0, electrons: 0 });
  const [submitted, setSubmitted] = useState(false);
  const [hasSubmittedBefore, setHasSubmittedBefore] = useState(false);
  const [xpAwardedThisAttempt, setXpAwardedThisAttempt] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [kitchenItems, setKitchenItems] = useState({});
  const kitchenChoiceCount = Object.keys(kitchenItems).length;
  const getAnswer = (question, index) => {
    if (question.type === "atom") {
      return atom.protons === 8 && atom.neutrons === 8 && atom.electrons === 8
        ? 1
        : 0;
    }
    if (question.type === "matching" || question.type === "kitchen") {
      const responses =
        question.type === "kitchen" ? kitchenItems : answers[index] || {};
      const denominator =
        question.type === "kitchen" ? 3 : question.pairs.length;
      return question.pairs.reduce(
        (score, pair) =>
          score +
          (responses[pair.prompt] === pair.answer ? 1 / denominator : 0),
        0,
      );
    }
    return answers[index] === question.answer ? 1 : 0;
  };
  const score = finalQuiz.reduce(
    (total, question, index) => total + getAnswer(question, index),
    0,
  );
  const correctCount = finalQuiz.filter(
    (question, index) => getAnswer(question, index) === 1,
  ).length;
  const incorrectCount = finalQuiz.length - correctCount;
  const answered = finalQuiz.every((question, index) => {
    if (question.type === "atom")
      return atom.protons > 0 || atom.neutrons > 0 || atom.electrons > 0;
    if (question.type === "matching")
      return Object.keys(answers[index] || {}).length === question.pairs.length;
    if (question.type === "kitchen")
      return Object.keys(kitchenItems).length === 3;
    return answers[index] !== undefined;
  });
  const answeredCount = finalQuiz.reduce((count, question, index) => {
    if (question.type === "atom")
      return count + (atom.protons || atom.neutrons || atom.electrons ? 1 : 0);
    if (question.type === "matching")
      return (
        count +
        (Object.keys(answers[index] || {}).length === question.pairs.length
          ? 1
          : 0)
      );
    if (question.type === "kitchen")
      return count + (Object.keys(kitchenItems).length === 3 ? 1 : 0);
    return count + (answers[index] !== undefined ? 1 : 0);
  }, 0);
  const lessonPerformance = [
    { label: "What Is Chemistry?", indexes: [0, 1, 7, 8, 13] },
    { label: "Why Chemistry Matters", indexes: [5, 9] },
    { label: "Branches of Chemistry", indexes: [2, 4, 11] },
    { label: "Chemistry in Everyday Life", indexes: [3, 6, 10, 12, 14] },
  ].map((lesson) => ({
    ...lesson,
    score: lesson.indexes.reduce(
      (total, index) => total + getAnswer(finalQuiz[index], index),
      0,
    ),
  }));
  const submit = () => {
    setSubmitted(true);
    if (!user.completedQuizzes?.includes("final") && !hasSubmittedBefore) {
      setHasSubmittedBefore(true);
      setXpAwardedThisAttempt(true);
      const reward = Math.round(score * XP_REWARDS.assessmentPoint);
      persistProgress(points + reward, [...completedSections, "final-quiz"], {
        quizId: "final",
        score,
      });
    }
  };
  const reset = () => {
    setAnswers({});
    setAtom({ protons: 0, neutrons: 0, electrons: 0 });
    setKitchenItems({});
    setSubmitted(false);
    setXpAwardedThisAttempt(false);
    setShowReview(false);
  };
  const updatePair = (index, prompt, value) =>
    setAnswers((current) => ({
      ...current,
      [index]: { ...(current[index] || {}), [prompt]: value },
    }));
  const counter = (label, key) => (
    <div className="atom-counter" key={key}>
      <span>{label}</span>
      <div>
        <button
          disabled={submitted}
          aria-label={`Remove ${label}`}
          onClick={() =>
            setAtom((current) => ({
              ...current,
              [key]: Math.max(0, current[key] - 1),
            }))
          }
        >
          <Minus size={14} />
        </button>
        <strong>{atom[key]}</strong>
        <button
          disabled={submitted}
          aria-label={`Add ${label}`}
          onClick={() =>
            setAtom((current) => ({
              ...current,
              [key]: Math.min(8, current[key] + 1),
            }))
          }
        >
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
  const displayQuestion = (question, index) => (
    <div className="final-question" key={question.question}>
      <div className="question-number">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div>
        <strong>{question.question}</strong>
        {(question.type === "choice" || question.type === "trueFalse") && (
          <div className="final-options">
            {question.options.map((option) => (
              <button
                key={option}
                disabled={submitted}
                className={`${answers[index] === option ? "selected" : ""} ${submitted && option === question.answer ? "correct" : ""}`}
                onClick={() =>
                  setAnswers((current) => ({ ...current, [index]: option }))
                }
              >
                {option}
              </button>
            ))}
          </div>
        )}
        {question.type === "matching" && (
          <div className="assessment-pairs">
            {question.pairs.map((pair) => (
              <label key={pair.prompt}>
                <span>{pair.prompt}</span>
                <select
                  disabled={submitted}
                  value={(answers[index] || {})[pair.prompt] || ""}
                  onChange={(event) =>
                    updatePair(index, pair.prompt, event.target.value)
                  }
                >
                  <option value="">Choose…</option>
                  {question.options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                {submitted && (
                  <small
                    className={
                      (answers[index] || {})[pair.prompt] === pair.answer
                        ? "feedback-correct"
                        : "feedback-wrong"
                    }
                  >
                    {(answers[index] || {})[pair.prompt] === pair.answer
                      ? "Correct"
                      : `Answer: ${pair.answer}`}
                  </small>
                )}
              </label>
            ))}
          </div>
        )}
        {question.type === "atom" && (
          <div className="atom-builder assessment-atom">
            <div className="atom-counters">
              {counter("Protons", "protons")}
              {counter("Neutrons", "neutrons")}
              {counter("Electrons", "electrons")}
            </div>
            {submitted && (
              <p
                className={
                  getAnswer(question, index)
                    ? "feedback-correct"
                    : "feedback-wrong"
                }
              >
                {getAnswer(question, index)
                  ? "Nice work! You built neutral oxygen-16."
                  : "Check the proton, neutron, and electron counts and try the lesson again."}
              </p>
            )}
          </div>
        )}
        {question.type === "kitchen" && (
          <div className="assessment-pairs">
            <div
              className={`matching-counter ${kitchenChoiceCount === 3 ? "matching-counter-complete" : ""}`}
              aria-live="polite"
            >
              <strong>{kitchenChoiceCount} of 3 matches selected</strong>
              <span>
                Choose any three examples. Once you have three, the remaining
                dropdown will gray out; you can leave it blank.
              </span>
            </div>
            {question.pairs.map((pair) => (
              <label key={pair.prompt}>
                <span>{pair.prompt}</span>
                <select
                  disabled={
                    submitted ||
                    (kitchenChoiceCount === 3 && !kitchenItems[pair.prompt])
                  }
                  value={kitchenItems[pair.prompt] || ""}
                  onChange={(event) =>
                    setKitchenItems((current) => ({
                      ...current,
                      [pair.prompt]: event.target.value,
                    }))
                  }
                >
                  <option value="">Choose explanation…</option>
                  {question.options.map((option) => (
                    <option
                      key={option}
                      disabled={Object.entries(kitchenItems).some(
                        ([prompt, answer]) =>
                          prompt !== pair.prompt && answer === option,
                      )}
                    >
                      {option}
                    </option>
                  ))}
                </select>
                {submitted && (
                  <small
                    className={
                      kitchenItems[pair.prompt] === pair.answer
                        ? "feedback-correct"
                        : "feedback-wrong"
                    }
                  >
                    {kitchenItems[pair.prompt] === pair.answer
                      ? "Correct"
                      : `Answer: ${pair.answer}`}
                  </small>
                )}
              </label>
            ))}
          </div>
        )}
        {submitted &&
          question.type !== "matching" &&
          question.type !== "kitchen" &&
          question.type !== "atom" && (
            <small
              className={
                answers[index] === question.answer
                  ? "feedback-correct"
                  : "feedback-wrong"
              }
            >
              {answers[index] === question.answer
                ? "Correct"
                : `Answer: ${question.answer}`}
            </small>
          )}
      </div>
    </div>
  );
  return (
    <div className="page quiz-page">
      <section className="page-title-row">
        <div>
          <p className="eyebrow">Module 1 · Final assessment</p>
          <h1>Connect the chemistry.</h1>
          <p className="subheading">
            15 points across multiple choice, true or false, matching, and
            practical challenges. Answers appear after submission.
          </p>
        </div>
        <div className="quiz-reward">
          <Trophy size={21} />
          <strong>+{XP_REWARDS.assessmentPoint} XP</strong>
          <span>per assessment point</span>
        </div>
      </section>
      <div className="assessment-progress">
        <span>{answeredCount} of 15 items answered</span>
        <span>
          Maximum reward: {finalQuiz.length * XP_REWARDS.assessmentPoint} XP
        </span>
      </div>
      <section className="quiz-layout">
        <div className="surface quiz-card">
          <div className="assessment-section-title">
            <p className="eyebrow">Multiple choice · 7 points</p>
          </div>
          {finalQuiz.slice(0, 7).map(displayQuestion)}
          <div className="assessment-section-title">
            <p className="eyebrow">True or false · 4 points</p>
          </div>
          {finalQuiz
            .slice(7, 11)
            .map((question, offset) => displayQuestion(question, offset + 7))}
          <div className="assessment-section-title">
            <p className="eyebrow">Matching · 2 points</p>
          </div>
          {finalQuiz
            .slice(11, 13)
            .map((question, offset) => displayQuestion(question, offset + 11))}
          <div className="assessment-section-title">
            <p className="eyebrow">Practical challenges · 2 points</p>
          </div>
          {finalQuiz
            .slice(13)
            .map((question, offset) => displayQuestion(question, offset + 13))}
          <div className="assessment-actions">
            <button
              className="secondary-button"
              onClick={reset}
              disabled={submitted}
            >
              <RotateCcw size={15} /> Reset answers
            </button>
            <button
              className="primary-button quiz-submit"
              onClick={submit}
              disabled={!answered || submitted}
            >
              {submitted ? "Assessment submitted" : "Submit assessment"}
              <ChevronRight size={16} />
            </button>
          </div>
          {submitted && (
            <div className="quiz-result">
              <Award size={20} />
              <div>
                <strong>
                  {score.toFixed(score % 1 ? 1 : 0)} / 15 points ·{" "}
                  {Math.round((score / 15) * 100)}%
                </strong>
                <span>
                  {correctCount} fully correct · {incorrectCount} to review
                </span>
                <span>
                  {xpAwardedThisAttempt
                    ? `${Math.round(score * XP_REWARDS.assessmentPoint)} XP earned. `
                    : "XP is awarded once per assessment; a retake does not change your XP. "}
                  {score >= 12
                    ? "Excellent connections across the module."
                    : score >= 8
                      ? "A solid foundation. Review any missed ideas to strengthen it."
                      : "Curiosity grows with practice. Revisit the lessons and try again."}
                </span>
                <button
                  className="text-button"
                  onClick={() => setShowReview((visible) => !visible)}
                >
                  {showReview ? "Hide review" : "Review explanations"}
                </button>
                <button
                  className="secondary-button retake-button"
                  onClick={reset}
                >
                  Retake assessment
                </button>
              </div>
            </div>
          )}
        </div>
        <aside className="surface quiz-aside">
          <div className="quiz-trophy">
            <Trophy size={28} />
          </div>
          <p className="eyebrow">Assessment guide</p>
          <h2>Show what you’ve learned.</h2>
          <p>
            Each of the 15 items is worth up to one point. Matching and
            practical items award partial credit.
          </p>
          <div className="quiz-aside-stat">
            <strong>30 XP</strong>
            <span>maximum assessment reward</span>
          </div>
          <button className="text-button" onClick={() => navigate("intro")}>
            Review module introduction <ChevronRight size={15} />
          </button>
        </aside>
      </section>
      {submitted && showReview && (
        <section className="assessment-review surface">
          <p className="eyebrow">Lesson review</p>
          <h2>Performance by lesson</h2>
          {lessonPerformance.map((lesson) => (
            <div className="lesson-performance" key={lesson.label}>
              <strong>{lesson.label}</strong>
              <span>
                {lesson.score.toFixed(lesson.score % 1 ? 1 : 0)} /{" "}
                {lesson.indexes.length} points ·{" "}
                {lesson.score < lesson.indexes.length
                  ? "Review recommended"
                  : "Strong work"}
              </span>
            </div>
          ))}
          <h2>Answer explanations</h2>
          {finalQuiz.map((question, index) => (
            <div key={question.question}>
              <strong>
                {String(index + 1).padStart(2, "0")} · {question.question}
              </strong>
              <span>
                {question.type === "matching" || question.type === "kitchen"
                  ? question.pairs
                      .map((pair) => `${pair.prompt}: ${pair.answer}`)
                      .join(" · ")
                  : question.type === "atom"
                    ? "Oxygen-16: 8 protons, 8 neutrons, 8 electrons."
                    : question.answer}
              </span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

function RankLadder({ points, rank }) {
  return (
    <section className="surface rank-progress-panel leaderboard-ranks">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Element progression</p>
          <h2>All ranks</h2>
        </div>
        <span className="rank-progress-total">
          {points.toLocaleString()} XP
        </span>
      </div>
      <div className="rank-ladder">
        {rankLevels.map((level) => {
          const achieved = points >= level.threshold;
          const current = level.name === rank.name;
          const distance = Math.max(level.threshold - points, 0);
          return (
            <div
              className={`rank-ladder-item ${achieved ? "rank-achieved" : ""} ${current ? "rank-current" : ""}`}
              key={level.name}
            >
              <span className={`rank-symbol rank-${level.color}`}>
                {level.symbol}
              </span>
              <div>
                <strong>{level.name}</strong>
                <span>
                  {current
                    ? `${points - level.threshold} XP earned in this rank`
                    : achieved
                      ? "Rank achieved"
                      : `${distance.toLocaleString()} XP needed`}
                </span>
              </div>
              <small>{level.threshold.toLocaleString()} XP</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Leaderboard({ points, rank, user, leaderboardRows }) {
  const currentRank = leaderboardRows.findIndex(
    (item) => item.email === user.email,
  );
  const current = {
    rank: user.leaderboardRank || (currentRank >= 0 ? currentRank + 1 : null),
    name: user.name,
    email: user.email,
    initials: getInitials(user.name),
    points,
    color: "violet",
    current: true,
  };
  const rows = leaderboardRows.some((item) => item.email === user.email)
    ? leaderboardRows
    : [...leaderboardRows, current].sort(
        (left, right) => (left.rank || Infinity) - (right.rank || Infinity),
      );
  return (
    <div className="page">
      <section className="page-title-row">
        <div>
          <p className="eyebrow">Community challenge · live</p>
          <h1>Leaderboard</h1>
          <p className="subheading">
            XP updates automatically as learners complete activities.
          </p>
        </div>
        <div className="period-toggle">
          <button className="selected">This week</button>
          <button>All time</button>
        </div>
      </section>
      <section className="podium-grid">
        {rows.slice(0, 3).map((item, index) => (
          <div
            className={`podium podium-${index + 1}`}
            key={item.email || item.name}
          >
            <div className="podium-rank">
              {index === 0 ? <Trophy size={19} /> : item.rank}
            </div>
            <span className={`avatar avatar-${item.color || "violet"}`}>
              {item.initials || getInitials(item.name)}
            </span>
            <strong>{item.name}</strong>
            <span>{item.points.toLocaleString()} XP</span>
          </div>
        ))}
      </section>
      <RankLadder points={points} rank={rank} />
      <section className="surface board-table">
        <div className="table-header">
          <span>Rank</span>
          <span>Learner</span>
          <span>Points</span>
          <span>Element</span>
        </div>
        {rows.map((item, index) => (
          <div
            className={`table-row ${item.current || item.name === user.name ? "current-row" : ""}`}
            key={item.email || item.name}
          >
            <span className="table-rank">
              {item.rank ? String(item.rank).padStart(2, "0") : "--"}
            </span>
            <span className="table-user">
              <span className={`avatar avatar-${item.color || "violet"}`}>
                {item.initials || getInitials(item.name)}
              </span>
              <strong>{item.name}</strong>
              {(item.current || item.email === user.email) && <em>You</em>}
            </span>
            <strong>{item.points.toLocaleString()} XP</strong>
            <span className="rank-change">
              {getRank(item.points).symbol} {getRank(item.points).name}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
