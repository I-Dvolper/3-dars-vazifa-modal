import React, { useState } from 'react'
import xicon from '../src/assets/letter-x.png'

function App() {
  let [counter, setCounter] = useState(0)
  let [stateModal, setStateModal] = useState(false)

  function openModal() {
    setStateModal(true)
  }
  function plusCounter() {
    setCounter(counter + 1)

  }
  function minusCounter() {
    setCounter(counter - 1)
  }
  function closeModal() {
    setStateModal(false)
  }
  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={plusCounter}>+</button>
      <button onClick={minusCounter}>-</button><br />
      <button onClick={openModal}>open modal</button>

      {
        stateModal && (
          <div className='modal'>
            <img className='xicon' src={xicon} alt="xicon" onClick={closeModal} />
            <p>Lorem, ipsum <br /> dolorr.</p>
          </div>
        )
      }

    </div>
  )
}

export default App