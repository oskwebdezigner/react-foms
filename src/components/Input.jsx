import React from 'react'

const Input = ({className, placeholder, inputType}) => {
  return (
    <input 
        type={inputType ? inputType : 'text'} 
        placeholder={placeholder} 
        className={className} 
    />
  )
}

export default Input