import { COMPANY, getCompanyAddressShort } from "@/lib/company";

export default function PolicyMeta() {
  return (
    <div className="about-meta mb-5 pb-4 border-b border-white/10 text-sm text-white/70 space-y-1">
      <p>
        <span className="text-white/50">Effective Date:</span> {COMPANY.effectiveDate}
      </p>
      <p>
        <span className="text-white/50">Company:</span> {COMPANY.name}
      </p>
      <p>
        <span className="text-white/50">Address:</span> {getCompanyAddressShort()}
      </p>
      <p>
        <span className="text-white/50">Email:</span>{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
      <p>
        <span className="text-white/50">Phone:</span>{" "}
        <a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a>
      </p>
    </div>
  );
}
