import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import auth from "../../firebase/firebase.init";
import { useRef, useState } from "react";
import { Link } from "react-router";

const Login = () => {
    const [loginError, SetLoginError] = useState('');
    const [success, setSuccess] = useState('');
    const emailRef = useRef(null);

    const handleLogin = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password);
        SetLoginError('');
        setSuccess('');


        if (email == '') {
            SetLoginError('You did not entered the Email');
            return;
        }
        else if (password == '') {
            SetLoginError('You did not entered the Password');
            return;
        }




        signInWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user);
                
                if(result.user.emailVerified){
                    setSuccess('Logged in successful', result.user.email);
                }
                else{
                    alert('Please, Verify your email address first');
                }
            })
            .catch(error => {
                console.error(error);
                SetLoginError(error.message)
            });
    }

    const handleForgetPassWord  = ()  =>{
        const email = emailRef.current.value;
        if(!email){
            console.log('please provide a email', email);
            SetLoginError('')
            return;
        }
        else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+$/.test(email)){
            console.log('please enter a valid email address');
            return;
        }

        sendPasswordResetEmail(auth, email)
        .then(()=> alert('Please Check your email'))
        .catch(error => console.error(error))

        
    }
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Login now!</h1>
                    <p className="py-6">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                </div>
                <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <fieldset className="fieldset">
                            <form onSubmit={handleLogin}>
                                <label className="label">Email</label>
                                <input type="email" className="input" name="email" placeholder="Email" ref={emailRef} />
                                <label className="label">Password</label>
                                <input type="password" className="input" name="password" placeholder="Password" />
                                <div><a onClick={handleForgetPassWord} className="link link-hover">Forgot password?</a></div>
                                <div>
                                    {
                                        loginError && <div role="alert" className="alert alert-error alert-soft bg-white border-none">
                                            <span>{loginError}</span>
                                        </div>
                                    }

                                    {success && <div role="alert" className="alert alert-success alert-soft">
                                        <span>{success}</span></div>
                                    }

                                </div>
                                <button className="btn btn-neutral mt-4">Login</button>
                            </form>

                            <p>New to this website? Please <Link to='/register' className="font-mono underline  decoration-solid">Register</Link></p>
                        </fieldset>
                    </div>




                </div>
            </div>
        </div>
    );
};

export default Login;