import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1600&q=80',
    headline: 'Premium Gold & Diamond Exports from West Africa',
    sub: 'Trusted by buyers in 80+ countries. Certified quality. Direct from source.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1578496479531-32e296d5c6e1?auto=format&fit=crop&w=1600&q=80',
    headline: 'Direct from Mine to Your Doorstep',
    sub: 'No middlemen. Competitive prices. Air and sea freight worldwide.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80',
    headline: 'Ethically Sourced Diamonds and Gold',
    sub: 'Fully certified, conflict-free diamonds and gold from West Africa.',
  },
];

const categories = [
  {
    title: '24 Karat Gold',
    desc: 'The purest form of gold available, refined to 99.9% purity. Ideal for investment and high-end jewelry manufacturing.',
    img: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Diamond Carat',
    desc: 'Certified natural diamonds graded for cut, clarity, colour, and carat. Sourced ethically from West African mines.',
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Gold Bar',
    desc: 'Standard gold bars meeting international weight and purity specifications, perfect for institutional investors and traders.',
    img: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Gold Dust',
    desc: 'Fine gold dust directly sourced from artisanal miners, assayed and certified for purity before export.',
    img: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?auto=format&fit=crop&w=800&q=80',
  },
];

const products = [
  { name: '24 Karat Gold',       img: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Diamond Carat',       img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' },
  { name: 'Gold Bar',            img: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?auto=format&fit=crop&w=800&q=80' },
  { name: 'Gold Dust',           img: 'https://images.unsplash.com/photo-1611348586804-61bf6c080437?auto=format&fit=crop&w=800&q=80' },
  { name: 'Gold Ore',            img: 'https://images.unsplash.com/photo-1602503515468-a4ef7b35d5ef?auto=format&fit=crop&w=800&q=80' },
  { name: 'Raw Gold Bar',        img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80' },
  { name: 'Diamond',             img: 'https://images.unsplash.com/photo-1617038220319-7755e15d4fac?auto=format&fit=crop&w=800&q=80' },
  { name: 'Natural Diamond',     img: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Rough Diamond',       img: 'https://images.unsplash.com/photo-1617038220319-7755e15d4fac?auto=format&fit=crop&w=800&q=80' },
  { name: 'Uncut Diamond',       img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' },
  { name: 'White Diamond',       img: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80' },
  { name: '1kg Gold Bullion Bars', img: 'https://images.unsplash.com/photo-1607863680198-23d4b2565df0?auto=format&fit=crop&w=800&q=80' },
];

const testimonials = [
  {
    name: 'James O.',
    country: 'USA',
    text: 'Afrik Minerals delivered exactly what they promised — premium-grade gold bars with all the right certifications. Smooth transaction from start to finish. Highly recommended for serious buyers.',
  },
  {
    name: 'Sarah M.',
    country: 'UK',
    text: 'I have been sourcing conflict-free diamonds for my jewellery line for years, and Afrik Minerals is by far the most reliable supplier I have worked with. Quality is consistently outstanding.',
  },
  {
    name: 'David L.',
    country: 'Canada',
    text: 'Fast, transparent, and professional. The team at Afrik Minerals kept me informed at every stage of the shipment. The gold dust was exactly as described — top purity, fair price.',
  },
  {
    name: 'Emma W.',
    country: 'Australia',
    text: 'Exceptional service and ethical sourcing practices. Afrik Minerals provided full documentation for our compliance requirements. We will definitely be placing repeat orders.',
  },
];

const whyUs = [
  {
    icon: '⛏️',
    title: 'Leading Gold Miners in West Africa',
    desc: 'With over 15 years of mining experience in West Africa, we operate responsible, sustainable mining operations that yield the finest gold and diamonds.',
  },
  {
    icon: '✈️',
    title: 'Express Delivery Worldwide',
    desc: 'We offer fast, insured, and fully tracked air freight delivery to any destination in the world, ensuring your order arrives safely and on time.',
  },
  {
    icon: '🤝',
    title: 'No Mediators — Save on Costs',
    desc: 'By dealing directly with us, you eliminate middlemen and their associated markups, getting the best market price straight from the source.',
  },
  {
    icon: '🚢',
    title: 'Export by Air and Ship',
    desc: 'We offer flexible export options via both air freight and sea freight, catering to all shipment sizes and budget requirements worldwide.',
  },
];

const stats = [
  { value: '15+',  label: 'Years Experience' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '800+', label: 'Satisfied Clients' },
  { value: '80+',  label: 'Countries We Export' },
];

export default function Welcome() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <MainLayout>
      <Head>
        <title>Afrik Minerals - Gold and Diamond Exporters, West Africa</title>
        <meta name="description" content="Afrik Minerals is a leading exporter and supplier of certified gold and diamonds from West Africa. Trusted by buyers in 80+ countries. Direct from source — no middlemen." />
      </Head>

      {/* ── 1. HERO SLIDER ── */}
      <section className="relative w-full h-screen overflow-hidden -mt-28">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              src={slide.image}
              alt={slide.headline}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-55" />
          </div>
        ))}

        {/* Overlay text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight drop-shadow-lg">
            {slides[currentSlide].headline}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-maroon-200 max-w-2xl drop-shadow">
            {slides[currentSlide].sub}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="px-8 py-3 bg-maroon-500 hover:bg-maroon-600 text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg"
            >
              View Our Products
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3 bg-white hover:bg-maroon-50 text-maroon-800 font-semibold rounded-lg transition-colors duration-200 shadow-lg border border-maroon-300"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black bg-opacity-40 hover:bg-opacity-70 text-white rounded-full p-3 transition-all duration-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black bg-opacity-40 hover:bg-opacity-70 text-white rounded-full p-3 transition-all duration-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-maroon-400 scale-125' : 'bg-white bg-opacity-60'}`}
            />
          ))}
        </div>
      </section>

      {/* ── 2. CATEGORY CARDS ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Our Product Categories</h2>
          <p className="text-center text-gray-500 mb-10">Explore our range of certified gold and diamond products sourced directly from West African mines.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div key={cat.title} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-48 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{cat.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-3">{cat.desc}</p>
                  <Link
                    href="/products"
                    className="inline-block px-4 py-2 bg-maroon-500 hover:bg-maroon-600 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. ABOUT / WELCOME SECTION ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-maroon-500 font-semibold uppercase tracking-widest text-sm">About Us</span>
              <h2 className="mt-2 text-3xl font-bold text-gray-800 leading-snug">
                Afrik Minerals — Exporters and Suppliers of Gold and Diamond in West Africa
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Afrik Minerals is a premier mining and export company headquartered in West Africa, specialising in the ethical extraction and international export of high-quality gold and diamonds. We have built a reputation for integrity, transparency, and excellence over more than 15 years in the industry.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Our operations span across multiple mining sites in the region, and we work closely with local communities to ensure that our activities are both environmentally responsible and socially beneficial. Every product we export carries full certification, ensuring compliance with international trade standards.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                From individual investors to large institutions, we serve clients across 80+ countries, offering competitive pricing, reliable logistics, and end-to-end support from order placement to final delivery.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/about"
                  className="px-6 py-3 bg-maroon-500 hover:bg-maroon-600 text-white font-semibold rounded-lg transition-colors duration-200 text-center"
                >
                  Learn More About Us
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 border-2 border-maroon-500 text-maroon-600 hover:bg-maroon-50 font-semibold rounded-lg transition-colors duration-200 text-center"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1578496479531-32e296d5c6e1?auto=format&fit=crop&w=800&q=80"
                alt="Gold mining operations in West Africa"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. WHY CHOOSE US ── */}
      <section className="py-16 bg-maroon-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Why Choose Afrik Minerals?</h2>
          <p className="text-center text-gray-500 mb-10">We set the standard for ethical, reliable gold and diamond exports from West Africa.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. CTA BANNER ── */}
      <section className="py-16 bg-maroon-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Buy Premium Gold &amp; Diamonds from West Africa?
          </h2>
          <p className="text-maroon-200 text-lg mb-8">
            Connect directly with one of West Africa's most trusted mineral exporters. No middlemen, no delays — just certified quality delivered to your door.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-white hover:bg-maroon-100 text-maroon-800 font-bold rounded-xl text-lg transition-colors duration-200 shadow-lg"
          >
            Contact Us Now
          </Link>
        </div>
      </section>

      {/* ── 6. PRODUCTS GRID ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Our Products</h2>
          <p className="text-center text-gray-500 mb-10">Browse our full catalogue of gold and diamond products available for export.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <div key={product.name} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-44 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-800 mb-2 truncate">{product.name}</h3>
                  <Link
                    href="/products"
                    className="text-maroon-500 hover:text-maroon-700 text-sm font-medium transition-colors duration-200"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. STATS COUNTER ── */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-5xl font-extrabold text-maroon-500">{stat.value}</span>
                <span className="mt-2 text-gray-300 text-base font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. TESTIMONIALS ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">What Our Clients Say</h2>
          <p className="text-center text-gray-500 mb-10">Trusted by buyers and investors across the globe.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-gray-50 border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-maroon-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="border-t border-gray-200 pt-3">
                  <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                  <p className="text-maroon-500 text-xs">{t.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

