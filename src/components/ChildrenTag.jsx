import React from 'react'
import ChildrenEx from './ChildrenEx'

const ChildrenTag = () => {
  return (
    <div className='container'>
        <ChildrenEx info={"Children component"}>
            <h4>This is information inside Compoment as a Tag </h4>
            <h5>This is h5 Tag</h5>
        </ChildrenEx>

    </div>
  )
}

export default ChildrenTag