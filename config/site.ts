const botNumber = process.env.WHATSAPP_BOT_NUMBER?.replace(/\D/g, '')

export const SITE = {
  name: 'Tutorly',
  description: 'Find a tutor who fits your goals, budget, and location.',
  whatsappBotUrl: botNumber ? `https://wa.me/${botNumber}` : null,
}
