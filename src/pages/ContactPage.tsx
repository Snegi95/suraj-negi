import PageHero from '@/components/PageHero';
import Contact from '@/components/Contact';
import { usePageMeta } from '@/lib/usePageMeta';

export default function ContactPage() {
  usePageMeta(
    'Contact Suraj Negi | Web Development & Digital Marketing',
    'Get in touch with Suraj Negi for website development, custom web apps, SEO, and digital marketing projects.',
    '/contact'
  );

  return (
    <div className="bg-gradient-to-b from-brand-50/30 via-[#f8fafc] to-white">
      <PageHero
        eyebrow="Contact Us"
        title="Start a Conversation"
        subtitle="Share your goals, timeline, and project details to discuss a practical web or digital marketing plan."
      />
      <div className="relative">
        <Contact showLeftInfo />
      </div>
    </div>
  );
}