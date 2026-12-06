import Reveal from "./Reveal";

export default function SectionHead({ eyebrow, title }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-brick">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">{title}</h2>
    </Reveal>
  );
}