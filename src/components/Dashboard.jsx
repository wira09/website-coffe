import React, { useRef } from "react";
import Expandable from "./template/expandable";
import TextType from "./template/TextType";

const Dashboard = () => {
  const DashboardRef = useRef(null);

  return (
    <div
      id="dashboard"
      ref={DashboardRef}
      className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-8 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 mt-6">
          <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Wira Coffe
          </h1>
          <div className="h-1 w-24 bg-amber-600 mx-auto rounded-full"></div>
        </div>

        {/* Hero Section dengan Expandable */}
        <div className="mb-16">
          <Expandable className="w-full min-w-72 storybook-fix rounded-2xl overflow-hidden shadow-xl" />
        </div>

        {/* Welcome Text dengan TextType */}
        <div className="flex justify-center mb-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-200">
            <TextType
              text={["Selamat datang", "Di Wira Coffe!"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
              className="text-2xl md:text-3xl font-bold text-amber-900 text-center"
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-amber-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">
              Buka Setiap Hari
            </h3>
            <p className="text-amber-700">Jam 07:00 - 22:00</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-amber-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">
              Lokasi Strategis
            </h3>
            <p className="text-amber-700">Jl. Raya No. 123, Kota</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-amber-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">
              Kopi Terbaik
            </h3>
            <p className="text-amber-700">Biji kopi pilihan nusantara</p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-amber-600 to-amber-800 rounded-2xl p-8 shadow-xl mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Nikmati Kopi Terbaik Hanya di Wira Coffe
          </h2>
          <p className="text-amber-100 mb-6 max-w-2xl mx-auto">
            Rasakan pengalaman kopi yang berbeda dengan cita rasa khas nusantara
          </p>
          <a href="#order" className="bg-white text-amber-800 font-bold py-3 px-8 rounded-full hover:bg-amber-50 transition-colors duration-300 shadow-lg">
            Pesan Sekarang
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
