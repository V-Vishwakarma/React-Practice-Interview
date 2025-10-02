import { useState } from "react"

const UseingUseState01 = () => {
    const [count, setCount] = useState(0)
    return (
        <>
            <h1>Count: {count}</h1>
            <button
                className="border-2 p-1"
                onClick={() => { setCount(count + 1) }}>
                Count+
            </button>
        </>
    )
}

export default UseingUseState01