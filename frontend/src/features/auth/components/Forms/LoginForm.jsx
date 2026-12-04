import React, { useContext, useState } from 'react'
import AuthInput from "@/shared/components/form/input/AuthInput";
import { validateEmail } from '@/shared/utils/helper'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '@/shared/context/useContext'
import { loginUser } from '@/features/auth/api/authAPI'
import Button from '@/shared/components/ui/Button';

export default function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)
  const { updateUser, fetchUser } = useContext(UserContext)
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate()

  //Handle Login Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateEmail(email)) {
      setError("Please Enter a valid Email Address");
      return;
    }
    if (!password) {
      setError("Please Enter the Password");
      return;
    }
    setError("")
    setIsLoading(true);
    //Login Api Call
    try {
      const response = await loginUser({
        email,
        password
      })
      const { token, role } = response.data
      if (token) {
        localStorage.setItem('token', token)
        updateUser(response.data)
        //Redirect based on role
        if (role === 'admin') {
          navigate('/admin/dashboard')
          fetchUser()
        } else {
          navigate('/user/dashboard')
          fetchUser()
        }
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message)
      } else {
        setError("Something went wrong . please try again")
      }
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <form onSubmit={handleSubmit}>

      <AuthInput
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        label="Email"
        placeholder='example@gmail.com'
        type='email'
        required={true}
      />

      <AuthInput
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Min 8 characters'
        label="Password"
        type="password"
        required={true}
        minLength={8}
      />
      {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}

      <Button
        type='submit'
        isLoading={isLoading}
        disabled={isLoading}
        className="w-full text-[18px] px-5"
      >
        Sign in
      </Button>
      <div className="mt-2 flex items-center justify-end">

        <button
          type="button"
          onClick={() => navigate('/auth/forgot-password')}
          className="text-emerald-400 hover:underline"
        >
          Forgot password?
        </button>

      </div>
    </form>
  );
}
