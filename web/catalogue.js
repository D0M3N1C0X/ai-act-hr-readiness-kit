// The AI tools an HR team usually has, with the answers their kind suggests. A suggestion is only that: the page marks it,
// asks the person to check it against their own system, and leaves blank whatever changes from product to product. An
// answer that decides between legal and prohibited (emotions, for video and voice tools) is never suggested.
const Y = "Yes", N = "No";
const hire = { applicants: Y, annex_iii: "4(a)" }, work = { applicants: N, annex_iii: "4(b)", interacts: N }, tool = { applicants: N, annex_iii: "None", interacts: N, decides_about_people: N, monitors_workers: N, infers_emotions: N };
export const GROUPS = [["g_hire", "Hiring", "Selezione"], ["g_work", "Managing people", "Gestione delle persone"], ["g_tool", "Everyday tools", "Strumenti di ogni giorno"]];
export const CATALOGUE = [
  ["cv", "g_hire", "CV screening and ranking", "Screening e classifica dei CV", { ...hire, infers_emotions: N, profiling: Y, interacts: N, decides_about_people: Y, monitors_workers: N }],
  ["ads", "g_hire", "Targeted job adverts", "Annunci di lavoro mirati", { ...hire, infers_emotions: N, profiling: Y, interacts: N, decides_about_people: N, fully_automated: Y, monitors_workers: N }],
  ["video", "g_hire", "Video interview analysis", "Analisi dei colloqui video", { ...hire, profiling: Y, interacts: N, decides_about_people: Y, monitors_workers: N }],
  ["tests", "g_hire", "Online tests and assessments", "Test e valutazioni online", { ...hire, infers_emotions: N, profiling: Y, decides_about_people: Y, monitors_workers: N }],
  ["schedule", "g_hire", "Interview scheduling", "Pianificazione dei colloqui", { ...hire, infers_emotions: N, profiling: N, art6_3_condition: "(a)", interacts: Y, decides_about_people: N, monitors_workers: N }],
  ["candidatebot", "g_hire", "Chatbot for candidates", "Chatbot per i candidati", { applicants: Y, infers_emotions: N, interacts: Y, monitors_workers: N }],
  ["performance", "g_work", "Performance scoring", "Valutazione delle prestazioni", { ...work, profiling: Y, decides_about_people: Y, monitors_workers: Y }],
  ["shifts", "g_work", "Shift planning", "Pianificazione dei turni", { ...work, infers_emotions: N, decides_about_people: Y, monitors_workers: N }],
  ["pay", "g_work", "Pay review recommendations", "Proposte di aumento", { ...work, infers_emotions: N, profiling: Y, decides_about_people: Y, monitors_workers: N }],
  ["attrition", "g_work", "Risk of leaving", "Rischio di dimissioni", { ...work, infers_emotions: N, profiling: Y, decides_about_people: Y, monitors_workers: N }],
  ["mobility", "g_work", "Internal job matching", "Mobilità interna", { ...work, annex_iii: "4(a)", infers_emotions: N, profiling: Y, decides_about_people: Y, monitors_workers: N }],
  ["activity", "g_work", "Activity monitoring", "Controllo dell'attività", { ...work, profiling: Y, monitors_workers: Y }],
  ["hrbot", "g_tool", "HR chatbot for employees", "Chatbot HR per i dipendenti", { ...tool, interacts: Y }],
  ["writing", "g_tool", "Writing and translation assistant", "Assistente per scrivere e tradurre", { ...tool }],
  ["learning", "g_tool", "Course recommendations", "Suggerimenti di corsi", { ...tool }],
  ["notes", "g_tool", "Meeting and interview notes", "Appunti di riunioni e colloqui", { interacts: N, monitors_workers: N }],
].map(([id, group, en, it, answers]) => ({ id, group, name: { en, it }, answers }));
