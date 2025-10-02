import FunctionalComponentTwo from "./FunctionalComponentTwo"
import FuntionalComponentThree from "./FunctionalComponentThree"

function MenuComponent() {
    return (
        <>
            <h1>Menu Component</h1>
        </>
    )
}

// this below component is also called nested component
const FunctionalComponentOne = () => {
    return (
        <>
            <MenuComponent />
            <h1>Hello from Component 1</h1>
            <FunctionalComponentTwo />
            <FuntionalComponentThree />
        </>
    )
}
export default FunctionalComponentOne



// export default FunctionalComponentOne

// Another Way for exporting the component
// export const FunctionalComponentOne = () => {
//     return (
//         <div>FunctionalComponentOne</div>
//     )
// }

// Another way using funtion
// function FunctionalComponentOne() {
//     return (
//         <>
//             <h1>Hello World</h1>
//             <h1>Hello World1</h1>
//         </>
//     )
// }