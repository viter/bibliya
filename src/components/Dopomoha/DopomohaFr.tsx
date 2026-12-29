import type { JSX } from 'react';
import { Block, Bullets, Faq, Note, Section, Steps, Ui } from './parts';

const sections = [
  { id: 'chytannia', title: 'Lecture' },
  { id: 'poshuk', title: 'Recherche' },
  { id: 'vyhliad', title: 'Apparence' },
  { id: 'akaunt', title: 'Compte' },
  { id: 'tsytaty', title: 'Mes citations' },
  { id: 'pytannia', title: 'Questions fréquentes' },
];

export default function DopomohaFr(): JSX.Element {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 pb-16 leading-relaxed text-foreground">
      <header>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">Comment utiliser ce site</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Lisez la Bible dans la traduction d’Augustin Crampon, recherchez les mots dont vous avez
          besoin et enregistrez vos versets préférés dans votre propre recueil de citations.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Sans compte
          </h2>
          <ul className="list-disc pl-5">
            <li>lire tous les livres</li>
            <li>rechercher des mots et des expressions</li>
            <li>choisir le thème et les couleurs du site</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Avec un compte
          </h2>
          <ul className="list-disc pl-5">
            <li>sélectionner des versets et les copier avec leur référence</li>
            <li>enregistrer des citations</li>
            <li>les classer par catégories</li>
          </ul>
        </div>
      </div>

      <nav aria-label="Sommaire de l’aide" className="border-y border-border py-4">
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Sommaire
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

      <Section id="chytannia" title="Lecture">
        <Block title="Ouvrir un livre">
          <p>
            Sur la page d’accueil, les livres sont répartis entre l’<strong>Ancien</strong> et le{' '}
            <strong>Nouveau Testament</strong>. Cliquez sur le nom d’un livre pour l’ouvrir. Pour
            revenir à la liste des livres, cliquez sur le bouton d’accueil, en haut à gauche. Sur
            toutes les pages, sauf celles des livres, vous pouvez aussi cliquer sur le titre
            « Sainte Bible » en haut de la page.
          </p>
        </Block>

        <Block title="Passer d’un chapitre à l’autre">
          <p>
            Sur un ordinateur, la liste des chapitres est toujours visible à gauche du texte :
            cliquez sur un chapitre et le texte défile jusqu’à lui. Le chapitre que vous lisez
            apparaît en gras.
          </p>
          <p>
            Sur un téléphone, la liste des chapitres est masquée. Il y a deux façons de l’ouvrir :
          </p>
          <Bullets>
            <li>touchez l’icône de menu (trois lignes) en haut à gauche ;</li>
            <li>
              ou faites glisser votre doigt vers la <strong>droite</strong> sur le texte. Faites-le
              glisser vers la <strong>gauche</strong> pour la fermer.
            </li>
          </Bullets>
          <p>
            Le geste doit être long et horizontal : le défilement habituel vers le haut ou vers le
            bas n’ouvre donc pas le menu.
          </p>
        </Block>

        <Block title="Latin, grec et hébreu">
          <p>
            Vous pouvez aussi lire tous les livres en <strong>latin</strong> (la Vulgate) et en{' '}
            <strong>grec</strong> (la Septante et le Nouveau Testament), et les livres de la Bible
            hébraïque en <strong>hébreu</strong>. Ouvrez un livre, cliquez sur l’icône du livre
            ouvert en haut et choisissez un texte : le même chapitre s’ouvre.
          </p>
          <p>
            Dans ces textes, la numérotation des chapitres et des versets diffère par endroits. La
            recherche ne porte que sur la traduction dans la langue actuelle du site.
          </p>
        </Block>
      </Section>

      <Section id="poshuk" title="Recherche">
        <Steps>
          <li>Cliquez sur l’icône de la loupe, en haut à droite.</li>
          <li>
            Saisissez un mot ou une expression d’au moins <strong>3 caractères</strong>. Vous pouvez
            omettre les accents et écrire « coeur » pour « cœur ».
          </li>
          <li>
            Limitez la recherche si nécessaire. Sélectionnez <Ui>Ancien Testament</Ui> ou{' '}
            <Ui>Nouveau Testament</Ui>, ou bien certains livres (passez le curseur sur une
            abréviation pour voir le nom complet).
          </li>
          <li>
            Cliquez sur <Ui solid>Rechercher</Ui>.
          </li>
        </Steps>

        <Note>
          <strong>Un testament ou des livres.</strong> La sélection d’un testament décoche les
          livres que vous avez choisis, et inversement. Si rien n’est sélectionné, la recherche
          porte sur toute la Bible.
        </Note>

        <Block title="Ce que vous verrez">
          <p>
            Les versets qui contiennent les mots exactement dans l’ordre saisi apparaissent en
            premier. Viennent ensuite ceux qui contiennent tous les mots, puis ceux qui en
            contiennent au moins un. Les mots trouvés sont surlignés en jaune. Les mots très courts,
            comme « de », sont ignorés si vous recherchez aussi des mots plus longs.
          </p>
          <p>
            Cliquez sur un verset dans les résultats : le livre s’ouvre à ce verset{' '}
            <strong>dans un nouvel onglet</strong>. La liste des résultats reste ouverte. S’il y a
            plus de 50 versets, utilisez les numéros de page sous la liste pour voir les autres.
          </p>
        </Block>
      </Section>

      <Section id="vyhliad" title="Apparence">
        <p>
          Deux boutons proches de la loupe permettent d’adapter le site à votre vue. Ce navigateur
          retient votre choix.
        </p>
        <Bullets>
          <li>
            <strong>Thème.</strong> L’icône de la lune ou du soleil permet de passer du thème clair
            au thème sombre, et inversement. Le thème sombre est plus agréable pour lire le soir.
          </li>
          <li>
            <strong>Palette de couleurs.</strong> L’icône de la palette propose 10 palettes : Plume
            de minuit, Byzance, Parchemin forestier, Vert-de-gris et d’autres. Vous pouvez associer
            n’importe quelle palette à l’un ou l’autre thème.
          </li>
        </Bullets>
        <p>
          Le bouton voisin affiche la langue actuelle, par exemple <Ui>FR</Ui>. Cliquez dessus et
          choisissez une autre langue pour ouvrir la même page dans cette langue. Au départ, le site
          s’ouvre dans la langue de votre navigateur, puis il retient votre choix.
        </p>
        <p>
          Lorsque vous lisez un livre sur un téléphone, tous ces boutons se trouvent dans le menu
          des chapitres (voir plus haut).
        </p>
      </Section>

      <Section id="akaunt" title="Compte">
        <p>
          Un compte n’est nécessaire que pour les citations. Vous pouvez lire et rechercher sans
          compte.
        </p>

        <Block title="Créer un compte">
          <Steps>
            <li>
              Cliquez sur l’icône de la personne, en haut à droite, puis sur{' '}
              <strong>Créer un compte</strong>.
            </li>
            <li>
              Saisissez votre nom (au moins 2 caractères), votre adresse e-mail et un mot de passe
              (au moins 8 caractères). Saisissez le mot de passe deux fois.
            </li>
            <li>
              Ouvrez l’e-mail envoyé par le site et suivez le lien qu’il contient. Vous serez
              aussitôt connecté à votre compte.
            </li>
          </Steps>
          <Note warn>
            Vous ne pouvez pas vous connecter tant que votre adresse e-mail n’est pas confirmée. Si
            vous essayez, le site vous envoie un nouveau lien. Vous ne trouvez pas l’e-mail ?
            Vérifiez le dossier des courriers indésirables.
          </Note>
        </Block>

        <Block title="Se connecter">
          <p>
            Saisissez votre adresse e-mail et votre mot de passe, ou utilisez le bouton{' '}
            <strong>Google</strong>, qui ne demande pas de mot de passe. Une fois que vous êtes
            connecté, l’icône de la personne est remplacée par celle de la déconnexion. Passez le
            curseur dessus pour voir votre nom, et cliquez pour vous déconnecter.
          </p>
        </Block>

        <Block title="Mot de passe oublié">
          <p>
            Sur la page de connexion, cliquez sur <strong>Mot de passe oublié ?</strong>, saisissez
            votre adresse e-mail et vous recevrez un message contenant un lien. Ouvrez-le pour
            choisir un nouveau mot de passe.
          </p>
        </Block>
      </Section>

      <Section id="tsytaty" title="Mes citations">
        <Block title="Enregistrer une citation">
          <Steps>
            <li>Connectez-vous à votre compte et ouvrez un livre.</li>
            <li>
              Sélectionnez un passage avec la souris ou le doigt, comme sur n’importe quelle page.
              La sélection doit commencer et se terminer à l’intérieur des versets.
            </li>
            <li>
              Une petite barre avec deux boutons apparaît au-dessus de la sélection :{' '}
              <Ui>Copier</Ui> et <Ui>Créer une citation</Ui> (l’icône des guillemets).
            </li>
            <li>
              Dans la fenêtre <strong>Nouvelle citation</strong>, modifiez le texte si nécessaire,
              choisissez des catégories et cliquez sur <Ui solid>Enregistrer</Ui>.
            </li>
          </Steps>
          <p>
            Les numéros des versets ne sont pas inclus dans le texte. Le site ajoute plutôt la
            référence à la fin :
          </p>
          <figure className="rounded-lg border border-border bg-card p-4">
            <figcaption className="mb-1.5 text-xs tracking-wider text-muted-foreground uppercase">
              Exemple de référence : livre, chapitre, versets
            </figcaption>
            <p className="italic">
              Texte des versets sélectionnés…{' '}
              <span className="font-medium text-primary not-italic">(Jn 3,16)</span>
            </p>
          </figure>
          <p>
            Le bouton <strong>Copier</strong> de la barre copie aussi le texte avec cette référence,
            ce qui est pratique pour envoyer un verset dans un message.
          </p>
          <Note>La barre de sélection n’apparaît que si vous êtes connecté.</Note>
        </Block>

        <Block title="Catégories">
          <p>
            Les catégories aident à classer les citations par sujet, par exemple « Prière »,
            « Consolation » ou « Pour une homélie ». Vous pouvez en créer une directement dans la
            fenêtre <strong>Nouvelle citation</strong> : cliquez sur <Ui>Ajouter une catégorie</Ui>,
            saisissez un nom et enregistrez. Une citation peut avoir plusieurs catégories.
          </p>
          <p>
            Si vous ne choisissez aucune catégorie, la citation est rangée dans{' '}
            <strong>Sans catégorie</strong>. Dès que vous lui ajoutez une vraie catégorie, « Sans
            catégorie » est retiré de cette citation.
          </p>
        </Block>

        <Block title="Consulter et filtrer">
          <p>
            Toutes vos citations se trouvent sur la page <strong>Citations</strong>. Le bouton avec
            l’icône des guillemets apparaît dans la barre du haut lorsque vous êtes connecté ; sur
            un téléphone, il n’a pas de texte. Les citations les plus récentes apparaissent en
            premier.
          </p>
          <Bullets>
            <li>
              La liste des catégories est à droite. Sur un téléphone, ouvrez-la avec le bouton{' '}
              <Ui>Catégories</Ui>.
            </li>
            <li>
              Cliquez sur une catégorie pour ne voir que ses citations. Vous pouvez en choisir
              plusieurs pour voir les citations de chacune d’elles.
            </li>
            <li>Cliquez de nouveau sur une catégorie pour la désélectionner.</li>
            <li>Chaque citation a un bouton de copie.</li>
          </Bullets>
        </Block>

        <Block title="Modifier et supprimer">
          <p>
            Les boutons de modification sont masqués pour éviter toute suppression accidentelle.
            Cliquez sur l’icône de l’engrenage au-dessus de la liste (
            <Ui>Modifier les catégories</Ui>) pour afficher :
          </p>
          <Bullets>
            <li>
              <strong>à côté d’une citation :</strong> une étiquette pour changer ses catégories et
              une corbeille pour la supprimer (une confirmation vous sera demandée) ;
            </li>
            <li>
              <strong>à côté d’une catégorie :</strong> un crayon pour la renommer et une corbeille
              pour la supprimer.
            </li>
          </Bullets>
          <p>
            Vous pouvez aussi ajouter une catégorie avec <Ui>Ajouter une catégorie</Ui>, sous la
            liste. Quand vous avez terminé, cliquez de nouveau sur l’engrenage.
          </p>
          <Note warn>
            <strong>Bon à savoir.</strong> Seule une catégorie sans citations peut être supprimée :
            déplacez ou supprimez d’abord ses citations. Deux catégories ne peuvent pas porter le
            même nom. Le texte d’une citation enregistrée ne peut pas être modifié : supprimez-la et
            créez-en une nouvelle.
          </Note>
        </Block>
      </Section>

      <Section id="pytannia" title="Questions fréquentes">
        <div className="flex flex-col gap-2">
          <Faq question="La barre avec « Copier » et « Créer une citation » n’apparaît pas">
            Vérifiez que vous êtes connecté et que la sélection commence et se termine dans le texte
            des versets, et non sur un titre de chapitre ou un espace vide. Puis sélectionnez de
            nouveau le texte.
          </Faq>
          <Faq question="L’e-mail de confirmation ou de réinitialisation n’arrive pas">
            Attendez quelques minutes et vérifiez le dossier des courriers indésirables.
            Assurez-vous d’avoir saisi correctement votre adresse e-mail. Si vous attendez l’e-mail
            de confirmation, essayez de vous connecter de nouveau : le site vous en enverra un
            autre.
          </Faq>
          <Faq question="La recherche ne trouve rien">
            Essayez un mot plus court ou une autre terminaison, et décochez les livres et les
            testaments sélectionnés. La recherche porte sur les mots tels qu’ils sont écrits dans le
            texte. La traduction de Crampon écrit par exemple « Yahweh » là où d’autres Bibles
            écrivent « l’Éternel ».
          </Faq>
          <Faq question="À quoi correspond le message sur les cookies ?">
            Le site utilise des cookies de mesure d’audience pour comprendre comment il est utilisé.
            Vous pouvez les <strong>Accepter</strong> ou les <strong>Refuser</strong> : cela ne
            change rien à la lecture ni aux citations.
          </Faq>
          <Faq question="Mon thème et mes couleurs ont été réinitialisés">
            Ces réglages sont enregistrés dans votre navigateur. Si vous avez effacé les données du
            site, ou si vous l’avez ouvert dans un autre navigateur ou en navigation privée,
            choisissez de nouveau le thème et la palette.
          </Faq>
        </div>
      </Section>
    </article>
  );
}
