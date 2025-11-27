import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <section className="bg-blue-500 text-white py-24">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Learn and Grow with Courses
        </h1>
        <p className="text-lg md:text-2xl mb-8">
          Explore top-notch courses and boost your skills online.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/items" className="btn btn-primary btn-lg">
            Browse Courses
          </Link>
          <Link href="/login" className="btn btn-outline btn-lg">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Banner;
