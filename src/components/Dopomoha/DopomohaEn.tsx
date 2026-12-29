import type { JSX } from 'react';
import { Block, Bullets, Faq, Note, Section, Steps, Ui } from './parts';

const sections = [
  { id: 'chytannia', title: 'Reading' },
  { id: 'poshuk', title: 'Search' },
  { id: 'vyhliad', title: 'Appearance' },
  { id: 'akaunt', title: 'Account' },
  { id: 'tsytaty', title: 'My quotes' },
  { id: 'pytannia', title: 'Frequently asked questions' },
];

export default function DopomohaEn(): JSX.Element {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10 pb-16 leading-relaxed text-foreground">
      <header>
        <h1 className="text-3xl font-bold text-primary md:text-4xl">How to use this site</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Read the Bible in the Douay-Rheims translation, search for the words you need, and save
          your favorite verses to your own collection of quotes.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Without an account
          </h2>
          <ul className="list-disc pl-5">
            <li>read every book</li>
            <li>search for words and phrases</li>
            <li>choose the site’s theme and colors</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            With an account
          </h2>
          <ul className="list-disc pl-5">
            <li>select verses and copy them with their reference</li>
            <li>save quotes</li>
            <li>sort them into categories</li>
          </ul>
        </div>
      </div>

      <nav aria-label="Help contents" className="border-y border-border py-4">
        <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Contents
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

      <Section id="chytannia" title="Reading">
        <Block title="Open a book">
          <p>
            On the home page, the books are divided into the <strong>Old</strong> and{' '}
            <strong>New Testament</strong>. Click the name of a book to open it. To return to the
            list of books, click the home button in the upper left corner. On every page except a
            book, you can also click the “Holy Bible” heading at the top.
          </p>
        </Block>

        <Block title="Move between chapters">
          <p>
            On a computer, the list of chapters is always visible to the left of the text: click a
            chapter and the text scrolls to it. The chapter you are reading is shown in bold.
          </p>
          <p>On a phone, the list of chapters is hidden. You can open it in two ways:</p>
          <Bullets>
            <li>tap the menu icon (three lines) in the upper left corner;</li>
            <li>
              or swipe <strong>right</strong> across the text. Swipe <strong>left</strong> to close
              it.
            </li>
          </Bullets>
          <p>
            The swipe has to be long and horizontal, so scrolling up and down as usual won’t open
            the menu.
          </p>
        </Block>

        <Block title="Latin, Greek and Hebrew">
          <p>
            You can also read every book in <strong>Latin</strong> (the Vulgate) and{' '}
            <strong>Greek</strong> (the Septuagint and the New Testament), and the books of the
            Hebrew Bible in <strong>Hebrew</strong>. Open a book, click the open book icon at the
            top and choose a text: the same chapter opens.
          </p>
          <p>
            Chapter and verse numbers differ in places in these texts. Search only covers the
            translation in the site’s current language.
          </p>
        </Block>
      </Section>

      <Section id="poshuk" title="Search">
        <Steps>
          <li>Click the magnifying glass icon in the upper right corner.</li>
          <li>
            Enter a word or phrase of at least <strong>3 characters</strong>.
          </li>
          <li>
            Narrow the search if you need to. Select <Ui>Old Testament</Ui> or{' '}
            <Ui>New Testament</Ui>, or individual books (hover over an abbreviation to see the full
            name).
          </li>
          <li>
            Click <Ui solid>Search</Ui>.
          </li>
        </Steps>

        <Note>
          <strong>Either a testament or books.</strong> Selecting a testament clears any individual
          books you selected, and vice versa. If nothing is selected, the whole Bible is searched.
        </Note>

        <Block title="What you’ll see">
          <p>
            Verses with the words in exactly the order you entered them come first. Next come verses
            that contain all of the words, and then those that contain at least one. The words that
            were found are highlighted in yellow. Very short words such as “of” are ignored when you
            search for longer words too.
          </p>
          <p>
            Click a verse in the results and the book opens at that verse{' '}
            <strong>in a new tab</strong>. The list of results stays open. If there are more than 50
            verses, use the page numbers under the list to see the rest.
          </p>
        </Block>
      </Section>

      <Section id="vyhliad" title="Appearance">
        <p>
          Two buttons near the magnifying glass adjust the site to suit your eyes. This browser
          remembers your choice.
        </p>
        <Bullets>
          <li>
            <strong>Theme.</strong> The moon or sun icon switches between the light and dark themes.
            The dark one is more comfortable for reading in the evening.
          </li>
          <li>
            <strong>Color scheme.</strong> The palette icon opens 10 schemes: Midnight Quill,
            Byzantium, Forest Parchment, Verdigris and others. You can combine any scheme with
            either theme.
          </li>
        </Bullets>
        <p>
          The button next to them shows the current language, such as <Ui>EN</Ui>. Click it and
          choose another language to open the same page in that language. The site first opens in
          your browser’s language and then remembers your choice.
        </p>
        <p>
          When you’re reading a book on a phone, all of these buttons are inside the chapter menu
          (see above).
        </p>
      </Section>

      <Section id="akaunt" title="Account">
        <p>You only need an account for quotes. You can read and search without one.</p>

        <Block title="Signing up">
          <Steps>
            <li>
              Click the person icon in the upper right corner, then <strong>Sign up</strong>.
            </li>
            <li>
              Enter your name (at least 2 characters), email address and password (at least 8
              characters). Enter the password twice.
            </li>
            <li>
              Open the email from the site and follow the link in it. You’ll then be signed in to
              your account right away.
            </li>
          </Steps>
          <Note warn>
            You can’t sign in until your email address is confirmed. If you try, the site sends you
            a new link. Can’t find the email? Check your spam folder.
          </Note>
        </Block>

        <Block title="Signing in">
          <p>
            Enter your email address and password, or use the <strong>Google</strong> button, which
            doesn’t need a password. Once you’re signed in, the person icon changes to a sign-out
            icon. Hover over it to see your name, and click it to sign out.
          </p>
        </Block>

        <Block title="Forgotten password">
          <p>
            On the sign-in page, click <strong>Forgot your password?</strong>, enter your email
            address, and you’ll receive an email with a link. Follow it to set a new password.
          </p>
        </Block>
      </Section>

      <Section id="tsytaty" title="My quotes">
        <Block title="How to save a quote">
          <Steps>
            <li>Sign in to your account and open a book.</li>
            <li>
              Select some text with the mouse or your finger, as you would on any page. The
              selection has to start and end inside verses.
            </li>
            <li>
              A small toolbar with two buttons appears over the selection: <Ui>Copy</Ui> and{' '}
              <Ui>Create a quote</Ui> (the quotation mark icon).
            </li>
            <li>
              In the <strong>New quote</strong> window, edit the text if you need to, choose
              categories and click <Ui solid>Save</Ui>.
            </li>
          </Steps>
          <p>
            Verse numbers aren’t included in the text. Instead, the site adds the reference at the
            end:
          </p>
          <figure className="rounded-lg border border-border bg-card p-4">
            <figcaption className="mb-1.5 text-xs tracking-wider text-muted-foreground uppercase">
              Example of a reference: book, chapter, verses
            </figcaption>
            <p className="italic">
              Text of the selected verses …{' '}
              <span className="font-medium text-primary not-italic">(Jn 3:16)</span>
            </p>
          </figure>
          <p>
            The <strong>Copy</strong> button on the toolbar also copies the text with this
            reference, which is handy for sending a verse in a message.
          </p>
          <Note>The selection toolbar only appears when you’re signed in.</Note>
        </Block>

        <Block title="Categories">
          <p>
            Categories help you sort quotes by topic, such as “Prayer”, “Comfort” or “For a sermon”.
            You can create one right in the <strong>New quote</strong> window: click{' '}
            <Ui>Add category</Ui>, enter a name and save it. A quote can have several categories.
          </p>
          <p>
            If you don’t choose a category, the quote goes into <strong>Uncategorized</strong>. As
            soon as you add a real category, “Uncategorized” is removed from that quote.
          </p>
        </Block>

        <Block title="Viewing and filtering">
          <p>
            All your saved quotes are on the <strong>Quotes</strong> page. The button with the
            quotation mark appears in the top bar once you sign in; on a phone it has no label. The
            newest quotes come first.
          </p>
          <Bullets>
            <li>
              The list of categories is on the right. On a phone, open it with the{' '}
              <Ui>Categories</Ui> button.
            </li>
            <li>
              Click a category to see only its quotes. You can choose several to see quotes from any
              of them.
            </li>
            <li>Click a category again to clear it.</li>
            <li>Every quote has a copy button.</li>
          </Bullets>
        </Block>

        <Block title="Editing and deleting">
          <p>
            The editing buttons are hidden so that you don’t delete anything by accident. Click the
            gear icon above the list (<Ui>Edit categories</Ui>) to show:
          </p>
          <Bullets>
            <li>
              <strong>next to a quote:</strong> a tag icon that changes the quote’s categories, and
              a trash can that deletes the quote (you’ll be asked to confirm);
            </li>
            <li>
              <strong>next to a category:</strong> a pencil for renaming it and a trash can for
              deleting it.
            </li>
          </Bullets>
          <p>
            You can also add a category with <Ui>Add category</Ui> under the list. When you’re done,
            click the gear again.
          </p>
          <Note warn>
            <strong>Good to know.</strong> You can only delete a category that has no quotes in it,
            so move or delete the quotes first. Category names can’t be repeated. The text of a
            saved quote can’t be changed: delete the quote and create a new one.
          </Note>
        </Block>
      </Section>

      <Section id="pytannia" title="Frequently asked questions">
        <div className="flex flex-col gap-2">
          <Faq question="The toolbar with “Copy” and “Create a quote” doesn’t appear">
            Check that you’re signed in, and that the selection starts and ends inside the text of
            the verses, not on a chapter heading or an empty space. Then try selecting again.
          </Faq>
          <Faq question="The confirmation or password reset email doesn’t arrive">
            Wait a few minutes and check your spam folder. Make sure you entered your email address
            correctly. If you’re waiting for a confirmation email, try signing in again: the site
            will send a new one.
          </Faq>
          <Faq question="The search didn’t find anything">
            Try a shorter word or a different ending, and clear any selected books and testaments.
            The search looks for words as they are written in the text, so the older spellings and
            word forms of the Douay-Rheims translation matter, for example “thou hast” rather than
            “you have”.
          </Faq>
          <Faq question="What is the cookie message about?">
            The site uses analytics cookies to understand how people use it. You can{' '}
            <strong>Accept</strong> or <strong>Decline</strong> them, and it won’t affect reading or
            quotes.
          </Faq>
          <Faq question="My theme and colors were reset">
            Your browser stores these settings. If you cleared your site data, or opened the site in
            another browser or in a private window, choose the theme and scheme again.
          </Faq>
        </div>
      </Section>
    </article>
  );
}
