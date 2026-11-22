import { Link } from 'react-router-dom'
import AuthCard, { Field } from '../components/AuthCard'
import Testimonials from '../components/Testimonials'

export default function Login() {
  return (
    <>
      <AuthCard title="Login" subtitle="Welcome back! Please log in to access your account." primary="Login" altLabel="Sign Up" altTo="/signup">
        <Field name="email" type="email" placeholder="Enter your Email" />
        <Field name="password" type="password" placeholder="Enter your Password" />
        <Link to="/login" className="col-span-full mt-4 text-center text-xs underline">Forgot Password?</Link>
      </AuthCard>
      <Testimonials />
    </>
  )
}
