import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';

interface ProductInfo {
  name: string;
  price: string;
  image: string;
  description: string;
  composition: string[];
  usage: string[];
  benefits: string[];
  brewingInstructions: string[];
}

const productData: Record<string, ProductInfo> = {
  frappe: {
    name: "Frappe",
    price: "85.41",
    image: "https://cdn.builder.io/api/v1/image/assets%2F90e59d9ce9ec4a9481a64b894657556b%2F621681e618494cae97106d11d304f44f",
    description: "Discover Brazil Bio – Fazenda Dutra and be captivated by its perfect balance of sweetness, body, and freshness. This exceptional coffee stands out for its enveloping aroma and remarkable flavor complexity. The fragrance reveals intense notes of chocolate and caramel, while the cup offers a smooth and velvety body, a well-balanced sweetness, and a pleasant citric acidity that enhances its freshness.",
    composition: [
      "High-quality coffee from Matas de Minas region",
      "Premium Arabica beans",
      "Chocolate and caramel aromatic notes",
      "Organic and certified farming",
      "Family-owned farm tradition since 1950",
      "Award-winning quality (80+ awards)"
    ],
    usage: [
      "Perfect for Moka/Espresso preparation",
      "Ideal for those who love complex flavors",
      "Great for experiencing Brazilian coffee tradition",
      "Excellent for sustainable coffee enthusiasts"
    ],
    benefits: [
      "Rich aromatic profile with chocolate notes",
      "Smooth and velvety body",
      "Well-balanced sweetness",
      "Pleasant citric acidity for freshness",
      "Sustainably and organically grown"
    ],
    brewingInstructions: [
      "Use espresso or moka pot preparation",
      "Grind beans to medium-fine consistency",
      "Water temperature: 90-95°C",
      "Extraction time: 25-30 seconds for espresso",
      "Enjoy the chocolate and caramel notes",
      "Best served in preheated cups"
    ]
  },
  black: {
    name: "Black",
    price: "85.41",
    image: "https://cdn.builder.io/api/v1/image/assets%2F90e59d9ce9ec4a9481a64b894657556b%2Fe0a2d4adcf8143c9bbd4a93aac1438ca",
    description: "India Monsooned is a full-bodied coffee with a delicate and slightly spicy aroma. An intense coffee, with a true Neapolitan tradition! During the monsoon exposure, this coffee undergoes natural alterations that turn its initial greenish color to yellowish-white, giving it a particular taste that is extremely sought after today.",
    composition: [
      "India Monsooned coffee beans",
      "Average sieve 16, NY2 grade quality",
      "Fine wood and caramel aromatic notes",
      "Natural monsoon processing",
      "Traditional harvesting methods",
      "Yellowish-white aged appearance"
    ],
    usage: [
      "Perfect for espresso preparation",
      "Ideal for Neapolitan coffee tradition",
      "Great for those who love strong coffee",
      "Excellent for dark roast enthusiasts"
    ],
    benefits: [
      "Very strong body and marked character",
      "Clear sensations of wood and dark caramel",
      "Minimal acidity for smooth drinking",
      "Traditional monsoon processing unique flavor",
      "Rich, full-bodied experience"
    ],
    brewingInstructions: [
      "Best roasted for espresso (agtron 50-55)",
      "Use espresso machine or moka pot",
      "Grind fine for espresso extraction",
      "Extract with dark brown crema",
      "Enjoy the wood and caramel notes",
      "Not recommended for filter brewing"
    ]
  },
  nitro: {
    name: "Nitro",
    price: "85.41",
    image: "https://cdn.builder.io/api/v1/image/assets%2F90e59d9ce9ec4a9481a64b894657556b%2F71835b123c7c4da4a70a3d4b1a1bf5bb",
    description: "High altitude is the realm of quality coffees. Experience the famous Jamaica Blue Mountain, grown in the magnificent Blue Mountains chain that rises over 2,500 meters above sea level. The longer maturation process (over ten months) produces larger grains with greater complexity and concentration of flavors, featuring vanilla, almonds, cocoa, and melted butter notes.",
    composition: [
      "Jamaica Blue Mountain coffee beans",
      "18-19 sieve, premium grade quality",
      "High altitude grown (1000-2000 meters)",
      "Vanilla, almonds, cocoa, melted butter notes",
      "Slow maturation process (10+ months)",
      "Government regulated production"
    ],
    usage: [
      "Perfect for espresso and filter brewing",
      "Ideal for special occasions",
      "Great for coffee connoisseurs",
      "Excellent for both hot and cold preparation"
    ],
    benefits: [
      "Full-bodied with marked sweetness",
      "Balanced bitter and acidity",
      "Complex aromatic profile",
      "Elegant and fruity when filter brewed",
      "Premium quality from regulated production"
    ],
    brewingInstructions: [
      "For espresso: agtron 50-55 roast level",
      "For filter: agtron 65-70 (full city) roast",
      "Espresso: enjoy cocoa and toasted sensations",
      "Filter: experience fruity notes (mango, peach)",
      "Water temperature: 90-96°C",
      "Grind according to brewing method"
    ]
  },
  white: {
    name: "White",
    price: "85.41",
    image: "https://cdn.builder.io/api/v1/image/assets%2F90e59d9ce9ec4a9481a64b894657556b%2Fbb558db59c8a4312bf6c13afc91c04be",
    description: "A smooth and creamy coffee beverage combining our premium espresso with steamed milk and a touch of sweetness. The perfect balance of coffee strength and milk smoothness for a comforting experience.",
    composition: [
      "Premium espresso blend",
      "Fresh steamed milk",
      "Natural vanilla syrup",
      "Organic white sugar",
      "Microfoam milk texture",
      "Optional: cinnamon powder"
    ],
    usage: [
      "Perfect morning comfort drink",
      "Ideal for coffee beginners",
      "Great with breakfast pastries",
      "Excellent evening relaxation drink"
    ],
    benefits: [
      "Balanced caffeine content",
      "Calcium and protein from milk",
      "Easier on sensitive stomachs",
      "Comforting and warming",
      "Good source of energy"
    ],
    brewingInstructions: [
      "Pull double shot of espresso",
      "Steam milk to 150-160°F",
      "Add vanilla syrup to taste",
      "Create microfoam texture",
      "Pour steamed milk over espresso",
      "Top with light foam and serve"
    ]
  },
  brew: {
    name: "Brew",
    price: "85.41",
    image: "https://cdn.builder.io/api/v1/image/assets%2F90e59d9ce9ec4a9481a64b894657556b%2Fac632d82fc184d5fada2fb1e9c908436",
    description: "Our signature traditional brew coffee, carefully crafted using time-honored brewing methods. This classic preparation highlights the natural flavors and aromas of our premium coffee beans.",
    composition: [
      "Premium medium roast coffee beans",
      "Arabica and Robusta blend",
      "Traditional grinding method",
      "Filtered spring water",
      "Optimal extraction time",
      "Natural coffee oils preserved"
    ],
    usage: [
      "Perfect daily coffee routine",
      "Ideal for office environments",
      "Great for sharing with friends",
      "Excellent with meals"
    ],
    benefits: [
      "Balanced caffeine levels",
      "Rich complex flavor profile",
      "Natural antioxidants",
      "Supports alertness",
      "Traditional coffee experience"
    ],
    brewingInstructions: [
      "Use medium grind coffee",
      "Ratio: 1 tablespoon per 6 oz water",
      "Water temperature: 200°F",
      "Brewing time: 5-6 minutes",
      "Stir once during brewing",
      "Serve hot in preheated cup"
    ]
  },
  mocha: {
    name: "Mocha",
    price: "85.41",
    image: "https://cdn.builder.io/api/v1/image/assets%2F90e59d9ce9ec4a9481a64b894657556b%2Fd562b786f55f4da98a48576f9d30ded3",
    description: "An indulgent combination of rich espresso and premium chocolate, topped with steamed milk and whipped cream. Our mocha offers the perfect marriage of coffee and chocolate flavors.",
    composition: [
      "Premium espresso shots",
      "Belgian dark chocolate syrup",
      "Fresh steamed milk",
      "Whipped cream topping",
      "Cocoa powder dusting",
      "Natural chocolate extract"
    ],
    usage: [
      "Perfect dessert beverage",
      "Ideal afternoon treat",
      "Great for chocolate lovers",
      "Excellent special occasion drink"
    ],
    benefits: [
      "Moderate caffeine content",
      "Antioxidants from chocolate",
      "Mood-boosting properties",
      "Calcium from milk",
      "Natural energy boost"
    ],
    brewingInstructions: [
      "Pull double shot of espresso",
      "Add chocolate syrup while hot",
      "Steam milk to creamy consistency",
      "Pour steamed milk over mixture",
      "Top with whipped cream",
      "Dust with cocoa powder"
    ]
  }
};

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const { addToCart, showWarning, hideWarning, cartItem } = useCart();
  
  if (!productId || !productData[productId]) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-[1400px] mx-auto px-4 py-16 text-center">
          <h1 className="font-oswald font-bold text-4xl uppercase mb-4">Product Not Found</h1>
          <Link to="/shop" className="inline-block border border-black rounded-md px-8 py-3 font-semibold uppercase hover:bg-black hover:text-background transition-colors">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const product = productData[productId];

  const handleAddToCart = () => {
    if (product) {
      const success = addToCart({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image
      });

      if (success) {
        // Successfully added to cart
      }
    }
  };

  const handleReplaceItem = () => {
    if (product) {
      addToCart({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image
      });
      hideWarning();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md mx-4 border-4 border-amber-800">
            <h3 className="font-oswald font-bold text-2xl uppercase mb-4 text-center">
              Cart Limit Reached
            </h3>
            <p className="text-gray-700 mb-6 text-center">
              You can only have 1 item in your cart for the FREE sample. Would you like to replace
              "<strong>{cartItem?.name}</strong>" with "<strong>{product.name}</strong>"?
            </p>
            <div className="flex gap-4">
              <button
                onClick={hideWarning}
                className="flex-1 border-2 border-gray-400 text-gray-600 px-4 py-3 font-semibold uppercase hover:bg-gray-100 transition-colors rounded-md"
              >
                Keep Current
              </button>
              <button
                onClick={handleReplaceItem}
                className="flex-1 bg-amber-800 hover:bg-amber-900 text-white px-4 py-3 font-semibold uppercase transition-colors rounded-md"
              >
                Replace Item
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1400px] mx-auto px-4 py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link to="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/shop" className="hover:underline">Shop</Link>
          <span className="mx-2">/</span>
          <span className="font-semibold">{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          {/* Product Image */}
          <div className="text-center">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-w-md mx-auto h-auto"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-amber-100 border-4 border-amber-800 rounded-xl p-6 mb-6">
              <div className="text-center">
                <div className="bg-amber-800 text-white px-4 py-2 rounded-full font-bold text-lg mb-4 inline-block">
                  FREE SAMPLE OFFER
                </div>
                <h2 className="font-oswald font-bold text-3xl uppercase text-amber-800 mb-3">
                  Get This Coffee 100% FREE!
                </h2>
                <p className="text-amber-800 font-semibold text-lg">
                  Try a full 250g package of {product.name} coffee absolutely free - no shipping costs, no hidden fees!
                </p>
              </div>
            </div>

            <h1 className="font-oswald font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase mb-4">{product.name}</h1>

            <div className="mb-8">
              <h2 className="font-oswald font-bold text-2xl uppercase mb-4">Description</h2>
              <p className="text-lg leading-relaxed">{product.description}</p>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="bg-amber-800 hover:bg-amber-900 text-white px-12 py-4 font-bold uppercase transition-colors rounded-md text-xl"
              >
                CLAIM YOUR FREE 250g PACKAGE
              </button>
            </div>

            <div className="bg-amber-100 border-2 border-amber-800 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-lg mb-3">Limited Time Offer Details:</h3>
              <ul className="space-y-2 text-sm">
                <li>• Full 250g package (15-20 cups of coffee)</li>
                <li>• Completely free shipping worldwide</li>
                <li>• No subscriptions or future obligations</li>
                <li>• Premium quality coffee, same as our paying customers</li>
                <li>• Delivered in 3-5 business days</li>
                <li>• Limited to 1 free package per household</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Composition */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Composition</h3>
            <ul className="space-y-2">
              {product.composition.map((item, index) => (
                <li key={index} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>

          {/* Usage */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Usage</h3>
            <ul className="space-y-2">
              {product.usage.map((item, index) => (
                <li key={index} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Benefits</h3>
            <ul className="space-y-2">
              {product.benefits.map((item, index) => (
                <li key={index} className="text-sm">{item}</li>
              ))}
            </ul>
          </div>

          {/* Brewing Instructions */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-oswald font-bold text-xl uppercase mb-4">Brewing Instructions</h3>
            <ol className="space-y-2">
              {product.brewingInstructions.map((step, index) => (
                <li key={index} className="text-sm">
                  <span className="font-semibold">{index + 1}. </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Back to Shop Button */}
        <div className="text-center mt-16">
          <Link 
            to="/" 
            className="inline-block border border-black rounded-md px-12 py-4 font-semibold uppercase hover:bg-black hover:text-background transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
