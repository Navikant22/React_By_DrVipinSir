import React from 'react'

const DisplayInfo = (props) => {
  return (
    <div>
        <h2>Name:{props.name}</h2>
        
        <h2>PlayList: {JSON.stringify(props.playlist)}</h2>

        <ol>
            {
                props.playlist.map((item,index)=>(
                    <li key={item}>{item}</li>
                ))
            }
        </ol>
        <h2>Playlist 2: {JSON.stringify(props.playlist1)}</h2>
            <ol>
                {
                    props.playlist1.map((item,index)=>(
                        <li key={index}> {item.info}</li>
                    ))
                }
            </ol>
    </div>
  )
}

export default DisplayInfo