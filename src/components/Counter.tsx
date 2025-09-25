    import { useState } from 'react'

    interface CounterProps {
      title: string;
      counterValue: number;
    }
    
    const Counter = ({title='Hola contador de react', counterValue= 0} : CounterProps) => {

      const [counter, setCounter] = useState(counterValue);

      const increaseBy = (value: number= 1) => {
        const newCounter = counter + value
        setCounter(newCounter)
      }

      const decreaseBy = (value: number= 1) => {
        if (counter > 0) {
        setCounter(counter - value)
      }
      }

      return (
        <div className='card w-96 bg-base-100 shadow-xl mx-auto my-8'>
          <div className='card-body flex flex-col items-center gap-3'>
            <h1 className='card-title text-3xl text-amber-700 text-center'>{title}</h1>
            
            {counter > 0 ? (
              <div className="">
                <span className="text-4xl font-bold text-primary">Counter: { counter }</span>
              </div>
            ) : (
              <span>El contador desaparecio</span>
            )}

            <div className="flex gap-3">
              <button className= "btn btn-primary" onClick={() => increaseBy(1)}>+1</button>
              <button className= "btn btn-primary" onClick={() => setCounter(0)}>RESET</button>
              <button className= "btn btn-primary" onClick={() => counter > 0 ? setCounter(counter - 1) : null}>-1</button>
            </div>
          </div>
        </div>
      )
    }
    export default Counter  