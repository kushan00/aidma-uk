import cropp from '../assets/images/brands/cropp.png'
import inditex from '../assets/images/brands/inditex.png'
import mohito from '../assets/images/brands/mohito.png'
import pullAndBear from '../assets/images/brands/pull-and-bear.png'
import reserved from '../assets/images/brands/reserved.png'
import sinsay from '../assets/images/brands/sinsay.png'
import zara from '../assets/images/brands/zara.png'

/*
 * "Brands we work with", as listed by AIDMA in modifications.docx. The logos are cut from AIDMA's own
 * screenshot; replace them with the official artwork files when available.
 * `h` evens out the visual size: tall marks (Zara, Sinsay) are drawn taller than flat wordmarks.
 */
export const brands = [
  { name: 'Zara', logo: zara, h: 40 },
  { name: 'Inditex', logo: inditex, h: 19 },
  { name: 'Pull&Bear', logo: pullAndBear, h: 24 },
  { name: 'Reserved', logo: reserved, h: 19 },
  { name: 'Mohito', logo: mohito, h: 25 },
  { name: 'Cropp', logo: cropp, h: 28 },
  { name: 'Sinsay', logo: sinsay, h: 38 },
]
