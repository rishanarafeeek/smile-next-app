import PageWrapper from "@/components/PageWrapper";

export const metadata = {
  title: "About Us of SMILEI",
  description: "Learn more about SMILEI ecommerce platform.",
};

export default function About() {
  return (
    <PageWrapper>
      <section className="max-w-5xl mx-auto py-20 px-6">

        {/* Heading */}
        <h1 className="text-4xl font-extrabold mb-8 text-center text-[#5C4033]">
          About <span className="text-amber-600">SMILEI</span>
        </h1>

        {/* Description */}
        <p className="text-gray-700 text-lg leading-relaxed mb-10 text-center max-w-3xl mx-auto">
          SMILEI is a modern e-commerce platform designed to provide 
          a smooth and premium online shopping experience. We offer 
          a wide range of carefully selected products including 
          electronics, fashion, and lifestyle essentials — all at 
          competitive prices with fast and secure delivery.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-12 text-center">

          <div className="p-8 bg-[#FAF3E0] border border-[#E0C3A3] rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h3 className="text-xl font-semibold mb-3 text-[#5C4033]">
              🚚 Fast Delivery
            </h3>
            <p className="text-gray-600">
              Reliable and quick delivery services ensuring your 
              products reach safely and on time.
            </p>
          </div>

          <div className="p-8 bg-[#FAF3E0] border border-[#E0C3A3] rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h3 className="text-xl font-semibold mb-3 text-[#5C4033]">
              🔒 Secure Payments
            </h3>
            <p className="text-gray-600">
              Advanced security systems protect your transactions 
              and personal information.
            </p>
          </div>

          <div className="p-8 bg-[#FAF3E0] border border-[#E0C3A3] rounded-xl shadow-md hover:shadow-xl transition duration-300">
            <h3 className="text-xl font-semibold mb-3 text-[#5C4033]">
              ⭐ Quality Products
            </h3>
            <p className="text-gray-600">
              Premium quality products selected carefully to 
              deliver value and satisfaction.
            </p>
          </div>

        </div>

      </section>
    </PageWrapper>
  );
}