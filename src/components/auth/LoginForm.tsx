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
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton';

const createLoginSchema = (t: ReturnType<typeof useTranslations<'Auth'>>) =>
  z.object({
    email: z.email({ message: t('invalidEmail') }),
    password: z.string().min(1, { message: t('passwordRequired') }),
  });

type FormValues = z.infer<ReturnType<typeof createLoginSchema>>;

interface LoginFormProps {
  redirectTo?: string;
}

export function LoginForm({ redirectTo = '/' }: LoginFormProps) {
  const t = useTranslations('Auth');
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(createLoginSchema(t)),
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(values: FormValues) {
    setServerError(null);

    const { error } = await authClient.signIn.email({
      email: values.email,
      password: values.password,
    });

    if (error) {
      if (error.code === 'EMAIL_NOT_VERIFIED') {
        setServerError(
          t('emailNotVerified'),
        );
        return;
      }
      setServerError(error.message ?? t('signInFailed'));
      return;
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <div className="bg-card rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-center mb-6">{t('signInTitle')}</h2>

      <GoogleSignInButton callbackURL={redirectTo} />

      <div className="flex items-center gap-3 my-6">
        <div className="h-px flex-1 bg-border" />
        <span className="text-muted-foreground text-xs">{t('or')}</span>
        <div className="h-px flex-1 bg-border" />
      </div>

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

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center justify-between">
                  <FormLabel>{t('password')}</FormLabel>
                  <Link
                    href="/zabuly-parol"
                    className="text-muted-foreground text-xs underline underline-offset-4"
                  >
                    {t('forgotPassword')}
                  </Link>
                </div>
                <FormControl>
                  <Input type="password" autoComplete="current-password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {serverError && <p className="text-destructive text-sm">{serverError}</p>}

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {t('signIn')}
          </Button>
        </form>
      </Form>

      <p className="text-muted-foreground text-sm text-center mt-6">
        {t('noAccount')}{' '}
        <Link href="/reyestratsiya" className="text-foreground underline underline-offset-4">
          {t('signUp')}
        </Link>
      </p>
    </div>
  );
}
