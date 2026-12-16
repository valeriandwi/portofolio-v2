/** The one heading style: a small left-aligned "(01) Work" label. */
export default function SectionLabel({ n, children }: { n: number; children: string }) {
  return (
    <h2 className="sec">
      ( {String(n).padStart(2, "0")} ) {children}
    </h2>
  );
}
