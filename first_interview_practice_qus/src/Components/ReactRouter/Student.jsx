import React from 'react'
import { useParams } from 'react-router-dom'

const Student = () => {

    // any param which are coming from the route we take it
    const { id } = useParams();
    return (
        <div>Student id: {id}</div>
    )
}

export default Student