// Front-end friendly redirect configuration.
// This file documents legacy URLs that should redirect to current routes.
// Actual redirects must be implemented at the hosting/server (e.g. Nginx, Vercel, Netlify).

export type RedirectRule = {
  from: string;
  to: string;
  note?: string;
};

export const redirects: RedirectRule[] = [
  {
    from: "/netherlands/business-registration",
    to: "/netherlands-branch",
    note: "Legacy NL business registration URL to the new Netherlands branch configuration page.",
  },
  {
    from: "/netherlands/business-registration-2",
    to: "/netherlands-branch",
    note: "Alternate NL registration variant to the main Netherlands branch page.",
  },
  {
    from: "/netherlands/tax",
    to: "/services/tax-filing",
    note: "General Netherlands tax page to tax filing service.",
  },
  {
    from: "/services/netherlands",
    to: "/market-entry",
    note: "Legacy Netherlands services overview to EU market entry configurator.",
  },
  {
    from: "/countries",
    to: "/market-entry",
    note: "Legacy countries overview URL to the market entry configurator where users pick their EU country.",
  },
  {
    from: "/virtual-office",
    to: "/virtual-office-product",
    note: "Old virtual office landing to new product page.",
  },
  {
    from: "/european-business-registration",
    to: "/market-entry",
    note: "Generic European registration URL to multi-country market entry configurator.",
  },
  {
    from: "/banking",
    to: "/post/best-bank-options-in-netherlands",
    note: "Legacy banking landing routed to a high-intent banking guide. Consider replacing with a dedicated banking service page later.",
  },
  // Example blog legacy pattern – adjust as needed based on Search Console
  {
    from: "/blog/can-i-open-a-bank-account-in-germany-as-a-non-resident",
    to: "/post/can-i-open-a-bank-account-in-germany-as-a-non-resident",
  },
  {
    from: "/blog/dutch-tax-id-numbers-for-individuals",
    to: "/post/dutch-tax-id-numbers-for-individuals",
  },
];


