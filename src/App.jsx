import React, { useState } from 'react'
import { emails } from './components/emails';
import EmailList from './components/EmailList';

const App = () => {
  const [currentMailbox,setCurrentMailbox]=useState("inbox");

  const filterEmails=emails.filter(
    (email)=>email.mailbox===currentMailbox
  )
  return (
    <div>
      <h1>Email Inbox Viewer</h1>
      <div style={{marginBottom:"10px"}}>
        <button onClick={()=>setCurrentMailbox("inbox")}>Inbox</button>
        <button onClick={()=>setCurrentMailbox("spam")}>Spam</button>
        <button onClick={()=>setCurrentMailbox("drafts")}>Drafts</button>
      </div>
         <EmailList emails={filterEmails} currentMailbox={currentMailbox}/>
    </div>
  )
}

export default App