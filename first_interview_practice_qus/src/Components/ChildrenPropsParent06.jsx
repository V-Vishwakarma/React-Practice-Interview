import React from 'react'
import ChildrenPropsChild07 from './ChildrenPropsChild07'

const ChildrenPropsParent06 = () => {
    return (
        <>
            <ChildrenPropsChild07>
                <h2>Hello I am child of ChildrenPropsChild07 and i am inside ChildrenPropsParent06</h2>
            </ChildrenPropsChild07>
            <ChildrenPropsChild07>
                <p>It is inside the another ChildrenPropsChild07 just below </p>
            </ChildrenPropsChild07>
        </>
    )
}

export default ChildrenPropsParent06