import { BookOpen, Map, Package, Truck, Check } from "lucide-react";

const blocks = [
  { n: 1, name: "Diario", icon: BookOpen, title: "Tutta la raccolta, giorno per giorno.",
    text: "Registra kg, casse o bins per varietà. Nel diario ritrovi il totale della stagione, la quantità di oggi e i contenitori raggruppati per formato.",
    points: ["Totale stagionale e riepilogo di oggi", "Contenitori raggruppati per formato", "Totale iniziale per partire a stagione avviata"] },
  { n: 2, name: "Varietà e mappa", icon: Map, title: "Il tuo frutteto, varietà per varietà.",
    text: "Organizza le varietà, assegna un colore e disegna le loro zone sulla mappa. Anche più gruppi di filari possono appartenere alla stessa varietà.",
    points: ["Zone e superfici sempre consultabili", "Confini disegnati o copiati dai campi", "Mappa integrata nella sezione Varietà"] },
  { n: 3, name: "Casse e bins", icon: Package, title: "Tu conti le casse. MelaSmart stima i kg.",
    text: "Configura i tuoi contenitori con il riempimento medio. Quando hai una pesata effettiva, inseriscila per usare il peso misurato.",
    points: ["Formati personalizzati di casse e bins", "Peso medio distinto dalla capacità nominale", "Ricalcolo delle stime con anteprima"] },
  { n: 4, name: "Destinazioni", icon: Truck, title: "Sai dove va la frutta. E quanta ne resta.",
    text: "Segui vendite, conferimenti, trasformazioni e scarti. Programma gli utilizzi futuri e distingui le quantità impegnate da quelle ancora disponibili.",
    points: ["Casse e bins raccolti, utilizzati e impegnati", "Disponibilità complessiva e per varietà", "Prodotti ottenuti dalle trasformazioni"] },
];

const RaccoltaSection = () => (
  <section id="raccolta" className="py-20 px-4">
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-12">
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-semibold text-primary mb-4">🆕 Raccolta</span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Raccolta</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {blocks.map((b) => (
          <div key={b.n} className="glass-card rounded-2xl p-6 border border-border/50 bg-card/60 backdrop-blur-md hover:-translate-y-1 transition-transform">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><b.icon className="h-5 w-5" /></span>
              <span className="text-sm font-bold text-muted-foreground">{b.n} · {b.name}</span>
            </div>
            <h3 className="text-xl font-bold mb-2">{b.title}</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">{b.text}</p>
            <ul className="space-y-2">
              {b.points.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm font-medium"><Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default RaccoltaSection;
