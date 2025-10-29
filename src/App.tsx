import { useState } from 'react'
import './App.css'

function App({ defaultCounter = 0 }: { defaultCounter?: number }) {
  const [count, setCount] = useState(defaultCounter)

  const getColor = () => {
    if (count > 0) return "text-green-600";
    if (count < 0) return "text-red-600";
    return "text-black";
  };

  return (
    <div id='root' className='flex flex-col justify-center items-center'>
      <div className='text-[64px] font-bold tracking-wide'>
        <h1>Counter</h1>
      </div>

      <div className={`text-[96px] mb-1.5 font-medium ${getColor()}`}>
        <span>{count}</span>
      </div>

      <div className='flex flex-row justify-center items-center gap-3 *:text-[18px] *:cursor-pointer'>
        <button className='px-4 py-1 border-2 rounded-lg text-[#222] text-[14px] hover:bg-black hover:text-white hover:border-black transition-colors duration-300 ease-out'
        onClick={()=> setCount(count - 1)}>DECREASE</button>
        <button className='px-4 py-1 border-2 rounded-lg text-[#222] text-[14px] hover:bg-black hover:text-white hover:border-black transition-colors duration-300 ease-out'
        onClick={()=> setCount(0)}>RESET</button>
        <button className='px-4 py-1 border-2 rounded-lg text-[#222] text-[14px] hover:bg-black hover:text-white hover:border-black transition-colors duration-300 ease-out'
        onClick={()=> setCount(count + 1)}>INCREASE</button>
      </div>
    </div>
  )
}

export default App
