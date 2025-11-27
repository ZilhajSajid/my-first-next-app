import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <section className="bg-blue-500 text-white py-24">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Learn and Grow with Knowledge
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          Discover, read, and manage your favorite books in one elegant digital
          library. Explore collections or create your own bookshelf today.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/add-product" className="btn btn-primary btn-lg">
            Browse Books
          </Link>
          <Link href="/add-product" className="btn btn-outline btn-lg">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;
