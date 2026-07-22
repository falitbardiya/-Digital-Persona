import React from 'react'
import Section1 from './components/section1/Section1'

import PhoneButton from "./components/section1/PhoneButton"

const App = () => {
  const users=[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
      intro:' ',
      tag:'Satisfied',
      color:'royalblue'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D',
      intro:'',
      tag:'Underserved',
      color:'seagreen'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661767929421-3d7f6c6c228d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      tag:'Underbanked',
      color:'orange'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTMzfHx3b3JraW5nfGVufDB8fDB8fHww',
      intro:'',
      tag:'Average',
      color:'pink'
    },
    {
      img:'https://images.unsplash.com/photo-1545184180-25d471fe75eb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTUwfHx3b3JraW5nfGVufDB8fDB8fHww',
      intro:'',
      tag:'Underworked',
      color:'black'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <PhoneButton/>
    </div>
  )
}

export default App