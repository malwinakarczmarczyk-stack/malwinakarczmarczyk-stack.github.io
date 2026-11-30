import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Polityka prywatności i plików cookies",
  description:
    "Informacje o danych osobowych, plikach cookies, rezerwacjach Calendly i prawach osób korzystających z serwisu Malwiny Kucharskiej.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <header className="max-w-3xl mb-12">
          <p className="font-body text-sm text-primary font-semibold mb-3">
            Informacje prawne
          </p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-neutral-900 mb-5">
            Polityka prywatności i plików cookies
          </h1>
          <p className="font-body text-neutral-600">
            Ostatnia aktualizacja: 30 listopada 2026 r.
          </p>
        </header>

        <div className="space-y-10 font-body text-neutral-700 leading-8">
          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              1. Administrator danych
            </h2>
            <p>
              Administratorem danych osobowych jest Malwina Kucharska. W sprawach
              dotyczących prywatności możesz skontaktować się pod adresem{" "}
              <a className="text-primary underline" href="mailto:dietoterapia.kucharska@gmail.com">
                dietoterapia.kucharska@gmail.com
              </a>{" "}
              lub telefonicznie:{" "}
              <a className="text-primary underline" href="tel:+48506412268">
                +48 506 412 268
              </a>
              . Adres gabinetu: ul. Belwederska 36/38, Warszawa.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              2. Jakie dane i w jakim celu przetwarzam?
            </h2>
            <p>
              Dane przekazane w wiadomości e-mail lub podczas rozmowy telefonicznej
              wykorzystuję, aby odpowiedzieć na pytanie, ustalić szczegóły
              konsultacji lub podjąć działania przed zawarciem umowy. Podstawą
              prawną jest podjęcie działań na Twoje żądanie przed zawarciem umowy
              (art. 6 ust. 1 lit. b RODO) albo mój prawnie uzasadniony interes
              polegający na obsłudze korespondencji (art. 6 ust. 1 lit. f RODO).
            </p>
            <p className="mt-3">
              Rezerwacja terminu odbywa się po przejściu do zewnętrznego serwisu
              Calendly. Dane podane w formularzu rezerwacji są przetwarzane w celu
              umówienia konsultacji. W tym zakresie Calendly działa jako dostawca
              usługi rezerwacyjnej, a szczegóły jej przetwarzania opisuje{" "}
              <a
                className="text-primary underline"
                href="https://calendly.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
              >
                polityka prywatności Calendly
              </a>
              . Zgodnie z informacjami Calendly dane mogą być przetwarzane także
              poza Europejskim Obszarem Gospodarczym, z zastosowaniem wskazanych
              przez usługodawcę zabezpieczeń prawnych.
            </p>
            <p className="mt-3">
              Formularz kontaktowy otwiera domyślną aplikację pocztową z przygotowaną
              wiadomością. Dane trafiają do administratora dopiero po jej
              wysłaniu przez Ciebie. Jeśli aplikacja pocztowa się nie otworzy,
              napisz bezpośrednio na podany adres e-mail lub zadzwoń. Proszę nie
              przesyłać e-mailem szczegółowych informacji o stanie zdrowia.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              3. Komu mogą być przekazywane dane?
            </h2>
            <p>
              Dane mogą być udostępniane podmiotom wspierającym działanie serwisu
              lub kontakt z Tobą, w zakresie niezbędnym do tych celów, w
              szczególności dostawcy hostingu GitHub Pages, dostawcy poczty
              elektronicznej Google oraz Calendly w przypadku rezerwacji terminu.
              Podmioty te mogą przetwarzać dane zgodnie z własnymi warunkami i
              dokumentami prywatności.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              4. Jak długo przechowuję dane?
            </h2>
            <p>
              Korespondencję przechowuję przez czas potrzebny do udzielenia
              odpowiedzi i obsługi sprawy. Jeżeli kontakt prowadzi do współpracy
              lub jest potrzebny do ustalenia, dochodzenia albo obrony roszczeń,
              dane mogą być przechowywane przez okres wymagany do tych celów i
              wynikający z przepisów. Dane wpisane w formularzu nie są wysyłane na serwer strony; zostają
              przekazane do aplikacji pocztowej dopiero po wybraniu opcji wysłania wiadomości.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              5. Pliki cookies i podobne technologie
            </h2>
            <p>
              Na dzień aktualizacji tej informacji strona nie uruchamia tagów
              Google Analytics ani Google Ads i nie wykorzystuje własnych
              analitycznych ani reklamowych plików cookies. Dostawca hostingu
              może stosować techniczne rozwiązania niezbędne do dostarczenia i
              zabezpieczenia serwisu.
            </p>
            <p className="mt-3">
              Link do Calendly prowadzi do zewnętrznej strony. Po przejściu do
              Calendly obowiązują zasady tej platformy, w tym jej informacje o
              plikach cookies i prywatności. Strona Malwiny Kucharskiej nie
              osadza obecnie formularza Calendly w swojej treści.
            </p>
            <p className="mt-3">
              Jeśli w przyszłości zostaną włączone narzędzia analityczne lub
              reklamowe, ta informacja zostanie uzupełniona o ich dostawców,
              cele, stosowane technologie oraz zasady wyboru i wycofania zgody.
              Przed uruchomieniem opcjonalnych tagów Google zostanie wdrożony
              mechanizm uzyskiwania zgody i przekazywania jej ustawień do Google
              Consent Mode.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              6. Twoje prawa
            </h2>
            <p>
              Masz prawo żądać dostępu do swoich danych, ich sprostowania,
              usunięcia lub ograniczenia przetwarzania, a w przypadkach
              przewidzianych prawem także przeniesienia danych lub wnieść
              sprzeciw. Jeżeli przetwarzanie odbywa się na podstawie zgody,
              możesz ją wycofać w dowolnym momencie; nie wpływa to na zgodność z
              prawem działań sprzed jej wycofania.
            </p>
            <p className="mt-3">
              Masz również prawo złożyć skargę do Prezesa Urzędu Ochrony Danych
              Osobowych. Podanie danych w korespondencji jest dobrowolne, ale
              może być potrzebne, aby odpowiedzieć na wiadomość lub zrealizować
              rezerwację.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-2xl text-neutral-900 mb-3">
              7. Zmiany informacji
            </h2>
            <p>
              Informacja może być aktualizowana, gdy zmienią się funkcje strony
              lub sposób korzystania z narzędzi zewnętrznych, w szczególności
              przed uruchomieniem reklamowego pomiaru konwersji.
            </p>
          </section>

          <p className="border-t border-neutral-200 pt-6 text-sm text-neutral-600">
            Wróć do <Link className="text-primary underline" href="/">strony głównej</Link>.
          </p>
        </div>
      </div>
    </article>
  );
}
