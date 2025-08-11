
import phone from '../assets/phone.png'
import google from '../assets/google.png'
import close from '../assets/close.svg'
import Carousel from './Carousel'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleAuthProvider } from '../Firebase/firebase'


const Login = ({popUp,setPopUp}) => {

    const googleSignIn = async() =>{

        try {
            signInWithPopup(auth,googleAuthProvider)
            
        } catch (error) {
            console.error(error);
        }
        
    }

    

    return (
        <div className='fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white shadow-lg rounded-lg'>

            <div className='w-[360px] max:w-[400px] shadow-md p-5'>

                <div className=' flex justify-end'>
                    <img src={close} alt="" className='w-6' onClick={()=>setPopUp(false)} />
                </div>

                <Carousel/>

                <div className='my-2'>
                    <h1 className='text-center'>Help us become one of the safest places to buy and sell</h1>
                </div>

                <div className='flex border-2 border-blue-700 p-2 gap-2 rounded-sm my-3'>
                    <img src={phone} alt="" className='w-6 h-6 ' />
                    <h1 className='font-semibold text-blue-800'>Continue with phone</h1>
                </div>
                <div className='flex gap-2 my-3 border-2 border-neutral-300 p-2 rounded-sm cursor-pointer' onClick={googleSignIn}>
                    <img src={google} alt="" className='w-6 h-6' />
                    <h1 className='font-semibold text-neutral-500'>Continue with Google</h1>
                </div>
                <div className='flex gap-2 flex-col items-center'>
                    <p className='font-semibold'>OR</p>
                    <span className='font-bold'>Login with Email</span>

                </div>
                <div className='mt-16 flex flex-col justify-center'>
                    <p className='text-center'>All personal details are safe with us</p>
                    <p className='text-center my-2'>If you continue, you are accepting <span className='text-blue-600'>OLX Terms and Conditions and Privacy Policy</span></p>
                </div>
            </div>
        </div>
    )
}

export default Login
