import { SectionDivider } from "@/components/layout/SectionDivider";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { Reveal } from "@/components/reusable/Reveal";
import { Card, CheckList, ChipCards, Eyebrow, PillarIntro, Section, SplitHeading, Timeline } from "../blocks";
import { EVERY_MOMENT, GUEST_PHONES, HOW_IT_WORKS, INTEGRATIONS, INTRO } from "./data";
import { GuestForLifeMath } from "./GuestForLifeMath";
import { GuestPhones } from "./GuestPhones";
import { GuestProfilePreview, MessageSchedule } from "./RetainVisuals";

// Pillar 04: keep the guest after the first (OTA) stay
export function RetainPillar() {
  return (
    <>
      <PillarIntro
        index={4}
        reverse
        eyebrow={INTRO.eyebrow}
        title="Meet them on an OTA once. Win every stay after that direct."
        description={INTRO.description}
        features={INTRO.features}
        visual={<GuestProfilePreview />}
      />
      <SectionDivider />

      <Section>
        <SplitHeading
          badge={HOW_IT_WORKS.badge}
          title="The first booking pays commission. The second one shouldn’t."
          description={HOW_IT_WORKS.description}
        />
        <Timeline steps={HOW_IT_WORKS.steps} fixes={HOW_IT_WORKS.fixes} />
      </Section>
      <SectionDivider />

      <Section>
        <SectionHeading badge={EVERY_MOMENT.badge} title={EVERY_MOMENT.title} description={EVERY_MOMENT.description} />
        <Reveal className="mt-12 grid grid-cols-1 items-center gap-8 rounded-4xl bg-[#F7F3EF] p-5 md:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div>
            <Eyebrow>{EVERY_MOMENT.spotlight.label}</Eyebrow>
            <h3 className="mt-3 font-heading text-2xl font-semibold text-[#1E0D01] md:text-3xl">{EVERY_MOMENT.spotlight.title}</h3>
            <CheckList items={EVERY_MOMENT.spotlight.points} className="mt-6" />
          </div>
          <MessageSchedule />
        </Reveal>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {EVERY_MOMENT.cards.map((card, i) => (
            <li key={card.title} className="flex">
              <Card index={i} className="w-full">
                <Eyebrow>{card.label}</Eyebrow>
                <h3 className="mt-3 font-heading text-xl font-semibold">{card.title}</h3>
                <CheckList items={card.points} className="mt-5" />
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <SectionDivider />

      <Section>
        <SectionHeading badge={GUEST_PHONES.badge} title={GUEST_PHONES.title} description={GUEST_PHONES.description} />
        <GuestPhones />
      </Section>
      <SectionDivider />

      <Section>
        <GuestForLifeMath />
      </Section>
      <SectionDivider />

      <Section>
        <SplitHeading badge={INTEGRATIONS.badge} title={INTEGRATIONS.title} description={INTEGRATIONS.description} />
        <div className="mt-10">
          <ChipCards groups={INTEGRATIONS.groups} />
        </div>
      </Section>
    </>
  );
}
