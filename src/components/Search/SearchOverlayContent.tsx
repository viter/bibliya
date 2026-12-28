'use client';

import { useTranslations } from 'next-intl';
import { Checkbox } from '../ui/checkbox';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { knyhySZ, knyhyNZ, type KnyhaSlug, type Zavit } from '@/utils/knyhy';
import { useForm, UseFormReturn } from 'react-hook-form';
import { cn } from '@/lib/utils';
import { Form, FormControl, FormField, FormItem, FormLabel } from '../ui/form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from '@/i18n/navigation';
import { useOverlayStore } from '@/store/overlayStore';
import { ScrollArea } from '../ui/scroll-area';

const createFormSchema = (t: ReturnType<typeof useTranslations<'Search'>>) =>
  z.object({
    search: z
      .string()
      .min(1, { message: t('required') })
      .min(3, { message: t('tooShort') })
      .max(200, { message: t('tooLong') }),
    zavit: z.array(z.string()).optional(),
    knyha: z.array(z.string()).optional(),
  });

type SearchValues = z.infer<ReturnType<typeof createFormSchema>>;

export default function SearchOverlayContent() {
  const t = useTranslations('Search');
  const router = useRouter();

  const closeOverlay = useOverlayStore((s) => s.closeOverlay);

  const form = useForm<SearchValues>({
    resolver: zodResolver(createFormSchema(t)),
    defaultValues: {
      search: '',
      zavit: [],
      knyha: [],
    },
  });

  function onSubmit(data: SearchValues) {
    const searchParams = new URLSearchParams();
    searchParams.append('q', data.search);
    if (data.zavit?.length) {
      searchParams.append('zavit', data.zavit[0]);
    }
    if (data.knyha?.length) {
      data.knyha.forEach((kn) => {
        searchParams.append('k', kn);
      });
    }
    closeOverlay();
    router.push(`/poshuk?${searchParams.toString()}`);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="relative w-full p-3">
        <div className="flex w-full items-center space-x-2">
          <FormField
            control={form.control}
            name="search"
            render={({ field }) => {
              return (
                <FormItem className="w-full">
                  <FormControl>
                    <Input
                      {...field}
                      id="search"
                      className={cn(
                        'focus:outline-hidden border outline-hidden border-muted-foreground/70 bg-background',
                        form.formState.errors.search &&
                          'bg-destructive/10 dark:border dark:border-destructive',
                      )}
                    />
                  </FormControl>
                </FormItem>
              );
            }}
          />
          <Button type="submit">{t('submit')}</Button>
        </div>

        {form.formState.errors.search && (
          <p className="text-destructive mt-3">{form.formState.errors.search.message}</p>
        )}
        <div className="mt-5">
          <ScrollArea
            className="h-[60vh] max-h-154"
            scrollbarClassName="opacity-0 data-[hovering]:opacity-100 data-[scrolling]:opacity-100"
          >
            <div className="flex gap-5 bg-muted p-3 rounded-md">
              <ZavitChckBox zavit="sz" form={form} />
              <ZavitChckBox zavit="nz" form={form} />
            </div>

            <div className="grid grid-cols-3 gap-2 md:grid-cols-5 grid-flow-row mt-3 bg-muted p-3 rounded-lg">
              <KnyhyChckBoxes knyhy={knyhySZ} form={form} />
            </div>

            <div className="grid grid-cols-3 gap-2 md:grid-cols-5 grid-flow-row mt-3 bg-muted p-3 rounded-lg">
              <KnyhyChckBoxes knyhy={knyhyNZ} form={form} />
            </div>
          </ScrollArea>
        </div>
      </form>
    </Form>
  );
}

interface ZavitChckBoxProps {
  zavit: Zavit;
  form: UseFormReturn<SearchValues>;
}

function ZavitChckBox({ zavit, form }: ZavitChckBoxProps) {
  const t = useTranslations('Testaments');

  return (
    <FormField
      control={form.control}
      name="zavit"
      render={({ field }) => {
        return (
          <FormItem className="flex items-center">
            <FormControl>
              <Checkbox
                onCheckedChange={(checked) => {
                  if (checked) form.setValue('knyha', []);
                  return checked ? field.onChange([zavit]) : field.onChange([]);
                }}
                className="mr-2 bg-background border border-muted-foreground/70"
                checked={field.value?.includes(zavit)}
              />
            </FormControl>
            <FormLabel className="text-foreground text-xs md:text-base font-normal">
              {t(zavit)}
            </FormLabel>
          </FormItem>
        );
      }}
    />
  );
}

interface KnyhyChckBoxesProps {
  knyhy: readonly (readonly KnyhaSlug[])[];
  form: UseFormReturn<SearchValues>;
}

function KnyhyChckBoxes({ knyhy, form }: KnyhyChckBoxesProps) {
  const t = useTranslations('Books');

  return (
    <>
      {knyhy.map((item) => {
        return item.map((slug) => {
          return (
            <FormField
              key={slug}
              control={form.control}
              name="knyha"
              render={({ field }) => (
                <FormItem key={slug} className="flex items-center">
                  <FormControl>
                    <Checkbox
                      onCheckedChange={(checked) => {
                        if (checked) form.setValue('zavit', []);
                        return checked
                          ? field.onChange([...(field.value as string[]), slug])
                          : field.onChange(field.value?.filter((value) => value !== slug));
                      }}
                      className="mr-2 bg-background border border-muted-foreground/70"
                      checked={field.value?.includes(slug)}
                    />
                  </FormControl>
                  <FormLabel
                    className="text-foreground text-xs md:text-base font-normal"
                    title={t(`${slug}.full`)}
                  >
                    {t(`${slug}.short`)}
                  </FormLabel>
                </FormItem>
              )}
            />
          );
        });
      })}
    </>
  );
}
