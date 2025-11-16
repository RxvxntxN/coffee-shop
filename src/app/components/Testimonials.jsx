"use client";
import { useSelector } from "react-redux";
import { AiFillStar, AiOutlineStar, AiTwotoneStar } from "react-icons/ai";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    text: "The best coffee shop in town! Their caramel latte is absolutely divine. The atmosphere is perfect for working or catching up with friends.",
    rating: 5,
  },
  {
    id: 2,
    name: "James L.",
    text: "As a coffee connoisseur, I'm very particular about my brew. Brew & Bean never disappoints. Their beans are always fresh and perfectly roasted.",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Emily R.",
    text: "I come here every morning before work. The staff remembers my order and always greets me with a smile. It's my happy place!",
    rating: 4,
  },
];

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="flex">
      {[...Array(fullStars)].map((_, i) => (
        <AiFillStar key={"full-" + i} className="text-amber-500 text-xl" />
      ))}
      {hasHalfStar && <AiTwotoneStar className="text-amber-500 text-xl" />}
      {[...Array(emptyStars)].map((_, i) => (
        <AiOutlineStar key={"empty-" + i} className="text-gray-400 text-xl" />
      ))}
    </div>
  );
};

const Testimonials = () => {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <section
      id="testimonials"
      className={`py-20 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-white"
          : "bg-amber-50 text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">
          What Our Customers Say
        </h2>
        <p className="text-xl text-center mb-12 max-w-2xl mx-auto">
          Don't just take our word for it - hear from our amazing community of
          coffee lovers.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`p-6 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 ${
                theme === "dark" ? "bg-gray-800" : "bg-white"
              }`}
            >
              {renderStars(testimonial.rating)}
              <p className="text-lg mb-4 italic mt-2">"{testimonial.text}"</p>
              <p className="font-semibold text-amber-600">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
