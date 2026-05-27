import React from 'react';
import loginIng from '../../../assets/loginImg.avif'
import { useForm } from 'react-hook-form';
import useAuth from '../../../Hooks/useAuth/useAuth';
const SignUp = () => {
    const {register, handleSubmit, formState:{errors}}=useForm();
    const {SignUpUser}=useAuth()
    const handleSignUp =(data)=>{
        console.log(data)
         SignUpUser(data.email, data.password)
         .then(result=>{
            console.log(result.user)
         }).catch(error=>{
            console.log(error)
         })

    }
    return (
             <div>
             <div className="hero bg-base-200 min-h-screen flex  ">
                         
        
            <div className="card bg-base-100 w-120 h-130 max-w-sm shrink-0 shadow-2xl ml-48">
               <h1 className='pl-12 pt-8 text-2xl font-bold'>Welcome back!</h1>
               <h2 className='text-center pt-3 text-3xl font-extrabold text-primary'>SignUp</h2>
              <form onSubmit={handleSubmit(handleSignUp)} className="card-body">
                <fieldset className="fieldset">
                  <label className="label">Email</label>
                  <input type="email" className="input h-12" {...register('email',{required:true})} placeholder="Email" />
                  {
                    errors.email?.type==='required' && <p className='text-primary'>Email is required</p>
                  }
                  <label className="label">Password</label>
                  <input type="password" className="input h-12" {...register('password',{required:true,minLength:6, pattern:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/})} placeholder="Password" />
                  {
                    errors.password?.type === 'required' && <p className='text-primary'>Password is required</p>
                  }
                  {
                    errors.password?.type ==='minLength' && <p className='text-primary'>Password must be 6 length longer</p>
                  }

                  {
                    errors.password?.type ==='pattern' && <p className='text-primary'>Password must contain at least 8 characters, 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.</p>
                  }
                  <div><a className="link link-hover">Forgot password?</a></div>
                  <button className="btn btn-primary text-xl mt-4 h-12 ">SignUp</button>
                </fieldset>
              </form>
            </div>
            <div>  <img className='w-120 h-130  shadow-2xl ' src={loginIng} alt="" /></div>
          </div>
          <h2>Don't have an account<span>Register here</span></h2>
        </div>
    );
};

export default SignUp;