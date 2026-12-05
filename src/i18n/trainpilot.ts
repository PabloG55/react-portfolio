// Copy for the TrainPilot landing (trainpilot.pablogarces.dev and /es). The Spanish is
// typed against the English, so a missing or extra key fails `tsc`. Neutral Latin
// American Spanish, tú, using the app's own Spanish words (Correr, Gimnasio, Progresión,
// Cinta). It makes no claim the English page doesn't make.

export const SITE = "https://trainpilot.pablogarces.dev";
// Verified: trainpilot/docs/APP_STORE_SUBMISSION.md and Apple's lookup API
// (itunes.apple.com/lookup?id=6788894342 → TrainPilot, com.pglabs.trainpilot).
export const APP_STORE_APP_ID = "6788894342";
export const STORE = `https://apps.apple.com/us/app/trainpilot/id${APP_STORE_APP_ID}`;

// An FAQ answer: plain text with optional links, so the same copy feeds the page and the FAQPage JSON-LD.
type Part = string | { text: string; href: string };
type Fact = { title: string; text: string };

const en = {
  lang: "en" as "en" | "es",
  path: "/",
  meta: {
    title: "TrainPilot - Free Running Coach & Gym Logbook for iOS",
    description: "Free running plans with spoken coaching, and a gym logbook with progression, for iPhone and Apple Watch. TrainPilot brings your runs and your lifts together. No ads.",
    ogTitle: "TrainPilot — Your runs. Your lifts. Your next step.",
    ogDescription: "Running and strength training, together.",
    ogLocale: "en_US",
  },
  header: {
    nav: "TrainPilot navigation",
    links: [{ label: "Run", href: "#run" }, { label: "Gym", href: "#gym" }, { label: "Questions", href: "#questions" }],
    action: "Get the app",
    language: { label: "Español", short: "ES", href: `${SITE}/es`, lang: "es" },
  },
  hero: {
    h1: "TrainPilot: a plan for your runs, a logbook for your lifts.",
    run: ["A plan", "for your", "runs."],
    runSub: "Built around your race, your current times and the days you can train.",
    gym: ["A logbook", "for your", "lifts."],
    gymSub: "Log every set. Progression shows when to add weight and when to back off.",
    switchLabel: "Show the app in run or gym mode",
    runMode: "Run",
    gymMode: "Gym",
    runAlt: "TrainPilot Run home: this week's schedule and today's threshold intervals workout",
    gymAlt: "TrainPilot gym summary for Push Day: 55 minutes, 12 sets, 3,621 kg and the muscles worked",
  },
  download: "Download on the App Store",
  note: "Free for iPhone and Apple Watch. No ads. English and Spanish.",
  run: {
    label: "Run",
    h2: "Run toward a goal.",
    lead: "A plan built around your race, your current times, and the days you have. Know what today asks of you, and see the weeks ahead.",
    facts: [
      { title: "GPS pace and intervals", text: "Follow your pace and each interval outdoors, one segment at a time." },
      { title: "Spoken coaching", text: "Hear what comes next without looking down at your phone." },
      { title: "Treadmill sessions", text: "Take the session indoors when the day calls for it." },
      { title: "Heart rate", text: "Pair a Bluetooth heart-rate strap and see it during the run." },
    ] as Fact[],
    alt: "TrainPilot plan screen: a 6-week 5K progression with race day on October 25 and the month's training days",
    caption: "Your plan, week by week",
  },
  gym: {
    label: "Gym",
    h2: "Lift with a next step.",
    lead: "Log sets, reps, weight, and rest. Your next session starts with your last one.",
    facts: [
      { title: "Progression", text: "Uses your completed lifts to suggest when to add weight and when to back off." },
      { title: "700+ exercises", text: "Pick from the library, or change a logged movement and keep its sets." },
      { title: "Say the set", text: "Tap the mic and say your reps and weight. Add a set, adjust rest or undo by voice." },
      { title: "Supersets and rest timers", text: "Warm-ups, supersets and rest timers keep the session together." },
    ] as Fact[],
    alt: "TrainPilot gym history: Push, Leg and Pull days with time, sets and volume",
    caption: "Every session, with its volume",
  },
  watch: {
    h2: "Keep your phone in your pocket.",
    lead: "Pause a run and check your pace and heart rate on Apple Watch. In the gym, log the set from your wrist, or tap Voice and say it. Your iPhone fills it in.",
    runAlt: "TrainPilot on Apple Watch during a run: 5:00 per km pace, 2.45 km, 12:34 and a heart rate of 142, with a Pause button",
    gymAlt: "TrainPilot on Apple Watch in the gym: set 1 of 3 of dumbbell bench press, 8 reps, with Log Set and Voice buttons",
    runCaption: "Running",
    gymCaption: "Gym",
    toolsHead: "Works with",
    tools: [
      { title: "Apple Health", text: "Imports your completed runs and their routes." },
      { title: "intervals.icu", text: "Connect your account to import completed runs." },
      { title: "Heart-rate straps", text: "Pair a strap over Bluetooth for live heart rate." },
    ] as Fact[],
  },
  faq: {
    h2: "A few things to know.",
    support: "Get support",
    items: [
      { q: "Can I use it for running and the gym?", a: ["Yes. Switch between running and gym modes in the same app. Each has its own plans, workout tools, and history."] },
      { q: "Does it work with Apple Watch?", a: ["Yes. TrainPilot has an Apple Watch companion for running and gym sessions."] },
      { q: "Can I train indoors?", a: ["Yes. Treadmill sessions and gym logging are part of TrainPilot."] },
      { q: "How much does it cost?", a: ["TrainPilot is free to download, with no ads. It is available in English and Spanish."] },
      { q: "Where can I manage my account?", a: ["Visit ", { text: "support", href: `${SITE}/support` }, " for help, or the ", { text: "account deletion page", href: `${SITE}/delete-account` }, " to request deletion."] },
    ] as { q: string; a: Part[] }[],
  },
  closing: "Make today a training day.",
};

