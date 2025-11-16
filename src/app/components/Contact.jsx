"use client";
import { useSelector } from "react-redux";

const Contact = () => {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <section
      id="contact"
      className={`py-20 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Visit Us Today</h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Location</h3>
              <p className="text-lg">C & B Zordaha</p>
              <p className="text-lg">Bera Upazilla, Pabna</p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Hours</h3>
              <div className="space-y-2">
                <p className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>6:00 AM - 9:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Saturday:</span>
                  <span>7:00 AM - 10:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span>Sunday:</span>
                  <span>7:00 AM - 8:00 PM</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Contact</h3>
              <p className="text-lg">Phone: +8801918166104 </p>
              <p className="text-lg">Email: musabbir666@gmail.com</p>
            </div>
          </div>

          <div
            className={`rounded-lg overflow-hidden shadow-lg ${
              theme === "dark" ? "bg-gray-700" : "bg-gray-200"
            }`}
          >
            <iframe
              src="https://www.google.com/maps/embed/v1/place?q=bera%2C%20pabna&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen=""
              referrerPolicy="no-referrer-when-downgrade"
              className="h-96 w-full border-0"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
