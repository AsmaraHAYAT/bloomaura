"use client";

export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-pink-600 mb-4">
        Welcome to BloomAura
      </h2>
      <p className="text-lg mb-6">
        Discover nature’s elegance through our flower collection — each bloom a story of beauty and grace.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <img
          src="rose.jpg"
          alt="Rose"
          className="rounded-2xl shadow-md mx-auto"
        />
        <img
          src="tulips.jpg"
          alt="Tulips"
          className="rounded-2xl shadow-md mx-auto"
        />
        <img
          src="sunflower.jpg"
          alt="Sunflower"
          className="rounded-2xl shadow-md mx-auto"
        />
      </div>
    </div>
  );
}
