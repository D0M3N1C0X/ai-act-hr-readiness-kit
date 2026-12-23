// The obligations, national rules, supplier questions and training modules in Italian. The English text is the kit's own and
// comes from inputs.json; tests/js/check_modules.mjs fails when a key has no Italian.
export const IT_OBBLIGHI = {
  O01: "Formazione sull'AI di chi lo usa", O02: "Fermare l'uso vietato", O03: "Dire alle persone che parlano con un'AI: obbligo del fornitore, verificato dall'azienda",
  O04: "Uso secondo le istruzioni, con una persona che sorveglia", O05: "Dati in ingresso pertinenti e rappresentativi",
  O06: "Monitorare; segnalare rischi e incidenti gravi; sospendere", O07: "Conservare i log per almeno sei mesi",
  O08: "Informare rappresentanti e lavoratori prima dell'uso", O09: "Valutazione d'impatto sulla protezione dei dati, con le informazioni del fornitore",
  O10: "Informare le persone su cui si decide", O11: "Spiegare una decisione su richiesta", O12: "Obblighi del fornitore per un sistema costruito in casa",
  O13: "Valutazione di non alto rischio documentata",
  O14: "Valutazione d'impatto sui diritti fondamentali prima del primo uso, con notifica dei risultati",
  O15: "Registrare l'uso nella banca dati UE; non usare un sistema non registrato",
};
export const IT_REGOLE = {
  "W-IT1": ["Informativa sui sistemi decisionali o di monitoraggio integralmente automatizzati", "Per iscritto, a ogni lavoratore e alle RSA/RSU: aspetti del rapporto interessati, scopi, logica e funzionamento, dati e parametri principali, misure di controllo e correzione, accuratezza, robustezza e cybersicurezza, eventuali effetti discriminatori; in formato strutturato e leggibile da dispositivo automatico", "Prima dell'inizio del lavoro; almeno 24 ore prima di ogni modifica di quelle informazioni"],
  "W-IT2": ["Accordo o autorizzazione per strumenti che consentono il controllo a distanza", "Solo per esigenze organizzative e produttive, sicurezza del lavoro o tutela del patrimonio, con accordo delle rappresentanze sindacali o, in mancanza, autorizzazione dell'Ispettorato; esclusi gli strumenti per rendere la prestazione e quelli di registrazione delle presenze; dati utilizzabili solo con adeguata informazione ai lavoratori", "Prima dell'installazione"],
  "W-IT3": ["Nessuna decisione finale sul rapporto di lavoro con il solo trattamento automatizzato", "La decisione finale su assunzione, modifica o cessazione del rapporto, provvedimenti disciplinari e valutazione delle prestazioni spetta a una persona con un potere effettivo e autonomo; il consenso del lavoratore non è un'eccezione e la decisione presa dal solo sistema è nulla. La ricerca e la selezione dei candidati non sono decisioni finali. Prima vanno date le informazioni dell'art. 1-bis del D.lgs. 152/1997 e, su richiesta, una persona spiega quanto ha inciso l'AI e con quali parametri principali", "Già oggi, dal 23 ottobre 2026; l'informativa prima dell'inizio del trattamento"],
  "W-IT4": ["L'AI nella valutazione dei rischi, con informazione e formazione", "Valutare nel documento di valutazione dei rischi (DVR) i sistemi che incidono sull'organizzazione, sui ritmi, sulle modalità del lavoro o sulle decisioni di sicurezza, e informare e formare i lavoratori sui rischi specifici dell'AI", "Già oggi, dal 23 ottobre 2026; prima di usare il sistema sul lavoro"],
  "W-DE1": ["Informazione e consultazione sull'uso dell'AI nei processi di lavoro", "Informare il consiglio d'azienda con i documenti e consultarlo quando il suo parere può ancora cambiare il piano", "In fase di progettazione"],
  "W-DE2": ["Codecisione sugli strumenti tecnici che possono controllare comportamento o prestazioni", "Un accordo aziendale; senza, il sistema non si può usare legittimamente. I tribunali leggono «possono» in senso ampio: anche i sistemi che registrano l'uso da parte di persone identificabili possono richiederlo", "Prima dell'introduzione"],
  "W-DE3": ["Codecisione sui criteri di selezione", "Il consenso del consiglio d'azienda ai criteri di selezione che il sistema applica", "Prima dell'uso per assunzioni, trasferimenti o licenziamenti"],
  "W-DE4": ["Un esperto per il consiglio d'azienda, considerato necessario per l'AI", "Un esperto concordato con l'azienda quanto a persona, oggetto e costo; per l'AI la necessità si presume", "Quando il consiglio valuta il sistema"],
  "W-ES1": ["Informazione sui parametri degli algoritmi che incidono sul lavoro", "Parametri, regole e istruzioni su cui si basa il sistema, al comitato d'impresa", "Con la periodicità prevista; prima dell'uso è la lettura prudente"],
  "W-PL1": ["Avviso di monitoraggio diverso dalla videosorveglianza", "Consentito solo se necessario per il pieno uso dell'orario e il corretto uso degli strumenti di lavoro; scopo, ambito e modalità nel regolamento aziendale", "Almeno due settimane prima dell'avvio; ai nuovi assunti per iscritto prima dell'inizio"],
  "W-FR1": ["Informazione e consultazione del comitato sociale ed economico (CSE) sull'AI nell'HR", "Nelle imprese con almeno 50 dipendenti: informare il CSE prima di usare metodi o tecniche di supporto al recruiting e prima di introdurre trattamenti automatizzati di gestione del personale; consultarlo sull'introduzione di nuove tecnologie, con informazioni scritte precise e tempo sufficiente; il CSE può nominare un esperto", "Prima dell'uso; la consultazione quando il parere può ancora essere considerato"],
  "W-FR2": ["Informazione e consultazione prima di strumenti di controllo dell'attività dei dipendenti", "Informare e consultare il CSE prima di decidere l'uso di mezzi o tecniche che permettono di controllare l'attività dei dipendenti; ogni limitazione dei diritti deve essere giustificata dal compito e proporzionata allo scopo", "Prima della decisione di attuazione"],
  "W-FR3": ["Informare ogni candidato e dipendente prima che il metodo sia usato su di lui", "I candidati informati espressamente dei metodi e delle tecniche di selezione usati su di loro, i dipendenti dei metodi di valutazione; nessuna informazione personale raccolta da un dispositivo non portato prima a loro conoscenza; metodi pertinenti allo scopo; risultati riservati", "Prima che il metodo sia usato sulla persona"],
  "W-NL1": ["Parere del consiglio d'azienda su una tecnologia importante", "Nelle imprese con almeno 50 persone: sottoporre per iscritto la decisione prevista, con le ragioni e le conseguenze attese per il personale; se la decisione si discosta dal parere, attendere un mese prima di attuarla", "In tempo perché il parere possa incidere in modo sostanziale sulla decisione"],
  "W-NL2": ["Consenso del consiglio d'azienda su dati personali, monitoraggio e valutazione del personale", "Consenso alla regolamentazione del trattamento dei dati personali del personale (k), degli strumenti che possono osservare o controllare presenza, comportamento o prestazioni (l) e della valutazione del personale (g); una decisione presa senza consenso o autorizzazione del giudice è nulla se il consiglio la contesta per iscritto entro un mese", "Prima di adottare o modificare la regolamentazione"],
  "W-NL3": ["Consenso del consiglio d'azienda sulle politiche di assunzione, licenziamento o promozione", "Consenso alla regolamentazione delle politiche di assunzione, licenziamento o promozione, che i criteri di selezione del sistema mettono in pratica; senza, la decisione può essere dichiarata nulla", "Prima dell'uso per assunzioni o promozioni"],
  "W-IE1": ["Forum di informazione e consultazione, dove esiste", "Nelle imprese con almeno 50 dipendenti che hanno un accordo di informazione e consultazione (concordato, o le regole standard dopo la richiesta del 10% dei dipendenti): informazione e consultazione sulle decisioni che possono cambiare in modo sostanziale l'organizzazione del lavoro. Senza accordo la legge irlandese non aggiunge un obbligo generale; per i sistemi ad alto rischio vale comunque l'art. 26(7)", "Secondo l'accordo; prima della decisione è la lettura prudente"],
  "W-AT1": ["Comunicare al consiglio d'azienda quali dati dei dipendenti sono trattati in modo automatizzato", "Comunicare al consiglio d'azienda quali tipi di dati personali dei dipendenti sono registrati in modo automatizzato e quali trattamenti e trasmissioni sono previsti; su richiesta, permettergli di verificarne le basi; discuterne nelle consultazioni comuni", "Prima dell'avvio del trattamento"],
  "W-AT2": ["Consenso del consiglio d'azienda per sistemi di dati personali e di valutazione, sostituibile dalla commissione di conciliazione", "Consenso ai sistemi che trattano dati personali dei dipendenti oltre ai dati anagrafici generali e ai requisiti professionali, salvo che l'uso non vada oltre gli obblighi di legge, di contratto collettivo o individuale, e ai sistemi di valutazione dei dipendenti; la commissione di conciliazione può sostituire un consenso negato", "Prima dell'introduzione: senza consenso la misura non ha effetto giuridico"],
  "W-AT3": ["Consenso del consiglio d'azienda, non sostituibile, per sistemi di controllo che toccano la dignità umana", "Consenso alle misure di controllo e ai sistemi tecnici di controllo dei dipendenti che toccano la dignità umana; nessun organo può sostituirlo, e un accordo aziendale senza termine può essere disdetto in ogni momento", "Prima dell'introduzione: senza consenso la misura non ha effetto giuridico"],
  "W-BE1": ["Informazione scritta e consultazione su una nuova tecnologia con conseguenze collettive", "Nelle imprese con in media almeno 50 lavoratori, se almeno il 50% e 10 lavoratori delle categorie interessate vedono cambiare il proprio lavoro: informazione scritta sulla tecnologia, sui motivi e sulle conseguenze sociali, e consultazione del consiglio d'impresa o, in mancanza, della delegazione sindacale; in caso contrario i licenziamenti legati alla tecnologia sono vietati e costano tre mesi di retribuzione", "Al più tardi tre mesi prima dell'avvio dell'implementazione"],
  "W-BE2": ["Informazione prima di controllare le comunicazioni elettroniche in rete", "Controllo dei dati di comunicazione in rete solo per le quattro finalità elencate, dichiarate in modo esplicito; informare il consiglio d'impresa (in mancanza il comitato per la prevenzione, la delegazione sindacale o i lavoratori) e ogni lavoratore interessato su tutti gli aspetti del controllo", "Prima dell'installazione del sistema di controllo"],
};
export const IT_DOMANDE = {
  V01: "Inviare le istruzioni per l'uso, con tutti gli elementi dell'articolo 13(3)", V02: "Indicare i livelli di accuratezza, robustezza e cybersicurezza su cui il sistema è stato testato, con le metriche, e le circostanze note che li influenzano",
  V03: "Indicare le prestazioni del sistema per i gruppi di persone su cui è usato", V04: "Descrivere le misure di sorveglianza umana e gli strumenti che aiutano a interpretare i risultati",
  V05: "Specificare i dati in ingresso attesi e i dati con cui il sistema è stato addestrato, validato e testato", V06: "Spiegare come raccogliere, conservare e leggere i log, e confermare che si possono conservare almeno sei mesi",
  V07: "Elencare le modifiche predeterminate alla valutazione di conformità e impegnarsi ad avvisare prima di ogni modifica significativa del design", V08: "Indicare il contatto e la procedura per segnalare rischi e incidenti gravi",
  V09: "Fornire le informazioni necessarie per la valutazione d'impatto sulla protezione dei dati", V10: "Spiegare cosa può mostrare il sistema per spiegare un singolo risultato",
  V11: "Confermare la valutazione di conformità, la dichiarazione UE di conformità, la marcatura CE e la registrazione nella banca dati UE", V12: "Inviare la valutazione documentata per cui il sistema non è ad alto rischio, e la sua registrazione",
  V13: "Confermare che le persone sanno di avere a che fare con un'AI, e scriverlo nel contratto", V14: "Confermare che il sistema non riconosce le emozioni, e non lo farà senza avvisare prima",
  V15: "Fornire la logica, i parametri principali e le categorie di dati che le informative nazionali ai lavoratori richiedono", V16: "Fornire materiale formativo per chi gestirà e userà il sistema",
};
export const IT_MODULI = {
  L01: ["Lavorare con questo sistema", "Chiunque lo gestisca o lo usi", "Cosa fa e cosa non fa, i limiti noti, quando non fidarsi, come segnalare un problema"],
  L02: ["Sorvegliare un sistema ad alto rischio", "Le persone incaricate della sorveglianza", "Leggere i risultati, il rischio di affidarsi troppo all'automazione, il potere di correggerlo o fermarlo, log e incidenti (art. 14, 26(2))"],
  L03: ["Decisioni sulle persone", "Recruiter, manager e HR business partner che decidono", "Informare la persona (art. 26(11)), spiegare una decisione su richiesta (art. 86), la revisione umana"],
  L04: ["Monitoraggio e diritti dei lavoratori", "Responsabili di linea e HR operations", "Scopo e proporzionalità, per cosa i dati si possono e non si possono usare, le regole nazionali sull'informativa"],
  L05: ["AI che parla con le persone", "I responsabili di chatbot e assistenti", "Dire che è un'AI, passare la conversazione a una persona, cosa non deve rispondere"],
  L06: ["Costruire un sistema ad alto rischio", "Il team dati e IT che l'ha costruito", "Gli obblighi del fornitore (art. 16), la governance dei dati, la documentazione, e perché riaddestrare un modello è una modifica significativa"],
};
export const IT_PROVA = "Data, materiale e presenze per ogni modulo e persona: le misure prese, non un livello raggiunto (art. 4(1) come sostituito dal Reg. 2026/1744)";
export const IT_FRIA = {
  "(a)": ["I processi del datore di lavoro in cui il sistema è usato, secondo la sua finalità prevista", "Registro: funzione HR e motivazione"],
  "(b)": ["Il periodo e la frequenza d'uso", "Da completare: non è nel registro"],
  "(c)": ["Le categorie di persone e i gruppi che possono essere interessati", "Registro: candidati o dipendenti, paesi, reparto, lavoratori coinvolti"],
  "(d)": ["I rischi specifici di danno per loro, con le informazioni del fornitore ai sensi dell'articolo 13", "Risposte del fornitore V02-V03; i casi limite del rapporto"],
  "(e)": ["Come si attuano le misure di sorveglianza umana delle istruzioni per l'uso", "Obbligo O04; risposta del fornitore V04; modulo di formazione L02"],
  "(f)": ["Le misure se i rischi si concretizzano: governance interna e meccanismi di reclamo", "Obblighi O06 e O11; risposta del fornitore V08"],
};
export const PAESI_IT = { IT: "Italia", PL: "Polonia", DE: "Germania", ES: "Spagna", FR: "Francia", NL: "Paesi Bassi", IE: "Irlanda", AT: "Austria", BE: "Belgio" };
// Who acts and the evidence to keep, for each obligation
export const IT_CHI = { Deployer: "L'azienda", "Provider; deployer checks": "Il fornitore; l'azienda verifica", Employer: "L'azienda come datore di lavoro",
  "Employer as provider": "L'azienda come fornitore", "Provider; deployer keeps it": "Il fornitore; l'azienda la conserva" };
