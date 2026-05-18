import React, { useEffect, useState } from 'react'

function App() {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)

useEffect(() => {
  let interval

  if (running) {
    interval = setInterval(() => {
      setTime(prev => prev + 1)
    }, 1000)
  }

  return () => clearInterval(interval)
}, [running])

  const handleReset = () => {
    setTime(0)
    setRunning(false)
  }

  return (
    <div className="flex justify-center items-center bg-blue-200 min-h-screen">
      <div className="text-4xl text-center rounded-xl bg-gray-100 p-10">
        
        <div className="mb-6 font-bold">TIMER</div>

        <div className="text-6xl">{time}</div>

        <div className="flex p-10 justify-center">

          <button onClick={() => setRunning(true)} className="bg-green-700 rounded-xl m-2 p-2 text-2xl text-white">START
          </button>

          <button onClick={() => setRunning(false)} className="bg-red-700 rounded-xl m-2 p-2 text-2xl text-white"> STOP
          </button>

          <button onClick={handleReset}  className="bg-blue-700 rounded-xl m-2 p-2 text-2xl text-white">
            RESET
          </button>

        </div>

      </div>
    </div>
  )
}

export default App