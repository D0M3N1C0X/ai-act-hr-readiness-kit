// The invented employer's twelve systems in words, in both languages, in the order of data/ai_systems.csv. The answers
// that decide the class come from that file; only names and descriptions are here. No real supplier is named.
const FIELDS = ["system", "purpose", "data", "output", "decider"];
const ROWS = [
  [["CV screening and ranking", "To order applications for recruiters to read", "CV, answers to the application form", "A score from 0 to 100, by experience, skills and languages", "The recruiter for the position"],
    ["Screening e classifica dei CV", "Ordinare le candidature da far leggere ai selezionatori", "CV, risposte al modulo di candidatura", "Un punteggio da 0 a 100, per esperienza, competenze e lingue", "Il selezionatore della posizione"]],
  [["Targeted job advertising", "To show job adverts to people likely to apply", "Browsing and professional profile data held by the platform", "Who sees each advert", ""],
    ["Annunci di lavoro mirati", "Mostrare gli annunci a chi probabilmente si candiderà", "Dati di navigazione e del profilo professionale in possesso della piattaforma", "Chi vede ogni annuncio", ""]],
  [["Video interview analysis", "To assess recorded interviews", "Video and voice of the candidate", "Scores for confidence and enthusiasm", "The recruiter for the position"],
    ["Analisi dei colloqui video", "Valutare i colloqui registrati", "Video e voce del candidato", "Punteggi di sicurezza ed entusiasmo", "Il selezionatore della posizione"]],
  [["Interview scheduling assistant", "To agree a time for the interview", "Name, email address, calendars", "An appointment", ""],
    ["Assistente per fissare i colloqui", "Concordare l'orario del colloquio", "Nome, email, calendari", "Un appuntamento", ""]],
  [["Customer service performance analytics", "To follow the quality of customer service", "Calls, chats, handling times", "A monthly score per person, by times, outcomes and customer ratings", "The team leader"],
    ["Analisi delle prestazioni del servizio clienti", "Seguire la qualità del servizio clienti", "Chiamate, chat, tempi di gestione", "Un punteggio mensile per persona, per tempi, esiti e voti dei clienti", "Il responsabile del gruppo"]],
  [["Shift scheduling optimiser", "To assign shifts in Operations", "Availability, skills, hours worked", "The weekly rota, by demand, skills and rest times", "The shift manager"],
    ["Pianificazione dei turni", "Assegnare i turni in Operations", "Disponibilità, competenze, ore lavorate", "I turni della settimana, per carico, competenze e riposi", "Il responsabile dei turni"]],
  [["Attrition-risk model", "To see where people may leave, and act in time", "Length of service, pay, absences, role changes", "A risk of leaving per person", "The HR business partner"],
    ["Rischio di dimissioni", "Capire dove le persone potrebbero lasciare, e agire in tempo", "Anzianità, retribuzione, assenze, cambi di ruolo", "Un rischio di dimissioni per persona", "L'HR business partner"]],
  [["Pay review recommender", "To prepare the yearly pay review", "Pay, grade, performance rating", "A suggested increase, by position in the range and rating", "The line manager, with HR"],
    ["Proposte di aumento", "Preparare la revisione annuale delle retribuzioni", "Retribuzione, livello, valutazione delle prestazioni", "Un aumento proposto, per posizione nella fascia e valutazione", "Il responsabile diretto, con l'HR"]],
  [["HR service chatbot", "To answer questions on leave, payslips and policies", "The questions asked, the HR handbook", "An answer in the chat", ""],
    ["Chatbot del servizio HR", "Rispondere a domande su ferie, cedolini e regole aziendali", "Le domande poste, il manuale HR", "Una risposta in chat", ""]],
  [["Learning recommendations", "To suggest optional courses", "Role, courses taken", "A list of courses", ""],
    ["Suggerimenti di corsi", "Proporre corsi facoltativi", "Ruolo, corsi seguiti", "Un elenco di corsi", ""]],
  [["Writing and translation assistant", "To draft and translate HR texts", "The text typed in", "A draft to review", ""],
    ["Assistente per scrivere e tradurre", "Scrivere e tradurre testi dell'HR", "Il testo inserito", "Una bozza da rivedere", ""]],
  [["Internal mobility matching", "To match employees with open positions", "Skills, experience, stated preferences", "A list of suitable people for each position, by skills and experience", "The hiring manager"],
    ["Mobilità interna", "Abbinare i dipendenti alle posizioni aperte", "Competenze, esperienza, preferenze dichiarate", "Un elenco di persone adatte a ogni posizione, per competenze ed esperienza", "Il responsabile che assume"]],
];
export const SAMPLE = ROWS.map((pair) => Object.fromEntries(["en", "it"].map((l, i) => [l, Object.fromEntries(FIELDS.map((k, j) => [k, pair[i][j]]))])));

// The sample's words in another language, where the person has not changed them
export function speak(systems, lang) {
  for (const s of systems) {
    const x = SAMPLE[Number(s.id.slice(1)) - 1];
    if (x) for (const k of FIELDS) if (s[k] === x.en[k] || s[k] === x.it[k]) s[k] = x[lang][k];
  }
}
