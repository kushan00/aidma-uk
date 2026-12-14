import cropp from '../assets/images/brands/cropp.png'
import house from '../assets/images/brands/house.png'
import inditex from '../assets/images/brands/inditex.png'
import lpp from '../assets/images/brands/lpp.png'
import mohito from '../assets/images/brands/mohito.png'
import pullAndBear from '../assets/images/brands/pull-and-bear.png'
import reserved from '../assets/images/brands/reserved.png'
import sinsay from '../assets/images/brands/sinsay.png'
import zara from '../assets/images/brands/zara.png'

/*
 * "Brands we work with", as listed by AIDMA in modifications.docx (LPP and House added in the second round).
 * The logos are cut from AIDMA's own screenshots; replace them with the official artwork files when available.
 * `h` evens out the visual size: tall marks (Zara, Sinsay, House) are drawn taller than flat wordmarks.
 */
export const brands = [
  { name: 'Zara', logo: zara, h: 60 },
  { name: 'Inditex', logo: inditex, h: 28 },
  { name: 'LPP', logo: lpp, h: 44 },
  { name: 'Pull&Bear', logo: pullAndBear, h: 36 },
  { name: 'Reserved', logo: reserved, h: 28 },
  { name: 'Mohito', logo: mohito, h: 37 },
  { name: 'House', logo: house, h: 66 },
  { name: 'Cropp', logo: cropp, h: 42 },
  { name: 'Sinsay', logo: sinsay, h: 56 },
]
