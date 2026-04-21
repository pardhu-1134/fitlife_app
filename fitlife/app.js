/* ====================================================
   FitLife Smart Gym Tracker — app.js
   All data stored in localStorage. No backend required.
   ==================================================== */

// ── DATA ────────────────────────────────────────────────────────────────────

const QUOTES = [
  "The only bad workout is the one that didn't happen.",
  "Sweat is just fat crying.",
  "Your body can stand almost anything — it's your mind you have to convince.",
  "Train insane or remain the same.",
  "The pain you feel today is the strength you feel tomorrow.",
  "Discipline is doing it even when you don't feel like it.",
  "No shortcuts. No excuses. Just results.",
  "Every rep counts. Every set matters.",
  "Success starts with self-discipline.",
  "Push yourself — no one else is going to do it for you.",
  "Results happen over time, not overnight. Work hard, stay consistent.",
  "The body achieves what the mind believes."
];

const PLANS = {
  ppl: {
    name: "Push / Pull / Legs",
    days: ["Push", "Pull", "Legs", "Push", "Pull", "Legs", "Rest"],
    subs: [
      "Chest · Shoulders · Triceps",
      "Back · Biceps",
      "Quads · Hamstrings · Calves",
      "Chest · Shoulders · Triceps",
      "Back · Biceps",
      "Quads · Hamstrings · Calves",
      "Active recovery"
    ]
  },
  bro: {
    name: "Bro Split",
    days: ["Chest", "Back", "Legs", "Shoulders", "Arms", "Full Body", "Rest"],
    subs: [
      "Pecs · Chest isolation",
      "Lats · Rows · Pulls",
      "Quads · Hamstrings · Glutes",
      "Delts · Traps",
      "Biceps · Triceps",
      "All muscle groups",
      "Full rest day"
    ]
  },
  fullbody: {
    name: "Full Body",
    days: ["Full Body", "Rest", "Full Body", "Rest", "Full Body", "Rest", "Rest"],
    subs: [
      "All muscle groups",
      "Recovery day",
      "All muscle groups",
      "Recovery day",
      "All muscle groups",
      "Active recovery",
      "Complete rest"
    ]
  }
};

const DAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const MUSCLE_COLORS = {
  Chest: "#f97316",
  Back: "#38bdf8",
  Legs: "#22c55e",
  Shoulders: "#a78bfa",
  Arms: "#ec4899",
  Abs: "#facc15"
};

