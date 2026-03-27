import { useState } from 'react'
import './App.css'
import Counter from './Counter'
import CounterStore from './store/CounterStore'

const store = new CounterStore();

function App() {

  return (
    <div>
      <Counter counter={store} />
    </div>
  )
}

export default App
