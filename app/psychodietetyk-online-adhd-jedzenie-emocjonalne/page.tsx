import type { Metadata } from "next";
import Link from "next/link";

const title = "ADHD a jedzenie i odchudzanie — wsparcie online";
const description =
  "Psychodietetyczne wsparcie online dla kobiet z ADHD, które chcą schudnąć lub zmagają się z jedzeniem emocjonalnym. Praktyczne strategie bez presji i sztywnych diet.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/psychodietetyk-online-adhd-jedzenie-emocjonalne/",
  },
  openGraph: {
    title: `${title} | Malwina Kucharska`,
    description,
    type: "website",
  },
};

const BOOKING_URL =
  "https://calendly.com/dietoterapia-kucharska/konsultacja-psychodietetyczna-online";

export default function AdhdSupportPage() {
  return (
    <>
      <section className="bg-background py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Psychodietetyk online • wsparcie przy ADHD
          </p>
          <h1 className="mb-5 font-heading text-4xl font-bold leading-tight text-neutral-900 md:text-5xl">
            Psychodietetyk online dla kobiet z ADHD
          </h1>
          <p className="mx-auto mb-4 max-w-3xl font-body text-xl font-semibold leading-relaxed text-primary-dark">
            Wsparcie przy jedzeniu emocjonalnym, trudnościach z regularnym jedzeniem i celach sylwetkowych.
          </p>
          <p className="mx-auto max-w-3xl font-body text-lg leading-relaxed text-neutral-700">
            Odkładasz posiłek, bo pochłonęło Cię zadanie, a później trudno Ci
            zatrzymać się przy jedzeniu? Planowanie i regularność bywają
            wymagające, a jedzenie pomaga rozładować napięcie? Wspólnie
            poszukamy rozwiązań dopasowanych do Twojej codzienności — również
            wtedy, gdy Twoim celem jest redukcja masy ciała. Konsultacje
            prowadzę wyłącznie online.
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
          <p className="mt-3 font-body text-sm text-neutral-600">
            Autorka strony: Malwina Kucharska, psycholog i psychodietetyk.{" "}
            <Link href="/o-mnie/" className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark">
              Poznaj moje wykształcenie i podejście
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-3xl font-semibold text-neutral-900">
              ADHD i jedzenie: z czym możesz przyjść?
            </h2>
            <p className="mt-4 font-body leading-relaxed text-neutral-700">
              Nie ma jednego wzorca jedzenia przy ADHD. Możesz jednak
              rozpoznawać u siebie zapominanie o posiłkach, trudność z
              rozpoczęciem gotowania, przeciążenie planowaniem albo
              impulsywne sięganie po jedzenie. U części osób pojawia się też
              jedzenie w stresie, napięciu czy zmęczeniu. To nie jest powód do
              obwiniania się — warto sprawdzić, co dzieje się w Twojej
              codzienności i jak można ją sobie ułatwić.
            </p>
            <p className="mt-4 font-body leading-relaxed text-neutral-700">
              Jeśli redukcja jest Twoim celem, przyglądamy się indywidualnej sytuacji i małymi kroczkami wdrażamy zmiany.
            </p>
          </div>
          <div className="rounded-2xl bg-primary-light/20 p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-semibold text-neutral-900">
              Nad czym możemy pracować?
            </h2>
            <ul className="mt-4 space-y-3 font-body leading-relaxed text-neutral-700">
              <li>• prostsza organizacja posiłków i zakupów,</li>
              <li>• pomysły na szybkie oraz awaryjne posiłki,</li>
              <li>• regularność dopasowana do Twojego planu dnia,</li>
              <li>• zauważanie sytuacji i emocji, które poprzedzają jedzenie,</li>
              <li>• spokojniejsze podejście do jedzenia i celów sylwetkowych.</li>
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
                Poznajemy Twoją codzienność
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Rozmawiamy o jedzeniu, planie dnia, zdrowiu, dotychczasowych
                próbach i o tym, co jest dla Ciebie teraz ważne.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-heading text-3xl font-bold text-primary">2</p>
              <h3 className="mt-3 font-body text-lg font-semibold text-neutral-900">
                Ułatwiamy, zamiast dokładać obowiązków
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Szukamy małych podpór: prostych opcji posiłków, przypomnień
                lub rozwiązań, które zmniejszają liczbę decyzji.
              </p>
            </article>
            <article className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="font-heading text-3xl font-bold text-primary">3</p>
              <h3 className="mt-3 font-body text-lg font-semibold text-neutral-900">
                Sprawdzamy, co jest pomocne
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Na kolejnych spotkaniach omawiamy doświadczenia i dopasowujemy
                ustalenia do tego, jak naprawdę wygląda Twój tydzień.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-neutral-900">
            Konsultacja psychodietetyczna ADHD online
          </h2>
          <p className="mt-4 font-body leading-relaxed text-neutral-700">
            Pierwsze spotkanie trwa 60 minut i kosztuje 240 zł. Nie musisz
            przygotowywać się w szczególny sposób. Jeśli chcesz, możesz
            wcześniej zanotować, co sprawia Ci największą trudność i co
            chciałabyś zmienić. Nie musisz wysyłać jadłospisów ani wyników
            badań przed spotkaniem.
          </p>
          <p className="mt-4 font-body leading-relaxed text-neutral-700">
            Jeśli po konsultacji uznasz, że regularne wsparcie będzie dla
            Ciebie pomocne, w ofercie znajdziesz również pakiet czterech
            spotkań dla osób z ADHD. Szczegóły i aktualne ceny są na stronie
            oferty.
          </p>
          <p className="mt-4 font-body leading-relaxed text-neutral-700">
            Konsultacje dotyczą nawyków żywieniowych i relacji z jedzeniem.
            Nie obejmują diagnozowania ani leczenia ADHD i nie zastępują opieki
            lekarza, psychologa ani psychoterapeuty.
          </p>
          <Link
            href="/oferta/"
            className="mt-6 inline-flex font-body font-semibold text-primary underline underline-offset-4 hover:text-primary-dark"
          >
            Sprawdź pakiet wsparcia przy ADHD
          </Link>
        </div>
      </section>

      <section className="bg-primary-light/20 py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-3xl font-semibold text-neutral-900">
            Najczęstsze pytania o ADHD, jedzenie i odchudzanie
          </h2>
          <div className="mt-8 space-y-6">
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy ADHD sprawia, że nie mogę schudnąć?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                ADHD samo w sobie nie przesądza o masie ciała ani o tym, czy
                redukcja będzie możliwa. Różne czynniki — zdrowotne,
                środowiskowe i związane z codziennymi nawykami — mogą wpływać
                na ten proces. Jeśli redukcja jest Twoim celem, przyglądamy
                się indywidualnej sytuacji i szukamy zmian bez gwarantowania
                określonego wyniku.
              </p>
            </article>
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy będziemy pracować nad jedzeniem emocjonalnym?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Możemy przyjrzeć się temu, w jakich sytuacjach sięgasz po
                jedzenie, czego wtedy potrzebujesz i jakie inne formy wsparcia
                mogą być dla Ciebie dostępne. Nie chodzi o zakazy ani ocenianie
                jedzenia.
              </p>
            </article>
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy muszę mieć diagnozę ADHD?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Konsultacja dotyczy jedzenia i nawyków, nie diagnozy ADHD.
                Możemy rozmawiać o trudnościach, których doświadczasz,
                niezależnie od tego, czy masz formalne rozpoznanie. Jeśli
                potrzebujesz diagnozy, warto skontaktować się ze specjalistą,
                który ją przeprowadza.
              </p>
            </article>
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy dostanę jadłospis?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Nie opieram współpracy na sztywnym jadłospisie i liście
                zakazów. Szukamy praktycznych rozwiązań, które możesz
                dopasować do siebie i swoich możliwości.
              </p>
            </article>
            <article>
              <h3 className="font-body text-lg font-semibold text-neutral-900">
                Czy konsultacje odbywają się stacjonarnie?
              </h3>
              <p className="mt-2 font-body leading-relaxed text-neutral-700">
                Obecnie prowadzę konsultacje wyłącznie online. Możesz dołączyć
                z dowolnego miejsca, w którym masz spokojne warunki do rozmowy.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold text-neutral-900">
            Przeczytaj także o ADHD i jedzeniu
          </h2>
          <p className="mt-3 font-body leading-relaxed text-neutral-700">
            Więcej praktycznych informacji znajdziesz w artykułach na blogu:
          </p>
          <ul className="mt-5 space-y-3 font-body">
            <li>
              <Link
                className="text-primary underline underline-offset-4"
                href="/blog/adhd-a-odchudzanie/"
              >
                ADHD a odchudzanie: jak budować nawyki bez restrykcyjnej diety?
              </Link>
            </li>
            <li>
              <Link
                className="text-primary underline underline-offset-4"
                href="/blog/adhd-a-jedzenie-regularnosc/"
              >
                ADHD a jedzenie: dlaczego trudno jeść regularnie?
              </Link>
            </li>
            <li>
              <Link
                className="text-primary underline underline-offset-4"
                href="/blog/adhd-jedzenie-emocjonalne/"
              >
                ADHD a jedzenie emocjonalne — jak wspierać siebie bez zakazów?
              </Link>
            </li>
            <li>
              <Link
                className="text-primary underline underline-offset-4"
                href="/blog/czy-dieta-utrudnia-odchudzanie/"
              >
                Jestem na diecie, a tyję — czy restrykcje utrudniają odchudzanie?
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-primary px-4 py-12 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-white">
            Możesz zacząć od jednego spotkania
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg leading-relaxed text-white/90">
            Porozmawiajmy o tym, co jest dla Ciebie trudne i jakiego wsparcia
            teraz potrzebujesz.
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
              Zobacz pakiet ADHD
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
