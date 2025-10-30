"use client"

import { useState } from 'react'

export default function Regex() {
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [message, setMessage] = useState("")

    const handlePasswordChange = e => setPassword(e.target.value)
    const handleConfirmPasswordChange = e => setConfirmPassword(e.target.value)
    const handleEnterToValidate = e => { if (e.key === 'Enter') validate() }

    function validate() {
        const pswdRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[!@%&#$])[\da-z!@%&#$]{4,8}$/

        if (!pswdRegex.test(password)) {
            setMessage("Password must be 4-8 characters long, contain at least on lowercase letter, one number and one special character (!@%&#$)")
        }
        else if (password !== confirmPassword) {
            setMessage("Passwords do not match")
        }
        else {
            setMessage("Password is valid and confirmed")
            setPassword("")
            setConfirmPassword("")
        }
        setTimeout(() => setMessage(""), 5000)
        return
    }
    return (
        <div>
            <div className='main'>
                <h1>Regex</h1>
                {message && <p>{message}</p>}
                <div className='field'>
                    <label htmlFor="password">Password:</label>
                    <input type="text" id='password' placeholder='Type a password' value={password} onChange={handlePasswordChange} />
                    <label htmlFor="confirmPassword">Confirm password:</label>
                    <input type="text" id='confirmPassword' placeholder='Confirm password' value={confirmPassword} onChange={handleConfirmPasswordChange} onKeyDown={handleEnterToValidate} />
                </div>

                <button onClick={validate}>Validate</button>

            </div>
        </div>
    )
}