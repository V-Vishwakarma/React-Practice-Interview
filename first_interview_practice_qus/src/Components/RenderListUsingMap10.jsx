import React from 'react'
// both will work
// Note: If we use {…} with arrow function then we have to
//  return explicit(means uske under he return krna hota hai)
//  but we using (…) with arrow function so we have to return 
// implicitly

// (...) using this in arrow funtion 
// const RenderListUsingMap10 = ({ numbers }) => {

//     const listNumbers = numbers.map((number) => (
//         <li key={number.toString()}>{number}</li>
//     ))
//     return <ul>{listNumbers}</ul>

// }

// export default RenderListUsingMap10


// {.....}  - in arrow function
const RenderListUsingMap10 = ({ numbers }) => {

    const listNumbers = numbers.map((number) => {
        return <li key={number.toString()}>{number}</li>
    })
    return <ul>{listNumbers}</ul>

}

export default RenderListUsingMap10