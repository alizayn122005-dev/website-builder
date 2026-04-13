import { X, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart({ open, onClose }) {
  const { items, add, dec, remove, total, clear } = useCart()

  const handleCheckout = () => {
    if (items.length === 0) return
    const text = `Hi Cock 'N' Bull! I'd like to place an order:%0A%0A` + 
      items.map(i => `${i.qty}x ${i.name} (PKR ${(i.price * i.qty).toLocaleString()})`).join('%0A') +
      `%0A%0ATotal: PKR ${total.toLocaleString()}%0A%0APlease let me know the delivery time.`
      
    window.open(`https://wa.me/92425290491?text=${text}`, '_blank')
    clear()
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md z-[70] bg-[#0F0F0F] border-l border-white/8 flex flex-col transition-transform duration-400 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
          <div>
            <h2 className="text-white font-extrabold text-lg tracking-wide">Your Order</h2>
            <p className="text-gray-500 text-xs mt-0.5 font-['JetBrains_Mono']">
              {items.length === 0 ? 'Empty' : `${items.reduce((s, i) => s + i.qty, 0)} item${items.reduce((s, i) => s + i.qty, 0) !== 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-white transition-colors rounded-full hover:bg-white/5"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={48} className="text-gray-700" />
              <p className="text-gray-500 text-sm">Your cart is empty.</p>
              <button
                onClick={onClose}
                className="text-orange-500 text-sm font-semibold hover:underline"
              >
                Browse the menu →
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 bg-[#1A1A1A] rounded-2xl p-3 border border-white/5"
              >
                {/* Thumb */}
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold leading-tight truncate">{item.name}</p>
                  <p className="text-orange-500 text-xs font-bold mt-0.5">
                    PKR {(item.price * item.qty).toLocaleString()}
                  </p>
                </div>

                {/* Qty controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => dec(item.id)}
                    className="w-7 h-7 rounded-full bg-white/8 hover:bg-orange-500/20 text-gray-400 hover:text-orange-500 flex items-center justify-center transition-colors"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-white text-sm font-bold w-5 text-center">{item.qty}</span>
                  <button
                    onClick={() => add(item)}
                    className="w-7 h-7 rounded-full bg-orange-500/20 hover:bg-orange-500 text-orange-500 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Plus size={12} />
                  </button>
                </div>

                {/* Remove */}
                <button
                  onClick={() => remove(item.id)}
                  className="p-1 text-gray-600 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-white/8 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 text-sm">Subtotal</span>
              <span className="text-white font-extrabold text-lg">PKR {total.toLocaleString()}</span>
            </div>
            <p className="text-green-500 text-xs font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              Free home delivery included
            </p>
            <button
              onClick={handleCheckout}
              className="w-full relative overflow-hidden bg-orange-500 text-white font-extrabold py-4 rounded-2xl group tracking-wide"
              style={{ transition: 'transform 300ms cubic-bezier(0.25,0.46,0.45,0.94)' }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <span className="absolute inset-0 bg-amber-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <span className="relative">Place Order</span>
            </button>
            <button
              onClick={clear}
              className="w-full text-gray-600 text-xs hover:text-red-400 transition-colors py-1"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
