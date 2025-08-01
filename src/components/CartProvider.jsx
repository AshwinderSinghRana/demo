import React, { createContext, useContext, useState } from 'react'



 const cartt=createContext()
export function CartProvider({children}) {
   const [count,setCount]=useState(0)
  return (
      <cartt.Provider value={{count,setCount}}>{children}</cartt.Provider>
  )
}

const useCarrt=()=>useContext(cartt)

export default useCarrt
