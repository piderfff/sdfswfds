import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItem, removeFromCart } = useCart();

  if (!cartItem) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-[800px] mx-auto px-4 py-16 text-center">
          <h1 className="font-oswald font-bold text-4xl uppercase mb-6">Your Cart is Empty</h1>
          <p className="text-lg mb-8">Add a coffee to your cart to get your free sample.</p>
          <Link
            to="/shop"
            className="inline-block bg-amber-800 hover:bg-amber-900 text-white px-8 py-3 font-bold uppercase transition-colors rounded-md"
          >
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-[1000px] mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="font-oswald font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl uppercase mb-4">Your Cart</h1>
          <p className="text-lg text-gray-700">Review your free sample before checkout</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="font-oswald font-bold text-2xl uppercase mb-6 border-b border-gray-200 pb-3">
                Your Free Sample
              </h2>
              
              <div className="flex items-center gap-6">
                <img
                  src={cartItem.image}
                  alt={cartItem.name}
                  className="w-24 h-24 object-contain"
                />
                <div className="flex-1">
                  <h3 className="font-oswald font-bold text-3xl uppercase mb-2">{cartItem.name}</h3>
                  <p className="text-gray-600 mb-2">250g Premium Coffee Package</p>
                  <p className="text-amber-800 font-bold text-lg">FREE SAMPLE</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-2xl font-bold text-amber-800">FREE</span>
                  </div>
                </div>
                <button
                  onClick={removeFromCart}
                  className="text-red-600 hover:text-red-800 font-semibold uppercase px-4 py-2 border border-red-600 rounded-md hover:bg-red-50 transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Free Sample Information */}
            <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-6 mt-6">
              <h3 className="font-oswald font-bold text-2xl uppercase text-amber-800 mb-4">
                What You're Getting
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold mb-2">Package Details:</h4>
                  <ul className="text-sm space-y-1 text-amber-800">
                    <li>• Full 250g premium coffee package</li>
                    <li>• Same quality as our paying customers</li>
                    <li>• Enough for 15-20 cups of coffee</li>
                    <li>• Professionally roasted and packed</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Delivery Details:</h4>
                  <ul className="text-sm space-y-1 text-amber-800">
                    <li>• Completely free worldwide shipping</li>
                    <li>• Delivered in 3-5 business days</li>
                    <li>• No hidden costs or fees</li>
                    <li>• Professional packaging</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Fraud Prevention Notice */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mt-6">
              <h3 className="font-bold text-lg text-blue-800 mb-3">Security Notice</h3>
              <p className="text-blue-700 text-sm leading-relaxed">
                <strong>To prevent fraud and ensure secure delivery</strong>, we use bank card verification during checkout. 
                This is a standard security measure used by reputable companies worldwide. <strong>No charges will be made to your card</strong> - 
                this is purely for verification purposes to protect both you and us from fraudulent activities.
              </p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-8">
              <h2 className="font-oswald font-bold text-2xl uppercase mb-6 border-b border-gray-200 pb-3">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span className="text-amber-800 font-bold">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes:</span>
                  <span className="text-amber-800 font-bold">FREE</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-4">
                  <div className="flex justify-between text-2xl font-bold">
                    <span>Total:</span>
                    <span className="text-amber-800">FREE</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  to="/checkout"
                  className="w-full bg-amber-800 hover:bg-amber-900 text-white px-6 py-4 font-bold text-xl uppercase transition-colors rounded-md text-center block"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  className="w-full border-2 border-gray-400 text-gray-600 px-6 py-3 font-semibold uppercase hover:bg-gray-100 transition-colors rounded-md text-center block"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-bold mb-3">Why Free Sample?</h4>
                <p className="text-sm text-gray-700 leading-relaxed">
                  We're confident you'll love our premium coffee quality. 
                  This free sample lets you experience our coffee without any risk or commitment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
