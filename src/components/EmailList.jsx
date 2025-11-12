import React from 'react'
import EmailItem from './EmailItem'

const EmailList = ({emails,currentMailbox}) => {
    if(emails.length===0){
        return <p>Your {currentMailbox} is empty</p>
    }
  return (
    <div>
        {emails.map((email)=>(
            <EmailItem key={email.id} email={email}/>
        ))}
    </div>
  )
}

export default EmailList