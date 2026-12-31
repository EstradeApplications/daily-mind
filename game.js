(() => {
"use strict";
const $ = id => document.getElementById(id);
const STORE = "dailyMind_v1";
let today = new Date();
const localDateKey = date => date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
let dateKey = localDateKey(today);
const MAX_LEVEL = 5000;
const I18N = {
 fr:{
  promptLogic:"Quel nombre complète cette suite ?",promptObserve:"Quel symbole est présent en quantité différente ?",promptSpeed:"Combien font :",historyLevel:"Niveau",globalProgress:"PARCOURS GLOBAL",
  tag:"Le jeu de réflexion",today:"VOTRE PARCOURS",welcome:"Un esprit affûté.<br><em>Un niveau après l'autre.</em>",intro:"Trois épreuves pour franchir chaque niveau.",progress:"PROGRESSION DU NIVEAU",score:"POINTS DU JOUR",streak:"SÉRIE QUOTIDIENNE",days:"jours consécutifs",best:"SCORE CUMULÉ",alltime:"depuis le début",home:"Jeu",stats:"Statistiques",back:"Retour",level:"NIVEAU",of:"SUR",logic:"Logique",logicSub:"Déduire la suite",observe:"Observation",observeSub:"Repérer l'intrus",speed:"Calcul mental",speedSub:"Résoudre le calcul",question:"ÉPREUVE",easy:"FACILE",medium:"INTERMÉDIAIRE",hard:"DIFFICILE",time:"À TON RYTHME",validate:"Valider ma réponse",continue:"Continuer",choose:"Choisis une réponse pour continuer.",correct:"Bonne réponse !",wrong:"Pas tout à fait. La bonne réponse est ",points:"POINTS",levelDone:"NIVEAU TERMINÉ",great:"Bien joué !",levelText:"Tu as franchi ce niveau. Le suivant est débloqué.",nextLevel:"NIVEAU SUIVANT",resultHome:"Retour au parcours",journey:"VOTRE PARCOURS",statsTitle:"Statistiques",played:"JOURS JOUÉS",total:"POINTS CUMULÉS",bestDay:"NIVEAU ACTUEL",currentStreak:"SÉRIE ACTUELLE",history:"Derniers niveaux terminés",empty:"Votre historique apparaîtra ici.",reset:"Réinitialiser mes données",confirm:"Effacer toute la progression et les scores ?",play:"JOUER",resume:"REPRENDRE",finished:"TERMINÉ",dailyBonus:"La série quotidienne est un bonus de motivation.",levelComplete:"5000 NIVEAUX TERMINÉS",campaignDone:"Félicitations ! Vous avez terminé le parcours initial.",bonus:"Bonus de niveau",dayLabel:"Aujourd'hui",pts:"pts",account:"Compte",accountEyebrow:"ESPACE PERSONNEL",accountIntro:"Créez votre profil pour personnaliser votre expérience.",accountLocalTitle:"Profil sur cet appareil",accountLocalText:"La création du pseudo et le choix de l’avatar seront disponibles dans la prochaine étape.",accountConnectTitle:"Connexion",accountConnectText:"Les connexions Google, Facebook et e-mail seront préparées après la mise en place du profil.",settings:"Paramètres",settingsEyebrow:"APPLICATION",settingsGeneralTitle:"Préférences générales",settingsGeneralText:"Les paramètres de l’application seront regroupés ici.",legalTitle:"Informations légales",legalText:"Les mentions légales seront intégrées dans cet espace."
 },
 en:{
  promptLogic:"Which number completes this sequence?",promptObserve:"Which symbol appears in a different quantity?",promptSpeed:"What is:",historyLevel:"LEVEL PROGRESS",globalProgress:"OVERALL PROGRESS",
  tag:"The brain game",today:"YOUR JOURNEY",welcome:"A sharper mind.<br><em>One level at a time.</em>",intro:"Three challenges to complete each level.",progress:"LEVEL PROGRESS",score:"TODAY'S POINTS",streak:"DAILY STREAK",days:"days in a row",best:"TOTAL SCORE",alltime:"since the beginning",home:"Game",stats:"Statistics",back:"Back",level:"LEVEL",of:"OF",logic:"Logic",logicSub:"Find the pattern",observe:"Observation",observeSub:"Spot the odd one out",speed:"Mental maths",speedSub:"Solve the calculation",question:"CHALLENGE",easy:"EASY",medium:"INTERMEDIATE",hard:"HARD",time:"TAKE YOUR TIME",validate:"Check my answer",continue:"Continue",choose:"Choose an answer to continue.",correct:"Correct!",wrong:"Not quite. The answer is ",points:"POINTS",levelDone:"LEVEL COMPLETE",great:"Well done!",levelText:"You cleared this level. The next one is unlocked.",nextLevel:"NEXT LEVEL",resultHome:"Back to journey",journey:"YOUR JOURNEY",statsTitle:"Statistics",played:"DAYS PLAYED",total:"TOTAL POINTS",bestDay:"CURRENT LEVEL",currentStreak:"CURRENT STREAK",history:"Recently completed levels",empty:"Your history will appear here.",reset:"Reset my data",confirm:"Delete all progress and scores?",play:"PLAY",resume:"RESUME",finished:"DONE",dailyBonus:"Your daily streak is a motivational bonus.",levelComplete:"ALL 5,000 LEVELS COMPLETE",campaignDone:"Congratulations! You completed the initial journey.",bonus:"Level bonus",dayLabel:"Today",pts:"pts"
 }

,
 de:{
  tag:"Das Denkspiel",today:"DEINE REISE",welcome:"Ein wacher Geist.<br><em>Ein Level nach dem anderen.</em>",intro:"Drei Aufgaben für jedes Level.",progress:"LEVEL-FORTSCHRITT",score:"PUNKTE HEUTE",streak:"TÄGLICHE SERIE",days:"Tage in Folge",best:"GESAMTPUNKTZAHL",alltime:"seit Beginn",home:"Spiel",stats:"Statistik",back:"Zurück",level:"LEVEL",of:"VON",logic:"Logik",logicSub:"Die Zahlenfolge erkennen",observe:"Beobachtung",observeSub:"Das fremde Symbol finden",speed:"Kopfrechnen",speedSub:"Die Rechnung lösen",question:"AUFGABE",easy:"LEICHT",medium:"MITTEL",hard:"SCHWER",time:"IN DEINEM TEMPO",validate:"Antwort prüfen",continue:"Weiter",choose:"Wähle eine Antwort, um fortzufahren.",correct:"Richtig!",wrong:"Nicht ganz. Die richtige Antwort ist ",points:"PUNKTE",levelDone:"LEVEL ABGESCHLOSSEN",great:"Gut gemacht!",levelText:"Du hast dieses Level geschafft. Das nächste ist freigeschaltet.",nextLevel:"NÄCHSTES LEVEL",resultHome:"Zurück zur Reise",journey:"DEINE REISE",statsTitle:"Statistik",played:"GESPIELTE TAGE",total:"GESAMTPUNKTE",bestDay:"AKTUELLES LEVEL",currentStreak:"AKTUELLE SERIE",history:"Zuletzt abgeschlossene Level",empty:"Dein Verlauf wird hier angezeigt.",reset:"Meine Daten zurücksetzen",confirm:"Den gesamten Fortschritt und alle Punkte löschen?",play:"SPIELEN",resume:"FORTSETZEN",finished:"FERTIG",dailyBonus:"Die tägliche Serie ist ein Motivationsbonus.",levelComplete:"5.000 LEVEL ABGESCHLOSSEN",campaignDone:"Glückwunsch! Du hast den gesamten ersten Spielpfad abgeschlossen.",bonus:"Level-Bonus",dayLabel:"Heute",pts:"Pkt.",promptLogic:"Welche Zahl vervollständigt diese Folge?",promptObserve:"Welches Symbol kommt in einer anderen Anzahl vor?",promptSpeed:"Wie viel ist:",historyLevel:"Level",globalProgress:"GESAMTFORTSCHRITT",account:"Account",accountEyebrow:"PERSONAL SPACE",accountIntro:"Create your profile to personalise your experience.",accountLocalTitle:"Profile on this device",accountLocalText:"Username creation and avatar selection will be available in the next step.",accountConnectTitle:"Sign in",accountConnectText:"Google, Facebook and email sign-in will be prepared after the profile is in place.",settings:"Settings",settingsEyebrow:"APPLICATION",settingsGeneralTitle:"General preferences",settingsGeneralText:"App preferences will be grouped here.",legalTitle:"Legal information",legalText:"The legal notices will be added in this section.",account:"Konto",accountEyebrow:"PERSÖNLICHER BEREICH",accountIntro:"Erstelle dein Profil und passe deine Erfahrung an.",accountLocalTitle:"Profil auf diesem Gerät",accountLocalText:"Benutzername und Avatar werden im nächsten Schritt verfügbar sein.",accountConnectTitle:"Anmelden",accountConnectText:"Die Anmeldung mit Google, Facebook und E-Mail wird nach der Profileinrichtung vorbereitet.",settings:"Einstellungen",settingsEyebrow:"ANWENDUNG",settingsGeneralTitle:"Allgemeine Einstellungen",settingsGeneralText:"Die App-Einstellungen werden hier zusammengefasst.",legalTitle:"Rechtliche Informationen",legalText:"Die rechtlichen Hinweise werden in diesem Bereich eingefügt."
 },
 es:{
  tag:"El juego de ingenio",today:"TU RECORRIDO",welcome:"Una mente despierta.<br><em>Un nivel tras otro.</em>",intro:"Tres pruebas para completar cada nivel.",progress:"PROGRESO DEL NIVEL",score:"PUNTOS DE HOY",streak:"RACHA DIARIA",days:"días seguidos",best:"PUNTUACIÓN TOTAL",alltime:"desde el comienzo",home:"Juego",stats:"Estadísticas",back:"Volver",level:"NIVEL",of:"DE",logic:"Lógica",logicSub:"Descubrir la secuencia",observe:"Observación",observeSub:"Encontrar el elemento distinto",speed:"Cálculo mental",speedSub:"Resolver la operación",question:"PRUEBA",easy:"FÁCIL",medium:"INTERMEDIO",hard:"DIFÍCIL",time:"A TU RITMO",validate:"Comprobar respuesta",continue:"Continuar",choose:"Elige una respuesta para continuar.",correct:"¡Correcto!",wrong:"No exactamente. La respuesta correcta es ",points:"PUNTOS",levelDone:"NIVEL COMPLETADO",great:"¡Bien hecho!",levelText:"Has superado este nivel. El siguiente está desbloqueado.",nextLevel:"SIGUIENTE NIVEL",resultHome:"Volver al recorrido",journey:"TU RECORRIDO",statsTitle:"Estadísticas",played:"DÍAS JUGADOS",total:"PUNTOS TOTALES",bestDay:"NIVEL ACTUAL",currentStreak:"RACHA ACTUAL",history:"Últimos niveles completados",empty:"Tu historial aparecerá aquí.",reset:"Restablecer mis datos",confirm:"¿Borrar todo el progreso y las puntuaciones?",play:"JUGAR",resume:"CONTINUAR",finished:"COMPLETADO",dailyBonus:"La racha diaria es una bonificación motivadora.",levelComplete:"5.000 NIVELES COMPLETADOS",campaignDone:"¡Enhorabuena! Has completado el recorrido inicial.",bonus:"Bonificación de nivel",dayLabel:"Hoy",pts:"pts.",promptLogic:"¿Qué número completa esta secuencia?",promptObserve:"¿Qué símbolo aparece en una cantidad diferente?",promptSpeed:"¿Cuánto es:",historyLevel:"Nivel",globalProgress:"PROGRESO GLOBAL",account:"Cuenta",accountEyebrow:"ESPACIO PERSONAL",accountIntro:"Crea tu perfil para personalizar tu experiencia.",accountLocalTitle:"Perfil en este dispositivo",accountLocalText:"La creación del apodo y la elección del avatar estarán disponibles en el siguiente paso.",accountConnectTitle:"Iniciar sesión",accountConnectText:"El acceso con Google, Facebook y correo electrónico se preparará después de configurar el perfil.",settings:"Ajustes",settingsEyebrow:"APLICACIÓN",settingsGeneralTitle:"Preferencias generales",settingsGeneralText:"Las preferencias de la aplicación se reunirán aquí.",legalTitle:"Información legal",legalText:"Los avisos legales se integrarán en este apartado."
 }
};

Object.assign(I18N.fr,{reset:"Réinitialiser ma progression"});
Object.assign(I18N.en,{reset:"Reset my progress"});
Object.assign(I18N.de,{reset:"Meinen Fortschritt zurücksetzen"});
Object.assign(I18N.es,{reset:"Restablecer mi progreso"});

Object.assign(I18N.fr,{reset:"Réinitialiser les données de jeu",resetConfirm:"Cette action effacera définitivement ta progression, tes niveaux, tes points, ton calendrier, ton historique, tes résultats de classement et ta cagnotte de jetons, sur cet appareil et dans le compte en ligne. Ton profil (pseudo, avatar, photo) et ton compte de connexion seront conservés. Continuer ?",resetLogin:"Connecte-toi à ton compte Daily Mind avant de réinitialiser les données locales et en ligne.",resetWorking:"Réinitialisation en cours…",resetSuccess:"La progression et les données de jeu ont été réinitialisées. Ton profil et ton compte sont conservés.",resetError:"La réinitialisation en ligne a échoué. Aucune donnée locale n’a été effacée. Détail : "});
Object.assign(I18N.en,{reset:"Reset game data",resetConfirm:"This will permanently erase your progress, levels, points, calendar, history, leaderboard results and token wallet on this device and in your online account. Your profile (username, avatar, photo) and sign-in account will be preserved. Continue?",resetLogin:"Sign in to your Daily Mind account before resetting local and online data.",resetWorking:"Resetting…",resetSuccess:"Your progress and game data have been reset. Your profile and account are preserved.",resetError:"The online reset failed. No local data was erased. Details: "});
Object.assign(I18N.de,{reset:"Spieldaten zurücksetzen",resetConfirm:"Dadurch werden dein Fortschritt, Level, Punkte, Kalender, Verlauf, Ranglistenergebnisse und Jeton-Guthaben auf diesem Gerät und im Onlinekonto endgültig gelöscht. Dein Profil (Benutzername, Avatar, Foto) und dein Anmeldekonto bleiben erhalten. Fortfahren?",resetLogin:"Melde dich bei deinem Daily Mind-Konto an, bevor du lokale und Online-Daten zurücksetzt.",resetWorking:"Zurücksetzen…",resetSuccess:"Dein Fortschritt und deine Spieldaten wurden zurückgesetzt. Profil und Konto bleiben erhalten.",resetError:"Das Zurücksetzen im Onlinedienst ist fehlgeschlagen. Lokal wurden keine Daten gelöscht. Details: "});
Object.assign(I18N.es,{reset:"Restablecer datos del juego",resetConfirm:"Esto eliminará definitivamente tu progreso, niveles, puntos, calendario, historial, resultados de clasificación y saldo de fichas en este dispositivo y en tu cuenta en línea. Se conservarán tu perfil (apodo, avatar, foto) y tu cuenta de acceso. ¿Continuar?",resetLogin:"Inicia sesión en tu cuenta de Daily Mind antes de restablecer los datos locales y en línea.",resetWorking:"Restableciendo…",resetSuccess:"Se han restablecido tu progreso y los datos del juego. Tu perfil y tu cuenta se conservan.",resetError:"No se pudo restablecer la cuenta en línea. No se han borrado datos locales. Detalles: "});

Object.assign(I18N.fr,{calendarEyebrow:"VOTRE RÉGULARITÉ",calendarTitle:"Calendrier d’activité",calendarLegend:"Jour joué",calendarDays:"jours joués",calendarPrev:"Mois précédent",calendarNext:"Mois suivant",calendarClose:"Fermer",profileHomeCaption:"Votre espace personnel",profileNameLabel:"Votre pseudo",profileNamePlaceholder:"Choisissez un pseudo",profileSave:"Enregistrer le pseudo",profileSaved:"Profil enregistré.",profileChooseAvatar:"Choisissez votre avatar",profilePhoto:"Importer une photo personnelle",profilePhotoHint:"La photo est redimensionnée et conservée uniquement sur cet appareil.",profilePhotoError:"Impossible de charger cette image.",profilePhotoTooLarge:"Image trop volumineuse (8 Mo maximum).",profileDefault:"Votre profil",profileNameRequired:"Saisissez un pseudo.",avatarMan1:"Homme 1",avatarMan2:"Homme 2",avatarWoman1:"Femme 1",avatarWoman2:"Femme 2",avatarDog:"Chien",avatarCat:"Chat"});
Object.assign(I18N.en,{account:"Account",accountEyebrow:"PERSONAL SPACE",accountIntro:"Personalise your profile on this device.",accountLocalTitle:"Profile on this device",accountLocalText:"Your username and avatar are stored only on this device for now.",accountConnectTitle:"Sign in",accountConnectText:"Google, Facebook and email sign-in will be added after the online service is configured.",settings:"Settings",settingsEyebrow:"APPLICATION",settingsGeneralTitle:"General preferences",settingsGeneralText:"Application preferences will be grouped here.",legalTitle:"Legal information",legalText:"Legal notices will be added in this section."});
Object.assign(I18N.en,{calendarEyebrow:"YOUR CONSISTENCY",calendarTitle:"Activity calendar",calendarLegend:"Day played",calendarDays:"days played",calendarPrev:"Previous month",calendarNext:"Next month",calendarClose:"Close",profileHomeCaption:"Your personal space",profileNameLabel:"Your username",profileNamePlaceholder:"Choose a username",profileSave:"Save username",profileSaved:"Profile saved.",profileChooseAvatar:"Choose your avatar",profilePhoto:"Upload a personal photo",profilePhotoHint:"Your photo is resized and stored only on this device.",profilePhotoError:"Unable to load this image.",profilePhotoTooLarge:"Image is too large (8 MB maximum).",profileDefault:"Your profile",profileNameRequired:"Enter a username.",avatarMan1:"Man 1",avatarMan2:"Man 2",avatarWoman1:"Woman 1",avatarWoman2:"Woman 2",avatarDog:"Dog",avatarCat:"Cat"});
Object.assign(I18N.de,{calendarEyebrow:"DEINE REGELMÄSSIGKEIT",calendarTitle:"Aktivitätskalender",calendarLegend:"Gespielter Tag",calendarDays:"gespielte Tage",calendarPrev:"Vorheriger Monat",calendarNext:"Nächster Monat",calendarClose:"Schließen",profileHomeCaption:"Dein persönlicher Bereich",profileNameLabel:"Dein Benutzername",profileNamePlaceholder:"Benutzernamen wählen",profileSave:"Benutzernamen speichern",profileSaved:"Profil gespeichert.",profileChooseAvatar:"Wähle deinen Avatar",profilePhoto:"Eigenes Foto hochladen",profilePhotoHint:"Dein Foto wird verkleinert und nur auf diesem Gerät gespeichert.",profilePhotoError:"Dieses Bild kann nicht geladen werden.",profilePhotoTooLarge:"Das Bild ist zu groß (maximal 8 MB).",profileDefault:"Dein Profil",profileNameRequired:"Gib einen Benutzernamen ein.",avatarMan1:"Mann 1",avatarMan2:"Mann 2",avatarWoman1:"Frau 1",avatarWoman2:"Frau 2",avatarDog:"Hund",avatarCat:"Katze"});
Object.assign(I18N.fr,{authHelp:"La progression et le profil peuvent être comparés et synchronisés après vérification. Aucun remplacement n’est effectué sans votre accord."});
Object.assign(I18N.en,{authHelp:"Your progress and profile can be compared and synchronised after a check. Nothing is replaced without your approval."});
Object.assign(I18N.de,{authHelp:"Fortschritt und Profil können nach einer Prüfung verglichen und synchronisiert werden. Nichts wird ohne deine Zustimmung ersetzt."});
Object.assign(I18N.es,{authHelp:"El progreso y el perfil se pueden comparar y sincronizar tras una comprobación. Nada se sustituye sin tu consentimiento."});
Object.assign(I18N.es,{calendarEyebrow:"TU CONSTANCIA",calendarTitle:"Calendario de actividad",calendarLegend:"Día jugado",calendarDays:"días jugados",calendarPrev:"Mes anterior",calendarNext:"Mes siguiente",calendarClose:"Cerrar",profileHomeCaption:"Tu espacio personal",profileNameLabel:"Tu apodo",profileNamePlaceholder:"Elige un apodo",profileSave:"Guardar apodo",profileSaved:"Perfil guardado.",profileChooseAvatar:"Elige tu avatar",profilePhoto:"Importar una foto personal",profilePhotoHint:"La foto se reduce y se guarda únicamente en este dispositivo.",profilePhotoError:"No se puede cargar esta imagen.",profilePhotoTooLarge:"La imagen es demasiado grande (máximo 8 MB).",profileDefault:"Tu perfil",profileNameRequired:"Introduce un apodo.",avatarMan1:"Hombre 1",avatarMan2:"Hombre 2",avatarWoman1:"Mujer 1",avatarWoman2:"Mujer 2",avatarDog:"Perro",avatarCat:"Gato"});

Object.assign(I18N.fr,{ranking:"Classement",bonusTab:"Bonus",rankingEyebrow:"PARCOURS COLLECTIF",rankingTitle:"Classement hebdomadaire",bonusEyebrow:"RÉCOMPENSES",bonusTitle:"Bonus et aides",bonusComingTitle:"Bientôt disponible",bonusIntro:"Les pièces virtuelles et les aides en jeu seront activées après la mise en place du service en ligne."});
Object.assign(I18N.en,{ranking:"Ranking",bonusTab:"Rewards",rankingEyebrow:"COMMUNITY JOURNEY",rankingTitle:"Weekly ranking",bonusEyebrow:"REWARDS",bonusTitle:"Rewards and boosts",bonusComingTitle:"Coming soon",bonusIntro:"Virtual coins and in-game boosts will be enabled once the online service is set up."});
Object.assign(I18N.de,{ranking:"Rangliste",bonusTab:"Bonus",rankingEyebrow:"GEMEINSAME REISE",rankingTitle:"Wöchentliche Rangliste",bonusEyebrow:"BELOHNUNGEN",bonusTitle:"Boni und Hilfen",bonusComingTitle:"Demnächst verfügbar",bonusIntro:"Virtuelle Münzen und Spielhilfen werden nach Einrichtung des Onlinedienstes aktiviert."});

Object.assign(I18N.fr,{authTitle:"Compte Daily Mind",authIntro:"Connectez-vous pour préparer la sauvegarde de votre compte sur plusieurs appareils.",authEmail:"Adresse e-mail",authPassword:"Mot de passe",authSignIn:"Se connecter",authSignUp:"Créer un compte",authSignOut:"Se déconnecter",authStarting:"Préparation de la connexion…",authNotConnected:"Vous n’êtes pas connecté.",authConnected:"Connecté avec",authCheckEmail:"Compte créé. Consultez votre boîte e-mail pour confirmer votre adresse avant de vous connecter.",authEmailRequired:"Saisissez une adresse e-mail valide.",authPasswordRequired:"Saisissez votre mot de passe.",authPasswordShort:"Le mot de passe doit contenir au moins 8 caractères.",authWorking:"Veuillez patienter…",authError:"Connexion impossible :",authUnavailable:"Service de connexion indisponible. Vérifiez votre connexion Internet et réessayez.",authHelp:"Un e-mail de confirmation est demandé lors de la création d’un compte. La synchronisation de la progression sera activée dans une prochaine étape."});
Object.assign(I18N.en,{authTitle:"Daily Mind account",authIntro:"Sign in to prepare your account backup across devices.",authEmail:"Email address",authPassword:"Password",authSignIn:"Sign in",authSignUp:"Create account",authSignOut:"Sign out",authStarting:"Preparing sign-in…",authNotConnected:"You are not signed in.",authConnected:"Signed in as",authCheckEmail:"Account created. Check your inbox to confirm your email address before signing in.",authEmailRequired:"Enter a valid email address.",authPasswordRequired:"Enter your password.",authPasswordShort:"Your password must contain at least 8 characters.",authWorking:"Please wait…",authError:"Sign-in failed:",authUnavailable:"Sign-in service unavailable. Check your internet connection and try again.",authHelp:"Email confirmation is required for new accounts. Progress synchronisation will be enabled in a later step."});
Object.assign(I18N.de,{authTitle:"Daily Mind-Konto",authIntro:"Melde dich an, um die Kontosicherung auf mehreren Geräten vorzubereiten.",authEmail:"E-Mail-Adresse",authPassword:"Passwort",authSignIn:"Anmelden",authSignUp:"Konto erstellen",authSignOut:"Abmelden",authStarting:"Anmeldung wird vorbereitet…",authNotConnected:"Du bist nicht angemeldet.",authConnected:"Angemeldet als",authCheckEmail:"Konto erstellt. Bitte bestätige deine E-Mail-Adresse über den Link in deinem Posteingang.",authEmailRequired:"Gib eine gültige E-Mail-Adresse ein.",authPasswordRequired:"Gib dein Passwort ein.",authPasswordShort:"Das Passwort muss mindestens 8 Zeichen enthalten.",authWorking:"Bitte warten…",authError:"Anmeldung fehlgeschlagen:",authUnavailable:"Der Anmeldedienst ist nicht verfügbar. Prüfe deine Internetverbindung und versuche es erneut.",authHelp:"Bei neuen Konten ist eine E-Mail-Bestätigung erforderlich. Die Synchronisierung des Spielfortschritts folgt in einem späteren Schritt."});
Object.assign(I18N.es,{authTitle:"Cuenta Daily Mind",authIntro:"Inicia sesión para preparar la copia de seguridad de tu cuenta en varios dispositivos.",authEmail:"Correo electrónico",authPassword:"Contraseña",authSignIn:"Iniciar sesión",authSignUp:"Crear cuenta",authSignOut:"Cerrar sesión",authStarting:"Preparando el acceso…",authNotConnected:"No has iniciado sesión.",authConnected:"Sesión iniciada como",authCheckEmail:"Cuenta creada. Revisa tu correo y confirma la dirección antes de iniciar sesión.",authEmailRequired:"Introduce una dirección de correo válida.",authPasswordRequired:"Introduce tu contraseña.",authPasswordShort:"La contraseña debe tener al menos 8 caracteres.",authWorking:"Espera un momento…",authError:"No se pudo iniciar sesión:",authUnavailable:"El servicio de acceso no está disponible. Comprueba tu conexión e inténtalo de nuevo.",authHelp:"Las cuentas nuevas requieren confirmación por correo electrónico. La sincronización del progreso se activará en una próxima etapa."});

Object.assign(I18N.es,{ranking:"Clasificación",bonusTab:"Bonos",rankingEyebrow:"RECORRIDO EN COMUNIDAD",rankingTitle:"Clasificación semanal",bonusEyebrow:"RECOMPENSAS",bonusTitle:"Bonos y ayudas",bonusComingTitle:"Próximamente",bonusIntro:"Las monedas virtuales y las ayudas del juego se activarán cuando esté configurado el servicio en línea."});
Object.assign(I18N.fr,{rankingEyebrow:"PARCOURS COLLECTIF",rankingTitle:"Classement hebdomadaire",rankingWeek:"Semaine",rankingWeekLabel:"SEMAINE EN COURS",rankingGroup:"Groupe",rankingGroupLabel:"VOTRE GROUPE",rankingParticipants:"participants",rankingJoin:"Rejoindre le classement",rankingRefresh:"Actualiser",rankingNeedLogin:"Connectez-vous à votre compte Daily Mind pour participer au classement.",rankingNeedProfile:"Choisissez d’abord un pseudo dans votre profil pour rejoindre le classement.",rankingNotJoined:"Vous ne participez pas encore au classement de cette semaine.",rankingLoading:"Chargement du classement…",rankingError:"Impossible de charger le classement. Vérifiez votre connexion puis réessayez.",rankingJoined:"Vous participez au classement de cette semaine.",rankingEmpty:"Aucun participant pour le moment.",rankingPoints:"points",rankingLevels:"niveaux terminés",rankingRules:"Les groupes accueillent jusqu’à 30 joueurs réels. Un nouveau classement commence chaque lundi, selon l’heure de La Réunion.",rankingMe:"Vous",rankingPrizeLabel:"Gain estimé",rankingPrizeUnit:"jetons"});
Object.assign(I18N.en,{rankingEyebrow:"COMMUNITY JOURNEY",rankingTitle:"Weekly ranking",rankingWeek:"Week",rankingWeekLabel:"CURRENT WEEK",rankingGroup:"Group",rankingGroupLabel:"YOUR GROUP",rankingParticipants:"participants",rankingJoin:"Join the ranking",rankingRefresh:"Refresh",rankingNeedLogin:"Sign in to your Daily Mind account to take part in the ranking.",rankingNeedProfile:"Choose a username in your profile before joining the ranking.",rankingNotJoined:"You have not joined this week's ranking yet.",rankingLoading:"Loading ranking…",rankingError:"Could not load the ranking. Check your connection and try again.",rankingJoined:"You are taking part in this week's ranking.",rankingEmpty:"No participants yet.",rankingPoints:"points",rankingLevels:"levels completed",rankingRules:"Groups welcome up to 30 real players. A new ranking starts every Monday, based on Réunion time.",rankingMe:"You",rankingPrizeLabel:"Estimated reward",rankingPrizeUnit:"tokens"});
Object.assign(I18N.de,{rankingEyebrow:"GEMEINSAME REISE",rankingTitle:"Wöchentliche Rangliste",rankingWeek:"Woche",rankingWeekLabel:"AKTUELLE WOCHE",rankingGroup:"Gruppe",rankingGroupLabel:"DEINE GRUPPE",rankingParticipants:"Teilnehmer",rankingJoin:"Rangliste beitreten",rankingRefresh:"Aktualisieren",rankingNeedLogin:"Melde dich bei deinem Daily Mind-Konto an, um teilzunehmen.",rankingNeedProfile:"Wähle zuerst in deinem Profil einen Benutzernamen.",rankingNotJoined:"Du nimmst noch nicht an der Rangliste dieser Woche teil.",rankingLoading:"Rangliste wird geladen…",rankingError:"Die Rangliste konnte nicht geladen werden. Prüfe deine Verbindung.",rankingJoined:"Du nimmst an der Rangliste dieser Woche teil.",rankingEmpty:"Noch keine Teilnehmer.",rankingPoints:"Punkte",rankingLevels:"abgeschlossene Level",rankingRules:"Gruppen haben bis zu 30 echte Spieler. Eine neue Rangliste beginnt jeden Montag nach der Zeit von Réunion.",rankingMe:"Du",rankingPrizeLabel:"Geschätzte Belohnung",rankingPrizeUnit:"Jetons"});
Object.assign(I18N.es,{rankingEyebrow:"RECORRIDO EN COMUNIDAD",rankingTitle:"Clasificación semanal",rankingWeek:"Semana",rankingWeekLabel:"SEMANA ACTUAL",rankingGroup:"Grupo",rankingGroupLabel:"TU GRUPO",rankingParticipants:"participantes",rankingJoin:"Unirse a la clasificación",rankingRefresh:"Actualizar",rankingNeedLogin:"Inicia sesión en tu cuenta de Daily Mind para participar.",rankingNeedProfile:"Primero elige un apodo en tu perfil.",rankingNotJoined:"Todavía no participas en la clasificación de esta semana.",rankingLoading:"Cargando clasificación…",rankingError:"No se pudo cargar la clasificación. Comprueba tu conexión.",rankingJoined:"Participas en la clasificación de esta semana.",rankingEmpty:"Todavía no hay participantes.",rankingPoints:"puntos",rankingLevels:"niveles completados",rankingRules:"Los grupos admiten hasta 30 jugadores reales. Una nueva clasificación comienza cada lunes según la hora de Reunión.",rankingMe:"Tú",rankingPrizeLabel:"Recompensa estimada",rankingPrizeUnit:"fichas"});



Object.assign(I18N.fr,{rulesTitle:"Règles du jeu",rulesContent:`<p><strong>Le parcours</strong><br>Daily Mind propose jusqu’à 5 000 niveaux. Chaque niveau comporte trois épreuves, à réaliser dans l’ordre : observation, calcul mental et logique. Tu peux jouer à ton rythme, sans limite de temps imposée.</p><h3>Points de jeu</h3><ul><li>Observation : <strong>5 points</strong> si la réponse est correcte.</li><li>Calcul mental : <strong>10 points</strong> si la réponse est correcte.</li><li>Logique : <strong>15 points</strong> si la réponse est correcte.</li><li>Réussir les trois épreuves : <strong>10 points bonus</strong>.</li></ul><p>Un niveau parfait rapporte donc 40 points. Les points mesurent ta progression personnelle ; ils ne sont pas dépensés.</p><h3>Jetons et cagnotte</h3><p>Les jetons constituent la monnaie virtuelle de Daily Mind. Ils sont distincts des points et sont conservés dans la cagnotte du compte. Des paliers de points cumulés donnent droit à des jetons :</p><ul><li>100 points : 5 jetons</li><li>250 points : 5 jetons</li><li>500 points : 8 jetons</li><li>1 000 points : 10 jetons</li><li>2 000 points : 12 jetons</li><li>3 500 points : 15 jetons</li><li>5 000 points : 20 jetons</li><li>À partir de 7 500 points, 25 jetons supplémentaires tous les 2 500 points, jusqu’à 200 000 points.</li></ul><p>Une récompense de connexion quotidienne suit un cycle de 7 jours consécutifs : 1, 2, 3, 4, 5, 7 puis 10 jetons. Une journée manquée remet la série à son premier jour. Le changement de journée est calculé selon le fuseau horaire local du joueur.</p><h3>Aides en jeu</h3><p>Le barème prévu est de 12 jetons pour révéler la bonne réponse et de 8 jetons pour retirer deux mauvaises réponses. Les jetons ne sont débités que lorsqu’une aide est effectivement utilisée. Ces achats nécessitent une connexion Internet.</p><h3>Classement hebdomadaire</h3><p>Le classement oppose des groupes de 30 joueurs réels au maximum. Les groupes peuvent être incomplets. Les points du classement sont gagnés en terminant des niveaux pendant la semaine ; ils sont distincts du total de points affiché dans les statistiques. La semaine de référence prévue commence le lundi à 00 h 00 UTC.</p><ul><li>1re place : 30 jetons</li><li>2e place : 20 jetons</li><li>3e place : 10 jetons</li><li>De la 4e à la 10e place : 5 jetons</li><li>De la 11e à la 30e place : aucun jeton</li></ul><p class="rules-note">Les fonctions de cagnotte, de récompenses et d’aides sont activées progressivement avec le service en ligne. Les règles affichées décrivent le barème prévu ; leur disponibilité dépend de l’activation des services associés.</p>`});
Object.assign(I18N.en,{rulesTitle:"Game rules",rulesContent:`<p><strong>The journey</strong><br>Daily Mind offers up to 5,000 levels. Each level contains three challenges, in this order: observation, mental maths and logic. Play at your own pace; there is no imposed time limit.</p><h3>Game points</h3><ul><li>Observation: <strong>5 points</strong> for a correct answer.</li><li>Mental maths: <strong>10 points</strong> for a correct answer.</li><li>Logic: <strong>15 points</strong> for a correct answer.</li><li>Complete all three challenges correctly: <strong>10 bonus points</strong>.</li></ul><p>A perfect level therefore earns 40 points. Points measure personal progress and are never spent.</p><h3>Tokens and wallet</h3><p>Tokens are Daily Mind’s virtual currency. They are separate from points and are held in your account wallet. Cumulative point milestones award tokens:</p><ul><li>100 points: 5 tokens</li><li>250 points: 5 tokens</li><li>500 points: 8 tokens</li><li>1,000 points: 10 tokens</li><li>2,000 points: 12 tokens</li><li>3,500 points: 15 tokens</li><li>5,000 points: 20 tokens</li><li>From 7,500 points onward, 25 additional tokens every 2,500 points, up to 200,000 points.</li></ul><p>Daily login rewards follow a 7-day consecutive cycle: 1, 2, 3, 4, 5, 7 and 10 tokens. Missing a day resets the streak to day one. The new day is determined using the player’s local time zone.</p><h3>In-game assists</h3><p>The planned costs are 12 tokens to reveal the correct answer and 8 tokens to remove two incorrect answers. Tokens are charged only when an assist is actually used. Purchases require an Internet connection.</p><h3>Weekly leaderboard</h3><p>The leaderboard uses groups of up to 30 real players; groups may be incomplete. Ranking points are earned by completing levels during the week and are separate from the overall points shown in statistics. The planned week starts Monday at 00:00 UTC.</p><ul><li>1st place: 30 tokens</li><li>2nd place: 20 tokens</li><li>3rd place: 10 tokens</li><li>4th to 10th place: 5 tokens</li><li>11th to 30th place: no tokens</li></ul><p class="rules-note">Wallet, reward and assist features are being progressively enabled through the online service. These rules describe the planned system; availability depends on activation of the related services.</p>`});
Object.assign(I18N.de,{rulesTitle:"Spielregeln",rulesContent:`<p><strong>Der Spielverlauf</strong><br>Daily Mind bietet bis zu 5.000 Level. Jedes Level besteht aus drei Aufgaben in dieser Reihenfolge: Beobachtung, Kopfrechnen und Logik. Du spielst in deinem eigenen Tempo, ohne Zeitlimit.</p><h3>Spielpunkte</h3><ul><li>Beobachtung: <strong>5 Punkte</strong> für eine richtige Antwort.</li><li>Kopfrechnen: <strong>10 Punkte</strong> für eine richtige Antwort.</li><li>Logik: <strong>15 Punkte</strong> für eine richtige Antwort.</li><li>Alle drei Aufgaben richtig lösen: <strong>10 Bonuspunkte</strong>.</li></ul><p>Ein perfektes Level bringt somit 40 Punkte. Punkte messen deinen persönlichen Fortschritt und werden nicht ausgegeben.</p><h3>Jetons und Guthaben</h3><p>Jetons sind die virtuelle Währung von Daily Mind. Sie sind von Punkten getrennt und werden im Kontoguthaben gespeichert. Für kumulierte Punktemeilensteine gibt es Jetons:</p><ul><li>100 Punkte: 5 Jetons</li><li>250 Punkte: 5 Jetons</li><li>500 Punkte: 8 Jetons</li><li>1.000 Punkte: 10 Jetons</li><li>2.000 Punkte: 12 Jetons</li><li>3.500 Punkte: 15 Jetons</li><li>5.000 Punkte: 20 Jetons</li><li>Ab 7.500 Punkten gibt es alle 2.500 Punkte weitere 25 Jetons, bis maximal 200.000 Punkte.</li></ul><p>Die tägliche Anmeldebelohnung läuft über 7 aufeinanderfolgende Tage: 1, 2, 3, 4, 5, 7 und 10 Jetons. Ein ausgelassener Tag setzt die Serie auf Tag eins zurück. Der Tageswechsel richtet sich nach der lokalen Zeitzone des Spielers.</p><h3>Spielhilfen</h3><p>Geplant sind 12 Jetons für das Anzeigen der richtigen Antwort und 8 Jetons für das Entfernen zweier falscher Antworten. Jetons werden nur bei tatsächlicher Nutzung abgezogen. Käufe benötigen eine Internetverbindung.</p><h3>Wöchentliche Rangliste</h3><p>Die Rangliste besteht aus Gruppen mit höchstens 30 echten Spielern; Gruppen dürfen unvollständig sein. Ranglistenpunkte werden durch abgeschlossene Level während der Woche gesammelt und sind von den Gesamtpunkten in der Statistik getrennt. Die geplante Ranglistenwoche beginnt montags um 00:00 UTC.</p><ul><li>1. Platz: 30 Jetons</li><li>2. Platz: 20 Jetons</li><li>3. Platz: 10 Jetons</li><li>Platz 4 bis 10: 5 Jetons</li><li>Platz 11 bis 30: keine Jetons</li></ul><p class="rules-note">Guthaben, Belohnungen und Spielhilfen werden schrittweise über den Onlinedienst aktiviert. Diese Regeln beschreiben das geplante System; die Verfügbarkeit hängt von der Aktivierung der zugehörigen Dienste ab.</p>`});
Object.assign(I18N.es,{rulesTitle:"Reglas del juego",rulesContent:`<p><strong>El recorrido</strong><br>Daily Mind ofrece hasta 5.000 niveles. Cada nivel incluye tres pruebas, en este orden: observación, cálculo mental y lógica. Puedes jugar a tu ritmo, sin límite de tiempo obligatorio.</p><h3>Puntos de juego</h3><ul><li>Observación: <strong>5 puntos</strong> por una respuesta correcta.</li><li>Cálculo mental: <strong>10 puntos</strong> por una respuesta correcta.</li><li>Lógica: <strong>15 puntos</strong> por una respuesta correcta.</li><li>Acertar las tres pruebas: <strong>10 puntos extra</strong>.</li></ul><p>Un nivel perfecto suma 40 puntos. Los puntos miden tu progreso personal y no se gastan.</p><h3>Fichas y saldo</h3><p>Las fichas son la moneda virtual de Daily Mind. Son distintas de los puntos y se guardan en el saldo de la cuenta. Los hitos de puntos acumulados conceden fichas:</p><ul><li>100 puntos: 5 fichas</li><li>250 puntos: 5 fichas</li><li>500 puntos: 8 fichas</li><li>1.000 puntos: 10 fichas</li><li>2.000 puntos: 12 fichas</li><li>3.500 puntos: 15 fichas</li><li>5.000 puntos: 20 fichas</li><li>A partir de 7.500 puntos, 25 fichas adicionales cada 2.500 puntos, hasta 200.000 puntos.</li></ul><p>La recompensa diaria de conexión sigue un ciclo de 7 días consecutivos: 1, 2, 3, 4, 5, 7 y 10 fichas. Si se pierde un día, la racha vuelve al día uno. El nuevo día se calcula según la zona horaria local del jugador.</p><h3>Ayudas en el juego</h3><p>Los costes previstos son 12 fichas para revelar la respuesta correcta y 8 fichas para eliminar dos respuestas incorrectas. Solo se cobran cuando se utiliza realmente una ayuda. Las compras requieren conexión a Internet.</p><h3>Clasificación semanal</h3><p>La clasificación utiliza grupos de hasta 30 jugadores reales; los grupos pueden estar incompletos. Los puntos de clasificación se obtienen al completar niveles durante la semana y son distintos del total de puntos de las estadísticas. La semana de referencia prevista comienza el lunes a las 00:00 UTC.</p><ul><li>1.º puesto: 30 fichas</li><li>2.º puesto: 20 fichas</li><li>3.º puesto: 10 fichas</li><li>Del 4.º al 10.º: 5 fichas</li><li>Del 11.º al 30.º: ninguna ficha</li></ul><p class="rules-note">El saldo, las recompensas y las ayudas se activan progresivamente mediante el servicio en línea. Estas reglas describen el sistema previsto; su disponibilidad depende de la activación de los servicios correspondientes.</p>`});

Object.assign(I18N.fr,{walletHistoryButton:"Historique",walletHistoryTitle:"Historique des jetons",walletHistoryLoading:"Chargement des transactions…",walletHistoryEmpty:"Aucune transaction pour le moment.",walletHistoryError:"Impossible de charger l’historique. Réessayez.",walletHistoryLogin:"Connectez-vous pour consulter l’historique de votre cagnotte.",walletHistoryOffline:"Une connexion Internet est nécessaire pour consulter l’historique.",walletHistoryMore:"Charger la suite",walletHistoryClose:"Fermer",walletHistoryDaily:"Récompense de connexion quotidienne",walletHistoryProgress:"Palier de progression",walletHistoryReveal:"Aide : bonne réponse",walletHistoryRemove:"Aide : retrait de deux erreurs",walletHistoryRanking:"Récompense de classement",walletHistoryOther:"Mouvement de jetons",walletHistoryBalance:"Solde après opération",walletHistoryDay:"Jour {day} sur 7",walletHistoryLevel:"Palier de {points} points"});
Object.assign(I18N.en,{walletHistoryButton:"History",walletHistoryTitle:"Token history",walletHistoryLoading:"Loading transactions…",walletHistoryEmpty:"No transactions yet.",walletHistoryError:"Unable to load history. Please try again.",walletHistoryLogin:"Sign in to view your wallet history.",walletHistoryOffline:"An internet connection is required to view history.",walletHistoryMore:"Load more",walletHistoryClose:"Close",walletHistoryDaily:"Daily login reward",walletHistoryProgress:"Progress milestone",walletHistoryReveal:"Boost: reveal answer",walletHistoryRemove:"Boost: remove two wrong answers",walletHistoryRanking:"Leaderboard reward",walletHistoryOther:"Token transaction",walletHistoryBalance:"Balance after transaction",walletHistoryDay:"Day {day} of 7",walletHistoryLevel:"{points}-point milestone"});
Object.assign(I18N.de,{walletHistoryButton:"Verlauf",walletHistoryTitle:"Jeton-Verlauf",walletHistoryLoading:"Transaktionen werden geladen…",walletHistoryEmpty:"Noch keine Transaktionen.",walletHistoryError:"Der Verlauf konnte nicht geladen werden. Bitte erneut versuchen.",walletHistoryLogin:"Melde dich an, um deinen Guthabenverlauf zu sehen.",walletHistoryOffline:"Zum Anzeigen des Verlaufs ist eine Internetverbindung erforderlich.",walletHistoryMore:"Mehr laden",walletHistoryClose:"Schließen",walletHistoryDaily:"Tägliche Anmeldebelohnung",walletHistoryProgress:"Fortschrittsmeilenstein",walletHistoryReveal:"Hilfe: Antwort anzeigen",walletHistoryRemove:"Hilfe: zwei falsche Antworten entfernen",walletHistoryRanking:"Ranglistenbelohnung",walletHistoryOther:"Jeton-Transaktion",walletHistoryBalance:"Guthaben nach Transaktion",walletHistoryDay:"Tag {day} von 7",walletHistoryLevel:"{points}-Punkte-Meilenstein"});
Object.assign(I18N.es,{walletHistoryButton:"Historial",walletHistoryTitle:"Historial de fichas",walletHistoryLoading:"Cargando transacciones…",walletHistoryEmpty:"Todavía no hay transacciones.",walletHistoryError:"No se pudo cargar el historial. Inténtalo de nuevo.",walletHistoryLogin:"Inicia sesión para consultar el historial de tu saldo.",walletHistoryOffline:"Se necesita conexión a Internet para consultar el historial.",walletHistoryMore:"Cargar más",walletHistoryClose:"Cerrar",walletHistoryDaily:"Recompensa diaria de conexión",walletHistoryProgress:"Hito de progreso",walletHistoryReveal:"Ayuda: mostrar respuesta",walletHistoryRemove:"Ayuda: eliminar dos respuestas incorrectas",walletHistoryRanking:"Recompensa de clasificación",walletHistoryOther:"Movimiento de fichas",walletHistoryBalance:"Saldo después de la operación",walletHistoryDay:"Día {day} de 7",walletHistoryLevel:"Hito de {points} puntos"});

let lang=localStorage.getItem("dm_lang")||"fr";
if(!["fr","en","de","es"].includes(lang))lang="fr";
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
const PROFILE_STORE="dailyMind_profile_v1";
const AVATARS={man1:"👨🏻",man2:"🧔🏻",woman1:"👩🏻",woman2:"👩🏽",dog:"🐶",cat:"🐱"};
function loadProfile(){
 try{
  const saved=JSON.parse(localStorage.getItem(PROFILE_STORE)||"{}");
  return {name:typeof saved.name==="string"?saved.name.replace(/[\\x00-\\x1F\\x7F]/g,"").slice(0,20):"",avatar:AVATARS[saved.avatar]?saved.avatar:"man1",photo:typeof saved.photo==="string"&&saved.photo.length<=180000&&/^data:image\\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(saved.photo)?saved.photo:""};
 }catch(e){return {name:"",avatar:"man1",photo:""}}
}
let profile=loadProfile();
function persistProfile(){
 try{localStorage.setItem(PROFILE_STORE,JSON.stringify(profile));return true}
 catch(e){setProfileStatus(t("profilePhotoError"),true);return false}
}
function setProfileStatus(message,error=false){
 const el=$("profileStatus");if(!el)return;el.textContent=message;el.classList.toggle("error",error);
}
function renderProfile(){
 if(!$("profileName"))return;
 $("profileName").value=profile.name;
 $("profileName").placeholder=t("profileNamePlaceholder");
 $("profileNameLabel").textContent=t("profileNameLabel");
 $("profileSaveBtn").textContent=t("profileSave");
 $("profileChooseAvatar").textContent=t("profileChooseAvatar");
 $("profilePhotoBtn").textContent=t("profilePhoto");
 $("profilePhotoHint").textContent=t("profilePhotoHint");
 $("accountWelcome").textContent=profile.name||t("profileDefault");
 $("homeProfileName").textContent=profile.name||t("profileDefault");
 $("homeProfileCaption").textContent=t("profileHomeCaption");
 const homeAvatar=$("homeProfileAvatar");homeAvatar.replaceChildren();
 if(profile.photo){const homeImg=document.createElement("img");homeImg.src=profile.photo;homeImg.alt="";homeAvatar.appendChild(homeImg)}else{homeAvatar.textContent=AVATARS[profile.avatar]||AVATARS.man1}
 const preview=$("accountAvatarPreview");
 preview.replaceChildren();
 if(profile.photo){const img=document.createElement("img");img.src=profile.photo;img.alt=t("profilePhoto");preview.appendChild(img)}
 else{preview.textContent=AVATARS[profile.avatar]||AVATARS.man1}
 document.querySelectorAll(".avatar-option").forEach(button=>{
  const id=button.dataset.avatar;button.classList.toggle("active",!profile.photo&&id===profile.avatar);
  button.setAttribute("aria-pressed",String(!profile.photo&&id===profile.avatar));
  button.setAttribute("aria-label",t("avatar"+id.charAt(0).toUpperCase()+id.slice(1)));
 });
}
function saveProfileName(){
 const value=$("profileName").value.trim().replace(/[\x00-\x1F\x7F]/g,"").slice(0,20);
 if(!value){setProfileStatus(t("profileNameRequired"),true);return}
 profile.name=value;
 if(persistProfile()){renderProfile();setProfileStatus(t("profileSaved"))}
}
function chooseProfileAvatar(id){
 if(!AVATARS[id])return;
 profile.avatar=id;profile.photo="";
 if(persistProfile()){renderProfile();setProfileStatus(t("profileSaved"))}
}
function importProfilePhoto(file){
 if(!file)return;
 if(!file.type.startsWith("image/")){setProfileStatus(t("profilePhotoError"),true);return}
 if(file.size>8*1024*1024){setProfileStatus(t("profilePhotoTooLarge"),true);return}
 const reader=new FileReader();
 reader.onload=()=>{
  const image=new Image();
  image.onload=()=>{
   const scale=Math.min(1,320/Math.max(image.width,image.height));
   const canvas=document.createElement("canvas");
   canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));
   const ctx=canvas.getContext("2d");ctx.drawImage(image,0,0,canvas.width,canvas.height);
   try{
    profile.photo=canvas.toDataURL("image/jpeg",0.78);
    if(persistProfile()){renderProfile();setProfileStatus(t("profileSaved"))}
   }catch(e){setProfileStatus(t("profilePhotoError"),true)}
  };
  image.onerror=()=>setProfileStatus(t("profilePhotoError"),true);
  image.src=reader.result;
 };
 reader.onerror=()=>setProfileStatus(t("profilePhotoError"),true);
 reader.readAsDataURL(file);
}


