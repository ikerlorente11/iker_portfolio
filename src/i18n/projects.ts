import type { Locale } from "./index";

// Páginas de detalle de proyecto: /{locale}/projects/{slug}/
// Aquí vive todo su contenido (no traducible arriba, textos por idioma abajo).
// Para añadir un proyecto: nueva entrada en `projects` con los 3 idiomas;
// la página, el índice y el sitemap se generan solos.

export interface ProjectLink {
    kind: "play" | "web" | "github" | "download" | "apk" | "toolkit" | "linux";
    href: string;
}

export interface ProjectText {
    title: string;
    tagline: string;
    /** meta description (~150 caracteres) */
    description: string;
    intro: string[];
    features: string[];
    how: string[];
}

export interface Project {
    slug: string;
    type: "android" | "web" | "desktop" | "infra";
    /** en prueba cerrada de Google Play: aún sin ficha pública */
    closedTest?: boolean;
    /** schema.org applicationCategory */
    category?: string;
    logo?: string;
    /** capturas de móvil: [oscuro, claro] */
    phone?: [string, string];
    /** captura de escritorio */
    screenshot?: string;
    /** más capturas, en una galería bajo el texto: "phone" (estrecha, de móvil) o "wide" (apaisada) */
    gallery?: { src: string; shape: "phone" | "wide"; caption: Record<Locale, string> }[];
    stack: string[];
    links: ProjectLink[];
    text: Record<Locale, ProjectText>;
}

/** APK universal firmado por Google Play (el mismo que da la tienda, sacado con scripts/play_apks.py) en la release "apks" de este repo:
 * para quien no quiere o no puede usar Play (las apps en prueba cerrada no tienen ficha pública). Al llevar la firma de Play, Play Protect
 * lo reconoce y se pasa de uno a otro sin desinstalar. Se reemplazan con `gh release upload apks <slug>.apk --clobber`; se actualizan solas por OTA. */
const apk = (slug: string): ProjectLink => ({ kind: "apk", href: `https://github.com/ikerlorente11/iker_portfolio/releases/download/apks/${slug}.apk` });

