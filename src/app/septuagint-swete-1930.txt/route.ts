import messages from '../../../messages/en.json';
import { prisma } from '@/lib/prisma';
import { isKnyhaSlug } from '@/utils/knyhy';

// The GPL asks for the converted text to be offered under the same license, so this is the
// Greek Old Testament exactly as the site shows it. Generated at build time.
export const dynamic = 'force-static';

const HEADER = `The Old Testament in Greek according to the Septuagint
Edited by Henry Barclay Swete, Cambridge University Press, 1909-1930

Digital text: LXX-Swete-1930, https://github.com/eliranwong/LXX-Swete-1930
Compiled by Pasquale Amicarelli, published by Eliran Wong.

This is a modified version, converted in December 2026: editorial marks were removed and the
numbering of some chapters and verses was adapted.

License: GNU General Public License, version 3 (GPL-3.0). It comes with no warranty.
Full license text: /gpl-3.0.txt on this site, or https://www.gnu.org/licenses/gpl-3.0.txt
`;

export async function GET() {
  const chapters = await prisma.bibliya.findMany({
    where: { lang: 'el', zavit: 'sz' },
    orderBy: { id: 'asc' },
  });
  const body = chapters.map(({ knyha, rozdil, text }) => {
    const title = isKnyhaSlug(knyha) ? messages.Books[knyha].title : knyha;
    return `\n${title} ${rozdil}\n${text}\n`;
  });

  return new Response(HEADER + body.join(''), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
