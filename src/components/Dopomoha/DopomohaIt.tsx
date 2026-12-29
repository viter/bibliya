import type { JSX } from 'react';
import { Block, Bullets, Faq, Note, Section, Steps, Ui } from './parts';

const sections = [
  { id: 'chytannia', title: 'Lettura' },
  { id: 'poshuk', title: 'Ricerca' },
  { id: 'vyhliad', title: 'Aspetto' },
  { id: 'akaunt', title: 'Account' },
  { id: 'tsytaty', title: 'Le mie citazioni' },
  { id: 'pytannia', title: 'Domande frequenti' },
];

export default function DopomohaIt(): JSX.Element {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 pb-16 leading-relaxed text-foreground">
      <header>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Come usare questo sito</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Leggi la Bibbia nella traduzione di Antonio Martini, cerca le parole che ti servono e
          salva i tuoi versetti preferiti nella tua raccolta di citazioni.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Senza account
          </h2>
          <ul className="list-disc pl-5">
            <li>leggere tutti i libri</li>
            <li>cercare parole e frasi</li>
            <li>scegliere il tema e i colori del sito</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Con un account
          </h2>
          <ul className="list-disc pl-5">
            <li>selezionare versetti e copiarli con il riferimento</li>
            <li>salvare citazioni</li>
            <li>ordinarle in categorie</li>
          </ul>
        </div>
      </div>

      <nav aria-label="Indice della guida" className="border-y border-border py-4">
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Indice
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

      <Section id="chytannia" title="Lettura">
        <Block title="Aprire un libro">
          <p>
            Nella pagina iniziale i libri sono divisi tra <strong>Antico</strong> e{' '}
            <strong>Nuovo Testamento</strong>. Fai clic sul nome di un libro per aprirlo. Per
            tornare all’elenco dei libri, fai clic sul pulsante della pagina iniziale, in alto a
            sinistra. In tutte le pagine, tranne quelle dei libri, puoi anche fare clic sul titolo
            «Sacra Bibbia» in alto.
          </p>
        </Block>

        <Block title="Spostarsi tra i capitoli">
          <p>
            Sul computer l’elenco dei capitoli è sempre visibile a sinistra del testo: fai clic su
            un capitolo e il testo scorre fino a quel punto. Il capitolo che stai leggendo è in
            grassetto.
          </p>
          <p>Sul telefono l’elenco dei capitoli è nascosto. Puoi aprirlo in due modi:</p>
          <Bullets>
            <li>tocca l’icona del menu (tre linee) in alto a sinistra;</li>
            <li>
              oppure scorri con il dito verso <strong>destra</strong> sul testo. Scorri verso{' '}
              <strong>sinistra</strong> per chiuderlo.
            </li>
          </Bullets>
          <p>
            Il gesto deve essere lungo e orizzontale, quindi il normale scorrimento verso l’alto e
            verso il basso non apre il menu.
          </p>
        </Block>

        <Block title="Latino, greco ed ebraico">
          <p>
            Puoi leggere tutti i libri anche in <strong>latino</strong> (la Vulgata) e in{' '}
            <strong>greco</strong> (la Settanta e il Nuovo Testamento), e i libri della Bibbia
            ebraica in <strong>ebraico</strong>. Apri un libro, fai clic sull’icona del libro aperto
            in alto e scegli un testo: si aprirà lo stesso capitolo.
          </p>
          <p>
            In questi testi la numerazione di capitoli e versetti è diversa in alcuni punti. La
            ricerca riguarda solo la traduzione nella lingua attuale del sito.
          </p>
        </Block>
      </Section>

      <Section id="poshuk" title="Ricerca">
        <Steps>
          <li>Fai clic sull’icona della lente, in alto a destra.</li>
          <li>
            Inserisci una parola o una frase di almeno <strong>3 caratteri</strong>. Non importa se
            scrivi gli accenti oppure no.
          </li>
          <li>
            Se serve, restringi la ricerca. Seleziona <Ui>Antico Testamento</Ui> o{' '}
            <Ui>Nuovo Testamento</Ui>, oppure singoli libri (passa il cursore su un’abbreviazione
            per vedere il nome completo).
          </li>
          <li>
            Fai clic su <Ui solid>Cerca</Ui>.
          </li>
        </Steps>

        <Note>
          <strong>Un testamento oppure singoli libri.</strong> Se selezioni un testamento, i libri
          scelti vengono deselezionati, e viceversa. Se non selezioni nulla, la ricerca riguarda
          tutta la Bibbia.
        </Note>

        <Block title="Che cosa vedrai">
          <p>
            Per primi compaiono i versetti con le parole esattamente nell’ordine in cui le hai
            scritte. Seguono quelli che contengono tutte le parole e infine quelli che ne contengono
            almeno una. Le parole trovate sono evidenziate in giallo. Le parole molto brevi, come
            «di», vengono ignorate se cerchi anche parole più lunghe.
          </p>
          <p>
            Fai clic su un versetto nei risultati e il libro si aprirà in quel punto{' '}
            <strong>in una nuova scheda</strong>. L’elenco dei risultati resta aperto. Se i versetti
            sono più di 50, usa i numeri di pagina sotto l’elenco per vedere gli altri.
          </p>
        </Block>
      </Section>

      <Section id="vyhliad" title="Aspetto">
        <p>
          Due pulsanti vicino alla lente adattano il sito alla tua vista. Questo browser ricorda la
          tua scelta.
        </p>
        <Bullets>
          <li>
            <strong>Tema.</strong> L’icona della luna o del sole passa dal tema chiaro a quello
            scuro e viceversa. Quello scuro è più comodo per leggere di sera.
          </li>
          <li>
            <strong>Combinazione di colori.</strong> L’icona della tavolozza apre 10 combinazioni:
            Penna di mezzanotte, Bisanzio, Pergamena del bosco, Verderame e altre. Puoi abbinare
            qualsiasi combinazione a ciascuno dei due temi.
          </li>
        </Bullets>
        <p>
          Il pulsante accanto mostra la lingua attuale, per esempio <Ui>IT</Ui>. Fai clic e scegli
          un’altra lingua per aprire la stessa pagina in quella lingua. All’inizio il sito si apre
          nella lingua del tuo browser, poi ricorda la tua scelta.
        </p>
        <p>
          Quando leggi un libro sul telefono, tutti questi pulsanti si trovano nel menu dei capitoli
          (vedi sopra).
        </p>
      </Section>

      <Section id="akaunt" title="Account">
        <p>L’account serve solo per le citazioni. Puoi leggere e cercare anche senza.</p>

        <Block title="Registrarsi">
          <Steps>
            <li>
              Fai clic sull’icona della persona, in alto a destra, e poi su{' '}
              <strong>Registrati</strong>.
            </li>
            <li>
              Inserisci il nome (almeno 2 caratteri), l’indirizzo email e una password (almeno 8
              caratteri). Inserisci la password due volte.
            </li>
            <li>
              Apri l’email inviata dal sito e segui il link che contiene. L’accesso al tuo account
              avverrà subito.
            </li>
          </Steps>
          <Note warn>
            Non puoi accedere finché il tuo indirizzo email non è confermato. Se ci provi, il sito
            ti invia un nuovo link. Non trovi l’email? Controlla la cartella dello spam.
          </Note>
        </Block>

        <Block title="Accedere">
          <p>
            Inserisci l’indirizzo email e la password, oppure usa il pulsante{' '}
            <strong>Google</strong>, che non richiede una password. Dopo l’accesso, l’icona della
            persona diventa quella di uscita. Passa il cursore sull’icona per vedere il tuo nome e
            fai clic per uscire.
          </p>
        </Block>

        <Block title="Password dimenticata">
          <p>
            Nella pagina di accesso fai clic su <strong>Hai dimenticato la password?</strong>,
            inserisci il tuo indirizzo email e riceverai un messaggio con un link. Aprilo per
            scegliere una nuova password.
          </p>
        </Block>
      </Section>

      <Section id="tsytaty" title="Le mie citazioni">
        <Block title="Come salvare una citazione">
          <Steps>
            <li>Accedi al tuo account e apri un libro.</li>
            <li>
              Seleziona un brano con il mouse o con il dito, come in qualsiasi pagina. La selezione
              deve iniziare e finire all’interno dei versetti.
            </li>
            <li>
              Sopra la selezione appare una piccola barra con due pulsanti: <Ui>Copia</Ui> e{' '}
              <Ui>Crea una citazione</Ui> (l’icona delle virgolette).
            </li>
            <li>
              Nella finestra <strong>Nuova citazione</strong> modifica il testo se serve, scegli le
              categorie e fai clic su <Ui solid>Salva</Ui>.
            </li>
          </Steps>
          <p>
            I numeri dei versetti non sono inclusi nel testo. Il sito aggiunge invece il riferimento
            alla fine:
          </p>
          <figure className="rounded-lg border border-border bg-card p-4">
            <figcaption className="mb-1.5 text-xs tracking-wider text-muted-foreground uppercase">
              Esempio di riferimento: libro, capitolo, versetti
            </figcaption>
            <p className="italic">
              Testo dei versetti selezionati…{' '}
              <span className="font-medium text-primary not-italic">(Gv 3,16)</span>
            </p>
          </figure>
          <p>
            Anche il pulsante <strong>Copia</strong> della barra copia il testo con questo
            riferimento: è comodo per inviare un versetto in un messaggio.
          </p>
          <Note>La barra di selezione appare solo dopo l’accesso.</Note>
        </Block>

        <Block title="Categorie">
          <p>
            Le categorie aiutano a ordinare le citazioni per argomento, per esempio «Preghiera»,
            «Consolazione» o «Per un’omelia». Puoi crearne una direttamente nella finestra{' '}
            <strong>Nuova citazione</strong>: fai clic su <Ui>Aggiungi categoria</Ui>, inserisci un
            nome e salvala. Una citazione può avere più categorie.
          </p>
          <p>
            Se non scegli nessuna categoria, la citazione finisce in{' '}
            <strong>Senza categoria</strong>. Appena aggiungi una vera categoria, «Senza categoria»
            viene tolta da quella citazione.
          </p>
        </Block>

        <Block title="Vedere e filtrare">
          <p>
            Tutte le citazioni salvate sono nella pagina <strong>Citazioni</strong>. Il pulsante con
            le virgolette appare nella barra in alto dopo l’accesso; sul telefono è senza testo. Le
            citazioni più recenti sono le prime.
          </p>
          <Bullets>
            <li>
              L’elenco delle categorie è a destra. Sul telefono, aprilo con il pulsante{' '}
              <Ui>Categorie</Ui>.
            </li>
            <li>
              Fai clic su una categoria per vedere solo le sue citazioni. Puoi sceglierne più di una
              per vedere le citazioni di ciascuna.
            </li>
            <li>Fai di nuovo clic su una categoria per deselezionarla.</li>
            <li>Ogni citazione ha un pulsante per copiarla.</li>
          </Bullets>
        </Block>

        <Block title="Modificare ed eliminare">
          <p>
            I pulsanti di modifica sono nascosti, così non elimini nulla per sbaglio. Fai clic
            sull’icona dell’ingranaggio sopra l’elenco (<Ui>Modifica categorie</Ui>) per mostrare:
          </p>
          <Bullets>
            <li>
              <strong>accanto a una citazione:</strong> un’etichetta per cambiarne le categorie e un
              cestino per eliminarla (ti verrà chiesta conferma);
            </li>
            <li>
              <strong>accanto a una categoria:</strong> una matita per rinominarla e un cestino per
              eliminarla.
            </li>
          </Bullets>
          <p>
            Puoi anche aggiungere una categoria con <Ui>Aggiungi categoria</Ui>, sotto l’elenco.
            Quando hai finito, fai di nuovo clic sull’ingranaggio.
          </p>
          <Note warn>
            <strong>Buono a sapersi.</strong> Puoi eliminare solo una categoria senza citazioni:
            prima sposta o elimina le sue citazioni. I nomi delle categorie non possono ripetersi.
            Il testo di una citazione salvata non si può modificare: eliminala e creane una nuova.
          </Note>
        </Block>
      </Section>

      <Section id="pytannia" title="Domande frequenti">
        <div className="flex flex-col gap-2">
          <Faq question="La barra con «Copia» e «Crea una citazione» non appare">
            Controlla di aver effettuato l’accesso e che la selezione inizi e finisca nel testo dei
            versetti, non sul titolo di un capitolo o in uno spazio vuoto. Poi seleziona di nuovo il
            testo.
          </Faq>
          <Faq question="L’email di conferma o per reimpostare la password non arriva">
            Aspetta qualche minuto e controlla la cartella dello spam. Assicurati di aver scritto
            correttamente l’indirizzo email. Se aspetti l’email di conferma, prova di nuovo ad
            accedere: il sito te ne invierà un’altra.
          </Faq>
          <Faq question="La ricerca non trova nulla">
            Prova con una parola più corta o con un’altra desinenza e deseleziona i libri e i
            testamenti scelti. La ricerca usa le parole così come sono scritte nel testo, che
            conserva l’italiano antico della traduzione di Martini: per esempio «Davidde» invece di
            «Davide» e «figliuolo» invece di «figlio».
          </Faq>
          <Faq question="Che cos’è il messaggio sui cookie?">
            Il sito usa cookie di analisi per capire come viene utilizzato. Puoi scegliere{' '}
            <strong>Accetta</strong> o <strong>Rifiuta</strong>: non cambia nulla per la lettura o
            le citazioni.
          </Faq>
          <Faq question="Il tema e i colori sono tornati quelli iniziali">
            Queste impostazioni sono salvate nel browser. Se hai cancellato i dati del sito, oppure
            l’hai aperto in un altro browser o in una finestra privata, scegli di nuovo il tema e la
            combinazione di colori.
          </Faq>
        </div>
      </Section>
    </article>
  );
}
