import { encode } from 'html-entities';
import { defaultLocale, locales, type Locale } from '@/i18n/config';
import { LOCALE_HEADER } from '@/lib/constants';

interface EmailTemplate {
  subject: string;
  greeting: (name: string) => string;
  intro: string;
  outro: string;
}

type EmailKind = 'resetPassword' | 'verifyEmail';

const templates: Record<Locale, Record<EmailKind, EmailTemplate>> = {
  uk: {
    resetPassword: {
      subject: 'Відновлення пароля — Святе Письмо',
      greeting: (name) => `Привіт, ${name}!`,
      intro:
        'Ми отримали запит на скидання пароля для вашого акаунту. Перейдіть за посиланням нижче, щоб встановити новий пароль:',
      outro:
        'Посилання дійсне протягом 1 години. Якщо ви не робили цей запит, просто проігноруйте цей лист.',
    },
    verifyEmail: {
      subject: 'Підтвердіть електронну пошту — Святе Письмо',
      greeting: (name) => `Привіт, ${name}!`,
      intro:
        'Дякуємо за реєстрацію. Підтвердіть свою електронну пошту, перейшовши за посиланням нижче:',
      outro:
        'Посилання дійсне протягом 1 години. Якщо ви не реєструвалися на цьому сайті, просто проігноруйте цей лист.',
    },
  },
  en: {
    resetPassword: {
      subject: 'Reset your password — Holy Bible',
      greeting: (name) => `Hello ${name},`,
      intro:
        'We received a request to reset the password for your account. Follow the link below to set a new password:',
      outro:
        'The link is valid for 1 hour. If you didn’t make this request, you can ignore this email.',
    },
    verifyEmail: {
      subject: 'Confirm your email address — Holy Bible',
      greeting: (name) => `Hello ${name},`,
      intro: 'Thank you for signing up. Confirm your email address by following the link below:',
      outro:
        'The link is valid for 1 hour. If you didn’t sign up on this site, you can ignore this email.',
    },
  },
  es: {
    resetPassword: {
      subject: 'Restablezca su contraseña — Sagrada Biblia',
      greeting: (name) => `Hola, ${name}:`,
      intro:
        'Hemos recibido una solicitud para restablecer la contraseña de su cuenta. Abra el siguiente enlace para crear una nueva contraseña:',
      outro:
        'El enlace es válido durante 1 hora. Si no ha hecho esta solicitud, puede ignorar este mensaje.',
    },
    verifyEmail: {
      subject: 'Confirme su correo electrónico — Sagrada Biblia',
      greeting: (name) => `Hola, ${name}:`,
      intro:
        'Gracias por crear una cuenta. Confirme su correo electrónico abriendo el siguiente enlace:',
      outro:
        'El enlace es válido durante 1 hora. Si no ha creado una cuenta en este sitio, puede ignorar este mensaje.',
    },
  },
  fr: {
    resetPassword: {
      subject: 'Réinitialisez votre mot de passe — Sainte Bible',
      greeting: (name) => `Bonjour ${name},`,
      intro:
        'Nous avons reçu une demande de réinitialisation du mot de passe de votre compte. Ouvrez le lien ci-dessous pour choisir un nouveau mot de passe :',
      outro:
        'Le lien est valable pendant 1 heure. Si vous n’avez pas fait cette demande, vous pouvez ignorer ce message.',
    },
    verifyEmail: {
      subject: 'Confirmez votre adresse e-mail — Sainte Bible',
      greeting: (name) => `Bonjour ${name},`,
      intro:
        'Merci pour votre inscription. Confirmez votre adresse e-mail en ouvrant le lien ci-dessous :',
      outro:
        'Le lien est valable pendant 1 heure. Si vous ne vous êtes pas inscrit sur ce site, vous pouvez ignorer ce message.',
    },
  },
};

function getRequestLocale(request?: Request): Locale {
  const value = request?.headers.get(LOCALE_HEADER);
  return locales.find((locale) => locale === value) ?? defaultLocale;
}

// After confirming, land on the home page in the user's language instead of the default one.
function localizeCallback(url: string, locale: Locale): string {
  const link = new URL(url);
  if (locale !== defaultLocale && link.searchParams.get('callbackURL') === '/') {
    link.searchParams.set('callbackURL', `/${locale}`);
  }
  return link.toString();
}

export function renderAuthEmail(
  kind: EmailKind,
  { name, url, request }: { name: string; url: string; request?: Request },
): { subject: string; html: string } {
  const locale = getRequestLocale(request);
  const { subject, greeting, intro, outro } = templates[locale][kind];
  const href = encode(localizeCallback(url, locale));

  return {
    subject,
    html: `
      <p>${encode(greeting(name))}</p>
      <p>${intro}</p>
      <p><a href="${href}">${href}</a></p>
      <p>${outro}</p>
    `,
  };
}
