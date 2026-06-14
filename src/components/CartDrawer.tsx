'use client';

import React from 'react';
import { X, ShoppingBag, Heart, Trash2, Plus, Minus, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  quantity: number;
}

export interface WishlistItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  wishlistItems: WishlistItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemoveFromCart: (id: number) => void;
  onAddToCart: (item: any) => void;
  onRemoveFromWishlist: (id: number) => void;
  onClearCart: () => void;
  activeTab: 'cart' | 'wishlist';
  setActiveTab: (tab: 'cart' | 'wishlist') => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  wishlistItems,
  onUpdateQuantity,
  onRemoveFromCart,
  onAddToCart,
  onRemoveFromWishlist,
  onClearCart,
  activeTab,
  setActiveTab,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% GST
  const delivery = subtotal > 499 ? 0 : 49;
  const total = subtotal === 0 ? 0 : subtotal + tax + delivery;

  const handleCheckout = () => {
    // Checkout animation and logic
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#cfa87b', '#f5e6c4', '#ffffff', '#261610']
    });

    alert(`☕ Thank you for ordering from CAFFINO!\nYour handcrafted coffee is being freshly roasted and brewed.\nOrder Total: ₹${total.toLocaleString('en-IN')}`);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Background Overlay */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div className="absolute inset-y-0 right-0 pl-10 max-w-full flex">
        <div className="w-screen max-w-md glass-caffino border-l border-accent/20 flex flex-col justify-between animate-slide-left shadow-2xl relative">
          
          {/* Header */}
          <div className="p-6 border-b border-accent/10 flex items-center justify-between">
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveTab('cart')}
                className={`font-heading text-lg font-bold pb-2 relative flex items-center gap-2 cursor-pointer ${
                  activeTab === 'cart' ? 'text-accent' : 'text-muted hover:text-foreground'
                }`}
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                Cart ({cartItems.reduce((a, b) => a + b.quantity, 0)})
                {activeTab === 'cart' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" />
                )}
              </button>
              <button 
                onClick={() => setActiveTab('wishlist')}
                className={`font-heading text-lg font-bold pb-2 relative flex items-center gap-2 cursor-pointer ${
                  activeTab === 'wishlist' ? 'text-accent' : 'text-muted hover:text-foreground'
                }`}
              >
                <Heart className="w-4.5 h-4.5" />
                Favorites ({wishlistItems.length})
                {activeTab === 'wishlist' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" />
                )}
              </button>
            </div>
            
            <button 
              onClick={onClose}
              className="p-2 text-muted hover:text-accent rounded-full hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart View */}
          {activeTab === 'cart' ? (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center text-accent">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground">Your cart is empty</h3>
                    <p className="text-xs text-muted max-w-xs mt-1">
                      Explore our premium menu and add your favorite handcrafted coffees.
                    </p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-accent text-background font-accent-style font-bold text-xs uppercase tracking-wider hover:bg-accent-hover transition-luxury cursor-pointer"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-accent/10">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                      {/* Product Thumbnail (Rendered via Styled Div or SVG representation to be extremely light & bulletproof) */}
                      <div className="w-20 h-20 rounded-xl bg-secondary flex items-center justify-center text-accent border border-accent/10 relative shrink-0 overflow-hidden">
                        <span className="text-3xl">{item.image}</span>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-heading text-sm font-bold text-foreground truncate">{item.name}</h4>
                            <button 
                              onClick={() => onRemoveFromCart(item.id)}
                              className="text-muted hover:text-red-400 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[10px] text-muted truncate mt-0.5">{item.description}</p>
                        </div>

                        <div className="flex justify-between items-center mt-2">
                          {/* Unit price */}
                          <span className="font-accent-style text-xs font-bold text-accent">
                            ₹{item.price}
                          </span>

                          {/* Quantity adjust */}
                          <div className="flex items-center border border-accent/20 rounded-full bg-black/40">
                            <button 
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="p-1 px-2 text-muted hover:text-accent cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-accent-style text-xs font-bold text-foreground px-2">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="p-1 px-2 text-muted hover:text-accent cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* Wishlist View */
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {wishlistItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center text-accent">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground">No favorites saved</h3>
                    <p className="text-xs text-muted max-w-xs mt-1">
                      Tap the heart icon on any coffee card to save it to your favorites list.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-accent/10">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                      <div className="w-16 h-16 rounded-xl bg-secondary flex items-center justify-center text-accent border border-accent/10 shrink-0">
                        <span className="text-2xl">{item.image}</span>
                      </div>

                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-heading text-sm font-bold text-foreground truncate">{item.name}</h4>
                            <button 
                              onClick={() => onRemoveFromWishlist(item.id)}
                              className="text-muted hover:text-accent p-1 cursor-pointer"
                            >
                              <Heart className="w-3.5 h-3.5 fill-accent text-accent" />
                            </button>
                          </div>
                          <p className="text-[10px] text-muted truncate mt-0.5">{item.description}</p>
                        </div>

                        <div className="flex justify-between items-center mt-2">
                          <span className="font-accent-style text-xs font-bold text-accent">
                            ₹{item.price}
                          </span>

                          <button 
                            onClick={() => {
                              onAddToCart(item);
                              setActiveTab('cart');
                            }}
                            className="px-3 py-1 rounded-full bg-accent text-background font-accent-style font-bold text-[9px] uppercase tracking-wider hover:bg-accent-hover transition-luxury flex items-center gap-1 cursor-pointer"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Footer calculation & checkout */}
          {activeTab === 'cart' && cartItems.length > 0 && (
            <div className="p-6 border-t border-accent/10 bg-black/30 space-y-4">
              <div className="space-y-2.5">
                <div className="flex justify-between text-xs text-muted">
                  <span>Subtotal</span>
                  <span className="font-accent-style">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>GST (5%)</span>
                  <span className="font-accent-style">₹{tax}</span>
                </div>
                <div className="flex justify-between text-xs text-muted">
                  <span>Delivery Charge</span>
                  <span className="font-accent-style">
                    {delivery === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `₹${delivery}`}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-[9px] text-accent/80 leading-normal">
                    💡 Add ₹{500 - subtotal} more for FREE shipping!
                  </p>
                )}
                <div className="border-t border-accent/10 pt-3 flex justify-between text-sm font-bold text-foreground">
                  <span>Order Total</span>
                  <span className="font-accent-style text-accent text-base">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-full bg-gradient-to-r from-accent to-accent-hover text-background font-accent-style font-black text-xs uppercase tracking-widest hover:scale-[1.01] transition-luxury flex items-center justify-center gap-2 shadow-lg shadow-accent/15 cursor-pointer hover:shadow-accent/25"
              >
                <Sparkles className="w-4.5 h-4.5 fill-background" />
                Place Order
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