export type TrainPilotCopy = typeof en;

const es: TrainPilotCopy = {
  lang: "es",
  path: "/es",
  meta: {
    title: "TrainPilot - Entrenador de running y registro de gimnasio gratis para iOS",
    description: "Planes de running gratis con indicaciones por voz, y un registro de gimnasio con progresión, para iPhone y Apple Watch. TrainPilot junta tus carreras y tus pesas en una sola app. Sin anuncios.",
    ogTitle: "TrainPilot — Tus carreras. Tus pesas. Tu siguiente paso.",
    ogDescription: "Correr y entrenar fuerza, en una sola app.",
    ogLocale: "es_LA",
  },
  header: {
    nav: "Navegación de TrainPilot",
    links: [{ label: "Correr", href: "#run" }, { label: "Gym", href: "#gym" }, { label: "Preguntas", href: "#questions" }],
    action: "Descargar la app",
    language: { label: "English", short: "EN", href: `${SITE}/`, lang: "en" },
  },
  hero: {
    h1: "TrainPilot: un plan para tus carreras, un registro para tus pesas.",
    run: ["Un plan", "para tus", "carreras."],
    runSub: "Armado según tu próxima carrera, tus tiempos actuales y los días que puedes entrenar.",
    gym: ["Un registro", "para tus", "pesas."],
    gymSub: "Registra cada serie. La progresión te muestra cuándo subir el peso y cuándo bajarlo.",
    switchLabel: "Ver la app en modo Correr o Gimnasio",
    runMode: "Correr",
    gymMode: "Gimnasio",
    runAlt: "Inicio de Correr en TrainPilot: el calendario de esta semana y los intervalos de umbral de hoy",
    gymAlt: "Resumen de gimnasio en TrainPilot para el día de empuje: 55 minutos, 12 series, 3.621 kg y los músculos trabajados",
  },
  download: "Descárgalo en el App Store",
  note: "Gratis para iPhone y Apple Watch. Sin anuncios. En inglés y español.",
  run: {
    label: "Correr",
    h2: "Corre hacia una meta.",
    lead: "Un plan armado según tu próxima carrera, tus tiempos actuales y los días que tienes. Sabrás qué te toca hoy y verás las semanas que vienen.",
    facts: [
      { title: "Ritmo GPS e intervalos", text: "Sigue tu ritmo y cada intervalo al aire libre, un tramo a la vez." },
      { title: "Indicaciones por voz", text: "Escucha lo que sigue sin mirar el teléfono." },
      { title: "Sesiones en cinta", text: "Lleva la sesión bajo techo cuando el día lo pida." },
      { title: "Frecuencia cardíaca", text: "Conecta un monitor de frecuencia cardíaca por Bluetooth y ve tu frecuencia mientras corres." },
    ],
    alt: "Pantalla del plan en TrainPilot: una progresión de 5K de 6 semanas con el día de la carrera el 25 de octubre y los días de entrenamiento del mes",
    caption: "Tu plan, semana a semana",
  },
  gym: {
    label: "Gimnasio",
    h2: "Entrena fuerza sabiendo qué sigue.",
    lead: "Registra series, repeticiones, peso y descanso. Tu próxima sesión empieza desde la anterior.",
    facts: [
      { title: "Progresión", text: "Usa tus series completadas para sugerir cuándo subir el peso y cuándo bajarlo." },
      { title: "Más de 700 ejercicios", text: "Elige de la biblioteca, o cambia un ejercicio ya registrado y conserva sus series." },
      { title: "Di la serie", text: "Toca el micrófono y di tus repeticiones y el peso. Agrega una serie, ajusta el descanso o deshaz por voz." },
      { title: "Superseries y descansos", text: "Calentamientos, superseries y temporizadores de descanso mantienen la sesión en orden." },
    ],
    alt: "Historial de gimnasio en TrainPilot: días de empuje, pierna y jalón con tiempo, series y volumen",
    caption: "Cada sesión, con su volumen",
  },
  watch: {
    h2: "Deja el teléfono en el bolsillo.",
    lead: "Pausa una carrera y revisa tu ritmo y tu frecuencia cardíaca en el Apple Watch. En el gimnasio, registra la serie desde la muñeca, o toca Voz y dila. Tu iPhone la completa.",
    runAlt: "TrainPilot en el Apple Watch durante una carrera: ritmo de 5:00 por km, 2,45 km, 12:34 y frecuencia cardíaca de 142, con un botón de pausa",
    gymAlt: "TrainPilot en el Apple Watch en el gimnasio: serie 1 de 3 de press de banca con mancuernas, 8 repeticiones, con los botones para registrar la serie y para voz",
    runCaption: "Correr",
    gymCaption: "Gimnasio",
    toolsHead: "Funciona con",
    tools: [
      { title: "Apple Health", text: "Importa tus carreras completadas y sus rutas." },
      { title: "intervals.icu", text: "Conecta tu cuenta para importar carreras completadas." },
      { title: "Monitores de frecuencia cardíaca", text: "Conecta uno por Bluetooth para ver tu frecuencia en vivo." },
    ],
  },
  faq: {
    h2: "Lo que conviene saber.",
    support: "Pedir ayuda",
    items: [
      { q: "¿Sirve para correr y para el gimnasio?", a: ["Sí. Cambia entre el modo Correr y el modo Gimnasio en la misma app. Cada uno tiene sus propios planes, herramientas de entrenamiento e historial."] },
      { q: "¿Funciona con Apple Watch?", a: ["Sí. TrainPilot tiene una app para Apple Watch para tus sesiones de carrera y de gimnasio."] },
      { q: "¿Puedo entrenar bajo techo?", a: ["Sí. Las sesiones en cinta y el registro de gimnasio son parte de TrainPilot."] },
      { q: "¿Cuánto cuesta?", a: ["TrainPilot es gratis para descargar y no tiene anuncios. Está disponible en inglés y español."] },
      { q: "¿Dónde administro mi cuenta?", a: ["Entra a ", { text: "soporte", href: `${SITE}/support` }, " si necesitas ayuda, o a la ", { text: "página de eliminación de cuenta", href: `${SITE}/delete-account` }, " para solicitarla. Las dos páginas están en inglés."] },
    ],
  },
  closing: "Haz de hoy un día de entrenamiento.",
};

export const trainpilotCopy = { en, es };

export const plainText = (parts: Part[]) => parts.map(p => (typeof p === "string" ? p : p.text)).join("");
