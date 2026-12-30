export function sanitizePhoneDigits(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `91${digits}`;
  }
  return digits;
}

export function buildWhatsAppUrl(
  whatsappNumber: string,
  serviceName?: string,
  customMessage?: string
): string {
  const cleanNumber = sanitizePhoneDigits(whatsappNumber || "919823889924");
  const defaultMsg = serviceName
    ? `नमस्कार, मला ${serviceName} या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.`
    : "नमस्कार, मला CSC CENTRE (आपले सरकार सेवा केंद्र) मधील सेवांबद्दल अधिक माहिती जाणून घ्यायची आहे.";
  const text = (customMessage && customMessage.trim()) || defaultMsg;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

export function buildTelUrl(contactNumber: string): string {
  const cleanNumber = sanitizePhoneDigits(contactNumber || "919823889924");
  return `tel:+${cleanNumber}`;
}
