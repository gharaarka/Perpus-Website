"use client";

import { useState } from 'react';

export default function CollectionsBookPage() {
  const collections = [
    {
      id: 1,
      title: "Laskar Pelangi",
      author: "Andrea Hirata",
      publisher: "Bentang Pustaka",
      year: "2005",
      color: "from-purple-400 to-pink-500"
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      publisher: "Avery Publishing",
      year: "2018",
      color: "from-yellow-200 to-orange-300"
    },
    {
      id: 3,
      title: "Deep Work",
      author: "Cal Newport",
      publisher: "Grand Central",
      year: "2016",
      color: "from-gray-800 to-black"
    },
    {
      id: 4,
      title: "The Midnight Library",
      author: "Matt Haig",
      publisher: "Canongate Books",
      year: "2020",
      color: "from-blue-900 to-indigo-900"
    },
    {
      id: 5,
      title: "Harry Potter",
      author: "J.K. Rowling",
      publisher: "Bloomsbury",
      year: "1997",
      color: "from-red-500 to-orange-500"
    }
  ];

  const [activeMenu, setActiveMenu] = useState('collections');

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-20 bg-white shadow-lg flex flex-col items-center py-8 gap-8">
        <button 
          onClick={() => setActiveMenu('home')}
          className={`p-3 rounded-lg transition-colors ${activeMenu === 'home' ? 'bg-indigo-100' : 'hover:bg-gray-100'}`}
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </button>

        <button 
          onClick={() => setActiveMenu('books')}
          className={`p-3 rounded-lg transition-colors ${activeMenu === 'books' ? 'bg-indigo-100' : 'hover:bg-gray-100'}`}
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </button>

        <button 
          onClick={() => setActiveMenu('collections')}
          className={`p-3 rounded-lg transition-colors ${activeMenu === 'collections' ? 'bg-indigo-100' : 'hover:bg-gray-100'}`}
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>

        <button 
          onClick={() => setActiveMenu('settings')}
          className={`p-3 rounded-lg transition-colors mt-auto ${activeMenu === 'settings' ? 'bg-indigo-100' : 'hover:bg-gray-100'}`}
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      {/* Main Content */}
      <div className="ml-20 p-12">
        {/* Header */}
        <div className="mb-12">
          <p className="text-gray-400 text-sm mb-2">Back</p>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Collections Book</h1>
          <p className="text-gray-500 max-w-3xl">
            Below is the design of the Profile Page that has been designed according to the internal design system. 
            All visual hierarchy and layering are in line with the design system!
          </p>
        </div>

        {/* Collections Section */}
        <div className="bg-gradient-to-br from-indigo-700 to-indigo-600 rounded-2xl shadow-2xl p-8 min-h-[600px]">
          <h2 className="text-indigo-900 text-2xl font-bold mb-8">Book Collections !</h2>

          {/* Books Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((book) => (
              <div key={book.id} className="bg-indigo-600/50 backdrop-blur-sm rounded-xl p-6 hover:bg-indigo-600/70 transition-all duration-300 border border-indigo-500/30">
                <div className="flex gap-4">
                  {/* Book Cover */}
                  <div className={`w-24 h-32 bg-gradient-to-br ${book.color} rounded-lg shadow-xl flex-shrink-0`}>
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-white font-bold text-xs text-center px-2">
                        {book.title}
                      </span>
                    </div>
                  </div>

                  {/* Book Info */}
                  <div className="flex-1 text-white">
                    <h3 className="font-bold text-lg mb-2">{book.title}</h3>
                    <p className="text-indigo-200 text-sm mb-1">{book.author}</p>
                    <p className="text-indigo-300 text-xs mb-1">{book.publisher}</p>
                    <p className="text-indigo-300 text-xs mb-3">{book.year}</p>
                    <button className="bg-indigo-500 hover:bg-indigo-400 text-white text-sm px-4 py-1 rounded-full transition-colors">
                      Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="ml-20 bg-gray-400 mt-12">
        <div className="px-12 py-8">
          <div className="grid md:grid-cols-3 gap-8 text-sm mb-6">
            {/* Address */}
            <div>
              <h3 className="text-gray-800 font-bold mb-2">Address</h3>
              <p className="text-gray-700">
                Jl. Pendidikan No. 123<br />
                Jakarta, Indonesia<br />
                Tel: (021) 1234-5678
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-gray-800 font-bold mb-2">Contact</h3>
              <p className="text-gray-700">
                Email: info@library.com<br />
                Phone: +62 812-3456-7890<br />
                Web: www.library.com
              </p>
            </div>

            {/* Social & Website */}
            <div className="text-right">
              <p className="text-gray-700 mb-4">www.ourlibraryghara.std.id</p>
              <div className="flex justify-end gap-3">
                <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
                  <span className="text-white text-xs">f</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
                  <span className="text-white text-xs">t</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
                  <span className="text-white text-xs">ig</span>
                </a>
                <a href="#" className="w-8 h-8 bg-gray-600 hover:bg-gray-700 rounded flex items-center justify-center transition-colors">
                  <span className="text-white text-xs">p</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}