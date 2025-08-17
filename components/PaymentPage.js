"use client"
import React from 'react'
import { useEffect } from 'react'
import Script from 'next/script'
import { fetchpayments, initiate } from '@/actions/useractions'
import { useFormState } from 'react-dom'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import mongoose, { set } from 'mongoose'
import { fetchuser } from '@/actions/useractions'
import { useRouter } from 'next/navigation'
import { useSearchParams } from 'next/navigation'
import { Bounce } from 'react-toastify'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PaymentPage = ({ username }) => {
    const [paymentform, setpaymentform] = useState({})
    // useEffect(() => {
    //     getdata()
    // }, [])
useEffect(() => {
  if (!username) return // Don’t run if username not ready
  getdata()
}, [username])


    const handleChange = (e) => {
        setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const [currentuser, setcurrentuser] = useState({})
    const [payments, setpayments] = useState([])
    const router = useRouter();
    const searchParams = useSearchParams()

    const getdata = async () => {
        let u = await fetchuser(username)
        setcurrentuser(u)
        let dbpayments = await fetchpayments(username)
        setpayments(dbpayments)
        console.log(u, dbpayments)
    }
// const getdata = async () => {
//   const u = await fetchuser(username)
//   console.log("Fetched User Data:", u) // ✅ Debug
//   if (u) setcurrentuser(u)
// }
    const pay = async (amount,) => {
        let a = await initiate(amount, username, paymentform)
        let orderId = a.id
        var options = {
            "key": currentuser.razorpayid, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "get me a chai", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }

        }
        var rzp1 = new Razorpay(options);

        rzp1.open();


    }

     useEffect(() => {
        if(searchParams.get("paymentdone") == "true"){
        toast('Thanks for your donation!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
            });
        }
        router.push(`/${username}`)
     
    }, [])

    return (
        <>

        <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light" />
            {/* Same as */}
            <ToastContainer />
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>
            {/* <Script> */}
            {/* {`var options = {
                    "key": "YOUR_KEY_ID", // Enter the Key ID generated from the Dashboard
                "amount": "50000", // Amount is in currency subunits.
                "currency": "INR",
                "name": "Acme Corp", //your business name
                "description": "Test Transaction",
                "image": "https://example.com/your_logo",
                "order_id": "order_9A33XWu170gUtm", // This is a sample Order ID. Pass the id obtained in the response of Step 1
                "callback_url": "https://eneqd3r9zrjok.x.pipedream.net/",
                "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                    "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
    },
                "notes": {
                    "address": "Razorpay Corporate Office"
    },
                "theme": {
                    "color": "#3399cc"
    }
}
                var rzp1 = new Razorpay(options);
                document.getElementById('rzp-button1').onclick = function(e){
                    rzp1.open();
                e.preventDefault();
}`}
            </Script> */}



            <div className='cover w-full items-center justify-center flex flex-col relative'>
  {/* Cover Pic */}
  {!currentuser?.coverpic ? (
    <div className="w-full h-70 bg-gray-300 animate-pulse"></div> // Skeleton loader
  ) : (
    <img
      className="w-full h-70"
      src={currentuser.coverpic}
      alt="Cover Pic"
    />
  )}

  {/* Profile Pic */}
  {!currentuser?.profilepic ? (
    <div className="absolute bottom-0 rounded-full border-white border-2 bg-gray-300 animate-pulse" style={{ width: 80, height: 80 }}></div> // Circular skeleton loader
  ) : (
    <img
      className="absolute bottom-0 rounded-full border-white border-2"
      width={80}
      src={currentuser.profilepic}
      alt="Profile Pic"
    />
  )}
</div>

            <div className=" info flex flex-col justify-center items-center">
                <div>
                    @{username}
                </div>

               <div className='text-slate-400'>
                    Lets help {username} get a chai!

                </div>
                <div className='text-slate-400'>
                  {payments.length} Payments .   ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
                </div>
            </div>
            <div className="payments flex  mx-19 gap-3 my-3 w-[90%] ">
                <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg text-white px-2 md:p-10">
                        {/* Show list of all the supporters as a leaderboard  */}
                        <h2 className='text-2xl font-bold my-5'> Top 10 Supporters</h2>
                        <ul className='mx-5 text-lg'>
                            {payments.length == 0 && <li>No payments yet</li>}
                            {payments.map((p, i) => {
                                return <li key={i} className='my-4 flex gap-2 items-center'>
                                    <span>
                                        {p.name} donated <span className='font-bold'>₹{p.amount}</span> with a message &quot;{p.message}&quot;
                                    </span>
                                </li>
                            })}

                        </ul>
                    </div>

                <div className="makepay  bg-slate-900 w-1/2 p-10 ">
                    <h1>Make payments</h1>
                    <div className="inputs flex flex-col gap-2 ">
                        <input onChange={handleChange} value={paymentform.name || ''} name="name" className=' bg-slate-800 p-2 rounded-lg' placeholder='Enter Name*' type="text" />
                        <input onChange={handleChange} value={paymentform.message || ''} name="message" className=' bg-slate-800 p-2 rounded-lg' placeholder='Enter Message*' type="text" />
                        <input onChange={handleChange} value={paymentform.amount || ''} name="amount" className=' bg-slate-800 p-2 rounded-lg' placeholder='Enter Amount*' type="text" />
                        <button onClick={()=>pay(Number.parseInt(paymentform.amount)*100)}className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-purple-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2    disabled:bg-purple-600 disabled:from-purple-100" disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length<1}>Pay</button>
                        <div className='flex gap-2'>
                            <button className='bg-slate-800 p-2 rounded-lg' onClick={() => pay(1000)}>Pay ₹10</button>
                            <button className='bg-slate-800 p-2 rounded-lg' onClick={() => pay(2000)}>Pay ₹20</button>
                            <button className='bg-slate-800 p-2 rounded-lg' onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default PaymentPage
