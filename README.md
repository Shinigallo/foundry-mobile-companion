# Foundry VTT - Mobile Companion App

Questo modulo per **Foundry Virtual Tabletop (v11 / v12)** è pensato per i giocatori che partecipano a sessioni dal vivo o ibride e vogliono usare il proprio **smartphone** come scheda del personaggio, senza fondere la batteria caricando pesanti mappe 3D o menu inutili.

## Funzionalità Principali

* 📱 **Rilevamento Automatico Mobile:** Riconosce automaticamente quando un giocatore si connette tramite smartphone (o forzando l'url con `?mobile=true`).
* 🚀 **Zero Lag, Zero Batteria Persa:** Disattiva l'intero caricamento del "Canvas" (la mappa di gioco), della barra laterale e della chat sul dispositivo.
* 🛡️ **Scheda Nativa 100% Fullscreen:** Forza l'apertura della scheda ufficiale di D&D 5e (v3+) a tutto schermo, trasformandola in una Web App reattiva in verticale.
* 👥 **Selettore Intelligente:** Se l'utente non ha un personaggio "Predefinito", gli verrà mostrato un menù pulito per scegliere uno qualsiasi dei personaggi su cui ha i permessi di Proprietario/Osservatore.

## Installazione (Manuale)

1. Scarica il codice di questa repository o clona la cartella.
2. Posiziona l'intera cartella in `[Tua-Cartella-Foundry]/Data/modules/foundry-mobile-companion`.
3. Riavvia Foundry VTT.
4. Entra nel tuo Mondo come Game Master, vai nella scheda "Gestione Moduli" e attiva **Mobile Companion App**.

## Configurazione Rete (Raccomandata)
Per velocizzare drasticamente il caricamento delle risorse su smartphone, assicurati che nel file `Config/options.json` del server Foundry siano impostate su `true` le seguenti variabili:
```json
  "compressSocket": true,
  "compressStatic": true
```

## Come usarlo

Basta collegarsi al link di Foundry dal browser del cellulare. Il modulo farà tutto da solo nascondendo l'interfaccia.
Se vuoi testarlo dal tuo PC, aggiungi `?mobile=true` alla fine dell'indirizzo. Esempio:
`http://il-tuo-server:30000/?mobile=true`