const SUPABASE_URL="https://ekqyitjmghuzzfgxrdlr.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_P307wz10fw0oCddQ5OZWpA_gjTxKNNQ";
const APP_REDIRECT_URL="https://estradeapplications.github.io/daily-mind/";
let supabaseClient=null,supabaseLoadPromise=null,authUser=null,authStatusKey="authStarting",authStatusDetail="";
let walletState={balance:0,streak:0,last_login_date:null,timezone:null},walletBusy=false,walletAttemptedUser=null,progressRewardsReady=false,progressRewardBusy=false;
let syncState={status:"idle",revision:null,updatedAt:null,detail:""},syncRemotePayload=null,syncBusy=false;
const SYNC_COPY={
fr:{title:"Synchronisation du compte",check:"Vérifier la synchronisation",upload:"Envoyer cette sauvegarde",download:"Récupérer la sauvegarde en ligne",idle:"Connectez-vous pour vérifier vos données.",checking:"Vérification des données du compte…",noRemote:"Aucune sauvegarde en ligne. Vous pouvez envoyer les données de cet appareil.",same:"Cet appareil et le compte en ligne possèdent les mêmes données.",conflict:"Les données locales et en ligne sont différentes. Choisissez laquelle conserver.",invalid:"La sauvegarde en ligne est illisible ou incompatible. Aucune donnée n'a été modifiée.",error:"Impossible de vérifier la synchronisation. Vérifiez votre connexion puis réessayez.",uploading:"Envoi de la sauvegarde…",uploaded:"Sauvegarde envoyée. Vos données sont synchronisées.",downloading:"Récupération de la sauvegarde…",downloaded:"Sauvegarde récupérée. Une copie locale précédente a été conservée.",sizeError:"La sauvegarde est trop volumineuse pour être envoyée. Votre copie locale reste intacte.",backupError:"Impossible de créer une copie de sécurité locale. Rien n’a été remplacé.",revision:"Révision en ligne",confirmUpload:"Remplacer la sauvegarde en ligne par les données de cet appareil ?",confirmDownload:"Remplacer les données de cet appareil par la sauvegarde en ligne ? Une copie de sécurité locale sera créée avant le remplacement."},
en:{title:"Account synchronisation",check:"Check synchronisation",upload:"Send this backup",download:"Restore online backup",idle:"Sign in to check your data.",checking:"Checking account data…",noRemote:"No online backup exists. You can send this device's data.",same:"This device and the online account contain the same data.",conflict:"Local and online data differ. Choose which copy to keep.",invalid:"The online backup is unreadable or incompatible. No data was changed.",error:"Could not check synchronisation. Check your connection and try again.",uploading:"Sending backup…",uploaded:"Backup sent. Your data is synchronised.",downloading:"Restoring backup…",downloaded:"Backup restored. A previous local copy was preserved.",sizeError:"The backup is too large to send. Your local copy remains intact.",backupError:"Could not create a local safety copy. Nothing was replaced.",revision:"Online revision",confirmUpload:"Replace the online backup with this device's data?",confirmDownload:"Replace this device's data with the online backup? A local safety copy will be created first."},
de:{title:"Kontosynchronisierung",check:"Synchronisierung prüfen",upload:"Diese Sicherung senden",download:"Online-Sicherung wiederherstellen",idle:"Melde dich an, um deine Daten zu prüfen.",checking:"Kontodaten werden geprüft…",noRemote:"Keine Online-Sicherung vorhanden. Du kannst die Daten dieses Geräts senden.",same:"Dieses Gerät und das Online-Konto enthalten dieselben Daten.",conflict:"Lokale und Online-Daten unterscheiden sich. Wähle, welche Version erhalten bleiben soll.",invalid:"Die Online-Sicherung ist nicht lesbar oder inkompatibel. Es wurden keine Daten geändert.",error:"Synchronisierung konnte nicht geprüft werden. Prüfe die Verbindung.",uploading:"Sicherung wird gesendet…",uploaded:"Sicherung gesendet. Deine Daten sind synchronisiert.",downloading:"Sicherung wird wiederhergestellt…",downloaded:"Sicherung wiederhergestellt. Eine lokale Sicherheitskopie wurde erstellt.",sizeError:"Die Sicherung ist zu groß zum Senden. Die lokale Kopie bleibt erhalten.",backupError:"Lokale Sicherheitskopie konnte nicht erstellt werden. Nichts wurde ersetzt.",revision:"Online-Version",confirmUpload:"Online-Sicherung durch die Daten dieses Geräts ersetzen?",confirmDownload:"Daten dieses Geräts durch die Online-Sicherung ersetzen? Zuvor wird eine lokale Sicherheitskopie erstellt."},
es:{title:"Sincronización de la cuenta",check:"Comprobar sincronización",upload:"Enviar esta copia",download:"Restaurar copia en línea",idle:"Inicia sesión para comprobar tus datos.",checking:"Comprobando los datos de la cuenta…",noRemote:"No hay copia en línea. Puedes enviar los datos de este dispositivo.",same:"Este dispositivo y la cuenta en línea tienen los mismos datos.",conflict:"Los datos locales y en línea son diferentes. Elige cuál conservar.",invalid:"La copia en línea no se puede leer o no es compatible. No se han modificado datos.",error:"No se pudo comprobar la sincronización. Comprueba la conexión.",uploading:"Enviando copia…",uploaded:"Copia enviada. Tus datos están sincronizados.",downloading:"Restaurando copia…",downloaded:"Copia restaurada. Se ha conservado una copia local anterior.",sizeError:"La copia es demasiado grande para enviarla. La copia local permanece intacta.",backupError:"No se pudo crear una copia de seguridad local. No se ha sustituido nada.",revision:"Revisión en línea",confirmUpload:"¿Sustituir la copia en línea por los datos de este dispositivo?",confirmDownload:"¿Sustituir los datos de este dispositivo por la copia en línea? Primero se creará una copia de seguridad local."}
};
Object.assign(SYNC_COPY.fr,{local:"Sur cet appareil",online:"En ligne",levelLabel:"niveau",pointsLabel:"points cumulés",profileLabel:"pseudo",checkedAt:"contrôle effectué à",technicalError:"Détail technique :"});
Object.assign(SYNC_COPY.en,{local:"On this device",online:"Online",levelLabel:"level",pointsLabel:"total points",profileLabel:"username",checkedAt:"checked at",technicalError:"Technical detail:"});
Object.assign(SYNC_COPY.de,{local:"Auf diesem Gerät",online:"Online",levelLabel:"Level",pointsLabel:"Gesamtpunkte",profileLabel:"Benutzername",checkedAt:"geprüft um",technicalError:"Technisches Detail:"});
Object.assign(SYNC_COPY.es,{local:"En este dispositivo",online:"En línea",levelLabel:"nivel",pointsLabel:"puntos totales",profileLabel:"apodo",checkedAt:"comprobado a las",technicalError:"Detalle técnico:"});
const syncText=key=>(SYNC_COPY[lang]&&SYNC_COPY[lang][key])||SYNC_COPY.en[key]||key;
function renderSyncUI(){
 const panel=$("syncPanel");if(!panel)return;
 panel.classList.toggle("hidden",!authUser);
 $("syncTitle").textContent=syncText("title");$("syncCheckBtn").textContent=syncText("check");
 $("syncUploadBtn").textContent=syncText("upload");$("syncDownloadBtn").textContent=syncText("download");
 $("syncStatus").textContent=syncText(syncState.status)+(syncState.detail?" "+syncState.detail:"");
 $("syncRevision").textContent=syncState.revision?syncText("revision")+" "+syncState.revision:"";
 $("syncUploadBtn").classList.toggle("hidden",!["noRemote","conflict"].includes(syncState.status));
 $("syncDownloadBtn").classList.toggle("hidden",syncState.status!=="conflict");
 $("syncCheckBtn").disabled=syncBusy;$("syncUploadBtn").disabled=syncBusy;$("syncDownloadBtn").disabled=syncBusy;
 $("syncStatus").classList.toggle("error",["error","invalid","backupError","sizeError"].includes(syncState.status));
}
function setSyncState(status,detail=""){syncState={...syncState,status,detail};renderSyncUI()}
function cloneJSON(value){return JSON.parse(JSON.stringify(value))}
function canonicalJSON(value){
 if(Array.isArray(value))return "["+value.map(canonicalJSON).join(",")+"]";
 if(value&&typeof value==="object")return "{"+Object.keys(value).sort().map(key=>JSON.stringify(key)+":"+canonicalJSON(value[key])).join(",")+"}";
 return JSON.stringify(value);
}
function localSyncPayload(){return {data:cloneJSON(data),profile:cloneJSON(profile)}}
function normalizedSyncPayload(payload){
 if(!payload||typeof payload!=="object"||!payload.data||typeof payload.data!=="object"||!payload.profile||typeof payload.profile!=="object")throw new Error("Invalid account backup");
 const normalizedData=normalizeImportedData(cloneJSON(payload.data)),source=payload.profile;
 const normalizedProfile={name:typeof source.name==="string"?source.name.slice(0,20):"",avatar:AVATARS[source.avatar]?source.avatar:"man1",photo:typeof source.photo==="string"&&source.photo.startsWith("data:image/")?source.photo:""};
 return {data:normalizedData,profile:normalizedProfile};
}
function syncDeviceSummary(payload,label){
 const campaign=payload&&payload.data&&payload.data.campaign||{};
 const person=payload&&payload.profile&&typeof payload.profile.name==="string"&&payload.profile.name.trim()?payload.profile.name.trim():"—";
 return syncText(label)+": "+syncText("levelLabel")+" "+(Number(campaign.level)||1)+", "+syncText("pointsLabel")+" "+(Number(campaign.points)||0).toLocaleString(({fr:"fr-FR",en:"en-US",de:"de-DE",es:"es-ES"})[lang]||"fr-FR")+", "+syncText("profileLabel")+" "+person;
}
function syncCheckedTime(){
 return new Date().toLocaleTimeString(({fr:"fr-FR",en:"en-US",de:"de-DE",es:"es-ES"})[lang]||"fr-FR",{hour:"2-digit",minute:"2-digit"});
}
function syncTechnicalError(error){
 const parts=[];
 if(error&&error.code)parts.push("code "+String(error.code));
 if(error&&error.message)parts.push(String(error.message));
 if(error&&error.details)parts.push(String(error.details));
 if(error&&error.hint)parts.push("hint: "+String(error.hint));
 return syncText("technicalError")+" "+(parts.join(" — ")||"Unknown error").slice(0,320);
}
async function checkAccountSync(){
 if(!authUser||syncBusy)return;
 syncBusy=true;setSyncState("checking");
 try{
  const client=await loadSupabaseClient();
  const result=await client.from("account_sync").select("payload,revision,updated_at").eq("user_id",authUser.id).maybeSingle();
  if(result.error)throw result.error;
  const local=normalizedSyncPayload(localSyncPayload());
  if(!result.data){
   syncRemotePayload=null;
   syncState={status:"noRemote",revision:null,updatedAt:null,detail:syncDeviceSummary(local,"local")+" · "+syncText("checkedAt")+" "+syncCheckedTime()};
  }else{
   const remote=normalizedSyncPayload(result.data.payload);syncRemotePayload=remote;
   const localPoints=Number(local.data.campaign.points)||0,remotePoints=Number(remote.data.campaign.points)||0;
   const same=canonicalJSON(local)===canonicalJSON(remote)&&localPoints===remotePoints;
   const detail=syncDeviceSummary(local,"local")+" · "+syncDeviceSummary(remote,"online")+" · "+syncText("checkedAt")+" "+syncCheckedTime();
   syncState={status:same?"same":"conflict",revision:Number(result.data.revision),updatedAt:result.data.updated_at||null,detail};
  }
 }catch(error){
  syncState={status:error&&error.message==="Invalid account backup"?"invalid":"error",revision:syncState.revision,updatedAt:syncState.updatedAt,detail:syncTechnicalError(error)};
 }finally{syncBusy=false;renderSyncUI()}
}
async function uploadLocalSync(){
 if(!authUser||syncBusy||!["noRemote","conflict"].includes(syncState.status))return;
 if(syncState.status==="conflict"&&!confirm(syncText("confirmUpload")))return;
 const expectedRevision=syncState.revision;syncBusy=true;setSyncState("uploading");
 let recheck=false;
 try{
  const payload=localSyncPayload(),encoded=JSON.stringify(payload);
  if(new Blob([encoded]).size>1500000){setSyncState("sizeError");return}
  const client=await loadSupabaseClient();
  const result=await client.rpc("save_account_sync",{p_payload:payload,p_expected_revision:expectedRevision});
  if(result.error)throw result.error;
  const row=Array.isArray(result.data)?result.data[0]:result.data;
  if(row&&row.saved){
   syncRemotePayload=normalizedSyncPayload(payload);
   syncState={status:"uploaded",revision:Number(row.current_revision),updatedAt:row.current_updated_at||null,detail:""};
  }else{
   syncState={status:"conflict",revision:row&&row.current_revision?Number(row.current_revision):null,updatedAt:row&&row.current_updated_at||null,detail:""};
   recheck=true;
  }
 }catch(error){syncState={status:"error",revision:expectedRevision,updatedAt:syncState.updatedAt,detail:""}}
 finally{syncBusy=false;renderSyncUI()}
 if(recheck)await checkAccountSync();
}
async function downloadRemoteSync(){
 if(!authUser||syncBusy||syncState.status!=="conflict"||!syncRemotePayload)return;
 if(!confirm(syncText("confirmDownload")))return;
 syncBusy=true;setSyncState("downloading");
 const previousData=data,previousProfile=profile;
 const previousDataRaw=localStorage.getItem(STORE),previousProfileRaw=localStorage.getItem(PROFILE_STORE);
 let backupCreated=false;
 try{
  const backup={createdAt:new Date().toISOString(),data:localSyncPayload()};
  const backupKey="dailyMind_pre_sync_backup_"+Date.now();
  localStorage.setItem(backupKey,JSON.stringify(backup));backupCreated=true;
  const restored=normalizedSyncPayload(syncRemotePayload);
  data=restored.data;profile=restored.profile;save();
  if(!persistProfile())throw new Error("Local profile storage failed");
  renderProfile();renderHome();renderStats();
  syncState={status:"downloaded",revision:syncState.revision,updatedAt:syncState.updatedAt,detail:""};
 }catch(error){
  data=previousData;profile=previousProfile;
  try{if(previousDataRaw===null)localStorage.removeItem(STORE);else localStorage.setItem(STORE,previousDataRaw)}catch(e){}
  try{if(previousProfileRaw===null)localStorage.removeItem(PROFILE_STORE);else localStorage.setItem(PROFILE_STORE,previousProfileRaw)}catch(e){}
  syncState={status:backupCreated?"error":"backupError",revision:syncState.revision,updatedAt:syncState.updatedAt,detail:""};
  renderProfile();renderHome();renderStats();
 }finally{syncBusy=false;renderSyncUI()}
}
function setAuthStatus(key,detail=""){authStatusKey=key;authStatusDetail=detail;renderAuthUI()}
function renderAuthUI(){
 if(!$("authStatus"))return;
 $("authTitle").textContent=t("authTitle");$("authIntro").textContent=t("authIntro");
 $("authEmailLabel").textContent=t("authEmail");$("authPasswordLabel").textContent=t("authPassword");
 $("authSignInBtn").textContent=t("authSignIn");$("authSignUpBtn").textContent=t("authSignUp");$("authSignOutBtn").textContent=t("authSignOut");
 $("authHelp").textContent=t("authHelp");
 $("authStatus").textContent=authUser?t("authConnected")+" "+(authUser.email||""):t(authStatusKey);
 if(authStatusDetail)$("authStatus").textContent+=" "+authStatusDetail;
 $("authStatus").classList.toggle("error",!authUser&&!!authStatusDetail&&authStatusKey==="authError");
 $("authStatus").classList.toggle("connected",!!authUser);
 renderSyncUI();
 $("authSignInBtn").classList.toggle("hidden",!!authUser);$("authSignUpBtn").classList.toggle("hidden",!!authUser);$("authSignOutBtn").classList.toggle("hidden",!authUser);
}
async function loadSupabaseClient(){
 if(supabaseClient)return supabaseClient;
 if(!supabaseLoadPromise){
  supabaseLoadPromise=new Promise((resolve,reject)=>{
   if(window.supabase&&window.supabase.createClient){resolve();return}
   const script=document.createElement("script");script.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";script.async=true;
   script.onload=()=>window.supabase&&window.supabase.createClient?resolve():reject(new Error("Supabase SDK unavailable"));
   script.onerror=()=>reject(new Error("Unable to load Supabase SDK"));document.head.appendChild(script);
  });
 }
 await supabaseLoadPromise;
 if(!supabaseClient){
  supabaseClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const sessionResult=await supabaseClient.auth.getSession();if(sessionResult.error)throw sessionResult.error;
  authUser=sessionResult.data.session?sessionResult.data.session.user:null;
  supabaseClient.auth.onAuthStateChange((event,session)=>{authUser=session?session.user:null;authStatusKey=authUser?"authConnected":"authNotConnected";authStatusDetail="";renderAuthUI();if(authUser&&event==="SIGNED_IN"){checkAccountSync();refreshWalletAndClaim()}if(!authUser){walletAttemptedUser=null;progressRewardsReady=false;walletState={balance:0,streak:0,last_login_date:null,timezone:null};renderWalletBalance()}});
 }
 return supabaseClient;
}
function renderWalletBalance(){
 const node=$("homeWalletBalance");
 if(node){const balance=Math.max(0,Number(walletState.balance)||0);node.textContent=balance+" "+(balance===1?t("tokenOne"):t("tokenMany"));}
 renderLoginRewardProgress();renderBonus();renderGameAids();
}
let walletHistoryOffset=0,walletHistoryHasMore=true,walletHistoryBusy=false;
function walletHistoryDescription(item){
 const meta=item.metadata&&typeof item.metadata==="object"?item.metadata:{};
 if(item.transaction_type==="daily_login")return t("walletHistoryDaily")+" · "+t("walletHistoryDay").replace("{day}",String(meta.streak_day||"?"));
 if(item.transaction_type==="progress_milestone")return t("walletHistoryProgress")+" · "+t("walletHistoryLevel").replace("{points}",Number(meta.milestone_points||item.reference_key).toLocaleString(LOCALES[lang]||"en-US"));
 if(item.transaction_type==="boost_use")return meta.boost==="reveal_answer"?t("walletHistoryReveal"):meta.boost==="remove_two_wrong"?t("walletHistoryRemove"):t("walletHistoryOther");
 if(item.transaction_type==="ranking_reward")return t("walletHistoryRanking");
 return t("walletHistoryOther");
}
function renderWalletHistoryRows(rows,append=false){
 const list=$("walletHistoryList");
 if(!append)list.innerHTML="";
 rows.forEach(item=>{
  const row=document.createElement("article");row.className="wallet-history-row";
  const copy=document.createElement("span");copy.className="wallet-history-copy";
  const title=document.createElement("strong");title.textContent=walletHistoryDescription(item);
  const meta=document.createElement("small");
  const date=new Date(item.created_at);
  meta.textContent=(Number.isNaN(date.getTime())?"":date.toLocaleString(LOCALES[lang]||"fr-FR",{dateStyle:"medium",timeStyle:"short"}))+" · "+t("walletHistoryBalance")+": "+Number(item.balance_after||0);
  copy.append(title,meta);
  const amount=document.createElement("strong");amount.className="wallet-history-amount "+(Number(item.amount)>=0?"is-credit":"is-debit");
  const value=Number(item.amount)||0;amount.textContent=(value>0?"+":"")+value+" "+(Math.abs(value)===1?t("tokenOne"):t("tokenMany"));
  row.append(copy,amount);list.append(row);
 });
}
async function loadWalletHistory(reset=false){
 const panel=$("walletHistoryPanel"),message=$("walletHistoryMessage"),more=$("walletHistoryMore");
 if(walletHistoryBusy)return;
 if(!authUser){message.textContent=t("walletHistoryLogin");more.classList.add("hidden");return}
 if(!navigator.onLine){message.textContent=t("walletHistoryOffline");more.classList.add("hidden");return}
 if(reset){walletHistoryOffset=0;walletHistoryHasMore=true;$("walletHistoryList").innerHTML=""}
 walletHistoryBusy=true;message.textContent=t("walletHistoryLoading");more.disabled=true;
 try{
  const client=await loadSupabaseClient();
  const response=await client.rpc("dm_get_wallet_history",{p_limit:30,p_offset:walletHistoryOffset});
  if(response.error)throw response.error;
  const rows=Array.isArray(response.data)?response.data:[];
  renderWalletHistoryRows(rows,!reset);
  walletHistoryOffset+=rows.length;walletHistoryHasMore=rows.length===30;
  message.textContent=walletHistoryOffset===0?t("walletHistoryEmpty"):"";
  more.classList.toggle("hidden",!walletHistoryHasMore);
 }catch(error){
  console.warn("Daily Mind wallet history unavailable:",error&&error.message?error.message:error);
  message.textContent=t("walletHistoryError");more.classList.add("hidden");
 }finally{walletHistoryBusy=false;more.disabled=false}
}
function toggleWalletHistory(open){
 const panel=$("walletHistoryPanel"),button=$("walletHistoryBtn");
 panel.classList.toggle("hidden",!open);button.setAttribute("aria-expanded",String(open));
 if(open)loadWalletHistory(true);
}
function renderBonus(){
 const balance=Math.max(0,Number(walletState.balance)||0);
 $("bonusWalletLabel").textContent=t("bonusWalletLabel");$("walletHistoryBtn").textContent=t("walletHistoryButton");$("walletHistoryTitle").textContent=t("walletHistoryTitle");$("walletHistoryMore").textContent=t("walletHistoryMore");$("walletHistoryClose").setAttribute("aria-label",t("walletHistoryClose"));$("bonusWalletBalance").textContent=balance+" "+(balance===1?t("tokenOne"):t("tokenMany"));
 $("bonusWalletStatus").textContent=!authUser?t("bonusStatusLogin"):!navigator.onLine?t("bonusStatusOffline"):t("bonusStatusConnected");
 $("bonusIntro").textContent=t("bonusIntro");$("bonusAidsHeading").textContent=t("bonusAidsHeading");
 $("bonusRevealTitle").textContent=t("bonusRevealTitle");$("bonusRevealDescription").textContent=t("bonusRevealDescription");$("bonusRemoveTitle").textContent=t("bonusRemoveTitle");$("bonusRemoveDescription").textContent=t("bonusRemoveDescription");
 $("bonusHowTitle").textContent=t("bonusHowTitle");$("bonusDailyTitle").textContent=t("bonusDailyTitle");$("bonusDailyDescription").textContent=t("bonusDailyDescription");
 $("bonusProgressTitle").textContent=t("bonusProgressTitle");$("bonusProgressDescription").textContent=t("bonusProgressDescription");$("bonusRankTitle").textContent=t("bonusRankTitle");$("bonusRankDescription").textContent=t("bonusRankDescription");
 const progressStatus=$("bonusProgressStatus"),currentPoints=Math.max(0,Math.min(200000,Math.floor(Number(data.campaign.points)||0))),nextMilestone=PROGRESS_MILESTONES.find(item=>item.points>currentPoints);
 if(progressStatus){if(!authUser)progressStatus.textContent=t("bonusProgressLogin");else if(!navigator.onLine)progressStatus.textContent=t("bonusProgressOffline");else if(!nextMilestone)progressStatus.textContent=t("bonusProgressComplete");else progressStatus.textContent=t("bonusProgressStatus").replace("{points}",currentPoints.toLocaleString(LOCALES[lang]||"en-US")).replace("{next}",nextMilestone.points.toLocaleString(LOCALES[lang]||"en-US")).replace("{tokens}",String(nextMilestone.reward));}
 $("bonusUpcomingLabel").textContent=progressRewardsReady?t("bonusActive"):t("bonusNeedsActivation");$("bonusUpcomingRankLabel").textContent=t("bonusUpcoming");$("bonusSettingsBtn").textContent=t("bonusSettings");
}
async function claimProgressRewards(){
 if(!authUser||!navigator.onLine||progressRewardBusy)return;
 progressRewardBusy=true;
 try{
  const client=await loadSupabaseClient(),timezone=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";
  const points=Math.max(0,Math.min(200000,Math.floor(Number(data.campaign.points)||0)));
  const response=await client.rpc("dm_claim_progress_rewards",{p_total_points:points,p_timezone:timezone});
  if(response.error)throw response.error;
  const result=response.data||{};
  if(result.ok!==true)throw new Error("Progress reward claim was not confirmed");
  progressRewardsReady=true;
  if(Number.isFinite(Number(result.balance)))walletState.balance=Math.max(0,Number(result.balance));
  renderWalletBalance();
 }catch(error){
  progressRewardsReady=false;
  console.warn("Daily Mind progress rewards unavailable:",error&&error.message?error.message:error);
  renderBonus();
 }finally{progressRewardBusy=false}
}
async function refreshBonusWallet(){
 if(!authUser){renderBonus();return}
 try{const client=await loadSupabaseClient(),status=await client.rpc("dm_get_wallet_status");if(status.error)throw status.error;const info=status.data||{};walletState={balance:Number(info.balance)||0,streak:Number(info.streak)||0,last_login_date:info.last_login_date||null,timezone:info.timezone||null};renderWalletBalance();await claimProgressRewards()}
 catch(error){$("bonusWalletStatus").textContent=t("bonusStatusOffline");console.warn("Daily Mind bonus wallet unavailable:",error&&error.message?error.message:error)}
}
function renderGameAids(){
 const run=data.campaign.run,available=!!(run&&currentQuestion&&Number.isInteger(run.index)&&run.index>=0&&run.index<3),state=available&&run.aids&&run.aids[run.index]?run.aids[run.index]:{},answered=available&&!!run.answers[run.index],online=!!navigator.onLine;
 const reveal=$("aidRevealBtn"),remove=$("aidRemoveBtn"),hint=$("gameAidsHint");if(!reveal||!remove||!hint)return;
 reveal.disabled=!available||answered||!authUser||!online||walletBusy||!!state.reveal_answer||Number(walletState.balance)<12;
 remove.disabled=!available||answered||!authUser||!online||walletBusy||!!state.remove_two_wrong||Number(walletState.balance)<8;
 $("gameAidsTitle").textContent=t("gameAidsTitle");$("aidRevealLabel").textContent=t("aidRevealLabel");$("aidRemoveLabel").textContent=t("aidRemoveLabel");
 hint.textContent=!authUser?t("boostNeedLogin"):!online?t("boostOffline"):walletBusy?t("boostBusy"):Number(walletState.balance)<8?t("boostInsufficient").replace("{cost}","8"):t("gameAidsHint");
 reveal.classList.toggle("is-used",!!state.reveal_answer);remove.classList.toggle("is-used",!!state.remove_two_wrong);
}
async function useBoost(kind){
 const run=data.campaign.run,index=run&&run.index;
 if(!authUser){$("feedback").textContent=t("boostNeedLogin");$("feedback").className="feedback bad";return}
 if(!navigator.onLine){$("feedback").textContent=t("boostOffline");$("feedback").className="feedback bad";return}
 if(!run||!currentQuestion||!Number.isInteger(index)||index<0||index>2||run.answers[index])return;
 const cost=kind==="reveal_answer"?12:kind==="remove_two_wrong"?8:0;if(!cost)return;
 run.aids=run.aids&&typeof run.aids==="object"?run.aids:{};
 run.aids[index]=run.aids[index]&&typeof run.aids[index]==="object"?run.aids[index]:{};
 if(run.aids[index][kind])return;
 const button=kind==="reveal_answer"?$("aidRevealBtn"):$("aidRemoveBtn");button.disabled=true;
 try{
  const client=await loadSupabaseClient(),referenceKey=[run.seed,run.level,index,kind].join(":");
  const response=await client.rpc("dm_use_boost",{p_boost:kind,p_reference_key:referenceKey});if(response.error)throw response.error;
  const result=response.data||{};if(Number.isFinite(Number(result.balance)))walletState.balance=Math.max(0,Number(result.balance));
  if(!result.used&&!result.already_used){if(result.reason==="insufficient_balance")throw new Error(t("boostInsufficient").replace("{cost}",String(cost)));throw new Error(result.message||"Transaction refused")}
  if(kind==="reveal_answer"){
   run.aids[index].reveal_answer=true;selected=currentQuestion.answer;
   run.answers[index]={type:currentQuestion.type,difficulty:run.difficulties[index],good:false,points:0,selected:selected,assisted:"reveal_answer"};
   document.querySelectorAll(".answer-option").forEach(option=>{option.disabled=true;if(option.dataset.answer===currentQuestion.answer)option.classList.add("correct")});
   $("validateBtn").classList.add("hidden");$("nextBtn").classList.remove("hidden");$("nextBtn").textContent=t("continue");
   $("feedback").textContent=t("boostRevealed");$("feedback").className="feedback";markActiveDay();save();
  }else{
   const wrong=[...document.querySelectorAll(".answer-option")].filter(option=>option.dataset.answer!==currentQuestion.answer).slice(0,2);
   if(wrong.length!==2)throw new Error("Unable to identify two incorrect options");
   const removedOptions=wrong.map(option=>option.dataset.answer);run.aids[index].remove_two_wrong=true;run.aids[index].removedOptions=removedOptions;
   wrong.forEach(option=>{option.hidden=true});$("feedback").textContent=t("boostRemoved");$("feedback").className="feedback";save();
  }
  renderWalletBalance();
 }catch(error){
  const detail=error&&error.message?error.message:String(error),missing=/dm_use_boost|schema cache|function .* does not exist/i.test(detail);
  $("feedback").textContent=missing?t("boostMigrationNeeded"):t("boostError")+detail;$("feedback").className="feedback bad";
 }finally{renderGameAids();renderBonus()}
}
function renderLoginRewardProgress(){
 const title=$("loginRewardTitle"),dayLabel=$("loginRewardDay"),next=$("loginRewardNext"),track=$("loginRewardTrack");
 if(!title||!dayLabel||!next||!track)return;
 const streak=Math.max(0,Math.min(7,Math.floor(Number(walletState.streak)||0)));
 title.textContent=t("loginRewardTitle");dayLabel.textContent=t("loginRewardDay").replace("{day}",String(streak));
 track.innerHTML=Array.from({length:7},(_,i)=>{const day=i+1,done=day<=streak;return '<span class="login-reward-step'+(done?" is-complete":"")+(day===7?" is-final":"")+'" aria-label="'+day+'">'+(done?"✓":day)+'</span>';}).join("");
 if(!authUser)next.textContent=t("loginRewardSignIn");else if(streak===7)next.textContent=t("loginRewardComplete");else{const amount=[1,2,3,4,5,7,10][streak];next.textContent=t("loginRewardNext").replace("{amount}",String(amount)).replace("{token}",amount===1?t("tokenOne"):t("tokenMany"));}
}
function closeDailyReward(){
 $("dailyRewardModal").classList.add("hidden");
}
function showDailyReward(info){
 const reward=Math.max(0,Number(info.reward)||0),streak=Math.max(1,Math.min(7,Number(info.streak)||1));
 $("dailyRewardTitle").textContent=t("dailyRewardTitle");
 $("dailyRewardIntro").textContent=t("dailyRewardIntro");
 $("dailyRewardAmount").textContent="+"+reward+" "+(reward===1?t("tokenOne"):t("tokenMany"));
 $("dailyRewardDay").textContent=t("dailyRewardDay").replace("{day}",String(streak));
 $("dailyRewardBalanceLabel").textContent=t("dailyRewardBalance");
 $("dailyRewardBalance").textContent=Math.max(0,Number(info.balance)||0)+" "+(Number(info.balance)===1?t("tokenOne"):t("tokenMany"));
 $("dailyRewardCloseBtn").textContent=t("dailyRewardClose");
 $("dailyRewardModal").classList.remove("hidden");
 $("dailyRewardCloseBtn").focus();
}
async function refreshWalletAndClaim(){
 if(!authUser||walletBusy||walletAttemptedUser===authUser.id)return;
 const userId=authUser.id;walletAttemptedUser=userId;walletBusy=true;
 try{
  const client=await loadSupabaseClient();
  const timezone=Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC";
  const claim=await client.rpc("dm_claim_daily_login",{p_timezone:timezone});
  if(claim.error)throw claim.error;
  const claimInfo=claim.data||{};
  if(claimInfo.claimed){
   walletState={balance:Number(claimInfo.balance)||0,streak:Number(claimInfo.streak)||0,last_login_date:claimInfo.local_date||null,timezone:claimInfo.timezone||timezone};
   renderWalletBalance();
   showDailyReward(claimInfo);
  }
  const status=await client.rpc("dm_get_wallet_status");
  if(status.error)throw status.error;
  const info=status.data||{};
  walletState={balance:Number(info.balance)||0,streak:Number(info.streak)||0,last_login_date:info.last_login_date||null,timezone:info.timezone||timezone};
  renderWalletBalance();
  if(claimInfo.claimed){
   $("dailyRewardBalance").textContent=walletState.balance+" "+(walletState.balance===1?t("tokenOne"):t("tokenMany"));
  }
  await claimProgressRewards();
 }catch(error){
  console.warn("Daily Mind wallet unavailable:",error&&error.message?error.message:error);
 }finally{
  walletBusy=false;
 }
}

