import { contact, defaultMessage } from '../data/site'

export const waLink = (message: string = defaultMessage) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`

export const waService = (service: string) =>
  waLink(
    `Olá! Conheci a Oficina Meu Mecânico pelo site e gostaria de solicitar um orçamento de ${service}.`,
  )
