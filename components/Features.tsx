import React from "react";

const features = [
  {
    title: "Industry Experts",
    description: "Learn from top mentors and professionals.",
  },
  {
    title: "Certification",
    description: "Get globally recognized certifications.",
  },
  {
    title: "Flexible Learning",
    description: "Learn anytime and anywhere.",
  },
];

const Features = () => {
  return (
    <section className="grid md:grid-cols-3 gap-8 p-10">

      {features.map((item, index) => (
        <div
          key={index}
          className="shadow-lg rounded-xl p-8 text-center hover:scale-105 duration-300 bg-white"
        >

          <h2 className="text-2xl font-bold mb-4">
            {item.title}
          </h2>

          <p className="text-gray-600">
            {item.description}
          </p>

        </div>
      ))}

    </section>
  );
};

export default Features;