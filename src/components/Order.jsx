import React, { useState } from 'react';

const Order = () => {
  const [orderData, setOrderData] = useState({
    name: '',
    email: '',
    phone: '',
    coffeeType: '',
    quantity: 1,
    notes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Di sini Anda bisa menambahkan logika untuk mengirim pesanan
    console.log('Order submitted:', orderData);
    alert('Pesanan Anda telah dikirim! Kami akan segera menghubungi Anda.');
    
    // Reset form
    setOrderData({
      name: '',
      email: '',
      phone: '',
      coffeeType: '',
      quantity: 1,
      notes: ''
    });
  };

  // Data jenis kopi untuk dropdown
  const coffeeTypes = [
    'Espresso',
    'Cappuccino',
    'Latte',
    'Americano',
    'Mocha',
    'Macchiato',
    'Custom Order'
  ];

  return (
    <div id="order" className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-16 px-4 sm:px-6 mt-12">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Pesan Kopi Anda
          </h1>
          <div className="h-1 w-24 bg-amber-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-amber-700 max-w-2xl mx-auto">
            Isi form di bawah ini untuk memesan kopi favorit Anda. Kami akan segera menghubungi Anda untuk konfirmasi.
          </p>
        </div>

        {/* Order Form */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Form Section */}
            <div className="md:w-1/2 p-8">
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label htmlFor="name" className="block text-amber-900 font-medium mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={orderData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="Masukkan nama Anda"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="email" className="block text-amber-900 font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={orderData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="Masukkan email Anda"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="phone" className="block text-amber-900 font-medium mb-2">
                    Nomor Telepon
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={orderData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="Masukkan nomor telepon Anda"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="coffeeType" className="block text-amber-900 font-medium mb-2">
                    Jenis Kopi
                  </label>
                  <select
                    id="coffeeType"
                    name="coffeeType"
                    value={orderData.coffeeType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors appearance-none bg-white"
                    required
                  >
                    <option value="">Pilih jenis kopi</option>
                    {coffeeTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label htmlFor="quantity" className="block text-amber-900 font-medium mb-2">
                    Jumlah
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    min="1"
                    max="20"
                    value={orderData.quantity}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label htmlFor="notes" className="block text-amber-900 font-medium mb-2">
                    Catatan Tambahan
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={orderData.notes}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="Tambahan pesanan, alergi, atau permintaan khusus"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 shadow-lg"
                >
                  Kirim Pesanan
                </button>
              </form>
            </div>

            {/* Info Section */}
            <div className="md:w-1/2 bg-amber-800 text-white p-8">
              <div className="h-full flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-6">Informasi Pemesanan</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-amber-700 rounded-lg p-3 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">Waktu Pemesanan</h3>
                      <p className="text-amber-200">Pesanan diproses dalam 1-2 jam kerja</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-amber-700 rounded-lg p-3 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">Kontak</h3>
                      <p className="text-amber-200">+62 812-3456-7890</p>
                      <p className="text-amber-200">order@wiracoffe.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-amber-700 rounded-lg p-3 mr-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-1">Alamat</h3>
                      <p className="text-amber-200">Jl. Raya No. 123, Kota</p>
                      <p className="text-amber-200">Buka: 07:00 - 22:00</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 bg-amber-700 rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-3">Promo Spesial</h3>
                  <p className="mb-3">Dapatkan diskon 10% untuk pemesanan pertama Anda!</p>
                  <div className="bg-amber-600 rounded-lg py-2 px-4 inline-block">
                    <span className="font-bold">KODE: WELCOMECOFFEE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;