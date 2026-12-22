// Configuração central do evento — edite aqui.

export const config = {
  /** Número do WhatsApp do organizador, formato internacional sem símbolos (ex: 5511999998888). */
  whatsappNumber: '5537999791290',

  /** Nome/título do evento exibido na aplicação. */
  eventName: 'Amigo Oculto',

  /** Ano do amigo oculto. */
  eventYear: 2026,

  /** Monta a mensagem padrão enviada ao organizador via WhatsApp. */
  buildWhatsappMessage: (email: string) =>
    `🎮 Olá! Acabei de desbloquear meu presente de amigo oculto ${config.eventYear}!\n` +
    `Meu e-mail associado à Steam é: ${email}\n` +
    `Obrigado pelo presente! 🎁`,
} as const
