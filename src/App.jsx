import { useState } from 'react'


function App() {
  const [counter, setCounter] = useState(0);
  
 

  function increaseCounter (){
    setCounter(counter +1)
  }
function decreaseCounter (){
  setCounter(counter -1)
}
  return (
    <>
      <div>
        <h1>counter: {counter} </h1>
        <button onClick={increaseCounter}>increase</button>
        <button onClick={decreaseCounter}>deccrease</button>
      </div>
      
    </>
  )
}

export default App