const EQUIPMENT = [
  {
    name: "Bench Press",
    icon: "🏋️",
    primary: ["Chest"],
    secondary: ["Triceps", "Front Delts"],
    exercises: [
      { name: "Flat Barbell Bench Press", sets: "4 × 8–10 reps", tips: "Grip slightly wider than shoulder-width. Lower bar to mid-chest with control. Drive through heels, arch slightly, keep shoulder blades retracted." },
      { name: "Incline Barbell Bench Press", sets: "3 × 10–12 reps", tips: "Set bench to 30–45°. Bar path to upper chest. Great for building upper pec thickness." },
      { name: "Decline Bench Press", sets: "3 × 10 reps", tips: "Feet anchored. Targets lower chest. Keep a controlled descent — don't bounce off chest." },
      { name: "Close-Grip Bench Press", sets: "3 × 10–12 reps", tips: "Shoulder-width grip shifts load to triceps. Elbows tucked close to body throughout." },
      { name: "Dumbbell Bench Press", sets: "3 × 12 reps", tips: "Greater range of motion than barbell. Control each rep — feel the chest stretch at the bottom." }
    ]
  },
  {
    name: "Lat Pulldown",
    icon: "🎯",
    primary: ["Back"],
    secondary: ["Biceps", "Rear Delts"],
    exercises: [
      { name: "Wide-Grip Lat Pulldown", sets: "4 × 10–12 reps", tips: "Pull bar to upper chest. Lean back slightly. Squeeze lats hard at bottom position." },
      { name: "Close-Grip Pulldown", sets: "3 × 12 reps", tips: "Neutral/close grip for more lat thickness. Bring bar to lower chest." },
      { name: "Straight-Arm Pulldown", sets: "3 × 15 reps", tips: "Standing, cable at head height. Push bar down with straight arms. Pure lat isolation." },
      { name: "Single-Arm Pulldown", sets: "3 × 12 each side", tips: "Unilateral training to fix muscle imbalances. Full stretch at top." },
      { name: "Pull-Up / Assisted Pull-Up", sets: "3 × max reps", tips: "Best lat builder. Full hang to chin above bar. Control the negative." }
    ]
  },
  {
    name: "Leg Press",
    icon: "🦵",
    primary: ["Quads", "Glutes"],
    secondary: ["Hamstrings", "Calves"],
    exercises: [
      { name: "Standard Leg Press", sets: "4 × 12–15 reps", tips: "Feet shoulder-width, middle of platform. Push through heels, don't lock knees fully at top." },
      { name: "High-Foot Leg Press", sets: "3 × 15 reps", tips: "Higher foot placement targets glutes and hamstrings more. Great posterior chain variation." },
      { name: "Narrow-Stance Leg Press", sets: "3 × 12 reps", tips: "Feet close together, lower on platform. More quad focus. Watch knee tracking." },
      { name: "Single-Leg Leg Press", sets: "3 × 10 each side", tips: "Unilateral for addressing leg asymmetry and improving balance." },
      { name: "Calf Press on Leg Press", sets: "4 × 20 reps", tips: "Legs extended, press through balls of feet. Full range of motion — stretch at bottom, flex at top." }
    ]
  },
  {
    name: "Dumbbells",
    icon: "💪",
    primary: ["Multiple Groups"],
    secondary: ["Core", "Stabilizers"],
    exercises: [
      { name: "Dumbbell Bicep Curl", sets: "3 × 12 reps", tips: "Supinate wrist as you curl for full bicep contraction. Control the negative. No swinging." },
      { name: "Dumbbell Shoulder Press", sets: "4 × 10 reps", tips: "Press overhead, stop just short of locking out. Keep core braced, avoid excessive lean." },
      { name: "Single-Arm Dumbbell Row", sets: "4 × 10 each side", tips: "Knee on bench, pull dumbbell to hip. Elbow close to body. Full shoulder retraction at top." },
      { name: "Dumbbell Walking Lunges", sets: "3 × 12 each leg", tips: "Step forward, drop back knee near floor. Keep front shin vertical. Drive through front heel to stand." },
      { name: "Dumbbell Flye", sets: "3 × 12 reps", tips: "Wide arc motion, slight elbow bend throughout. Focus on the chest stretch at the bottom." },
      { name: "Dumbbell Lateral Raise", sets: "4 × 15 reps", tips: "Slight bend in elbows, raise to shoulder height. Lead with elbows, not wrists. Control down." }
    ]
  },
  {
    name: "Cable Machine",
    icon: "🔗",
    primary: ["Chest", "Back"],
    secondary: ["Core", "Arms"],
    exercises: [
      { name: "Cable Crossover", sets: "3 × 15 reps", tips: "High pulleys, step forward. Press down and together — cross hands for max peak contraction. Squeeze chest." },
      { name: "Cable Face Pull", sets: "4 × 15 reps", tips: "Rope at face height. Pull rope to forehead with elbows flared high. Best rear delt and rotator cuff exercise." },
      { name: "Cable Tricep Pushdown", sets: "3 × 15 reps", tips: "Lock elbows at sides. Extend fully, squeeze at bottom. Rope or straight bar — both work." },
      { name: "Cable Lateral Raise", sets: "3 × 15 each side", tips: "Stand sideways to low cable. Raise arm laterally — more constant tension than dumbbells." },
      { name: "Low Cable Row", sets: "4 × 12 reps", tips: "Seated, neutral grip. Row to abdomen. Full stretch forward, full retraction back." }
    ]
  },
  {
    name: "Core Station",
    icon: "⚡",
    primary: ["Abs", "Core"],
    secondary: ["Hip Flexors", "Lower Back"],
    exercises: [
      { name: "Hanging Leg Raise", sets: "4 × 12 reps", tips: "Hang from pull-up bar. Raise legs to 90° or higher. No swinging — slow and controlled." },
      { name: "Ab Crunch Machine", sets: "3 × 20 reps", tips: "Round the lower back into the pad. Focus on the abs contracting, not pulling with neck or arms." },
      { name: "Plank Hold", sets: "3 × 60 seconds", tips: "Straight body line from head to heels. Squeeze glutes, brace core. Breathe steadily throughout." },
      { name: "Russian Twists", sets: "3 × 20 reps (each side)", tips: "Lean back 45°, feet raised or on floor. Rotate side to side with weight plate or medicine ball." },
      { name: "Cable Crunch", sets: "3 × 15 reps", tips: "Kneel at high cable with rope. Crunch down pulling elbows to knees. Keep hips still — all abs." }
    ]
  }
];

// ── STATE ───────────────────────────────────────────────────────────────────

