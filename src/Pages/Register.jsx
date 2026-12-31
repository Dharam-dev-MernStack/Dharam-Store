import { useState } from 'react'
import { Link } from 'react-router-dom'
import register from "../assets/register.webp"

const Register = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name,setname]=useState("")
    
    const handlesubmit = (e)=>{
e.preventDefault();
console.log("User register successfully",{name,email,password})
    }

  return (
    <div className="flex">
        
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 md:p-12">
        <form onSubmit={handlesubmit}
         className='w-full max-w-md bg-white rounded-lg border shadow-sm p-6'>
          <div className="flex justify-center mb-6">
            <h2 className="text-xl font-medium">DharamStore</h2>
            </div>  
            <h2 className="text-2xl font-bold text-center mb-6">Hey there!👋</h2>
            <p className="text-center mb-6">Enter Name Email and password to Register</p>
            
              <div className="mb-4">
                <label className='block text-sm font-semibold mb-2'>Name:</label>
                <input type="text"
                value={name}
                onChange={(e)=>setname(e.target.value)}
                className='w-full p-2 border rounded'
                placeholder='Enter your Name' />
            </div>
            
            
            
            <div className="mb-4">
                <label className='block text-sm font-semibold mb-2'>Email:</label>
                <input type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className='w-full p-2 border rounded'
                placeholder='Enter your email' />
            </div>
            <div className="mb-4">
                <label className='block text-sm font-semibold mb-2'>Password</label>
                <input type="password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                className='w-full p-2 border rounded'
                placeholder='Enter your password' />
            </div>
            <button className='w-full bg-black text-white p-2 rounded-lg font-semibold hover:bg-gray-800 transition'
            type='submit'>
                Sign Up
            </button>
            <p className='mt-6 text-center text-sm'>
                Don't have an account?{" "}
                <Link to="/login" className='text-blue-500'>Login</Link>
            </p>
        </form>
        </div>

        {/* RIGHT - Image - Ab ye Form jitni hi rahegi */}
        <div className="hidden md:block w-1/2 relative overflow-hidden">
            <img src={register} alt="Login" className='absolute inset-0 h-full w-full object-cover' />
        </div>
    </div>
  )
}

export default Register