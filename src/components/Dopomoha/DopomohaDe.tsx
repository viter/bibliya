import type { JSX } from 'react';
import { Block, Bullets, Faq, Note, Section, Steps, Ui } from './parts';

const sections = [
  { id: 'chytannia', title: 'Lesen' },
  { id: 'poshuk', title: 'Suche' },
  { id: 'vyhliad', title: 'Darstellung' },
  { id: 'akaunt', title: 'Konto' },
  { id: 'tsytaty', title: 'Meine Zitate' },
  { id: 'pytannia', title: 'Häufige Fragen' },
];

export default function DopomohaDe(): JSX.Element {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 pb-16 leading-relaxed text-foreground">
      <header>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">So nutzen Sie diese Website</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Lesen Sie die Bibel in der Übersetzung von Allioli und Arndt, suchen Sie nach bestimmten
          Wörtern und speichern Sie Ihre Lieblingsverse in Ihrer eigenen Zitatsammlung.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Ohne Konto
          </h2>
          <ul className="list-disc pl-5">
            <li>alle Bücher lesen</li>
            <li>nach Wörtern und Wendungen suchen</li>
            <li>Design und Farben der Website wählen</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Mit Konto
          </h2>
          <ul className="list-disc pl-5">
            <li>Verse markieren und mit Stellenangabe kopieren</li>
            <li>Zitate speichern</li>
            <li>sie in Kategorien ordnen</li>
          </ul>
        </div>
      </div>

      <nav aria-label="Inhalt der Hilfe" className="border-y border-border py-4">
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Inhalt
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-primary underline underline-offset-4">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="chytannia" title="Lesen">
        <Block title="Ein Buch öffnen">
          <p>
            Auf der Startseite sind die Bücher in <strong>Altes</strong> und{' '}
            <strong>Neues Testament</strong> geteilt. Klicken Sie auf den Namen eines Buches, um es
            zu öffnen. Zurück zur Bücherliste kommen Sie mit der Startseiten-Schaltfläche oben
            links. Auf allen Seiten außer denen der Bücher können Sie auch oben auf den Titel
            „Heilige Schrift“ klicken.
          </p>
        </Block>

        <Block title="Zwischen Kapiteln wechseln">
          <p>
            Am Computer ist die Kapitelliste immer links neben dem Text zu sehen: Klicken Sie auf
            ein Kapitel, und der Text springt dorthin. Das Kapitel, das Sie gerade lesen, ist fett
            gedruckt.
          </p>
          <p>
            Auf dem Smartphone ist die Kapitelliste ausgeblendet. Sie können sie auf zwei Arten
            öffnen:
          </p>
          <Bullets>
            <li>Tippen Sie oben links auf das Menüsymbol (drei Striche).</li>
            <li>
              Oder wischen Sie auf dem Text nach <strong>rechts</strong>. Zum Schließen wischen Sie
              nach <strong>links</strong>.
            </li>
          </Bullets>
          <p>
            Die Wischbewegung muss lang und waagerecht sein. Normales Scrollen nach oben und unten
            öffnet das Menü daher nicht.
          </p>
        </Block>

        <Block title="Latein, Griechisch und Hebräisch">
          <p>
            Sie können jedes Buch auch auf <strong>Latein</strong> (Vulgata) und{' '}
            <strong>Griechisch</strong> (Septuaginta und Neues Testament) lesen, die Bücher der
            hebräischen Bibel außerdem auf <strong>Hebräisch</strong>. Öffnen Sie ein Buch, klicken
            Sie oben auf das Symbol mit dem aufgeschlagenen Buch und wählen Sie einen Text: Es
            öffnet sich dasselbe Kapitel.
          </p>
          <p>
            Die Zählung der Kapitel und Verse weicht in diesen Texten stellenweise ab. Die Suche
            umfasst nur die Übersetzung in der aktuellen Sprache der Website.
          </p>
        </Block>
      </Section>

      <Section id="poshuk" title="Suche">
        <Steps>
          <li>Klicken Sie oben rechts auf das Lupensymbol.</li>
          <li>
            Geben Sie ein Wort oder eine Wendung mit mindestens <strong>3 Zeichen</strong> ein.
            „gross“ findet auch „groß“.
          </li>
          <li>
            Grenzen Sie die Suche bei Bedarf ein. Wählen Sie <Ui>Altes Testament</Ui> oder{' '}
            <Ui>Neues Testament</Ui> oder einzelne Bücher (zeigen Sie mit der Maus auf eine
            Abkürzung, um den vollen Namen zu sehen).
          </li>
          <li>
            Klicken Sie auf <Ui solid>Suchen</Ui>.
          </li>
        </Steps>

        <Note>
          <strong>Entweder ein Testament oder einzelne Bücher.</strong> Wenn Sie ein Testament
          auswählen, wird die Auswahl einzelner Bücher aufgehoben, und umgekehrt. Ohne Auswahl wird
          die ganze Bibel durchsucht.
        </Note>

        <Block title="Was Sie sehen">
          <p>
            Zuerst erscheinen Verse, in denen die Wörter genau in der eingegebenen Reihenfolge
            stehen. Danach folgen Verse mit allen Wörtern und schließlich solche mit mindestens
            einem davon. Die gefundenen Wörter sind gelb markiert. Sehr kurze Wörter wie „in“ werden
            ignoriert, wenn Sie auch nach längeren Wörtern suchen.
          </p>
          <p>
            Klicken Sie in den Ergebnissen auf einen Vers, und das Buch öffnet sich an dieser Stelle{' '}
            <strong>in einem neuen Tab</strong>. Die Ergebnisliste bleibt geöffnet. Bei mehr als 50
            Versen gelangen Sie über die Seitenzahlen unter der Liste zu den übrigen.
          </p>
        </Block>
      </Section>

      <Section id="vyhliad" title="Darstellung">
        <p>
          Mit zwei Schaltflächen neben der Lupe passen Sie die Website an Ihre Augen an. Dieser
          Browser merkt sich Ihre Wahl.
        </p>
        <Bullets>
          <li>
            <strong>Design.</strong> Das Mond- oder Sonnensymbol wechselt zwischen hellem und
            dunklem Design. Das dunkle ist abends angenehmer zum Lesen.
          </li>
          <li>
            <strong>Farbschema.</strong> Das Palettensymbol öffnet 10 Farbschemas:
            Mitternachtsfeder, Byzanz, Waldpergament, Grünspan und andere. Sie können jedes
            Farbschema mit beiden Designs kombinieren.
          </li>
        </Bullets>
        <p>
          Die Schaltfläche daneben zeigt die aktuelle Sprache, zum Beispiel <Ui>DE</Ui>. Klicken Sie
          darauf und wählen Sie eine andere Sprache, um dieselbe Seite in dieser Sprache zu öffnen.
          Zunächst öffnet sich die Website in der Sprache Ihres Browsers, danach merkt sie sich Ihre
          Wahl.
        </p>
        <p>
          Wenn Sie ein Buch auf dem Smartphone lesen, finden Sie alle diese Schaltflächen im
          Kapitelmenü (siehe oben).
        </p>
      </Section>

      <Section id="akaunt" title="Konto">
        <p>Ein Konto brauchen Sie nur für Zitate. Lesen und suchen können Sie auch ohne.</p>

        <Block title="Registrieren">
          <Steps>
            <li>
              Klicken Sie oben rechts auf das Personensymbol und dann auf{' '}
              <strong>Registrieren</strong>.
            </li>
            <li>
              Geben Sie Ihren Namen (mindestens 2 Zeichen), Ihre E-Mail-Adresse und ein Passwort
              (mindestens 8 Zeichen) ein. Das Passwort geben Sie zweimal ein.
            </li>
            <li>
              Öffnen Sie die E-Mail von der Website und folgen Sie dem Link darin. Danach sind Sie
              sofort angemeldet.
            </li>
          </Steps>
          <Note warn>
            Sie können sich erst anmelden, wenn Ihre E-Mail-Adresse bestätigt ist. Wenn Sie es
            vorher versuchen, schickt Ihnen die Website einen neuen Link. Sie finden die E-Mail
            nicht? Sehen Sie im Spam-Ordner nach.
          </Note>
        </Block>

        <Block title="Anmelden">
          <p>
            Geben Sie Ihre E-Mail-Adresse und Ihr Passwort ein oder nutzen Sie die Schaltfläche{' '}
            <strong>Google</strong>, für die Sie kein Passwort brauchen. Nach der Anmeldung wird aus
            dem Personensymbol ein Abmeldesymbol. Zeigen Sie darauf, um Ihren Namen zu sehen, und
            klicken Sie darauf, um sich abzumelden.
          </p>
        </Block>

        <Block title="Passwort vergessen">
          <p>
            Klicken Sie auf der Anmeldeseite auf <strong>Passwort vergessen?</strong> und geben Sie
            Ihre E-Mail-Adresse ein. Sie erhalten eine E-Mail mit einem Link, über den Sie ein neues
            Passwort festlegen.
          </p>
        </Block>
      </Section>

      <Section id="tsytaty" title="Meine Zitate">
        <Block title="Ein Zitat speichern">
          <Steps>
            <li>Melden Sie sich an und öffnen Sie ein Buch.</li>
            <li>
              Markieren Sie eine Textstelle mit der Maus oder dem Finger, wie auf jeder anderen
              Seite. Die Markierung muss innerhalb der Verse beginnen und enden.
            </li>
            <li>
              Über der Markierung erscheint eine kleine Leiste mit zwei Schaltflächen:{' '}
              <Ui>Kopieren</Ui> und <Ui>Zitat erstellen</Ui> (das Anführungszeichen).
            </li>
            <li>
              Bearbeiten Sie im Fenster <strong>Neues Zitat</strong> bei Bedarf den Text, wählen Sie
              Kategorien und klicken Sie auf <Ui solid>Speichern</Ui>.
            </li>
          </Steps>
          <p>
            Die Versnummern werden nicht in den Text übernommen. Stattdessen fügt die Website am
            Ende die Stellenangabe hinzu:
          </p>
          <figure className="rounded-lg border border-border bg-card p-4">
            <figcaption className="mb-1.5 text-xs tracking-wider text-muted-foreground uppercase">
              Beispiel einer Stellenangabe: Buch, Kapitel, Verse
            </figcaption>
            <p className="italic">
              Text der markierten Verse …{' '}
              <span className="font-medium text-primary not-italic">(Joh 3,16)</span>
            </p>
          </figure>
          <p>
            Auch die Schaltfläche <strong>Kopieren</strong> in der Leiste kopiert den Text mit
            dieser Stellenangabe. Das ist praktisch, um einen Vers in einer Nachricht zu
            verschicken.
          </p>
          <Note>Die Leiste erscheint nur, wenn Sie angemeldet sind.</Note>
        </Block>

        <Block title="Kategorien">
          <p>
            Mit Kategorien ordnen Sie Zitate nach Themen, zum Beispiel „Gebet“, „Trost“ oder „Für
            eine Predigt“. Sie können eine Kategorie direkt im Fenster <strong>Neues Zitat</strong>{' '}
            anlegen: Klicken Sie auf <Ui>Kategorie hinzufügen</Ui>, geben Sie einen Namen ein und
            speichern Sie. Ein Zitat kann mehrere Kategorien haben.
          </p>
          <p>
            Wenn Sie keine Kategorie wählen, kommt das Zitat zu <strong>Ohne Kategorie</strong>.
            Sobald Sie ihm eine eigene Kategorie geben, wird „Ohne Kategorie“ bei diesem Zitat
            entfernt.
          </p>
        </Block>

        <Block title="Ansehen und filtern">
          <p>
            Alle gespeicherten Zitate finden Sie auf der Seite <strong>Zitate</strong>. Die
            Schaltfläche mit dem Anführungszeichen erscheint nach der Anmeldung in der oberen
            Leiste; auf dem Smartphone hat sie keine Beschriftung. Die neuesten Zitate stehen
            zuerst.
          </p>
          <Bullets>
            <li>
              Die Kategorienliste steht rechts. Auf dem Smartphone öffnen Sie sie mit der
              Schaltfläche <Ui>Kategorien</Ui>.
            </li>
            <li>
              Klicken Sie auf eine Kategorie, um nur deren Zitate zu sehen. Sie können mehrere
              auswählen, um die Zitate aus allen zu sehen.
            </li>
            <li>Klicken Sie erneut auf eine Kategorie, um die Auswahl aufzuheben.</li>
            <li>Jedes Zitat hat eine Schaltfläche zum Kopieren.</li>
          </Bullets>
        </Block>

        <Block title="Bearbeiten und löschen">
          <p>
            Die Schaltflächen zum Bearbeiten sind ausgeblendet, damit Sie nichts versehentlich
            löschen. Klicken Sie auf das Zahnradsymbol über der Liste (
            <Ui>Kategorien bearbeiten</Ui>), dann erscheinen:
          </p>
          <Bullets>
            <li>
              <strong>neben einem Zitat:</strong> ein Etikett zum Ändern der Kategorien und ein
              Papierkorb zum Löschen des Zitats (Sie werden um Bestätigung gebeten);
            </li>
            <li>
              <strong>neben einer Kategorie:</strong> ein Stift zum Umbenennen und ein Papierkorb
              zum Löschen.
            </li>
          </Bullets>
          <p>
            Eine Kategorie können Sie auch mit <Ui>Kategorie hinzufügen</Ui> unter der Liste
            anlegen. Wenn Sie fertig sind, klicken Sie wieder auf das Zahnrad.
          </p>
          <Note warn>
            <strong>Gut zu wissen.</strong> Sie können nur eine Kategorie ohne Zitate löschen.
            Verschieben oder löschen Sie also zuerst die Zitate. Kategorienamen dürfen nicht doppelt
            vorkommen. Der Text eines gespeicherten Zitats lässt sich nicht ändern: Löschen Sie es
            und erstellen Sie ein neues.
          </Note>
        </Block>
      </Section>

      <Section id="pytannia" title="Häufige Fragen">
        <div className="flex flex-col gap-2">
          <Faq question="Die Leiste mit „Kopieren“ und „Zitat erstellen“ erscheint nicht">
            Prüfen Sie, ob Sie angemeldet sind und ob die Markierung im Text der Verse beginnt und
            endet, nicht auf einer Kapitelüberschrift oder einer leeren Stelle. Markieren Sie den
            Text dann noch einmal.
          </Faq>
          <Faq question="Die E-Mail zum Bestätigen oder Zurücksetzen kommt nicht an">
            Warten Sie einige Minuten und sehen Sie im Spam-Ordner nach. Prüfen Sie, ob Sie Ihre
            E-Mail-Adresse richtig eingegeben haben. Wenn Sie auf die Bestätigung warten, versuchen
            Sie noch einmal, sich anzumelden: Die Website schickt Ihnen dann eine neue E-Mail.
          </Faq>
          <Faq question="Die Suche findet nichts">
            Versuchen Sie es mit einem kürzeren Wort oder einer anderen Endung und heben Sie die
            Auswahl von Büchern und Testamenten auf. Gesucht wird nach den Wörtern, wie sie im Text
            stehen. Die Übersetzung verwendet ältere Namensformen, zum Beispiel „Isaias“ statt
            „Jesaja“, „Josue“ statt „Josua“ und „Noe“ statt „Noah“.
          </Faq>
          <Faq question="Was bedeutet der Cookie-Hinweis?">
            Die Website verwendet Analyse-Cookies, um zu verstehen, wie sie genutzt wird. Sie können
            sie <strong>Akzeptieren</strong> oder <strong>Ablehnen</strong>. Auf das Lesen und die
            Zitate hat das keinen Einfluss.
          </Faq>
          <Faq question="Design und Farben wurden zurückgesetzt">
            Diese Einstellungen speichert Ihr Browser. Wenn Sie die Websitedaten gelöscht oder die
            Website in einem anderen Browser oder einem privaten Fenster geöffnet haben, wählen Sie
            Design und Farbschema neu aus.
          </Faq>
        </div>
      </Section>
    </article>
  );
}