async function initializeAuth(){
 renderAuthUI();
 try{await loadSupabaseClient();setAuthStatus(authUser?"authConnected":"authNotConnected");if(authUser){await checkAccountSync();await refreshWalletAndClaim()}}
 catch(error){setAuthStatus("authUnavailable",error&&error.message?error.message:"")}
}
async function performAuth(action){
 const email=$("authEmail").value.trim(),password=$("authPassword").value;
 if(action!=="signOut"){
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setAuthStatus("authEmailRequired");return}
  if(!password){setAuthStatus("authPasswordRequired");return}
  if(action==="signUp"&&password.length<8){setAuthStatus("authPasswordShort");return}
 }
 const buttons=[$("authSignInBtn"),$("authSignUpBtn"),$("authSignOutBtn")];buttons.forEach(button=>button.disabled=true);setAuthStatus("authWorking");
 try{
  const client=await loadSupabaseClient();let result;
  if(action==="signUp"){
   result=await client.auth.signUp({email,password,options:{emailRedirectTo:APP_REDIRECT_URL}});
   if(result.error)throw result.error;$("authPassword").value="";
   if(result.data.session){authUser=result.data.session.user;setAuthStatus("authConnected");await checkAccountSync()}else{authUser=null;setAuthStatus("authCheckEmail")}
  }else if(action==="signIn"){
   result=await client.auth.signInWithPassword({email,password});if(result.error)throw result.error;
   $("authPassword").value="";authUser=result.data.user;setAuthStatus("authConnected");await checkAccountSync();
  }else{
   result=await client.auth.signOut();if(result.error)throw result.error;
   authUser=null;syncRemotePayload=null;syncState={status:"idle",revision:null,updatedAt:null,detail:""};$("authPassword").value="";setAuthStatus("authNotConnected");
  }
 }catch(error){setAuthStatus("authError",error&&error.message?error.message:"")}
 finally{buttons.forEach(button=>button.disabled=false);renderAuthUI()}
}


