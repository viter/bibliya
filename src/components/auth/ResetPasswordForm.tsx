'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';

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

const createResetPasswordSchema = (t: ReturnType<typeof useTranslations<'Auth'>>) =>
  z
    .object({
      password: z.string().min(8, { message: t('passwordTooShort') }),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t('passwordMismatch'),
      path: ['confirmPassword'],
    });

type FormValues = z.infer<ReturnType<typeof createResetPasswordSchema>>;

interface ResetPasswordFormProps {
  token?: string;
}

export function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(createResetPasswordSchema(t)),
    defaultValues: { password: '', confirmPassword: '' },
  });

  async function onSubmit(values: FormValues) {
    if (!token) return;
    setServerError(null);

    const { error } = await authClient.resetPassword({
      newPassword: values.password,
      token,
    });

    if (error) {
      setServerError(error.message ?? t('resetFailed'));
      return;
    }

    setDone(true);
    setTimeout(() => router.push('/uviyty'), 2000);
  }

  if (!token) {
    return (
      <div className="bg-card rounded-lg shadow-md p-6 text-center">
        <h2 className="text-xl font-semibold mb-3">{t('linkInvalidTitle')}</h2>
        <p className="text-muted-foreground text-sm">
          {t('linkInvalidText')}
        </p>
        <Link
          href="/zabuly-parol"
          className="text-foreground underline underline-offset-4 text-sm mt-6 inline-block"
        >
          {t('requestNewLink')}
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="bg-card rounded-lg shadow-md p-6 text-center">
        <h2 className="text-xl font-semibold mb-3">{t('passwordChangedTitle')}</h2>
        <p className="text-muted-foreground text-sm">{t('passwordChangedText')}</p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-center mb-6">{t('newPassword')}</h2>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('newPassword')}</FormLabel>
                <FormControl>
                  <Input type="password" autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('confirmPassword')}</FormLabel>
                <FormControl>
                  <Input type="password" autoComplete="new-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {serverError && <p className="text-destructive text-sm">{serverError}</p>}

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {t('saveNewPassword')}
          </Button>
        </form>
      </Form>
    </div>
  );
}
