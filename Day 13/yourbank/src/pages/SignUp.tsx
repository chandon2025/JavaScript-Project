import AuthCard, { Field } from '../components/AuthCard'
import Testimonials from '../components/Testimonials'

export default function SignUp() {
  return (
    <>
      <AuthCard title="Sign Up" subtitle="Join our community today! Create an account to unlock exclusive features and personalized experiences." primary="Sign Up" altLabel="Login" altTo="/login">
        <Field name="first" placeholder="Enter First Name" />
        <Field name="last" placeholder="Enter Last Name" />
        <Field name="email" type="email" placeholder="Enter your Email" />
        <Field name="password" type="password" placeholder="Enter your Password" />
      </AuthCard>
      <Testimonials intro="Lorem ipsum dolor sit amet consectetur. Blandit odio semper risus pellentesque elit. Pellentesque eget ut imperdiet nulla penatibus." />
    </>
  )
}
