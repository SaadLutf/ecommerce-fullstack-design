import React, { useState } from 'react';

const TabbedProductInfo = () => {
  const [activeTab, setActiveTab] = useState('description');

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'shipping', label: 'Shipping' },
    { id: 'seller', label: 'About seller' },
  ];

  const isActive = (id) =>
    activeTab === id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600';

  return (
    <div className="max-w-[1180px] mx-auto bg-white rounded shadow p-6">
      {/* Tabs */}
      <div className="flex space-x-6 border-b mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2 font-medium focus:outline-none ${isActive(tab.id)}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="text-gray-700">
        {activeTab === 'description' && (
          <div>
            <p className="mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="mb-4">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>

            {/* Info Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border border-gray-200">
                <tbody>
                  <tr className="border-b">
                    <th className="p-2 font-medium bg-gray-100 w-1/3">Model</th>
                    <td className="p-2">#8786867</td>
                  </tr>
                  <tr className="border-b">
                    <th className="p-2 font-medium bg-gray-100">Style</th>
                    <td className="p-2">Classic style</td>
                  </tr>
                  <tr className="border-b">
                    <th className="p-2 font-medium bg-gray-100">Certificate</th>
                    <td className="p-2">ISO-898921212</td>
                  </tr>
                  <tr className="border-b">
                    <th className="p-2 font-medium bg-gray-100">Size</th>
                    <td className="p-2">34mm x 450mm x 19mm</td>
                  </tr>
                  <tr>
                    <th className="p-2 font-medium bg-gray-100">Memory</th>
                    <td className="p-2">36GB RAM</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Features List */}
            <ul className="mt-4 space-y-2">
              <li>✓ Some great feature name here</li>
              <li>✓ Lorem ipsum dolor sit amet, consectetur</li>
              <li>✓ Duis aute irure dolor in reprehenderit</li>
              <li>✓ Some great feature name here</li>
            </ul>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Customer Reviews</h2>
            <div className="space-y-6">
              <div className="border-b pb-4">
                <div className="font-semibold">John Doe</div>
                <div className="text-yellow-500">★★★★★</div>
                <p className="text-sm text-gray-600">“Amazing quality and fast shipping. Highly recommend!”</p>
              </div>
              <div className="border-b pb-4">
                <div className="font-semibold">Sarah Lee</div>
                <div className="text-yellow-500">★★★★☆</div>
                <p className="text-sm text-gray-600">“Product matches description perfectly. Just wish the packaging was better.”</p>
              </div>
              <div>
                <div className="font-semibold">Ali Raza</div>
                <div className="text-yellow-500">★★★★★</div>
                <p className="text-sm text-gray-600">“Will definitely buy again. Worth the money.”</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'shipping' && (
          <div>
            <h2 className="text-xl font-semibold mb-2">Shipping Info</h2>
            <p>Ships within 2-3 business days. Free shipping on orders over $50. Express delivery available at checkout.</p>
          </div>
        )}

        {activeTab === 'seller' && (
          <div>
            <h2 className="text-xl font-semibold mb-2">About the Seller</h2>
            <p>
              This seller has been active since 2015 and is known for top-rated customer service and
              fast delivery. Rated 4.8/5 based on 1,200+ reviews.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TabbedProductInfo;
