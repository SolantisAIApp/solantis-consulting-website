import type { Metadata } from 'next';
import '@/app/globals.css';
import {
  Space_Grotesk as displayFont,
  Open_Sans as bodyFont,
} from 'next/font/google';
import { RootLayout } from '@/ui/Layout/root-layout';
import NavigationBar from '@/components/Header/dropdown-menu';
import Footer from '@/components/Footer/footer';
import dynamic from 'next/dynamic';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GoogleTagManager } from '@next/third-parties/google';
import { WebVitals } from '@/components/analytics/web-vitals';

const ThemeProvider = dynamic(
  () => import('@/components/ThemeProvider/theme-provider'),
  { ssr: false },
);

// this will be shown on Google!
const siteTitle = 'Alex Hepburn | AI & Data Engineer';
const siteDescription =
  'I build production AI agents on enterprise data: LangGraph multi-agent systems plus the data engineering that gives them clean, reliable context.';

export const metadata: Metadata = {
  metadataBase: new URL('https://alexhepburn.dev'),
  title: {
    default: siteTitle,
    template: '%s | Alex Hepburn',
  },
  description: siteDescription,
  generator: 'Next.js',
  applicationName: 'Alex Hepburn',
  keywords: [
    'AI Engineer',
    'Data Engineer',
    'AI Agent Development',
    'Production AI Agents',
    'Multi-Agent Systems',
    'LangGraph',
    'LangChain',
    'LangSmith',
    'RAG',
    'LLM',
    'Data Engineering',
    'Context Engineering',
    'PySpark',
    'Microsoft Fabric',
    'Azure',
    'Azure AI Foundry',
    'Python',
    'Contract AI Engineer',
    'Freelance Data Engineer',
  ],
  authors: [{ name: 'Alex Hepburn', url: 'https://alexhepburn.dev' }],
  creator: 'Alex Hepburn',
  publisher: 'Alex Hepburn',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Alex Hepburn',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/logo-blue.png',
        width: 1024,
        height: 1024,
        alt: 'Alex Hepburn logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
    images: ['/logo-blue.png'],
  },
  verification: { google: 'Kl1n8I2btHpdH8iBHrYhb8497J_1kfnWMgVNGOs4Jyc' },
};

const spaceGrotesk = displayFont({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const openSans = bodyFont({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-open-sans',
});

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang='en' className={`${spaceGrotesk.variable} ${openSans.variable}`}>
      <GoogleTagManager gtmId='GTM-KLTDTBZ8' />
      <body className='bg-[var(--color-background)]'>
        <ThemeProvider>
          <RootLayout header={<NavigationBar />} footer={<Footer />}>
            {children}
          </RootLayout>
        </ThemeProvider>
        <SpeedInsights />
        <WebVitals />
      </body>
    </html>
  );
};

export default Layout;
