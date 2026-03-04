import Head from 'next/head';
import Carousel from '../components/Carousel';
import HomeAboutSection from '../components/HomeAboutSection';
import HomeCertificatesSection from '../components/HomeCertificatesSection';
import HomeServicesSection from '../components/HomeServicesSection';
import dynamic from 'next/dynamic';
const HomeWhyChooseUsSection = dynamic(() => import('../components/HomeWhyChooseUsSection'), { ssr: false });
import ClientLogoSlider from '../components/ClientLogoSlider';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-white">
      <Head>
        <title>Interlink London | Industrial Automation Excellence</title>
        <meta name="description" content="Interlink London provides state-of-the-art industrial automation and control solutions." />
      </Head>
      <div className="w-full">
        <Carousel />
      </div>
      <HomeAboutSection />
      {/* <HomeCertificatesSection /> */}
      <HomeServicesSection />
      <HomeWhyChooseUsSection />
      {/* <ClientLogoSlider /> */}
      {/* ...other home page content can go here... */}
    </div>
  );
}
