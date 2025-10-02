import React from 'react'



const PropDrilling14 = ({ title }) => {
    return (
        <PropDrilling1 title={title} />
    )
}

function PropDrilling1({ title }) {
    return <PropDrilling2 title={title} />
}

function PropDrilling2({ title }) {
    return <PropDrilling3 title={title} />
}

function PropDrilling3({ title }) {
    return <div>Hello {title}</div>
}


export default PropDrilling14