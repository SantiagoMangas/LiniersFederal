import {
  Bike,
  Trophy,
  Gift,
  Shirt,
  MessageCircle,
  Wallet,
  Hash,
  Instagram,
  Calendar,
  Plus,
} from "lucide-react"

const WHATSAPP_NUMBER = "5492915093873"
const BONO_PRICE: number | null = null
const NUMBERS_PER_BONO = 2
const TOTAL_PRIZES = 10
const MAIN_DRAW_DATE = "Sábado 13 de febrero de 2027"
const AUTH_NUMBER: string | null = null
const INSTAGRAM_HANDLE = "liniersvoley_bahiablanca"

const MAIN_PRIZES = [
  { place: 1, name: "Una moto", highlight: true },
  { place: 2, name: "Un lechón" },
  { place: 3, name: "Camiseta de entrenamiento" },
  { place: 4, name: "Camiseta de entrenamiento" },
  { place: 5, name: "Camiseta de entrenamiento" },
]

const INTERMEDIATE_DRAWS = [
  {
    date: "Miércoles 23 de diciembre",
    prizes: ["Una canasta navideña", "Una camiseta de entrenamiento"],
    note: "En vivo por Instagram @liniersvoley_bahiablanca",
  },
  {
    date: "Todos los sábados, del 26/12/2026 al 6/2/2027",
    prizes: [
      "Una camiseta de entrenamiento",
      "Una pizza a elección + gaseosa de 2,25 L",
    ],
  },
]

const WHATSAPP_BONO_TEXT =
  "Hola! Quiero comprar un bono de la rifa por la moto del Club Liniers Vóley."

function bonoPriceSuffix(): string {
  if (BONO_PRICE === null) return " · consultá el valor"
  return ` · $${BONO_PRICE.toLocaleString("es-AR")}`
}

const PARTICIPATION_STEPS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    detail: "Escribinos y te guiamos",
  },
  {
    icon: Wallet,
    label: "Pagá tu bono",
    detail: (
      <>
        Alias{" "}
        <code className="font-semibold text-black">liniersfederal2027</code>
        {bonoPriceSuffix()}
      </>
    ),
  },
  {
    icon: Hash,
    label: `${NUMBERS_PER_BONO} números`,
    detail: "Participás de todos los sorteos",
  },
]

function prizeIcon(name: string, highlight?: boolean) {
  if (highlight || name.toLowerCase().includes("moto")) return Bike
  if (name.toLowerCase().includes("lechón")) return Gift
  if (name.toLowerCase().includes("camiseta")) return Shirt
  return Trophy
}

export function Rifas() {
  const extraPrizesCount = TOTAL_PRIZES - MAIN_PRIZES.length
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_BONO_TEXT)}`
  const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE}`

  return (
    <section id="rifas" className="overflow-x-hidden bg-white py-16 px-4 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-balance font-sans text-4xl font-black uppercase tracking-tight text-black md:text-5xl lg:text-6xl">
            Vamos por la séptima: la gran rifa
          </h2>
          <div className="mx-auto h-1 w-24 bg-black" />
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            En febrero de 2027 los chicos del vóley de Liniers representan por
            séptimo año consecutivo a Bahía Blanca en la Liga Federal Argentina
            de Vóley. Con tu bono ayudás a que viajen, y participás de muchos
            sorteos.
          </p>
        </div>

        <div className="mb-10 overflow-hidden rounded-2xl border-2 border-black bg-black p-6 text-white md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="text-left">
              <p className="mb-2 text-sm font-bold tracking-wider text-white/70 uppercase">
                Sorteo principal
              </p>
              <p className="flex items-center gap-2 text-xl font-bold md:text-2xl">
                <Calendar className="h-6 w-6 shrink-0" />
                {MAIN_DRAW_DATE}
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-sm">
              <div className="rounded-full bg-white p-3">
                <Bike className="h-9 w-9 text-black" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/70">1º premio</p>
                <p className="text-2xl font-black uppercase md:text-3xl">
                  La moto
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10">
          <h3 className="mb-4 text-center text-xl font-bold text-black md:text-left">
            Premios del gran sorteo
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_PRIZES.map((prize) => {
              const Icon = prizeIcon(prize.name, prize.highlight)
              return (
                <div
                  key={prize.place}
                  className={`rounded-xl border-2 bg-background p-4 transition-all hover:shadow-lg ${
                    prize.highlight
                      ? "border-black shadow-lg"
                      : "border-border hover:border-black"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 rounded-full bg-black p-2.5">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-muted-foreground">
                        {prize.place}° premio
                      </p>
                      <p className="font-bold text-black">{prize.name}</p>
                    </div>
                  </div>
                </div>
              )
            })}
            {extraPrizesCount > 0 && (
              <div className="flex min-h-[88px] items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/20 p-4">
                <div className="flex items-center gap-2 text-center md:text-left">
                  <Plus className="h-5 w-5 shrink-0 text-black" />
                  <p className="text-sm font-semibold text-muted-foreground">
                    Y +{extraPrizesCount} premios más, muy pronto
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mb-10 rounded-xl border-2 border-border bg-background p-6 md:p-8">
          <h3 className="mb-1 text-xl font-bold text-black">
            Sorteos especiales con cada bono
          </h3>
          <p className="mb-6 text-sm text-muted-foreground">
            {NUMBERS_PER_BONO} números por bono · todos los sorteos intermedios
            y el gran sorteo de la moto.
          </p>
          <ul className="space-y-5">
            {INTERMEDIATE_DRAWS.map((draw, index) => (
              <li key={index}>
                <p className="mb-1 inline-flex max-w-full items-start gap-2 break-words text-sm font-bold text-black">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0" />
                  {draw.date}
                </p>
                <p className="text-sm break-words text-muted-foreground">
                  {draw.prizes.join(" · ")}
                </p>
                {"note" in draw && draw.note && (
                  <p className="mt-1 text-xs text-muted-foreground italic">
                    {draw.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="mb-3 text-center text-lg font-bold text-black">
            Cómo participar
          </h3>
          <div className="grid gap-2 rounded-xl border-2 border-border bg-background p-3 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
            {PARTICIPATION_STEPS.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 px-2 py-2 sm:flex-col sm:px-3 sm:py-3 sm:text-center"
                >
                  <div className="shrink-0 rounded-full bg-black p-2">
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="min-w-0 text-left sm:text-center">
                    <p className="text-sm font-bold text-black">{step.label}</p>
                    <p className="text-xs leading-snug text-muted-foreground">
                      {step.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full bg-black px-8 py-3.5 text-base font-bold text-white transition-transform hover:scale-105 sm:w-auto"
          >
            Quiero mi bono
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-black bg-transparent px-8 py-3.5 text-base font-bold text-black transition-colors hover:bg-black hover:text-white sm:w-auto"
          >
            <Instagram className="h-5 w-5" />
            Seguinos en Instagram
          </a>
        </div>

        {AUTH_NUMBER != null && (
          <p className="mt-6 text-center text-xs text-muted-foreground">
            Rifa autorizada Nº {AUTH_NUMBER}.
          </p>
        )}
      </div>
    </section>
  )
}