import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-md border-b border-white/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">Bull</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-white hover:text-purple-300 transition-colors">Home</a>
              <a href="#" className="text-white hover:text-purple-300 transition-colors">About</a>
              <a href="#" className="text-white hover:text-purple-300 transition-colors">Services</a>
              <a href="#" className="text-white hover:text-purple-300 transition-colors">Contact</a>
            </div>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
              Welcome to <span className="text-purple-400">Bull</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Transform your Figma designs into beautiful, interactive web experiences
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105">
                Explore
              </button>
              <button className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-semibold transition-all backdrop-blur-sm">
                Learn More
              </button>
            </div>
          </div>

          {/* Interactive Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Card key={item} number={item} />
            ))}
          </div>

          {/* Interactive Counter */}
          <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Interactive Counter</h3>
              <div className="text-6xl font-bold text-purple-400 mb-6">{count}</div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setCount(count - 1)}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Decrease
                </button>
                <button
                  onClick={() => setCount(0)}
                  className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Reset
                </button>
                <button
                  onClick={() => setCount(count + 1)}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Increase
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-white/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; 2025 Bull. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

function Card({ number }: { number: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 transition-all duration-300 cursor-pointer ${
        isHovered ? 'transform scale-105 shadow-2xl shadow-purple-500/50' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-4xl mb-4">🎯</div>
      <h3 className="text-xl font-bold text-white mb-2">Feature {number}</h3>
      <p className="text-gray-300">
        Interactive card component with hover effects and smooth transitions.
      </p>
    </div>
  )
}

export default App

