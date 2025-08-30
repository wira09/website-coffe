import React, { useRef } from "react";

const Menu = () => {
  const menuRef = useRef(null);

  // Data menu kopi
  const coffeeMenu = [
    {
      id: 1,
      name: "Espresso",
      description: "Kopi pekat yang diseduh dengan uap air panas",
      price: "Rp 15.000",
      image: "/coffe.png"
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso dengan susu dan busa yang lembut",
      price: "Rp 20.000",
      image: "/coffe.png"
    },
    {
      id: 3,
      name: "Latte",
      description: "Espresso dengan susu steamed yang lembut",
      price: "Rp 22.000",
      image: "/coffe.png"
    },
    {
      id: 4,
      name: "Americano",
      description: "Espresso yang diencerkan dengan air panas",
      price: "Rp 18.000",
      image: "/coffe.png"
    },
    {
      id: 5,
      name: "Mocha",
      description: "Espresso dengan cokelat dan susu",
      price: "Rp 25.000",
      image: "/coffe.png"
    },
    {
      id: 6,
      name: "Macchiato",
      description: "Espresso dengan sedikit susu dan busa",
      price: "Rp 20.000",
      image: "/coffe.png"
    }
  ];

  return (
    <div id="menu" ref={menuRef} className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-16 px-4 sm:px-6 mt-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Menu Kami
          </h1>
          <div className="h-1 w-24 bg-amber-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-amber-700 max-w-2xl mx-auto">
            Nikmati berbagai pilihan kopi terbaik yang kami seduh dengan penuh cinta dan perhatian
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coffeeMenu.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-amber-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-amber-100 rounded-xl w-16 h-16 flex items-center justify-center mr-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-amber-900">{item.name}</h3>
                    <p className="text-amber-600 font-semibold">{item.price}</p>
                  </div>
                </div>
                <p className="text-amber-700">{item.description}</p>
                <button className="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300">
                  Pesan Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-amber-900 mb-4">
            Tidak menemukan yang Anda cari?
          </h2>
          <p className="text-amber-700 mb-6 max-w-2xl mx-auto">
            Kami juga menerima pesanan kopi spesial sesuai dengan selera Anda
          </p>
          <button className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg">
            Custom Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
