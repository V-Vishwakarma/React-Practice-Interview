import React, { useRef } from 'react'

const UncontrolledForm12 = () => {

    const nameRef = useRef(null)
    const emailRef = useRef(null)

    const handleSubmit = (event) => {
        event.preventDefault()
        const name = nameRef.current.value;
        const email = emailRef.current.value;

        console.log({ name, email })
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label>Name:
                    <input type="text" ref={nameRef} />
                </label>
                <br />
                <label>Email:
                    <input type="email" ref={emailRef} />
                </label>
                <br />
                <button type='submit'>Submit</button>
            </form>
        </>
    )
}

export default UncontrolledForm12