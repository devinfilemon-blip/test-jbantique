import SiteContainer from "./SiteContainer";

export default function ShopLayout({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="banknote-section-bg min-h-[50vh]">
      <SiteContainer className="py-6">
        <div className="mb-5 max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
          {description && <p className="text-white/70 mt-2">{description}</p>}
        </div>
        <div className="max-w-4xl about-prose bg-black/50 border border-white/10 rounded-xl p-4 sm:p-6 md:p-8 backdrop-blur-sm">
          {children}
        </div>
      </SiteContainer>
    </div>
  );
}
