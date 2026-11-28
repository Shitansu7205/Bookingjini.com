import { Fragment } from "react";

import { SectionDivider } from "@/components/layout/SectionDivider";
import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { Card, Chip, Eyebrow, LabelCards, NumberChip, NumberedCards, PillarIntro, Section } from "../blocks";
import { CONVERTS, DEAL, INTRO, JOURNEY, MORE_WAYS, NEXT_STEPS, PAYMENTS, RESULTS, WHY_DIRECT, LOOKERS } from "./data";
import { CommissionExample, DealCard, LookersGrid, PricePreview, ResultCards } from "./visuals";

// Pillar 01: every section of Sell direct, in page order
export function SellDirectPillar() {
  const sections = [
    <PillarIntro
      key="intro"
      index={1}
      eyebrow={INTRO.eyebrow}
      title={
        <>
          Your website. Your guests.
          <br />
          Zero commission.
        </>
      }
      description={INTRO.description}
      features={INTRO.features}
      visual={<PricePreview />}
    />,

    <Section key="lookers">
      <SectionHeading badge={LOOKERS.badge} title={LOOKERS.title} description={LOOKERS.description} />
      <LookersGrid />
    </Section>,

    <Section key="journey">
      <SectionHeading badge={JOURNEY.badge} title={JOURNEY.title} description={JOURNEY.description} />
      <div className="mt-12">
        <NumberedCards items={JOURNEY.moments} cols={5} highlight={JOURNEY.highlight} />
      </div>
      <div className="mt-4">
        <LabelCards items={JOURNEY.mustHaves} cols={2} />
      </div>
    </Section>,

    <Section key="converts">
      <SectionHeading badge={CONVERTS.badge} title={CONVERTS.title} description={CONVERTS.description} />
      <div className="mt-12">
        <NumberedCards items={CONVERTS.items} cols={3} highlight={2} />
      </div>
    </Section>,

    <Section key="deal">
      <SectionHeading badge={DEAL.badge} title={DEAL.title} description={DEAL.description} />
      <div className="mt-12 grid grid-cols-1 items-center gap-4 lg:grid-cols-[3fr_2fr]">
        <ol className="flex flex-col gap-4">
          {DEAL.points.map((point, i) => (
            <Reveal as="li" key={point.title} index={i} className="flex items-start gap-4 rounded-3xl bg-white p-5 shadow-[0_4px_24px_rgba(30,13,1,0.05)]">
              <NumberChip n={String(i + 1)} />
              <div>
                <h3 className="font-heading text-lg font-semibold text-[#1E0D01]">{point.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#1E0D01]/60">{point.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal from="right">
          <DealCard />
        </Reveal>
      </div>
    </Section>,

    <Section key="more-ways">
      <SectionHeading badge={MORE_WAYS.badge} title={MORE_WAYS.title} description={MORE_WAYS.description} />
      <div className="mt-12">
        <LabelCards items={MORE_WAYS.items} />
      </div>
    </Section>,

    <Section key="payments">
      <SectionHeading badge={PAYMENTS.badge} title={PAYMENTS.title} description={PAYMENTS.description} />
      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card>
          <h3 className="font-heading text-xl font-semibold md:text-2xl">{PAYMENTS.methods.title}</h3>
          <p className="mt-2 text-sm text-[#1E0D01]/60">{PAYMENTS.methods.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {PAYMENTS.methods.chips.map((chip) => (
              <Chip key={chip}>{chip}</Chip>
            ))}
          </div>
        </Card>
        <Card dark index={1}>
          <Eyebrow>{PAYMENTS.gateway.label}</Eyebrow>
          <h3 className="mt-3 font-heading text-xl font-semibold md:text-2xl">{PAYMENTS.gateway.title}</h3>
          <p className="mt-2 text-sm text-white/60">{PAYMENTS.gateway.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {PAYMENTS.gateway.chips.map((chip) => (
              <Chip key={chip} dark>
                {chip}
              </Chip>
            ))}
          </div>
        </Card>
      </div>
    </Section>,

    <Section key="next-steps">
      <SectionHeading badge={NEXT_STEPS.badge} title={NEXT_STEPS.title} description={NEXT_STEPS.description} />
      <div className="mt-12">
        <NumberedCards items={NEXT_STEPS.items} cols={2} />
      </div>
    </Section>,

    <Section key="why-direct">
      <SectionHeading badge={WHY_DIRECT.badge} title={WHY_DIRECT.title} description={WHY_DIRECT.description} />
      <CommissionExample />
    </Section>,

    <Section key="results">
      <SectionHeading badge={RESULTS.badge} title={RESULTS.title} />
      <ResultCards />
    </Section>,
  ];

  return (
    <>
      {sections.map((section, i) => (
        <Fragment key={section.key}>
          {i > 0 && <SectionDivider />}
          {section}
        </Fragment>
      ))}
    </>
  );
}
