import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import { BsFillEyeFill, } from "react-icons/bs";
import { RiEyeOffLine } from "react-icons/ri";




import auth from "../../firebase/firebase.init";
import { useState } from "react";
import { Link } from "react-router";


const Register = () => {
    const [registerError, setRegisterError] = useState('');

    const [success, setSuccess] = useState('');

    const [showPassword, setShowPassword] = useState(false);


    const handleRegister = e => {
        e.preventDefault();
        console.log('Form submitting');
        const email = e.target.email.value;
        const password = e.target.password.value;
        const accepted = e.target.terms.checked;
        const name = e.target.name.value;
        console.log(name, email, password, accepted);
        setRegisterError('');
        setSuccess('');

        if (email == '') {
            setRegisterError('Email must required');
            return;
        }

        else if (password == '') {
            setRegisterError('Password should not be null');
            return;
        } else if (password.length < 6) {
            setRegisterError('Password should at lest 6 character or longer');
            return;
        }
        else if (!/[A-Z]/.test(password)) {
            setRegisterError('Password should have at least one uppercase character');
            return;
        }

        else if (!accepted) {
            setRegisterError('Please Accepts Our Terms & Conditions');
            return;
        }






        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result);
                setSuccess(`user successfully created on ${email}`);

                // update profile: 
                updateProfile(result.user, {
                    displayName: name, 
                    photoURL: "https://example.com/jane-q-user/profile.jpg"
                })
                .then(()=> console.log('Profile updated'))
                .catch(error => console.error(error));


                //send verification mail 
                sendEmailVerification(result.user)
                .then(()=>{
                    alert('Please check you email, and verify your account');
                })

            })
            .catch(error => {
                console.log("ERROR: ", error);
                setRegisterError(error.message);
            })

    }
    return (
        <div className="container mx-auto flex flex-col justify-center items-center">

            <div className="mx-auto md:w-1/2 mt-12">
                <h2 className="text-3xl mb-8 ">Please Register</h2>
                <form onSubmit={handleRegister}>
                    <input type="name" name="name" placeholder="Name" className="input border-none mb-4 w-3/4 py-2 px-4 bg-base-200 focus:outline-none" /> <br />
                    <input type="email" name="email" placeholder="email" className="input border-none mb-4 w-3/4 py-2 px-4 bg-base-200 focus:outline-none" />
                    <br />
                    <div className="relative mb-4 w-3/4 ">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="password"
                            className="input w-full py-2 px-4 border-none bg-base-200 focus:outline-none" /> <span onClick={() => setShowPassword(!showPassword)} className="absolute top-3 right-3">
                            {showPassword ?
                                <BsFillEyeFill></BsFillEyeFill> :
                                <RiEyeOffLine></RiEyeOffLine>
                            }</span>
                    </div>
                    {/* top-62.5 right-123 */}

                    <input type="checkbox" name="terms" id="terms" />
                    <label className="ml-2" htmlFor="terms">Accepts Our <a href="#">Terms and Conditions</a></label>
                    <br /> <br />
                    <input type="submit" value='Register' className="btn btn-secondary w-3/4 " />
                </form>
            </div>
            {
                registerError && <div className="text-lg text-red-600 flex justify-center items-center p-6">
                    <p>{registerError}</p>
                </div>
            }

            {
                success && <div role="alert" className="alert alert-success flex justify-center mt-8">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-bold text-lg">{success}</span>
                </div>
            }
            <p className="mt-8">Already have an account? Please <Link to='/login' className="font-mono underline  decoration-solid">Login</Link></p>
        </div>
    );
};

export default Register;