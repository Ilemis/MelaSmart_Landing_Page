import screenshotAssistente from "@/assets/screenshot-assistente.jpg";
import screenshotMagazzino from "@/assets/screenshot-magazzino.jpg";
import screenshotVolume from "@/assets/screenshot-volume.jpg";
import screenshotMiscela from "@/assets/screenshot-miscela.jpg";
import screenshotStrategia from "@/assets/screenshot-strategia.jpg";
import screenshotCampi from "@/assets/screenshot-campi.jpg";
import screenshotCarpocapsa from "@/assets/screenshot-carpocapsa.png";
import screenshotMeteo from "@/assets/screenshot-meteo.jpg";
import screenshotGarage from "@/assets/screenshot-garage.jpg";
import screenshotSpesa from "@/assets/screenshot-spesa-intelligente.png";
import screenshotCopilot from "@/assets/screenshot-agronomo-copilot.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Bug, Thermometer, Bell, Bot, Brain, Zap, MessageSquare, Eye, ShoppingCart, Package, Camera, ListChecks } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLightbox, ZoomableImage, type LightboxItem } from "@/components/ImageLightbox";

const spesaDescription =
  "Pianifica gli acquisti partendo dalle esigenze dei trattamenti e dalle scorte già presenti in magazzino. MelaSmart calcola quanto prodotto manca e, quando sono disponibili confezioni verificate, ti mostra quante confezioni acquistare.\n\n" +
  "Nella vista rapida trovi la confezione consigliata. In quella dettagliata puoi confrontare i formati disponibili, vedere la quantità totale da acquistare e l’eventuale eccedenza. Il costo è stimato usando il prezzo medio del prodotto registrato in magazzino.\n\n" +
  "Puoi aggiornare le scorte indicando confezioni e formato oppure acquisire una fattura con una foto, rivedendo quantità e prezzi prima di confermare il carico. Le confezioni proposte entrano nei suggerimenti dopo la verifica.\n\n" +
  "I suggerimenti per confezione sono disponibili per i prodotti con formati verificati nel catalogo.";

const screenshots = [
  {
    image: screenshotAssistente,
    title: "Home Dashboard",
    description: "Panoramica giornaliera con finestre di trattamento, fase fenologica, MelaSmart AI™ Copilot, viste veloci su scorte e ultimi trattamenti.",
  },
  {
    image: screenshotMagazzino,
    title: "Magazzino Predittivo",
    description: "Monitora scorte, costi, imposta soglie di allerta. In ogni card prodotto puoi attivare un popup che scarica le info ministeriali come data smaltimento scorte e stato amministrativo e ricevi suggerimenti intelligenti per gli acquisti.",
  },
  {
    image: screenshotMeteo,
    title: "Agri-Meteo Localizzato",
    description: "Semafori intelligenti da oggi a 7 giorni con grafici controllo nebbie, gelate, fenomeni e nuvole. Dati meteo localizzati su campo con Delta T, umidità, vento e rischio bagnatura.",
  },
  {
    image: screenshotGarage,
    title: "Il tuo Garage",
    description: "Salva i tuoi trattori e atomizzatori con foto, potenza e tipologia. Seleziona il mezzo per la calibrazione e sincronizza il parco macchine con i trattamenti.",
  },
  {
    image: screenshotCampi,
    title: "Wizard step 1",
    description: "Selezione dei campi target e bottone dedicato per entrare nella modalità GIS lite Disegna Campo.",
  },
  {
    image: screenshotMiscela,
    title: "Wizard step 2",
    description: "Componi la miscela selezionando la card prodotto e configura le dosi o cercale con AI per riscontro veloce.",
  },
  {
    image: screenshotVolume,
    title: "Wizard step 3",
    description: "Gestione del volume d'acqua ottimale per ogni trattamento.",
  },
  {
    image: screenshotStrategia,
    title: "Wizard step 4",
    description: "Strategia miscela con dosi chiare per facile lettura, avvio modalità campo per attivare la visuale tachimetro GPS con avvisi per discostamento rispetto alla velocità target, salvataggio miscela nei preferiti.",
  },
];

/* Copertine in evidenza: indice 0 = Spesa, indice 1 = Copilot, indice 2 = Carpocapsa,
   poi gli screenshot a partire dall'indice 3. */
const lightboxItems: LightboxItem[] = [
  {
    src: screenshotSpesa,
    alt: "Spesa Intelligente Premium",
    title: "Spesa Intelligente Premium",
    description: spesaDescription,
  },
  {
    src: screenshotCopilot,
    alt: "Assistente Agronomo - MelaSmart AI™ Copilot",
    title: "MelaSmart AI™ Copilot",
    description:
      "Una nuova architettura Google Gemini 3.x con 3 livelli di intelligenza: Standard per risposte immediate, Premium per analisi approfondite e Ragionamento High con l'esclusivo Gemini 4 Hydrogen.",
  },
  {
    src: screenshotCarpocapsa,
    alt: "Monitoraggio Carpocapsa",
    title: "Monitoraggio Carpocapsa",
    description:
      "Registra le catture nelle trappole e il conteggio dei Gradi Giorno (GDD) parte automaticamente. Ricevi alert intelligenti al raggiungimento delle soglie critiche.",
  },
  ...screenshots.map((s) => ({
    src: s.image,
    alt: s.title,
    title: s.title,
    description: s.description,
  })),
];

