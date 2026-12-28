'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { BEZ_KATEHORIYI } from '@/lib/constants';

async function requireUserId(): Promise<number> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error('Unauthorized');
  return Number(session.user.id);
}

// Keys of `Quotes.errors` in messages/*.json, translated by the client.
type QuoteError =
  | 'categoryNameRequired'
  | 'duplicateCategory'
  | 'quoteTextRequired'
  | 'quoteNotFound'
  | 'categoryNotEmpty';

function isUniqueViolation(e: unknown): boolean {
  return typeof e === 'object' && e !== null && 'code' in e && e.code === 'P2002';
}

async function resolveKatehoriyaIds(
  userid: number,
  owned: { id: number; katehoriya: string }[],
): Promise<number[]> {
  const nonSentinel = owned.filter((k) => k.katehoriya !== BEZ_KATEHORIYI);
  if (nonSentinel.length > 0) return nonSentinel.map((k) => k.id);
  if (owned.length > 0) return owned.map((k) => k.id);

  const existing = await prisma.katehoriyi.findFirst({
    where: { userid, katehoriya: BEZ_KATEHORIYI },
    select: { id: true },
  });
  if (existing) return [existing.id];

  try {
    const created = await prisma.katehoriyi.create({
      data: { userid, katehoriya: BEZ_KATEHORIYI },
      select: { id: true },
    });
    return [created.id];
  } catch (e) {
    if (!isUniqueViolation(e)) throw e;
    const raced = await prisma.katehoriyi.findFirstOrThrow({
      where: { userid, katehoriya: BEZ_KATEHORIYI },
      select: { id: true },
    });
    return [raced.id];
  }
}

export async function deleteTsytata(id: number) {
  const userid = await requireUserId();

  await prisma.tsytaty.deleteMany({
    where: { id, userid },
  });

  revalidatePath('/[locale]/(main)/tsytaty', 'page');
}

export async function createKatehoriya(
  name: string,
): Promise<{ error?: QuoteError; katehoriya?: { id: number; katehoriya: string } }> {
  const userid = await requireUserId();

  const trimmed = name.trim();
  if (!trimmed) return { error: 'categoryNameRequired' };

  const duplicate = await prisma.katehoriyi.findFirst({ where: { userid, katehoriya: trimmed } });
  if (duplicate) return { error: 'duplicateCategory' };

  try {
    const created = await prisma.katehoriyi.create({
      data: { userid, katehoriya: trimmed },
      select: { id: true, katehoriya: true },
    });

    revalidatePath('/[locale]/(main)/tsytaty', 'page');
    return { katehoriya: created };
  } catch (e) {
    if (isUniqueViolation(e)) return { error: 'duplicateCategory' };
    throw e;
  }
}

export async function updateKatehoriya(id: number, name: string): Promise<{ error?: QuoteError }> {
  const userid = await requireUserId();

  const trimmed = name.trim();
  if (!trimmed) return { error: 'categoryNameRequired' };

  const duplicate = await prisma.katehoriyi.findFirst({
    where: { userid, katehoriya: trimmed, id: { not: id } },
  });
  if (duplicate) return { error: 'duplicateCategory' };

  try {
    await prisma.katehoriyi.updateMany({
      where: { id, userid },
      data: { katehoriya: trimmed },
    });
  } catch (e) {
    if (isUniqueViolation(e)) return { error: 'duplicateCategory' };
    throw e;
  }

  revalidatePath('/[locale]/(main)/tsytaty', 'page');
  return {};
}

export async function getUserKatehoriyi(): Promise<{ id: number; katehoriya: string }[]> {
  const userid = await requireUserId();

  return prisma.katehoriyi.findMany({
    where: { userid },
    orderBy: { katehoriya: 'asc' },
    select: { id: true, katehoriya: true },
  });
}

export async function createTsytata(
  text: string,
  katehoriyaIds: number[],
): Promise<{ error?: QuoteError }> {
  const userid = await requireUserId();

  const trimmed = text.trim();
  if (!trimmed) return { error: 'quoteTextRequired' };

  const owned = await prisma.katehoriyi.findMany({
    where: { id: { in: katehoriyaIds }, userid },
  });

  const finalIds = await resolveKatehoriyaIds(userid, owned);

  await prisma.tsytaty.create({
    data: {
      userid,
      tsytata: trimmed,
      katehoriyi: { connect: finalIds.map((id) => ({ id })) },
    },
  });

  revalidatePath('/[locale]/(main)/tsytaty', 'page');
  return {};
}

export async function updateQuoteKatehoriyi(
  quoteId: number,
  katehoriyaIds: number[],
): Promise<{ error?: QuoteError }> {
  const userid = await requireUserId();

  const quote = await prisma.tsytaty.findFirst({ where: { id: quoteId, userid } });
  if (!quote) return { error: 'quoteNotFound' };

  const owned = await prisma.katehoriyi.findMany({
    where: { id: { in: katehoriyaIds }, userid },
  });

  const finalIds = await resolveKatehoriyaIds(userid, owned);

  await prisma.tsytaty.update({
    where: { id: quoteId },
    data: { katehoriyi: { set: finalIds.map((id) => ({ id })) } },
  });

  revalidatePath('/[locale]/(main)/tsytaty', 'page');
  return {};
}

export async function deleteKatehoriya(id: number): Promise<{ error?: QuoteError }> {
  const userid = await requireUserId();

  const result = await prisma.katehoriyi.deleteMany({
    where: { id, userid, tsytaty: { none: {} } },
  });

  revalidatePath('/[locale]/(main)/tsytaty', 'page');

  if (result.count === 0) {
    return { error: 'categoryNotEmpty' };
  }

  return {};
}
