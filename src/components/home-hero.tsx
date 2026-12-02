import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="border-b border-border">
      <div className="container-site grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="max-w-xl lg:max-w-none">
          <p className="text-sm font-medium text-cool">
            Montaj aer condiționat · Timișoara & județul Timiș
          </p>
          <h1 className="font-display mt-3 text-[2rem] font-semibold leading-[1.12] tracking-tight text-text sm:text-[2.75rem] lg:text-[3rem]">
            Montaj și service climatizare — apartamente, birouri și clădiri publice.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-text-soft sm:text-lg">
            {site.description}
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex rounded-full bg-text px-6 py-3 text-sm font-semibold text-bg-elevated transition hover:bg-cool"
            >
              Cere ofertă
            </Link>
          </div>
        </div>

        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#e8e6e2] lg:aspect-[4/5]">
          <Image
            src="/images/lucrari/lucrare-06.jpg"
            alt="Instalații climatizare pe clădire"
            fill
            className="object-cover"
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 480px"
          />
        </div>
      </div>
    </section>
  );
}
