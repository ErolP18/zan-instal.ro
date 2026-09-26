export type Service = {
  id: string;
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  {
    id: "montaj-split",
    title: "Montaj aparate split",
    summary:
      "Unitate interioară + exterioară, traseu frigorific, electrică și evacuare condens — conform fișei aparatului.",
    details: [
      "Alegere putere (BTU) după metraj și expunere",
      "Traseu pe fațadă sau ascuns, cu protecție UV",
      "Test final și predare garanție manoperă",
    ],
  },
  {
    id: "multi-split-vrf",
    title: "Sisteme multi-unitate",
    summary:
      "Mai multe camere sau etaje, o fațadă cu condensatoare — școli, birouri, clădiri publice.",
    details: [
      "Coordonare cu administrator / beneficiar",
      "Montaj la înălțime, acces sigur",
      "Documente la recepție când e cazul",
    ],
  },
  {
    id: "service-intretinere",
    title: "Service & întreținere",
    summary:
      "Curățare filtre, verificări sezoniere, diagnoză — ca aparatul să meargă și după primul an.",
    details: [
      "Contracte pentru instituții",
      "Intervenții în sezonul cald",
      "Reparații oneste, fără înlocuiri inutile",
    ],
  },
  {
    id: "consultanta",
    title: "Deviz & consultanță",
    summary:
      "Vizită sau poze pe WhatsApp — primești listă clară: echipament, manoperă, accesorii.",
    details: [
      "Deviz scris înainte de start",
      "Poți aduce aparatul tău sau recomandăm noi",
      "Termene realiste, nu promisiuni goale",
    ],
  },
];