let rankingBusy=false;
function rankingText(key){return (I18N[lang]&&I18N[lang][key])||I18N.fr[key]||key}
function renderRankingLabels(){
 $("rankingEyebrow").textContent=rankingText("rankingEyebrow");
 $("rankingTitle").textContent=rankingText("rankingTitle");
 $("rankingJoinBtn").textContent=rankingText("rankingJoin");
 $("rankingWeekLabel").textContent=rankingText("rankingWeekLabel");$("rankingGroupLabel").textContent=rankingText("rankingGroupLabel");
 $("rankingRefreshBtn").textContent=rankingText("rankingRefresh");
 $("rankingRules").textContent=rankingText("rankingRules");
}
function rankingDateRange(weekStart){
 const start=new Date(weekStart+"T00:00:00Z"),end=new Date(start.getTime()+6*86400000);
 const locale=LOCALES[lang]||"fr-FR";
 const fmt=d=>new Intl.DateTimeFormat(locale,{day:"numeric",month:"short",timeZone:"UTC"}).format(d);
 return fmt(start)+" – "+fmt(end);
}
function renderRankingRows(entries){
 const list=$("rankingList");list.replaceChildren();
 if(!Array.isArray(entries)||!entries.length){
  const empty=document.createElement("p");empty.className="ranking-empty";empty.textContent=rankingText("rankingEmpty");list.appendChild(empty);return;
 }
 entries.forEach(entry=>{
  const row=document.createElement("div");row.className="ranking-row"+(entry.is_me?" is-me":"");
  const rank=document.createElement("span");rank.className="ranking-position";rank.textContent=String(entry.position);
  const avatar=document.createElement("span");avatar.className="ranking-avatar";if(typeof entry.avatar_photo==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(entry.avatar_photo)&&entry.avatar_photo.length<=180000){const photo=document.createElement("img");photo.src=entry.avatar_photo;photo.alt="";avatar.appendChild(photo)}else{avatar.textContent=AVATARS[entry.avatar]||AVATARS.man1}
  const person=document.createElement("span");person.className="ranking-person";
  const name=document.createElement("strong");name.textContent=entry.display_name||"—";
  const detail=document.createElement("small");detail.textContent=(Number(entry.levels_completed)||0)+" "+rankingText("rankingLevels");
  person.append(name,detail);
  const metrics=document.createElement("span");metrics.className="ranking-metrics";
  const score=document.createElement("strong");score.className="ranking-score";score.textContent=(Number(entry.weekly_points)||0).toLocaleString(LOCALES[lang]||"fr-FR")+" "+rankingText("rankingPoints");
  const prize=document.createElement("span");prize.className="ranking-prize";
  const position=Number(entry.position)||0;
  const rewardTokens=position===1?30:position===2?20:position===3?10:position>=4&&position<=10?5:0;
  const award=document.createElement("span");award.className="ranking-award-icon";
  award.setAttribute("aria-hidden","true");
  if(position===1){award.classList.add("gold");award.textContent="🏆";}
  else if(position===2){award.classList.add("silver");award.textContent="🥈";}
  else if(position===3){award.classList.add("bronze");award.textContent="🥉";}
  else if(position>=4&&position<=10){award.classList.add("chocolate");award.textContent="🏅";}
  else{award.classList.add("radish");award.textContent="🫜";}
  prize.appendChild(award);
  if(rewardTokens>0){
   const tokenWord=lang==="fr"?(rewardTokens===1?"jeton":"jetons"):rankingText("rankingPrizeUnit");
   const prizeValue=document.createElement("span");prizeValue.className="ranking-prize-value";
   const coin=document.createElement("span");coin.className="dm-coin ranking-coin";coin.setAttribute("aria-hidden","true");coin.textContent="DM";
   const amount=document.createElement("strong");amount.textContent=String(rewardTokens);
   const unit=document.createElement("small");unit.className="ranking-prize-unit";unit.textContent=tokenWord;
   prizeValue.append(coin,amount,unit);prize.appendChild(prizeValue);
  }
  metrics.append(score);
  row.append(rank,avatar,person,prize,metrics);list.appendChild(row);
 });
}
async function loadRanking(){
 if(rankingBusy)return;
 rankingBusy=true;renderRankingLabels();
 $("rankingStatus").textContent=rankingText("rankingLoading");
 $("rankingJoinBtn").disabled=true;
 try{
  const client=await loadSupabaseClient();
  if(!authUser){
   $("rankingStatus").textContent=rankingText("rankingNeedLogin");
   $("rankingJoinBtn").classList.remove("hidden");
   $("rankingJoinBtn").disabled=false;
   $("rankingMeta").classList.add("hidden");$("rankingList").replaceChildren();return;
  }
  const result=await client.rpc("dm_get_weekly_leaderboard");
  if(result.error)throw result.error;
  const info=result.data||{};
  if(!info.joined){
   $("rankingStatus").textContent=profile.name?rankingText("rankingNotJoined"):rankingText("rankingNeedProfile");
   $("rankingJoinBtn").classList.remove("hidden");
   $("rankingMeta").classList.add("hidden");$("rankingList").replaceChildren();
  }else{
   if(profile.name&&profile.name.trim()){
    const profileUpdate=await client.rpc("dm_join_weekly_leaderboard",{p_display_name:profile.name.trim(),p_avatar:profile.avatar,p_starting_level:data.campaign.level,p_avatar_photo:profile.photo||null});
    if(!profileUpdate.error&&profileUpdate.data)Object.assign(info,profileUpdate.data);
   }
   $("rankingStatus").textContent=rankingText("rankingJoined");
   $("rankingJoinBtn").classList.add("hidden");
   $("rankingMeta").classList.remove("hidden");
   $("rankingWeek").textContent=rankingDateRange(info.week_start);
   $("rankingGroup").textContent=rankingText("rankingGroup")+" "+info.group_number;
   $("rankingCount").textContent=info.participant_count+" / "+info.capacity+" "+rankingText("rankingParticipants");
   renderRankingRows(info.entries);
  }
 }catch(error){
  $("rankingStatus").textContent=rankingText("rankingError");
  $("rankingJoinBtn").classList.toggle("hidden",!authUser);
  $("rankingMeta").classList.add("hidden");$("rankingList").replaceChildren();
 }finally{
  rankingBusy=false;$("rankingJoinBtn").disabled=false;
 }
}
async function joinWeeklyRanking(){
 if(!authUser){show("settings");return}
 if(!profile.name||!profile.name.trim()){show("settings");setProfileStatus(rankingText("rankingNeedProfile"),true);return}
 const button=$("rankingJoinBtn");button.disabled=true;button.textContent=rankingText("rankingLoading");
 try{
  const client=await loadSupabaseClient();
  const result=await client.rpc("dm_join_weekly_leaderboard",{
   p_display_name:profile.name.trim(),p_avatar:profile.avatar,p_starting_level:data.campaign.level,p_avatar_photo:profile.photo||null
  });
  if(result.error)throw result.error;
  await loadRanking();
 }catch(error){
  $("rankingStatus").textContent=rankingText("rankingError");
  button.disabled=false;button.textContent=rankingText("rankingJoin");
 }
}
async function submitWeeklyScore(level,points){
 if(!authUser)return;
 try{
  const client=await loadSupabaseClient();
  if(!authUser)return;
  const result=await client.rpc("dm_submit_weekly_score",{p_level_number:level,p_points:Math.max(0,Math.min(500,Number(points)||0))});
  if(result.error)return;
  if(screen==="ranking")await loadRanking();
 }catch(error){}
}

