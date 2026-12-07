/**
 * Permanent, standardized WhatsApp message module for all lead, enquiry,
 * campaign, and CRM follow-ups across BNC ELEVATE.
 */

export const buildLeadWhatsAppMessage = (name?: string): string => {
  const cleanName = (name || '').trim() || 'Candidate';
  return `Hello ${cleanName}, thank you for filling out the BNC ELEVATE Enquiry Form.\nHow can our admissions desk assist you with CIA Training?`;
};

export const buildLeadWhatsAppUrl = (phone?: string, name?: string): string => {
  const digits = (phone || '').replace(/[^0-9]/g, '');
  const normalizedPhone = digits.length === 10 ? `91${digits}` : digits;
  const text = encodeURIComponent(buildLeadWhatsAppMessage(name));
  return `https://wa.me/${normalizedPhone}?text=${text}`;
};
