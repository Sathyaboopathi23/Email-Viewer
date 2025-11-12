import React from 'react'

const EmailItem = ({email}) => {
    const {subject, sender, isRead}=email;

  return (
    <div style={{padding:"10px",backgroundColor:isRead?"white":"lightgray"}}>
        <p style={{fontWeight:isRead?"normal":"bold"}}>{subject}</p>
        <small>{sender}</small>
    </div>
  )
}

export default EmailItem