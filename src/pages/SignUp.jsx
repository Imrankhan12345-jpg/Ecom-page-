import { Input } from "@mui/material";
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ForwardToInboxIcon from '@mui/icons-material/ForwardToInbox';
import { useState, useRef } from 'react';
import { useNavigate } from "react-router";
import './SignUp.css';

const SignUp = () => {

    const navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false);

    const email = useRef(null);
    const password = useRef(null);

    const ValidatorFunction = () => {

        if (email.current.value.trim() === "") {
            ShowToastify("Enter email address ");
            email.current.focus();
            return false;
        }
        if (CheckEmailValid() === false) {
            email.current.focus();
            return false;
        }
        else if (password.current.value === "") {
            password.current.focus();
            ShowToastify("Enter password");
            return false;
        }
        else if (password.current.value.length < 6) {
            password.current.focus();
            ShowToastify("Enter at least 6 characters in password");
            return false;
        }
        return true;
    };


    function CheckEmailValid() {

        var emailStr = email.current.value.trim();

        var checkIndex = emailStr.indexOf("@");
        var checkEmailat = emailStr.includes("@");

        var checkEmailDot = emailStr.includes(".");

        var checkUsername = checkIndex >= 3;

        var domainPart = checkIndex !== -1
            ? emailStr.slice(checkIndex + 1)
            : "";

        var checkDomain = domainPart.includes(".");
        var checkSpace = emailStr.includes(" ");

        if (emailStr === "") {
            ShowToastify("Please enter your email.");
            return false;
        }
        else if (checkSpace) {
            ShowToastify("Spaces are not allowed in email.");
            return false;
        }
        else if (!checkEmailat) {
            ShowToastify("Please add @ in your email.");
            return false;
        }
        else if (checkIndex !== emailStr.lastIndexOf("@")) {
            ShowToastify("Email must contain only one @.");
            return false;
        }
        else if (!checkUsername) {
            ShowToastify("Please enter at least 3 characters before @.");
            return false;
        }
        else if (!checkDomain || !checkEmailDot) {
            ShowToastify("Please enter a valid email domain.");
            return false;
        }
        else if (
            domainPart.startsWith(".") ||
            domainPart.endsWith(".") ||
            domainPart.includes("..")
        ) {
            ShowToastify("Please enter a valid domain.");
            return false;
        }
        else {
            return true;
        }
    }


    const ShowToastify = (message, type = "error") => {

        const toast = document.createElement("div");

        toast.innerText = message;

        toast.style.position = "fixed";
        toast.style.top = "20px";
        toast.style.right = "20px";
        toast.style.padding = "15px 25px";
        toast.style.borderRadius = "8px";
        toast.style.color = "white";
        toast.style.fontSize = "15px";
        toast.style.fontWeight = "500";
        toast.style.zIndex = "9999";
        toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";

        toast.style.backgroundColor =
            type === "success" ? "#16a34a" : "#dc2626";

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);

    };


    const Submit = (e) => {

        e.preventDefault();

        const res = ValidatorFunction();

        if (res === true) {

            const enteredEmail = email.current.value.trim().toLowerCase()
            const enteredPassword = password.current.value
            
            const users = JSON.parse(localStorage.getItem("Users")) || []

            const userExists = users.some(
                (user) => user.email == enteredEmail
            )

            if (userExists) {
            ShowToastify("This email is already registered.");
            email.current.focus();
            return;
            }

            const userData = {
                email: enteredEmail,
                password:enteredPassword
            };

            users.push(userData)

            localStorage.setItem("Users", JSON.stringify(users));

            ShowToastify("Your Form Successfully Submit", "success");

            navigate('/login')

            email.current.value = "";
            password.current.value = "";
            email.current.focus();
        }
    };


    return (
        <div id="signup-container">

            <form id="signup-form" onSubmit={Submit}>

                <h2 id="signup-heading">Create Account</h2>

            <div id="email-container">
                <Input
                    fullWidth
                    disableUnderline
                    type="email"
                    placeholder="Enter Email"
                    inputRef={email}
                    id="email-input"
                    className="signup-mui-input"
                />

            <span id="email-icon">
                <ForwardToInboxIcon />
            </span>
            
            </div>

                <div id="password-container">

                    <Input
                        fullWidth
                        disableUnderline
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        inputRef={password}
                        id="password-input"
                        className="signup-mui-input"
                    />

                    <span
                        id="password-toggle"
                        onClick={() => { setShowPassword(!showPassword) }}
                    >
                        {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                    </span>

                </div>

                <button type="submit" id="submitBtn">
                    SignUp
                </button>

            </form>

        </div>
    );
};

export default SignUp;
