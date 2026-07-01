import React from 'react'

const AboutPage = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-4xl font-bold mb-6 text-center">About ProStore</h1>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-3">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed">
              ProStore is your one-stop solution for discovering and purchasing quality products.
              We are dedicated to providing the best shopping experience with a curated selection
              of items and excellent customer service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to make online shopping accessible, affordable, and enjoyable for everyone.
              We believe in quality products, fair pricing, and exceptional customer support.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">Why Choose ProStore?</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Wide variety of high-quality products</li>
              <li>Competitive and transparent pricing</li>
              <li>Fast and reliable delivery</li>
              <li>Excellent customer support</li>
              <li>Secure and easy checkout process</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">Contact Us</h2>
            <p className="text-gray-600">
              Email: <span className="font-semibold">support@prostore.com</span>
            </p>
            <p className="text-gray-600">
              Phone: <span className="font-semibold">+252-906555888</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
