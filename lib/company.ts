export const COMPANY = {
  name: "JB Antique",
  shortName: "JB Antique",
  website: "jbantique.com",
  email: "jbantique.india@gmail.com",
  phone: "+91 7083968018",
  phoneDisplay: "7083968018",
  phoneRaw: "917083968018",
  effectiveDate: "01/01/2026",
  foundedYear: 2018,
  address: {
    line1: "21/1945 Jawahar Nagar",
    line2: "Beside National Highschool, Jawahar Nagar",
    city: "Ichalkaranji",
    district: "Kolhapur",
    state: "Maharashtra",
    pincode: "416115",
    country: "India",
  },
  mapUrl: "https://maps.app.goo.gl/3X9Pp6fpaXzDCPXH8",
  social: {
    instagram: "https://www.instagram.com/jb.antique/",
    whatsappChannel: "https://whatsapp.com/channel/0029VbBFGZbJuyAETf7hqx2D",
    whatsappCommunity: "https://chat.whatsapp.com/IMftINIKdbs1ypLMWY3YoC",
    facebook: "https://www.facebook.com/jb.antiqueindia/",
    youtube: "https://www.youtube.com/@JB_antique",
  },
  payment: {
    upiId: "jbantique@oksbi",
    accountHolder: "JB Antique Collection",
    bankName: "State Bank Of India",
    bankBranch: "Ichalkaranji, Maharashtra",
    accountNumber: "",
    ifsc: "",
  },
  shipping: {
    flatRate: 65,
    freeAbove: 3000,
    label: "Shipping Price (All Over India)",
  },
} as const;

export function getCompanyAddress(): string {
  const { line1, line2, city, pincode, district, state, country } = COMPANY.address;
  return `${line1}, ${line2}, ${city} - ${pincode}, Dist ${district}, ${state}, ${country}`;
}

export function getCompanyAddressShort(): string {
  const { line1, city, district, state, country } = COMPANY.address;
  return `${line1}, ${city}, ${district}, ${state}, ${country}`;
}

export function getMapEmbedUrl(): string {
  const query = encodeURIComponent(`${COMPANY.name}, ${getCompanyAddress()}`);
  return `https://www.google.com/maps?q=${query}&hl=en&z=16&output=embed`;
}
