"use client";

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-pink-600 mb-4">About BloomAura</h2>
      <p className="text-lg mb-6">
        BloomAura began as a small garden and blossomed into a passion project celebrating nature’s art.
        Our mission is to spread happiness, one flower at a time.
      </p>
      <img
        src="gardener.jpg"
        alt="Gardeners"
        className="rounded-2xl shadow-md mx-auto max-w-lg"
      />
    </div>
  );
}
