import type React from "react";

const Footer:React.FC = () => {
  return (
    <div>
      <footer className="bg-gray-900 text-white py-10 mt-10">
        <div className="max-w-7xl mx-auto flex gap-6 flex-col md:flex-row md:justify-between p-5">
          <div>
            <h2 className="text-2xl font-bold mb-4">ShopZone</h2>
            <p className="text-gray-400">
              Your one-stop destination for fashion, trends, and lifestyle
              products.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-white">
                  Men
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Women
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Kids
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Accessories
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-sm">
          © 2026 StyleNest. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
