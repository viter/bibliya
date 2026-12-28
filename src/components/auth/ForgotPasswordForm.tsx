'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLocale, useTranslations } from 'next-intl';
import { getPathname, Link } from '@/i18n/navigation';

import { authClient } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

const createForgotPasswordSchema = (t: ReturnType<typeof useTranslations<'Auth'>>) =>
  z.object({
    email: z.email({ message: t('invalidEmail') }),
  });

type FormValues = z.infer<ReturnType<typeof createForgotPasswordSchema>>;

export function ForgotPasswordForm() {
  const t = useTranslations('Auth');
  const locale = useLocale();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(createForgotPasswordSchema(t)),
    defaultValues: { email: '' },
  });

  async function onSubmit(values: FormValues) {
    setServerError(null);

    const { error } = await authClient.requestPasswordReset({
      email: values.email,
      redirectTo: getPathname({ href: '/skynuty-parol', locale }),
    });

    if (error) {
      setServerError(error.message ?? t('genericError'));
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <div className="bg-card rounded-lg shadow-md p-6 text-center">
        <h2 className="text-xl font-semibold mb-3">{t('checkEmailTitle')}</h2>
        <p className="text-muted-foreground text-sm">
          {t('checkEmailText')}
        </p>
        <Link
          href="/uviyty"
          className="text-foreground underline underline-offset-4 text-sm mt-6 inline-block"
        >
          {t('backToSignIn')}
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-center mb-2">{t('forgotPassword')}</h2>
      <p className="text-muted-foreground text-sm text-center mb-6">
        {t('forgotText')}
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('email')}</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {serverError && <p className="text-destructive text-sm">{serverError}</p>}

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {t('sendLink')}
          </Button>
        </form>
      </Form>

      <p className="text-muted-foreground text-sm text-center mt-6">
        {t('rememberedPassword')}{' '}
        <Link href="/uviyty" className="text-foreground underline underline-offset-4">
          {t('signIn')}
        </Link>
      </p>
    </div>
  );
}
