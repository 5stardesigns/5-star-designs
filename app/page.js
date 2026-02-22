import { motion } from "framer-motion";

export default function FiveStarDesigns() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      {/* Header */}
      <header className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-extrabold tracking-wider">⭐ 5 star designs</h1>
        <a
          href="https://cash.app/$5starericcc"
          target="_blank"
          className="bg-green-500 text-black px-4 py-2 rounded-2xl font-bold shadow-lg hover:scale-105 transition"
        >
          Pay via Cash App
        </a>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Professional Graphic Design That Elevates Your Brand
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl mb-8 text-gray-300"
        >
          Custom Logos • Social Media Content • Flyers • Full Branding Packages
        </motion.p>
        <p className="text-xl font-semibold mb-4">📱 620 719 7740</p>
        <a
          href="#order"
          className="bg-purple-600 px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:bg-purple-700 transition"
        >
          Start Your Project
        </a>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 bg-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">About 5 star designs</h3>
          <p className="text-gray-300 leading-relaxed">
            5 star designs delivers clean, modern, and eye-catching graphics tailored
            to help businesses and creators stand out. Every project is built with
            attention to detail, strong branding principles, and a focus on
            professional results.
          </p>
          <p className="text-gray-400 mt-4">
            Fast communication. Reliable turnaround. High-quality design.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Services</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Custom Logo Design", price: "$40+" },
            { title: "Social Media Graphics", price: "$25+" },
            { title: "Complete Branding Kit", price: "$150+" },
          ].map((item) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={item.title}
              className="bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-700"
            >
              <h4 className="text-xl font-bold mb-4">{item.title}</h4>
              <p className="text-2xl font-extrabold text-purple-400 mb-4">
                {item.price}
              </p>
              <p className="text-gray-400">
                High-quality custom design tailored specifically to your needs.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section className="bg-gray-950 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-12">Portfolio</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 h-48 rounded-2xl shadow-lg"></div>
            <div className="bg-gray-800 h-48 rounded-2xl shadow-lg"></div>
            <div className="bg-gray-800 h-48 rounded-2xl shadow-lg"></div>
          </div>
          <p className="text-gray-400 mt-6">
            Add your best work here to showcase your skills and attract more clients.
          </p>
        </div>
      </section>

      {/* Order Form */}
      <section id="order" className="py-20 px-6 max-w-3xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-8">Start Your Design</h3>
        <form
          action="mailto:your@email.com"
          method="post"
          encType="text/plain"
          className="bg-gray-900 p-8 rounded-2xl shadow-2xl space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700"
            required
          />
          <textarea
            name="details"
            placeholder="Describe the design you need"
            rows="4"
            className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-purple-600 py-3 rounded-2xl font-bold hover:bg-purple-700 transition"
          >
            Send Project Request
          </button>
        </form>
        <div className="text-center mt-6">
          <p className="text-lg">💰 Cash App: $5starericcc</p>
          <p className="text-gray-400">
            After confirmation, send payment with your name and project type.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-6 border-t border-gray-800">
        <p className="text-gray-500">
          © {new Date().getFullYear()} 5 star designs. All rights reserved.
        </p>
      </footer>
    </div>
  );
        }
