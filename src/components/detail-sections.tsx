import { clientTypes, serviceAreas } from "@/data/areas";
import { montajIncludes, warrantyNotes, brandsNote } from "@/data/montaj-details";
import { processSteps } from "@/data/process";

export function AreasSection() {
  return (
    <section className="container-site py-16 lg:py-20">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-semibold tracking-tight">Unde lucrăm</h2>
        <p className="mt-3 text-text-soft">
          Baza noastră e în Timiș — deplasări zilnice în localitățile de mai jos. Dacă nu
          vezi orașul tău, sună; adesea acoperim tot județul.
        </p>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="surface p-6">
          <h3 className="text-sm font-semibold text-cool">Zona metropolitană</h3>
          <p className="mt-3 flex flex-wrap gap-2 text-sm text-text-soft">
            {serviceAreas.main.map((city) => (
              <span
                key={city}
                className="rounded-full border border-border bg-bg px-3 py-1"
              >
                {city}
              </span>
            ))}
          </p>
        </div>
        <div className="surface p-6">
          <h3 className="text-sm font-semibold text-cool">Restul județului Timiș</h3>
          <p className="mt-3 flex flex-wrap gap-2 text-sm text-text-soft">
            {serviceAreas.county.map((city) => (
              <span
                key={city}
                className="rounded-full border border-border bg-bg px-3 py-1"
              >
                {city}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ClientTypesSection() {
  return (
    <section className="border-y border-border bg-bg-elevated">
      <div className="container-site py-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          Cu cine lucrăm
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {clientTypes.map((item) => (
            <article key={item.title} className="surface p-6">
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-soft">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MontajIncludesSection() {
  return (
    <section className="container-site py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Ce intră într-un montaj standard
          </h2>
          <ul className="mt-6 space-y-3 text-sm text-text-soft">
            {montajIncludes.map((line) => (
              <li key={line} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-6">
          <div className="surface p-6">
            <h3 className="font-display text-lg font-semibold">Garanție & service</h3>
            <ul className="mt-3 space-y-2 text-sm text-text-soft">
              {warrantyNotes.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <p className="text-sm leading-relaxed text-text-soft">{brandsNote}</p>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section className="bg-cool-soft">
      <div className="container-site py-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold tracking-tight">
          Cum decurge colaborarea
        </h2>
        <ol className="mt-10 space-y-6">
          {processSteps.map((step, i) => (
            <li key={step.title} className="flex gap-4 sm:gap-6">
              <span className="font-display text-2xl font-semibold tabular-nums text-accent/80">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="surface flex-1 p-5 sm:p-6">
                <h3 className="font-semibold text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-soft">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
