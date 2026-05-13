'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, Plus, Minus, Trash2, ShoppingCart,
  Check, Tag, MapPin, UtensilsCrossed, Bike,
  ChevronDown
} from 'lucide-react';
import { menuItems, categoryInfo } from '@/data/menu';
import { MenuCategory, MenuItem } from '@/types';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';
import toast from 'react-hot-toast';

const categories: { key: 'all' | MenuCategory; label: string; emoji: string }[] = [
  { key: 'all', label: 'All', emoji: '✨' },
  { key: 'coffee', label: 'Coffee', emoji: '☕' },
  { key: 'cold-drinks', label: 'Cold Drinks', emoji: '🧋' },
  { key: 'pakistani', label: 'Pakistani', emoji: '🍛' },
  { key: 'chinese', label: 'Chinese', emoji: '🍜' },
  { key: 'italian', label: 'Italian', emoji: '🍝' },
  { key: 'turkish', label: 'Turkish', emoji: '🥙' },
  { key: 'desserts', label: 'Desserts', emoji: '🍰' },
];

interface OrderSuccessData {
  id: string;
  orderType: string;
  estimatedTime: string;
}

export default function OrderPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategory>('all');
  const [search, setSearch] = useState('');
  const {
    cart, addItem, removeItem, updateQuantity, clearCart,
    setOrderType, updateCart,
    totalItems, subtotal, deliveryFee, tax, total, isLoaded
  } = useCart();
  const { placeOrder } = useOrders();

  const [promoCode, setPromoCode] = useState('');
  const [successData, setSuccessData] = useState<OrderSuccessData | null>(null);

  const filtered = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== 'all') items = items.filter(i => i.category === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(i => i.name.toLowerCase().includes(q));
    }
    return items;
  }, [activeCategory, search]);

  const handleAddItem = (item: MenuItem) => {
    addItem(item, 1);
    toast.success(`${item.name} added!`, {
      style: { background: '#1C0A00', color: '#F5ECD7', border: '1px solid rgba(201,168,76,0.3)' },
      iconTheme: { primary: '#C9A84C', secondary: '#0D0604' },
    });
  };

  const handlePlaceOrder = () => {
    if (cart.items.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
    if (cart.orderType === 'delivery' && !cart.deliveryAddress?.trim()) {
      toast.error('Please enter a delivery address.');
      return;
    }

    const order = placeOrder(cart.items, cart.orderType, {
      tableNumber: cart.tableNumber,
      deliveryAddress: cart.deliveryAddress,
      specialInstructions: cart.specialInstructions,
      subtotal,
      deliveryFee,
      tax,
      total,
    });

    const estimatedTime = cart.orderType === 'dine-in'
      ? '20–25 minutes'
      : cart.orderType === 'takeaway'
      ? '15–20 minutes'
      : '45–60 minutes';

    setSuccessData({ id: order.id, orderType: cart.orderType, estimatedTime });
    clearCart();
  };

  return (
    <div className="min-h-screen bg-[#0D0604] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <p className="section-label mb-2">ORDER ONLINE</p>
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#F5ECD7]">
            Build Your <span className="text-gold-gradient">Order</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
          {/* Left: Menu */}
          <div>
            {/* Category filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4">
              {categories.map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex-none flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold transition-all duration-200 whitespace-nowrap
                    ${activeCategory === cat.key
                      ? 'bg-[#C9A84C] text-[#0D0604]'
                      : 'border border-[#C9A84C]/20 text-[#9E8A72] hover:text-[#C9A84C]'
                    }`}
                >
                  {cat.emoji} {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E8A72]" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full bg-[#1C0A00] border border-[#C9A84C]/20 rounded pl-9 pr-9 py-3 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/50 text-sm"
              />
              {search && <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E8A72]"><X className="w-4 h-4" /></button>}
            </div>

            {/* Items */}
            <div className="space-y-3">
              {filtered.map(item => {
                const cartItem = cart.items.find(ci => ci.item.id === item.id);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    className="flex items-center gap-4 bg-[#1C0A00]/60 border border-[#C9A84C]/10 rounded p-3 hover:border-[#C9A84C]/30 transition-all"
                  >
                    <div className="relative w-16 h-16 rounded overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#F5ECD7] font-semibold text-sm truncate">{item.cuisineEmoji} {item.name}</h3>
                      <p className="text-[#9E8A72] text-xs truncate">{item.description}</p>
                      <p className="text-[#C9A84C] font-bold text-sm mt-0.5">Rs. {item.price.toLocaleString()}</p>
                    </div>
                    <div className="shrink-0">
                      {cartItem ? (
                        <div className="flex items-center gap-2 bg-[#0D0604] border border-[#C9A84C]/20 rounded-lg overflow-hidden">
                          <button onClick={() => updateQuantity(item.id, cartItem.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/10">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-[#F5ECD7] text-sm font-bold">{cartItem.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, cartItem.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/10">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAddItem(item)}
                          className="w-9 h-9 rounded bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/30 hover:bg-[#C9A84C] hover:text-[#0D0604] transition-all flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: Order summary (sticky) */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-[#1C0A00]/80 border border-[#C9A84C]/15 rounded overflow-hidden">
              {/* Header */}
              <div className="px-6 py-5 border-b border-[#C9A84C]/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShoppingCart className="w-5 h-5 text-[#C9A84C]" />
                  <h2 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-lg">Your Order</h2>
                </div>
                {totalItems > 0 && (
                  <span className="w-6 h-6 rounded bg-[#C9A84C] text-[#0D0604] text-xs font-black flex items-center justify-center">{totalItems}</span>
                )}
              </div>

              <div className="px-6 py-5 space-y-5">
                {/* Order type toggle */}
                <div>
                  <p className="text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-3">Order Type</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['dine-in', 'takeaway', 'delivery'] as const).map(type => {
                      const Icon = type === 'dine-in' ? UtensilsCrossed : type === 'takeaway' ? MapPin : Bike;
                      const label = type === 'dine-in' ? 'Dine In' : type === 'takeaway' ? 'Takeaway' : 'Delivery';
                      return (
                        <button
                          key={type}
                          onClick={() => setOrderType(type)}
                          className={`flex flex-col items-center gap-1.5 py-3 rounded border text-xs font-semibold transition-all
                            ${cart.orderType === type
                              ? 'bg-[#C9A84C]/15 border-[#C9A84C]/50 text-[#C9A84C]'
                              : 'border-[#C9A84C]/15 text-[#9E8A72] hover:text-[#C9A84C]'
                            }`}
                        >
                          <Icon className="w-4 h-4" />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Table number / delivery address */}
                {cart.orderType === 'dine-in' && (
                  <div>
                    <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">Table Number</label>
                    <input
                      value={cart.tableNumber || ''}
                      onChange={e => updateCart({ tableNumber: e.target.value })}
                      placeholder="e.g. Table 5"
                      className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-2.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/50 text-sm"
                    />
                  </div>
                )}
                {cart.orderType === 'delivery' && (
                  <div>
                    <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">Delivery Address</label>
                    <textarea
                      value={cart.deliveryAddress || ''}
                      onChange={e => updateCart({ deliveryAddress: e.target.value })}
                      placeholder="Enter full delivery address..."
                      rows={2}
                      className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-2.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/50 text-sm resize-none"
                    />
                  </div>
                )}

                {/* Cart items */}
                {isLoaded && (
                  <div>
                    {cart.items.length === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-4xl mb-2">🍽️</p>
                        <p className="text-[#9E8A72] text-sm">Your cart is empty</p>
                        <p className="text-[#9E8A72] text-xs mt-1">Add items from the menu</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                        {cart.items.map(ci => (
                          <div key={ci.item.id} className="flex items-center gap-3">
                            <div className="flex-1 min-w-0">
                              <p className="text-[#F5ECD7] text-xs font-semibold truncate">{ci.item.name}</p>
                              <p className="text-[#9E8A72] text-xs">Rs. {ci.item.price.toLocaleString()} × {ci.quantity}</p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-[#C9A84C] text-xs font-bold">Rs. {(ci.item.price * ci.quantity).toLocaleString()}</span>
                              <button onClick={() => removeItem(ci.item.id)} className="text-red-400/70 hover:text-red-400 transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Special instructions */}
                <div>
                  <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">Special Instructions</label>
                  <textarea
                    value={cart.specialInstructions || ''}
                    onChange={e => updateCart({ specialInstructions: e.target.value })}
                    placeholder="Any dietary requirements or special requests..."
                    rows={2}
                    className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-2.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/50 text-sm resize-none"
                  />
                </div>

                {/* Promo code */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9E8A72]" />
                    <input
                      value={promoCode}
                      onChange={e => setPromoCode(e.target.value)}
                      placeholder="Promo code"
                      className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded pl-9 py-2.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/50 text-sm"
                    />
                  </div>
                  <button
                    onClick={() => promoCode && toast('Promo code applied!', { icon: '🎉' })}
                    className="px-4 py-2.5 rounded border border-[#C9A84C]/30 text-[#C9A84C] text-sm font-semibold hover:bg-[#C9A84C]/10 transition-all"
                  >
                    Apply
                  </button>
                </div>

                {/* Price breakdown */}
                <div className="border-t border-[#C9A84C]/10 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#9E8A72]">Subtotal</span>
                    <span className="text-[#F5ECD7]">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-[#9E8A72]">Delivery Fee</span>
                      <span className="text-[#F5ECD7]">Rs. {deliveryFee.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-[#9E8A72]">Tax (5%)</span>
                    <span className="text-[#F5ECD7]">Rs. {tax.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-bold border-t border-[#C9A84C]/15 pt-2 mt-2">
                    <span className="text-[#F5ECD7]">Total</span>
                    <span className="text-[#C9A84C] text-lg font-['Playfair_Display']">Rs. {total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Place order */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handlePlaceOrder}
                  disabled={cart.items.length === 0}
                  className="w-full py-4 rounded bg-[#C9A84C] text-[#0D0604] font-bold text-base hover:bg-[#E8C96A] hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300"
                >
                  Place Order
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky cart bar */}
      {totalItems > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-6">
          <div className="glass-dark rounded p-4 flex items-center justify-between">
            <div>
              <p className="text-[#F5ECD7] font-semibold text-sm">{totalItems} items in cart</p>
              <p className="text-[#C9A84C] font-bold">Rs. {total.toLocaleString()}</p>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="px-6 py-3 rounded bg-[#C9A84C] text-[#0D0604] font-bold text-sm hover:bg-[#E8C96A] transition-all"
            >
              Place Order
            </button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      <AnimatePresence>
        {successData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-[#1C0A00] border border-[#C9A84C]/30 rounded p-10 max-w-md w-full text-center"
            >
              {/* Animated checkmark */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', damping: 15 }}
                className="w-20 h-20 rounded bg-[#C9A84C]/10 border-2 border-[#C9A84C] flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-10 h-10 text-[#C9A84C]" />
              </motion.div>

              <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#F5ECD7] mb-2">Order Placed!</h2>
              <p className="text-[#9E8A72] text-sm mb-1">Your order has been received</p>
              <p className="text-[#C9A84C] font-bold text-lg mb-4">{successData.id}</p>

              <div className="bg-[#0D0604] rounded p-4 mb-6 space-y-2 text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-[#9E8A72]">Order Type</span>
                  <span className="text-[#F5ECD7] capitalize font-semibold">{successData.orderType.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#9E8A72]">Estimated Time</span>
                  <span className="text-[#C9A84C] font-semibold">{successData.estimatedTime}</span>
                </div>
              </div>

              <p className="text-[#9E8A72] text-xs mb-6">
                Our team will prepare your order with love. You can track your order at the counter.
              </p>

              <button
                onClick={() => setSuccessData(null)}
                className="w-full py-3.5 rounded bg-[#C9A84C] text-[#0D0604] font-bold hover:bg-[#E8C96A] transition-all"
              >
                Continue Ordering
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
