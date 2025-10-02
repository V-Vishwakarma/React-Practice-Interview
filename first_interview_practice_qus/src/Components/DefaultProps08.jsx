import React from 'react'

const Greeting = ({ name = "Guest" }) => {
    return (
        <>
            <h1>Hello, {name}</h1>
        </>
    )
}
// in react 18+ defaultProps are deprecated it works in below 18 now
// you can direct use in the argumenet 
// Greeting.defaultProps = {
//     name: 'Guest',
// }


const DefaultProps08 = () => {
    return (
        <>
            {/* <Greeting  name='vishwa'/> */}
            <Greeting />
        </>
    )
}

export default DefaultProps08