import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_nr5s89q", // Service ID
        "template_fkvf84j", // Template ID
        form.current,
        "5DQaugFiuGf4lO4YC" // Public Key
      )
      .then(
        () => {
          setLoading(false);
          toast.success("Message sent successfully!", { position: "top-center" });
          form.current.reset();
        },
        (error) => {
          setLoading(false);
          console.error("EmailJS error:", error);
          toast.error("Failed to send message. Please try again.", { position: "top-center" });
        }
      );
  };

  return (
    <div className="min-h-screen bg-gray-500 flex justify-center items-center p-4">
      <div className="w-full max-w-3xl bg-gray-900 rounded-lg shadow-lg p-6 md:p-8">
        <h2 className="text-xl md:text-2xl font-semibold mb-6 text-gray-200 text-center">
          Contact Us
        </h2>

        <form ref={form} onSubmit={sendEmail} className="space-y-6">
          {/* Name and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-gray-200 mb-1">Name</label>
              <input
                type="text"
                name="name" // Matches {{name}} in your EmailJS template
                required
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-500 outline-none bg-transparent text-white"
                placeholder="Enter Name"
              />
            </div>

            <div>
              <label className="block text-gray-200 mb-1">Email</label>
              <input
                type="email"
                name="email" // Matches {{email}}
                required
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-500 outline-none bg-transparent text-white"
                placeholder="@gmail.com..."
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-200 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              required
              className="w-full px-3 py-2 border  rounded-md focus:ring-2 focus:ring-pink-500 outline-none bg-transparent text-white"
              placeholder="Enter Phone No..."
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-200 mb-1">Message</label>
            <textarea
              name="message"
              rows="5"
              required
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-pink-500 outline-none bg-transparent text-white"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="flex md:justify-end justify-center">
            <button
              type="submit"
              disabled={loading}
              className={`bg-pink-600 text-white w-full md:w-auto px-6 py-2 rounded-md hover:bg-pink-700 transition ${loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </div>
        </form>

        {/* Toast notifications */}
        <ToastContainer />
      </div>
    </div>
  );
};

export default App;
