import React from "react";

export default function Page() {
  return (
    <div className="font-sans bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-screen" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1470&q=80)' }}>
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">Transform Your Space</h1>
          <p className="mt-4 text-xl text-white/90 max-w-xl">Luxury Interior Designs That Reflect Your Style</p>
          <button className="mt-6 px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition">Book a Consultation</button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-8">About Us</h2>
        <p className="text-center max-w-3xl mx-auto text-gray-700">
          We are a team of passionate interior designers committed to creating luxurious and functional spaces.
          Our designs blend elegance, comfort, and modern trends to transform your home or office.
        </p>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-20 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transform transition">
            <h3 className="text-2xl font-semibold mb-4">Residential Design</h3>
            <p className="text-gray-600">Elegant and comfortable living spaces that reflect your personality.</p>
          </div>
          <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transform transition">
            <h3 className="text-2xl font-semibold mb-4">Commercial Design</h3>
            <p className="text-gray-600">Professional spaces that impress clients and enhance productivity.</p>
          </div>
          <div className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transform transition">
            <h3 className="text-2xl font-semibold mb-4">3D Modeling & Rendering</h3>
            <p className="text-gray-600">Visualize your space before construction with realistic 3D designs.</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Our Portfolio</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[22,23,24,25,26,27].map((i) => (
            <div key={i} className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer">
              <img src={`/img${i}.jpg`} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-lg font-semibold transition">
                View Project
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-6 md:px-20 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">Meet the Team</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {["Lara Hassan", "Omar Rizvi", "Sara Qureshi"].map((name, i) => (
            <div key={i} className="bg-white shadow-lg rounded-lg p-6 text-center hover:scale-105 transform transition">
              <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
                <img src={`/img${25 + i}.jpg`} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-semibold">{name}</h3>
              <p className="text-gray-600 mt-2">Interior Designer</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {["Amazing designs, exceeded expectations!", "Professional and reliable team.", "My space transformed beautifully!"].map((text, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-lg shadow hover:scale-105 transform transition">
              <p className="text-gray-700 mb-4">"{text}"</p>
              <p className="font-semibold">Client {i+1}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-6 md:px-20 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">From Our Blog</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition">
            <img src="/img22.jpg" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Design Tips by Lara Hassan</h3>
              <p className="text-gray-600">Lara shares her expert insights on creating luxurious living spaces that blend comfort with elegance.</p>
            </div>
          </div>
          <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition">
            <img src="/img23.jpg" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Sara Qureshi's Modern Approach</h3>
              <p className="text-gray-600">Sara discusses the latest trends in contemporary interior design and sustainable materials.</p>
            </div>
          </div>
          <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition">
            <img src="/img24.jpg" className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Team Collaboration Stories</h3>
              <p className="text-gray-600">Behind the scenes look at how our team works together to create stunning interior transformations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-12">Contact Us</h2>
        <div className="max-w-3xl mx-auto">
          <form className="grid gap-6">
            <input type="text" placeholder="Your Name" className="p-4 border rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="p-4 border rounded-lg w-full" />
            <textarea placeholder="Your Message" className="p-4 border rounded-lg w-full h-32"></textarea>
            <button className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition">Send Message</button>
          </form>
          <div className="mt-8 text-center text-gray-700">
            <p>Email: example@interiordesign.com</p>
            <p>Phone: +92 300 1234567</p>
            <p>Location: Karachi, Pakistan</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        &copy; {new Date().getFullYear()} Luxury Interior Designs. All rights reserved.
      </footer>
    </div>
  );
}