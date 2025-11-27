import React from "react";

const Features = () => {
  const features = [
    {
      title: "Interactive Courses",
      desc: "Engaging content with practical exercises.",
    },
    { title: "Expert Instructors", desc: "Learn from industry professionals." },
    { title: "Flexible Learning", desc: "Access courses anytime, anywhere." },
    { title: "Certification", desc: "Get recognized for your skills." },
  ];
  return (
    <div>
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Our Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="card bg-white shadow-lg p-6 rounded hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
