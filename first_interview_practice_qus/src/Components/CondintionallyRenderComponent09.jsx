import React from 'react'

const CondintionallyRenderComponent09 = ({ isLoggedIn, signup }) => {

    if (isLoggedIn) {
        return (<h1>Wellcome back</h1>)
    } else {
        return signup ? <p>please sign in</p> : <p>please signup</p>
    }
}

export default CondintionallyRenderComponent09