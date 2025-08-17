import {NextResponse} from "next/server"
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils"
import Payment from "@/models/paymentmodel"
import Razorpay from "razorpay"
import mongoose from "mongoose"
import Users from "@/models/user"


export async function POST(req){
    await mongoose.connect("mongodb://localhost:27017/chai")
    let body = await req.formData()
    body= Object.fromEntries(body)
    let p = await Payment.findOne({oid:body.razorpay_order_id})

    // const {razor_payment_id,razorpay_order_id,razorpay_signature}=req.body
    // const payment = 
if(!p){
    return NextResponse.json({sucess:false, message:"Order Id not found"})
}
// fetch the secret of the user who is getting the payment 
    let user = await Users.findOne({username: p.to_user})
    const secret = user.razorpaysecret

let xx= validatePaymentVerification({"order_id":body.razorpay_order_id, "payment_id":body.razorpay_payment_id},
    body.razorpay_signature,secret)

if(xx){
    const updatedPayment= await Payment.findOneAndUpdate({oid: body.razorpay_order_id},{done:true},{new:true})
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatedPayment.to_user}?paymentdone=true`)
}
else{
    return NextResponse.json({sucess:false, message:"Payment verification is failed"})
}
}