Object.assign(I18N.fr,{loginRewardTitle:"Série de connexion",loginRewardDay:"Jour {day} / 7",loginRewardNext:"Prochaine connexion : {amount} {token}",loginRewardComplete:"Série complète ! Prochaine récompense : 1 jeton",loginRewardSignIn:"Connectez-vous pour suivre vos récompenses",walletLabel:"Cagnotte",tokenOne:"jeton",tokenMany:"jetons",dailyRewardTitle:"Votre récompense quotidienne",dailyRewardIntro:"Merci pour votre fidélité !",dailyRewardDay:"Jour {day} sur 7",dailyRewardBalance:"Votre cagnotte",dailyRewardClose:"Continuer"});
Object.assign(I18N.en,{loginRewardTitle:"Login streak",loginRewardDay:"Day {day} / 7",loginRewardNext:"Next login: {amount} {token}",loginRewardComplete:"Streak complete! Next reward: 1 token",loginRewardSignIn:"Sign in to track your rewards",walletLabel:"Wallet",tokenOne:"token",tokenMany:"tokens",dailyRewardTitle:"Your daily reward",dailyRewardIntro:"Thanks for coming back!",dailyRewardDay:"Day {day} of 7",dailyRewardBalance:"Your wallet",dailyRewardClose:"Continue"});
Object.assign(I18N.de,{loginRewardTitle:"Anmeldeserie",loginRewardDay:"Tag {day} / 7",loginRewardNext:"Nächste Anmeldung: {amount} {token}",loginRewardComplete:"Serie abgeschlossen! Nächste Belohnung: 1 Jeton",loginRewardSignIn:"Melde dich an, um deine Belohnungen zu verfolgen",walletLabel:"Guthaben",tokenOne:"Jeton",tokenMany:"Jetons",dailyRewardTitle:"Deine tägliche Belohnung",dailyRewardIntro:"Schön, dass du wieder da bist!",dailyRewardDay:"Tag {day} von 7",dailyRewardBalance:"Dein Guthaben",dailyRewardClose:"Weiter"});
Object.assign(I18N.fr,{bonusIntro:"Les aides s’utilisent pendant une épreuve. Les jetons sont débités uniquement au moment de leur utilisation.",bonusWalletLabel:"Votre cagnotte",bonusStatusConnected:"Compte connecté",bonusStatusLogin:"Connectez-vous pour utiliser les aides.",bonusStatusOffline:"Connexion Internet indisponible.",bonusAidsHeading:"Aides disponibles",bonusRevealTitle:"Donner la bonne réponse",bonusRevealDescription:"Affiche la bonne réponse et valide l’épreuve sans attribuer de points.",bonusRemoveTitle:"Retirer deux mauvaises réponses",bonusRemoveDescription:"Élimine deux propositions incorrectes. Une bonne réponse conserve ses points habituels.",bonusHowTitle:"Obtenir des jetons",bonusDailyTitle:"Connexion quotidienne",bonusDailyDescription:"1, 2, 3, 4, 5, 7 puis 10 jetons sur sept jours consécutifs.",bonusProgressTitle:"Paliers de progression",bonusProgressDescription:"100→5, 250→5, 500→8, 1 000→10, 2 000→12, 3 500→15, 5 000→20, puis +25 tous les 2 500 points jusqu’à 200 000.",bonusRankTitle:"Classement hebdomadaire",bonusRankDescription:"Barème prévu : 1er 30, 2e 20, 3e 10, de la 4e à la 10e place 5 jetons.",bonusUpcoming:"À venir",bonusSettings:"Ouvrir les paramètres du compte",gameAidsTitle:"Aides disponibles",gameAidsHint:"Débit uniquement à l’utilisation",aidRevealLabel:"Bonne réponse",aidRemoveLabel:"Retirer 2 erreurs",boostNeedLogin:"Connectez-vous à votre compte pour utiliser cette aide.",boostOffline:"Une connexion Internet est nécessaire pour utiliser une aide.",boostInsufficient:"Solde insuffisant : {cost} jetons nécessaires.",boostRevealed:"Bonne réponse révélée. Cette épreuve ne rapporte aucun point.",boostRemoved:"Deux mauvaises réponses ont été retirées.",boostError:"Impossible d’utiliser cette aide : ",boostMigrationNeeded:"Le service des aides doit encore être activé dans Supabase. Exécutez le script supabase-boosts.sql.",boostBusy:"Transaction en cours…"});
Object.assign(I18N.en,{bonusIntro:"Use an assist during a challenge. Tokens are charged only when the assist is activated.",bonusWalletLabel:"Your wallet",bonusStatusConnected:"Account connected",bonusStatusLogin:"Sign in to use assists.",bonusStatusOffline:"Internet connection unavailable.",bonusAidsHeading:"Available assists",bonusRevealTitle:"Reveal the correct answer",bonusRevealDescription:"Shows the correct answer and completes the challenge without awarding points.",bonusRemoveTitle:"Remove two wrong answers",bonusRemoveDescription:"Removes two incorrect choices. A correct answer still earns its usual points.",bonusHowTitle:"Earn tokens",bonusDailyTitle:"Daily login",bonusDailyDescription:"1, 2, 3, 4, 5, 7 then 10 tokens over seven consecutive days.",bonusProgressTitle:"Progress milestones",bonusProgressDescription:"100→5, 250→5, 500→8, 1,000→10, 2,000→12, 3,500→15, 5,000→20, then +25 every 2,500 points up to 200,000.",bonusRankTitle:"Weekly leaderboard",bonusRankDescription:"Planned scale: 1st 30, 2nd 20, 3rd 10, 4th–10th 5 tokens.",bonusUpcoming:"Coming soon",bonusSettings:"Open account settings",gameAidsTitle:"Available assists",gameAidsHint:"Charged only when used",aidRevealLabel:"Reveal answer",aidRemoveLabel:"Remove 2 wrong",boostNeedLogin:"Sign in to your account to use this assist.",boostOffline:"An Internet connection is required to use an assist.",boostInsufficient:"Insufficient balance: {cost} tokens required.",boostRevealed:"Correct answer revealed. This challenge awards no points.",boostRemoved:"Two incorrect answers have been removed.",boostError:"Could not use this assist: ",boostMigrationNeeded:"The assist service must still be enabled in Supabase. Run supabase-boosts.sql.",boostBusy:"Transaction in progress…"});
Object.assign(I18N.de,{bonusIntro:"Verwende eine Hilfe während einer Aufgabe. Jetons werden nur bei der Aktivierung abgezogen.",bonusWalletLabel:"Dein Guthaben",bonusStatusConnected:"Konto verbunden",bonusStatusLogin:"Melde dich an, um Hilfen zu nutzen.",bonusStatusOffline:"Keine Internetverbindung.",bonusAidsHeading:"Verfügbare Hilfen",bonusRevealTitle:"Richtige Antwort anzeigen",bonusRevealDescription:"Zeigt die richtige Antwort und schließt die Aufgabe ohne Punkte ab.",bonusRemoveTitle:"Zwei falsche Antworten entfernen",bonusRemoveDescription:"Entfernt zwei falsche Auswahlmöglichkeiten. Eine richtige Antwort bringt weiterhin die üblichen Punkte.",bonusHowTitle:"Jetons erhalten",bonusDailyTitle:"Tägliche Anmeldung",bonusDailyDescription:"1, 2, 3, 4, 5, 7 und 10 Jetons über sieben aufeinanderfolgende Tage.",bonusProgressTitle:"Fortschrittsstufen",bonusProgressDescription:"100→5, 250→5, 500→8, 1.000→10, 2.000→12, 3.500→15, 5.000→20, danach +25 alle 2.500 Punkte bis 200.000.",bonusRankTitle:"Wöchentliche Rangliste",bonusRankDescription:"Geplant: 1. Platz 30, 2. Platz 20, 3. Platz 10, Platz 4–10 je 5 Jetons.",bonusUpcoming:"Demnächst",bonusSettings:"Kontoeinstellungen öffnen",gameAidsTitle:"Verfügbare Hilfen",gameAidsHint:"Abzug nur bei Nutzung",aidRevealLabel:"Antwort anzeigen",aidRemoveLabel:"2 Fehler entfernen",boostNeedLogin:"Melde dich an, um diese Hilfe zu nutzen.",boostOffline:"Für eine Hilfe ist eine Internetverbindung erforderlich.",boostInsufficient:"Nicht genügend Guthaben: {cost} Jetons erforderlich.",boostRevealed:"Richtige Antwort angezeigt. Für diese Aufgabe gibt es keine Punkte.",boostRemoved:"Zwei falsche Antworten wurden entfernt.",boostError:"Diese Hilfe konnte nicht verwendet werden: ",boostMigrationNeeded:"Der Hilfedienst muss noch in Supabase aktiviert werden. Führe supabase-boosts.sql aus.",boostBusy:"Transaktion läuft…"});
Object.assign(I18N.es,{bonusIntro:"Utiliza una ayuda durante una prueba. Las fichas solo se descuentan cuando se activa.",bonusWalletLabel:"Tu saldo",bonusStatusConnected:"Cuenta conectada",bonusStatusLogin:"Inicia sesión para utilizar las ayudas.",bonusStatusOffline:"No hay conexión a Internet.",bonusAidsHeading:"Ayudas disponibles",bonusRevealTitle:"Revelar la respuesta correcta",bonusRevealDescription:"Muestra la respuesta correcta y completa la prueba sin conceder puntos.",bonusRemoveTitle:"Eliminar dos respuestas incorrectas",bonusRemoveDescription:"Elimina dos opciones incorrectas. Una respuesta correcta sigue otorgando sus puntos habituales.",bonusHowTitle:"Conseguir fichas",bonusDailyTitle:"Conexión diaria",bonusDailyDescription:"1, 2, 3, 4, 5, 7 y luego 10 fichas durante siete días consecutivos.",bonusProgressTitle:"Hitos de progreso",bonusProgressDescription:"100→5, 250→5, 500→8, 1.000→10, 2.000→12, 3.500→15, 5.000→20 y luego +25 cada 2.500 puntos hasta 200.000.",bonusRankTitle:"Clasificación semanal",bonusRankDescription:"Escala prevista: 1.º 30, 2.º 20, 3.º 10, del 4.º al 10.º puesto 5 fichas.",bonusUpcoming:"Próximamente",bonusSettings:"Abrir los ajustes de la cuenta",gameAidsTitle:"Ayudas disponibles",gameAidsHint:"Solo se cobra al utilizar",aidRevealLabel:"Revelar respuesta",aidRemoveLabel:"Eliminar 2 errores",boostNeedLogin:"Inicia sesión en tu cuenta para utilizar esta ayuda.",boostOffline:"Se necesita conexión a Internet para utilizar una ayuda.",boostInsufficient:"Saldo insuficiente: se necesitan {cost} fichas.",boostRevealed:"Respuesta correcta revelada. Esta prueba no otorga puntos.",boostRemoved:"Se han eliminado dos respuestas incorrectas.",boostError:"No se pudo utilizar esta ayuda: ",boostMigrationNeeded:"El servicio de ayudas aún debe activarse en Supabase. Ejecuta supabase-boosts.sql.",boostBusy:"Transacción en curso…"});
Object.assign(I18N.es,{loginRewardTitle:"Racha de conexión",loginRewardDay:"Día {day} / 7",loginRewardNext:"Próxima conexión: {amount} {token}",loginRewardComplete:"¡Racha completada! Próxima recompensa: 1 ficha",loginRewardSignIn:"Inicia sesión para seguir tus recompensas",walletLabel:"Monedero",tokenOne:"ficha",tokenMany:"fichas",dailyRewardTitle:"Tu recompensa diaria",dailyRewardIntro:"¡Gracias por volver!",dailyRewardDay:"Día {day} de 7",dailyRewardBalance:"Tu monedero",dailyRewardClose:"Continuar"});