export const IT_PROVE = {
  O01: "Piano di formazione per sistema e ruolo; le misure prese, non un livello garantito (testo del Reg. 2026/1744)",
  O02: "Decisione di fermare l'uso, data, dati cancellati, fornitore avvisato",
  O03: "Immagine dell'avviso; clausola nel contratto con il fornitore",
  O04: "Istruzioni per l'uso agli atti; persone incaricate, formate e con il potere di correggere",
  O05: "Controlli sui dati prima di ogni uso; chi ne è responsabile",
  O06: "Verifiche periodiche; procedura per gli incidenti con il contatto del fornitore",
  O07: "Impostazione della conservazione; chi può leggere i log",
  O08: "Avviso datato a rappresentanti e lavoratori, secondo la procedura nazionale",
  O09: "DPIA firmata dal DPO; informazioni del fornitore ex art. 13 allegate",
  O10: "Avviso nel percorso del candidato o del dipendente",
  O11: "Modello di spiegazione; chi risponde e in quanto tempo",
  O12: "Gestione della qualità, documentazione tecnica, valutazione di conformità, registrazione UE",
  O13: "La valutazione documentata del fornitore, agli atti",
  O14: "I sei elementi dell'art. 27(1), con i rinvii alla DPIA (art. 27(4) modificato); notifica all'autorità di vigilanza del mercato con il modello dell'Ufficio per l'AI (art. 27(3), (5))",
  O15: "Prova della registrazione dell'uso; verifica che il fornitore abbia registrato il sistema (art. 49(1))",
};
export const IT_MOTIVI = {
  V01: "Usare il sistema secondo le istruzioni è il primo obbligo dell'azienda", V02: "Servono per il monitoraggio, la DPIA e le informative in Italia e Spagna",
  V03: "Il controllo sugli effetti discriminatori parte da qui", V04: "Le persone incaricate della sorveglianza si formano su queste",
  V05: "I dati in ingresso devono essere pertinenti e rappresentativi", V06: "Conservare i log è un obbligo dell'azienda",
  V07: "Una modifica significativa chiude il periodo transitorio dell'art. 111(2)", V08: "L'azienda deve informare il fornitore senza indebito ritardo",
  V09: "La DPIA si basa sulle informazioni del fornitore", V10: "La persona interessata può chiedere una spiegazione",
  V11: "Un ente pubblico non può usare un sistema non registrato (art. 26(8))", V12: "L'azienda la conserva e vi fa affidamento",
  V13: "L'obbligo è del fornitore; l'azienda lo verifica", V14: "Riconoscere le emozioni sul lavoro è vietato",
  V15: "L'azienda scrive le informative; i fatti li conosce il fornitore", V16: "Misure di formazione sull'AI per il personale",
};
// what each kind of change rests on
export const IT_BASI = {
  architecture: "L'esempio stesso del considerando 128; art. 3(23)",
  new_inputs: "Art. 3(23): significativa se incide sulla conformità alla sezione 2, a partire dai dati (art. 10); si presume di sì finché il fornitore non dimostra il contrario",
  predetermined_update: "Art. 43(4), considerando 128; per un sistema già in uso, letti insieme al piano di modifiche del fornitore (interpretazione)",
  maintenance: "Art. 3(23): conformità e finalità non cambiano",
  configuration: "L'uso secondo le istruzioni (art. 26(1)) non è una modifica",
  rollout: "Non è una modifica del design; nel nuovo paese valgono le regole nazionali sull'informazione dei lavoratori",
  new_purpose: "Art. 3(23): modifica della finalità prevista; considerando 177; art. 25(1)(b)",
  employer_retrain: "Art. 3(23) e 25(1)(b): non prevista dal fornitore, incide su accuratezza e gestione dei dati",
  repurpose_to_high_risk: "Art. 25(1)(c): il sistema diventa ad alto rischio e il datore di lavoro ne diventa il fornitore",
  emotion_feature: "Art. 5(1)(f): vietata sul lavoro dal 2 febbraio 2025, qualunque sia il calendario",
};
// the few English words inside the references to national law
export const fonte = (s) => s.replace("where AI helps draw them up", "se l'AI aiuta a definirli").replace(" with art.", " e art.").replace(/ of (\d+) December (\d+)/, " del $1 dicembre $2").replace(/ of (\d+) April (\d+)/, " del $1 aprile $2");
