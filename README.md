# Brogliaccio — Registro Eventi per la Sala Operativa di Protezione Civile

Registro eventi per la **sala operativa** di Protezione Civile / esercitazioni: un
brogliaccio digitale che tiene la cronologia degli ingressi/uscite e delle
comunicazioni, con export in Excel.

Un **singolo file HTML**. Doppio clic, si apre nel browser. Niente installazione,
niente server, niente database, niente internet: **i dati restano sul PC**.

![Il brogliaccio con il registro eventi della sala operativa](docs/registro.png)

> 📖 Perché l'ho scritto e come si usa sul campo:
> [articolo sul blog](https://volipindarici.com/blog/brogliaccio-registro-eventi/).

## Come si usa

1. Apri `index.html` con un doppio clic.
2. Scrivi il nome dell'evento e il luogo in alto.
3. **➕ Aggiungi riga** per ogni comunicazione: data e ora sono precompilate ad
   "adesso". Spunta **IN** (`>`) o **OUT** (`<`), scrivi l'ente, la descrizione e le note.
4. **📊 Esporta Excel** per il file `.xlsx` impaginato come il modulo cartaceo.

## Più postazioni "slegate" → report unico

Ogni postazione lavora per conto suo, anche offline. Alla fine si uniscono i dati
senza server e senza database:

1. Ogni postazione: **💾 Salva su file** → un `.json` (con nome operatore/postazione).
2. I file JSON si raccolgono a mano (chiavetta, mail, cartella condivisa).
3. Il coordinatore: **📂 Apri / unisci file**, seleziona **tutti i JSON insieme**.
   Le righe vengono unite, i **duplicati** (stesso evento loggato da due postazioni)
   scartati, e il tutto ordinato per data/ora.
4. **📊 Esporta Excel** → un unico registro finale.

## Salvataggi

- **💾 Salva su file** / **📂 Apri / unisci file** — file `.json`, portabile e riapribile. È il salvataggio "vero".
- **⚡ Memorizza nel browser** / **↩️ Ripristina** — copia veloce in `localStorage`, resta su quel PC/browser.

## Offline

Funziona **completamente offline**: la libreria di export Excel (`xlsx-js-style`) è
incorporata dentro `index.html`, non serve alcuna connessione.

## Licenza

Gratuito e a codice aperto, **CC BY-NC-SA 4.0** (uso non commerciale, con attribuzione,
stessa licenza). Vedi [LICENSE](LICENSE).