Object.assign(I18N.fr,{bonusProgressDescription:"100→5, 250→5, 500→8, 1 000→10, 2 000→12, 3 500→15, 5 000→20, puis +25 tous les 2 500 points jusqu’à 200 000.",bonusProgressStatus:"Progression : {points} points. Prochain palier : {next} points (+{tokens} jetons).",bonusProgressComplete:"Tous les paliers de progression ont été obtenus.",bonusActive:"Actif",bonusNeedsActivation:"À activer",bonusProgressLogin:"Connecte-toi pour suivre tes paliers.",bonusProgressOffline:"Connexion Internet requise pour créditer les paliers."});
Object.assign(I18N.en,{bonusProgressDescription:"100→5, 250→5, 500→8, 1,000→10, 2,000→12, 3,500→15, 5,000→20, then +25 every 2,500 points up to 200,000.",bonusProgressStatus:"Progress: {points} points. Next milestone: {next} points (+{tokens} tokens).",bonusProgressComplete:"All progress milestones have been earned.",bonusActive:"Active",bonusNeedsActivation:"To activate",bonusProgressLogin:"Sign in to track your milestones.",bonusProgressOffline:"Internet connection required to credit milestones."});
Object.assign(I18N.de,{bonusProgressDescription:"100→5, 250→5, 500→8, 1.000→10, 2.000→12, 3.500→15, 5.000→20, danach +25 alle 2.500 Punkte bis 200.000.",bonusProgressStatus:"Fortschritt: {points} Punkte. Nächster Meilenstein: {next} Punkte (+{tokens} Jetons).",bonusProgressComplete:"Alle Fortschrittsmeilensteine wurden erreicht.",bonusActive:"Aktiv",bonusNeedsActivation:"Zu aktivieren",bonusProgressLogin:"Melde dich an, um deine Meilensteine zu verfolgen.",bonusProgressOffline:"Internetverbindung erforderlich, um Meilensteine gutzuschreiben."});
Object.assign(I18N.es,{bonusProgressDescription:"100→5, 250→5, 500→8, 1.000→10, 2.000→12, 3.500→15, 5.000→20 y luego +25 cada 2.500 puntos hasta 200.000.",bonusProgressStatus:"Progreso: {points} puntos. Próximo hito: {next} puntos (+{tokens} fichas).",bonusProgressComplete:"Se han obtenido todos los hitos de progreso.",bonusActive:"Activo",bonusNeedsActivation:"Por activar",bonusProgressLogin:"Inicia sesión para seguir tus hitos.",bonusProgressOffline:"Se necesita conexión a Internet para abonar los hitos."});

