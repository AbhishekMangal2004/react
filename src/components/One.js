import React, { useEffect } from 'react'

const One = () => {

  useEffect(() => {
    console.log("Mount One")
  }, [])

  return (
    <div>One</div>
  )
}

export default One