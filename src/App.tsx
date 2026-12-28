import { Hero } from "./components/Hero";
import { FinalCta, HowItWorks, Manifesto, Showcase } from "./components/Sections";
import { Shell } from "./components/Shell";

export function App() {
  return (
    <Shell>
      <Hero />
      <HowItWorks />
      <Manifesto />
      <Showcase />
      <FinalCta />
    </Shell>
  );
}
