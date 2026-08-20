import { useState, type FormEvent } from 'react';
import { X, Check, ShieldCheck, CreditCard, Smartphone, Truck, Sparkles, ShoppingBag } from 'lucide-react';
import { type CartItem } from './CartDrawer';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderComplete: (orderData: any) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  items,
  onOrderComplete,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    pincode: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'razorpay_upi' | 'razorpay_card' | 'cod'>(
    'razorpay_upi'
  );
  const [couponCode, setCouponCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [couponError, setCouponError] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [placedOrder, setPlacedOrder] = useState<any | null>(null);

  if (!isOpen) return null;

  const rawSubtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const discountAmount = (rawSubtotal * appliedDiscount) / 100;
  const shippingFee = rawSubtotal >= 2500 ? 0 : 150;
  const grandTotal = Math.max(0, rawSubtotal - discountAmount + shippingFee);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === 'ZEN10' || couponCode.trim().toUpperCase() === 'ZENVASTU10') {
      setAppliedDiscount(10);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon. Try "ZEN10" for 10% off.');
      setAppliedDiscount(0);
    }
  };

  const handleProcessOrder = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const order = {
        orderId: `ZV-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        customer: formData,
        items,
        subtotal: rawSubtotal,
        discount: discountAmount,
        shipping: shippingFee,
        total: grandTotal,
        paymentMethod:
          paymentMethod === 'razorpay_upi'
            ? 'Razorpay UPI (Instant)'
            : paymentMethod === 'razorpay_card'
            ? 'Razorpay Card / NetBanking'
            : 'Cash on Delivery',
        status: 'Confirmed / Processing',
      };

      setPlacedOrder(order);
      setIsProcessing(false);
      onOrderComplete(order);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vastu-forestDark/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="bg-vastu-ivory rounded-sm border border-vastu-border max-w-3xl w-full shadow-2xl overflow-hidden relative max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-vastu-forest text-vastu-ivory p-6 relative border-b border-vastu-gold/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-vastu-gold" />
            <div>
              <h2 className="font-cinzel text-xl sm:text-2xl font-bold">
                {placedOrder ? 'Order Confirmed' : 'Secure Vedic Checkout'}
              </h2>
              <span className="text-[11px] text-vastu-cream/80 font-sans">
                {placedOrder
                  ? 'Your sacred objects are being consecrated for dispatch'
                  : 'Fast, Encrypted & Insured Delivery across India and Worldwide'}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-vastu-ivory/80 hover:text-white hover:bg-vastu-forestLight transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1">
          {placedOrder ? (
            /* Order Success Receipt */
            <div className="space-y-6 animate-fadeIn text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h3 className="font-cinzel text-2xl font-bold text-vastu-forest">
                  Thank You for Your Order!
                </h3>
                <p className="text-xs text-vastu-muted font-sans">
                  Order Reference:{' '}
                  <strong className="text-vastu-charcoal font-mono font-bold">
                    {placedOrder.orderId}
                  </strong>{' '}
                  • Date: {placedOrder.date}
                </p>
              </div>

              <div className="bg-vastu-ivoryDark p-5 rounded border border-vastu-border text-left text-xs font-sans space-y-3">
                <div className="flex justify-between border-b border-vastu-border pb-2">
                  <span className="text-vastu-muted">Deliver To:</span>
                  <span className="font-bold text-vastu-charcoal">
                    {placedOrder.customer.name} ({placedOrder.customer.phone})
                  </span>
                </div>
                <div className="flex justify-between border-b border-vastu-border pb-2">
                  <span className="text-vastu-muted">Shipping Address:</span>
                  <span className="font-medium text-vastu-charcoal text-right max-w-xs">
                    {placedOrder.customer.address}, {placedOrder.customer.city},{' '}
                    {placedOrder.customer.state} - {placedOrder.customer.pincode}
                  </span>
                </div>
                <div className="flex justify-between border-b border-vastu-border pb-2">
                  <span className="text-vastu-muted">Payment:</span>
                  <span className="font-semibold text-emerald-800">
                    {placedOrder.paymentMethod} (Paid ₹{placedOrder.total.toLocaleString('en-IN')})
                  </span>
                </div>

                {/* Items in Order */}
                <div className="pt-2 space-y-2">
                  <span className="text-[11px] font-cinzel font-bold text-vastu-forest block uppercase">
                    Ordered Sacred Artifacts:
                  </span>
                  {placedOrder.items.map((it: CartItem) => (
                    <div
                      key={it.product.id}
                      className="flex items-center justify-between text-xs text-vastu-charcoal"
                    >
                      <span>
                        {it.product.name} × {it.quantity}
                      </span>
                      <span className="font-bold">
                        ₹{(it.product.price * it.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-emerald-800 font-sans">
                ✓ An order confirmation with tracking details has been sent to {placedOrder.customer.email}.
              </p>

              <button
                onClick={onClose}
                className="bg-vastu-forest text-vastu-ivory px-8 py-3 rounded-sm text-xs font-sans font-bold uppercase tracking-wider shadow-vastu"
              >
                Return to Sanctuary
              </button>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleProcessOrder} className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left: Contact & Shipping Address Form */}
                <div className="lg:col-span-7 space-y-4">
                  <span className="text-xs font-cinzel font-bold text-vastu-forest uppercase tracking-wider block">
                    01 · Contact & Delivery Address
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ananya Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                        Phone Number (for Courier & Tracking) *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                      Email Address (for Receipt & Order Status) *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                      Street Address & Landmark *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Flat No, Building Name, Street..."
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Mumbai"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Maharashtra"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-vastu-muted font-sans block mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="400001"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        className="w-full bg-vastu-ivory border border-vastu-border rounded p-2.5 text-xs text-vastu-charcoal font-sans focus:outline-none focus:border-vastu-gold"
                      />
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="pt-4">
                    <span className="text-xs font-cinzel font-bold text-vastu-forest uppercase tracking-wider block mb-2">
                      02 · Select Payment Gateway
                    </span>
                    <div className="space-y-2">
                      <label
                        className={`flex items-center justify-between p-3 rounded border cursor-pointer text-xs font-sans transition-all ${
                          paymentMethod === 'razorpay_upi'
                            ? 'bg-vastu-forest text-vastu-ivory border-vastu-gold font-semibold'
                            : 'bg-vastu-ivory hover:bg-vastu-cream text-vastu-charcoal border-vastu-border'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Smartphone className="w-4 h-4 text-vastu-gold" />
                          <span>Razorpay UPI (Google Pay, PhonePe, Paytm, BHIM)</span>
                        </div>
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'razorpay_upi'}
                          onChange={() => setPaymentMethod('razorpay_upi')}
                          className="accent-vastu-gold"
                        />
                      </label>

                      <label
                        className={`flex items-center justify-between p-3 rounded border cursor-pointer text-xs font-sans transition-all ${
                          paymentMethod === 'razorpay_card'
                            ? 'bg-vastu-forest text-vastu-ivory border-vastu-gold font-semibold'
                            : 'bg-vastu-ivory hover:bg-vastu-cream text-vastu-charcoal border-vastu-border'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <CreditCard className="w-4 h-4 text-vastu-gold" />
                          <span>Credit / Debit Cards & NetBanking</span>
                        </div>
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'razorpay_card'}
                          onChange={() => setPaymentMethod('razorpay_card')}
                          className="accent-vastu-gold"
                        />
                      </label>

                      <label
                        className={`flex items-center justify-between p-3 rounded border cursor-pointer text-xs font-sans transition-all ${
                          paymentMethod === 'cod'
                            ? 'bg-vastu-forest text-vastu-ivory border-vastu-gold font-semibold'
                            : 'bg-vastu-ivory hover:bg-vastu-cream text-vastu-charcoal border-vastu-border'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Truck className="w-4 h-4 text-vastu-gold" />
                          <span>Cash on Delivery / WhatsApp Order Confirmation</span>
                        </div>
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                          className="accent-vastu-gold"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Right: Order Summary */}
                <div className="lg:col-span-5 bg-vastu-ivoryDark p-6 rounded border border-vastu-border flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs font-cinzel font-bold text-vastu-forest uppercase tracking-wider block mb-3">
                      Order Summary ({items.length} items)
                    </span>

                    <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1 divide-y divide-vastu-border/50">
                      {items.map((it) => (
                        <div
                          key={it.product.id}
                          className="pt-2 first:pt-0 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <img
                              src={it.product.image}
                              alt={it.product.name}
                              className="w-8 h-8 rounded object-cover border border-vastu-border flex-shrink-0"
                            />
                            <span className="truncate text-vastu-charcoal font-sans">
                              {it.product.name} × {it.quantity}
                            </span>
                          </div>
                          <span className="font-bold text-vastu-forest font-sans">
                            ₹{(it.product.price * it.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Coupon Input */}
                    <div className="pt-4 border-t border-vastu-border mt-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Promo code (e.g. ZEN10)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 bg-vastu-ivory border border-vastu-border rounded px-3 py-1.5 text-xs text-vastu-charcoal font-sans uppercase focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleApplyCoupon}
                          className="bg-vastu-forest hover:bg-vastu-forestLight text-vastu-ivory px-3 py-1.5 rounded text-xs font-bold font-sans"
                        >
                          Apply
                        </button>
                      </div>
                      {appliedDiscount > 0 && (
                        <span className="text-[10px] text-emerald-700 font-sans mt-1 block">
                          ✓ 10% Sacred Blessing Discount applied!
                        </span>
                      )}
                      {couponError && (
                        <span className="text-[10px] text-rose-600 font-sans mt-1 block">
                          {couponError}
                        </span>
                      )}
                    </div>

                    {/* Price Breakdown */}
                    <div className="pt-4 border-t border-vastu-border space-y-1.5 text-xs font-sans text-vastu-charcoal">
                      <div className="flex justify-between">
                        <span className="text-vastu-muted">Subtotal</span>
                        <span>₹{rawSubtotal.toLocaleString('en-IN')}</span>
                      </div>
                      {appliedDiscount > 0 && (
                        <div className="flex justify-between text-emerald-800">
                          <span>Discount (10%)</span>
                          <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-vastu-muted">Insured Delivery</span>
                        <span className="text-emerald-800 font-medium">
                          {shippingFee === 0 ? 'FREE' : '₹150'}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-vastu-border font-bold text-sm text-vastu-forest">
                        <span>Total Payable</span>
                        <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-vastu-gold hover:bg-vastu-goldLight text-vastu-forestDark py-3.5 px-6 rounded-sm text-xs font-sans font-bold uppercase tracking-wider shadow-vastu flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <span>Connecting to Razorpay...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Pay ₹{grandTotal.toLocaleString('en-IN')} & Confirm</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
