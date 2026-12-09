// All interface text, in English and French.
// Book content lives in src/content/ as Markdown.

export const languages = { en: 'English', fr: 'Français' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const site = {
  name: 'François Domain',
  url: 'https://francoisdomain.com',
  // FormSubmit (formsubmit.co), addressed by its random alias so that the real
  // email address never appears on the site. Never put the address itself here.
  contactEndpoint: 'https://formsubmit.co/89098fa0c7db9a1b104f10995059551a',
  authorProfile: {
    us: 'https://www.amazon.com/stores/author/B00AWHVO4C',
    uk: 'https://www.amazon.co.uk/stores/author/B00AWHVO4C',
    fr: 'https://www.amazon.fr/stores/author/B00AWHVO4C',
  },
};

export const ui = {
  en: {
    'meta.title': 'François Domain - Author',
    'meta.description':
      'Discover the works of François Domain - contemporary fiction author exploring human connection through compelling storytelling.',

    'hero.title': 'Blurring the lines\nthat define us.',
    'hero.subtitle':
      'The lies we choose to believe, the confessions we silence.\nAnd in that fragile in-between, the shadow of who we are.',

    'nav.home': 'Home',
    'nav.about': 'The Author',
    'nav.books': 'Novels',
    'nav.contact': 'Contact',
    'nav.language': 'Location',
    'nav.viewAllBooks': 'All Books',
    'nav.menu': 'Menu',

    'sections.featuredBooks': 'Featured Books',
    'sections.aboutTitle': 'About the Author',
    'sections.aboutText':
      'Raw and visceral, Domain’s body of work navigates the two-way mirrors through which we shape ourselves and the intangible borders where we seek refuge. He explores ambiguous connections, challenges identity, certainties, and illusions—ultimately confronting the most complex human relationship of all: the one with oneself.',
    'sections.contactTitle': 'Get in Touch',
    'sections.contactText':
      'For literary representation, rights and translations, press, events, or simply to share your thoughts on the books, send a message below.',

    'buttons.learnMore': 'Learn More',

    'footer.books': 'Books',
    'footer.quickLinks': 'Quick Links',
    'footer.legal': 'Legal',
    'footer.privacyPolicy': 'Privacy Policy',
    'footer.cookieSettings': 'Cookie settings',
    'footer.allRightsReserved': 'All rights reserved.',

    'about.pageTitle': 'About the Author',
    'about.metaDescription':
      'Franco-British author based in London, writing about identity, self-discovery and the façades we build to protect ourselves.',
    'about.intro':
      'François Domain is a Franco-British author based in London, whose work explores identity, self-discovery, and the tangled emotions and desires that come with it. He pulls at the seams of the façades we build to protect our sense of self—the very same walls that keep us from touching the intangible.',
    'about.mainText':
      'His writing is raw, defiant, and razor-sharp, shattering literary conventions to deliver stories laced with self-mockery, unease, and a brand of humor that cuts as much as it amuses.',
    'about.comingTitle': 'Coming up',
    'about.coming':
      'Close Enough and Above the Waterline, the English editions of Presque Vrai and La Glissade, are available now. François Domain is currently working on his next novel, a thriller that promises to reinvent the genre.',

    'books.pageTitle': 'Books',
    'books.metaDescription':
      "Explore François Domain's collection of contemporary fiction books, delving into the complexities of human relationships and psychological intrigue.",
    'books.summary': 'Summary',
    'books.prologue': 'Prologue',
    'books.pages': 'pages',
    'books.praise': 'Praise',
    'books.leaveReview': 'Read it? Leave a review on Amazon',
    'books.coverOf': 'Cover of',


    'contact.title': 'Get in Touch',
    'contact.metaDescription':
      'Get in touch with François Domain for speaking engagements, book signings, or to share your thoughts about his books.',
    'contact.subtitle':
      'For literary representation, rights and translations, press, events, or simply to share your thoughts on the books, send a message below.',
    'contact.nameLabel': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.emailLabel': 'Email',
    'contact.emailPlaceholder': 'your@email.com',
    'contact.messageLabel': 'Message',
    'contact.messagePlaceholder': 'Your message...',
    'contact.sendButton': 'Send Message',
    'contact.sendingButton': 'Sending...',
    'contact.successMessage': "Thank you for your message. I'll get back to you soon.",
    'contact.topicLabel': 'About',
    'contact.topic.representation': 'Literary representation',
    'contact.topic.rights': 'Rights and translations',
    'contact.topic.press': 'Press, events and signings',
    'contact.topic.reader': 'A reader’s message',
    'contact.topic.other': 'Something else',
    'contact.privacyNote': 'Your message is sent to me by email and only used to reply to you. See the',
    'contact.emailSubject': 'francoisdomain.com:',
    'contact.autoreply':
      'Thank you for your message. I read everything that comes in and will get back to you as soon as I can.\n\nFrançois Domain\nfrancoisdomain.com',
    'contact.errorMessage':
      'Sorry, there was a problem sending your message. Please try again later.',

    'notFound.title': 'Oops! Page not found',
    'notFound.text':
      'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.',
    'notFound.home': 'Return to Home',

    'locale.us': 'English (US)',
    'locale.uk': 'English (UK)',
    'locale.fr': 'Français',
  },
  fr: {
    'meta.title': 'François Domain - Auteur',
    'meta.description':
      'Découvrez les romans de François Domain, auteur de fiction contemporaine qui explore l’identité et les relations humaines.',

    'hero.title': 'Redessiner ces lignes qui nous définissent.',
    'hero.subtitle':
      "Des mensonges que l'on se plait à se faire croire,\ndes aveux que l'on écarte sans y penser.\nEt, dans l'interstice, l'ombre de soi.",

    'nav.home': 'Accueil',
    'nav.about': "L'Auteur",
    'nav.books': 'Romans',
    'nav.contact': 'Contact',
    'nav.language': 'Localisation',
    'nav.viewAllBooks': 'Tous les livres',
    'nav.menu': 'Menu',

    'sections.featuredBooks': 'En vedette',
    'sections.aboutTitle': "L'auteur",
    'sections.aboutText':
      "Dans des textes à fleur de peau, Domain ausculte et navigue ces miroirs sans tain à travers lesquels on se construit, ces frontières hypothétiques où l'on s'abrite. Sans filtre et sans concession, les romans de François Domain traquent l'ambiguité, questionnent l'identité, dissèquent les relations humaines — en particulier celle de l'homme face à lui-même.",
    'sections.contactTitle': 'Contacter François Domain',
    'sections.contactText':
      'Représentation littéraire, droits et traductions, presse, événements, ou simplement un mot sur les livres : écrivez-moi ci-dessous.',

    'buttons.learnMore': 'En savoir plus',

    'footer.books': 'Livres',
    'footer.quickLinks': 'Liens Rapides',
    'footer.legal': 'Mentions Légales',
    'footer.privacyPolicy': 'Politique de Confidentialité',
    'footer.cookieSettings': 'Paramètres des cookies',
    'footer.allRightsReserved': 'Tous droits réservés.',

    'about.pageTitle': "L'Auteur",
    'about.metaDescription':
      'Auteur franco-britannique basé à Londres, François Domain écrit sur l’identité, la quête de soi et les façades que l’on construit pour se protéger.',
    'about.intro':
      'François Domain est un auteur franco-britannique basé à Londres, dont le travail s’articule autour de l’identité, de la quête de soi, de l’ambiguïté sentimentale et de la sexualité qui en découle. Il interroge et ébranle les remparts derrière lesquels on protège une image de soi, ceux-là mêmes qui nous empêchent d’effleurer l’invisible.',
    'about.mainText':
      'Son style brutal, insolent, à vif, défie les conventions littéraires pour offrir des récits empreints d’autodérision, de désarroi et d’un humour qui fait grincer les dents autant que les âmes.',
    'about.comingTitle': 'À paraître',
    'about.coming':
      'Les éditions anglaises de Presque Vrai et La Glissade, Close Enough et Above the Waterline, sont désormais disponibles. François Domain travaille actuellement à son prochain roman, un thriller qui promet de réinventer le genre.',

    'books.pageTitle': 'Romans',
    'books.metaDescription':
      'Découvrez les romans de François Domain : fiction contemporaine, amitiés ambiguës et combats intérieurs.',
    'books.summary': 'Résumé',
    'books.prologue': 'Prologue',
    'books.pages': 'pages',
    'books.praise': 'Ils en parlent',
    'books.leaveReview': 'Vous l’avez lu ? Laissez un avis sur Amazon',
    'books.coverOf': 'Couverture de',


    'contact.title': 'Contacter François Domain',
    'contact.metaDescription':
      'Contacter François Domain : représentation littéraire, droits et traductions, presse, rencontres et dédicaces, ou un mot de lecteur.',
    'contact.subtitle':
      'Représentation littéraire, droits et traductions, presse, événements, ou simplement un mot sur les livres : écrivez-moi ci-dessous.',
    'contact.nameLabel': 'Nom',
    'contact.namePlaceholder': 'Votre nom',
    'contact.emailLabel': 'Email',
    'contact.emailPlaceholder': 'votre@email.com',
    'contact.messageLabel': 'Message',
    'contact.messagePlaceholder': 'Votre message...',
    'contact.sendButton': 'Envoyer',
    'contact.sendingButton': 'Envoi en cours...',
    'contact.successMessage': 'Merci pour votre message. Je vous réponds au plus vite.',
    'contact.topicLabel': 'Objet',
    'contact.topic.representation': 'Représentation littéraire',
    'contact.topic.rights': 'Droits et traductions',
    'contact.topic.press': 'Presse, rencontres et dédicaces',
    'contact.topic.reader': 'Un mot de lecteur',
    'contact.topic.other': 'Autre',
    'contact.privacyNote': 'Votre message m’est transmis par email et ne sert qu’à vous répondre. Voir la',
    'contact.emailSubject': 'francoisdomain.com :',
    'contact.autoreply':
      'Merci pour votre message. Je lis tout ce que je reçois et vous répondrai dès que possible.\n\nFrançois Domain\nfrancoisdomain.com',
    'contact.errorMessage':
      "Désolé, il y a eu un problème lors de l'envoi de votre message. Veuillez réessayer plus tard.",

    'notFound.title': 'Page introuvable',
    'notFound.text':
      "La page que vous cherchez n'existe pas ou a été déplacée.",
    'notFound.home': "Retour à l'accueil",

    'locale.us': 'English (US)',
    'locale.uk': 'English (UK)',
    'locale.fr': 'Français',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Path for a page in a given language, with the trailing slash GitHub Pages serves:
 *  localizePath('/books', 'fr') -> '/fr/books/' */
export function localizePath(path: string, lang: Lang): string {
  let clean = path.startsWith('/') ? path : `/${path}`;
  if (!clean.endsWith('/')) clean += '/';
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}

/** Strip the language prefix from a URL path: '/fr/books' -> '/books' */
export function unlocalizePath(path: string): string {
  return path.replace(/^\/fr(?=\/|$)/, '') || '/';
}

export function getLangFromUrl(url: URL): Lang {
  return url.pathname === '/fr' || url.pathname.startsWith('/fr/') ? 'fr' : 'en';
}