export const projects: Project[] = [
    {
        slug: "counters",
        type: "android",
        category: "UtilitiesApplication",
        logo: "/images/counters/logo_square_round.webp",
        phone: ["/images/counters/Home_dark.webp", "/images/counters/Home_light.webp"],
        stack: ["React Native", "Expo", "JavaScript", "EAS Build", "EAS Update"],
        links: [
            { kind: "play", href: "https://play.google.com/store/apps/details?id=com.ikerlorente11.counters" },
            apk("counters"),
            { kind: "github", href: "https://github.com/ikerlorente11/counters" },
        ],
        text: {
            es: {
                title: "Counters",
                tagline: "App Android para llevar la cuenta de cualquier cosa, con historial e informes anuales",
                description: "Counters, app Android de contadores de Iker Lorente: historial, informes anuales en PDF, reordenación y feedback háptico. Hecha con React Native y Expo.",
                intro: [
                    "Counters nació de una necesidad sencilla: contar cosas del día a día sin depender de una hoja de cálculo. Cada contador se suma o se resta con un toque, y la app guarda el historial para poder ver la evolución a lo largo del año.",
                    "Está publicada en Google Play y la mantengo como proyecto personal: la uso a diario y cada versión sale de algo que he echado en falta.",
                ],
                features: [
                    "Botones +/− con sonido y vibración, con volumen e intensidad ajustables",
                    "Reinicio de un contador o de todos sin perder el historial, con opción de deshacer el mismo día",
                    "Informe anual por contador, copiable al portapapeles o exportable a PDF",
                    "Reordenación por arrastrar y soltar, vista de lista o cuadrícula y archivo de contadores",
                    "Tema claro y oscuro, interfaz en castellano e inglés según el idioma del dispositivo",
                    "Escala de interfaz en cinco tamaños (xs–xl) pensada para accesibilidad",
                ],
                how: [
                    "Está hecha con React Native sobre Expo (SDK 54). Los builds de producción se generan con EAS Build y se suben a Play Console automáticamente.",
                    "Los cambios que solo tocan JavaScript llegan a los usuarios como actualizaciones OTA con EAS Update, sin pasar por la tienda; los cambios nativos sí requieren una nueva versión. El proyecto tiene lint, tests unitarios y comprobaciones de expo-doctor antes de cada release.",
                ],
            },
            en: {
                title: "Counters",
                tagline: "Android app to keep count of anything, with history and yearly reports",
                description: "Counters, an Android counter app by Iker Lorente: history, yearly PDF reports, drag-and-drop ordering and haptic feedback. Built with React Native and Expo.",
                intro: [
                    "Counters started from a simple need: counting everyday things without a spreadsheet. Each counter goes up or down with a single tap, and the app keeps its history so you can see how it evolves over the year.",
                    "It is published on Google Play and I maintain it as a personal project: I use it every day and each release comes from something I found missing.",
                ],
                features: [
                    "+/− buttons with sound and vibration, with adjustable volume and strength",
                    "Reset one counter or all of them without losing history, with same-day undo",
                    "Yearly report per counter, copied to the clipboard or exported to PDF",
                    "Drag-and-drop ordering, list or grid layout and archived counters",
                    "Light and dark theme, Spanish and English UI based on the device language",
                    "Five-step UI scale (xs–xl) for accessibility",
                ],
                how: [
                    "It is built with React Native on Expo (SDK 54). Production builds are produced with EAS Build and uploaded to Play Console automatically.",
                    "JavaScript-only changes reach users as OTA updates through EAS Update, without going through the store; native changes ship as a new version. Every release goes through lint, unit tests and expo-doctor checks.",
                ],
            },
            eu: {
                title: "Counters",
                tagline: "Edozer zenbatzeko Android aplikazioa, historiarekin eta urteko txostenekin",
                description: "Counters, Iker Lorenteren Android kontagailu aplikazioa: historia, urteko txostenak PDFn, ordenazioa eta feedback haptikoa. React Native eta Exporekin egina.",
                intro: [
                    "Counters behar sinple batetik sortu zen: eguneroko gauzak zenbatzea kalkulu-orririk gabe. Kontagailu bakoitza ukitu batekin igo edo jaisten da, eta aplikazioak historia gordetzen du urtean zehar nola aldatzen den ikusteko.",
                    "Google Playn argitaratuta dago eta proiektu pertsonal gisa mantentzen dut: egunero erabiltzen dut eta bertsio bakoitza falta nuen zerbaitetik dator.",
                ],
                features: [
                    "+/− botoiak soinu eta bibrazioarekin, bolumena eta indarra doigarriak",
                    "Kontagailu bat edo guztiak berrabiarazi historia galdu gabe, egun bereko desegitearekin",
                    "Urteko txostena kontagailu bakoitzeko, arbelera kopiatu edo PDFra esportatu daitekeena",
                    "Arrastatu eta jareginez ordenatzea, zerrenda edo sareta ikuspegia eta kontagailuen artxiboa",
                    "Gai argia eta iluna, interfazea gaztelaniaz eta ingelesez gailuaren hizkuntzaren arabera",
                    "Interfazearen eskala bost tamainatan (xs–xl), irisgarritasunerako",
                ],
                how: [
                    "React Native eta Expo (SDK 54) erabiliz egina dago. Ekoizpeneko buildak EAS Buildekin sortzen dira eta Play Consolera automatikoki igotzen dira.",
                    "JavaScript soilik ukitzen duten aldaketak OTA eguneraketa gisa iristen zaizkie erabiltzaileei EAS Updaten bidez, dendatik pasatu gabe; aldaketa natiboek bertsio berria behar dute. Bertsio bakoitzak lint, unitate-testak eta expo-doctor egiaztapenak pasatzen ditu.",
                ],
            },
        },
    },
    {
        slug: "worca",
        type: "android",
        category: "BusinessApplication",
        logo: "/images/worca/logo_square_round.webp",
        phone: ["/images/worca/Home_dark.webp", "/images/worca/Home_light.webp"],
        stack: ["React Native", "Expo", "SQLite", "Supabase", "Expo Notifications"],
        links: [
            { kind: "play", href: "https://play.google.com/store/apps/details?id=com.ikerlorente11.worca" },
            apk("worca"),
        ],
        text: {
            es: {
                title: "Worca",
                tagline: "Calendario de turnos de trabajo local-first, con calendarios compartidos y recordatorios",
                description: "Worca, app Android de Iker Lorente para planificar turnos de trabajo: calendario mensual, turnos personalizados, calendarios compartidos e informes. React Native + Supabase.",
                intro: [
                    "Worca es un planificador de turnos para quien trabaja con horarios rotativos. Cada día del calendario se marca con un turno (mañana, tarde, noche, libranza, vacaciones…) definido por el propio usuario, con sus iniciales, color y horario.",
                    "Funciona sin conexión y sin cuenta: los datos viven en el móvil. Si se activa la sincronización, se puede compartir el calendario en solo lectura con pareja, familia o compañeros.",
                ],
                features: [
                    "Calendario mensual con navegación rápida y salto directo a cualquier mes",
                    "Editor de día con turno principal, turno secundario opcional, notas y recordatorio con tantos avisos previos como se quiera",
                    "Selección múltiple con pulsación larga para asignar turnos a varios días de golpe",
                    "Biblioteca de turnos con iniciales, nombre, color, horario y marcas de libranza o vacaciones",
                    "Calendarios compartidos de solo lectura: el propietario decide si se ven notas y recordatorios, y quien se suscribe puede silenciarlos",
                    "Informes de turnos y jornadas filtrables por calendario y rango de fechas",
                    "Tema claro/oscuro, castellano/inglés y escala de interfaz (S–XL) independiente del tamaño de fuente del sistema",
                ],
                how: [
                    "La app es local-first: React Native con Expo y persistencia en SQLite para turnos, calendarios y entradas diarias. Sin las variables de Supabase configuradas, funciona completamente offline.",
                    "La sincronización en la nube usa Supabase con autenticación por dispositivo: cada dispositivo se registra y se aprueba antes de sincronizar, y sube o descarga solo los datos que le pertenecen. Los recordatorios se programan como notificaciones locales del sistema.",
                ],
            },
            en: {
                title: "Worca",
                tagline: "Local-first work shift calendar, with shared calendars and reminders",
                description: "Worca, an Android app by Iker Lorente to plan work shifts: monthly calendar, custom shifts, shared calendars and reports. React Native + Supabase.",
                intro: [
                    "Worca is a shift planner for people who work rotating schedules. Each calendar day is tagged with a shift (morning, afternoon, night, day off, holiday…) defined by the user, with its own initials, colour and time range.",
                    "It works offline and without an account: data lives on the phone. With sync enabled, the calendar can be shared read-only with a partner, family or colleagues.",
                ],
                features: [
                    "Monthly calendar with quick navigation and direct jump to any month",
                    "Day editor with main shift, optional secondary shift, notes and a reminder with as many advance notices as you want",
                    "Multi-select with a long press to assign a shift to several days at once",
                    "Shift library with initials, name, colour, time range and day-off or holiday flags",
                    "Read-only shared calendars: the owner decides whether notes and reminders are visible, and subscribers can mute them",
                    "Shift and workday reports filtered by calendar and date range",
                    "Light/dark theme, Spanish/English and a UI scale (S–XL) independent of the system font size",
                ],
                how: [
                    "The app is local-first: React Native with Expo and SQLite storage for shifts, calendars and daily entries. Without the Supabase variables configured it runs fully offline.",
                    "Cloud sync uses Supabase with device-based auth: each device is registered and approved before syncing, and only pushes or pulls the data it owns. Reminders are scheduled as local system notifications.",
                ],
            },
            eu: {
                title: "Worca",
                tagline: "Lan-txanden egutegia, local-first, egutegi partekatuekin eta oroigarriekin",
                description: "Worca, Iker Lorenteren Android aplikazioa lan-txandak planifikatzeko: hileko egutegia, txanda pertsonalizatuak, egutegi partekatuak eta txostenak. React Native + Supabase.",
                intro: [
                    "Worca txanda-planifikatzaile bat da, ordutegi aldakorrekin lan egiten dutenentzat. Egutegiko egun bakoitza erabiltzaileak definitutako txanda batekin markatzen da (goiza, arratsaldea, gaua, jaieguna, oporrak…), bere inizialekin, kolorearekin eta ordutegiarekin.",
                    "Konexiorik eta konturik gabe dabil: datuak mugikorrean gordetzen dira. Sinkronizazioa aktibatuz gero, egutegia irakurtzeko moduan parteka daiteke bikotearekin, familiarekin edo lankideekin.",
                ],
                features: [
                    "Hileko egutegia, nabigazio azkarrarekin eta edozein hilabetera zuzenean joateko aukerarekin",
                    "Egunaren editorea: txanda nagusia, aukerako bigarren txanda, oharrak eta nahi adina abisu dituen oroigarria",
                    "Hautapen anitza sakatze luzearekin, hainbat egunetan txanda bera batera jartzeko",
                    "Txanden liburutegia: inizialak, izena, kolorea, ordutegia eta jaiegun edo opor markak",
                    "Irakurtzeko soilik diren egutegi partekatuak: jabeak erabakitzen du oharrak eta oroigarriak ikusten diren, eta harpidedunak isilarazi ditzake",
                    "Txanden eta lanaldien txostenak, egutegiaren eta data-tartearen arabera iragaz daitezkeenak",
                    "Gai argia/iluna, gaztelania/ingelesa eta interfazearen eskala (S–XL), sistemaren letra-tamainatik independentea",
                ],
                how: [
                    "Aplikazioa local-first da: React Native Exporekin eta SQLite biltegiratzea txandetarako, egutegietarako eta eguneko sarreretarako. Supabaseren aldagaiak konfiguratu gabe, guztiz offline dabil.",
                    "Hodeiko sinkronizazioak Supabase erabiltzen du gailuan oinarritutako autentifikazioarekin: gailu bakoitza erregistratu eta onartu egiten da sinkronizatu aurretik, eta berea den datuak soilik igo edo jaisten ditu. Oroigarriak sistemaren jakinarazpen lokal gisa programatzen dira.",
                ],
            },
        },
    },
    {
        slug: "retobox",
        type: "web",
        category: "GameApplication",
        logo: "/images/retobox/logo_square_round.webp",
        phone: ["/images/retobox/Home_dark.webp", "/images/retobox/Home_light.webp"],
        screenshot: "/images/retobox/screenshot.webp",
        stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "FastAPI", "SQLite", "Expo", "Docker"],
        links: [
            { kind: "web", href: "https://retobox.pistation.dev" },
            { kind: "play", href: "https://play.google.com/store/apps/details?id=com.ikerlorente11.retobox" },
            apk("retobox"),
            { kind: "github", href: "https://github.com/ikerlorente11/retobox" },
        ],
        text: {
            es: {
                title: "RetoBox",
                tagline: "Retos al azar para fiestas y quedadas, en web y en app Android offline",
                description: "RetoBox, de Iker Lorente: app de retos al azar con tragaperras y dado 3D, colecciones y cuentas. Web con React + FastAPI y app Android offline con Expo.",
                intro: [
                    "RetoBox es un juego de retos al azar pensado para usar con el móvil en fiestas y quedadas. Se añaden los jugadores, se elige una colección de retos y la app sortea un reto compatible con quién está jugando, con una animación de tragaperras o de dado 3D.",
                    "Existe como web, con cuentas y colecciones públicas, y como app Android que funciona sin conexión. Las dos comparten la misma lógica de negocio.",
                ],
                features: [
                    "Revelado animado del reto: máquina tragaperras o dado 3D",
                    "Cada reto indica cuántos jugadores necesita; solo salen los que se pueden hacer con la gente disponible",
                    "Tres modos de sorteo: sin jugadores, jugadores al azar o jugadores elegidos",
                    "Anti-repetición: los retos no repetibles no vuelven a salir y los repetibles salen con probabilidad decreciente",
                    "Colecciones públicas listas para jugar (Fiesta, En familia, Cena de amigos, Oficina, Viaje…) y colecciones propias",
                    "Combos: grupos de palabras que se mezclan en varias tragaperras a la vez",
                    "Cuentas con email o Google, modo invitado que se fusiona al iniciar sesión, importación y exportación de retos",
                ],
                how: [
                    "La web es una SPA en React + Vite + TypeScript con Tailwind, Framer Motion y Zustand, sobre una API en FastAPI con SQLite. Se despliega con Docker Compose: nginx sirve la SPA y hace de proxy de /api al backend.",
                    "La app móvil está hecha con Expo y usa su propia base de datos SQLite, sin backend. La lógica del sorteo, las validaciones y las colecciones viven en un paquete TypeScript compartido (@retobox/shared) con tests de paridad contra el backend, incluidos tests estadísticos del aleatorio.",
                ],
            },
            en: {
                title: "RetoBox",
                tagline: "Random challenges for parties and get-togethers, on the web and as an offline Android app",
                description: "RetoBox by Iker Lorente: a random challenge app with slot machine and 3D dice, collections and accounts. React + FastAPI web and an offline Expo Android app.",
                intro: [
                    "RetoBox is a random challenge game meant to be played on a phone at parties and get-togethers. Add the players, pick a challenge collection and the app draws a challenge that fits who is playing, revealed with a slot machine or a 3D dice animation.",
                    "It exists as a website, with accounts and public collections, and as an Android app that works offline. Both share the same business logic.",
                ],
                features: [
                    "Animated reveal: slot machine or 3D dice",
                    "Each challenge states how many players it needs; only doable ones are drawn",
                    "Three draw modes: no players, random players or chosen players",
                    "No repeats: one-off challenges never come back and repeatable ones come up with decreasing probability",
                    "Ready-to-play public collections (Party, Family, Dinner with friends, Office, Trip…) and your own",
                    "Combos: word groups mixed across several slot machines at once",
                    "Email or Google accounts, a guest mode merged on sign-in, and challenge import/export",
                ],
                how: [
                    "The website is a React + Vite + TypeScript SPA with Tailwind, Framer Motion and Zustand, on top of a FastAPI + SQLite API. It is deployed with Docker Compose: nginx serves the SPA and proxies /api to the backend.",
                    "The mobile app is built with Expo and uses its own SQLite database, with no backend. Draw logic, validations and collections live in a shared TypeScript package (@retobox/shared) with parity tests against the backend, including statistical tests of the randomness.",
                ],
            },
            eu: {
                title: "RetoBox",
                tagline: "Ausazko erronkak jai eta topaketetarako, webean eta offline Android aplikazioan",
                description: "RetoBox, Iker Lorenterena: ausazko erronken aplikazioa txanpon-makina eta 3D dadoarekin, bildumak eta kontuak. React + FastAPI weba eta Expo Android aplikazio offlinea.",
                intro: [
                    "RetoBox ausazko erronken joko bat da, jai eta topaketetan mugikorrarekin jolasteko pentsatua. Jokalariak gehitu, erronka-bilduma bat aukeratu eta aplikazioak jokatzen ari direnei egokitzen zaien erronka bat zozketatzen du, txanpon-makina edo 3D dado animazio batekin.",
                    "Web gisa dago, kontu eta bilduma publikoekin, eta konexiorik gabe dabilen Android aplikazio gisa. Biek negozio-logika bera partekatzen dute.",
                ],
                features: [
                    "Erronkaren agerpen animatua: txanpon-makina edo 3D dadoa",
                    "Erronka bakoitzak zenbat jokalari behar dituen adierazten du; egin daitezkeenak soilik ateratzen dira",
                    "Hiru zozketa modu: jokalaririk gabe, ausazko jokalariak edo aukeratutako jokalariak",
                    "Errepikapenik ez: errepikaezinak ez dira berriro ateratzen eta errepikagarriak probabilitate beheranzkoarekin ateratzen dira",
                    "Jolasteko prest dauden bilduma publikoak (Jaia, Familian, Lagunekin afaria, Bulegoa, Bidaia…) eta norberarenak",
                    "Konbinazioak: hitz-taldeak hainbat txanpon-makinatan batera nahasten dira",
                    "Kontuak emailarekin edo Googlerekin, saioa hastean batzen den gonbidatu modua eta erronken inportazioa/esportazioa",
                ],
                how: [
                    "Weba React + Vite + TypeScript SPA bat da, Tailwind, Framer Motion eta Zustandekin, FastAPI + SQLite API baten gainean. Docker Composerekin hedatzen da: nginx-ek SPA zerbitzatzen du eta /api backendera bideratzen du.",
                    "Mugikorreko aplikazioa Exporekin egina dago eta bere SQLite datu-basea erabiltzen du, backendik gabe. Zozketaren logika, balidazioak eta bildumak TypeScript pakete partekatu batean daude (@retobox/shared), backendaren aurkako paritate-testekin, ausazkotasunaren test estatistikoak barne.",
                ],
            },
        },
    },
    {
        slug: "liftlog",
        type: "android",
        closedTest: true,
        category: "HealthApplication",
        logo: "/images/liftlog/logo_square_round.webp",
        phone: ["/images/liftlog/Home_dark.webp", "/images/liftlog/Home_dark.webp"],
        stack: ["React Native", "Expo", "TypeScript", "expo-router", "SQLite", "Zustand", "EAS Build", "EAS Update"],
        links: [
            apk("liftlog"),
            { kind: "github", href: "https://github.com/ikerlorente11/liftlog" },
        ],
        text: {
            es: {
                title: "LiftLog",
                tagline: "Registro de entrenamientos de fuerza con planes por semanas, descansos automáticos y récords",
                description: "LiftLog, de Iker Lorente: app Android para registrar entrenos de fuerza con planes por semanas, temporizador de descanso, récords y gráficas. React Native, Expo y SQLite.",
                intro: [
                    "LiftLog nació porque la versión gratuita de las apps de gimnasio limita el número de rutinas y yo quería cargar un plan de 24 semanas completo. Es un registro de entrenamientos de fuerza rápido, sin cuentas y que funciona sin conexión.",
                    "Está en prueba cerrada en Google Play antes de su publicación. Lo uso en cada entreno y cada versión sale de algo que he echado en falta en el gimnasio.",
                ],
                features: [
                    "Rutinas ilimitadas en carpetas, con superseries, calentamientos, drop sets y descanso propio por ejercicio",
                    "Planes de varias semanas con bloques, descargas y semanas de test: la app sabe en qué semana estás",
                    "Entreno en curso con la columna «anterior», descanso automático con aviso en segundo plano y temporizador para isométricos",
                    "Progresión guiada: récords detectados al terminar y sugerencias de peso o repeticiones para la semana siguiente",
                    "Casi 900 ejercicios en castellano con imágenes, músculos e instrucciones, de una base de datos de dominio público",
                    "Gráficas de 1RM estimado, volumen y medidas corporales; copia de seguridad en JSON",
                ],
                how: [
                    "Está hecha con React Native sobre Expo, en TypeScript, con expo-router para la navegación, SQLite como base de datos local y Zustand para el estado. El plan de entrenamiento y la biblioteca de ejercicios se siembran en el primer arranque.",
                    "Los builds se generan con EAS Build y los cambios que solo tocan JavaScript llegan como actualizaciones OTA con EAS Update. La biblioteca de ejercicios sale de free-exercise-db con un script que traduce nombres e instrucciones.",
                ],
            },
            en: {
                title: "LiftLog",
                tagline: "Strength training log with week-based plans, automatic rest timers and personal records",
                description: "LiftLog by Iker Lorente: Android app to log strength workouts with week-based plans, rest timer, personal records and charts. React Native, Expo and SQLite.",
                intro: [
                    "LiftLog was born because the free tier of gym apps caps the number of routines and I wanted to load a full 24-week plan. It is a fast strength-training log, with no accounts and fully offline.",
                    "It is in closed testing on Google Play ahead of its release. I use it every workout and every version comes from something I missed at the gym.",
                ],
                features: [
                    "Unlimited routines in folders, with supersets, warm-ups, drop sets and a rest time per exercise",
                    "Multi-week plans with blocks, deloads and test weeks: the app knows which week you are on",
                    "Live workout with a 'previous' column, automatic rest timer with background alerts and a timer for isometric sets",
                    "Guided progression: records detected when you finish and weight or rep suggestions for next week",
                    "Almost 900 exercises with images, muscles and instructions, from a public-domain database",
                    "Charts for estimated 1RM, volume and body measurements; JSON backup",
                ],
                how: [
                    "It is built with React Native on Expo, in TypeScript, with expo-router for navigation, SQLite as the local database and Zustand for state. The training plan and the exercise library are seeded on first launch.",
                    "Builds are produced with EAS Build and JavaScript-only changes ship as OTA updates with EAS Update. The exercise library comes from free-exercise-db through a script that translates names and instructions.",
                ],
            },
            eu: {
                title: "LiftLog",
                tagline: "Indar-entrenamenduen erregistroa, asteka antolatutako planekin, atseden automatikoekin eta errekorrekin",
                description: "LiftLog, Iker Lorenterena: indar-entrenamenduak erregistratzeko Android aplikazioa, asteko planekin, atseden-tenporizadorearekin, errekorrekin eta grafikoekin. React Native, Expo eta SQLite.",
                intro: [
                    "LiftLog jaio zen gimnasioko aplikazioen doako bertsioak errutina kopurua mugatzen duelako eta nik 24 asteko plan osoa kargatu nahi nuelako. Indar-entrenamenduen erregistro azkarra da, konturik gabe eta konexiorik gabe dabilena.",
                    "Google Playn proba itxian dago argitaratu aurretik. Entrenamendu guztietan erabiltzen dut eta bertsio bakoitza gimnasioan faltan bota dudan zerbaitetik dator.",
                ],
                features: [
                    "Errutina mugagabeak karpetetan, supersérie, berotze, drop set eta ariketa bakoitzeko atsedenarekin",
                    "Hainbat asteko planak blokeekin, deskargekin eta test-asteekin: aplikazioak badaki zein astetan zauden",
                    "Martxan dagoen entrenamendua «aurrekoa» zutabearekin, atseden automatikoa bigarren planoko abisuekin eta isometrikoetarako tenporizadorea",
                    "Progresio gidatua: amaitzean detektatutako errekorrak eta hurrengo asterako pisu edo errepikapen iradokizunak",
                    "Ia 900 ariketa irudiekin, muskuluekin eta argibideekin, domeinu publikoko datu-base batetik",
                    "1RM estimatuaren, bolumenaren eta gorputz-neurrien grafikoak; JSON segurtasun-kopia",
                ],
                how: [
                    "React Native eta Exporekin egina dago, TypeScripten, expo-router nabigaziorako, SQLite datu-base lokal gisa eta Zustand egoerarako. Entrenamendu-plana eta ariketen liburutegia lehen abioan kargatzen dira.",
                    "Buildak EAS Buildekin sortzen dira eta JavaScript soilik ukitzen duten aldaketak OTA eguneratze gisa iristen dira EAS Updaterekin. Ariketen liburutegia free-exercise-db-tik dator, izenak eta argibideak itzultzen dituen script batekin.",
                ],
            },
        },
    },
    {
        slug: "isaacguide",
        type: "android",
        closedTest: true,
        category: "ReferenceApplication",
        logo: "/images/isaacguide/logo_square_round.webp",
        phone: ["/images/isaacguide/Home_dark.webp", "/images/isaacguide/Home_dark.webp"],
        stack: ["React Native", "Expo", "TypeScript", "Zustand", "expo-image", "Node.js", "MediaWiki API", "EAS Update"],
        links: [apk("isaacguide")],
        text: {
            es: {
                title: "Isaac Guide",
                tagline: "Guía no oficial y sin conexión de The Binding of Isaac: Repentance, con un único buscador",
                description: "Isaac Guide, de Iker Lorente: guía no oficial y sin conexión de The Binding of Isaac: Repentance con casi 1.500 fichas enlazadas y un único buscador. React Native y Expo.",
                intro: [
                    "Isaac Guide reúne en una sola app casi 1.500 fichas de The Binding of Isaac: Repentance: objetos, baratijas, cartas, pastillas, personajes, jefes, pisos, retos y transformaciones. Las webs y apps que usaba tenían un buscador por tipo y no funcionaban sin conexión.",
                    "Es una guía de fan, no oficial, que está en prueba cerrada en Google Play. Todo el contenido va dentro de la app y se consulta sin internet.",
                ],
                features: [
                    "Un único buscador sobre nombres, citas, descripciones y texto completo, con resultados mientras escribes",
                    "Fichas completas: calidad, recarga, precios, desbloqueo, efectos, sinergias y estrategias",
                    "Todo enlazado: cada mención a otro objeto, jefe o piso abre su ficha, y cada ficha muestra sus relacionados",
                    "Filtro por edición del juego (Rebirth, Afterbirth, Afterbirth+, Repentance)",
                    "Interfaz, nombres y descripciones en castellano o en inglés, cada uno por separado",
                    "Tema oscuro, claro y uno de colores para cada piso del juego",
                ],
                how: [
                    "Los datos se generan en desarrollo con scripts de Node.js que leen la wiki del juego por su API de MediaWiki (wikitexto y tablas Cargo), el mod External Item Descriptions y notas de platinumgod. El resultado es un JSON de unos 9 MB y las imágenes en WebP, empaquetados con la app.",
                    "La app es React Native sobre Expo con TypeScript, Zustand y expo-image. Un índice de búsqueda propio cubre ambos idiomas, y las actualizaciones de datos llegan como OTA con EAS Update cuando el juego cambia.",
                ],
            },
            en: {
                title: "Isaac Guide",
                tagline: "Unofficial offline guide to The Binding of Isaac: Repentance, with a single search box",
                description: "Isaac Guide by Iker Lorente: an unofficial, offline guide to The Binding of Isaac: Repentance with almost 1,500 linked entries and one search box. React Native and Expo.",
                intro: [
                    "Isaac Guide gathers almost 1,500 entries of The Binding of Isaac: Repentance in a single app: items, trinkets, cards, pills, characters, bosses, floors, challenges and transformations. The sites and apps I used had one search per type and did not work offline.",
                    "It is an unofficial fan guide, now in closed testing on Google Play. All content ships inside the app and works without internet.",
                ],
                features: [
                    "One search box over names, quotes, descriptions and full text, with results as you type",
                    "Complete entries: quality, recharge, prices, unlocks, effects, synergies and strategies",
                    "Everything linked: every mention of another item, boss or floor opens its entry, and each entry lists related ones",
                    "Filter by game edition (Rebirth, Afterbirth, Afterbirth+, Repentance)",
                    "Interface, names and descriptions in Spanish or English, each set separately",
                    "Dark and light themes, plus a colour theme for each floor of the game",
                ],
                how: [
                    "The data is generated at development time by Node.js scripts that read the game wiki through its MediaWiki API (wikitext and Cargo tables), the External Item Descriptions mod and platinumgod notes. The result is a ~9 MB JSON plus WebP images bundled with the app.",
                    "The app is React Native on Expo with TypeScript, Zustand and expo-image. A custom search index covers both languages, and data updates ship as OTA updates with EAS Update when the game changes.",
                ],
            },
            eu: {
                title: "Isaac Guide",
                tagline: "The Binding of Isaac: Repentance-ren gida ez-ofiziala eta konexiorik gabekoa, bilatzaile bakar batekin",
                description: "Isaac Guide, Iker Lorenterena: The Binding of Isaac: Repentance-ren gida ez-ofiziala eta konexiorik gabekoa, ia 1.500 fitxa lotuekin eta bilatzaile bakarrarekin. React Native eta Expo.",
                intro: [
                    "Isaac Guidek The Binding of Isaac: Repentance-ren ia 1.500 fitxa biltzen ditu aplikazio bakarrean: objektuak, apaingarriak, kartak, pilulak, pertsonaiak, buruzagiak, solairuak, erronkak eta eraldaketak. Erabiltzen nituen webguneek eta aplikazioek mota bakoitzeko bilatzaile bat zuten eta ez zebiltzan konexiorik gabe.",
                    "Zale batek egindako gida ez-ofiziala da, Google Playn proba itxian. Eduki guztia aplikazioaren barruan doa eta internetik gabe kontsultatzen da.",
                ],
                features: [
                    "Bilatzaile bakarra izenetan, aipuetan, deskribapenetan eta testu osoan, idatzi ahala emaitzekin",
                    "Fitxa osoak: kalitatea, kargatzea, prezioak, desblokeoa, efektuak, sinergiak eta estrategiak",
                    "Dena lotuta: beste objektu, buruzagi edo solairu baten aipamen bakoitzak bere fitxa irekitzen du",
                    "Jokoaren edizioaren araberako iragazkia (Rebirth, Afterbirth, Afterbirth+, Repentance)",
                    "Interfazea, izenak eta deskribapenak gaztelaniaz edo ingelesez, bakoitza bere aldetik",
                    "Gai iluna, argia eta jokoaren solairu bakoitzeko kolore-gai bat",
                ],
                how: [
                    "Datuak garapenean sortzen dira Node.js scriptekin, jokoaren wikia bere MediaWiki APIaren bidez irakurriz (wikitestua eta Cargo taulak), External Item Descriptions moda eta platinumgod-en oharrak. Emaitza 9 MB inguruko JSON bat eta WebP irudiak dira, aplikazioarekin paketatuta.",
                    "Aplikazioa React Native eta Expo da, TypeScript, Zustand eta expo-imagerekin. Bilaketa-indize propio batek bi hizkuntzak hartzen ditu, eta datuen eguneraketak OTA gisa iristen dira EAS Updaterekin jokoa aldatzen denean.",
                ],
            },
        },
    },
    {
        slug: "estanteria",
        type: "android",
        closedTest: true,
        category: "BookApplication",
        logo: "/images/estanteria/logo_square_round.webp",
        phone: ["/images/estanteria/Home_dark.webp", "/images/estanteria/Home_dark.webp"],
        screenshot: "/images/estanteria/desktop.webp",
        stack: ["Vue", "TypeScript", "Expo", "Kotlin", "Tauri", "Rust", "foliate-js", "WebAssembly", "Python"],
        links: [
            apk("estanteria"),
            { kind: "github", href: "https://github.com/ikerlorente11/estanteria" },
            { kind: "download", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/LaEstanteria-Setup.exe" },
            { kind: "toolkit", href: "https://github.com/ikerlorente11/pc-toolkit/releases/latest/download/PCToolkit-Setup.exe" },
        ],
        text: {
            es: {
                title: "La Estantería",
                tagline: "Lector de cómics, manga y libros para Android y Windows: tus archivos, sin conexión y sin cuentas",
                description: "La Estantería, de Iker Lorente: lector de cómics, manga y libros (CBZ, CBR, PDF, EPUB, MOBI, DjVu…) para Android y Windows, con catálogos públicos y bibliotecas propias.",
                intro: [
                    "La Estantería es un lector para cómics, manga y libros que funciona igual en Android y en Windows. Eliges las carpetas donde guardas tus archivos y aparecen ordenados por series, con sus portadas, listos para leer sin conexión y sin crear ninguna cuenta.",
                    "Además se conecta, si quieres, a catálogos públicos de dominio público y a bibliotecas propias (Komga, Kavita, OPDS, WebDAV o un servidor propio), con el progreso y las notas sincronizados. La app Android está en prueba cerrada en Google Play y la de escritorio se instala con PC Toolkit.",
                ],
                features: [
                    "Cómics y manga en CBZ, CBR, CB7, CBT y ZIP; libros en EPUB, MOBI, AZW3, FB2 y TXT; documentos en PDF y DjVu",
                    "Lector de cómics a una o dos páginas o en tira vertical, con sentido manga",
                    "Lector de libros con letra, tamaño, márgenes y tema a elegir, índice, marcadores, notas y subrayados",
                    "Catálogos públicos (Project Gutenberg, Internet Archive y otros) para descargar libros de dominio público",
                    "Bibliotecas propias: Komga, Kavita, OPDS, WebDAV, Suwayomi o el servidor propio, con progreso sincronizado",
                    "Sin anuncios ni analíticas, con bloqueo opcional por huella y copia de seguridad",
                ],
                how: [
                    "El visor es una aplicación Vue con TypeScript compartida por las tres plataformas. Los libros se pintan con foliate-js y los DjVu con un decodificador en Rust compilado a WebAssembly. En Android va dentro de un WebView en una app Expo con un módulo nativo en Kotlin que lee las carpetas, descomprime los archivos y renderiza los PDF.",
                    "La versión de escritorio es una app Tauri (Rust) que hace lo mismo con pdfium y descargas sin conexión. El servidor propio es un servicio en Python con su API. El visor llega por OTA a Android con EAS Update y el escritorio se publica con una release etiquetada que compila el CI.",
                ],
            },
            en: {
                title: "La Estantería",
                tagline: "Comic, manga and book reader for Android and Windows: your files, offline, no accounts",
                description: "La Estantería by Iker Lorente: a comic, manga and book reader (CBZ, CBR, PDF, EPUB, MOBI, DjVu…) for Android and Windows, with public catalogues and your own libraries.",
                intro: [
                    "La Estantería ('The Bookshelf') is a reader for comics, manga and books that works the same on Android and Windows. Pick the folders where you keep your files and they show up grouped by series, with their covers, ready to read offline and without creating any account.",
                    "It can also connect to public-domain catalogues and to your own libraries (Komga, Kavita, OPDS, WebDAV or a self-hosted server), with progress and notes in sync. The Android app is in closed testing on Google Play and the desktop app installs through PC Toolkit.",
                ],
                features: [
                    "Comics and manga in CBZ, CBR, CB7, CBT and ZIP; books in EPUB, MOBI, AZW3, FB2 and TXT; documents in PDF and DjVu",
                    "Comic reader in single page, double page or vertical strip, with manga direction",
                    "Book reader with your choice of font, size, margins and theme, plus table of contents, bookmarks, notes and highlights",
                    "Public catalogues (Project Gutenberg, Internet Archive and more) to download public-domain books",
                    "Your own libraries: Komga, Kavita, OPDS, WebDAV, Suwayomi or the self-hosted server, with progress in sync",
                    "No ads or analytics, optional biometric lock and backups",
                ],
                how: [
                    "The viewer is a Vue and TypeScript app shared by all three platforms. Books are rendered with foliate-js and DjVu files with a Rust decoder compiled to WebAssembly. On Android it runs in a WebView inside an Expo app with a native Kotlin module that reads folders, unpacks archives and renders PDFs.",
                    "The desktop version is a Tauri (Rust) app that does the same with pdfium and offline downloads. The self-hosted server is a Python service with its own API. The viewer reaches Android as an OTA update with EAS Update, and the desktop app ships as a tagged release built by CI.",
                ],
            },
            eu: {
                title: "La Estantería",
                tagline: "Komiki, manga eta liburuen irakurgailua Android eta Windowserako: zure fitxategiak, konexiorik eta konturik gabe",
                description: "La Estantería, Iker Lorenterena: komiki, manga eta liburuen irakurgailua (CBZ, CBR, PDF, EPUB, MOBI, DjVu…) Android eta Windowserako, katalogo publikoekin eta liburutegi propioekin.",
                intro: [
                    "La Estantería komiki, manga eta liburuentzako irakurgailua da, berdin dabilena Androiden eta Windowsen. Zure fitxategiak gordetzen dituzun karpetak aukeratzen dituzu eta serieka ordenatuta agertzen dira, azalekin, konexiorik gabe irakurtzeko prest eta konturik sortu gabe.",
                    "Nahi izanez gero, domeinu publikoko katalogoetara eta liburutegi propioetara ere konektatzen da (Komga, Kavita, OPDS, WebDAV edo zerbitzari propioa), aurrerapena eta oharrak sinkronizatuta. Android aplikazioa Google Playn proba itxian dago eta mahaigainekoa PC Toolkitekin instalatzen da.",
                ],
                features: [
                    "Komikiak eta manga CBZ, CBR, CB7, CBT eta ZIP formatuetan; liburuak EPUB, MOBI, AZW3, FB2 eta TXTn; dokumentuak PDF eta DjVun",
                    "Komiki-irakurgailua orri bakarrean, bi orritan edo zerrenda bertikalean, manga noranzkoarekin",
                    "Liburu-irakurgailua letra, tamaina, marjinak eta gaia aukeratuta, aurkibidea, laster-markak, oharrak eta azpimarrak",
                    "Katalogo publikoak (Project Gutenberg, Internet Archive eta beste batzuk) domeinu publikoko liburuak deskargatzeko",
                    "Liburutegi propioak: Komga, Kavita, OPDS, WebDAV, Suwayomi edo zerbitzari propioa, aurrerapena sinkronizatuta",
                    "Iragarkirik eta analitikarik gabe, aukerako hatz-marka bidezko blokeoarekin eta segurtasun-kopiarekin",
                ],
                how: [
                    "Bisorea Vue eta TypeScripteko aplikazio bat da, hiru plataformek partekatzen dutena. Liburuak foliate-js-ekin marrazten dira eta DjVu fitxategiak WebAssemblyra konpilatutako Rust deskodetzaile batekin. Androiden WebView batean doa, Expo aplikazio baten barruan, karpetak irakurri, artxiboak deskonprimatu eta PDFak errendatzen dituen Kotlin modulu natibo batekin.",
                    "Mahaigaineko bertsioa Tauri (Rust) aplikazio bat da, gauza bera egiten duena pdfium eta konexiorik gabeko deskargekin. Zerbitzari propioa Python zerbitzu bat da bere APIarekin. Bisorea OTA gisa iristen da Androidera EAS Updaterekin, eta mahaigainekoa CIak konpilatzen duen etiketadun release batekin argitaratzen da.",
                ],
            },
        },
    },
    {
        slug: "puntero",
        type: "android",
        closedTest: true,
        category: "UtilitiesApplication",
        logo: "/images/puntero/logo_square_round.webp",
        phone: ["/images/puntero/Home_dark.webp", "/images/puntero/Home_dark.webp"],
        screenshot: "/images/puntero/desktop.webp",
        stack: ["React Native", "Expo", "TypeScript", "Tauri", "Rust", "WebSocket", "NaCl"],
        links: [
            apk("puntero"),
            { kind: "download", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/ElPuntero-Setup.exe" },
            { kind: "toolkit", href: "https://github.com/ikerlorente11/pc-toolkit/releases/latest/download/PCToolkit-Setup.exe" },
            { kind: "github", href: "https://github.com/ikerlorente11/puntero" },
        ],
        text: {
            es: {
                title: "El Puntero",
                tagline: "El ratón y el teclado de tu PC, en el móvil: touchpad con gestos, modo aire y multimedia por la wifi",
                description: "El Puntero, de Iker Lorente: usa el móvil como ratón y teclado de tu PC con Windows. Touchpad con gestos, modo aire con giroscopio, teclado en directo y multimedia, cifrado.",
                intro: [
                    "El Puntero convierte el móvil en el ratón y el teclado del PC con Windows, por la wifi de casa. Toda la pantalla es un touchpad con los gestos de un portátil, con botones de ratón de verdad que se pueden mantener con un dedo mientras otro mueve el puntero, y un touchpad más pequeño acompaña al resto de pestañas.",
                    "En el PC vive una app de escritorio en la bandeja, con su instalador propio o con PC Toolkit, que muestra el QR para emparejar el móvil. Todo viaja cifrado por la red local, sin cuentas ni Internet.",
                ],
                features: [
                    "Touchpad con aceleración, clic, doble clic, arrastrar, desplazamiento con inercia, zoom y gestos de tres y cuatro dedos",
                    "Modo aire: el giroscopio mueve el puntero sujetes el móvil como lo sujetes, como un puntero láser",
                    "Teclado en directo con autocorrector, dictado y emojis, Ctrl/Alt/Win fijos y todas las teclas especiales",
                    "Multimedia y volumen del PC sincronizado, mandos de vídeo y de presentaciones",
                    "Ventanas abiertas, apps instaladas y webs del PC; bloquear, suspender y apagar",
                    "Emparejado con QR o código y mensajes cifrados con una clave por móvil; en tablet, la pestaña y el touchpad lado a lado",
                ],
                how: [
                    "La app Android está hecha con Expo y React Native. Una única superficie táctil reparte cada dedo por zonas (touchpad, tira de desplazamiento y botones) para que haya multitáctil real, y el motor de gestos y el del giroscopio son lógica pura en TypeScript con tests. Las mejoras llegan por OTA con EAS Update.",
                    "La parte del PC es una app Tauri en Rust: un servidor WebSocket que mueve el puntero con SendInput, controla el volumen con Core Audio y lista ventanas y apps. Cada mensaje va en una caja NaCl (XSalsa20-Poly1305), y el CI compila y publica su instalador.",
                ],
            },
            en: {
                title: "El Puntero",
                tagline: "Your PC's mouse and keyboard on your phone: gesture touchpad, air mouse and media over Wi-Fi",
                description: "El Puntero by Iker Lorente: use your phone as the mouse and keyboard of your Windows PC. Gesture touchpad, gyroscope air mouse, live keyboard and media controls, encrypted.",
                intro: [
                    "El Puntero ('The Pointer') turns your phone into the mouse and keyboard of your Windows PC over your home Wi-Fi. The whole screen is a touchpad with laptop gestures, with real mouse buttons you can hold with one finger while another moves the pointer, and a smaller touchpad stays at hand in every other tab.",
                    "On the PC a desktop app lives in the tray, with its own installer or through PC Toolkit, and shows the QR code to pair the phone. Everything travels encrypted over the local network, with no accounts and no Internet.",
                ],
                features: [
                    "Touchpad with acceleration, click, double click, drag, inertial scrolling, zoom and three- and four-finger gestures",
                    "Air mouse: the gyroscope moves the pointer however you hold the phone, like a laser pointer",
                    "Live keyboard with autocorrect, dictation and emoji, sticky Ctrl/Alt/Win and every special key",
                    "Media keys and the PC's volume in sync, video and presentation controls",
                    "The PC's open windows, installed apps and websites; lock, sleep and shut down",
                    "Pairing with a QR or a code and messages encrypted with a per-phone key; on tablets, tab and touchpad side by side",
                ],
                how: [
                    "The Android app is built with Expo and React Native. A single touch surface routes every finger by zone (touchpad, scroll strip and buttons) for true multi-touch, and the gesture and gyroscope engines are pure TypeScript logic with tests. Improvements ship over the air with EAS Update.",
                    "The PC side is a Tauri app in Rust: a WebSocket server that moves the pointer with SendInput, drives the volume through Core Audio and lists windows and apps. Every message is sealed in a NaCl box (XSalsa20-Poly1305), and CI builds and publishes its installer.",
                ],
            },
            eu: {
                title: "El Puntero",
                tagline: "Zure PCaren sagua eta teklatua mugikorrean: keinuzko touchpada, aire modua eta multimedia wifi bidez",
                description: "El Puntero, Iker Lorenterena: erabili mugikorra Windows PCaren sagu eta teklatu gisa. Keinuzko touchpada, giroskopiodun aire modua, zuzeneko teklatua eta multimedia, zifratuta.",
                intro: [
                    "El Puntero-k mugikorra Windows PCaren sagu eta teklatu bihurtzen du, etxeko wifiaren bidez. Pantaila osoa eramangarri baten keinuak dituen touchpad bat da, benetako sagu-botoiekin, hatz batekin sakatuta eduki daitezkeenak beste batek erakuslea mugitzen duen bitartean, eta touchpad txikiago bat dago gainerako fitxa guztietan.",
                    "PCan mahaigaineko aplikazio bat bizi da erretiluan, bere instalatzailearekin edo PC Toolkitekin, eta mugikorra parekatzeko QR kodea erakusten du. Dena zifratuta doa sare lokalean, konturik eta Internetik gabe.",
                ],
                features: [
                    "Touchpada azelerazioarekin, klik, klik bikoitza, arrastatu, inertziadun korritzea, zooma eta hiru eta lau hatzeko keinuak",
                    "Aire modua: giroskopioak erakuslea mugitzen du mugikorra nola heldu arren, laser-erakusle bat bezala",
                    "Zuzeneko teklatua zuzentzaile automatikoarekin, diktaketarekin eta emojiekin, Ctrl/Alt/Win finkoak eta tekla berezi guztiak",
                    "Multimedia eta PCaren bolumena sinkronizatuta, bideo eta aurkezpenetarako aginteak",
                    "PCaren leiho irekiak, aplikazio instalatuak eta webak; blokeatu, eseki eta itzali",
                    "QR edo kode bidezko parekatzea eta mugikor bakoitzeko gakoarekin zifratutako mezuak; tabletan, fitxa eta touchpada elkarren ondoan",
                ],
                how: [
                    "Android aplikazioa Expo eta React Nativerekin egina dago. Ukipen-azalera bakar batek hatz bakoitza eremuka banatzen du (touchpada, korritze-zerrenda eta botoiak) benetako multiukipena izateko, eta keinuen eta giroskopioaren motorrak TypeScripteko logika hutsa dira, testekin. Hobekuntzak OTA bidez iristen dira EAS Updaterekin.",
                    "PCko aldea Rusteko Tauri aplikazio bat da: SendInput-ekin erakuslea mugitzen duen WebSocket zerbitzari bat, bolumena Core Audiorekin kontrolatzen duena eta leihoak eta aplikazioak zerrendatzen dituena. Mezu bakoitza NaCl kutxa batean doa (XSalsa20-Poly1305), eta CIak bere instalatzailea konpilatu eta argitaratzen du.",
                ],
            },
        },
    },
    {
        slug: "reproductor",
        type: "android",
        closedTest: true,
        category: "MultimediaApplication",
        logo: "/images/reproductor/logo_square_round.webp",
        phone: ["/images/reproductor/Home_dark.webp", "/images/reproductor/Home_light.webp"],
        screenshot: "/images/reproductor/desktop.webp",
        gallery: [
            {
                src: "/images/reproductor/mini.webp",
                shape: "wide",
                caption: {
                    es: "La ventana pequeña del escritorio, siempre encima: tarjeta con cola, listas y artistas, o barra mínima",
                    en: "The small desktop window, always on top: a card with queue, playlists and artists, or a minimal bar",
                    eu: "Mahaigaineko leiho txikia, beti gainean: ilara, zerrendak eta artistak dituen txartela, edo barra txikia",
                },
            },
            {
                src: "/images/reproductor/widget.webp",
                shape: "phone",
                caption: {
                    es: "El widget de Android: se adapta al tamaño que le des, con la barra de progreso abajo",
                    en: "The Android widget: it adapts to whatever size you give it, with the progress bar at the bottom",
                    eu: "Androideko widgeta: ematen diozun tamainara egokitzen da, aurrerapen-barra behean duela",
                },
            },
            {
                src: "/images/reproductor/info.webp",
                shape: "phone",
                caption: {
                    es: "La ficha de cada canción: todos sus artistas, disco, ritmo y cuántas veces la has escuchado",
                    en: "Every song's details: all its artists, album, tempo and how many times you've played it",
                    eu: "Abesti bakoitzaren fitxa: artista guztiak, diskoa, erritmoa eta zenbat aldiz entzun duzun",
                },
            },
        ],
        stack: ["Vue", "TypeScript", "Expo", "Kotlin", "Media3", "Tauri", "Rust", "Python"],
        links: [
            apk("reproductor"),
            { kind: "download", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/ElReproductor-Setup.exe" },
            { kind: "toolkit", href: "https://github.com/ikerlorente11/pc-toolkit/releases/latest/download/PCToolkit-Setup.exe" },
            { kind: "github", href: "https://github.com/ikerlorente11/reproductor" },
        ],
        text: {
            es: {
                title: "El Reproductor",
                tagline: "Tu música en el móvil y en el PC: lo que más escuchas a un toque, sin conexión y con widget",
                description: "El Reproductor, de Iker Lorente: reproductor de música para Android y Windows. Tus carpetas, tu nube, Navidrome o Jellyfin, con widget, mini reproductor y letras.",
                intro: [
                    "El Reproductor es mi reproductor de música para Android, Windows y la web de mi nube. Reproduce la música del dispositivo y, conectado a mi servidor, toda la de la nube: la que sube cada uno y la que se baja sola de los artistas que sigue. También junta las bibliotecas de Navidrome, Subsonic o Jellyfin.",
                    "Las tres versiones comparten la misma interfaz, y cada dispositivo es uno más de los tuyos: pasas lo que suena del móvil al PC, ves lo que suena en otro y sigues donde lo dejaste.",
                ],
                features: [
                    "Inicio con lo que más escuchas: las listas y los artistas de estos días, en grande y a un toque",
                    "Widget redimensionable en Android y mini reproductor siempre encima en Windows, también encogido como una barra",
                    "Letras sincronizadas (de un .lrc o de LRCLIB) y la información de cada canción: todos sus artistas, su disco y su discográfica",
                    "Sigue sonando con la pantalla apagada y retoma la canción y el segundo aunque el sistema cierre la app",
                    "Discos y listas guardados en el móvil para escucharlos sin conexión, e historial compartido entre dispositivos",
                    "Tema claro, oscuro o el del sistema; notificación, pantalla de bloqueo y teclas multimedia",
                ],
                how: [
                    "La interfaz es un paquete de Vue y TypeScript que comparten las tres versiones. En Android va en un WebView dentro de una app de Expo, con un módulo nativo en Kotlin que sirve la música del móvil y de la nube, la reproduce con Media3 (ExoPlayer) y pinta el widget; en Windows, una app de Tauri en Rust indexa las carpetas y lee las etiquetas.",
                    "El servidor es un servicio en Python que sigue a los artistas en Deezer y baja sus discos a la nube con Soundlift. La interfaz llega a Android por OTA con EAS Update, y el CI compila y publica el instalador de Windows.",
                ],
            },
            en: {
                title: "El Reproductor",
                tagline: "Your music on your phone and your PC: what you play most at a tap, offline and with a widget",
                description: "El Reproductor by Iker Lorente: a music player for Android and Windows. Your folders, your cloud, Navidrome or Jellyfin, with a widget, a mini player and lyrics.",
                intro: [
                    "El Reproductor ('The Player') is my music player for Android, Windows and the web of my cloud. It plays the music on the device and, connected to my server, all the music in the cloud: what each user uploads and what downloads by itself from the artists they follow. It also brings in Navidrome, Subsonic or Jellyfin libraries.",
                    "The three versions share the same interface, and every device is one more of yours: send what is playing from the phone to the PC, see what plays on another one and pick up where you left off.",
                ],
                features: [
                    "A home screen with what you play most: this week's playlists and artists, big and one tap away",
                    "A resizable widget on Android and an always-on-top mini player on Windows, which also shrinks to a bar",
                    "Synced lyrics (from a .lrc file or LRCLIB) and each song's details: all its artists, its album and its label",
                    "Keeps playing with the screen off and resumes the song and the second even if the system closes the app",
                    "Albums and playlists saved on the phone to listen offline, and a history shared across devices",
                    "Light, dark or system theme; notification, lock screen and media keys",
                ],
                how: [
                    "The interface is a Vue and TypeScript package shared by the three versions. On Android it runs in a WebView inside an Expo app, with a native Kotlin module that serves the phone's and the cloud's music, plays it with Media3 (ExoPlayer) and draws the widget; on Windows, a Tauri app in Rust indexes the folders and reads the tags.",
                    "The server is a Python service that follows artists on Deezer and downloads their albums to the cloud with Soundlift. The interface ships to Android over the air with EAS Update, and CI builds and publishes the Windows installer.",
                ],
            },
            eu: {
                title: "El Reproductor",
                tagline: "Zure musika mugikorrean eta PCan: gehien entzuten duzuna ukitu batera, konexiorik gabe eta widgetarekin",
                description: "El Reproductor, Iker Lorenterena: Android eta Windowserako musika-erreproduzitzailea. Zure karpetak, zure hodeia, Navidrome edo Jellyfin, widgetarekin, mini erreproduzitzailearekin eta letrekin.",
                intro: [
                    "El Reproductor Android, Windows eta nire hodeiko webgunerako musika-erreproduzitzailea da. Gailuko musika erreproduzitzen du eta, nire zerbitzarira konektatuta, hodeiko musika guztia: bakoitzak igotzen duena eta jarraitzen dituen artistena bere kabuz jaisten dena. Navidrome, Subsonic edo Jellyfin liburutegiak ere biltzen ditu.",
                    "Hiru bertsioek interfaze bera dute, eta gailu bakoitza zureetako bat gehiago da: mugikorrean jotzen ari dena PCra pasatzen duzu, beste batean jotzen ari dena ikusten duzu eta utzi zenuen tokitik jarraitzen duzu.",
                ],
                features: [
                    "Hasiera gehien entzuten duzunarekin: egun hauetako zerrendak eta artistak, handi eta ukitu batera",
                    "Tamainaz alda daitekeen widgeta Androiden eta beti gainean dagoen mini erreproduzitzailea Windowsen, barra gisa ere txikitu daitekeena",
                    "Letra sinkronizatuak (.lrc fitxategi batetik edo LRCLIBetik) eta abesti bakoitzaren informazioa: bere artista guztiak, bere diskoa eta bere diskoetxea",
                    "Pantaila itzalita jotzen jarraitzen du eta abestia eta segundoa berreskuratzen ditu sistemak aplikazioa ixten badu ere",
                    "Mugikorrean gordetako diskoak eta zerrendak konexiorik gabe entzuteko, eta gailuen artean partekatutako historia",
                    "Gai argia, iluna edo sistemarena; jakinarazpena, blokeo-pantaila eta multimedia-teklak",
                ],
                how: [
                    "Interfazea hiru bertsioek partekatzen duten Vue eta TypeScripteko pakete bat da. Androiden WebView batean doa, Expo aplikazio baten barruan, Kotlineko modulu natibo batekin: mugikorreko eta hodeiko musika zerbitzatzen du, Media3rekin (ExoPlayer) erreproduzitzen du eta widgeta marrazten du; Windowsen, Rusteko Tauri aplikazio batek karpetak indexatzen ditu eta etiketak irakurtzen ditu.",
                    "Zerbitzaria Pythoneko zerbitzu bat da, artistak Deezerren jarraitzen dituena eta haien diskoak hodeira jaisten dituena Soundliftekin. Interfazea OTA bidez iristen da Androidera EAS Updaterekin, eta CIak Windowseko instalatzailea konpilatu eta argitaratzen du.",
                ],
            },
        },
    },
    {
        slug: "soundlift",
        type: "web",
        category: "MultimediaApplication",
        logo: "/images/soundlift/logo.svg",
        screenshot: "/images/soundlift/screenshot.webp",
        stack: ["Python", "API REST", "SSE", "SQLite", "WebDAV", "Docker"],
        links: [
            { kind: "web", href: "https://soundlift.pistation.dev" },
        ],
        text: {
            es: {
                title: "Soundlift",
                tagline: "Descarga de playlists a la mejor calidad disponible, con cada pista puntuada y verificada",
                description: "Soundlift, de Iker Lorente: descarga playlists a la mejor calidad disponible, puntuando y verificando cada pista. Web, API REST con eventos en tiempo real y Docker.",
                intro: [
                    "Soundlift convierte una playlist en una biblioteca de música local, cuidando la calidad. Para cada canción prueba varias fuentes en orden de calidad, empezando por las sin pérdida, y descarta directos, versiones, remixes y grabaciones con ruido.",
                    "Cada candidata se puntúa y se verifica antes de guardarse. Las dudosas quedan marcadas para revisarlas a mano desde la web, viendo las alternativas.",
                ],
                features: [
                    "Acepta enlaces de Spotify, YouTube / YouTube Music, Deezer, Apple Music y SoundCloud, o una búsqueda por artista y título",
                    "Puntuación y verificación de cada pista, con nivel de confianza y revisión de las dudosas",
                    "Organización de la lista por carpeta plana, orden de la playlist, álbum o artista, con su .m3u8",
                    "Trabajos duraderos: cerrar el navegador no para la descarga y un reinicio retoma donde se quedó",
                    "Entrega por ZIP, a una carpeta montada o por WebDAV a OpenCloud, ownCloud o Nextcloud",
                    "Modo multiusuario sobre OpenCloud, con un widget de música integrado en su web",
                ],
                how: [
                    "El núcleo está en Python y se ejecuta en Docker, con una CLI y una interfaz web sobre una API REST documentada con OpenAPI. El progreso de cada trabajo se emite en tiempo real por Server-Sent Events y cada evento se registra en SQLite, de modo que el resultado se puede consultar aunque el proceso se haya reiniciado.",
                    "En modo multiusuario delega la identidad en OpenCloud: no guarda contraseñas ni sesiones, aísla trabajos y colecciones por usuario y sube cada pista terminada al espacio personal del usuario con un token cifrado.",
                ],
            },
            en: {
                title: "Soundlift",
                tagline: "Playlist downloads at the best available quality, with every track scored and verified",
                description: "Soundlift by Iker Lorente: downloads playlists at the best available quality, scoring and verifying every track. Web UI, REST API with live events, Docker.",
                intro: [
                    "Soundlift turns a playlist into a local music library while caring about quality. For every song it tries several sources in order of quality, lossless first, and skips live recordings, covers, remixes and noisy rips.",
                    "Every candidate is scored and verified before it is saved. Doubtful ones are flagged for manual review in the web UI, with the alternatives side by side.",
                ],
                features: [
                    "Accepts Spotify, YouTube / YouTube Music, Deezer, Apple Music and SoundCloud links, or an artist and title search",
                    "Scoring and verification for every track, with a confidence level and review of doubtful ones",
                    "List layout as a flat folder, playlist order, album or artist, with its .m3u8",
                    "Durable jobs: closing the browser never stops a download and a restart resumes where it left off",
                    "Delivery as a ZIP, to a mounted folder or over WebDAV to OpenCloud, ownCloud or Nextcloud",
                    "Multi-user mode on top of OpenCloud, with a music widget built into its web UI",
                ],
                how: [
                    "The core is written in Python and runs in Docker, with a CLI and a web UI on top of a REST API documented with OpenAPI. Job progress is streamed live over Server-Sent Events and every event is journaled in SQLite, so the outcome can be read even after the process restarts.",
                    "In multi-user mode it delegates identity to OpenCloud: it stores no passwords or sessions, scopes jobs and collections per user and uploads every finished track to the user's personal space with an encrypted token.",
                ],
            },
            eu: {
                title: "Soundlift",
                tagline: "Playlistak eskuragarri dagoen kalitate onenean deskargatzea, pista bakoitza puntuatu eta egiaztatuta",
                description: "Soundlift, Iker Lorenterena: playlistak kalitate onenean deskargatzen ditu, pista bakoitza puntuatu eta egiaztatuz. Weba, API REST denbora errealeko gertaerekin, Docker.",
                intro: [
                    "Soundliftek playlist bat musika-liburutegi lokal bihurtzen du, kalitatea zainduz. Abesti bakoitzerako hainbat iturri probatzen ditu kalitatearen arabera, galerarik gabekoetatik hasita, eta zuzenekoak, bertsioak, remixak eta zarata duten grabazioak baztertzen ditu.",
                    "Hautagai bakoitza puntuatu eta egiaztatu egiten da gorde aurretik. Zalantzazkoak markatuta geratzen dira webetik eskuz berrikusteko, aukerak ondoan ikusiz.",
                ],
                features: [
                    "Spotify, YouTube / YouTube Music, Deezer, Apple Music eta SoundCloud estekak onartzen ditu, edo artista eta izenburuaren bidezko bilaketa",
                    "Pista bakoitzaren puntuazioa eta egiaztapena, konfiantza-mailarekin eta zalantzazkoen berrikuspenarekin",
                    "Zerrendaren antolaketa: karpeta laua, playlistaren ordena, albuma edo artista, bere .m3u8-arekin",
                    "Lan iraunkorrak: nabigatzailea ixteak ez du deskarga gelditzen eta berrabiarazteak utzitako lekutik jarraitzen du",
                    "Entrega ZIP bidez, muntatutako karpeta batera edo WebDAV bidez OpenCloud, ownCloud edo Nextcloudera",
                    "Erabiltzaile anitzeko modua OpenCloud gainean, bere webean integratutako musika-widget batekin",
                ],
                how: [
                    "Muina Pythonen idatzita dago eta Dockerren exekutatzen da, CLI batekin eta OpenAPIrekin dokumentatutako API REST baten gaineko web-interfaze batekin. Lan bakoitzaren aurrerapena denbora errealean igortzen da Server-Sent Events bidez eta gertaera bakoitza SQLiten erregistratzen da, prozesua berrabiarazi ondoren ere emaitza kontsulta dadin.",
                    "Erabiltzaile anitzeko moduan identitatea OpenCloudi eskuordetzen dio: ez du pasahitzik ez saiorik gordetzen, lanak eta bildumak erabiltzaileka bereizten ditu eta amaitutako pista bakoitza erabiltzailearen espazio pertsonalera igotzen du token zifratu batekin.",
                ],
            },
        },
    },
    {
        slug: "blindbox",
        type: "web",
        category: "MultimediaApplication",
        logo: "/images/blindbox/logo.svg",
        screenshot: "/images/blindbox/screenshot.webp",
        stack: ["Python", "FastAPI", "SQLite", "JavaScript", "OAuth 2.0", "Docker"],
        links: [
            { kind: "web", href: "https://blindbox.pistation.dev" },
        ],
        text: {
            es: {
                title: "Blindbox",
                tagline: "Salas compartidas para reunir las fotos y vídeos de todos y descubrirlos juntos al final",
                description: "Blindbox, de Iker Lorente: web para reunir en una sala privada las fotos y vídeos de una boda, un viaje o una fiesta, que nadie ve hasta que el creador abre la caja. FastAPI y Docker.",
                intro: [
                    "Blindbox reúne en una sala privada las fotos y los vídeos que hace cada invitado en una boda, un viaje o una fiesta. Cada uno sube lo suyo desde el navegador, sin instalar nada y sin cuenta, y nadie ve el contenido de los demás hasta que el creador decide abrir la caja.",
                    "Mientras la sala está cerrada solo se publican contadores agregados; al abrirla, todos pueden verlo en un visualizador a pantalla completa o descargarlo en un ZIP.",
                ],
                features: [
                    "Salas con un código de acceso para invitados y otro de creador, sin necesidad de cuenta",
                    "Subida de fotos y vídeos de hasta 1 GB por archivo, con vista previa, renombrado y reemplazo de lo propio",
                    "Contenido oculto hasta que el creador abre el visualizador, y se puede volver a cerrar",
                    "Visualizador a pantalla completa con gestos, zoom, tira de miniaturas y presentación automática",
                    "Descarga de toda la sala en un ZIP y presentación filtrando por fotos o vídeos",
                    "Cuentas opcionales (usuario y contraseña o Google) para tener las salas en todos los dispositivos",
                ],
                how: [
                    "El backend es Python con FastAPI y sirve también la interfaz, escrita en JavaScript sin framework. Los datos y archivos viven en SQLite y en un volumen de Docker; las contraseñas se guardan con scrypt y las sesiones van en una cookie HttpOnly. El acceso con Google usa OAuth 2.0 y solo aparece si está configurado.",
                    "Los códigos de sala funcionan como credenciales de portador y cada subida lleva una clave de gestión aleatoria guardada en el navegador que la hizo. Se despliega con Docker Compose en PiStation detrás de un túnel de Cloudflare.",
                ],
            },
            en: {
                title: "Blindbox",
                tagline: "Shared rooms to gather everyone's photos and videos and reveal them together at the end",
                description: "Blindbox by Iker Lorente: a web app to gather the photos and videos of a wedding, trip or party in a private room nobody sees until its creator opens the box. FastAPI and Docker.",
                intro: [
                    "Blindbox gathers the photos and videos every guest takes at a wedding, a trip or a party in one private room. Everyone uploads their own from the browser, with nothing to install and no account, and nobody sees anyone else's content until the creator decides to open the box.",
                    "While the room is closed only aggregated counters are shown; once it is open, everyone can browse it in a full-screen viewer or download it as a ZIP.",
                ],
                features: [
                    "Rooms with an access code for guests and a creator code, no account needed",
                    "Photo and video uploads of up to 1 GB per file, with preview, renaming and replacing your own uploads",
                    "Content hidden until the creator opens the viewer, and it can be closed again",
                    "Full-screen viewer with gestures, zoom, thumbnail strip and automatic slideshow",
                    "Download the whole room as a ZIP and present it filtered by photos or videos",
                    "Optional accounts (username and password or Google) to keep rooms on every device",
                ],
                how: [
                    "The backend is Python with FastAPI, which also serves the interface, written in framework-free JavaScript. Data and files live in SQLite and a Docker volume; passwords are stored with scrypt and sessions travel in an HttpOnly cookie. Google sign-in uses OAuth 2.0 and only appears when configured.",
                    "Room codes work as bearer credentials and every upload carries a random management key stored in the browser that made it. It is deployed with Docker Compose on PiStation behind a Cloudflare tunnel.",
                ],
            },
            eu: {
                title: "Blindbox",
                tagline: "Gela partekatuak denon argazkiak eta bideoak biltzeko eta amaieran elkarrekin ezagutzeko",
                description: "Blindbox, Iker Lorenterena: ezkontza, bidaia edo festa bateko argazkiak eta bideoak gela pribatu batean biltzeko weba; inork ez ditu ikusten sortzaileak kutxa ireki arte. FastAPI eta Docker.",
                intro: [
                    "Blindboxek gonbidatu bakoitzak ezkontza, bidaia edo festa batean ateratzen dituen argazkiak eta bideoak gela pribatu batean biltzen ditu. Bakoitzak berea igotzen du nabigatzailetik, ezer instalatu gabe eta konturik gabe, eta inork ez du besteen edukia ikusten sortzaileak kutxa irekitzea erabaki arte.",
                    "Gela itxita dagoen bitartean kontagailu bateratuak baino ez dira argitaratzen; ireki ondoren, denek ikus dezakete pantaila osoko ikustaile batean edo ZIP batean deskargatu.",
                ],
                features: [
                    "Gelak gonbidatuentzako sarbide-kode batekin eta sortzailearen beste batekin, konturik behar gabe",
                    "Argazki eta bideoen igoera fitxategiko 1 GBra arte, aurrebista, izena aldatzea eta norberarena ordezkatzea",
                    "Edukia ezkutatuta sortzaileak ikustailea ireki arte, eta berriro itxi daiteke",
                    "Pantaila osoko ikustailea keinuekin, zoomarekin, miniaturen zerrendarekin eta aurkezpen automatikoarekin",
                    "Gela osoa ZIP batean deskargatzea eta argazki edo bideoen arabera iragazitako aurkezpena",
                    "Aukerako kontuak (erabiltzailea eta pasahitza edo Google) gelak gailu guztietan izateko",
                ],
                how: [
                    "Backenda Python eta FastAPI da, eta interfazea ere zerbitzatzen du, frameworkik gabeko JavaScriptean idatzia. Datuak eta fitxategiak SQLiten eta Docker bolumen batean daude; pasahitzak scrypt-ekin gordetzen dira eta saioak HttpOnly cookie batean doaz. Googlerekin sartzeak OAuth 2.0 erabiltzen du eta konfiguratuta badago bakarrik agertzen da.",
                    "Gela-kodeek bearer kredentzial gisa funtzionatzen dute eta igoera bakoitzak egin zuen nabigatzailean gordetako ausazko kudeaketa-gako bat darama. Docker Composerekin hedatzen da PiStationen, Cloudflare tunel baten atzean.",
                ],
            },
        },
    },
    {
        slug: "pctoolkit",
        type: "desktop",
        category: "UtilitiesApplication",
        logo: "/images/pctoolkit/logo.webp",
        screenshot: "/images/pctoolkit/screenshot.webp",
        stack: ["PowerShell", "WPF", "XAML", "C#", "Win32 API", "GitHub Actions"],
        links: [
            { kind: "download", href: "https://github.com/ikerlorente11/pc-toolkit/releases/latest/download/PCToolkit-Setup.exe" },
            { kind: "github", href: "https://github.com/ikerlorente11/pc-toolkit" },
        ],
        text: {
            es: {
                title: "PC Toolkit",
                tagline: "Utilidades para Windows con un solo instalador y un gestor en la bandeja del sistema",
                description: "PC Toolkit, de Iker Lorente: utilidades para Windows (audio, barra de tareas, buscador, traductor, juegos…) con un instalador y un gestor en la bandeja al estilo PowerToys. PowerShell y WPF.",
                intro: [
                    "PC Toolkit es mi colección de pequeñas utilidades para Windows con un solo instalador y un gestor en la bandeja del sistema, al estilo de PowerToys, para activarlas, configurarlas, instalarlas o quitarlas.",
                    "Funciona en Windows 10 y 11 sin permisos de administrador y sin instalar nada aparte de PowerShell, que ya viene con Windows. Desde él también se instalan y actualizan las versiones de escritorio de La Estantería, El Puntero, El Reproductor y El Archivador, y también Partidas.",
                ],
                features: [
                    "Audio AutoSwitch: cambia la salida de audio al conectar auriculares y vuelve a la anterior al desconectarlos",
                    "Barra de tareas: perfiles de posición, ocultación y tamaño, con uno propio para Escritorio remoto",
                    "Buscador de archivos al instante con Everything y traductor de textos con un atajo de teclado",
                    "Juegos: quita el HDR y pone en ventana sin bordes cada juego, y un modo de arranque sin hipervisor para emuladores",
                    "LocalSend integrado en el menú Enviar a, sonidos de teclado y de conexión de dispositivos",
                    "Actualizaciones automáticas por herramienta y un instalador que siempre descarga la última versión",
                ],
                how: [
                    "Está escrito en PowerShell, con la interfaz del gestor en WPF/XAML (panel redondeado con fondo de cristal y el color de acento de Windows) y tipos en C# compilados al vuelo para llamar a la API de Win32: atajos globales, ventanas sin activar y audio.",
                    "Cada herramienta es una carpeta con su manifiesto, sus scripts de instalación y de ajustes, y lo que muestra en su tarjeta. El instalador es un pequeño ejecutable en C# y el CI de GitHub Actions publica las releases.",
                ],
            },
            en: {
                title: "PC Toolkit",
                tagline: "Windows utilities with one installer and a manager in the system tray",
                description: "PC Toolkit by Iker Lorente: Windows utilities (audio, taskbar, file search, translator, games…) with one installer and a PowerToys-style tray manager. PowerShell and WPF.",
                intro: [
                    "PC Toolkit is my collection of small Windows utilities with a single installer and a manager in the system tray, PowerToys-style, to turn them on, configure, install or remove them.",
                    "It runs on Windows 10 and 11 with no admin rights and nothing to install besides PowerShell, which ships with Windows. It also installs and updates the desktop versions of La Estantería, El Puntero, El Reproductor and El Archivador, as well as Partidas.",
                ],
                features: [
                    "Audio AutoSwitch: switches the audio output when headphones connect and goes back when they disconnect",
                    "Taskbar: position, auto-hide and size profiles, with a separate one for Remote Desktop",
                    "Instant file search with Everything and a text translator, each behind a keyboard shortcut",
                    "Games: turns HDR off and runs each game borderless, plus a hypervisor-free boot mode for emulators",
                    "LocalSend in the Send to menu, keyboard sounds and device connection sounds",
                    "Per-tool automatic updates and an installer that always downloads the latest version",
                ],
                how: [
                    "It is written in PowerShell, with the manager UI in WPF/XAML (a rounded glass panel using the Windows accent colour) and C# types compiled on the fly to call the Win32 API: global hotkeys, non-activating windows and audio.",
                    "Each tool is a folder with its manifest, install and settings scripts, and what it shows on its card. The installer is a small C# executable and GitHub Actions CI publishes the releases.",
                ],
            },
            eu: {
                title: "PC Toolkit",
                tagline: "Windowserako utilitateak, instalatzaile bakarrarekin eta sistema-erretiluko kudeatzaile batekin",
                description: "PC Toolkit, Iker Lorenterena: Windowserako utilitateak (audioa, ataza-barra, bilatzailea, itzultzailea, jokoak…) instalatzaile batekin eta PowerToys estiloko erretiluko kudeatzailearekin. PowerShell eta WPF.",
                intro: [
                    "PC Toolkit Windowserako utilitate txikien nire bilduma da, instalatzaile bakarrarekin eta sistema-erretiluko kudeatzaile batekin, PowerToysen estiloan, horiek aktibatu, konfiguratu, instalatu edo kentzeko.",
                    "Windows 10 eta 11n dabil, administratzaile-baimenik gabe eta PowerShell ez den beste ezer instalatu gabe. La Estantería, El Puntero, El Reproductor eta El Archivadorren mahaigaineko bertsioak eta Partidas ere hortik instalatu eta eguneratzen dira.",
                ],
                features: [
                    "Audio AutoSwitch: entzungailuak konektatzean audio-irteera aldatzen du eta deskonektatzean aurrekora itzultzen da",
                    "Ataza-barra: posizio, ezkutatze eta tamaina profilak, Urruneko mahaigainerako bereziki bat",
                    "Fitxategien berehalako bilatzailea Everythingekin eta testu-itzultzailea, bakoitza lasterbide batekin",
                    "Jokoak: HDRa kentzen du eta joko bakoitza ertzik gabeko leihoan jartzen du, eta hipervisorerik gabeko abio-modua emuladoreentzat",
                    "LocalSend Bidali menuan, teklatuaren soinuak eta gailuak konektatzeko soinuak",
                    "Tresna bakoitzeko eguneratze automatikoak eta beti azken bertsioa deskargatzen duen instalatzailea",
                ],
                how: [
                    "PowerShellen idatzita dago, kudeatzailearen interfazea WPF/XAMLen (kristal-hondoko panel biribildua Windowsen azentu-kolorearekin) eta hegan konpilatutako C# motekin Win32 APIari deitzeko: lasterbide globalak, aktibatzen ez diren leihoak eta audioa.",
                    "Tresna bakoitza karpeta bat da bere manifestuarekin, instalazio- eta ezarpen-scriptekin eta bere txartelean erakusten duenarekin. Instalatzailea C#-eko exekutagarri txiki bat da eta GitHub Actions CIak argitaratzen ditu releaseak.",
                ],
            },
        },
    },
    {
        slug: "archivador",
        type: "desktop",
        category: "UtilitiesApplication",
        logo: "/images/archivador/logo_square_round.webp",
        phone: ["/images/archivador/Home_dark.webp", "/images/archivador/Home_dark.webp"],
        gallery: [
            {
                src: "/images/archivador/tablet.webp",
                shape: "wide",
                caption: {
                    es: "La app de Android en una tableta: tu espacio personal y los que compartes, con sus carpetas",
                    en: "The Android app on a tablet: your personal space and the ones you share, with their folders",
                    eu: "Android aplikazioa tableta batean: zure espazio pertsonala eta partekatzen dituzunak, beren karpetekin",
                },
            },
            {
                src: "/images/archivador/sync.webp",
                shape: "phone",
                caption: {
                    es: "Carpetas del móvil sincronizadas con la nube: en los dos sentidos, solo subir o solo bajar",
                    en: "Phone folders synced with the cloud: both ways, upload only or download only",
                    eu: "Mugikorreko karpetak hodeiarekin sinkronizatuta: bi noranzkoetan, igo soilik edo jaitsi soilik",
                },
            },
            {
                src: "/images/archivador/camera.webp",
                shape: "phone",
                caption: {
                    es: "Las fotos y vídeos de la cámara suben solos, por año y mes, solo con Wi-Fi o solo cargando si quieres",
                    en: "Camera photos and videos upload by themselves, by year and month, on Wi-Fi only or while charging if you like",
                    eu: "Kamerako argazkiak eta bideoak bere kabuz igotzen dira, urteka eta hilabeteka, nahi izanez gero wifiarekin edo kargatzen ari denean soilik",
                },
            },
        ],
        stack: ["OpenCloud", "Docker Compose", "Vue", "TypeScript", "Tauri", "Rust", "Expo", "Kotlin", "WebDAV", "TUS", "FastAPI", "Apache Tika"],
        links: [
            { kind: "download", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/ElArchivador-Setup.exe" },
            { kind: "linux", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/ElArchivador.AppImage" },
            { kind: "toolkit", href: "https://github.com/ikerlorente11/pc-toolkit/releases/latest/download/PCToolkit-Setup.exe" },
        ],
        text: {
            es: {
                title: "El Archivador",
                tagline: "Mi nube familiar en casa, con su web, una app de escritorio al estilo de MEGA y una app para Android",
                description: "El Archivador, de Iker Lorente: nube familiar autoalojada sobre OpenCloud, con web propia, app de escritorio para Windows y Linux que sincroniza carpetas y app para Android.",
                intro: [
                    "El Archivador es el drive familiar que alojo en casa: una nube sobre OpenCloud en una Raspberry Pi, con nombre, aspecto y herramientas propias. Cada uno tiene su espacio personal, compartimos espacios en familia y se entra desde dentro y fuera de casa por un túnel de Cloudflare.",
                    "A la web la acompañan una app de escritorio como la de MEGA, para Windows (sola o con PC Toolkit) y para Linux, también en la Steam Deck, y una app para Android que llegará pronto a Google Play. Las tres usan la misma cuenta y los mismos iconos de carpeta.",
                ],
                features: [
                    "Web con aspecto propio: nombre, logo, pantalla de entrada y tres temas (Fresco, Noche y Archivo), toda en castellano",
                    "Herramientas dentro de la nube: Crear PDF, Digitalizar (fotos de páginas a PDF con texto buscable), La Estantería y El Reproductor",
                    "Búsqueda dentro de los documentos (PDF, Word…) e iconos de carpeta que se ven igual en la web, el escritorio y el móvil",
                    "Escritorio: sube y baja rápido, arrastrando o con «Enviar a», con una cola que reanuda lo que se cortó y un panel en la bandeja",
                    "Carpetas sincronizadas entre el PC o el móvil y la nube: en los dos sentidos, solo subir o solo bajar, guardando las dos versiones si hay conflicto",
                    "Android: las fotos y vídeos de la cámara suben solos, se comparte desde cualquier app y se guardan archivos para tenerlos sin conexión",
                    "Enlaces públicos con contraseña y, en las apps, una contraseña de aplicación revocable en lugar de la tuya; en casa, van por la red local",
                ],
                how: [
                    "El servidor es OpenCloud en Docker Compose sobre una Raspberry Pi, con los archivos guardados tal cual en un NVMe, Apache Tika para buscar dentro de los documentos y un nginx que evita que el tráfico interno dé la vuelta por el túnel. Las extensiones de la web están hechas en Vue y TypeScript, y Digitalizar tiene su propio servicio en FastAPI con OCRmyPDF.",
                    "La app de escritorio es Tauri 2 (Rust) con Vue y un motor de sincronización propio en Rust; habla WebDAV con la nube y sube en trozos reanudables con TUS. La de Android es una app de Expo con un WebView que enseña la interfaz en Vue, servida por un núcleo en Kotlin que lleva ese mismo motor portado, WorkManager para el segundo plano y un servicio en primer plano para las transferencias. El CI de PC Toolkit compila y publica el instalador de Windows y el AppImage de Linux, donde un servicio de systemd sigue sincronizando con la ventana cerrada.",
                ],
            },
            en: {
                title: "El Archivador",
                tagline: "My family cloud at home, with its website, a MEGA-style desktop app and an Android app",
                description: "El Archivador by Iker Lorente: a self-hosted family cloud on OpenCloud, with its own web UI, a Windows and Linux desktop app that syncs folders and an Android app.",
                intro: [
                    "El Archivador ('The Filing Cabinet') is the family drive I host at home: a cloud on OpenCloud running on a Raspberry Pi, with its own name, look and tools. Everyone has a personal space, we share spaces as a family, and it is reachable from inside and outside the house through a Cloudflare tunnel.",
                    "Alongside the website there is a desktop app like MEGA's, for Windows (on its own or through PC Toolkit) and for Linux, Steam Deck included, and an Android app coming soon to Google Play. All three use the same account and the same folder icons.",
                ],
                features: [
                    "A web UI with its own look: name, logo, sign-in page and three themes (Fresco, Noche and Archivo), fully in Spanish",
                    "Tools inside the cloud: Create PDF, Digitise (photos of pages into PDFs with searchable text), La Estantería and El Reproductor",
                    "Search inside documents (PDF, Word…) and folder icons that look the same on the web, the desktop and the phone",
                    "Desktop: fast uploads and downloads, by dragging or with 'Send to', with a queue that resumes what was cut off and a panel in the tray",
                    "Folders synced between the PC or the phone and the cloud: both ways, upload only or download only, keeping both versions on a conflict",
                    "Android: camera photos and videos upload by themselves, sharing from any app and files kept for offline use",
                    "Password-protected public links and, in the apps, a revocable app password instead of yours; at home, they go over the local network",
                ],
                how: [
                    "The server is OpenCloud on Docker Compose on a Raspberry Pi, with files stored as they are on an NVMe drive, Apache Tika to search inside documents and an nginx that keeps internal traffic from looping through the tunnel. The web extensions are built with Vue and TypeScript, and Digitise has its own FastAPI service with OCRmyPDF.",
                    "The desktop app is Tauri 2 (Rust) with Vue and a sync engine of my own in Rust; it talks WebDAV to the cloud and uploads in resumable chunks with TUS. The Android one is an Expo app with a WebView showing the Vue interface, served by a Kotlin core that carries the same engine ported over, WorkManager for background work and a foreground service for transfers. PC Toolkit's CI builds and publishes the Windows installer and the Linux AppImage, where a systemd service keeps syncing with the window closed.",
                ],
            },
            eu: {
                title: "El Archivador",
                tagline: "Nire familiaren hodeia etxean, bere webgunearekin, MEGA estiloko mahaigaineko aplikazio batekin eta Android aplikazio batekin",
                description: "El Archivador, Iker Lorenterena: OpenCloud gaineko familia-hodei autoostatatua, web propioarekin, karpetak sinkronizatzen dituen Windows eta Linuxerako mahaigaineko aplikazioarekin eta Android aplikazioarekin.",
                intro: [
                    "El Archivador etxean ostatatzen dudan familiaren drivea da: OpenCloud gaineko hodei bat Raspberry Pi batean, izen, itxura eta tresna propioekin. Bakoitzak bere espazio pertsonala du, familian espazioak partekatzen ditugu eta etxe barrutik zein kanpotik sartzen da Cloudflare tunel baten bidez.",
                    "Webarekin batera, mahaigaineko aplikazio bat dago, MEGArena bezalakoa, Windowserako (bakarrik edo PC Toolkitekin) eta Linuxerako, Steam Deckean ere bai, eta laster Google Playra iritsiko den Android aplikazio bat. Hirurek kontu bera eta karpeta-ikono berberak erabiltzen dituzte.",
                ],
                features: [
                    "Itxura propioko weba: izena, logoa, sarrera-pantaila eta hiru gai (Fresco, Noche eta Archivo), osorik gaztelaniaz",
                    "Tresnak hodeiaren barruan: Crear PDF, Digitalizar (orrien argazkiak testu bilagarria duten PDF bihurtzen ditu), La Estantería eta El Reproductor",
                    "Dokumentuen barruko bilaketa (PDF, Word…) eta karpeta-ikonoak, berdin ikusten direnak webean, mahaigainean eta mugikorrean",
                    "Mahaigaina: igoera eta jaitsiera azkarrak, arrastatuz edo «Bidali» menutik, etendakoa berreskuratzen duen ilara batekin eta erretiluko panel batekin",
                    "Karpetak PCaren edo mugikorraren eta hodeiaren artean sinkronizatuta: bi noranzkoetan, igo soilik edo jaitsi soilik, gatazka badago bi bertsioak gordez",
                    "Android: kamerako argazkiak eta bideoak bere kabuz igotzen dira, edozein aplikaziotatik partekatzen da eta fitxategiak konexiorik gabe izateko gordetzen dira",
                    "Pasahitzdun esteka publikoak eta, aplikazioetan, zurea ez den aplikazio-pasahitz ezeztagarri bat; etxean, sare lokaletik doaz",
                ],
                how: [
                    "Zerbitzaria OpenCloud da, Docker Composerekin Raspberry Pi batean, fitxategiak dauden bezala NVMe batean gordeta, Apache Tika dokumentuen barruan bilatzeko eta barneko trafikoak tuneletik bira eman ez dezan nginx bat. Webaren luzapenak Vue eta TypeScriptekin eginda daude, eta Digitalizar-ek bere FastAPI zerbitzua du OCRmyPDFrekin.",
                    "Mahaigaineko aplikazioa Tauri 2 (Rust) da Vuerekin eta Rusteko sinkronizazio-motor propio batekin; hodeiarekin WebDAV bidez hitz egiten du eta TUSekin zati berreskuragarritan igotzen du. Androidekoa Expo aplikazio bat da, Vueko interfazea erakusten duen WebView batekin, motor bera ekarrita duen Kotlineko nukleo batek zerbitzatua, WorkManager bigarren planorako eta lehen planoko zerbitzu bat transferentzietarako. PC Toolkiten CIak Windowseko instalatzailea konpilatu eta argitaratzen du.",
                ],
            },
        },
    },
    {
        slug: "partidas",
        type: "desktop",
        category: "UtilitiesApplication",
        logo: "/images/partidas/logo_square_round.webp",
        screenshot: "/images/partidas/desktop.webp",
        gallery: [
            {
                src: "/images/partidas/timeline.webp",
                shape: "wide",
                caption: {
                    es: "La línea de tiempo de un juego: puntos con nombre, etiquetas y nota, y una rama por cada final",
                    en: "The timeline of a game: points with a name, tags and a note, and a branch for each ending",
                    eu: "Joko baten denbora-lerroa: izena, etiketak eta oharra dituzten puntuak, eta adar bat amaiera bakoitzeko",
                },
            },
        ],
        stack: ["Tauri", "Rust", "Vue", "TypeScript", "PowerShell", "C#", "Ludusavi", "GitHub Actions"],
        links: [
            { kind: "download", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/Partidas-Setup.exe" },
            { kind: "linux", href: "https://github.com/ikerlorente11/pc-toolkit/releases/download/descargas/Partidas.AppImage" },
            { kind: "toolkit", href: "https://github.com/ikerlorente11/pc-toolkit/releases/latest/download/PCToolkit-Setup.exe" },
            { kind: "github", href: "https://github.com/ikerlorente11/pc-toolkit/tree/main/tools/saves" },
        ],
        text: {
            es: {
                title: "Partidas",
                tagline: "El historial de las partidas guardadas de tus juegos, con ramas como en Git",
                description: "Partidas, de Iker Lorente: app para Windows y Linux que guarda el historial de las partidas de Steam, Epic, otras tiendas y emuladores, y te deja volver a cualquier punto o abrir ramas.",
                intro: [
                    "Partidas busca las partidas guardadas de los juegos del PC o de la Steam Deck, sean de Steam, de Epic, de otras tiendas o de emuladores, y las va copiando con historial. Si una se estropea, o quieres repetir un tramo, vuelves al punto que elijas.",
                    "Cada juego tiene una línea de tiempo dibujada como en Git: los puntos llevan nombre, etiquetas y notas, y desde cualquiera se puede abrir una rama para probar otra decisión sin perder la partida principal.",
                ],
                features: [
                    "Biblioteca por plataforma, con carátulas, buscador y filtro por etiquetas",
                    "Copias automáticas: cuando cambian las partidas de un juego y llevan un rato quietas, guarda una versión nueva",
                    "Volver a cualquier punto: antes guarda cómo está todo ahora y no deja hacerlo con el emulador o el juego de Steam abierto",
                    "Ramas para otro final u otra forma de jugar, y cambio de una a otra con un clic",
                    "Nombres, notas y etiquetas (Historia terminada, 100 %, Antes del jefe… o las tuyas); lo que lleva alguno no se borra nunca",
                    "Más de veinte emuladores, de PCSX2 y Dolphin a RPCS3 y RetroArch, y carpetas añadidas a mano",
                    "Un solo historial entre equipos: con la carpeta de las copias en tu nube, lo que juegas en la Steam Deck sigue en el PC y al revés; si has jugado en los dos por separado, eliges con cuál seguir",
                    "Copias en .zip normales, en la carpeta que elijas; en Windows funciona sola o con PC Toolkit, en Linux es un AppImage, y se actualiza sola",
                ],
                how: [
                    "La app es Tauri 2, con el núcleo en Rust y la interfaz en Vue y TypeScript. El motor que copia, restaura y lleva las ramas está escrito en PowerShell en Windows y en Rust en Linux, con los mismos archivos; un vigilante escucha los cambios en las carpetas desde la bandeja o, en Linux, desde un servicio de systemd.",
                    "Las partidas de los juegos de PC las localiza Ludusavi, un proyecto libre que se descarga la primera vez comprobando su huella; las de los emuladores las busca un detector propio. El CI de GitHub Actions compila y publica el instalador de Windows y el AppImage de Linux de cada versión.",
                ],
            },
            en: {
                title: "Partidas",
                tagline: "A history for your game saves, with Git-style branches",
                description: "Partidas by Iker Lorente: a Windows and Linux app that keeps a history of your saves from Steam, Epic, other stores and emulators, and lets you go back to any point or branch off.",
                intro: [
                    "Partidas ('Saved games') finds the saves of the games on your PC or Steam Deck, whether they come from Steam, Epic, other stores or emulators, and keeps backing them up with a history. If one gets corrupted, or you want to replay a stretch, you go back to the point you choose.",
                    "Each game has a timeline drawn like a Git graph: points carry a name, tags and notes, and you can branch off from any of them to try another decision without losing your main run.",
                ],
                features: [
                    "Library by platform, with cover art, search and tag filters",
                    "Automatic backups: when a game's saves change and then stay quiet for a while, a new version is stored",
                    "Go back to any point: the current state is saved first, and it won't do it while the emulator or the Steam game is open",
                    "Branches for another ending or another way to play, switching between them with one click",
                    "Names, notes and tags (Story finished, 100%, Before the boss… or your own); anything carrying one is never deleted",
                    "More than twenty emulators, from PCSX2 and Dolphin to RPCS3 and RetroArch, plus folders added by hand",
                    "One history across devices: with the backup folder in your cloud, what you play on the Steam Deck carries on in the PC and back; if you played on both separately, you choose which one to keep going with",
                    "Backups are plain .zip files in the folder you choose; on Windows it works on its own or with PC Toolkit, on Linux it is an AppImage, and it updates itself",
                ],
                how: [
                    "The app is Tauri 2, with a Rust core and a Vue and TypeScript interface. The engine that backs up, restores and handles branches is written in PowerShell on Windows and in Rust on Linux, sharing the same files; a watcher listens for folder changes from the tray or, on Linux, from a systemd service.",
                    "PC game saves are located by Ludusavi, an open source project downloaded on first run with its hash verified; emulator saves are found by a detector of my own. GitHub Actions CI builds and publishes the Windows installer and the Linux AppImage of each version.",
                ],
            },
            eu: {
                title: "Partidas",
                tagline: "Zure jokoetako partida gordeen historia, Git-en bezalako adarrekin",
                description: "Partidas, Iker Lorenterena: Steam, Epic, beste denda batzuetako eta emuladoreetako partiden historia gordetzen duen Windows eta Linuxerako aplikazioa, edozein puntutara itzultzeko edo adarrak sortzeko.",
                intro: [
                    "Partidas aplikazioak PCko edo Steam Deckeko jokoen partida gordeak bilatzen ditu, Steam, Epic, beste denda batzuk edo emuladoreak izan, eta historiarekin kopiatzen ditu. Bat hondatzen bada, edo zati bat errepikatu nahi baduzu, aukeratzen duzun puntura itzultzen zara.",
                    "Joko bakoitzak Git-en bezala marraztutako denbora-lerro bat du: puntuek izena, etiketak eta oharrak dituzte, eta edozeinetatik adar bat sor daiteke beste erabaki bat probatzeko, partida nagusia galdu gabe.",
                ],
                features: [
                    "Liburutegia plataformaka, azalekin, bilatzailearekin eta etiketen araberako iragazkiarekin",
                    "Kopia automatikoak: joko baten partidak aldatu eta une batez geldirik daudenean, bertsio berri bat gordetzen du",
                    "Edozein puntutara itzuli: lehenik oraingo egoera gordetzen du, eta ez du uzten emuladorea edo Steameko jokoa irekita dagoela egiten",
                    "Adarrak beste amaiera baterako edo beste modu batera jokatzeko, eta batetik bestera klik bakarrean aldatzea",
                    "Izenak, oharrak eta etiketak (Istorioa amaituta, % 100, Buruzagiaren aurretik… edo zeureak); horietakoren bat duena ez da inoiz ezabatzen",
                    "Hogei emuladore baino gehiago, PCSX2 eta Dolphinetik RPCS3 eta RetroArchera, eta eskuz gehitutako karpetak",
                    "Historia bakarra gailuen artean: kopien karpeta zure hodeian badago, Steam Deckean jokatutakoak PCan jarraitzen du eta alderantziz; bietan bereiz jokatu baduzu, zeinekin jarraitu aukeratzen duzu",
                    "Kopiak .zip arruntak dira, zuk aukeratutako karpetan; Windowsen bakarrik edo PC Toolkitekin dabil, Linuxen AppImage bat da, eta bere kabuz eguneratzen da",
                ],
                how: [
                    "Aplikazioa Tauri 2 da, nukleoa Rusten eta interfazea Vue eta TypeScripten. Kopiatu, leheneratu eta adarrak kudeatzen dituen motorra PowerShellen idatzita dago Windowsen eta Rusten Linuxen, fitxategi berberekin; zaintzaile batek karpetetako aldaketak entzuten ditu erretilutik edo, Linuxen, systemd zerbitzu batetik.",
                    "PCko jokoen partidak Ludusavik aurkitzen ditu, lehen aldian bere hash-a egiaztatuta deskargatzen den proiektu libre batek; emuladoreenak neuk egindako detektagailu batek bilatzen ditu. GitHub Actions CIak bertsio bakoitzaren Windowserako instalatzailea eta Linuxerako AppImagea konpilatu eta argitaratzen ditu.",
                ],
            },
        },
    },
    {
        slug: "pistation",
        type: "infra",
        stack: ["Raspberry Pi", "Docker Compose", "Cloudflare Tunnels", "Tailscale", "GHCR", "Uptime Kuma", "Nginx"],
        links: [
            { kind: "web", href: "https://prod.pistation.dev" },
            { kind: "web", href: "https://dev.pistation.dev" },
        ],
        text: {
            es: {
                title: "PiStation",
                tagline: "Homelab con Raspberry Pi que aloja mis webs y servicios, sin abrir puertos al exterior",
                description: "PiStation, el homelab de Iker Lorente: Raspberry Pi con Docker Compose, Cloudflare Tunnels y Tailscale, separando desarrollo y producción. Aloja este portfolio y otros proyectos.",
                intro: [
                    "PiStation es la infraestructura casera donde despliego mis proyectos: este portfolio, RetoBox, Soundlift, Blindbox, La Pizarra (tiempos de F1 y MotoGP) y servicios propios. Son varias Raspberry Pi con un reparto de papeles claro, como en un entorno profesional.",
                    "Una Pi de desarrollo para probar, una de producción que solo sirve lo que ya está validado y una tercera de soporte con monitorización y acceso remoto.",
                ],
                features: [
                    "Entornos separados: desarrollo (con hot reload y builds de prueba) y producción",
                    "Exposición a internet mediante Cloudflare Tunnels: ningún puerto abierto en el router",
                    "Acceso de administración privado por Tailscale",
                    "Producción no compila: las imágenes se publican en GitHub Container Registry y la Pi de producción solo hace pull",
                    "Un stack de Docker Compose por servicio, con secretos fuera del repositorio y datos persistentes en SSD",
                    "Monitorización de disponibilidad con Uptime Kuma y logs centralizados con Dozzle",
                ],
                how: [
                    "Toda la infraestructura está descrita como código en un repositorio: una carpeta por máquina y otra por stack, cada una con su compose.yaml. Los ficheros .env viven en un repositorio privado aparte y nunca en el principal.",
                    "Cada proyecto tiene su propio repositorio; el de infraestructura solo define cómo se despliega. Los túneles se gestionan desde Cloudflare Zero Trust, así que añadir un subdominio nuevo no requiere tocar el router ni la red local.",
                ],
            },
            en: {
                title: "PiStation",
                tagline: "A Raspberry Pi homelab that hosts my websites and services, with no ports open to the internet",
                description: "PiStation, Iker Lorente's homelab: Raspberry Pis running Docker Compose, Cloudflare Tunnels and Tailscale, with separate development and production. Hosts this portfolio and other projects.",
                intro: [
                    "PiStation is the home infrastructure where I deploy my projects: this portfolio, RetoBox, Soundlift, Blindbox, La Pizarra (F1 and MotoGP timing) and my own services. It is a set of Raspberry Pis with clearly split roles, as in a professional environment.",
                    "One Pi for development and testing, one for production that only serves what has already been validated, and a third one for support with monitoring and remote access.",
                ],
                features: [
                    "Separate environments: development (hot reload and test builds) and production",
                    "Exposed to the internet through Cloudflare Tunnels: no ports open on the router",
                    "Private admin access over Tailscale",
                    "Production never builds: images are published to GitHub Container Registry and the production Pi only pulls",
                    "One Docker Compose stack per service, secrets kept out of the repository and persistent data on SSD",
                    "Uptime monitoring with Uptime Kuma and centralised logs with Dozzle",
                ],
                how: [
                    "The whole infrastructure is described as code in a repository: one folder per machine and one per stack, each with its compose.yaml. The .env files live in a separate private repository, never in the main one.",
                    "Every project has its own repository; the infrastructure one only defines how it is deployed. Tunnels are managed from Cloudflare Zero Trust, so adding a new subdomain never requires touching the router or the local network.",
                ],
            },
            eu: {
                title: "PiStation",
                tagline: "Raspberry Pi homelaba, nire webguneak eta zerbitzuak ostatatzen dituena, kanpora atakarik ireki gabe",
                description: "PiStation, Iker Lorenteren homelaba: Raspberry Pi-ak Docker Compose, Cloudflare Tunnels eta Tailscalerekin, garapena eta ekoizpena bereizita. Portfolio hau eta beste proiektu batzuk ostatatzen ditu.",
                intro: [
                    "PiStation nire proiektuak hedatzen ditudan etxeko azpiegitura da: portfolio hau, RetoBox, Soundlift, Blindbox, La Pizarra (F1 eta MotoGPko denborak) eta zerbitzu propioak. Hainbat Raspberry Pi dira, rol argi bereiziekin, ingurune profesional batean bezala.",
                    "Pi bat garapenerako eta probetarako, bat ekoizpenerako, dagoeneko balidatutakoa soilik zerbitzatzen duena, eta hirugarren bat laguntzarako, monitorizazioarekin eta urruneko sarbidearekin.",
                ],
                features: [
                    "Ingurune bereiziak: garapena (hot reload eta proba-buildak) eta ekoizpena",
                    "Internetera Cloudflare Tunnels bidez irekita: ez dago atakarik irekita routerrean",
                    "Administrazio-sarbide pribatua Tailscale bidez",
                    "Ekoizpenak ez du konpilatzen: irudiak GitHub Container Registryn argitaratzen dira eta ekoizpeneko Pi-ak pull bakarrik egiten du",
                    "Zerbitzu bakoitzeko Docker Compose stack bat, sekretuak biltegitik kanpo eta datu iraunkorrak SSDan",
                    "Erabilgarritasunaren monitorizazioa Uptime Kumarekin eta log zentralizatuak Dozzlerekin",
                ],
                how: [
                    "Azpiegitura osoa kode gisa deskribatuta dago biltegi batean: karpeta bat makina bakoitzeko eta beste bat stack bakoitzeko, bakoitza bere compose.yaml-arekin. .env fitxategiak aparteko biltegi pribatu batean daude, inoiz ez nagusian.",
                    "Proiektu bakoitzak bere biltegia du; azpiegiturarenak nola hedatzen den soilik definitzen du. Tunelak Cloudflare Zero Trusten kudeatzen dira, beraz azpidomeinu berri bat gehitzeko ez da routerra edo sare lokala ukitu behar.",
                ],
            },
        },
    },
];

export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}

export const projectUi: Record<
    Locale,
    {
        home: string;
        projects: string;
        indexTitle: string;
        indexDescription: string;
        indexIntro: string;
        features: string;
        how: string;
        stack: string;
        links: string;
        others: string;
        gallery: string;
        more: string;
        all: string;
        closedTest: string;
        types: Record<Project["type"], string>;
        linkLabels: Record<ProjectLink["kind"], string>;
        apkNote: string;
    }
> = {
    es: {
        home: "Inicio",
        projects: "Proyectos",
        indexTitle: "Proyectos de Iker Lorente Calvo — Apps Android, webs, apps de escritorio e infraestructura",
        indexDescription: "Proyectos personales de Iker Lorente Calvo: apps Android en Google Play, webs self-hosted, apps de escritorio para Windows y Linux e infraestructura propia con Raspberry Pi y Docker.",
        indexIntro: "Proyectos personales que diseño, desarrollo y mantengo de principio a fin: apps Android en Google Play, webs que alojo yo mismo, apps de escritorio para Windows y Linux y la infraestructura sobre la que corren.",
        features: "Qué hace",
        how: "Cómo está hecho",
        stack: "Tecnologías",
        links: "Enlaces",
        others: "Otros proyectos",
        gallery: "Capturas",
        more: "Ver detalles",
        all: "Ver todos los proyectos",
        closedTest: "En prueba cerrada en Google Play",
        types: { android: "App Android", web: "Aplicación web", desktop: "App de escritorio", infra: "Infraestructura" },
        linkLabels: { play: "Google Play", web: "Abrir web", github: "Código en GitHub", download: "Descargar para Windows", linux: "Descargar para Linux", apk: "Descargar APK", toolkit: "Instalar con PC Toolkit" },
        apkNote: "El mismo APK que distribuye Google Play, con su firma, para instalar la app sin la tienda; recibe las mismas actualizaciones y puedes pasar a la versión de Google Play sin desinstalar. Android pedirá permitir apps de esta fuente.",
    },
    en: {
        home: "Home",
        projects: "Projects",
        indexTitle: "Projects by Iker Lorente Calvo — Android apps, websites, desktop apps and infrastructure",
        indexDescription: "Personal projects by Iker Lorente Calvo: Android apps on Google Play, self-hosted websites, Windows and Linux desktop apps and home infrastructure built on Raspberry Pi and Docker.",
        indexIntro: "Personal projects I design, build and maintain end to end: Android apps on Google Play, websites I host myself, Windows and Linux desktop apps and the infrastructure they run on.",
        features: "What it does",
        how: "How it is built",
        stack: "Technologies",
        links: "Links",
        others: "Other projects",
        gallery: "Screenshots",
        more: "View details",
        all: "View all projects",
        closedTest: "In closed testing on Google Play",
        types: { android: "Android app", web: "Web app", desktop: "Desktop app", infra: "Infrastructure" },
        linkLabels: { play: "Google Play", web: "Open website", github: "Code on GitHub", download: "Download for Windows", linux: "Download for Linux", apk: "Download APK", toolkit: "Install with PC Toolkit" },
        apkNote: "The same APK Google Play distributes, with its signature, to install the app without the store; it gets the same updates and you can switch to the Google Play version without uninstalling. Android will ask you to allow apps from this source.",
    },
    eu: {
        home: "Hasiera",
        projects: "Proiektuak",
        indexTitle: "Iker Lorente Calvoren proiektuak — Android aplikazioak, webguneak, mahaigaineko aplikazioak eta azpiegitura",
        indexDescription: "Iker Lorente Calvoren proiektu pertsonalak: Google Playko Android aplikazioak, self-hosted webguneak, Windows eta Linuxerako mahaigaineko aplikazioak eta Raspberry Pi eta Dockerrekin egindako azpiegitura.",
        indexIntro: "Hasieratik bukaeraraino diseinatu, garatu eta mantentzen ditudan proiektu pertsonalak: Google Playko Android aplikazioak, neuk ostatatzen ditudan webguneak, Windows eta Linuxerako mahaigaineko aplikazioak eta horiek exekutatzen diren azpiegitura.",
        features: "Zer egiten du",
        how: "Nola dago egina",
        stack: "Teknologiak",
        links: "Estekak",
        others: "Beste proiektu batzuk",
        gallery: "Pantaila-argazkiak",
        more: "Xehetasunak ikusi",
        all: "Proiektu guztiak ikusi",
        closedTest: "Google Playn proba itxian",
        types: { android: "Android aplikazioa", web: "Web aplikazioa", desktop: "Mahaigaineko aplikazioa", infra: "Azpiegitura" },
        linkLabels: { play: "Google Play", web: "Weba ireki", github: "Kodea GitHuben", download: "Windowserako deskargatu", linux: "Linuxerako deskargatu", apk: "APKa deskargatu", toolkit: "PC Toolkitekin instalatu" },
        apkNote: "Google Playk banatzen duen APK bera, bere sinadurarekin, aplikazioa dendarik gabe instalatzeko; eguneraketa berberak jasotzen ditu, eta Google Playko bertsiora pasa zaitezke desinstalatu gabe. Androidek iturri honetako aplikazioak baimentzeko eskatuko dizu.",
    },
};
