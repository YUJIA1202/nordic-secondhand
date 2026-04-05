import imgScarf  from '../../png/围巾.avif'
import imgSweater from '../../png/毛衣.webp'
import imgBowl   from '../../png/碗.jpeg'
import imgHoney  from '../../png/蜂蜜.webp'
import imgCandle from '../../png/蜡烛.webp'
import imgBread  from '../../png/面包.webp'

export const PRODUCTS = [
  {
    id: 1, name: 'Fjord Wool Scarf', brand: 'Nordic Textiles', cat: 'clothing',
    price: 39, oldPrice: 52, emoji: '🧣',
    image: imgScarf,
    desc: 'Hand-loomed merino wool scarf in classic Scandinavian patterns. Incredibly soft and warm, perfect for European winters.',
    sizes: ['One Size'], colors: ['Cobalt', 'Terracotta', 'Sage'],
    tags: ['wool', 'winter', 'handmade'], badge: 'sale',
  },
  {
    id: 2, name: 'Nyhavn Candle Set', brand: 'Harbour Light', cat: 'home',
    price: 28, emoji: '🕯️',
    image: imgCandle,
    desc: 'Trio of beeswax candles with Nordic forest scents: birch, pine, and sea salt. Handpoured in small batches.',
    sizes: null, colors: ['Natural White'], tags: ['candle', 'home', 'gift'], badge: 'hot',
  },
  {
    id: 3, name: 'Rye Sourdough Kit', brand: 'Bakeri Co.', cat: 'food',
    price: 22, emoji: '🍞',
    image: imgBread,
    desc: 'Everything you need to bake authentic Danish rye bread at home. Includes heritage grain flour, dried starter and recipe booklet.',
    sizes: null, colors: null, tags: ['baking', 'rye', 'danish'], badge: 'new',
  },
  {
    id: 4, name: 'Linen Throw Blanket', brand: 'Nordic Textiles', cat: 'home',
    price: 64, emoji: '🛋️',
    image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=600&auto=format&fit=crop',
    desc: 'Stonewashed linen throw in natural undyed flax. Gets softer with every wash. Made in Lithuania from European flax.',
    sizes: ['130×170cm', '160×210cm'], colors: ['Natural', 'Slate', 'Dune'],
    tags: ['linen', 'home', 'bedroom'], badge: null,
  },
  {
    id: 5, name: 'Stoneware Mug Set', brand: 'Kjeld Ceramics', cat: 'ceramics',
    price: 34, emoji: '☕',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&auto=format&fit=crop',
    desc: 'Set of two handthrown stoneware mugs with a natural ash glaze. Each piece is unique. Dishwasher safe.',
    sizes: ['Set of 2', 'Set of 4'], colors: ['Ash Grey', 'Ocean Blue', 'Clay'],
    tags: ['ceramic', 'mug', 'handmade'], badge: 'hot',
  },
  {
    id: 6, name: 'Coastal Rain Jacket', brand: 'Vesterhav', cat: 'clothing',
    price: 129, emoji: '🧥',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop',
    desc: 'Recycled polyester shell jacket inspired by Danish coastal weather. Fully waterproof, taped seams, minimal aesthetic.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Cobalt Blue', 'Forest Green', 'Dune'],
    tags: ['jacket', 'waterproof', 'outdoor'], badge: null,
  },
  {
    id: 7, name: 'Grain Notebook', brand: 'Papirfabrik', cat: 'stationery',
    price: 14, emoji: '📓',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&auto=format&fit=crop',
    desc: 'A5 softcover notebook with 160 pages of sustainably sourced dot-grid paper. Lay-flat binding.',
    sizes: ['A5', 'A4'], colors: ['Natural', 'Charcoal', 'Rust'],
    tags: ['notebook', 'paper', 'stationery'], badge: 'new',
  },
  {
    id: 8, name: 'Nordic Gift Box', brand: 'Nyhavn Market', cat: 'gifts',
    price: 55, oldPrice: 68, emoji: '🎁',
    image: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600&auto=format&fit=crop',
    desc: 'A curated gift box with 5 Nordic essentials: a scented candle, handmade soap, herbal tea, linen sachet, and a postcard set.',
    sizes: null, colors: null, tags: ['gift', 'box', 'curated'], badge: 'sale',
  },
  {
    id: 9, name: 'Wildflower Honey', brand: 'Hveps & Ko.', cat: 'food',
    price: 12, emoji: '🍯',
    image: imgHoney,
    desc: 'Raw wildflower honey from Danish meadows. Cold-extracted to preserve enzymes and aroma. 400g jar.',
    sizes: ['400g', '800g'], colors: null, tags: ['honey', 'organic', 'danish'], badge: null,
  },
  {
    id: 10, name: 'Birch Stoneware Bowl', brand: 'Kjeld Ceramics', cat: 'ceramics',
    price: 44, emoji: '🥣',
    image: imgBowl,
    desc: 'Handturned stoneware serving bowl with birch-white glaze and ash-brown interior. A statement piece for any table.',
    sizes: ['Small 18cm', 'Large 26cm'], colors: ['Birch White', 'Stone Grey'],
    tags: ['bowl', 'ceramic', 'serving'], badge: null,
  },
  {
    id: 11, name: "Fisherman's Sweater", brand: 'Nordic Textiles', cat: 'clothing',
    price: 89, emoji: '🧶',
    image: imgSweater,
    desc: 'Traditional Faroese-inspired wool sweater. Heavy gauge, wind-resistant, and incredibly warm. A lifelong wardrobe piece.',
    sizes: ['S', 'M', 'L', 'XL'], colors: ['Oatmeal', 'Charcoal', 'Navy'],
    tags: ['sweater', 'wool', 'traditional'], badge: 'hot',
  },
  {
    id: 12, name: 'Herbal Tea Collection', brand: 'Urt & Blad', cat: 'food',
    price: 18, emoji: '🌿',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop',
    desc: 'Six Nordic herbal teas: elderflower, rosehip, lingonberry, birch leaf, sea buckthorn, and pine needle. 10 bags each.',
    sizes: null, colors: null, tags: ['tea', 'herbal', 'nordic'], badge: 'new',
  },
]

export const CATEGORIES = [
  { value: 'all',        label: 'All Products' },
  { value: 'clothing',   label: 'Clothing' },
  { value: 'home',       label: 'Home & Living' },
  { value: 'food',       label: 'Food & Drink' },
  { value: 'ceramics',   label: 'Ceramics' },
  { value: 'stationery', label: 'Stationery' },
  { value: 'gifts',      label: 'Gifts' },
]