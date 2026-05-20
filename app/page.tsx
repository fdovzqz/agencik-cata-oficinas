import { Button } from "@/components/ui/button";
import { Coffee, Truck, FileCheck, CalendarCheck, Package, Vote, Repeat } from "lucide-react";

const CALENDLY_URL = "https://calendly.com/agencik-cata/15min";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="bg-amber-50 px-6 py-20 lg:py-32">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-700/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-amber-800 backdrop-blur">
            <Coffee className="size-4" />
            Para oficinas en CDMX, Monterrey y Guadalajara
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            Café de especialidad que tu equipo va a presumir en LinkedIn
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            Curamos una cata personalizada de granos mexicanos para tu oficina.
            Tú eliges los favoritos del equipo y nosotros nos encargamos del
            resto: entrega, equipo y capacitación al barista interno.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-amber-700 px-8 text-base font-semibold text-white shadow-lg shadow-amber-700/20 hover:bg-amber-800"
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserva una cata de 15 min
              </a>
            </Button>
            <p className="text-sm text-stone-600">
              Gratis · Sin compromiso · 15 minutos por Zoom
            </p>
          </div>
        </div>
      </section>

      {/* Propuesta de valor */}
      <section className="bg-white px-6 py-20 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Por qué oficinas de 20 a 100 personas eligen Agencik Cata
          </h2>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <article className="rounded-2xl border border-stone-200 bg-amber-50/50 p-8 transition-shadow hover:shadow-lg">
              <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-amber-700 text-white">
                <Coffee className="size-6" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900">
                Café que sí toman
              </h3>
              <p className="mt-3 leading-relaxed text-stone-700">
                Nada de granos genéricos olvidados en la alacena. Hacemos la
                cata con tu equipo y solo facturamos lo que de verdad les late.
              </p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-amber-50/50 p-8 transition-shadow hover:shadow-lg">
              <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-amber-700 text-white">
                <Truck className="size-6" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900">
                Logística sin dolores de cabeza
              </h3>
              <p className="mt-3 leading-relaxed text-stone-700">
                Entregas quincenales en CDMX, Monterrey y Guadalajara. Si se
                acaba antes, reponemos sin costo extra.
              </p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-amber-50/50 p-8 transition-shadow hover:shadow-lg">
              <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-amber-700 text-white">
                <FileCheck className="size-6" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900">
                Tu RH lo va a amar
              </h3>
              <p className="mt-3 leading-relaxed text-stone-700">
                Una factura, un contacto, un reporte mensual de consumo.
                Deducible al 100% como gasto de oficina.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-stone-50 px-6 py-20 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
            Así de fácil empieza tu equipo
          </h2>
          <ol className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <li className="relative rounded-2xl bg-white p-7 shadow-sm ring-1 ring-stone-200">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-amber-700 text-base font-bold text-white">
                  1
                </span>
                <CalendarCheck className="size-5 text-amber-700" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900">
                Agendas una cata de 15 min
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Por Zoom, sin compromiso. Te preguntamos por tu equipo, espacio
                y presupuesto.
              </p>
            </li>
            <li className="relative rounded-2xl bg-white p-7 shadow-sm ring-1 ring-stone-200">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-amber-700 text-base font-bold text-white">
                  2
                </span>
                <Package className="size-5 text-amber-700" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900">
                Mandamos muestras a tu oficina
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                5 granos mexicanos curados para que el equipo los pruebe durante
                una semana.
              </p>
            </li>
            <li className="relative rounded-2xl bg-white p-7 shadow-sm ring-1 ring-stone-200">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-amber-700 text-base font-bold text-white">
                  3
                </span>
                <Vote className="size-5 text-amber-700" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900">
                El equipo vota sus favoritos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Por WhatsApp o formulario. Nosotros tabulamos y armamos tu
                mezcla ganadora.
              </p>
            </li>
            <li className="relative rounded-2xl bg-white p-7 shadow-sm ring-1 ring-stone-200">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-amber-700 text-base font-bold text-white">
                  4
                </span>
                <Repeat className="size-5 text-amber-700" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900">
                Recibes tu suscripción quincenal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                Granos frescos, molidos como los pidan, entregados en tu
                oficina. Cancela cuando quieras.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-amber-700 px-6 py-20 lg:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-amber-50 sm:text-4xl lg:text-5xl">
            ¿Listo para que tu oficina huela a café de verdad?
          </h2>
          <div className="mt-10 flex flex-col items-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-amber-50 px-8 text-base font-semibold text-amber-900 shadow-lg hover:bg-white"
            >
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserva una cata de 15 min
              </a>
            </Button>
            <p className="text-sm text-amber-100/90">
              Respondemos en menos de 24 hrs hábiles.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 px-6 py-10 text-center text-sm text-stone-400">
        © 2025 Agencik Cata · CDMX · Monterrey · Guadalajara
      </footer>
    </main>
  );
}
