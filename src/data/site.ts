export interface SocialItem {
  id: 'linkedin' | 'x' | 'github' | 'email';
  name: string;
  handle: string;
  href: string;
  cta: string;
  description: string;
  badge: string;
  featured?: boolean;
}

export const SITE = {
  name: 'Franklin Flores',
  initials: 'FF',
  role: 'Ciencia, Tecnología e Innovación',
  mottoPrefix: 'El mundo necesita gente',
  mottoHighlight: 'que ame',
  mottoSuffix: 'lo que hace.',
  mottoFull: 'El mundo necesita gente que ame lo que hace.',
  headline: 'Conectando investigación, tecnología estratégica e innovación aplicada.',
  bio: 'Exploro cómo los avances científicos y las tecnologías emergentes se traducen en impacto real para organizaciones, ecosistemas y sociedad. Comparto análisis claros y accionables cada semana.',
  avatarUrl: '/images/avatar.jpg',
  bannerUrl: '/images/hero-banner.jpg',
  location: 'CTI · Estrategia & Divulgación',
  email: 'ffloresvelarde@gmail.com',
  linkedinProfile: 'https://www.linkedin.com/in/franklinfv83/',
  metaTitle: 'Franklin Flores — Ciencia, Tecnología e Innovación',
  metaDescription:
    'Web personal de Franklin Flores. Análisis, ensayos y publicaciones sobre Ciencia, Tecnología e Innovación (CTI).',
  // ID de medición de Google Analytics 4 (ej. 'G-XXXXXXXXXX'). Déjalo vacío para desactivarlo.
  gaMeasurementId: 'G-DSY0LLRZY6' as string,
} as const;

export const SOCIALS: SocialItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: '/in/franklinfv83',
    href: SITE.linkedinProfile,
    cta: 'Seguir en LinkedIn',
    badge: 'Canal principal',
    description:
      'Publicaciones semanales, análisis en profundidad sobre políticas CTI, inteligencia artificial aplicada, liderazgo tecnológico y debate con la comunidad profesional.',
    featured: true,
  },
  {
    id: 'x',
    name: 'X / Twitter',
    handle: '@Franklinfv83',
    href: 'https://x.com/Franklinfv83',
    cta: 'Seguir en X',
    badge: 'Tech · Política · Geek',
    description:
      'La intersección entre tecnología, innovación y política pública con un toque geek: análisis sin filtro, futuro digital y alguna que otra reflexión entre Black Mirror y The Office.',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@ffloresvelarde-hub',
    href: 'https://github.com/ffloresvelarde-hub',
    cta: 'Explorar repositorios',
    badge: 'Código abierto',
    description:
      'Prototipos experimentales, herramientas analíticas, notas técnicas y proyectos de código abierto.',
  },
  {
    id: 'email',
    name: 'Correo electrónico',
    handle: SITE.email,
    href: `mailto:${SITE.email}`,
    cta: 'Escribir mensaje',
    badge: 'Contacto directo',
    description:
      'Invitaciones a conferencias, mesas de trabajo, asesoría en estrategia de innovación, colaboraciones académicas o prensa.',
    featured: true,
  },
];

export const CATEGORIES = ['Todas', 'Ciencia', 'Tecnología', 'Innovación'] as const;
export type PostCategory = Exclude<(typeof CATEGORIES)[number], 'Todas'>;
