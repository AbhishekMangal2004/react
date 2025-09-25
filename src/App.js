// // import React, { useEffect, useState } from 'react'
// // // import CounterText from './CounterText'
// // import One from './components/One';
// // import Two from './components/Two';
// // import Three from './components/Three';

// import Todo from "./components/Todo"
// import MuiStyle from "./componentsForMUI/MuiStyle"

// // const App = () => {

// //   // const [counter, setCounter] = useState(0);
// //   // const data = localStorage.setItem("counter", counter);
// //   // const data1 = localStorage.getItem("counter"); 
// //   // useEffect(() => {

// //   // }, [])

// //   // const minusClick = () => {
// //   //   setCounter(prev => prev - 1)
// //   //   // setCounter((prev) => prev - 1)
// //   //   // setCounter(counter - 1)
// //   // }
// //   // const plusClick = () => {
// //   //   // setCounter(counter + 1) 
// //   //   setCounter(prev => prev + 1)
// //   // }

// //   const [currentShow, setCurrentShow] = useState(0);

// //   const show_one = () => {
// //     setCurrentShow(1);
// //   }

// //   const show_two = () => {
// //     setCurrentShow(2);
// //   }

// //   const show_three = () => {
// //     setCurrentShow(3);
// //   }

// //   return (
// //     <>
// //       {/* <CounterText counter={counter} />
// //       <CounterText counter={counter} />
// //       <CounterText counter={counter} /> */}
// //        <button onClick={show_one}>Show One</button>
// //       <button onClick={show_two}>Show Two</button>
// //       <button onClick={show_three}>Show Three</button>

// //       {currentShow === 1 && <One /> }
// //       {currentShow === 2 && <Two />}
// //       {currentShow === 3 && <Three />}

// //       {/* // {currentShow === 4 ? <One/> : null}  */}

// //       {/* <One />
// //       <Two />
// //       <Three /> */}

// //       {/* <h1>Count Number {counter}</h1>
// //       <button onClick={plusClick}> PLUS </button>
// //       <button onClick={minusClick}> MINUS </button>
// //       {counter >= 1 && counter <= 10 &&
// //         (<h1>No. of Count b/w 1 to 10 is: {counter}</h1>)}
// //       {counter >= 11 && counter <= 20 &&
// //         (<h1>count b/w 11 to 20</h1>)}
// //       {counter >= 21 && counter <= 50 &&
// //         (<h1>Above count</h1>)} */}



// //     </>
// //   )
// // }

// // export default App

// // import React from 'react'

// const App = () => {
//   return (
//     <>
//     <MuiStyle/>
//     <Todo/>
//     </>
//   )
// }

// export default App

import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './componentsForMUI/Home'
import About from './componentsForMUI/About'
import Contact from './componentsForMUI/Contact'
import Stopwatch from './components/Stopwatch'
const App = () => {
  return (
  <>
  <Router>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/stop' element={<Stopwatch/>}/>
      <Route path='/stop' element={<Stopwatch/>}/>

    </Routes>
  </Router>
  </>
  )
}

export default App