let profile = {};
let logs = {};
let schedule = null;
let currentPlan = "ppl";
let obFitness = "";
let calYear, calMonth;
let logDate = null;
let logStatus = "done";
let pendingPlan = null;
let currentUser = null;
let syncTimer = null;

const SUPABASE_CONFIGURED =
  window.FITLIFE_SUPABASE_URL &&
  window.FITLIFE_SUPABASE_ANON_KEY &&
  !window.FITLIFE_SUPABASE_URL.includes("PASTE_YOUR_SUPABASE") &&
  !window.FITLIFE_SUPABASE_ANON_KEY.includes("PASTE_YOUR_SUPABASE");

const fitlifeDb = SUPABASE_CONFIGURED
  ? window.supabase.createClient(window.FITLIFE_SUPABASE_URL, window.FITLIFE_SUPABASE_ANON_KEY)
  : null;

// ── STORAGE HELPERS ─────────────────────────────────────────────────────────

function save(key, val) {
  try { localStorage.setItem("fl_" + key, JSON.stringify(val)); } catch(e) {}
  if (["profile", "logs", "schedule"].includes(key)) queueCloudSync();
}
function load(key) {
  try { return JSON.parse(localStorage.getItem("fl_" + key)); } catch(e) { return null; }
}

function showLogin() {
  document.getElementById("login").classList.remove("hidden");
  document.getElementById("signup").classList.add("hidden");
  document.getElementById("onboarding").classList.add("hidden");
}

function showSignup() {
  document.getElementById("signup").classList.remove("hidden");
  document.getElementById("login").classList.add("hidden");
  document.getElementById("onboarding").classList.add("hidden");
}

function hideAuthScreens() {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("signup").classList.add("hidden");
  document.getElementById("onboarding").classList.add("hidden");
}

function setAuthMessage(target, msg, type = "error") {
  const el = document.getElementById(target + "-msg");
  if (!el) return;
  el.textContent = msg;
  el.className = "auth-msg " + type;
}

async function loginUser() {
  if (!fitlifeDb) {
    setAuthMessage("login", "Add Supabase URL and anon key first");
    return;
  }

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;
  if (!email || !password) {
    setAuthMessage("login", "Enter email and password");
    return;
  }

  const { data, error } = await fitlifeDb.auth.signInWithPassword({ email, password });
  if (error) {
    setAuthMessage("login", error.message || "Login failed");
    return;
  }

  currentUser = data.user;
  await loadCloudState();
  hideAuthScreens();
  startApp();
}

async function signupUser() {
  if (!fitlifeDb) {
    setAuthMessage("signup", "Add Supabase URL and anon key first");
    return;
  }

  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  if (!name || !email || password.length < 6) {
    setAuthMessage("signup", "Enter name, email, and 6+ character password");
    return;
  }

  const { data, error } = await fitlifeDb.auth.signUp({
    email,
    password,
    options: { data: { name } }
  });

  if (error) {
    setAuthMessage("signup", error.message || "Signup failed");
    return;
  }

  if (!data.session) {
    showLogin();
    setAuthMessage("login", "Check your email to confirm your account, then login here.", "success");
    return;
  }

  currentUser = data.user;
  profile = { name, age: "", gender: "", fitness: "Beginner", goal: "Muscle Gain", trackProtein: false, proteinName: "", proteinDays: 0 };
  logs = {};
  schedule = buildPlanArray("ppl");
  save("profile", profile);
  save("logs", logs);
  save("schedule", schedule);
  await saveCloudState();
  hideAuthScreens();
  startApp();
}

async function loadCloudState() {
  if (!fitlifeDb || !currentUser) return;

  const { data, error } = await fitlifeDb
    .from("fitlife_profiles")
    .select("profile, logs, schedule")
    .eq("user_id", currentUser.id)
    .maybeSingle();

  if (error) {
    toast("Could not load cloud profile", "error");
    return;
  }

  if (data) {
    profile = data.profile || {};
    logs = data.logs || {};
    schedule = data.schedule || null;
  } else {
    profile = load("profile") || { name: currentUser.user_metadata?.name || currentUser.email.split("@")[0], fitness: "Beginner", goal: "Muscle Gain" };
    logs = load("logs") || {};
    schedule = load("schedule") || buildPlanArray("ppl");
    await saveCloudState();
  }

  localStorage.setItem("fl_profile", JSON.stringify(profile));
  localStorage.setItem("fl_logs", JSON.stringify(logs));
  localStorage.setItem("fl_schedule", JSON.stringify(schedule));
}

function queueCloudSync() {
  if (!fitlifeDb || !currentUser) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(saveCloudState, 500);
}

