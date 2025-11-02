import { Button } from 'antd'
import React from 'react'

export const Buttons = ({title, onClick}) => {
  return (
    <div className='heroButton'>
    <Button onClick={onClick}> {title} </Button>
    </div>
  )
}
