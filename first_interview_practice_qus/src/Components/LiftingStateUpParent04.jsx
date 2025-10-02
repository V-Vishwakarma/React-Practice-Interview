import React, { useState } from 'react'
import LiftingStateUpChild05 from './LiftingStateUpChild05'

const LiftingStateUpParent04 = () => {
    const [count, setCount] = useState(0)

    function handleIncrement() {
        setCount(count + 1)
    }
    return (
        <>
            <LiftingStateUpChild05 count={count} onIncrement={handleIncrement} />
        </>
    )
}

export default LiftingStateUpParent04