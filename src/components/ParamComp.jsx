import React from 'react'
import { useParams } from 'react-router-dom'
const ParamComp = () => {

    let {id} = useParams();
  return (
    <div>ParamComp
        <p>id : {id}</p>
    </div>
  )
}

export default ParamComp