async function saveCloudState() {
  if (!fitlifeDb || !currentUser) return;

  await fitlifeDb.from("fitlife_profiles").upsert({
    user_id: currentUser.id,
    profile,
    logs,
    schedule,
    updated_at: new Date().toISOString()
  }, { onConflict: "user_id" });
}

// ── INIT ────────────────────────────────────────────────────────────────────

async function init() {
  // Show random quote
  document.getElementById("ldq").textContent = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  setTimeout(() => {
    const ldEl = document.getElementById("loading");
    ldEl.style.transition = "opacity 0.4s";
    ldEl.style.opacity = "0";
    setTimeout(async () => {
      ldEl.style.display = "none";
      profile = load("profile") || {};
      logs = load("logs") || {};
      schedule = load("schedule") || null;

      if (fitlifeDb) {
        const { data } = await fitlifeDb.auth.getSession();
        if (data.session) {
          currentUser = data.session.user;
          await loadCloudState();
          hideAuthScreens();
          startApp();
        } else {
          showLogin();
        }
      } else if (!profile.name) {
        document.getElementById("onboarding").classList.remove("hidden");
      } else {
        startApp();
      }
    }, 400);
  }, 1900);
}

// ── ONBOARDING ───────────────────────────────────────────────────────────────

let obCurrentStep = 1;

function nextStep(n) {
  if (n === 2) {
    const nm = document.getElementById("ob-name").value.trim();
    if (!nm) { toast("Please enter your name", "error"); return; }
  }
  if (n === 3 && !obFitness) {
    toast("Please select your fitness level", "error"); return;
  }

  document.getElementById("obs" + obCurrentStep).classList.remove("active");
  document.getElementById("od" + obCurrentStep).classList.remove("active");
  obCurrentStep = n;
  document.getElementById("obs" + n).classList.add("active");
  document.getElementById("od" + n).classList.add("active");
}

function selFit(el, val) {
  document.querySelectorAll(".fit-opt").forEach(e => e.classList.remove("sel"));
  el.classList.add("sel");
  obFitness = val;
}

function togglePSup() {
  const on = document.getElementById("ob-pt").checked;
  const el = document.getElementById("pt-setup");
  el.style.display = on ? "flex" : "none";
  el.style.flexDirection = "column";
  el.style.gap = "12px";
}

function finishOB() {
  const name = document.getElementById("ob-name").value.trim();
  if (!name) { nextStep(1); toast("Please enter your name", "error"); return; }

  profile = {
    name,
    age: document.getElementById("ob-age").value || "",
    gender: document.getElementById("ob-gender").value || "",
    fitness: obFitness || "Beginner",
    goal: document.getElementById("ob-goal").value,
    trackProtein: document.getElementById("ob-pt").checked,
    proteinName: document.getElementById("ob-pname").value || "",
    proteinDays: document.getElementById("ob-pdays").value || 0
  };
  save("profile", profile);

  document.getElementById("onboarding").style.opacity = "0";
  document.getElementById("onboarding").style.transition = "opacity 0.3s";
  setTimeout(() => {
    document.getElementById("onboarding").style.display = "none";
    startApp();
  }, 300);
}

// ── APP START ────────────────────────────────────────────────────────────────

function startApp() {
  document.getElementById("app").classList.remove("hidden");
  document.getElementById("app").style.opacity = "0";
  document.getElementById("app").style.transition = "opacity 0.3s";
  setTimeout(() => { document.getElementById("app").style.opacity = "1"; }, 50);

  if (!schedule) {
    schedule = buildPlanArray("ppl");
    save("schedule", schedule);
  }

  renderDash();
  renderSchedule();
  renderTraining();
  renderProfile();
}

function buildPlanArray(type) {
  const p = PLANS[type];
  return DAYS_SHORT.map((d, i) => ({ day: d, focus: p.days[i], sub: p.subs[i] }));
}

// ── NAVIGATION ───────────────────────────────────────────────────────────────

function showSec(id) {
  document.querySelectorAll(".sec").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-item, .mob-item").forEach(n => n.classList.remove("active"));
  document.getElementById("sec-" + id).classList.add("active");
  const sn = document.getElementById("sn-" + id);
  const mn = document.getElementById("mn-" + id);
  if (sn) sn.classList.add("active");
  if (mn) mn.classList.add("active");
}

// ── DASHBOARD ────────────────────────────────────────────────────────────────

function renderDash() {
  const now = new Date();
  const h = now.getHours();
  const greet = h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening";
  document.getElementById("greeting").textContent = `${greet}, ${profile.name}! 👋`;
  document.getElementById("dashdate").textContent = now.toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  renderTodayCard();
  renderStats();

  const n = new Date();
  calYear = n.getFullYear();
  calMonth = n.getMonth();
  renderCal();
  renderMuscleChart();
}

