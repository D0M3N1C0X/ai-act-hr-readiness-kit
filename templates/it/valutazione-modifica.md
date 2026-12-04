# Valutazione di una modifica a un sistema di IA ad alto rischio

Da compilare per ogni rilascio del fornitore e per ogni modifica che HR apporta a un sistema che il registro
classifica ad alto rischio (o che intende destinare a un uso ad alto rischio), **prima della messa in produzione**.
Risponde alle tre domande della sezione 12 del report: la modifica chiude il periodo transitorio? Da quando? Il
datore di lavoro diventa fornitore?

**Sistema:** ______________ (ID registro ____)  **Modifica:** ______________  **Data prevista:** __________
**Fatta da:** Fornitore / Datore di lavoro (team: ______)  **Nota di rilascio o ticket:** ______________

## 1. Che cosa cambia

| Domanda | Risposta | Evidenza |
|---|---|---|
| Sostituita l'architettura del modello o del software? | Sì / No | |
| Nuovi dati di input o nuove variabili? Quali? | Sì / No | |
| Riaddestramento? Dentro il piano di modifiche documentato dal fornitore? | Sì, dentro / Sì, fuori / No | Riferimento al piano: |
| Cambia la finalità prevista: una nuova decisione, nuove persone, un nuovo uso dell'output? | Sì / No | |
| Solo configurazione nei limiti delle istruzioni per l'uso? | Sì / No | Sezione delle istruzioni: |
| Solo correzioni di errori, patch di sicurezza, interfaccia? | Sì / No | |
| Si deducono emozioni da voce, volto, gesti o digitazione? | Sì / No | |

## 2. Lettura

| Verifica | Esito |
|---|---|
| Riconoscimento delle emozioni sul luogo di lavoro (art. 5, par. 1, lett. f) | Vietato: fermarsi e rifiutare la funzione / Non pertinente |
| Modifica sostanziale: non prevista, incide sulla conformità alla sezione 2 o sulla finalità prevista (art. 3, punto 23; considerando 177) | Sì / No / Incerto (chiedere al fornitore, punto 3) |
| In produzione dal 2 dicembre 2027 in poi (art. 111, par. 2)? | Sì: le regole sull'alto rischio si applicano da quella data / No: il periodo transitorio continua |
| Il datore di lavoro diventa fornitore (art. 25, par. 1, lett. b-c)? | Sì: serve il fascicolo del fornitore prima della messa in produzione / No |

## 3. Se incerto: chiedere per iscritto al fornitore

- La modifica è prevista nel vostro piano di modifiche documentato? Inviate il riferimento.
- Incide su accuratezza, robustezza, governance dei dati, registrazione dei log o sorveglianza umana come documentate?
- Come fornitore, la considerate una modifica sostanziale? Se no, perché?
- Istruzioni per l'uso aggiornate, se cambia qualcosa per chi utilizza il sistema.

## 4. Conseguenze e decisione

- [ ] Lavoratori e rappresentanze da informare di nuovo (norme nazionali; per l'Italia, art. 1-bis co. 5 D.lgs. 152/1997: almeno 24 ore prima)
- [ ] DPIA e valutazione d'impatto sui diritti fondamentali riesaminate
- [ ] Chi esercita la sorveglianza umana informato delle novità
- [ ] Riga del registro aggiornata (classe, ruolo, tempi)

| Decisione | Nome, ruolo | Data |
|---|---|---|
| Messa in produzione / dopo: ______ / modifica da non fare | | |
