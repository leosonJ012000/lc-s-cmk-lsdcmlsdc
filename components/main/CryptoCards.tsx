// "use client";
// import React, { useState, useEffect } from "react";

// const initialData = [
//   {
//     name: "Bitcoin",
//     symbol: "BTC",
//     price: 45230,
//     change: 5.2,
//     marketCap: 86500,
//     volume: 28500,
//   },
//   {
//     name: "Ethereum",
//     symbol: "ETH",
//     price: 3125,
//     change: 3.8,
//     marketCap: 37500,
//     volume: 15200,
//   },
//   {
//     name: "Binance Coin",
//     symbol: "BNB",
//     price: 312,
//     change: -2.1,
//     marketCap: 48000,
//     volume: 2800,
//   },
//   {
//     name: "Cardano",
//     symbol: "ADA",
//     price: 1.25,
//     change: 8.7,
//     marketCap: 42000,
//     volume: 1500,
//   },
//   {
//     name: "Solana",
//     symbol: "SOL",
//     price: 98.5,
//     change: 12.3,
//     marketCap: 35000,
//     volume: 3200,
//   },
// ];

// const CryptoCards = () => {
//   const [cryptoData, setCryptoData] = useState(initialData);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCryptoData((prev) =>
//         prev.map((crypto) => ({
//           ...crypto,
//           price: crypto.price + crypto.price * (Math.random() - 0.5) * 0.01,
//           change: (Math.random() - 0.5) * 10,
//         }))
//       );
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div
//       className="min-h-screen p-6 flex flex-col lg:flex-row gap-8 text-white font-sans"
//       id="projects"
//     >
//       {/* Featured Cryptos */}
//       <div className="flex-1">
//         <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
//           Featured Cryptocurrencies
//         </h1>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {cryptoData.map((crypto) => (
//             <div
//               key={crypto.symbol}
//               className="rounded-2xl bg-gray-800/50 backdrop-blur-xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
//                     {crypto.symbol[0]}
//                   </div>
//                   <div>
//                     <h2 className="text-xl font-bold text-white">
//                       {crypto.name}
//                     </h2>
//                     <p className="text-gray-400 text-sm">{crypto.symbol}</p>
//                   </div>
//                 </div>
//                 <span
//                   className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                     crypto.change >= 0
//                       ? "bg-green-500/20 text-green-400"
//                       : "bg-red-500/20 text-red-400"
//                   }`}
//                 >
//                   {crypto.change >= 0
//                     ? `+${crypto.change.toFixed(1)}%`
//                     : crypto.change.toFixed(1) + "%"}
//                 </span>
//               </div>

//               <p className="text-gray-400 text-sm mb-1">Current Price</p>
//               <p className="text-2xl font-bold text-white mb-4">
//                 ${crypto.price.toFixed(2)}
//               </p>

//               <div className="flex justify-between text-gray-400 text-sm mb-6">
//                 <div>
//                   <p>Volume</p>
//                   <p className="font-semibold text-white">
//                     {(crypto.volume / 1000).toFixed(1)}B
//                   </p>
//                 </div>
//                 <div>
//                   <p>Market Cap</p>
//                   <p className="font-semibold text-white">
//                     {(crypto.marketCap / 1000).toFixed(1)}B
//                   </p>
//                 </div>
//               </div>

//               <div className="flex gap-3">
//                 <button className="flex-1 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-300 py-2 text-sm font-semibold shadow-md">
//                   Buy
//                 </button>
//                 <button className="flex-1 rounded-lg bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 transition-all duration-300 py-2 text-sm font-semibold shadow-md">
//                   Sell
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Market Stats Sidebar */}
//       <aside className="w-full max-w-sm bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 shadow-xl">
//         <h2 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
//           Market Statistics
//         </h2>
//         <div className="flex flex-col gap-4">
//           {cryptoData.map((crypto) => (
//             <div
//               key={crypto.symbol}
//               className="flex justify-between items-center border-b border-gray-700/50 pb-4 last:border-none transition-all duration-200 hover:bg-gray-700/30 rounded-lg px-2"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
//                   {crypto.symbol[0]}
//                 </div>
//                 <div>
//                   <p className="text-lg font-semibold text-white">
//                     {crypto.symbol}
//                   </p>
//                   <p className="text-gray-400 text-sm">{crypto.name}</p>
//                 </div>
//               </div>
//               <div className="text-right">
//                 <p className="text-xl font-bold text-white">
//                   ${crypto.price.toFixed(0)}
//                 </p>
//                 <p
//                   className={`text-sm font-medium ${
//                     crypto.change >= 0 ? "text-green-400" : "text-red-400"
//                   }`}
//                 >
//                   {crypto.change >= 0
//                     ? `+${crypto.change.toFixed(1)}%`
//                     : crypto.change.toFixed(1) + "%"}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//         <button className="mt-6 w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 py-2.5 rounded-lg font-semibold text-white transition-all duration-300 shadow-md">
//           View All
//         </button>
//       </aside>
//     </div>
//   );
// };

