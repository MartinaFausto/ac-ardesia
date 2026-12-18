/*
  Recensioni Google mostrate in Home.

  Per ora sono copiate a mano dalla scheda Google Maps: il testo va lasciato
  identico all'originale (regola di Google). Più avanti questo elenco verrà
  sostituito da quello letto automaticamente dalle API di Google, con gli
  stessi campi, senza cambiare la grafica.

  date: giorno della recensione, formato AAAA-MM-GG
*/

export type Review = {
  author: string;
  rating: number; // da 1 a 5
  text: string;
  date: string;
};

// Voto medio e numero di recensioni, come li mostra Google
export const reviewsSummary = {
  rating: 4.9,
  total: 40,
};

// Copiate dalla scheda Google Maps il 18/12/2026. Google mostra solo il tempo
// trascorso ("1 mese fa"), quindi le date sono approssimate al mese.
export const reviews: Review[] = [
  {
    author: "Lorenzo Squeri",
    rating: 5,
    text: "Azienda seria e professionale. Sono cordiali, disponibili e lavorano molto bene. Realizzano dei veri capolavori. Un’eccellenza nel mondo dell’ardesia.",
    date: "2026-11-18",
  },
  {
    author: "Stefano Ruffa",
    rating: 5,
    text: "Consigliato. Buon materiale e persone cortesi e disponibili.",
    date: "2026-08-18",
  },
  {
    author: "Magic gs",
    rating: 5,
    text: "Ho fatto fare alcuni taglieri di ardesia per il locale di varie misure..... bellissimi!\nOttima azienda, molto seri e professionali!\nGrazie mille.",
    date: "2025-12-18",
  },
];

// Scheda Google Maps dell'azienda (link "Leggi tutte le recensioni")
export const GOOGLE_REVIEWS_URL =
  "https://maps.google.com/?cid=3144957807091233010";
