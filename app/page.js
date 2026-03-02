import Link from "next/link";
import PageWrapper from "@/components/PageWrapper";

export const metadata = {
  title: "Home Page of SMILE",
  description: "Learn more about SMILE ecommerce platform.",
};

export default function Home() {
  return (
    <PageWrapper>
      
      {/* Hero Section */}
      <section className="bg-[#5C4033] text-white text-center py-24 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
          Welcome to <span className="text-amber-300">SMILEi</span>
        </h1>

        <p className="text-lg max-w-2xl mx-auto mb-8 text-gray-200">
          Discover premium quality products at unbeatable prices.
          From electronics to fashion, SMILEi brings you the best 
          online shopping experience with fast delivery and secure checkout.
        </p>

        <Link
          href="/products"
          className="inline-block bg-amber-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-amber-300 transition"
        >
          Shop Now
        </Link>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6 text-[#5C4033]">
          Why Choose SMILEi?
        </h2>

        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          SMILEi is built with modern web technologies to provide 
          a smooth and secure online shopping experience. 
          We focus on quality, affordability, and customer satisfaction.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          <div className="p-8 shadow-md rounded-lg border">
            <h3 className="text-xl font-semibold mb-3 text-[#5C4033]">
              🚀 Fast Delivery
            </h3>
            <p className="text-gray-600">
              Quick and reliable delivery service to get your products 
              to your doorstep safely and on time.
            </p>
          </div>

          <div className="p-8 shadow-md rounded-lg border">
            <h3 className="text-xl font-semibold mb-3 text-[#5C4033]">
              🔒 Secure Payment
            </h3>
            <p className="text-gray-600">
              100% secure checkout with trusted payment gateways 
              ensuring safe transactions every time.
            </p>
          </div>

          <div className="p-8 shadow-md rounded-lg border">
            <h3 className="text-xl font-semibold mb-3 text-[#5C4033]">
              ⭐ Quality Products
            </h3>
            <p className="text-gray-600">
              Carefully selected high-quality products across 
              multiple categories at competitive prices.
            </p>
          </div>

        </div>
      </section>

    </PageWrapper>
  );
}