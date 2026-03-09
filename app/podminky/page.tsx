import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Obchodní podmínky',
  description: 'Obchodní podmínky služeb NasadClaw pro instalaci a správu AI asistenta OpenClaw.',
  alternates: {
    canonical: 'https://nasadclaw.cz/podminky',
  },
}

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground-foreground hover:text-foreground transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Zpět
          </Link>
        </div>
      </header>

      <article className="max-w-2xl mx-auto px-6 py-16">
        <header className="mb-12">
          <h1 className="text-3xl font-semibold text-foreground mb-4 tracking-tighter">
            Obchodní podmínky
          </h1>
          <p className="text-muted-foreground-foreground">
            Poslední aktualizace: 3. února 2026
          </p>
        </header>

        <div className="space-y-8">
          {/* 1. Overview */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">1. Přehled</h2>
            <p className="text-muted-foreground leading-relaxed">
              Tyto Obchodní podmínky („Podmínky") upravují vaše využívání služeb poskytovaných
              společností NasadClaw („my", „nás" nebo „naše"), včetně osobní instalace
              OpenClaw, konfigurace a podpory po nastavení (souhrnně „Služby"). Zakoupením nebo
              využíváním našich Služeb souhlasíte s tím, že budete vázáni těmito Podmínkami.
            </p>
          </section>

          {/* 2. Services Provided */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">2. Poskytované služby</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">NasadClaw poskytuje:</p>
            <ul className="list-disc list-inside text-muted-foreground space-y-2 mb-4">
              <li>
                Osobní (Praha/Bratislava) nebo vzdálenou instalaci a konfiguraci open-source
                softwaru OpenClaw na hardwaru poskytnutém zákazníkem nebo zajištěném NasadClaw.
              </li>
              <li>Zabezpečení, nastavení integrace a konfigurace pracovních postupů.</li>
              <li>
                14denní období hyperpéče po implementaci pro problémy přímo související s provedeným
                nastavením.
              </li>
              <li>
                Volitelné průběžné plány Řízené péče pro monitorování, aktualizace a pokračující
                podporu (účtované měsíčně, podléhající samostatným podmínkám).
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Osobní služby jsou v současné době dostupné pouze v Praze a Bratislavě. Vzdálené
              služby jsou dostupné celosvětově. Vyhrazujeme si právo kdykoli upravit rozsah, ceny a
              dostupnost Služeb.
            </p>
          </section>

          {/* 3. Payment & Refunds */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">3. Platba a vrácení peněz</h2>
            <p className="text-muted-foreground leading-relaxed">
              Poplatky za implementaci jsou jednorázové. Poplatky za Řízenou péči jsou opakující se
              měsíční platby. Ceny jsou uvedeny na našich webových stránkách a mohou se změnit.
              Poplatky za implementaci jsou nevratné po dokončení schůzky k nastavení. Pokud
              zrušíte před plánovanou schůzkou, vydáme plnou náhradu. Plány Řízené péče lze zrušit
              s 30denní písemnou výpovědí. Pokud nebudeme schopni dokončit nastavení z důvodů na
              naší straně, přeplánujeme bez dalších nákladů nebo na vaši žádost vydáme plnou
              náhradu.
            </p>
          </section>

          {/* 4. Customer Responsibilities */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">4. Povinnosti zákazníka</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground">Zálohy:</h3>
                <p className="text-muted-foreground">
                  Jste výhradně odpovědní za zálohování všech dat, souborů a konfigurací na vašich
                  zařízeních a systémech před jakoukoli schůzkou k nastavení. NasadClaw není
                  odpovědný za jakoukoli ztrátu dat, ke které může dojít během nebo po procesu
                  nastavení.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Přístup:</h3>
                <p className="text-muted-foreground">
                  Musíte poskytnout včasný fyzický přístup k místu nastavení, potřebné přihlašovací
                  údaje, přístup k síti a jakýkoli hardware potřebný pro nastavení.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Přesnost:</h3>
                <p className="text-muted-foreground">
                  Jste odpovědní za zajištění toho, aby jakékoli informace, které nám poskytnete
                  (např. specifikace hardwaru, síťové údaje), byly přesné a úplné.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Soulad s předpisy:</h3>
                <p className="text-muted-foreground">
                  Jste odpovědní za zajištění toho, aby vaše používání OpenClaw a jakýchkoli
                  připojených služeb bylo v souladu se všemi platnými zákony a podmínkami služeb
                  třetích stran.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Third-Party Software Disclaimer */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
              5. Vyloučení odpovědnosti za software třetích stran
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              OpenClaw je open-source software vyvíjený a udržovaný třetími stranami.
              NasadClaw není vývojářem, vlastníkem ani správcem OpenClaw. Negarantujeme
              funkčnost, bezpečnost, dostupnost ani pokračující vývoj OpenClaw nebo jakýchkoli
              integrací třetích stran. Jakékoli problémy vyplývající ze samotného softwaru
              OpenClaw, jeho aktualizací nebo integrací třetích stran jsou mimo rozsah našich
              Služeb a odpovědnosti. Používání softwaru třetích stran je na vaše vlastní riziko a
              podléhá příslušným licencím a podmínkám.
            </p>
          </section>

          {/* 6. Hardware Disclaimer */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">
              6. Vyloučení odpovědnosti za hardware
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Pokud NasadClaw zajistí hardware vaším jménem (např. Mac Mini), je poskytován
              tak, jak je, se standardní zárukou výrobce. NasadClaw není odpovědný za vady
              hardwaru, selhání nebo poškození vzniklé po dodání. Pokud poskytnete vlastní
              hardware, jste odpovědní za zajištění toho, aby splňoval minimální požadavky pro
              provoz OpenClaw. Nejsme odpovědní za žádné poškození hardwaru poskytnutého zákazníkem
              během nebo po nastavení, s výjimkou případů hrubé nedbalosti.
            </p>
          </section>

          {/* 7. Limitation of Liability */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">7. Omezení odpovědnosti</h2>
            <div className="text-muted-foreground leading-relaxed text-sm space-y-4">
              <p>
                V maximálním rozsahu povoleném platnými právními předpisy NasadClaw a jeho
                vlastníci, zaměstnanci a dodavatelé nenesou odpovědnost za žádné nepřímé, náhodné,
                zvláštní, následné nebo sankční škody.
              </p>
              <p>
                Naše celková souhrnná odpovědnost za jakékoli nároky vyplývající z těchto podmínek
                nebo služeb nepřesáhne částku, kterou jste zaplatili za konkrétní službu.
              </p>
            </div>
          </section>

          {/* 8. Disclaimer of Warranties */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">8. Vyloučení záruk</h2>
            <p className="text-muted-foreground leading-relaxed">
              Služby jsou poskytovány "tak, jak jsou" bez záruk jakéhokoli druhu.
              Nezaručujeme, že nastavení bude bezchybné nebo že OpenClaw bude fungovat bez přerušení.
            </p>
          </section>

          {/* 9. Indemnification */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">9. Odškodnění</h2>
            <p className="text-muted-foreground leading-relaxed">
              Souhlasíte s tím, že odškodníte, budete bránit a ochráníte NasadClaw a jeho
              vlastníky, zaměstnance a dodavatele před všemi nároky, škodami, ztrátami,
              odpovědnostmi, náklady a výdaji (včetně přiměřených poplatků za právní zastoupení)
              vyplývajícími z nebo souvisejícími s: (a) vaším používáním Služeb nebo softwaru
              OpenClaw po nastavení; (b) vaším porušením těchto Podmínek; (c) vaším porušením
              jakéhokoli platného zákona nebo nařízení; nebo (d) jakýmkoli nárokem třetí strany
              souvisejícím s vaším používáním OpenClaw nebo připojených služeb.
            </p>
          </section>

          {/* 10. Data & Security */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">10. Data a bezpečnost</h2>
            <p className="text-muted-foreground leading-relaxed">
              Během procesu nastavení můžeme potřebovat dočasný přístup k vaší síti, účtům nebo
              zařízením. Nebudeme záměrně přistupovat, kopírovat nebo uchovávat žádné osobní údaje
              nad rámec toho, co je nezbytné k dokončení nastavení. Nemůžeme však zaručit
              bezpečnost dat na vašich zařízeních nebo síti. Jste odpovědní za změnu jakýchkoli
              přihlašovacích údajů sdílených s námi po dokončení nastavení. Více informací o tom,
              jak nakládáme s daty, naleznete v našich Zásadách ochrany osobních údajů.
            </p>
          </section>

          {/* 11. Post-Setup Support */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">11. Podpora po nastavení</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              14denní období hyperpéče pokrývá problémy přímo způsobené počátečním nastavením.
              Nezahrnuje:
            </p>
            <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
              <li>Aktualizace nebo upgrady softwaru OpenClaw</li>
              <li>Požadavky na nové funkce</li>
              <li>Problémy způsobené změnami, které provedete po nastavení</li>
              <li>Výpadky služeb třetích stran</li>
              <li>Selhání hardwaru</li>
              <li>Změny sítě ve vaší lokalitě</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Průběžná podpora, monitorování a údržba nad rámec hyperpéče vyžadují plán Řízené
              péče.
            </p>
          </section>

          {/* 12. Dispute Resolution */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">12. Řešení sporů</h2>
            <p className="text-muted-foreground leading-relaxed">
              Jakékoli spory vyplývající z těchto Podmínek nebo Služeb nebo s nimi související
              budou nejprve řešeny prostřednictvím jednání v dobré víře. Pokud spor nelze vyřešit
              neformálně do 30 dnů, bude řešen prostřednictvím závazné arbitráže v Praze, Česká
              republika, v souladu s pravidly Rozhodčího soudu při Hospodářské komoře České
              republiky a Agrární komoře České republiky. Každá strana ponese své vlastní náklady.
              Souhlasíte s tím, že jakékoli řízení o řešení sporů bude vedeno na individuálním
              základě a nikoli jako hromadná žaloba.
            </p>
          </section>

          {/* 13. Governing Law */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">13. Rozhodné právo</h2>
            <p className="text-muted-foreground leading-relaxed">
              Tyto Podmínky se řídí a vykládají v souladu s právními předpisy České republiky, bez
              ohledu na kolizní normy.
            </p>
          </section>

          {/* 14. Changes to These Terms */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">14. Změny těchto Podmínek</h2>
            <p className="text-muted-foreground leading-relaxed">
              Vyhrazujeme si právo tyto Podmínky kdykoli aktualizovat. Změny budou zveřejněny na
              této stránce s aktualizovaným datem „Poslední aktualizace". Vaše pokračující
              používání Služeb po jakýchkoli změnách představuje přijetí revidovaných Podmínek.
            </p>
          </section>

          {/* 15. Contact */}
          <section>
            <h2 className="text-xl font-semibold text-foreground mb-4 tracking-tighter">15. Kontakt</h2>
            <p className="text-muted-foreground leading-relaxed">
              Máte-li dotazy k těmto Podmínkám, kontaktujte nás na{' '}
              <a
                href="mailto:info@nasadclaw.cz"
                className="text-foreground underline underline-offset-4 hover:no-underline"
              >
                info@nasadclaw.cz
              </a>
              .
            </p>
          </section>
        </div>
      </article>

      <footer className="border-t border-border py-8">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <Link href="/" className="text-foreground font-semibold tracking-tight">
            NasadClaw
          </Link>
          <p className="text-sm text-muted-foreground mt-2">© 2026</p>
        </div>
      </footer>
    </div>
  )
}
