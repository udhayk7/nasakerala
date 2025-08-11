'use client';

import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import SponsorCarouselSection from '@/components/SponsorCarouselSection';
import AboutSection from '@/components/AboutSection';
import ThemesSection from '@/components/ThemesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import LocationSection from '@/components/LocationSection';
import ScheduleSection from '@/components/ScheduleSection';
import UpcomingEventsSection from '@/components/UpcomingEventsSection';
import HostedBySection from '@/components/HostedBySection';
import PreviousEventsSection from '@/components/PreviousEventsSection';
import CallToActionSection from '@/components/CallToActionSection';
import FooterSection from '@/components/FooterSection';
import WhatsAppButton from '@/components/WhatsAppButton';

// Main WhatsApp community link
const WHATSAPP_COMMUNITY_LINK = "https://chat.whatsapp.com/your-community-link";

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <SponsorCarouselSection />
      <section id="about">
        <AboutSection />
      </section>
      <section id="themes">
        <ThemesSection />
      </section>
      <section id="how-it-works">
        <HowItWorksSection />
      </section>
      <section id="locations">
        <LocationSection />
      </section>
      <section id="schedule">
        <ScheduleSection />
      </section>
      <section id="previous-events">
        <PreviousEventsSection />
      </section>
      <section id="upcoming-events">
        <UpcomingEventsSection />
      </section>
      <section id="hosted-by">
        <HostedBySection />
      </section>
      <CallToActionSection />
      <FooterSection />
      <WhatsAppButton 
        groupLink={WHATSAPP_COMMUNITY_LINK} 
        message="Join our NASA Space Apps Kerala community!" 
      />
    </main>
  );
}