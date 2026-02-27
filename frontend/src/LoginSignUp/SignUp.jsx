import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SignUp.css';

const SignUp = () => {
    const [form, setForm] = useState({
        lastname: '',
        firstname: '',
        nickname: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: ''
    });

    const navigate = useNavigate(); // for programmatic navigation

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);
                navigate("/login"); // redirect to login after successful signup
            } else {
                alert(data.error);
            }

        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container">
            <div className="header">
                <div className="text">Sign Up</div>
                <div className="underline"></div>
            </div>

            <form className="inputs" onSubmit={handleSubmit}>
                <div className="input">
                    <label htmlFor="lastname">Last Name</label>
                    <input id="lastname" name="lastname" type="text" onChange={handleChange} required />
                </div>

                <div className="input">
                    <label htmlFor="firstname">First Name</label>
                    <input id="firstname" name="firstname" type="text" onChange={handleChange} required />
                </div>

                <div className="input">
                    <label htmlFor="nickname">Nickname</label>
                    <input id="nickname" name="nickname" type="text" onChange={handleChange} />
                </div>

                <div className="input">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" onChange={handleChange} required />
                </div>

                <div className="input">
                    <label htmlFor="username">Username</label>
                    <input id="username" name="username" type="text" onChange={handleChange} required />
                </div>

                <div className="input">
                    <label htmlFor="password">Password</label>
                    <input 
                        id="password" 
                        name="password" 
                        type="password" 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="input">
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input 
                        id="confirmPassword" 
                        name="confirmPassword" 
                        type="password" 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="submit-container">
                    <button type="submit" className="submit">Sign Up</button>
                </div>
            </form>

            <p>
                Already have an account? <Link to="/login">Login here</Link>
            </p>
        </div>
    );
};

export default SignUp;