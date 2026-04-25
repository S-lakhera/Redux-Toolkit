import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, decrementByValue, increment, incrementByValue } from './features/counter/counterSlice'

function App() {

  const [number, setNumber] = useState(0)

  const dispatch = useDispatch()

  const { count } = useSelector((store) => store.counter)


  return (
    <div className='border p-8 rounded-2xl'>
      <div className='text-4xl'>
        Count is = {count}
      </div>
      <div className='flex flex-col gap-8 mt-8'>
        <div className='flex gap-5'>
          <button
            className='px-4 py-2 border border-white rounded-lg'
            onClick={() => dispatch(increment())}
          >
            Increment
          </button>
          <button
            className='px-4 py-2 border border-white rounded-lg'
            onClick={() => dispatch(decrement())}
          >
            decrement
          </button>
        </div>
        <div className=' flex flex-col gap-5'>
          <input
            className='border rounded-2xl p-3 '
            placeholder='Enter number'
            onChange={(e) => setNumber(e.target.value)}
            type="number"
          />
          <div className='flex gap-5'>
            <button
              className='px-4 py-2 border border-white rounded-lg'
              onClick={() => dispatch(incrementByValue(number))}
            >
              Add Number
            </button>
            <button
              className='px-4 py-2 border border-white rounded-lg'
              onClick={() => dispatch(decrementByValue(number))}
            >
              Subtract Number
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
