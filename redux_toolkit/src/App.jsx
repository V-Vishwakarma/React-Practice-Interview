import { useState } from 'react'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './features/Counter/counterSlice'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  function handleIncrement() {
    dispatch(increment())
  }

  function handleDecrement() {
    dispatch(decrement())
  }

  function handleReset() {
    dispatch(reset())
  }

  const [flexiableIncrement, setFlexiableIncrement] = useState('')
  function handleIncrementByAmount() {
    const value = parseInt(flexiableIncrement) || 0
    dispatch(incrementByAmount(value))
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full mx-4">
        {/* Counter Display */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Counter App</h1>
          <div className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white text-6xl font-bold px-8 py-4 rounded-2xl shadow-lg min-w-[120px]">
            {count}
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <button
            className="w-16 h-16 flex items-center justify-center rounded-full bg-red-500 text-white text-3xl font-bold hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            onClick={handleDecrement}
          >
            -
          </button>

          <button
            className="w-16 h-16 flex items-center justify-center rounded-full bg-green-500 text-white text-3xl font-bold hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            onClick={handleIncrement}
          >
            +
          </button>
        </div>

        {/* Reset Button */}
        <div className="text-center mb-8">
          <button
            className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105 active:scale-95"
            onClick={handleReset}
          >
            Reset Counter
          </button>
        </div>

        {/* Increment by Amount Section */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700 mb-3 text-center">
            Custom Increment
          </h3>
          <div className="flex gap-2">
            <input
              type="number"
              value={flexiableIncrement}
              onChange={(e) => setFlexiableIncrement(e.target.value)}
              placeholder="Enter amount"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap"
              onClick={handleIncrementByAmount}
            >
              Add Amount
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App