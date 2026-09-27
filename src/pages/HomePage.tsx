import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronRight, CreditCard, Headphones, ShieldCheck, Star, Truck } from 'lucide-react'

const collections = [
  {
    title: 'Everyday icons',
    eyebrow: 'Built for the daily rotation',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&auto=format&fit=crop&q=85',
    href: '/products/sneakers',
  },
  {
    title: 'Street essentials',
    eyebrow: 'Fresh colour. Strong silhouettes.',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=900&auto=format&fit=crop&q=85',
    href: '/products',
  },
  {
    title: 'Clean classics',
    eyebrow: 'The pairs that go with everything',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85',
    href: '/products',
  },
]

const picks = [
  { name: 'Air Max Pulse', brand: 'Nike', price: 'KSh 12,500', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&auto=format&fit=crop&q=85' },
  { name: 'Club C Vintage', brand: 'Reebok', price: 'KSh 9,800', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=700&auto=format&fit=crop&q=85' },
  { name: 'Suede Classic', brand: 'Puma', price: 'KSh 10,200', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=700&auto=format&fit=crop&q=85' },
  { name: 'Old Skool', brand: 'Vans', price: 'KSh 8,900', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=700&auto=format&fit=crop&q=85' },
]

const HomePage = () => (
  <div className="bg-[#f7f5f1] text-gray-950">
    <section className="relative overflow-hidden bg-[#161614] text-white">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_20%_20%,#f2800b_0,transparent_38%)]" />
      <div className="relative mx-auto grid min-h-[680px] max-w-[1440px] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="z-10 flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 xl:px-24">
          <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-primary-300">
            <span className="h-px w-8 bg-primary-400" /> New season / 2026
          </p>
          <h1 className="max-w-2xl text-5xl font-black leading-[0.94] tracking-[-0.055em] sm:text-6xl xl:text-8xl">
            Your next favourite pair is here.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-gray-300 sm:text-lg">
            Original sneakers and everyday footwear, curated for comfort and delivered anywhere in Kenya.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/products" className="inline-flex items-center gap-3 bg-primary-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-primary-400">
              Shop new arrivals <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/products/sneakers" className="inline-flex items-center border border-white/30 px-7 py-4 text-sm font-bold transition hover:border-white hover:bg-white hover:text-gray-950">
              Explore sneakers
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-gray-300">
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary-400" /> Authentic products</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary-400" /> Easy returns</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary-400" /> Secure M-Pesa</span>
          </div>
        </div>
        <div className="relative min-h-[460px] lg:min-h-full">
          <img src="/home.jpeg" alt="Fly Kicks footwear collection" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#161614] lg:via-transparent lg:to-transparent" />
          <div className="absolute bottom-7 right-7 max-w-[230px] bg-white p-5 text-gray-950 shadow-2xl sm:bottom-10 sm:right-10">
            <div className="mb-3 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-widest text-primary-700">Just dropped</span><span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-bold">NEW</span></div>
            <p className="text-lg font-extrabold">Fresh pairs for fresh moves.</p>
            <Link to="/products" className="mt-3 inline-flex items-center gap-1 text-sm font-bold underline underline-offset-4">Shop the edit <ChevronRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>
    </section>

    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-gray-200 md:grid-cols-4 md:divide-y-0">
        {[
          [Truck, 'Fast delivery', 'Across all 47 counties'],
          [ShieldCheck, '100% authentic', 'Quality you can trust'],
          [CreditCard, 'Secure payments', 'Fast M-Pesa checkout'],
          [Headphones, 'Here to help', 'Friendly local support'],
        ].map(([Icon, title, copy]) => {
          const FeatureIcon = Icon as typeof Truck
          return <div key={title as string} className="flex items-start gap-3 px-5 py-6 sm:px-7"><FeatureIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" /><div><p className="text-sm font-extrabold">{title as string}</p><p className="mt-1 text-xs text-gray-500">{copy as string}</p></div></div>
        })}
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-9 flex items-end justify-between gap-4">
        <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary-700">Find your style</p><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Shop the latest collections</h2></div>
        <Link to="/products" className="hidden items-center gap-2 text-sm font-bold sm:flex">View everything <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {collections.map((collection, index) => (
          <Link key={collection.title} to={collection.href} className={`group relative overflow-hidden bg-gray-900 ${index === 0 ? 'md:row-span-2 md:min-h-[640px]' : 'min-h-[308px]'}`}>
            <img src={collection.image} alt={collection.title} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
            <div className="absolute bottom-0 left-0 p-7 text-white"><p className="mb-2 text-xs font-semibold text-white/70">{collection.eyebrow}</p><h3 className="text-2xl font-extrabold">{collection.title}</h3><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold">Shop collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></div>
          </Link>
        ))}
      </div>
    </section>

    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex items-end justify-between"><div><p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-primary-700">Trending now</p><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Customer favourites</h2></div><div className="hidden items-center gap-1 text-sm text-gray-500 sm:flex"><Star className="h-4 w-4 fill-primary-500 text-primary-500" /> 4.9 average rating</div></div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
          {picks.map((item) => <Link to="/products" key={item.name} className="group"><div className="relative aspect-square overflow-hidden bg-gray-100"><img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><span className="absolute left-3 top-3 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">Bestseller</span></div><p className="mt-4 text-xs font-bold uppercase tracking-wider text-gray-500">{item.brand}</p><h3 className="mt-1 font-bold group-hover:text-primary-700">{item.name}</h3><p className="mt-1 text-sm font-semibold">{item.price}</p></Link>)}
        </div>
        <div className="mt-10 text-center"><Link to="/products" className="btn-primary px-8 py-3.5">Shop all products <ArrowRight className="h-4 w-4" /></Link></div>
      </div>
    </section>

    <section className="bg-primary-600 px-4 py-16 text-center text-white">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary-100">Join the Fly Kicks community</p>
      <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">New drops, restocks and members-only offers.</h2>
      <div className="mx-auto mt-7 flex max-w-lg flex-col gap-2 sm:flex-row"><input type="email" placeholder="Your email address" className="min-w-0 flex-1 bg-white px-4 py-3.5 text-sm text-gray-950 outline-none" /><button className="bg-gray-950 px-6 py-3.5 text-sm font-bold transition hover:bg-gray-800">Keep me posted</button></div>
      <p className="mt-3 text-xs text-primary-100">No spam. Just good shoes.</p>
    </section>
  </div>
)

export default HomePage
