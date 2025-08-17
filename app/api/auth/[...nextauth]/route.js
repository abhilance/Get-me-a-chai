import NextAuth from 'next-auth'
import GitHubProvider from "next-auth/providers/github"
import Users from '@/models/user'
import Paymentmodel from '@/models/paymentmodel'
import mongoose from 'mongoose'

const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile, credentials }) {
      if(account.provider == "github"){
        const client = await mongoose.connect("mongodb://localhost:27017/chai")
        const currentUser = await Users.findOne({email: user.email})
        
        if(!currentUser){
          const newUser = new Users({              // Fixed: Users instead of user
            email: user.email,                     // Fixed: user.email instead of email
            username: user.email.split("@")[0],    // Fixed: user.email instead of email
          })
           await newUser.save()
         
        }
       
      }
      return true; // Added missing return statement
    },
     async session({ session, user, token }) {
      await mongoose.connect("mongodb://localhost:27017/chai")
      const dbuser= await Users.findOne({email:session.user.email})
      console.log(dbuser)
      session.user.name=dbuser.username
      session.user.username = dbuser.name
      session.user.profilepic = dbuser.profilepic
      session.user.coverpic = dbuser.coverpic
      session.user.razorpayid = dbuser.razorpayid
      session.user.razorpaysecret = dbuser.razorpaysecret
      return session
    },
  }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }