import { FaEye } from "react-icons/fa";

export default function App() {
  return (
  <>
   <div className="h-screen flex items-center justify-center flex-col gap-5">
     <form className=" shadow-2xl w-130 px-6 pt-6 pb-8 flex flex-col items-center">


      {/* header */}
      <h2 className="font-poppins font-semibold text-Gray9 capitalize text-[32px] mb-5">sign in</h2>
      {/* inputs */}
       <div className="w-full">
           <div className="w-full ">
              <input type='text' placeholder='email' className="w-full mb-3 py-4 px-3.5 border border-Gray1 rounded-md capitalize font-poppins text-[16px] font-normal"></input>
           </div>
           <div className=" w-full relative">
              <input type='text' placeholder='password'className="w-full mb-3 py-4 px-3.5 border border-Gray1 rounded-md capitalize font-poppins text-[16px] font-normal mb-[16px]"></input>
              <FaEye className="absolute top-5 right-4"/>
           </div>
          <div className="flex items-center justify-between mb-5">
             <div className="flex items-center gap-1.5">
              <input type="checkbox"className="w-[20px] h-[20px] border border-Gray2 rounded-[3px]"></input>
              <span className="capitalize font-poppins font-normal text-[14px] text-Gray6">remember me</span>
             </div>
              <a className="capitalize font-poppins font-normal text-[14px] text-Gray6">forget password</a>
       </div>
      {/* login */}
      <button className="py-4.5 px-54.25 bg-Primary rounded-full mb-5 text-white font-poppins font-semibold text-[14px]">login</button>
      <div className="w-full flex items-center justify-center gap-1">
            <p className="font-poppins text-[14px] font-normal text-Gray6 capitalize">Don’t have account?</p>
            <a className=" capitalize text-[14px] font-poppins font-medium text-Gray9"> Register</a>
      </div>

     </div>
     </form>
   </div>





<div className="h-screen flex items-center justify-center" >
  <form className="w-130 shadow-2xl flex flex-col px-6 pt-6 pb-8">

    {/* header */}
      <h2 className="font-poppins font-semibold text-[32px] text-Gray9 mb-5 text-center">Create Account</h2>
       {/* inputs */}
      <div className="flex flex-col gap-3">
         <div>
           <input type="text" placeholder="email" className="  border border-Gray1 rounded-md w-full font-poppins capitalize px-3.5 py-4 text-[14px] font-normal"></input>
           </div>
         <div className="w-full relative">
               <input type="text" placeholder="password"className="border border-Gray1 rounded-md w-full font-poppins capitalize px-3.5 py-4 text-[14px] font-normal"></input>
               <FaEye className="absolute top-5 right-4" />
         </div>
         <div className="w-full relative">
               <input type="text" placeholder="Confirm Password"className=" mb-3 border border-Gray1 rounded-md w-full font-poppins capitalize px-3.5 py-4 text-[14px] font-normal"></input>
               <FaEye className="absolute top-5 right-4" />
         </div>
       </div>
        {/* cheakbox */}
      <div className="flex items-center mb-5 gap-1">
               <input type="checkbox" className="w-5 h-5 border border-Gray2 rounded-[3px]  "></input>
               <span className="font-poppins text-Gray6 font-normal ml-0.5 ">Accept all terms & Conditions</span>
      </div>
        {/* login */}
      <button className="w-full bg-Primary rounded-full py-3.5 text-white font-poppins font-semibold mb-5">Create Account</button>
      <div className="flex items-center justify-center gap-1">
               <p className="font-poppins text-Gray6 capitalize font-medium">Already have account</p>
               <a className="font-poppins text-Gray9 font-medium">login</a>
      </div>
  </form>
</div>
  </>
  )
}




  


