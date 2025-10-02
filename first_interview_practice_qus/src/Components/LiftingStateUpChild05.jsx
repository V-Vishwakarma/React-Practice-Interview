import React from 'react'

const LiftingStateUpChild05 = ({ count, onIncrement }) => {
    return (
        <>
            <p>{count}</p>
            <button
                className='border-2 p-1'
                onClick={onIncrement}>Increment</button>
        </>
    )
}

export default LiftingStateUpChild05