function getTodayFocus() {
  const d = new Date().getDay(); // 0=Sun
  const idx = d === 0 ? 6 : d - 1;
  return schedule ? schedule[idx] : { focus: "Rest", sub: "Recovery day" };
}

function renderTodayCard() {
  const t = getTodayFocus();
  const today = fmtDate(new Date());
  const log = logs[today];
  const status = log ? log.status : "pending";
  const streak = calcStreak();

  // Update streak badge
  document.getElementById("stkCount").textContent = streak;
  const sb = document.getElementById("sbStreak");
  if (streak > 0) { sb.textContent = `🔥 ${streak} Day Streak`; sb.style.display = "block"; }
  else { sb.style.display = "none"; }

  let statusHTML = "";
  if (status === "done") {
    statusHTML = `<span style="color:var(--green);font-weight:800;font-size:14px">✓ Logged Complete</span>`;
  } else if (status === "rest") {
    statusHTML = `<span style="color:var(--blue);font-weight:700;font-size:14px">💤 Rest Day</span>`;
  } else if (status === "skip") {
    statusHTML = `<span style="color:var(--red);font-weight:700;font-size:14px">✗ Skipped</span>`;
  } else {
    statusHTML = `<button class="btn-p" style="font-size:13px;padding:9px 18px" onclick="openLog('${today}')">+ Log Today's Workout</button>`;
  }

  let musclesHTML = "";
  if (log && log.muscles && log.muscles.length) {
    musclesHTML = `<div class="today-muscles">${log.muscles.map(m =>
      `<span class="muscle-tag" style="color:${MUSCLE_COLORS[m] || "var(--text)"};border-color:${MUSCLE_COLORS[m] || "var(--border)"}50">${m}</span>`
    ).join("")}</div>`;
  }

  document.getElementById("todayCard").innerHTML = `
    <div class="card-hdr">⚡ Today's Workout</div>
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px">
      <div>
        <div class="today-pill">🎯 ${t.focus || "Rest Day"}</div>
        <div style="color:var(--text2);font-size:12px;margin-top:8px">${t.sub || ""}</div>
        ${musclesHTML}
        ${log && log.food ? `<div style="margin-top:8px;font-size:12px;color:var(--text2)">🍽 ${log.food}</div>` : ""}
        ${log && log.protein ? `<div style="font-size:12px;color:var(--text2)">💊 ${log.protein}g protein</div>` : ""}
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        ${statusHTML}
        ${status !== "pending" ? `<button style="font-size:11px;color:var(--text2);background:none;border:none;cursor:pointer;text-decoration:underline" onclick="openLog('${today}')">Edit</button>` : ""}
      </div>
    </div>
  `;
}

function renderStats() {
  const allLogs = Object.values(logs);
  const total = allLogs.filter(l => l.status === "done").length;
  const streak = calcStreak();
  const now = new Date();
  const doneThisMonth = allLogs.filter(l => {
    const d = new Date(l.date + "T12:00:00");
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear() && l.status === "done";
  }).length;
  const consistency = Math.round((doneThisMonth / Math.max(now.getDate(), 1)) * 100);
  const proteins = allLogs.filter(l => l.protein > 0).map(l => l.protein);
  const avgP = proteins.length ? Math.round(proteins.reduce((a, b) => a + b, 0) / proteins.length) : 0;

  document.getElementById("statsGrid").innerHTML = `
    <div class="stat">
      <div class="stat-ico" style="background:rgba(124,92,252,0.15)">✅</div>
      <div><div class="stat-val">${total}</div><div class="stat-lbl">Workouts Done</div></div>
    </div>
    <div class="stat">
      <div class="stat-ico" style="background:rgba(249,115,22,0.15)">🔥</div>
      <div><div class="stat-val">${streak}</div><div class="stat-lbl">Current Streak</div></div>
    </div>
    <div class="stat">
      <div class="stat-ico" style="background:rgba(56,189,248,0.15)">📈</div>
      <div><div class="stat-val">${consistency}%</div><div class="stat-lbl">Monthly Rate</div></div>
    </div>
    <div class="stat">
      <div class="stat-ico" style="background:rgba(34,197,94,0.15)">🥩</div>
      <div><div class="stat-val">${avgP}g</div><div class="stat-lbl">Avg Protein</div></div>
    </div>
  `;
}