const LOCALES={fr:"fr-FR",en:"en-US",de:"de-DE",es:"es-ES"};
function freshData(){return {days:{},practice:0,activityDays:{},campaign:{level:1,points:0,todayPoints:0,todayKey:dateKey,completedLevels:0,history:[],run:null}}}
function loadData(){
 try{
  const d=JSON.parse(localStorage.getItem(STORE))||{};
  d.days=d.days||{};d.activityDays=d.activityDays||{};
  if(!d.campaign){
   const oldDaily=Object.values(d.days).reduce((sum,day)=>sum+(Array.isArray(day.attempts)?day.attempts.reduce((n,a)=>n+(a.score||0),0):(day.score||0)),0);
   d.campaign={level:1,points:oldDaily+((d.progression&&d.progression.points)||0),todayPoints:0,todayKey:dateKey,completedLevels:0,history:[],run:null};
  }
  const c=d.campaign;c.level=Math.max(1,Math.min(MAX_LEVEL+1,c.level||1));c.points=c.points||0;c.todayPoints=c.todayPoints||0;c.todayKey=c.todayKey||dateKey;c.completedLevels=c.completedLevels||0;c.history=c.history||[];c.run=c.run||null;
  if(c.todayKey!==dateKey){c.todayKey=dateKey;c.todayPoints=0}
  return normalizeImportedData(d);
 }catch(e){return freshData()}
}
let data=loadData();
let screen="home",selected=null,currentQuestion=null;
function normalizeImportedData(candidate){
 if(!candidate||typeof candidate!=="object"||!candidate.campaign||typeof candidate.campaign!=="object")throw new Error("invalid");
 const d=candidate,c=d.campaign;
 d.days=d.days&&typeof d.days==="object"?d.days:{};
 d.activityDays=d.activityDays&&typeof d.activityDays==="object"?d.activityDays:{};
 Object.keys(d.days).forEach(key=>{if(d.days[key]&&d.days[key].completed)d.activityDays[key]=true});
 c.level=Math.max(1,Math.min(MAX_LEVEL+1,Number(c.level)||1));
 c.points=Number(c.points)||0;
 c.todayPoints=Number(c.todayPoints)||0;
 c.todayKey=typeof c.todayKey==="string"?c.todayKey:dateKey;
 c.completedLevels=Number(c.completedLevels)||0;
 c.points=Math.max(0,Math.min(200000,Number(c.points)||0));
 c.todayPoints=Math.max(0,Math.min(200000,Number(c.todayPoints)||0));
 c.completedLevels=Math.max(0,Math.min(5000,Number(c.completedLevels)||0));
 c.history=(Array.isArray(c.history)?c.history:[]).slice(-100).filter(item=>item&&typeof item==="object").map(item=>({
  level:Math.max(1,Math.min(5000,Number(item.level)||1)),
  score:Math.max(0,Math.min(100,Number(item.score)||0)),
  date:typeof item.date==="string"&&/^\\d{4}-\\d{2}-\\d{2}$/.test(item.date)?item.date:dateKey,
  correct:Math.max(0,Math.min(3,Number(item.correct)||0))
 }));
 c.history.forEach(item=>{d.activityDays[item.date]=true});
 c.run=c.run&&typeof c.run==="object"?c.run:null;
 if(c.run){
  c.run.level=Math.max(1,Math.min(MAX_LEVEL,Number(c.run.level)||c.level));
  c.run.seed=typeof c.run.seed==="string"?c.run.seed.slice(0,100):("restored-"+c.run.level);
  c.run.answers=Array.isArray(c.run.answers)?c.run.answers.slice(0,3).map(answer=>answer&&typeof answer==="object"?{
   selected:typeof answer.selected==="string"?answer.selected.slice(0,80):"",
   good:answer.good===true,
   points:Math.max(0,Math.min(15,Number(answer.points)||0)),
   difficulty:["easy","medium","hard"].includes(answer.difficulty)?answer.difficulty:"easy"
  }:null):[];
  c.run.difficulties=Array.isArray(c.run.difficulties)&&c.run.difficulties.length===3?c.run.difficulties.map(value=>["easy","medium","hard"].includes(value)?value:"easy"):difficultiesForLevel(c.run.level);
  const rawAids=c.run.aids&&typeof c.run.aids==="object"?c.run.aids:{};
  c.run.aids={};
  for(let i=0;i<3;i++){const removed=rawAids[i]&&Array.isArray(rawAids[i].removedOptions)?rawAids[i].removedOptions:[];c.run.aids[i]={removedOptions:removed.filter(value=>typeof value==="string").slice(0,4).map(value=>value.slice(0,80))}}
  c.run.index=Math.max(0,Math.min(2,Number.isInteger(c.run.index)?c.run.index:0));
  while(c.run.index<3&&c.run.answers[c.run.index])c.run.index++;
 }
 if(c.todayKey!==dateKey){c.todayKey=dateKey;c.todayPoints=0}
 return d;
}
function save(){localStorage.setItem(STORE,JSON.stringify(data))}
function refreshDateState(){
 const now=new Date(),nextKey=localDateKey(now);
 if(nextKey===dateKey)return false;
 today=now;dateKey=nextKey;
 if(data.campaign.todayKey!==dateKey){data.campaign.todayKey=dateKey;data.campaign.todayPoints=0;save()}
 return true;
}
function dateObj(k){return new Date(k+"T12:00:00")}
function dayDiff(a,b){return Math.round((dateObj(b)-dateObj(a))/86400000)}
function markActiveDay(){data.activityDays[dateKey]=true}
function getStreak(){
 refreshDateState();
 const keys=[...new Set([...Object.keys(data.activityDays),...Object.keys(data.days).filter(k=>data.days[k].completed)])].sort().reverse();
 if(!keys.length)return 0;
 let cursor=keys[0],n=1;
 if(dayDiff(cursor,dateKey)>1)return 0;
 for(let i=1;i<keys.length;i++){if(dayDiff(keys[i],cursor)===1){n++;cursor=keys[i]}else break}
 return n;
}
function seeded(seed){let x=0;seed=String(seed);for(let i=0;i<seed.length;i++)x=(x*31+seed.charCodeAt(i))>>>0;return ()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}}
function pick(a,r){return a[Math.floor(r()*a.length)]}
function optionsFor(answer,r,spread){
 const out=new Set([String(answer)]);
 while(out.size<4){const delta=1+Math.floor(r()*spread);out.add(String(Math.max(0,Number(answer)+(r()>.5?delta:-delta))))}
 return [...out].sort((a,b)=>Number(a)-Number(b));
}
function explainLogic(pattern,seq,answer){
 const d=[seq[1]-seq[0],seq[2]-seq[1],seq[3]-seq[2]],f=seq[1]/seq[0];
 const m={
 fr:["On ajoute toujours "+d[0]+" au nombre précédent.","Ce sont des carrés décalés : les écarts augmentent de 2 à chaque étape.","On multiplie chaque nombre par "+f+" pour obtenir le suivant.","Chaque nombre est la somme des deux précédents.","Les ajouts sont "+d.join(", ")+". Le prochain est "+(d[2]+1)+".","Les écarts augmentent régulièrement : "+d.join(", ")+". Le prochain est "+(d[2]+d[1]-d[0])+".","Les écarts sont "+d.join(", ")+". On ajoute un nombre de plus à chaque fois ; le prochain ajout est "+(d[2]+1)+".","Deux suites alternent : les termes en positions 1, 3 et 5 augmentent de 2. Le prochain nombre est "+answer+".","On ajoute toujours "+d[0]+" au nombre précédent.","Les écarts augmentent de 1 : "+d.join(", ")+". Le prochain est "+(d[2]+1)+"."],
 en:["Add "+d[0]+" to each number.","These are shifted squares: the differences increase by 2 each time.","Multiply each number by "+f+" to get the next one.","Each number is the sum of the two previous numbers.","The additions are "+d.join(", ")+". The next is "+(d[2]+1)+".","The differences increase regularly: "+d.join(", ")+". The next is "+(d[2]+d[1]-d[0])+".","The differences are "+d.join(", ")+". Add one more each time; the next addition is "+(d[2]+1)+".","Two sequences alternate: positions 1, 3 and 5 increase by 2. The next number is "+answer+".","Add "+d[0]+" to each number.","The differences increase by 1: "+d.join(", ")+". The next is "+(d[2]+1)+"."],
 de:["Addiere immer "+d[0]+" zur vorherigen Zahl.","Es sind verschobene Quadratzahlen: Die Abstände wachsen jeweils um 2.","Multipliziere jede Zahl mit "+f+", um die nächste zu erhalten.","Jede Zahl ist die Summe der beiden vorherigen Zahlen.","Die Zuwächse sind "+d.join(", ")+". Der nächste ist "+(d[2]+1)+".","Die Abstände wachsen regelmäßig: "+d.join(", ")+". Der nächste ist "+(d[2]+d[1]-d[0])+".","Die Abstände sind "+d.join(", ")+". Jedes Mal wird eins mehr addiert; als Nächstes "+(d[2]+1)+".","Zwei Folgen wechseln sich ab: Die Positionen 1, 3 und 5 steigen jeweils um 2. Die nächste Zahl ist "+answer+".","Addiere immer "+d[0]+" zur vorherigen Zahl.","Die Abstände steigen um 1: "+d.join(", ")+". Der nächste ist "+(d[2]+1)+"."],
 es:["Suma siempre "+d[0]+" al número anterior.","Son cuadrados desplazados: las diferencias aumentan de 2 en 2.","Multiplica cada número por "+f+" para obtener el siguiente.","Cada número es la suma de los dos anteriores.","Los incrementos son "+d.join(", ")+". El siguiente es "+(d[2]+1)+".","Las diferencias aumentan regularmente: "+d.join(", ")+". La siguiente es "+(d[2]+d[1]-d[0])+".","Las diferencias son "+d.join(", ")+". Se suma una unidad más cada vez; el siguiente incremento es "+(d[2]+1)+".","Se alternan dos secuencias: las posiciones 1, 3 y 5 aumentan de 2 en 2. El siguiente número es "+answer+".","Suma siempre "+d[0]+" al número anterior.","Las diferencias aumentan de 1 en 1: "+d.join(", ")+". La siguiente es "+(d[2]+1)+"."]
 };
 return (m[lang]||m.en)[pattern];
}
function wrongFeedback(q){return t("wrong")+q.answer+(q.type==="logic"&&q.explanation?" — "+q.explanation:"")}
function makeQuestion(type,difficulty,seed){
 const r=seeded(seed+":"+type+":"+difficulty);
 if(type==="logic"){
  const pattern=Math.floor(r()*10);let seq=[],answer=0;
  if(pattern===0){
   const start=1+Math.floor(r()*40),step=1+Math.floor(r()*(difficulty==="easy"?5:difficulty==="medium"?13:25));
   seq=Array.from({length:4},(_,i)=>start+i*step);answer=start+4*step;
  }else if(pattern===1){
   const offset=Math.floor(r()*11)-5,base=1+Math.floor(r()*(difficulty==="easy"?4:difficulty==="medium"?7:10));
   seq=Array.from({length:4},(_,i)=>(base+i)*(base+i)+offset);answer=(base+4)*(base+4)+offset;
  }else if(pattern===2){
   const base=pick(difficulty==="easy"?[2]:[2,3],r),start=1+Math.floor(r()*5);
   seq=Array.from({length:4},(_,i)=>start*Math.pow(base,i));answer=start*Math.pow(base,4);
  }else if(pattern===3){
   let a=1+Math.floor(r()*8),b=a+1+Math.floor(r()*8);seq=[a,b];
   while(seq.length<4)seq.push(seq[seq.length-1]+seq[seq.length-2]);answer=seq[3]+seq[2];
  }else if(pattern===4){
   const start=2+Math.floor(r()*20),step=1+Math.floor(r()*5);
   seq=Array.from({length:4},(_,i)=>start+i*(step+i));answer=start+4*(step+4);
  }else if(pattern===5){
   const start=1+Math.floor(r()*8),delta=1+Math.floor(r()*(difficulty==="easy"?3:difficulty==="medium"?6:10));
   seq=[start];for(let i=1;i<4;i++)seq.push(seq[i-1]+delta*i);answer=seq[3]+delta*4;
  }else if(pattern===6){
   const start=1+Math.floor(r()*8);
   seq=Array.from({length:4},(_,i)=>((start+i)*(start+i+1))/2);answer=((start+4)*(start+5))/2;
  }else if(pattern===7){
   const a=2+Math.floor(r()*7),b=1+Math.floor(r()*5);
   seq=[a,b,a+2,b+2];answer=a+4;
  }else if(pattern===8){
   const start=2+Math.floor(r()*12),factor=2+Math.floor(r()*3);
   seq=Array.from({length:4},(_,i)=>start+i*factor*2);answer=start+4*factor*2;
  }else{
   const a=2+Math.floor(r()*9),b=1+Math.floor(r()*6);
   seq=[a,a+b,a+2*b+1,a+3*b+3];answer=a+4*b+6;
  }
  const shown=seq.join("   ·   ")+"   ·   ?";
  return {type:"logic",title:"logic",subtitle:"logicSub",icon:"∑",prompt:t("promptLogic"),visual:shown,answer:String(answer),explanation:explainLogic(pattern,seq,answer),options:optionsFor(answer,r,Math.max(5,Math.floor(Math.abs(answer)*.2)))};
 }
 if(type==="observe"){
  const shapes=["●","◆","▲","■","⬟","✦","○","◇","△","□","★","⬢","♥","☀","☂","♣"];
  const style=Math.floor(r()*5),majority=pick(shapes,r),minority=pick(shapes.filter(x=>x!==majority),r);
  const count=difficulty==="easy"?8:difficulty==="medium"?11:14;
  let arr=[],minorityCount=1;
  if(style===0){minorityCount=1;arr=Array(count).fill(majority)}
  else if(style===1){minorityCount=2;arr=Array(count).fill(majority)}
  else if(style===2){minorityCount=3;arr=Array(count).fill(majority)}
  else if(style===3){minorityCount=Math.max(1,Math.floor(count/4));arr=Array(count).fill(majority)}
  else{minorityCount=1;arr=Array(count).fill(majority)}
  const positions=new Set();
  while(positions.size<minorityCount)positions.add(Math.floor(r()*count));
  positions.forEach(index=>arr[index]=minority);
  return {type:"observe",title:"observe",subtitle:"observeSub",icon:"◈",prompt:t("promptObserve"),visual:arr.join("   "),answer:minority,options:[minority,...shapes.filter(x=>x!==minority).sort(()=>r()-.5).slice(0,3)].sort(()=>r()-.5)};
 }
 const max=difficulty==="easy"?12:difficulty==="medium"?35:90;
 const style=Math.floor(r()*6);
 let a=2+Math.floor(r()*max),b=2+Math.floor(r()*max),op="+",answer=0,visual="";
 if(style===0){
  op=pick(["+","−"],r);if(op==="−"&&b>a)[a,b]=[b,a];answer=op==="+"?a+b:a-b;visual=a+" "+op+" "+b+" = ?";
 }else if(style===1){
  op="×";a=2+Math.floor(r()*(difficulty==="easy"?8:difficulty==="medium"?18:35));b=2+Math.floor(r()*(difficulty==="easy"?8:difficulty==="medium"?18:35));answer=a*b;visual=a+" × "+b+" = ?";
 }else if(style===2){
  b=2+Math.floor(r()*(difficulty==="easy"?8:difficulty==="medium"?15:25));answer=2+Math.floor(r()*(difficulty==="easy"?10:difficulty==="medium"?30:60));a=b*answer;op="÷";visual=a+" ÷ "+b+" = ?";
 }else if(style===3){
  const x=2+Math.floor(r()*(difficulty==="easy"?8:difficulty==="medium"?15:25));
  const y=1+Math.floor(r()*(difficulty==="easy"?6:difficulty==="medium"?12:20));
  answer=x+y*2;visual=x+" + ("+y+" × 2) = ?";
 }else if(style===4){
  const x=2+Math.floor(r()*(difficulty==="easy"?8:difficulty==="medium"?15:25));
  const y=1+Math.floor(r()*(difficulty==="easy"?6:difficulty==="medium"?12:20));
  answer=(x+y)*2;visual="("+x+" + "+y+") × 2 = ?";
 }else{
  const x=2+Math.floor(r()*(difficulty==="easy"?8:difficulty==="medium"?15:25));
  const y=1+Math.floor(r()*Math.min(difficulty==="easy"?6:difficulty==="medium"?12:20,x*x-1));
  answer=x*x-y;visual=x+"² − "+y+" = ?";
 }
 return {type:"speed",title:"speed",subtitle:"speedSub",icon:"×",prompt:t("promptSpeed"),visual,answer:String(answer),options:optionsFor(answer,r,Math.max(7,Math.floor(Math.abs(answer)*.18)))};
}
const TYPES=["observe","speed","logic"];
const POINTS_BY_TYPE={observe:5,speed:10,logic:15};
const PROGRESS_MILESTONES=[{points:100,reward:5},{points:250,reward:5},{points:500,reward:8},{points:1000,reward:10},{points:2000,reward:12},{points:3500,reward:15},{points:5000,reward:20}];
for(let milestone=7500;milestone<=200000;milestone+=2500)PROGRESS_MILESTONES.push({points:milestone,reward:25});
function difficultiesForLevel(level){
 if(level<=100){
  const isHard=((level*37)%100)<20;
  return isHard?["hard","hard","hard"]:[pick(["easy","medium"],Math.random),pick(["easy","medium"],Math.random),pick(["easy","medium"],Math.random)];
 }
 return [pick(["easy","medium","hard"],Math.random),pick(["easy","medium","hard"],Math.random),pick(["easy","medium","hard"],Math.random)];
}
function ensureRun(){
 const c=data.campaign;
 if(c.level>MAX_LEVEL)return false;
 if(!c.run||c.run.level!==c.level){
  c.run={level:c.level,index:0,difficulties:difficultiesForLevel(c.level),seed:Date.now()+"-"+Math.random().toString(36).slice(2),answers:[],pointsOrderVersion:2};
 }
 const run=c.run;
 run.answers=Array.isArray(run.answers)?run.answers:[];
 run.difficulties=Array.isArray(run.difficulties)&&run.difficulties.length===3?run.difficulties:difficultiesForLevel(c.level);
 if(run.pointsOrderVersion!==2){
  const previousTypes=["logic","observe","speed"],previousAnswers=run.answers,previousDifficulties=run.difficulties;
  run.answers=TYPES.map(type=>previousAnswers.find(answer=>answer&&answer.type===type)||null);
  run.difficulties=TYPES.map(type=>previousDifficulties[previousTypes.indexOf(type)]||"easy");
  run.pointsOrderVersion=2;
 }
 run.answers=Array.from({length:3},(_,i)=>{
  const answer=run.answers[i];
  return answer&&typeof answer==="object"?answer:null;
 });
 run.index=run.answers.findIndex(answer=>!answer);
 if(run.index<0)run.index=3;
 save();
 return true;
}
function show(name){
 screen=name;
 if(name==="settings")initializeAuth();if(name==="ranking")loadRanking();if(name==="bonus"){renderBonus();refreshBonusWallet()}
 ["homeScreen","gameScreen","resultScreen","statsScreen","settingsScreen","rankingScreen","bonusScreen"].forEach(id=>$(id).classList.toggle("hidden",id!==name+"Screen"));
 $("homeNav").classList.toggle("active",name==="home");$("statsNav").classList.toggle("active",name==="stats");$("rankingNav").classList.toggle("active",name==="ranking");$("bonusNav").classList.toggle("active",name==="bonus");$("settingsNav").classList.toggle("active",name==="settings");
}

