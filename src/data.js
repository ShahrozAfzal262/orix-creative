// Saara content yahan hai — text, price ya image badalni ho to sirf is file ko edit karo.
const img = (name) => `/images/${name}`

// Kuch photos ka background halka grey hai — thori brightness se white ho jata hai
// taake blue / grey cards mein bina "box" ke blend ho.
const lift = { 'o4.webp': 1.07, 'o5.webp': 1.06, 's3.webp': 1.1, 's4.avif': 1.19, 's5.avif': 1.19 }
export const imgStyle = (src) => {
  const b = lift[src.split('/').pop()]
  return b ? { filter: `brightness(${b})` } : undefined
}

export const navLinks = ['Men', 'Women', 'Kids', 'Launches', 'Sale']

export const heroImage = img('o4-cut.webp') // background removed version of o4
export const heroBrands = ['MAISON NOIR', 'VELOUR', 'ARMATA']

export const categories = ['All', 'Sweaters', 'Jackets', 'Tees']

export const products = [
  { id: 1, name: 'Fair isle knit sweater', price: 935, cat: 'Sweaters', img: img('s1.jfif') },
  { id: 2, name: 'Nordic star crewneck', price: 1570, cat: 'Sweaters', img: img('s2.webp') },
  { id: 3, name: 'Camel yoke pullover', price: 840, cat: 'Sweaters', img: img('s3.webp') },
  { id: 4, name: 'Navy sherpa bomber', price: 2535, cat: 'Jackets', img: img('s4.avif') },
  { id: 5, name: 'Orange hooded parka', price: 1530, cat: 'Jackets', img: img('s5.avif') },
  { id: 6, name: 'Sky blue puffer', price: 1245, cat: 'Jackets', img: img('s6.jpg') },
  { id: 7, name: 'Coral quilted jacket', price: 980, cat: 'Jackets', img: img('s7.jpg') },
  { id: 13, name: 'Steel blue down jacket', price: 1395, cat: 'Jackets', img: img('s8.jpg') },
  { id: 8, name: 'Raglan cotton tee', price: 245, cat: 'Tees', img: img('o5.webp') },
  { id: 9, name: 'Waffle henley tee', price: 310, cat: 'Tees', img: img('o4.webp') },
  { id: 10, name: 'Slate textured tee', price: 280, cat: 'Tees', img: img('o1.avif') },
  { id: 11, name: 'Sage graphic tee', price: 265, cat: 'Tees', img: img('o2.avif') },
  { id: 12, name: 'Cocoa boxy tee', price: 290, cat: 'Tees', img: img('o3.avif') },
]

export const looks = [
  { title: 'WINTER COLLECTIONS', img: img('o3.avif') },
  { title: 'NEW ARRIVALS', img: img('o2.avif') },
]

// Fictional brand wordmarks (har ek ka apna font style)
export const brands = [
  { name: 'Maison Noir', style: 'serif' },
  { name: 'VELOUR', style: 'wide' },
  { name: 'armata', style: 'bold' },
  { name: 'Lumé', style: 'italic' },
  { name: 'KAIRO', style: 'syne' },
  { name: 'NORDE', style: 'thin' },
  { name: 'Solenne', style: 'serif' },
  { name: 'oda', style: 'syne' },
  { name: 'VANTE', style: 'bold' },
  { name: 'Rivoli', style: 'italic' },
]

export const seasonal = {
  main: img('o1.avif'),
  left: [img('s5.avif'), img('s1.jfif')],
  right: [img('s3.webp'), img('s4.avif')],
}

export const footerCols = [
  ['SHOP', ['Men', 'Women', 'Kids']],
  ['COMPANY', ['About us', 'Contact us', 'FAQ']],
  ['LEGAL', ['Returns & Exchanges', 'Shipping Policy', 'Launches']],
  ['SOCIAL', ['Facebook', 'Instagram', 'Twitter']],
]

export const money = (n) => `USD ${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
