import { COMPANY, getCompanyAddress } from "@/lib/company";
import CompanyMap from "./CompanyMap";

export default function CompanyContact({ showSocial = true }: { showSocial?: boolean }) {
  return (
    <div className="company-contact">
      <p className="font-semibold text-white mb-2">{COMPANY.name}</p>
      <p>{getCompanyAddress()}</p>
      <p className="mt-2">
        Email:{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
      </p>
      <p>
        Phone:{" "}
        <a href={`tel:${COMPANY.phoneRaw}`}>{COMPANY.phone}</a>
      </p>
      <p className="mt-2">
        <a href={COMPANY.mapUrl} target="_blank" rel="noopener noreferrer">
          Open in Google Maps
        </a>
      </p>

      <CompanyMap className="mt-5" />

      {showSocial && (
        <ul className="company-social mt-4 space-y-1">
          <li>
            <a href={COMPANY.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
          <li>
            <a href={COMPANY.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <a href={COMPANY.social.youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
          </li>
          <li>
            <a href={COMPANY.social.whatsappChannel} target="_blank" rel="noopener noreferrer">
              WhatsApp Channel
            </a>
          </li>
          <li>
            <a href={COMPANY.social.whatsappCommunity} target="_blank" rel="noopener noreferrer">
              WhatsApp Community
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