function calcStreak() {
  let streak = 0;
  const d = new Date();
  const todayKey = fmtDate(d);

  // if today not logged yet, start checking from yesterday
  if (!logs[todayKey] || logs[todayKey].status !== "done") {
    d.setDate(d.getDate() - 1);
  }

  while (true) {
    const k = fmtDate(d);
    if (logs[k] && logs[k].status === "done") {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function fmtDate(d) {
  return d.getFullYear() + "-" +
    String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}

// ── CALENDAR ─────────────────────────────────────────────────────────────────

function renderCal() {
  const now = new Date();
  const first = new Date(calYear, calMonth, 1);
  const last = new Date(calYear, calMonth + 1, 0);
  document.getElementById("calTitle").textContent =
    first.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  let html = `<div class="cal-grid">`;
  ["M","T","W","T","F","S","S"].forEach(d => {
    html += `<div class="cal-day-name">${d}</div>`;
  });

  let startDay = (first.getDay() + 6) % 7; // 0=Mon
  for (let i = 0; i < startDay; i++) html += `<div class="cal-day empty"></div>`;

  for (let d = 1; d <= last.getDate(); d++) {
    const dateStr = `${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const log = logs[dateStr];
    const isToday = calYear === now.getFullYear() && calMonth === now.getMonth() && d === now.getDate();
    let cls = isToday ? "today" : "";
    if (log) {
      cls = log.status === "done" ? "done" : log.status === "rest" ? "rest" : "skip";
      if (isToday) cls += " today";
    }
    html += `<div class="cal-day ${cls}" onclick="openLog('${dateStr}')" title="${dateStr}">${d}</div>`;
  }
  html += `</div>`;
  document.getElementById("calGrid").innerHTML = html;
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCal();
}

// ── MUSCLE CHART ──────────────────────────────────────────────────────────────

function renderMuscleChart() {
  const counts = { Chest: 0, Back: 0, Legs: 0, Shoulders: 0, Arms: 0, Abs: 0 };
  Object.values(logs).forEach(l => {
    if (l.muscles) l.muscles.forEach(m => { if (counts[m] !== undefined) counts[m]++; });
  });
  const max = Math.max(...Object.values(counts), 1);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  if (total === 0) {
    document.getElementById("muscleChart").innerHTML =
      `<p style="color:var(--text3);font-size:13px;text-align:center;padding:20px 0">Log workouts to see your muscle distribution</p>`;
    return;
  }

  const html = Object.entries(counts).map(([m, v]) => `
    <div class="bar-row">
      <div class="bar-label">${m}</div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${Math.round((v / max) * 100)}%;background:${MUSCLE_COLORS[m]}">${v}</div>
      </div>
    </div>
  `).join("");

  document.getElementById("muscleChart").innerHTML = html;
}

// ── LOG MODAL ─────────────────────────────────────────────────────────────────

function openLog(date) {
  logDate = date;
  const log = logs[date] || {};
  logStatus = log.status || "done";

  document.getElementById("logOverlay").classList.remove("hidden");
  document.getElementById("logDateTxt").textContent =
    new Date(date + "T12:00:00").toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    });

  setSt(logStatus);

  // Reset muscles
  document.querySelectorAll(".mc-item").forEach(el => {
    const m = el.textContent.trim();
    el.classList.toggle("checked", !!(log.muscles && log.muscles.includes(m)));
  });

  document.getElementById("logFood").value = log.food || "";
  document.getElementById("logProt").value = log.protein || "";
  document.getElementById("logNotes").value = log.notes || "";
}

function closeLog() {
  document.getElementById("logOverlay").classList.add("hidden");
}

function setSt(s) {
  logStatus = s;
  document.getElementById("sb-done").className = "st-btn" + (s === "done" ? " done-active" : "");
  document.getElementById("sb-rest").className = "st-btn" + (s === "rest" ? " rest-active" : "");
  document.getElementById("sb-skip").className = "st-btn" + (s === "skip" ? " skip-active" : "");
  document.getElementById("logDetails").style.display = s === "done" ? "" : "none";
}

function togMus(el) {
  el.classList.toggle("checked");
}

function saveLog() {
  const muscles = [...document.querySelectorAll(".mc-item.checked")].map(el => el.textContent.trim());
  logs[logDate] = {
    date: logDate,
    status: logStatus,
    muscles,
    food: document.getElementById("logFood").value.trim(),
    protein: parseFloat(document.getElementById("logProt").value) || 0,
    notes: document.getElementById("logNotes").value.trim()
  };
  save("logs", logs);
  closeLog();
  toast("Workout logged!", "success");
  renderTodayCard();
  renderStats();
  renderCal();
  renderMuscleChart();
}

function overlayClick(e, id) {
  if (e.target.id === id) {
    if (id === "logOverlay") closeLog();
    if (id === "exOverlay") closeEx();
  }
}

// ── SCHEDULE ──────────────────────────────────────────────────────────────────

function renderSchedule() {
  // Detect which plan matches saved schedule
  const firstFocus = schedule ? schedule[0].focus : "Push";
  if (firstFocus === "Full Body") currentPlan = "fullbody";
  else if (firstFocus === "Chest") currentPlan = "bro";
  else currentPlan = "ppl";

  const activeBtn = document.querySelector(".plan-tab.active");
  selPlan(currentPlan, activeBtn);
}

function selPlan(type, btn) {
  currentPlan = type;
  document.querySelectorAll(".plan-tab").forEach(t => t.classList.remove("active"));
  if (btn) btn.classList.add("active");

  if (type === "custom") {
    renderCustomPlan();
    return;
  }

  const p = PLANS[type];
  pendingPlan = buildPlanArray(type);

  document.getElementById("planPreview").innerHTML = `
    <div class="plan-days">
      ${DAYS_SHORT.map((d, i) => `
        <div class="plan-day">
          <div class="plan-day-name">${d}</div>
          <div class="plan-day-focus">${p.days[i]}</div>
          <div class="plan-day-sub">${p.subs[i]}</div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderCustomPlan() {
  const customOpts = ["Rest","Push","Pull","Full Body","Chest","Back","Legs","Shoulders","Arms","Abs","Cardio"];
  const s = schedule || DAYS_SHORT.map(d => ({ day: d, focus: "Rest", sub: "" }));
  pendingPlan = [...s];

  document.getElementById("planPreview").innerHTML = `
    <div class="plan-days">
      ${DAYS_SHORT.map((d, i) => `
        <div class="plan-day">
          <div class="plan-day-name">${d}</div>
          <select id="cd-${i}" onchange="updateCustomDay(${i}, this.value)">
            ${customOpts.map(o => `<option ${s[i] && s[i].focus === o ? "selected" : ""}>${o}</option>`).join("")}
          </select>
        </div>
      `).join("")}
    </div>
    <p style="color:var(--text2);font-size:12px;margin-top:8px">Choose a focus for each day, then click Save Plan.</p>
  `;
}

function updateCustomDay(i, val) {
  if (!pendingPlan) pendingPlan = [...schedule];
  pendingPlan[i] = { day: DAYS_SHORT[i], focus: val, sub: "" };
}

function savePlan() {
  schedule = pendingPlan || buildPlanArray(currentPlan);
  save("schedule", schedule);
  toast("Plan saved!", "success");
  renderTodayCard();
}

// ── TRAINING ──────────────────────────────────────────────────────────────────

function renderTraining() {
  document.getElementById("equipGrid").innerHTML = EQUIPMENT.map((e, i) => `
    <div class="equip-card" onclick="openEx(${i})">
      <div class="equip-icon">${e.icon}</div>
      <div class="equip-name">${e.name}</div>
      <div class="equip-sub">${e.exercises.length} exercises</div>
      <div class="equip-tags">
        ${e.primary.map(m => `<span class="equip-tag">${m}</span>`).join("")}
      </div>
    </div>
  `).join("");
}

function openEx(i) {
  const e = EQUIPMENT[i];
  document.getElementById("exTitle").textContent = `${e.icon} ${e.name}`;
  document.getElementById("exBody").innerHTML = `
    <div class="muscle-diagram">
      ${e.primary.map(m => `<span class="muscle-chip primary-m">● ${m} — Primary</span>`).join("")}
      ${e.secondary.map(m => `<span class="muscle-chip secondary-m">○ ${m} — Secondary</span>`).join("")}
    </div>
    <div class="ex-list">
      ${e.exercises.map(ex => `
        <div class="ex-item">
          <h4>${ex.name}</h4>
          <div class="ex-sets"><span class="ex-set">📊 ${ex.sets}</span></div>
          <p>${ex.tips}</p>
        </div>
      `).join("")}
    </div>
  `;
  document.getElementById("exOverlay").classList.remove("hidden");
}

function closeEx() {
  document.getElementById("exOverlay").classList.add("hidden");
}

// ── PROFILE ───────────────────────────────────────────────────────────────────

function renderProfile() {
  const p = profile;
  const initials = (p.name || "U").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const totalWorkouts = Object.values(logs).filter(l => l.status === "done").length;
  const streak = calcStreak();

  document.getElementById("profileContent").innerHTML = `
    <div class="card">
      <div class="profile-header">
        <div class="profile-avatar">${initials}</div>
        <div>
          <div class="profile-name">${p.name || "Athlete"}</div>
          <div class="profile-sub">${p.goal || "General Fitness"} · ${p.fitness || "Beginner"}</div>
          <div style="display:flex;gap:12px;margin-top:8px;flex-wrap:wrap">
            <span style="font-size:12px;color:var(--orange)">🔥 ${streak} day streak</span>
            <span style="font-size:12px;color:var(--green)">✅ ${totalWorkouts} workouts total</span>
          </div>
        </div>
      </div>
      <div class="profile-fields">
        <div class="pf-row"><label>Full Name</label><input id="pf-name" value="${p.name || ""}"/></div>
        <div class="pf-row"><label>Age</label><input id="pf-age" type="number" value="${p.age || ""}"/></div>
        <div class="pf-row"><label>Gender</label>
          <select id="pf-gender">
            <option ${p.gender === "Male" ? "selected" : ""}>Male</option>
            <option ${p.gender === "Female" ? "selected" : ""}>Female</option>
            <option ${p.gender === "Other" ? "selected" : ""}>Other</option>
          </select>
        </div>
        <div class="pf-row"><label>Fitness Level</label>
          <select id="pf-fit">
            <option ${p.fitness === "Beginner" ? "selected" : ""}>Beginner</option>
            <option ${p.fitness === "Intermediate" ? "selected" : ""}>Intermediate</option>
            <option ${p.fitness === "Advanced" ? "selected" : ""}>Advanced</option>
          </select>
        </div>
        <div class="pf-row"><label>Primary Goal</label>
          <select id="pf-goal">
            ${["Muscle Gain","Fat Loss","Strength","Endurance","General Fitness"].map(g =>
              `<option ${p.goal === g ? "selected" : ""}>${g}</option>`
            ).join("")}
          </select>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-hdr">💊 Nutrition Settings</div>
      <div class="tog-row" style="margin-bottom:12px">
        <span style="font-weight:600">Track Protein Intake</span>
        <label class="tog"><input type="checkbox" id="pf-pt" ${p.trackProtein ? "checked" : ""} onchange="togglePFProtein()"/><span class="tog-sl"></span></label>
      </div>
      <div id="pf-pt-fields" style="display:${p.trackProtein ? "grid" : "none"};grid-template-columns:1fr 1fr;gap:12px">
        <div class="pf-row"><label>Supplement Name</label><input id="pf-pname" value="${p.proteinName || ""}"/></div>
        <div class="pf-row"><label>Days Used / Week</label><input id="pf-pdays" type="number" value="${p.proteinDays || ""}" min="1" max="7"/></div>
      </div>
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="save-btn" onclick="saveProfile()">💾 Save Profile</button>
      <button class="btn-s" onclick="logoutUser()">Logout</button>
      <button class="btn-s" onclick="confirmReset()" style="color:var(--red);border-color:rgba(239,68,68,0.3)">🗑 Reset All Data</button>
    </div>
  `;
}

function togglePFProtein() {
  const on = document.getElementById("pf-pt").checked;
  const el = document.getElementById("pf-pt-fields");
  el.style.display = on ? "grid" : "none";
}

function saveProfile() {
  profile = {
    ...profile,
    name: document.getElementById("pf-name").value.trim(),
    age: document.getElementById("pf-age").value,
    gender: document.getElementById("pf-gender").value,
    fitness: document.getElementById("pf-fit").value,
    goal: document.getElementById("pf-goal").value,
    trackProtein: document.getElementById("pf-pt").checked,
    proteinName: document.getElementById("pf-pname") ? document.getElementById("pf-pname").value : "",
    proteinDays: document.getElementById("pf-pdays") ? document.getElementById("pf-pdays").value : 0
  };
  save("profile", profile);
  toast("Profile saved!", "success");
  renderProfile();
  renderDash();
}

function confirmReset() {
  if (confirm("This will delete ALL your data including logs, profile, and schedule. Are you sure?")) {
    localStorage.clear();
    location.reload();
  }
}

async function logoutUser() {
  if (fitlifeDb) {
    await fitlifeDb.auth.signOut();
  }
  currentUser = null;
  localStorage.removeItem("fl_profile");
  localStorage.removeItem("fl_logs");
  localStorage.removeItem("fl_schedule");
  location.reload();
}

// ── TOAST ─────────────────────────────────────────────────────────────────────

function toast(msg, type = "") {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.className = "toast" + (type ? " " + type : "");
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

// ── BOOT ──────────────────────────────────────────────────────────────────────
init();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
