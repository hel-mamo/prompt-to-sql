export type Language = "EN" | "FR" | "AR";

export const translations = {
  EN: {
    // Sidebar
    appName: "QueryMind",
    newQuery: "New Query",
    queryHistory: "Query History",
    savedQueries: "Saved Queries",
    databaseConnections: "Database Connections",
    productionDb: "Production DB",
    noHistoryYet: "No history yet",
    noSavedQueries: "No saved queries",
    settings: "Settings",
    language: "Language",
    accentColor: "Accent Color",
    themeMode: "Theme Mode",
    dark: "Dark 🌙",
    light: "Light ☀️",
    toggle: "Toggle",
    removeBookmark: "Remove bookmark",
    saveQuery: "Save query",
    nameThisQuery: "Name this query:",

    // Header
    connected: "Connected",
    disconnected: "Disconnected",
    noDatabase: "No database",

    // Stepper
    connect: "Connect",
    ask: "Ask",
    generate: "Generate",
    execute: "Execute",

    // DatabaseConnection
    databaseConnection: "Database connection",
    postgresCredentials: "PostgreSQL — credentials are encrypted",
    host: "Host",
    port: "Port",
    database: "Database",
    username: "Username",
    password: "Password",
    enterPassword: "Enter password",
    testConnection: "Test connection",
    connectDatabase: "Connect database",
    testing: "Testing...",
    connecting: "Connecting...",

    // QueryPanel
    askYourDatabase: "Ask your database",
    connectedAskAnything: "Connected - Ask anything about your data",
    connectFirst: "Connect a database to start asking questions",
    askPlaceholder: "Ask a question about your database...",
    tryAsking: "Try asking:",
    generateSQL: "Generate SQL",
    executeQuery: "Execute query",
    generating: "Generating...",
    running: "Running...",
    exampleQueries: [
      "Show top customers by revenue",
      "Monthly sales trend",
      "Top 10 products by revenue",
    ],

    // GeneratedSQL
    copySQL: "Copy SQL",
    editSQL: "Edit SQL",
    saveSQL: "Save SQL",
    copied: "Copied!",
    collapse: "Collapse",
    expand: "Expand",
    sqlPlaceholder: "-- Your SQL will appear here",

    // ResultsTable
    results: "Results",
    runQueryToSeeResults: "Run a query to see results",
    rows: "rows",
    searchResults: "Search results...",
    exportCSV: "Export CSV",
    noMatchingRows: "No matching rows",
    showing: "Showing",
    of: "of",
    page: "Page",

    // Toast messages
    hostRequired: "Host is required",
    connectionTestPassed: "Connection test passed",
    connectionTestFailed: "Connection test failed: ",
    connectedTo: "Connected to ",
    connectionFailed: "Connection failed: ",
    enterQuestionFirst: "Enter a question first",
    sqlGenerated: "SQL generated",
    failedToGenerateSQL: "Failed to generate SQL: ",
    queryExecuted: "Query executed · ",
    rowsReturned: " rows returned",
    queryFailed: "Query failed: ",
    loadedQueryFromHistory: "Loaded query from history",
    queryBookmarked: "Query bookmarked",
    failedToSaveQuery: "Failed to save query: ",
    removedBookmark: "Removed bookmark",
    failedToUnsaveQuery: "Failed to unsave query: ",
    startedNewQuery: "Started a new query",

    // Footer
    footer: "QueryMind AI · powered by Next.js 15 + AI",
  },

  FR: {
    // Sidebar
    appName: "QueryMind",
    newQuery: "Nouvelle requête",
    queryHistory: "Historique des requêtes",
    savedQueries: "Requêtes sauvegardées",
    databaseConnections: "Connexions à la base de données",
    productionDb: "Base de données de production",
    noHistoryYet: "Aucun historique",
    noSavedQueries: "Aucune requête sauvegardée",
    settings: "Paramètres",
    language: "Langue",
    accentColor: "Couleur d'accentuation",
    themeMode: "Mode du thème",
    dark: "Sombre 🌙",
    light: "Clair ☀️",
    toggle: "Basculer",
    removeBookmark: "Supprimer le signet",
    saveQuery: "Sauvegarder la requête",
    nameThisQuery: "Nommer cette requête :",

    // Header
    connected: "Connecté",
    disconnected: "Déconnecté",
    noDatabase: "Aucune base de données",

    // Stepper
    connect: "Connecter",
    ask: "Demander",
    generate: "Générer",
    execute: "Exécuter",

    // DatabaseConnection
    databaseConnection: "Connexion à la base de données",
    postgresCredentials: "PostgreSQL — identifiants chiffrés",
    host: "Hôte",
    port: "Port",
    database: "Base de données",
    username: "Nom d'utilisateur",
    password: "Mot de passe",
    enterPassword: "Entrer le mot de passe",
    testConnection: "Tester la connexion",
    connectDatabase: "Connecter la base de données",
    testing: "Test en cours...",
    connecting: "Connexion en cours...",

    // QueryPanel
    askYourDatabase: "Interrogez votre base de données",
    connectedAskAnything: "Connecté - Posez n'importe quelle question sur vos données",
    connectFirst: "Connectez une base de données pour commencer",
    askPlaceholder: "Posez une question sur votre base de données...",
    tryAsking: "Essayez :",
    generateSQL: "Générer SQL",
    executeQuery: "Exécuter la requête",
    generating: "Génération...",
    running: "Exécution...",
    exampleQueries: [
      "Meilleurs clients par chiffre d'affaires",
      "Tendance des ventes mensuelles",
      "Top 10 produits par revenu",
    ],

    // GeneratedSQL
    copySQL: "Copier le SQL",
    editSQL: "Modifier le SQL",
    saveSQL: "Enregistrer le SQL",
    copied: "Copié !",
    collapse: "Réduire",
    expand: "Développer",
    sqlPlaceholder: "-- Votre SQL apparaîtra ici",

    // ResultsTable
    results: "Résultats",
    runQueryToSeeResults: "Exécutez une requête pour voir les résultats",
    rows: "lignes",
    searchResults: "Rechercher dans les résultats...",
    exportCSV: "Exporter CSV",
    noMatchingRows: "Aucune ligne correspondante",
    showing: "Affichage",
    of: "sur",
    page: "Page",

    // Toast messages
    hostRequired: "L'hôte est requis",
    connectionTestPassed: "Test de connexion réussi",
    connectionTestFailed: "Échec du test de connexion : ",
    connectedTo: "Connecté à ",
    connectionFailed: "Échec de la connexion : ",
    enterQuestionFirst: "Entrez d'abord une question",
    sqlGenerated: "SQL généré",
    failedToGenerateSQL: "Échec de la génération SQL : ",
    queryExecuted: "Requête exécutée · ",
    rowsReturned: " lignes retournées",
    queryFailed: "Échec de la requête : ",
    loadedQueryFromHistory: "Requête chargée depuis l'historique",
    queryBookmarked: "Requête mise en signet",
    failedToSaveQuery: "Impossible de sauvegarder la requête : ",
    removedBookmark: "Signet supprimé",
    failedToUnsaveQuery: "Impossible de supprimer le signet : ",
    startedNewQuery: "Nouvelle requête démarrée",

    // Footer
    footer: "QueryMind AI · propulsé par Next.js 15 + IA",
  },

  AR: {
    // Sidebar
    appName: "QueryMind",
    newQuery: "استعلام جديد",
    queryHistory: "سجل الاستعلامات",
    savedQueries: "الاستعلامات المحفوظة",
    databaseConnections: "اتصالات قاعدة البيانات",
    productionDb: "قاعدة بيانات الإنتاج",
    noHistoryYet: "لا يوجد سجل بعد",
    noSavedQueries: "لا توجد استعلامات محفوظة",
    settings: "الإعدادات",
    language: "اللغة",
    accentColor: "لون التمييز",
    themeMode: "وضع السمة",
    dark: "داكن 🌙",
    light: "فاتح ☀️",
    toggle: "تبديل",
    removeBookmark: "إزالة الإشارة المرجعية",
    saveQuery: "حفظ الاستعلام",
    nameThisQuery: ":سمِّ هذا الاستعلام",

    // Header
    connected: "متصل",
    disconnected: "غير متصل",
    noDatabase: "لا توجد قاعدة بيانات",

    // Stepper
    connect: "اتصال",
    ask: "سؤال",
    generate: "توليد",
    execute: "تنفيذ",

    // DatabaseConnection
    databaseConnection: "اتصال قاعدة البيانات",
    postgresCredentials: "PostgreSQL — بيانات الاعتماد مشفرة",
    host: "المضيف",
    port: "المنفذ",
    database: "قاعدة البيانات",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    enterPassword: "أدخل كلمة المرور",
    testConnection: "اختبار الاتصال",
    connectDatabase: "توصيل قاعدة البيانات",
    testing: "...جارٍ الاختبار",
    connecting: "...جارٍ الاتصال",

    // QueryPanel
    askYourDatabase: "اسأل قاعدة بياناتك",
    connectedAskAnything: "متصل - اسأل أي شيء عن بياناتك",
    connectFirst: "اتصل بقاعدة بيانات لبدء طرح الأسئلة",
    askPlaceholder: "...اطرح سؤالاً عن قاعدة بياناتك",
    tryAsking: ":جرب أن تسأل",
    generateSQL: "توليد SQL",
    executeQuery: "تنفيذ الاستعلام",
    generating: "...جارٍ التوليد",
    running: "...جارٍ التشغيل",
    exampleQueries: [
      "أفضل العملاء حسب الإيرادات",
      "اتجاه المبيعات الشهرية",
      "أفضل 10 منتجات حسب الإيرادات",
    ],

    // GeneratedSQL
    copySQL: "نسخ SQL",
    editSQL: "تعديل SQL",
    saveSQL: "حفظ SQL",
    copied: "تم النسخ!",
    collapse: "طيّ",
    expand: "توسيع",
    sqlPlaceholder: "-- سيظهر SQL الخاص بك هنا",

    // ResultsTable
    results: "النتائج",
    runQueryToSeeResults: "شغّل استعلاماً لرؤية النتائج",
    rows: "صفوف",
    searchResults: "...البحث في النتائج",
    exportCSV: "تصدير CSV",
    noMatchingRows: "لا توجد صفوف مطابقة",
    showing: "عرض",
    of: "من أصل",
    page: "صفحة",

    // Toast messages
    hostRequired: "المضيف مطلوب",
    connectionTestPassed: "نجح اختبار الاتصال",
    connectionTestFailed: "فشل اختبار الاتصال: ",
    connectedTo: "متصل بـ ",
    connectionFailed: "فشل الاتصال: ",
    enterQuestionFirst: "أدخل سؤالاً أولاً",
    sqlGenerated: "تم توليد SQL",
    failedToGenerateSQL: "فشل توليد SQL: ",
    queryExecuted: "تم تنفيذ الاستعلام · ",
    rowsReturned: " صف مُعاد",
    queryFailed: "فشل الاستعلام: ",
    loadedQueryFromHistory: "تم تحميل الاستعلام من السجل",
    queryBookmarked: "تمت إضافة الاستعلام إلى الإشارات المرجعية",
    failedToSaveQuery: "فشل حفظ الاستعلام: ",
    removedBookmark: "تمت إزالة الإشارة المرجعية",
    failedToUnsaveQuery: "فشل إزالة الإشارة المرجعية: ",
    startedNewQuery: "بدأ استعلام جديد",

    // Footer
    footer: "QueryMind AI · مدعوم بـ Next.js 15 + الذكاء الاصطناعي",
  },
} as const;

type TranslationValue<T> = T extends readonly string[] ? readonly string[] : string;

export type TranslationKeys = {
  [K in keyof typeof translations.EN]: TranslationValue<typeof translations.EN[K]>;
};
