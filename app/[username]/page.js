import PaymentPage from '@/components/PaymentPage';
import React from 'react'


const username = async ({ params }) => {
  // Await the params object before accessing properties
  const { username } = await params;

  return (
    <>  
    <PaymentPage username={username}/>
    </>
  )
}

export default username
