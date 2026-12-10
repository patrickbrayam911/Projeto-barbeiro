// Todo conteúdo comercial abaixo é fictício: serve apenas para esta vitrine.

export type Service = {
  id: string
  name: string
  detail: string
  duration: string
  price: number
}

export const services: Service[] = [
  { id: 'corte', name: 'Corte clássico', detail: 'Tesoura ou máquina, acabamento à navalha', duration: '45 min', price: 65 },
  { id: 'barba', name: 'Barba & toalha quente', detail: 'Ritual completo com óleo de cedro', duration: '30 min', price: 50 },
  { id: 'ritual', name: 'O ritual completo', detail: 'Corte, barba e um bom café', duration: '75 min', price: 105 },
]

export const barbers = [
  {
    id: 'augusto',
    name: 'Augusto Lima',
    role: 'Mestre barbeiro · corte clássico',
    since: 2012,
    photo: {
      src: 'media/barbeiro2-800.webp',
      srcSet: [['media/barbeiro2-800.webp', 800], ['media/barbeiro2-1600.webp', 1600]] as [string, number][],
      width: 1600,
      height: 893,
      focus: '38% 25%',
      alt: 'Augusto Lima, de colete e avental, ao lado de um cliente sentado na cadeira',
    },
  },
  {
    id: 'bento',
    name: 'Bento Rocha',
    role: 'Barba & navalha',
    since: 2016,
    photo: {
      src: 'media/bento-640.webp',
      srcSet: [['media/bento-640.webp', 640], ['media/bento-1024.webp', 1024]] as [string, number][],
      width: 1024,
      height: 1024,
      focus: '45% 30%',
      alt: 'Bento Rocha, de bigode e avental, segurando uma navalha com uma toalha no braço',
    },
  },
]

export const hours = 'Ter–Sáb, 10h às 20h'
export const address = { street: 'R. Augusta, 1920 · Consolação', city: 'São Paulo — SP', phone: '(11) 3333-1920' }

export const formatPrice = (value: number) => `R$ ${value}`

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
