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
  it: {
    resetPassword: {
      subject: 'Reimposta la password — Sacra Bibbia',
      greeting: (name) => `Ciao ${name},`,
      intro:
        'Abbiamo ricevuto una richiesta di reimpostazione della password del tuo account. Apri il link qui sotto per scegliere una nuova password:',
      outro:
        'Il link è valido per 1 ora. Se non hai fatto questa richiesta, puoi ignorare questo messaggio.',
    },
    verifyEmail: {
      subject: 'Conferma il tuo indirizzo email — Sacra Bibbia',
      greeting: (name) => `Ciao ${name},`,
      intro:
        'Grazie per la registrazione. Conferma il tuo indirizzo email aprendo il link qui sotto:',
      outro:
        'Il link è valido per 1 ora. Se non ti sei registrato su questo sito, puoi ignorare questo messaggio.',
    },
  },
  de: {
    resetPassword: {
      subject: 'Passwort zurücksetzen — Heilige Schrift',
      greeting: (name) => `Guten Tag ${name},`,
      intro:
        'wir haben eine Anfrage erhalten, das Passwort Ihres Kontos zurückzusetzen. Öffnen Sie den folgenden Link, um ein neues Passwort festzulegen:',
      outro:
        'Der Link ist 1 Stunde gültig. Wenn Sie das nicht angefordert haben, können Sie diese E-Mail ignorieren.',
    },
    verifyEmail: {
      subject: 'E-Mail-Adresse bestätigen — Heilige Schrift',
      greeting: (name) => `Guten Tag ${name},`,
      intro:
        'vielen Dank für Ihre Registrierung. Bestätigen Sie Ihre E-Mail-Adresse, indem Sie den folgenden Link öffnen:',
      outro:
        'Der Link ist 1 Stunde gültig. Wenn Sie sich nicht auf dieser Website registriert haben, können Sie diese E-Mail ignorieren.',
    },
  },
  pt: {
    resetPassword: {
      subject: 'Redefina sua senha — Bíblia Sagrada',
      greeting: (name) => `Olá, ${name}!`,
      intro:
        'Recebemos um pedido para redefinir a senha da sua conta. Abra o link abaixo para criar uma nova senha:',
      outro: 'O link é válido por 1 hora. Se você não fez esse pedido, pode ignorar esta mensagem.',
    },
    verifyEmail: {
      subject: 'Confirme seu e-mail — Bíblia Sagrada',
      greeting: (name) => `Olá, ${name}!`,
      intro: 'Obrigado por se cadastrar. Confirme seu e-mail abrindo o link abaixo:',
      outro:
        'O link é válido por 1 hora. Se você não se cadastrou neste site, pode ignorar esta mensagem.',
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
