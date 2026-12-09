import { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/shopify/products';
import { getCollectionByHandle } from '../services/shopify/collections';
import { ChevronRight, Filter, Frown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CandyStripeBar, HollyCorner } from '../components/ChristmasDecor';

const COLLECTION_MAP = {
  'all': { 
    title: 'All Toys', 
    sub: 'Explore every toy in the ToddsIQ catalog.', 
    defaultFilter: 'All' 
  },
  'best-sellers': { 
    title: 'Best Sellers', 
    sub: 'The toys parents (and kids) love most.', 
    defaultFilter: 'All' 
  },
  'toddler': { 
    title: 'Toddler Play (Ages 1–3)', 
    sub: 'Sensory exploration, first strokes, and tactile discovery.', 
    defaultFilter: 'Ages 1–3' 
  },
  'preschool': { 
    title: 'Preschool & Pre-K (Ages 3–5)', 
    sub: 'Guided drawing mentors, early phonics mastery, and spatial logic.', 
    defaultFilter: 'Ages 3–5' 
  },
  'big-kids': { 
    title: 'Big Kids & Explorers (Ages 5+)', 
    sub: 'Multi-level track physics, microscopes, and building sets.', 
    defaultFilter: 'Ages 5+' 
  },
  'toddler-toys-ages-1-3': { 
    title: 'Toddler Play (Ages 1–3)', 
    sub: 'Sensory exploration, first strokes, and tactile discovery.', 
    defaultFilter: 'Ages 1–3' 
  },
  'preschool-toys-ages-3-5': { 
    title: 'Preschool & Pre-K (Ages 3–5)', 
    sub: 'Guided drawing mentors, early phonics mastery, and spatial logic.', 
    defaultFilter: 'Ages 3–5' 
  },
  'big-kids-ages-5': { 
    title: 'Big Kids & Explorers (Ages 5+)', 
    sub: 'Multi-level track physics, microscopes, and building sets.', 
    defaultFilter: 'Ages 5+' 
  },
  'sale': { 
    title: 'Flash Sale', 
    sub: 'Exclusive savings on parent-favorite screen-free toys.', 
    defaultFilter: 'All' 
  },
};

const FILTERS = ['All', 'Ages 1–3', 'Ages 3–5', 'Ages 5+'];
const SORTS = ['Featured', 'Price: Low–High', 'Price: High–Low', 'Newest'];

const CURATED_AGE_PRIORITY = {
  '1-3': [
    'toddsiq-nestwood-full-pack',
    'toddsiq-pippo',
    'toddsiq-chime',
    'toddsiq-squishblocks',
    'toddsiq-aquadoodle-book'
  ],
  '3-5': [
    'drawing-robot',
    '3dmagictracktrainset',
    'toddsiq-magtrack',
    'toddsiq-quarry',
    'toddsiq-lingo'
  ],
  '5+': [
    'toddsiq-spark',
    'toddsiq-microscope-explorer',
    'toddsiq-clash',
    'toddsiq-snaptalk-duo',
    'toddsiq-fracsnap'
  ]
};

const normalizeFilter = (val) => {
  if (!val) return null;
  const s = String(val).toLowerCase().replace(/[\u2013\u2014]/g, '-').replace(/\s+/g, '');
  if (s.includes('1-3') || s.includes('toddler')) return 'Ages 1–3';
  if (s.includes('3-5') || s.includes('preschool')) return 'Ages 3–5';
  if (s.includes('5+') || s.includes('bigkid') || s.includes('5plus')) return 'Ages 5+';
  if (s === 'all') return 'All';
  return null;
};

export default function Collection() {
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const filterParam = searchParams.get('filter');
  
  const currentMeta = COLLECTION_MAP[id] || { 
    title: (id || 'All Toys').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()), 
    sub: 'Explore our curated screen-free educational toys.', 
    defaultFilter: 'All' 
  };

  const [customMeta, setCustomMeta] = useState(null);

  const resolveFilter = (param, collectionId) => {
    const fromParam = normalizeFilter(param);
    if (fromParam) return fromParam;
    const col = COLLECTION_MAP[collectionId];
    return col?.defaultFilter || 'All';
  };

  const [activeFilter, setActiveFilter] = useState(() => resolveFilter(filterParam, id));
  const [sort, setSort] = useState('Featured');
  const [productsData, setProductsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync activeFilter when id or searchParams change
  useEffect(() => {
    setActiveFilter(resolveFilter(searchParams.get('filter'), id));
  }, [id, searchParams]);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setCustomMeta(null);

      if (id && id !== 'all') {
        const collection = await getCollectionByHandle(id, 50);
        if (collection && collection.products?.length > 0) {
          setCustomMeta({
            title: collection.title,
            sub: collection.description
          });
          setProductsData(collection.products);
          setLoading(false);
          return;
        }
      }

      const data = await getProducts(50);
      setProductsData(data);
      setLoading(false);
    }
    loadData();
    window.scrollTo(0, 0);
  }, [id]);

  const handleFilterClick = (f) => {
    setActiveFilter(f);
    const newParams = new URLSearchParams(searchParams);
    if (f === 'All') {
      newParams.set('filter', 'all');
    } else if (f.includes('1-3') || f.includes('1–3')) {
      newParams.set('filter', 'ages-1-3');
    } else if (f.includes('3-5') || f.includes('3–5')) {
      newParams.set('filter', 'ages-3-5');
    } else if (f.includes('5+')) {
      newParams.set('filter', 'ages-5+');
    }
    setSearchParams(newParams, { replace: true });
  };

  const getPageMeta = () => {
    if (activeFilter.includes('1-3') || activeFilter.includes('1–3')) {
      return {
        title: 'Toddler Play (Ages 1–3)',
        sub: 'Sensory exploration, first strokes, and tactile discovery.'
      };
    }
    if (activeFilter.includes('3-5') || activeFilter.includes('3–5')) {
      return {
        title: 'Preschool & Pre-K (Ages 3–5)',
        sub: 'Guided drawing mentors, early phonics mastery, and spatial logic.'
      };
    }
    if (activeFilter.includes('5+')) {
      return {
        title: 'Big Kids & Explorers (Ages 5+)',
        sub: 'Multi-level track physics, microscopes, and building sets.'
      };
    }

    // When activeFilter === 'All'
    if (id === 'best-sellers') {
      return {
        title: 'Best Sellers',
        sub: 'The toys parents (and kids) love most.'
      };
    }
    if (id === 'sale') {
      return {
        title: 'Flash Sale',
        sub: 'Exclusive savings on parent-favorite screen-free toys.'
      };
    }
    return {
      title: customMeta?.title || 'All Toys',
      sub: customMeta?.sub || 'Explore every toy in the ToddsIQ catalog.'
    };
  };

  const { title: pageTitle, sub: pageSub } = getPageMeta();

  let products = [...productsData];

  // Sub-filter by Age Category
  if (activeFilter !== 'All') {
    const ageKey = (activeFilter.includes('1-3') || activeFilter.includes('1–3')) ? '1-3'
                 : (activeFilter.includes('3-5') || activeFilter.includes('3–5')) ? '3-5'
                 : '5+';

    products = products.filter(p => {
      const age = p.ageBand || '';
      const tags = (p.categories || []).map(c => (c || '').toLowerCase());
      
      if (ageKey === '1-3') {
        return age === '1-3' || tags.some(t => t.includes('1-3') || t.includes('toddler'));
      }
      if (ageKey === '3-5') {
        return age === '3-5' || tags.some(t => t.includes('3-5') || t.includes('preschool'));
      }
      if (ageKey === '5+') {
        return age === '5+' || tags.some(t => t.includes('5+') || t.includes('big kid') || t.includes('big-kid'));
      }
      return true;
    });

    // Prioritize curated bestsellers for this age when sort is 'Featured'
    if (sort === 'Featured') {
      const priorityList = CURATED_AGE_PRIORITY[ageKey] || [];
      products.sort((a, b) => {
        const handleA = (a.handle || a.id || a.slug || '').toLowerCase().replace(/^toddsiq-/, '');
        const handleB = (b.handle || b.id || b.slug || '').toLowerCase().replace(/^toddsiq-/, '');
        const idxA = priorityList.findIndex(k => k.toLowerCase().replace(/^toddsiq-/, '') === handleA);
        const idxB = priorityList.findIndex(k => k.toLowerCase().replace(/^toddsiq-/, '') === handleB);
        const rankA = idxA !== -1 ? idxA : 999;
        const rankB = idxB !== -1 ? idxB : 999;
        return rankA - rankB;
      });
    }

    // Limit to exactly 5 products per user requirement
    products = products.slice(0, 5);
  }

  // Sort by Price if requested
  if (sort === 'Price: Low–High') products.sort((a, b) => a.price - b.price);
  if (sort === 'Price: High–Low') products.sort((a, b) => b.price - a.price);

  return (
    <div className="w-full bg-canvas min-h-screen">
      {/* Banner */}
      <div className="w-full bg-frost pt-12 sm:pt-20 pb-10 sm:pb-16 border-b-2 border-pine/30 relative overflow-hidden">
        <CandyStripeBar className="absolute top-0 left-0 right-0" />
        <HollyCorner position="top-left" />
        <HollyCorner position="top-right" />
        <div className="max-w-7xl mx-auto px-gutter text-center relative z-10">
          <nav className="flex justify-center items-center gap-2 text-xs font-bold tracking-widest text-ink/60 uppercase mb-4 sm:mb-6">
            <Link to="/" className="hover:text-holly transition-colors">Home</Link>
            <ChevronRight size={14} className="text-ink/30" />
            <span className="text-pine">{pageTitle}</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl text-ink leading-tight mb-3 sm:mb-4">{pageTitle}</h1>
          {pageSub && <p className="text-sm sm:text-lg text-ink/70 max-w-2xl mx-auto">{pageSub}</p>}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="w-full bg-white border-b border-ink/10 sticky top-16 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative flex w-full md:w-auto">
             <div className="flex overflow-x-auto w-full md:w-auto gap-2 pb-2 md:pb-0 scrollbar-hide">
               {FILTERS.map(f => (
                 <button 
                   key={f} 
                   onClick={() => handleFilterClick(f)}
                   className={`relative z-10 shrink-0 px-5 py-2.5 rounded-full text-sm font-bold border-2 transition-all ${
                     activeFilter === f 
                     ? 'text-canvas border-ink shadow-[2px_2px_0px_#1E2A38]' 
                     : 'bg-[#F4F1EA] text-ink border-transparent hover:border-ink'
                   }`}
                 >
                   {activeFilter === f && (
                     <motion.div layoutId="filterPill" className="absolute inset-0 bg-holly rounded-full -z-10 border-2 border-ink" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                   )}
                   {f}
                 </button>
               ))}
             </div>
          </div>
          
          <div className="flex items-center shrink-0 w-full md:w-auto gap-4">
            <span className="text-sm font-bold text-ink/60 hidden md:block whitespace-nowrap">{products.length} products</span>
            <div className="flex items-center border border-ink/10 rounded-full px-4 py-1.5 bg-canvas hover:border-ink/20 transition-colors">
              <Filter size={16} className="text-ink/60 mr-2" />
            <select 
              value={sort} 
              onChange={e => setSort(e.target.value)}
              className="bg-transparent text-sm font-bold text-ink outline-none cursor-pointer appearance-none pr-4"
            >
              {SORTS.map(s => <option key={s}>{s}</option>)}
            </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-gutter py-16">
        {products.length > 0 ? (
          <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(p => (
              <motion.div key={p.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
                 <ProductCard product={p} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-ink/10 shadow-sm max-w-2xl mx-auto mt-10">
            <Frown className="w-16 h-16 text-ink/20 mx-auto mb-4" />
            <p className="font-display text-2xl text-ink mb-2">No products found</p>
            <p className="text-ink/60 mb-6">
              Try removing filters or exploring our full collection.
            </p>
            <Link to="/collections/all" className="inline-flex h-12 items-center justify-center rounded-xl bg-holly text-white border-2 border-ink shadow-[4px_4px_0px_#1E2A38] px-8 font-bold hover:translate-x-0.5 hover:translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">Shop All Toys</Link>
          </div>
        )}
      </section>
    </div>
  );
}