// export default CryptoCards;

"use client";
import React, { useState, useEffect } from "react";
import {
  FaTelegramPlane,
  FaTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const initialData = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: 45230,
    change: 5.2,
    marketCap: 86500,
    volume: 28500,
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: 3125,
    change: 3.8,
    marketCap: 37500,
    volume: 15200,
  },
  {
    name: "Binance Coin",
    symbol: "BNB",
    price: 312,
    change: -2.1,
    marketCap: 48000,
    volume: 2800,
  },
  {
    name: "Cardano",
    symbol: "ADA",
    price: 1.25,
    change: 8.7,
    marketCap: 42000,
    volume: 1500,
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: 98.5,
    change: 12.3,
    marketCap: 35000,
    volume: 3200,
  },
];

const CryptoCards = () => {
  const [cryptoData, setCryptoData] = useState(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoData((prev) =>
        prev.map((crypto) => ({
          ...crypto,
          price: crypto.price + crypto.price * (Math.random() - 0.5) * 0.01,
          change: (Math.random() - 0.5) * 10,
        }))
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="min-h-screen p-6 flex flex-col lg:flex-row gap-8 text-white font-sans"
      id="projects"
    >
      {/* Featured Cryptos */}
      <div className="flex-1">
        <h1 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Featured Cryptocurrencies
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cryptoData.map((crypto) => (
            <div
              key={crypto.symbol}
              className="rounded-2xl bg-gray-800/50 backdrop-blur-xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                    {crypto.symbol[0]}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {crypto.name}
                    </h2>
                    <p className="text-gray-400 text-sm">{crypto.symbol}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    crypto.change >= 0
                      ? "bg-green-500/20 text-green-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {crypto.change >= 0
                    ? `+${crypto.change.toFixed(1)}%`
                    : crypto.change.toFixed(1) + "%"}
                </span>
              </div>

              <p className="text-gray-400 text-sm mb-1">Current Price</p>
              <p className="text-2xl font-bold text-white mb-4">
                ${crypto.price.toFixed(2)}
              </p>

              <div className="flex justify-between text-gray-400 text-sm mb-6">
                <div>
                  <p>Volume</p>
                  <p className="font-semibold text-white">
                    {(crypto.volume / 1000).toFixed(1)}B
                  </p>
                </div>
                <div>
                  <p>Market Cap</p>
                  <p className="font-semibold text-white">
                    {(crypto.marketCap / 1000).toFixed(1)}B
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="flex-1 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 transition-all duration-300 py-2 text-sm font-semibold shadow-md">
                  Buy
                </button>
                <button className="flex-1 rounded-lg bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 transition-all duration-300 py-2 text-sm font-semibold shadow-md">
                  Sell
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Market Stats Sidebar */}
      <aside className="w-full max-w-sm bg-gray-800/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 shadow-xl">
        <h2 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Market Statistics
        </h2>
        <div className="flex flex-col gap-4">
          {cryptoData.map((crypto) => (
            <div
              key={crypto.symbol}
              className="flex justify-between items-center border-b border-gray-700/50 pb-4 last:border-none transition-all duration-200 hover:bg-gray-700/30 rounded-lg px-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                  {crypto.symbol[0]}
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">
                    {crypto.symbol}
                  </p>
                  <p className="text-gray-400 text-sm">{crypto.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-white">
                  ${crypto.price.toFixed(0)}
                </p>
                <p
                  className={`text-sm font-medium ${
                    crypto.change >= 0 ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {crypto.change >= 0
                    ? `+${crypto.change.toFixed(1)}%`
                    : crypto.change.toFixed(1) + "%"}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button className="mt-6 w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 py-2.5 rounded-lg font-semibold text-white transition-all duration-300 shadow-md">
          View All
        </button>

        {/* Social Media Section */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold text-purple-400 mb-4">
            social media
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center w-full h-24 bg-gray-800/50 backdrop-blur-md rounded-lg border border-gray-700/50 p-2 text-white hover:bg-gray-700/70 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <FaTelegramPlane className="text-2xl mb-1" />
              <span className="text-sm">Telegram</span>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center w-full h-24 bg-gray-800/50 backdrop-blur-md rounded-lg border border-gray-700/50 p-2 text-white hover:bg-gray-700/70 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <FaTwitter className="text-2xl mb-1" />
              <span className="text-sm">Twitter</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center w-full h-24 bg-gray-800/50 backdrop-blur-md rounded-lg border border-gray-700/50 p-2 text-white hover:bg-gray-700/70 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <FaInstagram className="text-2xl mb-1" />
              <span className="text-sm">Instagram</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center w-full h-24 bg-gray-800/50 backdrop-blur-md rounded-lg border border-gray-700/50 p-2 text-white hover:bg-gray-700/70 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              <FaYoutube className="text-2xl mb-1" />
              <span className="text-sm">YouTube</span>
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default CryptoCards;
