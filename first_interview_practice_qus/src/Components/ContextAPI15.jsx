import React, { createContext, useContext } from 'react'

const UserContext = createContext();

const ContextAPI15 = () => {
    const userName = "vishwajeet"
    return (
        <UserContext.Provider value={userName}>
            <h1>Context API</h1>
            <ComponentA />
        </UserContext.Provider>
    )
}
export default ContextAPI15


// the component which want the use useContext or use data must be the child of provider


// new component to access the username (useContext)

const ComponentA = () => {
    const name = useContext(UserContext)
    return <h2>Hello, {name}</h2>
}

export { ComponentA };