const ScreenshotCard = ({
  screenshot,
  onZoom,
}: {
  screenshot: typeof screenshots[0];
  onZoom: () => void;
}) => (
  <div className="group relative h-full">
    <div className="absolute inset-0 bg-gradient-to-br from-melasmart-green/10 to-transparent rounded-4xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative glass rounded-4xl p-6 tilt-card h-full">
      <div className="relative overflow-hidden rounded-3xl bg-secondary/30 flex justify-center">
        <ZoomableImage
          src={screenshot.image}
          alt={screenshot.title}
          onZoom={onZoom}
          imgClassName="w-auto max-h-[500px] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-6 text-center">
        <h3 className="text-xl font-semibold mb-2">{screenshot.title}</h3>
        <p className="text-muted-foreground whitespace-pre-line">{screenshot.description}</p>
      </div>
    </div>
  </div>
);

const CopilotCard = ({ onZoom }: { onZoom: () => void }) => (
  <div className="group relative h-full">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-melasmart-green/10 to-accent/10 rounded-4xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative overflow-hidden rounded-4xl border-2 border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 p-8 tilt-card h-full">
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-full uppercase tracking-wider animate-pulse">
          🆕 Novità
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center">
        <div className="relative overflow-hidden rounded-3xl bg-secondary/20 flex justify-center lg:w-1/2 border border-primary/10">
          <ZoomableImage
            src={screenshotCopilot}
            alt="Assistente Agronomo - MelaSmart AI™ Copilot"
            onZoom={onZoom}
            imgClassName="w-full max-h-[420px] object-contain"
          />
        </div>

        <div className="lg:w-1/2 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary/10">
              <Bot className="h-7 w-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold">MelaSmart AI™ Copilot</h3>
          </div>

          <p className="text-muted-foreground text-base leading-relaxed">
            Una nuova architettura Google Gemini 3.x con <strong>3 livelli di intelligenza</strong>: Standard per risposte immediate, Premium per analisi approfondite e Ragionamento High con l'esclusivo <strong>Gemini 4 Hydrogen</strong>. Salva e ricarica le tue domande dalla cronologia. Con Vision avanzata puoi scattare una foto e ottenere una diagnosi fitosanitaria su foglie, frutti e parassiti.
          </p>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-melasmart-green/10 border border-melasmart-green/20">
              <Zap className="h-4 w-4 text-melasmart-green" />
              <span className="text-sm font-medium">Standard · Gemini 3.1 Flash-Lite</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-accent border border-accent-foreground/10">
              <Brain className="h-4 w-4 text-accent-foreground" />
              <span className="text-sm font-medium">Premium · Gemini 3.5 Flash</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-primary/10 border border-primary/30">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-sm font-bold">High · Gemini 4 Hydrogen</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-secondary border border-border">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Cronologia domande</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-melasmart-green/10 border border-melasmart-green/20">
              <Eye className="h-4 w-4 text-melasmart-green" />
              <span className="text-sm font-medium">Vision avanzata Premium</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground italic">
            Ecosistema Google Gemini 3.x · Più veloce · Più preciso · Più consapevole del contesto agricolo
          </p>
        </div>
      </div>
    </div>
  </div>
);

const CarpocapsaCard = ({ onZoom }: { onZoom: () => void }) => (
  <div className="group relative h-full">
    <div className="absolute inset-0 bg-gradient-to-br from-semaforo-verde/15 via-melasmart-green/10 to-semaforo-giallo/10 rounded-4xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative overflow-hidden rounded-4xl border-2 border-melasmart-green/30 bg-gradient-to-br from-card via-card to-melasmart-green/5 p-8 tilt-card h-full">
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        <div className="relative overflow-hidden rounded-3xl bg-secondary/20 flex justify-center lg:w-1/2 border border-melasmart-green/10">
          <ZoomableImage
            src={screenshotCarpocapsa}
            alt="Monitoraggio Carpocapsa"
            onZoom={onZoom}
            imgClassName="w-full max-h-[420px] object-contain"
          />
        </div>

        <div className="lg:w-1/2 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-melasmart-green/10">
              <Bug className="h-7 w-7 text-melasmart-green" />
            </div>
            <h3 className="text-2xl font-bold">Monitoraggio Carpocapsa</h3>
          </div>

          <p className="text-muted-foreground text-base leading-relaxed">
            Registra le catture nelle trappole e il conteggio dei <strong>Gradi Giorno (GDD)</strong> parte automaticamente. Ricevi alert intelligenti al raggiungimento delle soglie critiche.
          </p>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-melasmart-green/10 border border-melasmart-green/20">
              <Thermometer className="h-4 w-4 text-melasmart-green" />
              <span className="text-sm font-medium">Calcolo GDD automatico</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-semaforo-giallo/10 border border-semaforo-giallo/30">
              <Bell className="h-4 w-4 text-semaforo-giallo" />
              <span className="text-sm font-medium">Alert a 55° GDD</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-semaforo-rosso/10 border border-semaforo-rosso/30">
              <Bell className="h-4 w-4 text-semaforo-rosso" />
              <span className="text-sm font-medium">Alert a 150° GDD</span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground italic">
            Esclusivo per coltura Melo · Ciclo a generazioni
          </p>
        </div>
      </div>
    </div>
  </div>
);

