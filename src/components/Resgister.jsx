import { yupResolver } from "@hookform/resolvers/yup";
import {useForm} from "react-hook-form"
import { registSchema } from "../validation/RegisterSchema"
import { useState } from "react";
import img1 from '../assets/img1.jpg'


export default function Register() {

   const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState("");

  const {register ,  handleSubmit, reset, formState: {errors, isValid, isSubmitting } } = useForm({
    resolver:yupResolver(registSchema),
    mode: "onTouched"
  })

  function onSubmit(data){

    console.log("submition data", {
      fullname: data.fullname,
      email: data.email,
      password: data.password
    });
    setSuccess("Registration compleated succefully.")
  }

    function handleReset() {
    reset();
    setShowPassword(false);
    setSuccess("");
  }

    return (
     <div>
        <div className="row align-items-center py-4">

      <div className="col-12 col-md-6 col-lg-6">
            <div className='image-wrapper position-relative'>
                <img src={img1} alt="register image" className='img-fluid form-img'/>

                <div className="image-text mt-0 d-md-block">
                <h1>Welcome to Our Platform</h1>
                <p>Create your account and get started</p>
                </div>
      </div>
      </div>



       <div className="col-12 col-md-6 col-lg-5 p-5">
           
            <form className="form w-100" onSubmit={handleSubmit(onSubmit)}>
              

                 <h1 className='header mb-5'>Create acount</h1>
                  {success && <div className="text-success  border border-success rounded-2  p-2 ">{success}</div>}

                    <div className='form-lable fw-semibold'>Full Name</div>
                    { errors.fullname && <div className="text-danger ">{errors.fullname.message}</div>}
                    <input 
                    type= "text" 
                    className='form-control custom-input form-control-lg mb-3'
                     placeholder='Please enter your full name'
                     {...register("fullname")}
                     />
                     
                     

                    <div className='form-lable fw-semibold'>Email</div>
                    { errors.email && <div className="text-danger ">{errors.email.message}</div>}
                    <input type= "email" 
                    className='form-control custom-input form-control-lg mb-3' 
                    placeholder='Please enter your email'
                    {...register("email")}
                    />
                    
                    

                    <div className='form-lable fw-semibold'>Password</div>
                    { errors.password && <div className="text-danger ">{errors.password.message}</div>}
                    <input type= {showPassword ? "text" : "password"}
                    className='form-control custom-input form-control-lg mb-3' 
                    placeholder='Please enter your password'
                    {...register("password")}
                    />
                    

                    <div className='form-lable fw-semibold'>Confirming Password</div>
                    { errors.confirmPassword && <div className="text-danger ">{errors.confirmPassword.message}</div>}
                    <input type= {showPassword ? "text" : "password"}
                    className='form-control custom-input form-control-lg mb-3' 
                    placeholder='Please confirm your password'
                    {...register("confirmPassword")}
                    />

                    <div className="form-check">
                      <label className="form-check-lable" for="showPass">Show Password</label>
                      <input
                      className="form-check-input"
                      type="checkbox"
                      id="showPass"
                      checked={showPassword}
                      onChange={(e)=> setShowPassword(e.target.checked)}

                        />
                    </div>
                    
                    
                    <button className='btn btn-primary pink-btn w-100 my-3' type="submit" disabled={!isValid || isSubmitting}>
                      Register
                    </button>
                     <button className='btn btn-warning  w-100' type="button" onClick={handleReset} >rest form</button>
                </form>
            </div>
</div>
  
  </div>


    )

}