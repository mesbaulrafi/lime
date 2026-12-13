import React from 'react'

const Container = ({className,children}) => {
  return (
    <div className={`max-w-[1281px] w-full px-4 lg:px-0 m-auto ${className || ''}`}>{children}</div>
  )
}

export default Container
