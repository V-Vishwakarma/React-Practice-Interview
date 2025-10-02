// import React, { useEffect } from 'react'

// const UseEffect13 = () => {
//     useEffect(() => { }) // by default it will run after every re-render
//     useEffect(() => { }, []) // means it will run only once at mount
//     useEffect(() => { }, [dependency])// it will run when dependency array will change
//     return (
//         <>
//             <h1>UseEffect</h1>
//         </>
//     )
// }

// export default UseEffec1t3

// import React, { useEffect, useState } from 'react'

// const UseEffect13 = () => {

//     const [data, setData] = useState([])

//     async function fetchData() {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users")
//         const result = await response.json()

//         if (result) setData(result);
//         console.log(result)
//     }

//     useEffect(() => {
//         fetchData();
//     }, [])

//     return (
//         <>
//             <h1>This is API response</h1>
//             <ul>
//                 {(
//                     data.length > 0
//                 ) ?
//                     (
//                         data.map((user) => (
//                             <li key={user.id}>{user.name}</li>
//                         ))
//                     ) :
//                     (
//                         <p>Loading...</p>
//                     )
//                 }
//             </ul>
//         </>
//     )
// }

// export default UseEffect13  

// Set loading in another way

import React, { useEffect, useState } from 'react'

const UseEffect13 = () => {

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)

    async function fetchData() {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const result = await response.json()

        if (result) {
            setData(result);
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData();
    }, [])

    return (
        <>
            <h1>This is API response</h1>
            <ul>
                {
                    loading ?
                        (
                            <p>Loading...</p>
                        ) :
                        (
                            data.map((user) => (
                                <li key={user.id}>{user.name}</li>
                            ))
                        )
                }
            </ul>
        </>
    )
}

export default UseEffect13  