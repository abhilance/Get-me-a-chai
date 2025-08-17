"use server"
import Razorpay from "razorpay"
import Payment from "@/models/paymentmodel"
import mongoose from "mongoose"
import Users from "@/models/user"

export const initiate =async (amount , to_user,paymentform)=>{
  await mongoose.connect("mongodb://localhost:27017/chai")
   // fetch the secret of the user who is getting the payment 
    let user = await Users.findOne({username: to_user})
    const secret = user.razorpaysecret

    var instance = new Razorpay({ key_id: user.razorpayid, key_secret: secret })
//   var instance = new Razorpay ({key_id:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,key_secret:process.env.KEY_SECRET})
  instance.orders.create,({
    amoumt:50000,
    currency:"INR",
    receipt: "receipts#1",
    notes:{
    key1: "value3",
    key2:"value2"
}  
})
let options = {
    amount: Number.parseInt(amount),
    currency:"INR"
}
let x= await instance.orders.create(options)


await Payment.create({oid: x.id,amount: amount/100, to_user : to_user , name: paymentform.name,message:paymentform.message})
return x
}

// export const fetchuser = async(username)=>{
//    await mongoose.connect("mongodb://localhost:27017/chai")
//    console.log(username)
//    let u = await Users.findOne({username:username})
//    let user= u.toObject({flattenObjectsIds:true})
//    return user

// }
// export const fetchpayments= async()=>{
//    await mongoose.connect("mongodb://localhost:27017/chai")
//    let p= await Payment.find({to_user:username}).sort({amount:-1}).lean()
//    return p;
// }
// export const fetchuser = async (username) => {
//    await mongoose.connect("mongodb://localhost:27017/chai")
//    console.log("Fetching user:", username)
//    let u = await Users.findOne({ username }).lean()
//    return u
// }

// export const fetchpayments = async (username) => {
//    await mongoose.connect("mongodb://localhost:27017/chai")
//    console.log("Fetching payments for:", username)
//    let p = await Payment.find({ to_user: username }).sort({ amount: -1 }).lean()
//    return p
// }

export const fetchuser = async (username) => {
    await mongoose.connect("mongodb://localhost:27017/chai")
    console.log("Fetching user:", username)
    let u = await Users.findOne({ username}).lean()
    if (!u) return null

    // Sanitize ObjectId and Date
    return {
        ...u,
        _id: u._id.toString(),
        createdAt: u.createdAt?.toISOString(),
        updatedAt: u.updatedAt?.toISOString()
    }
}

export const fetchpayments = async (username) => {
    await mongoose.connect("mongodb://localhost:27017/chai")
    console.log("Fetching payments for:", username)
    let payments = await Payment.find({ to_user: username, done:true }).sort({ amount: -1 }).lean()

    // Sanitize all payments
    return payments.map(p => ({
        ...p,
        _id: p._id.toString(),
        createdAt: p.createdAt?.toISOString(),
        updatedAt: p.updatedAt?.toISOString()
    }))
}
export const updateProfile = async (data , oldusername)=>{
    await mongoose.connect("mongodb://localhost:27017/chai")
    let ndata=data
    // if(oldusername==ndata){
    //     let u = await Users.findOne({username:ndata.username})
    //     if(u){
    //         return{error: "username already exist"}
    //     }
    // }
    // await Users.updateOne({email:ndata.email},ndata)

     if (oldusername !== ndata.username) {
        let u = await Users.findOne({ username: ndata.username })
        if (u) {
            return { error: "Username already exists" }
        }   
        await Users.updateOne({email: ndata.email}, ndata)
        // Now update all the usernames in the Payments table 
        await Payment.updateMany({to_user: oldusername}, {to_user: ndata.username})
        
    }
    else{

        
        await Users.updateOne({email: ndata.email}, ndata)
    }
}