import type { Metadata } from "next";
import Link from "next/link";

const title = "Psychodietetyk online przy PCOS i insulinooporności";
const description =
  "Wsparcie psychodietetyczne online dla kobiet z PCOS i insulinoopornością. Praca nad nawykami i relacją z jedzeniem bez sztywnych diet. Konsultacje z Warszawy dla całej Polski.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/psychodietetyk-online-pcos-insulinoopornosc/",
  },
  openGraph: {
    title: `${title} | Malwina Kucharska`,
    description,
    type: "website",
  },
};

const BOOKING_URL =
  "https://calendly.com/dietoterapia-kucharska/konsultacja-psychodietetyczna-online";

export default function PcosSupportPage() {
  return (
    <>
      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Psychodietetyk online • Warszawa i cała Polska
          </p>
          <h1 className="mb-5 font-heading text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
            Psychodietetyk online przy PCOS i insulinooporności
          </h1>
          <p className="mx-auto max-w-3xl font-body text-lg leading-relaxed text-neutral-700">
            Masz PCOS lub insulinooporność i jesteś zmęczona kolejnymi dietami?
            Wspieram kobiety w szukaniu zmian, które pasują do ich zdrowia i
            codzienności — bez presji, sztywnych zakazów i obwiniania siebie.
            Konsultacje prowadzę wyłącznie online.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-8 py-4 font-body font-semibold text-white shadow-md transition-colors hover:bg-primary-dark"
            >
              Umów konsultację — 240 zł
            </a>
            <Link
              href="/oferta/"
              className="rounded-full border-2 border-primary px-8 py-4 font-body font-semibold text-primary transition-colors hover:bg-primary-light"
            >
              Zobacz pakiety
            </Link>
          </div>
          <p className="mt-4 font-body text-sm text-neutral-600">
            Konsultacja indywidualna trwa 60 minut.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-neutral-900">
              Czy to wsparcie dla Ciebie?
            </h2>
            <p className="mt-4 font-body leading-relaxed text-neutral-700">
              Możesz skorzystać z konsultacji, jeśli żyjesz z PCOS lub
              insulinoopornością i trudno Ci znaleźć sposób odżywiania, który
              nie wymaga ciągłych restrykcji. To także przestrzeń, by przyjrzeć
              się jedzeniu pod wpływem emocji, zmęczeniu kolejnymi próbami
              odchudzania albo niepewności, od czego zacząć.
            </p>
            <p className="mt-4 font-body leading-relaxed text-neutral-700">
              Nie musisz mieć gotowego celu ani idealnych warunków do zmiany.
              Zaczynamy od Twojej sytuacji, potrzeb i tego, co jest możliwe w
              Twojej codzienności.
            </p>
          </div>
          <div className="rounded-2xl bg-primary-light/20 p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold text-neutral-900">
              Nad czym możemy pracować?
            </h2>
            <ul className="mt-4 space-y-3 font-body leading-relaxed text-neutral-700">
              <li>• spokojniejsza i bardziej elastyczna relacja z jedzeniem,</li>
              <li>• nawyki żywieniowe dopasowane do Twojego zdrowia i rytmu dnia,</li>
              <li>• trudności z jedzeniem pod wpływem stresu lub emocji,</li>
              <li>• indywidualne cele zdrowotne lub sylwetkowe.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-neutral-900">
            Jak wygląda współpraca?
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-heading text-3xl font-bold text-primary">1</p>
              <h3 className="mt-3 font-body text-lg font-semibold text-neutral-900">
                Rozmawiamy o Twojej sytuacji
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Poznaję Twoje potrzeby, codzienność, dotychczasowe doświadczenia
                i cele. Nie musisz przygotowywać się w szczególny sposób.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-heading text-3xl font-bold text-primary">2</p>
              <h3 className="mt-3 font-body text-lg font-semibold text-neutral-900">
                Ustalamy możliwe kroki
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Szukamy rozwiązań dopasowanych do Twoich preferencji, stanu
                zdrowia i realnych możliwości — bez gotowej listy zakazów.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-heading text-3xl font-bold text-primary">3</p>
              <h3 className="mt-3 font-body text-lg font-semibold text-neutral-900">
                Sprawdzamy, co działa
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Jeśli zdecydujesz się na dalsze spotkania, wspólnie omawiamy
                zmiany i dopasowujemy je do Twojego życia.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-neutral-900">
            Pierwsza konsultacja psychodietetyczna online
          </h2>
          <p className="mt-4 font-body leading-relaxed text-neutral-700">
            Spotkanie trwa 60 minut i kosztuje 240 zł. Porozmawiamy o Twoich
            potrzebach i ustalimy, jakie wsparcie może być pomocne. Jeśli masz
            wyniki badań lub zalecenia lekarza, warto je mieć pod ręką.
          </p>
          <p className="mt-4 font-body leading-relaxed text-neutral-700">
            Konsultacja psychodietetyczna nie zastępuje diagnozy ani leczenia
            prowadzonego przez lekarza. W razie potrzeby uwzględniamy zalecenia
            specjalistów, którzy sprawują nad Tobą opiekę.
          </p>
          <Link
            href="/oferta/"
            className="mt-6 inline-flex font-body font-semibold text-primary underline underline-offset-4 hover:text-primary-dark"
          >
            Poznaj pakiety i zasady współpracy
          </Link>
        </div>
      </section>

      <section className="bg-primary-light/20 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-neutral-900">
            Najczęstsze pytania
          </h2>
          <div className="mt-8 space-y-6">
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy przy PCOS muszę schudnąć?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Nie każda osoba z PCOS potrzebuje redukcji. Zdrowe nawyki mogą wspierać
                zdrowie także bez spadku wagi. PCOS występuje również u kobiet
                o niższej masie ciała — samo rozpoznanie PCOS nie jest wskazaniem
                do odchudzania. Jeśli redukcja jest jednym z Twoich celów,
                omawiamy ją indywidualnie, biorąc pod uwagę stan zdrowia,
                preferencje i parametry metaboliczne.
              </p>
            </article>
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy dostanę gotowy jadłospis?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Nie opieram współpracy na sztywnych jadłospisach i zakazach.
                Szukamy elastycznych rozwiązań, które możesz dopasować do
                swojej codzienności.
              </p>
            </article>
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy konsultacje odbywają się stacjonarnie w Warszawie?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Obecnie prowadzę konsultacje wyłącznie online. Możesz dołączyć
                z Warszawy, innego miasta w Polsce lub z zagranicy.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-neutral-900">
            Więcej o PCOS
          </h2>
          <p className="mt-3 font-body leading-relaxed text-neutral-700">
            Sprawdź również artykuły o żywieniu, insulinooporności i masie ciała
            przy PCOS:
          </p>
          <ul className="mt-5 space-y-3 font-body">
            <li>
              <Link className="text-primary underline underline-offset-4" href="/blog/pcos-a-dieta/">
                PCOS a dieta: co jeść? Fakty, mity i praktyczne wskazówki
              </Link>
            </li>
            <li>
              <Link className="text-primary underline underline-offset-4" href="/blog/pcos-insulinoopornosc/">
                PCOS a insulinooporność — jaki jest między nimi związek?
              </Link>
            </li>
            <li>
              <Link className="text-primary underline underline-offset-4" href="/blog/pcos-masa-ciala/">
                PCOS a masa ciała — czy trzeba schudnąć, by zadbać o zdrowie?
              </Link>
            </li>
          </ul>
          <div className="mt-8 border-t border-neutral-200 pt-6">
            <p className="font-body leading-relaxed text-neutral-700">
              Więcej o moim wykształceniu i podejściu do pracy znajdziesz na
              stronie{" "}
              <Link className="text-primary underline underline-offset-4" href="/o-mnie/">
                O mnie
              </Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary px-4 py-12 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-white">
            Nie musisz zaczynać od kolejnej diety
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg leading-relaxed text-white/90">
            Umów konsultację online i sprawdź, czy takie wsparcie będzie dla
            Ciebie odpowiednie.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-8 py-4 font-body font-semibold text-primary-dark shadow-md transition-colors hover:bg-neutral-100"
            >
              Umów konsultację — 240 zł
            </a>
            <Link
              href="/oferta/"
              className="rounded-full border-2 border-white px-8 py-4 font-body font-semibold text-white transition-colors hover:bg-white/10"
            >
              Sprawdź ofertę
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
