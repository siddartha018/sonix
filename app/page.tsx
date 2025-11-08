import { Compatibility } from "./components/Compatibility";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { GlobalReach } from "./components/GlobalReach";
import { Hero } from "./components/Hero";
import { DialogConnects } from "./components/DialogConnects";
import { Navbar } from "./components/Navbar";
import { DualShowcase } from "./components/DualShowcase";
import Opportunity from "./components/Opportunity";
import { Pricing } from "./components/Pricing";
import { Stats } from "./components/Stats";
import VoiceFeatures from "./components/VoiceFeatures"
import { Testimonials } from "./components/Testimonials";
import Narration from "./components/Narration";
import { ScrollFadeIn } from "./components/ScrollFadeIn";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f6f8] font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
       
        <ScrollFadeIn>
          <Stats />
        </ScrollFadeIn>
       
        <ScrollFadeIn delay={100}>
          <Narration />
        </ScrollFadeIn>
   
        <ScrollFadeIn delay={200}>
          <VoiceFeatures />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={100}>
          <GlobalReach />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={200}>
          <DialogConnects />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={100}>
          <DualShowcase />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={200}>
          <Testimonials />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={100}>
          <Compatibility />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={200}>
          <Pricing />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={100}>
          <FAQ />
        </ScrollFadeIn>
        
        <ScrollFadeIn delay={200}>
          <Opportunity />
        </ScrollFadeIn>
      </main>
      <ScrollFadeIn delay={100}>
        <Footer />
      </ScrollFadeIn>
    </div>
  );
}
