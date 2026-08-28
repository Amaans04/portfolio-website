import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";

const SkillsSection = () => {
  return (
    <SectionWrapper
      id="skills"
      className="w-full h-[120vh] md:h-[150dvh] pointer-events-none px-4 sm:px-6"
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc={
          <>
            <span className="md:hidden">(hint: tap a key)</span>
            <span className="hidden md:inline">(hint: press a key)</span>
          </>
        }
        className="mb-24 md:mb-96"
      />
    </SectionWrapper>
  );
};

export default SkillsSection;
