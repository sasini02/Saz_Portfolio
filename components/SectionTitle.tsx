import Reveal from "./Reveal";

export default function SectionTitle({ children }: { children: string }) {
  return (
    <Reveal as="h2" className="section-title">
      <span>/</span> {children}
    </Reveal>
  );
}
