import React from 'react'
import ChildernEx from './ChildernEx'

const ChildernTag = () => {
  return (
    <div className='container'>
        <ChildernEx info={"Children component"}>
            <h4>This is information inside Compoment as a Tag </h4>
            <h5>This is h5 Tag</h5>
        </ChildernEx>

    </div>
  )
}

export default ChildernTag