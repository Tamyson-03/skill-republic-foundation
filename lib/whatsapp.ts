export const learningInterestMessage = 'Hello Skill Republic. I am interested in learning a skill. Please guide me on the available learning opportunities and how I can join.';
export function getLearnWhatsAppUrl(rawNumber: string | undefined, message = learningInterestMessage) {
  if (!rawNumber) return null;
  const number = rawNumber.trim();
  if (!/^\d{8,15}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
