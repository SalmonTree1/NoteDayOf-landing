import { Hero } from "./components/Hero";
import { FeaturesFolder, FinalCta, HowItWorks, Manifesto, ScreenSwap } from "./components/Sections";
import { Shell } from "./components/Shell";

export function App() {
  return (
    <Shell>
      <Hero />
      <HowItWorks />
      <FeaturesFolder />
      <Manifesto />
      <ScreenSwap />
      <FinalCta />
    </Shell>
  );
}
