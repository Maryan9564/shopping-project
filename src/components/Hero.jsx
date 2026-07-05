// import heroImage from "../assets/image/heroImage.png";

function Hero() {
  return (
    <section className="bg-gray-100 min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>

          <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-medium">
            New Collection 2026
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
            Discover Amazing
            <br />
            Products
          </h1>

          <p className="text-gray-600 mt-6 text-lg max-w-lg">
            Shop the latest fashion, electronics and accessories
            with the best prices and fast delivery.
          </p>

          <div className="flex gap-4 mt-8">

            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Shop Now
            </button>

            <button className="border border-purple-600 text-purple-600 px-6 py-3 rounded-lg hover:bg-purple-600 hover:text-white transition">
              Learn More
            </button>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">
<img
  src="https://cdn-icons-png.flaticon.com/512/3514/3514491.png"
  alt="E-commerce"
  className="w-full max-w-md"
/>

        </div>

      </div>
    </section>
  );
}

export default Hero;