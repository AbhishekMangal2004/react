import React from 'react'

const CounterText = (props) => {
    console.log("props >>>>>", props)
    return (
        <>
            <h1>My Count Number is {props.counter} </h1>     {/* value dikha raha h */}
            {/* <button onClick={minusClick}> MINUS</button>
            <button onClick={plusClick}>PLUS</button> */}
        </>
    )
}

export default CounterText