const SpesaCard = ({ onZoom }: { onZoom: () => void }) => (
  <div className="group relative h-full">
    <div className="absolute inset-0 bg-gradient-to-br from-warm/15 via-melasmart-green/10 to-accent/10 rounded-4xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative overflow-hidden rounded-4xl border-2 border-warm/30 bg-gradient-to-br from-card via-card to-warm/5 p-8 tilt-card h-full">
      <div className="absolute top-4 right-4 z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-warm text-warm-foreground text-xs font-bold rounded-full uppercase tracking-wider animate-pulse">
          🆕 Novità
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center">
        <div className="relative overflow-hidden rounded-3xl bg-secondary/20 flex justify-center lg:w-1/2 border border-warm/10">
          <ZoomableImage
            src={screenshotSpesa}
            alt="Spesa Intelligente Premium"
            onZoom={onZoom}
            imgClassName="w-full max-h-[420px] object-contain"
          />
        </div>

        <div className="lg:w-1/2 space-y-5">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-warm/10">
              <ShoppingCart className="h-7 w-7 text-warm-dark" />
            </div>
            <h3 className="text-2xl font-bold">Spesa Intelligente Premium</h3>
          </div>

          <p className="text-muted-foreground text-base leading-relaxed whitespace-pre-line">
            {spesaDescription}
          </p>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-warm/10 border border-warm/20">
              <ShoppingCart className="h-4 w-4 text-warm-dark" />
              <span className="text-sm font-medium">Confezione consigliata</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-melasmart-green/10 border border-melasmart-green/20">
              <ListChecks className="h-4 w-4 text-melasmart-green" />
              <span className="text-sm font-medium">Vista rapida e dettagliata</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-warm/10 border border-warm/20">
              <Camera className="h-4 w-4 text-warm-dark" />
              <span className="text-sm font-medium">Fattura con una foto</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-secondary border border-border">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Formati verificati in catalogo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const AppPreviewSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { open, lightbox } = useLightbox(lightboxItems);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div
          ref={ref}
          className={`text-center mb-16 space-y-4 scroll-reveal ${isVisible ? "visible" : ""}`}
        >
          <span className="inline-block px-4 py-2 bg-accent text-accent-foreground text-sm font-medium rounded-full">
            Anteprima App
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Dai trattamenti alla raccolta, <span className="text-gradient-green">tutto prende forma.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Organizza trattamenti, magazzino, varietà e raccolta con strumenti dedicati, da smartphone, tablet o computer.
          </p>
        </div>

        {/* Highlight carousel: Spesa + Copilot + Carpocapsa */}
        <div className="mb-8 lg:mb-12">
          <Carousel className="w-full" opts={{ align: "start" }}>
            <CarouselContent>
              <CarouselItem>
                <SpesaCard onZoom={() => open(0)} />
              </CarouselItem>
              <CarouselItem>
                <CopilotCard onZoom={() => open(1)} />
              </CarouselItem>
              <CarouselItem>
                <CarpocapsaCard onZoom={() => open(2)} />
              </CarouselItem>
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-6">
              <CarouselPrevious className="relative static translate-y-0" />
              <CarouselNext className="relative static translate-y-0" />
            </div>
          </Carousel>
        </div>

        {/* Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-12">
          {screenshots.map((screenshot, index) => (
            <ScreenshotCard
              key={index}
              screenshot={screenshot}
              onZoom={() => open(index + 3)}
            />
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden">
          <Carousel className="w-full">
            <CarouselContent>
              {screenshots.map((screenshot, index) => (
                <CarouselItem key={index}>
                  <ScreenshotCard
                    screenshot={screenshot}
                    onZoom={() => open(index + 3)}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-6">
              <CarouselPrevious className="relative static translate-y-0" />
              <CarouselNext className="relative static translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
      {lightbox}
    </section>
  );
};

export default AppPreviewSection;
