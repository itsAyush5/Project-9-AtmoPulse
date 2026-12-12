// Verified/allowed email domains for authentication
// Only users with emails from these domains can sign up and log in
// Configure this list based on your organization's needs

export const VERIFIED_DOMAINS: string[] = [
  // Add YOUR domain(s) here — emails from any other domain are rejected
  // at sign-up and sign-in (ENFORCE_DOMAIN_VERIFICATION below).
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "proton.me",
  "company.com",
  "university.edu",
];

// Helper function to check if a domain is verified
export function isVerifiedDomain(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return false;
  return VERIFIED_DOMAINS.includes(domain);
}

// Helper to get the domain from an email
export function getEmailDomain(email: string): string | null {
  return email.split("@")[1]?.toLowerCase() || null;
}

// Configuration for whether to enforce domain verification
// Set to false to allow all domains (for development/testing)
export const ENFORCE_DOMAIN_VERIFICATION = true;