// app/(base)/page.tsx

import Hero from '../../components/home/header/Hero'
import Mission from '../../components/home/mission/Mission';
import Platform from '../../components/home/platform/Platform';
import Pathway from '../../components/home/mission/Pathway';
import Audience from '../../components/home/mission/Audience';
import NameStory from '../../components/home/mission/NameStory';
import Testimonials from '../../components/home/testimonials/Testimonials';
import CTA from '../../components/home/cta/CTA';
import Footer from '../../components/Footer';

// Note: <Goals /> (the five software slides) is no longer on the homepage.
// Its content belongs on the /solutions pages. To bring it back, import
// '../../components/home/goals/Goals' and render it after <Platform />.

export default function Home() {
    return (
        <>
            <Hero />
            <Mission />
            <Platform />
            <Pathway />
            <Audience />
            <NameStory />
            <Testimonials />
            <CTA />
            <Footer />
        </>
    );
}