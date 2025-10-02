// import { useState } from "react"

// const ControlledForm11 = () => {

//     const [name, setName] = useState("")
//     const [age, setAge] = useState("")

//     const handleChangeName = (event) => {
//         setName(event.target.value)
//     }
//     const handleChangeAge = (event) => {
//         setAge(event.target.value)
//     }

//     console.log({ name })

//     return (
//         <>
//             <label >
//                 Name:
//                 <input type="text" value={name} onChange={handleChangeName} />
//             </label>
//             <label >
//                 Age:
//                 <input type="number" value={age} onChange={handleChangeAge} />
//             </label>
//         </>
//     )
// }

// export default ControlledForm11


// another way writing the handle function only once

// import React, { useState } from 'react'

// const ControlledForm11 = () => {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [age, setAge] = useState("");

//     const handleSubmit = (event) => {
//         // to prevent from the default reload because when submit pages automaticlly reload so to stop we use preventDefault()
//         event.preventDefault();
//         console.log({ name, email, age })
//     }
//     return (
//         <form onSubmit={handleSubmit}>
//             <label>Name:
//                 <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//             </label>
//             <br />
//             <label>Email:
//                 <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
//             </label>
//             <br />
//             <label>Age:
//                 <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
//             </label>
//             <br />
//             <button type='submit'>submit</button>
//         </form>
//     )
// }

// export default ControlledForm11




// By using only one useState 



import { useState } from "react";

const ControlledForm11 = () => {
    // State for all inputs in one object
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
    })

    const handleChange = (event) => {
        const { name, value } = event.target // object destructing (name : key(name,email,age), value: input by user aayega )
        // event.target.name = "name"
        // event.target.value = "John"

        setFormData((prevData) => ({
            ...prevData, //it will copy the previus data
            [name]: value // it update the feild which is change only like (name: "John",email: "john@gmail.com")
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        console.log(formData)
    }


    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>Name :
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <label>Email :
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <label>Age :
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <button type="submit">Submit</button>

            </form>
        </>
    )
}

export default ControlledForm11