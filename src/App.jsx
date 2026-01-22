import React, { useState, useMemo } from 'react';
import { 
  Search, ShoppingCart, Package, Calculator, X, Trash2, ChevronRight,
  Building2, Tag, Box, Paintbrush, Layers, HardHat, Mail, Phone, MapPin, Check, Moon, Sun
} from 'lucide-react';

const CATALOG = [
  {"sku":"IZOL-0001","name":"Polistiren EPS80 30mm placa 1000x500","category":"Izolatii","brand":"Austrotherm","uom_base":"buc","pack_qty":6,"area_per_unit_m2":0.5,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":12.08},
  {"sku":"IZOL-0002","name":"Polistiren EPS80 50mm placa 1000x500","category":"Izolatii","brand":"Baumit","uom_base":"buc","pack_qty":8,"area_per_unit_m2":0.5,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":13.28},
  {"sku":"IZOL-0003","name":"Polistiren EPS80 80mm placa 1000x500","category":"Izolatii","brand":"Austrotherm","uom_base":"buc","pack_qty":6,"area_per_unit_m2":0.5,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":17.78},
  {"sku":"IZOL-0004","name":"Polistiren EPS80 100mm placa 1000x500","category":"Izolatii","brand":"Austrotherm","uom_base":"buc","pack_qty":6,"area_per_unit_m2":0.5,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":19.19},
  {"sku":"IZOL-0011","name":"Vata bazaltica fatada 50mm placa 1000x600","category":"Izolatii","brand":"Rockwool","uom_base":"buc","pack_qty":4,"area_per_unit_m2":0.6,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":32.39},
  {"sku":"IZOL-0012","name":"Vata bazaltica fatada 80mm placa 1000x600","category":"Izolatii","brand":"Knauf Insulation","uom_base":"buc","pack_qty":8,"area_per_unit_m2":0.6,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":37.32},
  {"sku":"GIPS-0015","name":"Placa gips-carton 9.5mm 1200x2600","category":"Gips-carton si profile","brand":"Siniat","uom_base":"buc","pack_qty":40,"area_per_unit_m2":3.12,"calc_mode":"AREA_M2","rounding_rule":"TO_PIECE","price_list_ron":24.64},
  {"sku":"GIPS-0017","name":"Placa gips-carton 12.5mm 1200x2600","category":"Gips-carton si profile","brand":"Knauf","uom_base":"buc","pack_qty":40,"area_per_unit_m2":3.12,"calc_mode":"AREA_M2","rounding_rule":"TO_PIECE","price_list_ron":37.64},
  {"sku":"GIPS-0023","name":"Profil CD 60 3m","category":"Gips-carton si profile","brand":"Knauf","uom_base":"buc","pack_qty":10,"length_mm":3000,"calc_mode":"LENGTH_ML","rounding_rule":"TO_PIECE","price_list_ron":15.94},
  {"sku":"CIME-0032","name":"Ciment 42.5R sac 25kg","category":"Ciment, mortar, adezivi","brand":"Local","uom_base":"sac","pack_qty":48,"calc_mode":"WEIGHT_KG","rounding_rule":"TO_BAG","price_list_ron":12.89},
  {"sku":"CIME-0033","name":"Ciment 42.5R sac 40kg","category":"Ciment, mortar, adezivi","brand":"Holcim","uom_base":"sac","pack_qty":30,"calc_mode":"WEIGHT_KG","rounding_rule":"TO_BAG","price_list_ron":22.59},
  {"sku":"CIME-0036","name":"Adeziv polistiren+masa spaclu sac 25kg","category":"Ciment, mortar, adezivi","brand":"Weber","uom_base":"sac","pack_qty":48,"area_per_unit_m2":5,"calc_mode":"AREA_M2","rounding_rule":"TO_BAG","price_list_ron":38.11},
  {"sku":"CIME-0037","name":"Adeziv gresie interior C1 sac 25kg","category":"Ciment, mortar, adezivi","brand":"Ceresit","uom_base":"sac","pack_qty":48,"area_per_unit_m2":5,"calc_mode":"AREA_M2","rounding_rule":"TO_BAG","price_list_ron":32.33},
  {"sku":"CIME-0039","name":"Adeziv BCA sac 25kg","category":"Ciment, mortar, adezivi","brand":"Local","uom_base":"sac","pack_qty":60,"area_per_unit_m2":5,"calc_mode":"AREA_M2","rounding_rule":"TO_BAG","price_list_ron":22.76},
  {"sku":"CARA-0048","name":"BCA bloc 600x250x100","category":"Caramida, BCA","brand":"Ytong","uom_base":"buc","pack_qty":72,"volume_per_unit_m3":0.015,"calc_mode":"VOLUME_M3","rounding_rule":"TO_PIECE","price_list_ron":8.76},
  {"sku":"CARA-0050","name":"BCA bloc 600x250x200","category":"Caramida, BCA","brand":"Ytong","uom_base":"buc","pack_qty":60,"volume_per_unit_m3":0.03,"calc_mode":"VOLUME_M3","rounding_rule":"TO_PIECE","price_list_ron":12.32},
  {"sku":"CARA-0052","name":"BCA bloc 600x250x300","category":"Caramida, BCA","brand":"Local","uom_base":"buc","pack_qty":60,"volume_per_unit_m3":0.045,"calc_mode":"VOLUME_M3","rounding_rule":"TO_PIECE","price_list_ron":14.99},
  {"sku":"CARA-0053","name":"Caramida Porotherm 25 (buc)","category":"Caramida, BCA","brand":"Porotherm","uom_base":"buc","pack_qty":60,"calc_mode":"PIECES","rounding_rule":"TO_PIECE","price_list_ron":11.19},
  {"sku":"AGRE-0043","name":"Nisip sort 0-4 vrac","category":"Agregate si balast","brand":"Local","uom_base":"m3","volume_per_unit_m3":1,"calc_mode":"VOLUME_M3","rounding_rule":"NONE","price_list_ron":83.35},
  {"sku":"AGRE-0044","name":"Pietris 4-8 vrac","category":"Agregate si balast","brand":"Local","uom_base":"m3","volume_per_unit_m3":1,"calc_mode":"VOLUME_M3","rounding_rule":"NONE","price_list_ron":84.74},
  {"sku":"PAVA-0074","name":"Pavaj beton 200x100x60","category":"Pavaje si borduri","brand":"Symmetrica","uom_base":"buc","pack_qty":400,"area_per_unit_m2":0.02,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":2.51},
  {"sku":"PAVA-0075","name":"Pavaj beton 200x100x80","category":"Pavaje si borduri","brand":"Symmetrica","uom_base":"buc","pack_qty":600,"area_per_unit_m2":0.02,"calc_mode":"AREA_M2","rounding_rule":"TO_PACK","price_list_ron":2.89},
  {"sku":"VOPS-0090","name":"Lavabila interior 2.5L","category":"Vopsele si finisaje","brand":"Caparol","uom_base":"galeata","area_per_unit_m2":25,"calc_mode":"AREA_M2","rounding_rule":"TO_PIECE","price_list_ron":67.14},
  {"sku":"VOPS-0091","name":"Lavabila interior 8.5L","category":"Vopsele si finisaje","brand":"Caparol","uom_base":"galeata","area_per_unit_m2":85,"calc_mode":"AREA_M2","rounding_rule":"TO_PIECE","price_list_ron":242.02},
  {"sku":"MEMB-0102","name":"Membrana bituminoasa APP 3mm rola 1x10m","category":"Membrane, hidroizolatii","brand":"Sika","uom_base":"rola","area_per_unit_m2":10,"calc_mode":"AREA_M2","rounding_rule":"TO_PIECE","price_list_ron":169.37},
];

const CATEGORIES = [...new Set(CATALOG.map(p => p.category))];

const themes = {
  light: {
    bg: '#f9fafb',
    bgCard: '#ffffff',
    bgInput: '#ffffff',
    border: '#e5e7eb',
    borderHover: '#C41E2A',
    text: '#1a1a1a',
    textSecondary: '#6b7280',
    textMuted: '#9ca3af',
    red: '#C41E2A',
    btnPrimary: '#C41E2A',
    btnSecondary: '#1a1a1a',
  },
  dark: {
    bg: '#0a0a0a',
    bgCard: '#141414',
    bgInput: '#1f1f1f',
    border: '#2a2a2a',
    borderHover: '#C41E2A',
    text: '#f5f5f5',
    textSecondary: '#a3a3a3',
    textMuted: '#737373',
    red: '#C41E2A',
    btnPrimary: '#C41E2A',
    btnSecondary: '#2a2a2a',
  }
};

const formatRON = (val) => new Intl.NumberFormat('ro-RO', { style: 'currency', currency: 'RON' }).format(val);

const calculateQuantity = (product, inputValue, inputType) => {
  if (!inputValue || inputValue <= 0) return { qty: 0, packs: 0 };
  let rawQty = 0;
  switch (product.calc_mode) {
    case 'AREA_M2': rawQty = inputType === 'mp' ? Math.ceil(inputValue / product.area_per_unit_m2) : inputValue; break;
    case 'VOLUME_M3': rawQty = inputType === 'mc' ? Math.ceil(inputValue / (product.volume_per_unit_m3 || 1)) : inputValue; break;
    case 'LENGTH_ML': rawQty = inputType === 'ml' ? Math.ceil(inputValue / ((product.length_mm || 1000) / 1000)) : inputValue; break;
    default: rawQty = inputValue;
  }
  let finalQty = rawQty, packs = 0;
  if (product.rounding_rule === 'TO_PACK' && product.pack_qty) {
    packs = Math.ceil(rawQty / product.pack_qty);
    finalQty = packs * product.pack_qty;
  } else finalQty = Math.ceil(rawQty);
  return { qty: finalQty, packs };
};

const getInputLabel = (calcMode) => {
  switch (calcMode) {
    case 'AREA_M2': return 'mp';
    case 'VOLUME_M3': return 'mc';
    case 'LENGTH_ML': return 'ml';
    default: return 'buc';
  }
};

const getCategoryIcon = (cat, color) => {
  const props = { size: 14, strokeWidth: 1, color };
  switch (cat) {
    case 'Izolatii': return <Layers {...props} />;
    case 'Gips-carton si profile': return <Layers {...props} />;
    case 'Ciment, mortar, adezivi': return <Package {...props} />;
    case 'Caramida, BCA': return <Building2 {...props} />;
    case 'Agregate si balast': return <HardHat {...props} />;
    case 'Pavaje si borduri': return <Layers {...props} />;
    case 'Vopsele si finisaje': return <Paintbrush {...props} />;
    default: return <Box {...props} />;
  }
};

// Header title component
const HeaderTitle = ({ isDark }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <Calculator size={28} strokeWidth={1.5} color="#C41E2A" />
    <div>
      <div style={{ fontSize: 18, fontWeight: 700, color: isDark ? '#f5f5f5' : '#1a1a1a', lineHeight: 1.2 }}>Calculator materiale</div>
      <div style={{ fontSize: 11, color: isDark ? '#737373' : '#9ca3af', fontWeight: 500 }}>Demo</div>
    </div>
  </div>
);

export default function EndlesDemo() {
  const [isDark, setIsDark] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [cart, setCart] = useState([]);
  const [calculatorProduct, setCalculatorProduct] = useState(null);
  const [calcInput, setCalcInput] = useState('');
  const [view, setView] = useState('catalog');

  const t = isDark ? themes.dark : themes.light;

  const filteredProducts = useMemo(() => {
    return CATALOG.filter(p => {
      const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = !category || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  // Save customer input (suprafata) along with calculated qty
  const addToCart = (product, qty, customerInput, inputUnit) => {
    if (qty <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.sku === product.sku);
      if (existing) {
        return prev.map(item => item.sku === product.sku 
          ? { ...item, qty: item.qty + qty, customerInput: (parseFloat(item.customerInput) || 0) + parseFloat(customerInput), inputUnit } 
          : item
        );
      }
      return [...prev, { ...product, qty, customerInput: parseFloat(customerInput), inputUnit }];
    });
    setCalculatorProduct(null);
    setCalcInput('');
  };

  const removeFromCart = (sku) => setCart(prev => prev.filter(item => item.sku !== sku));
  const cartTotal = cart.reduce((sum, item) => sum + (item.price_list_ron * item.qty), 0);
  const cartTotalWithVAT = cartTotal * 1.19;
  const calcResult = calculatorProduct && calcInput ? calculateQuantity(calculatorProduct, parseFloat(calcInput), getInputLabel(calculatorProduct.calc_mode)) : null;

  return (
    <div style={{ minHeight: '100vh', background: t.bg, fontFamily: "'Segoe UI', system-ui, sans-serif", color: t.text, transition: 'background 0.3s, color 0.3s' }}>
      {/* Header */}
      <header style={{ background: t.bgCard, borderBottom: `1px solid ${t.border}`, padding: '12px 24px', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <HeaderTitle isDark={isDark} />
          
          <nav style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button onClick={() => setView('catalog')} style={{
              padding: '10px 18px', background: view === 'catalog' ? t.btnPrimary : 'transparent',
              border: view === 'catalog' ? 'none' : `1px solid ${t.border}`, borderRadius: 6,
              color: view === 'catalog' ? '#fff' : t.textSecondary, fontWeight: 500, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 8, fontSize: 14
            }}>
              <Package size={18} strokeWidth={1} />
              Catalog
            </button>
            <button onClick={() => setView('cart')} style={{
              padding: '10px 18px', background: view === 'cart' ? t.btnPrimary : 'transparent',
              border: view === 'cart' ? 'none' : `1px solid ${t.border}`, borderRadius: 6,
              color: view === 'cart' ? '#fff' : t.textSecondary, fontWeight: 500, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, position: 'relative'
            }}>
              <ShoppingCart size={18} strokeWidth={1} />
              Coș
              {cart.length > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -6, background: t.red, color: '#fff',
                  fontSize: 11, fontWeight: 700, width: 20, height: 20, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${t.bgCard}`
                }}>{cart.length}</span>
              )}
            </button>
            
            <button onClick={() => setIsDark(!isDark)} style={{
              marginLeft: 8, padding: 10, background: t.bgInput, border: `1px solid ${t.border}`,
              borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }} title={isDark ? 'Light mode' : 'Dark mode'}>
              {isDark ? <Sun size={18} strokeWidth={1} color="#fbbf24" /> : <Moon size={18} strokeWidth={1} color={t.textSecondary} />}
            </button>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '24px' }}>
        {view === 'catalog' && (
          <>
            <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: 280, position: 'relative' }}>
                <Search size={18} strokeWidth={1} color={t.textSecondary} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                <input type="text" placeholder="Caută produs, SKU sau brand..." value={search} onChange={e => setSearch(e.target.value)}
                  style={{ width: '100%', padding: '12px 16px 12px 42px', background: t.bgInput, border: `1px solid ${t.border}`,
                    borderRadius: 8, color: t.text, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <select value={category} onChange={e => setCategory(e.target.value)}
                style={{ padding: '12px 16px', background: t.bgInput, border: `1px solid ${t.border}`,
                  borderRadius: 8, color: t.text, fontSize: 14, cursor: 'pointer', minWidth: 220 }}>
                <option value="">Toate categoriile</option>
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {calculatorProduct && (
              <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}
                onClick={() => setCalculatorProduct(null)}>
                <div style={{ background: t.bgCard, borderRadius: 12, padding: 28, width: '90%', maxWidth: 460, border: `1px solid ${t.border}` }}
                  onClick={e => e.stopPropagation()}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 20 }}>
                    <div>
                      <div style={{ fontSize: 11, color: t.red, fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Calculator size={14} strokeWidth={1} color={t.red} />
                        Calculator materiale
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 600, color: t.text }}>{calculatorProduct.name}</div>
                      <div style={{ fontSize: 13, color: t.textSecondary, marginTop: 4 }}>{calculatorProduct.brand} · {calculatorProduct.sku}</div>
                    </div>
                    <button onClick={() => setCalculatorProduct(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                      <X size={20} strokeWidth={1} color={t.textSecondary} />
                    </button>
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: 'block', fontSize: 13, color: t.textSecondary, marginBottom: 8 }}>Suprafața / cantitatea necesară:</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <input type="number" value={calcInput} onChange={e => setCalcInput(e.target.value)} placeholder="ex: 100" autoFocus
                        style={{ flex: 1, padding: '14px 16px', background: t.bgInput, border: `1px solid ${t.border}`,
                          borderRadius: 8, color: t.text, fontSize: 18, fontWeight: 600, outline: 'none' }} />
                      <div style={{ padding: '14px 20px', background: t.bgInput, border: `1px solid ${t.border}`,
                        borderRadius: 8, color: t.red, fontWeight: 700, fontSize: 16 }}>
                        {getInputLabel(calculatorProduct.calc_mode)}
                      </div>
                    </div>
                  </div>

                  {calcResult && calcResult.qty > 0 && (
                    <div style={{ background: t.bgInput, border: `1px solid ${t.border}`, borderRadius: 10, padding: 20, marginBottom: 20 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div>
                          <div style={{ fontSize: 12, color: t.textSecondary }}>Cantitate necesară</div>
                          <div style={{ fontSize: 26, fontWeight: 700, color: t.text }}>{calcResult.qty} <span style={{ fontSize: 13, fontWeight: 500 }}>{calculatorProduct.uom_base}</span></div>
                        </div>
                        {calcResult.packs > 0 && (
                          <div>
                            <div style={{ fontSize: 12, color: t.textSecondary }}>Pachete</div>
                            <div style={{ fontSize: 26, fontWeight: 700, color: t.red }}>{calcResult.packs}</div>
                          </div>
                        )}
                      </div>
                      <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${t.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: 12, color: t.textSecondary }}>Total estimat (fără TVA)</div>
                          <div style={{ fontSize: 22, fontWeight: 700, color: t.text }}>{formatRON(calcResult.qty * calculatorProduct.price_list_ron)}</div>
                        </div>
                        <button onClick={() => addToCart(calculatorProduct, calcResult.qty, calcInput, getInputLabel(calculatorProduct.calc_mode))}
                          style={{ padding: '12px 24px', background: t.btnPrimary, border: 'none', borderRadius: 8, color: '#fff',
                            fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                          Adaugă în coș <ChevronRight size={16} strokeWidth={1} />
                        </button>
                      </div>
                    </div>
                  )}

                  <div style={{ fontSize: 12, color: t.textMuted, lineHeight: 1.6, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <Check size={14} strokeWidth={1} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span>Calculatorul rotunjește automat la {calculatorProduct.rounding_rule === 'TO_PACK' ? ` pachete întregi (${calculatorProduct.pack_qty} buc/pachet)` : ' bucăți întregi'}.</span>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
              {filteredProducts.map(product => (
                <div key={product.sku} style={{ background: t.bgCard, borderRadius: 10, padding: 20, border: `1px solid ${t.border}`, transition: 'border-color 0.2s', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = t.borderHover}
                  onMouseLeave={e => e.currentTarget.style.borderColor = t.border}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 10 }}>
                    <span style={{ fontSize: 11, padding: '4px 10px', background: t.bgInput, color: t.textSecondary, borderRadius: 4, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                      {getCategoryIcon(product.category, t.textSecondary)} {product.category}
                    </span>
                    <span style={{ fontSize: 11, color: t.textMuted }}>{product.sku}</span>
                  </div>
                  
                  <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, lineHeight: 1.4, color: t.text }}>{product.name}</h3>
                  <div style={{ fontSize: 12, color: t.textSecondary, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Tag size={12} strokeWidth={1} /> {product.brand}
                    {product.pack_qty && <span style={{ color: t.textMuted }}>· {product.pack_qty} {product.uom_base}/pachet</span>}
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', paddingTop: 16, borderTop: `1px solid ${t.border}` }}>
                    <div>
                      <div style={{ fontSize: 11, color: t.textMuted }}>Preț listă</div>
                      <div style={{ fontSize: 20, fontWeight: 700, color: t.red }}>
                        {formatRON(product.price_list_ron)}<span style={{ fontSize: 12, fontWeight: 400, color: t.textSecondary }}>/{product.uom_base}</span>
                      </div>
                    </div>
                    <button onClick={() => { setCalculatorProduct(product); setCalcInput(''); }}
                      style={{ padding: '10px 16px', background: t.btnSecondary, border: 'none', borderRadius: 6, color: '#fff',
                        fontWeight: 500, fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Calculator size={16} strokeWidth={1} /> Calculator
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: t.textSecondary }}>
                <Search size={48} strokeWidth={1} color={t.textMuted} />
                <div style={{ fontSize: 16, marginTop: 16 }}>Nu am găsit produse pentru căutarea ta</div>
              </div>
            )}
          </>
        )}

        {view === 'cart' && (
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12, color: t.text }}>
              <ShoppingCart size={28} strokeWidth={1} /> Coșul tău
            </h2>
            
            {cart.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px', background: t.bgCard, borderRadius: 12, border: `1px solid ${t.border}` }}>
                <ShoppingCart size={64} strokeWidth={1} color={t.textMuted} />
                <div style={{ fontSize: 18, color: t.textSecondary, marginTop: 20 }}>Coșul este gol</div>
                <button onClick={() => setView('catalog')}
                  style={{ marginTop: 24, padding: '12px 28px', background: t.btnPrimary, border: 'none', borderRadius: 8, color: '#fff',
                    fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Package size={18} strokeWidth={1} /> Înapoi la catalog
                </button>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {cart.map(item => (
                    <div key={item.sku} style={{ background: t.bgCard, borderRadius: 10, padding: 20, border: `1px solid ${t.border}` }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, marginBottom: 4, color: t.text }}>{item.name}</div>
                          <div style={{ fontSize: 13, color: t.textSecondary }}>
                            {item.qty} {item.uom_base} × {formatRON(item.price_list_ron)}
                          </div>
                          {/* Customer input for conformity */}
                          {item.customerInput && (
                            <div style={{ fontSize: 12, color: t.textMuted, marginTop: 4, fontStyle: 'italic' }}>
                              Suprafață client: {item.customerInput} {item.inputUnit}
                            </div>
                          )}
                        </div>
                        <div style={{ textAlign: 'right', marginRight: 16 }}>
                          <div style={{ fontSize: 18, fontWeight: 700, color: t.red }}>{formatRON(item.qty * item.price_list_ron)}</div>
                        </div>
                        <button onClick={() => removeFromCart(item.sku)}
                          style={{ width: 36, height: 36, background: t.bgInput, border: `1px solid ${t.border}`, borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Trash2 size={18} strokeWidth={1} color={t.textSecondary} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 24, background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 12, padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, color: t.textSecondary }}>
                    <span>Subtotal (fără TVA)</span>
                    <span style={{ fontWeight: 600, color: t.text }}>{formatRON(cartTotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, color: t.textSecondary }}>
                    <span>TVA (19%)</span>
                    <span style={{ fontWeight: 600, color: t.text }}>{formatRON(cartTotal * 0.19)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 16, borderTop: `1px solid ${t.border}` }}>
                    <span style={{ fontSize: 16, fontWeight: 600, color: t.text }}>TOTAL</span>
                    <span style={{ fontSize: 26, fontWeight: 700, color: t.red }}>{formatRON(cartTotalWithVAT)}</span>
                  </div>
                  
                  <button style={{ width: '100%', marginTop: 20, padding: '14px', background: t.btnPrimary, border: 'none', borderRadius: 8, color: '#fff',
                    fontWeight: 600, fontSize: 15, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                    <Mail size={20} strokeWidth={1} /> Trimite cerere ofertă
                  </button>
                  
                  {/* Summary for quote request */}
                  <div style={{ marginTop: 20, padding: 16, background: t.bgInput, borderRadius: 8, fontSize: 12, color: t.textMuted }}>
                    <div style={{ fontWeight: 600, marginBottom: 8, color: t.textSecondary }}>Rezumat cerere:</div>
                    {cart.map(item => (
                      <div key={item.sku} style={{ marginBottom: 4 }}>
                        • {item.name}: {item.customerInput} {item.inputUnit} → {item.qty} {item.uom_base}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      <footer style={{ marginTop: 60, padding: '32px 24px', borderTop: `1px solid ${t.border}`, background: t.bgCard }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <HeaderTitle isDark={isDark} />
            <div style={{ fontSize: 12, color: t.textMuted, marginTop: 8 }}>Portal Client · Demo MVP</div>
          </div>
          <div style={{ display: 'flex', gap: 24, fontSize: 13, color: t.textSecondary }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Phone size={14} strokeWidth={1} /> Contact</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MapPin size={14} strokeWidth={1} /> Locație</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Mail size={14} strokeWidth={1} /> Email</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
