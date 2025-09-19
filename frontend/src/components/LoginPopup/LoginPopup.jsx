import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { useEffect } from 'react'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios"

const LoginPopup = ({ setShowLogin }) => {
    const { url, setToken } = useContext(StoreContext)

    const [currentState, setCurrentState] = useState("Login")
    const [data, setData] = useState({
        name: "",
        email: "",
        password: ""
    })

    //function to update data state when input changes
    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const onLogin = async (event) => {
        event.preventDefault()
        //logic to call api so we need axios

        //validating fields before sending to backend
        if (!data.email || !data.password || (currentState === "Sign Up" && !data.name)) {
            alert("Please fill all required fields.")
            return;
        }

        let newUrl = url;
        if (currentState === "Login") {
            newUrl += "/api/user/login"
        }
        else {
            newUrl += "/api/user/register"
        }

        try {
            console.log("Sending data to backend:", data) // for debugging

            const response = await axios.post(newUrl, data);

            if (response.data.success) {
                setToken(response.data.token);
                localStorage.setItem("token", response.data.token) //successfully loggged in
                setShowLogin(false) //so login will be hidden after succcess authentication

            }
            else {
                alert(response.data.message)
            }
        } catch (error) {
            console.error("API ERROR:", error.response?.data || error.message)
            alert(error.response?.data?.message || "Something went wrong. Please try again.")
        }
    }

    //for verification use useeffct
    /*useEffect(()=>{
        console.log(data)
    },[data])*/

    return (
        <div className='login-popup'>
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currentState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className="login-popup-input">
                    {currentState === "Login" ? <></> :
                        <input
                            name='name'
                            onChange={onChangeHandler}
                            value={data.name}
                            type="text"
                            placeholder='your name'
                            required
                        />
                    }
                    <input
                        name='email'
                        onChange={onChangeHandler}
                        value={data.email}
                        type="email"
                        placeholder='your email'
                        required
                    />
                    <input
                        name='password'
                        onChange={onChangeHandler}
                        value={data.password}
                        type="password"
                        placeholder='password'
                        required
                    />
                </div>
                <button type='submit'>{currentState === 'Sign Up' ? "Create account" : "Login"}</button>
                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>i agree all terms and conditions</p>
                </div>
                {currentState === 'Login'
                    ? <p>Create a new account?<span onClick={() => setCurrentState("Sign Up")}>Click Here</span></p>
                    : <p>Already have an account?<span onClick={() => setCurrentState("Login")}>Login Here</span></p>
                }
            </form>
        </div>
    )
}

export default LoginPopup