let calendarCursor=new Date(today.getFullYear(),today.getMonth(),1);
function playedDayKeys(){
 const keys=new Set(Object.keys(data.activityDays||{}));
 Object.keys(data.days||{}).forEach(key=>{if(data.days[key]&&data.days[key].completed)keys.add(key)});
 (data.campaign.history||[]).forEach(item=>{if(item.date)keys.add(item.date)});
 return keys;
}
function renderCalendar(){
 const year=calendarCursor.getFullYear(),month=calendarCursor.getMonth();
 const monthDate=new Date(year,month,1);
 $("calendarMonthLabel").textContent=new Intl.DateTimeFormat(LOCALES[lang],{month:"long",year:"numeric"}).format(monthDate);
 $("calendarEyebrow").textContent=t("calendarEyebrow");$("calendarTitle").textContent=t("calendarTitle");$("calendarLegend").textContent=t("calendarLegend");
 $("calendarPrevBtn").setAttribute("aria-label",t("calendarPrev"));$("calendarNextBtn").setAttribute("aria-label",t("calendarNext"));$("calendarCloseBtn").setAttribute("aria-label",t("calendarClose"));
 const weekdays=Array.from({length:7},(_,i)=>new Date(2024,0,1+i));
 $("calendarWeekdays").innerHTML=weekdays.map(d=>'<span>'+new Intl.DateTimeFormat(LOCALES[lang],{weekday:"short"}).format(d).replace(".","")+'</span>').join("");
 const offset=(monthDate.getDay()+6)%7,daysInMonth=new Date(year,month+1,0).getDate(),played=playedDayKeys();
 let cells=Array(offset).fill('<span class="calendar-day empty" aria-hidden="true"></span>'),count=0;
 for(let day=1;day<=daysInMonth;day++){
  const key=year+"-"+String(month+1).padStart(2,"0")+"-"+String(day).padStart(2,"0");
  const isPlayed=played.has(key),isToday=key===dateKey;
  if(isPlayed)count++;
  cells.push('<span class="calendar-day'+(isPlayed?" played":"")+(isToday?" today":"")+'"'+(isPlayed?' aria-label="'+day+' ✓"':'')+'>'+day+'</span>');
 }
 $("calendarGrid").innerHTML=cells.join("");
 $("calendarMonthCount").textContent=count+" "+t("calendarDays");
}
function openCalendar(){
 refreshDateState();
 calendarCursor=new Date(today.getFullYear(),today.getMonth(),1);
 renderCalendar();$("calendarModal").classList.remove("hidden");
 $("calendarCloseBtn").focus();
}
function closeCalendar(){
 $("calendarModal").classList.add("hidden");
 $("streakCalendarBtn").focus();
}
function renderHome(){
 const c=data.campaign,run=c.run;
 const completedAnswers=run&&Array.isArray(run.answers)?run.answers.filter(Boolean).length:0;
 renderWalletBalance();
 $("progressValue").textContent=completedAnswers+"/3";
 $("todayScore").textContent=c.todayPoints||0;
 $("progressBar").style.width=(completedAnswers/3*100)+"%";
 $("challengeList").innerHTML=TYPES.map((type,i)=>{
  const done=!!(run&&run.answers[i]);
  return '<div class="challenge-row '+(done?"done":"")+'"><span class="challenge-symbol">'+(["◈","×","∑"][i])+'</span><span class="challenge-info"><strong>'+t(type)+'</strong><small>'+t(type+"Sub")+'</small></span><span class="challenge-check '+(done?"checked":"")+'" aria-label="'+(done?t("finished"):"")+'">'+(done?"✓":"")+'</span></div>';
 }).join("");
 $("streakValue").innerHTML=getStreak()+' <span>🔥</span>';
 $("bestValue").textContent=c.points.toLocaleString(lang==="fr"?"fr-FR":"en-US");
 $("levelHeadline").textContent=t("level")+" "+c.level;
 $("dailyPlayBtn").textContent=run?t("resume"):t("play");
 $("dailyPlayBtn").disabled=c.level>MAX_LEVEL;
 $("streakBonusText").textContent=t("dailyBonus");
}
function renderStats(){
 const c=data.campaign,days=Object.keys(data.activityDays).length;
 $("totalDays").textContent=days;
 $("totalPoints").textContent=c.points.toLocaleString(lang==="fr"?"fr-FR":"en-US");
 $("bestRun").textContent=c.level>MAX_LEVEL?MAX_LEVEL:Math.max(1,c.level);
 $("currentStreak").textContent=getStreak();
 const historyList=$("historyList");historyList.replaceChildren();
 if(c.history.length){c.history.slice(-10).reverse().forEach(item=>{const line=document.createElement("div");line.className="history-line";const label=document.createElement("span");label.textContent=t("historyLevel")+" "+item.level+" · "+item.date;const score=document.createElement("strong");score.textContent=item.score+" "+t("pts");line.append(label,score);historyList.appendChild(line)})}
 else{const empty=document.createElement("div");empty.className="empty-history";empty.textContent=t("empty");historyList.appendChild(empty)}
}
function beginLevel(){
 refreshDateState();
 if(data.campaign.level>MAX_LEVEL){renderHome();show("home");return}
 if(!ensureRun())return;
 const run=data.campaign.run;
 if(run.index>=3){completeLevel();return}
 startQuestion();
}
function startQuestion(){
 const run=data.campaign.run,index=run.index,type=TYPES[index],difficulty=run.difficulties[index];
 show("game");
 selected=null;
 const q=makeQuestion(type,difficulty,run.seed+"-"+run.level+"-"+index);
 currentQuestion=q;
 $("gameModeLabel").textContent=t("level")+" "+run.level;
 $("levelPill").textContent=t(difficulty);
 $("gameIcon").textContent=q.icon;$("gameTitle").textContent=t(q.title);$("gameSubtitle").textContent=t(q.subtitle);
 $("questionCounter").textContent=t("question")+" "+(index+1)+" "+t("of")+" 3";
 $("timerLabel").textContent=t("time");
 $("questionText").textContent=q.prompt;$("questionVisual").textContent=q.visual;
 $("feedback").textContent="";$("feedback").className="feedback";
 $("validateBtn").classList.remove("hidden");$("nextBtn").classList.add("hidden");$("validateBtn").disabled=true;
 $("answerArea").innerHTML=q.options.map(o=>'<button class="answer-option" data-answer="'+String(o).replace(/"/g,"&quot;")+'">'+o+'</button>').join("");
 const aidState=run.aids&&run.aids[index]?run.aids[index]:{};
 if(Array.isArray(aidState.removedOptions))document.querySelectorAll(".answer-option").forEach(option=>{if(aidState.removedOptions.includes(option.dataset.answer))option.hidden=true});
 document.querySelectorAll(".answer-option").forEach(b=>b.addEventListener("click",()=>{
  if(!$("nextBtn").classList.contains("hidden"))return;
  selected=b.dataset.answer;document.querySelectorAll(".answer-option").forEach(x=>x.classList.toggle("selected",x===b));$("validateBtn").disabled=false;
 }));
 const saved=run.answers[index];
 if(saved&&saved.selected!==undefined){
  selected=saved.selected;
  document.querySelectorAll(".answer-option").forEach(b=>{b.disabled=true;if(b.dataset.answer===q.answer)b.classList.add("correct");else if(b.dataset.answer===saved.selected)b.classList.add("wrong")});
  $("feedback").textContent=saved.assisted==="reveal_answer"?t("boostRevealed"):saved.good?t("correct")+" +"+saved.points+" "+t("pts"):wrongFeedback(q);
  $("feedback").className="feedback "+(saved.good?"good":saved.assisted==="reveal_answer"?"":"bad");
  $("validateBtn").classList.add("hidden");$("nextBtn").classList.remove("hidden");$("nextBtn").textContent=t("continue");
 }
 renderGameAids();
}
function validate(){
 refreshDateState();
 const run=data.campaign.run;
 if(!run||!currentQuestion||!Number.isInteger(run.index)||run.index<0||run.index>2||run.answers[run.index])return;
 if(selected===null){$("feedback").textContent=t("choose");return}
 const index=run.index,difficulty=run.difficulties[index];
 const good=selected===currentQuestion.answer;
 const points=good?POINTS_BY_TYPE[currentQuestion.type]:0;
 run.answers[index]={type:currentQuestion.type,difficulty:difficulty,good:good,points:points,selected:selected};
 data.campaign.points+=points;data.campaign.todayPoints+=points;
 markActiveDay();save();
 if(points>0)claimProgressRewards();
 document.querySelectorAll(".answer-option").forEach(b=>{
  b.disabled=true;
  if(b.dataset.answer===currentQuestion.answer)b.classList.add("correct");
  else if(b.dataset.answer===selected)b.classList.add("wrong");
 });
 $("feedback").textContent=good?t("correct")+" +"+points+" "+t("pts"):wrongFeedback(currentQuestion);
 $("feedback").className="feedback "+(good?"good":"bad");
 $("validateBtn").classList.add("hidden");$("nextBtn").classList.remove("hidden");
 $("nextBtn").textContent=t("continue");renderGameAids();
}
function completeLevel(){
 const c=data.campaign,run=c.run;
 if(!run||run.level!==c.level)return false;
 run.answers=Array.from({length:3},(_,i)=>{
  const answer=run.answers&&run.answers[i];
  return answer&&typeof answer==="object"?answer:null;
 });
 const invalidIndex=run.answers.findIndex((answer,i)=>!answer||answer.type!==TYPES[i]||typeof answer.good!=="boolean"||!Number.isFinite(Number(answer.points))||Number(answer.points)<0||typeof answer.selected!=="string");
 if(invalidIndex!==-1){
  run.index=invalidIndex;save();startQuestion();return false;
 }
 const correct=run.answers.filter(x=>x.good).length;
 const baseScore=run.answers.reduce((sum,x)=>sum+Number(x.points),0);
 const bonus=correct===3?10:0;
 c.points+=bonus;c.todayPoints+=bonus;
 c.completedLevels++;c.history.push({level:run.level,score:baseScore+bonus,date:dateKey,correct:correct});
 c.history=c.history.slice(-100);
 c.level++;c.run=null;save();submitWeeklyScore(run.level,baseScore+bonus);claimProgressRewards();
 $("resultScore").textContent=baseScore+bonus;
 $("resultDetails").innerHTML=run.answers.map((a,i)=>'<div class="result-line"><span>'+t(TYPES[i])+' · '+t(a.difficulty)+'</span><strong>'+(a.good?"✓ ":"")+a.points+' '+t("pts")+'</strong></div>').join("")+'<div class="result-line"><span>'+t("bonus")+'</span><strong>'+bonus+' '+t("pts")+'</strong></div>';
 $("resultText").textContent=c.level>MAX_LEVEL?t("campaignDone"):t("levelText");
 $("resultTitle").textContent=c.level>MAX_LEVEL?t("levelComplete"):t("great");
 $("resultHomeBtn").textContent=c.level>MAX_LEVEL?t("resultHome"):t("nextLevel");
 renderHome();show("result");
 return true;
}
function next(){
 const run=data.campaign.run;
 if(!run)return;
 if(run.index<2){run.index++;save();startQuestion();return}
 completeLevel();
}
function applyLanguage(){
 document.documentElement.lang=lang;
 $("langSelect").value=lang;
 $("tagline").textContent=t("tag");$("todayLabel").textContent=t("today");$("welcomeTitle").innerHTML=t("welcome");$("welcomeText").textContent=t("intro");
 $("progressLabel").textContent=t("progress");$("scoreLabel").textContent=t("score");$("streakLabel").textContent=t("streak");$("streakCaption").textContent=t("days");
 $("bestLabel").textContent=t("best");$("bestCaption").textContent=t("alltime");
 $("navHome").textContent=t("home");renderProfile();$("navStats").textContent=t("stats");$("navRanking").textContent=t("ranking");$("navBonus").textContent=t("bonusTab");$("navSettings").textContent=t("settings");$("settingsEyebrow").textContent=t("settingsEyebrow");$("settingsTitle").textContent=t("settings");$("accountIntro").textContent=t("accountIntro");renderAuthUI();renderRankingLabels();$("bonusEyebrow").textContent=t("bonusEyebrow");$("bonusTitle").textContent=t("bonusTitle");renderBonus();renderGameAids();$("settingsGeneralTitle").textContent=t("settingsGeneralTitle");$("settingsGeneralText").textContent=t("settingsGeneralText");$("rulesTitle").textContent=t("rulesTitle");$("rulesContent").innerHTML=t("rulesContent");$("legalTitle").textContent=t("legalTitle");$("legalText").textContent=t("legalText");$("backText").textContent=t("back");
 $("validateBtn").textContent=t("validate");$("resultEyebrow").textContent=t("levelDone");$("pointsWord").textContent=t("points");
 $("resultHomeBtn").textContent=data.campaign.level>MAX_LEVEL?t("resultHome"):t("nextLevel");
 $("statsBackText").textContent=t("back");$("statsEyebrow").textContent=t("journey");$("statsTitle").textContent=t("statsTitle");
 $("totalDaysLabel").textContent=t("played");$("totalPointsLabel").textContent=t("total");$("bestRunLabel").textContent=t("bestDay");$("currentStreakLabel").textContent=t("currentStreak");$("historyTitle").textContent=t("history");$("resetBtn").textContent=t("reset");$("exportBtn").textContent=({fr:"Sauvegarder ma progression",en:"Back up my progress",de:"Fortschritt sichern",es:"Guardar mi progreso"})[lang];$("importBtn").textContent=({fr:"Restaurer une sauvegarde",en:"Restore a backup",de:"Sicherung wiederherstellen",es:"Restaurar una copia"})[lang];
 renderHome();renderStats();
}
$("langSelect").addEventListener("change",e=>{lang=e.target.value;localStorage.setItem("dm_lang",lang);applyLanguage();if(screen==="game"&&currentQuestion)startQuestion()});
$("dailyPlayBtn").addEventListener("click",beginLevel);
$("dailyRewardCloseBtn").addEventListener("click",closeDailyReward);
$("dailyRewardModal").addEventListener("click",e=>{if(e.target===$("dailyRewardModal"))closeDailyReward()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("dailyRewardModal").classList.contains("hidden"))closeDailyReward()});
$("brandHome").addEventListener("click",e=>{e.preventDefault();renderHome();show("home")});
$("validateBtn").addEventListener("click",validate);$("nextBtn").addEventListener("click",next);
$("aidRevealBtn").addEventListener("click",()=>useBoost("reveal_answer"));$("aidRemoveBtn").addEventListener("click",()=>useBoost("remove_two_wrong"));
$("bonusSettingsBtn").addEventListener("click",()=>show("settings"));
$("walletHistoryBtn").addEventListener("click",()=>toggleWalletHistory($("walletHistoryPanel").classList.contains("hidden")));
$("walletHistoryClose").addEventListener("click",()=>toggleWalletHistory(false));
$("walletHistoryMore").addEventListener("click",()=>loadWalletHistory(false));
$("backBtn").addEventListener("click",()=>{renderHome();show("home")});
$("resultHomeBtn").addEventListener("click",()=>{if(data.campaign.level<=MAX_LEVEL){beginLevel()}else{renderHome();show("home")}});
$("homeNav").addEventListener("click",()=>{renderHome();show("home")});
$("homeProfileShortcut").addEventListener("click",()=>show("settings"));
$("streakCalendarBtn").addEventListener("click",openCalendar);
$("calendarCloseBtn").addEventListener("click",closeCalendar);
$("calendarPrevBtn").addEventListener("click",()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1);renderCalendar()});
$("calendarNextBtn").addEventListener("click",()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1);renderCalendar()});
$("calendarModal").addEventListener("click",e=>{if(e.target===$("calendarModal"))closeCalendar()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("calendarModal").classList.contains("hidden"))closeCalendar()});
$("statsNav").addEventListener("click",()=>{renderStats();show("stats")});
$("rankingNav").addEventListener("click",()=>show("ranking"));
$("rankingJoinBtn").addEventListener("click",joinWeeklyRanking);
$("rankingRefreshBtn").addEventListener("click",loadRanking);
$("bonusNav").addEventListener("click",()=>show("bonus"));

$("profileSaveBtn").addEventListener("click",saveProfileName);
$("profileName").addEventListener("keydown",e=>{if(e.key==="Enter")saveProfileName()});
$("avatarGrid").addEventListener("click",e=>{const button=e.target.closest(".avatar-option");if(button)chooseProfileAvatar(button.dataset.avatar)});
$("profilePhotoBtn").addEventListener("click",()=>$("profilePhotoInput").click());
$("profilePhotoInput").addEventListener("change",e=>{const file=e.target.files&&e.target.files[0];if(file)importProfilePhoto(file);e.target.value=""});

$("settingsNav").addEventListener("click",()=>show("settings"));
$("authSignInBtn").addEventListener("click",()=>performAuth("signIn"));
$("authSignUpBtn").addEventListener("click",()=>performAuth("signUp"));
$("authSignOutBtn").addEventListener("click",()=>performAuth("signOut"));
$("syncCheckBtn").addEventListener("click",checkAccountSync);
$("syncUploadBtn").addEventListener("click",uploadLocalSync);
$("syncDownloadBtn").addEventListener("click",downloadRemoteSync);
$("authPassword").addEventListener("keydown",e=>{if(e.key==="Enter"&&!authUser)performAuth("signIn")});
$("authPasswordToggle").addEventListener("click",()=>{
 const input=$("authPassword"),button=$("authPasswordToggle"),visible=input.type==="password";
 input.type=visible?"text":"password";
 button.classList.toggle("is-visible",visible);
 button.setAttribute("aria-pressed",String(visible));
 const labels={
  fr:visible?"Masquer le mot de passe":"Afficher le mot de passe",
  en:visible?"Hide password":"Show password",
  de:visible?"Passwort verbergen":"Passwort anzeigen",
  es:visible?"Ocultar contraseña":"Mostrar contraseña"
 };
 button.setAttribute("aria-label",labels[lang]||labels.fr);
 button.setAttribute("title",labels[lang]||labels.fr);
 input.focus();
});
$("statsBackBtn").addEventListener("click",()=>{renderHome();show("home")});
async function resetPlayerProgress(){
 try{
  if(!authUser)await loadSupabaseClient();
  if(!authUser){alert(t("resetLogin"));return}
  if(!confirm(t("resetConfirm")))return;
  const button=$("resetBtn");button.disabled=true;button.textContent=t("resetWorking");
  const client=await loadSupabaseClient();
  const result=await client.rpc("dm_reset_player_progress",{
   p_profile:cloneJSON(profile),
   p_timezone:Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC"
  });
  if(result.error)throw result.error;
  if(!result.data||result.data.reset!==true)throw new Error("The server did not confirm the reset");
  data=freshData();save();
  walletState={balance:0,streak:0,last_login_date:null,timezone:null};
  progressRewardsReady=false;
  walletAttemptedUser=authUser.id;
  syncRemotePayload=normalizedSyncPayload(localSyncPayload());
  syncState={status:"same",revision:syncState.revision===null?null:syncState.revision+1,updatedAt:new Date().toISOString(),detail:""};
  renderWalletBalance();renderHome();renderStats();
  await checkAccountSync();
  alert(t("resetSuccess"));
 }catch(error){
  alert(t("resetError")+(error&&error.message?error.message:String(error)));
 }finally{
  const button=$("resetBtn");button.disabled=false;button.textContent=t("reset");
 }
}
$("resetBtn").addEventListener("click",resetPlayerProgress);
$("exportBtn").addEventListener("click",()=>{save();const blob=new Blob([JSON.stringify({app:"Daily Mind",version:2,exportedAt:new Date().toISOString(),data,profile},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="daily-mind-sauvegarde.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$("importBtn").addEventListener("click",()=>$("importFile").click());
$("importFile").addEventListener("change",e=>{const file=e.target.files&&e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const backup=JSON.parse(reader.result);if(!backup.data||typeof backup.data!=="object"||!backup.data.campaign)throw new Error("invalid");if(confirm(({fr:"Remplacer la progression et le profil actuels par cette sauvegarde ?",en:"Replace current progress and profile with this backup?",de:"Den aktuellen Fortschritt und das Profil durch diese Sicherung ersetzen?",es:"¿Sustituir el progreso y el perfil actuales por esta copia?"})[lang])){data=normalizeImportedData(backup.data);save();if(backup.profile&&typeof backup.profile==="object"){profile={name:typeof backup.profile.name==="string"?backup.profile.name.replace(/[\\x00-\\x1F\\x7F]/g,"").slice(0,20):"",avatar:AVATARS[backup.profile.avatar]?backup.profile.avatar:"man1",photo:typeof backup.profile.photo==="string"&&backup.profile.photo.length<=180000&&/^data:image\\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(backup.profile.photo)?backup.profile.photo:""};persistProfile();renderProfile()}renderHome();renderStats();if(screen==="ranking")loadRanking();alert(({fr:"Progression et profil restaurés.",en:"Progress and profile restored.",de:"Fortschritt und Profil wiederhergestellt.",es:"Progreso y perfil restaurados."})[lang])}}catch(err){alert(({fr:"Fichier de sauvegarde invalide.",en:"Invalid backup file.",de:"Ungültige Sicherungsdatei.",es:"Archivo de copia de seguridad no válido."})[lang])}finally{$("importFile").value=""}};reader.readAsText(file)});
applyLanguage();show("home");initializeAuth();
document.addEventListener("visibilitychange",()=>{if(!document.hidden){if(refreshDateState()){renderHome();renderStats()}if(authUser&&screen==="settings")checkAccountSync()}});
window.addEventListener("online",()=>{renderBonus();renderGameAids();if(authUser){refreshBonusWallet();if(screen==="settings")checkAccountSync()}});
window.addEventListener("offline",()=>{renderBonus();renderGameAids()});
window.addEventListener("focus",()=>{if(refreshDateState()){renderHome();renderStats()}});
if("serviceWorker" in navigator&&location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}))}
let deferredPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")});
})();