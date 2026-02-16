
import img1 from '../assets/img1.jpg'


export default function Register() {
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
           
            <div className="form w-100">
                 <h1 className='header mb-5'>Create acount</h1>

                    <div className='form-lable fw-semibold'>Full Name</div>
                    <input type= "text" 
                    className='form-control custom-input form-control-lg mb-3'
                     placeholder='Please enter your full name'/>

                    <div className='form-lable fw-semibold'>Email</div>
                    <input type= "email" 
                    className='form-control custom-input form-control-lg mb-3' 
                    placeholder='Please enter your email'/>

                    <div className='form-lable fw-semibold'>Password</div>
                    <input type= "password" 
                    className='form-control custom-input form-control-lg mb-3' 
                    placeholder='Please enter your password'/>

                    <div className='form-lable fw-semibold'>Confirming Password</div>
                    <input type= "password" 
                    className='form-control custom-input form-control-lg mb-3' 
                    placeholder='Please confirm your password'/>
                    
                    <button className='btn btn-warning pink-btn w-100'>Register</button>
            </div>
</div>
  
  </div>
</div>

    )

}