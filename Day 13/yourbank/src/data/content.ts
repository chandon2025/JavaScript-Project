import {
  Briefcase, Download, Banknote, Wallet, PiggyBank, Landmark, BookOpen,
  Building2, LineChart, CircleDollarSign, Layers, Sparkles, IndianRupee, LayoutGrid,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Careers', to: '/careers' },
  { label: 'About', to: '/about' },
  { label: 'Security', to: '/security' },
]

export interface Item { title: string; text: string; icon?: LucideIcon }

export const products: Item[] = [
  { title: 'Checking Accounts', icon: Briefcase, text: 'Enjoy easy and convenient access to your funds with our range of checking account options. Benefit from features such as online and mobile banking, debit cards, and free ATM access.' },
  { title: 'Savings Accounts', icon: Download, text: "Build your savings with our competitive interest rates and flexible savings account options. Whether you're saving for a specific goal or want to grow your wealth over time, we have the right account for you." },
  { title: 'Loans and Mortgages', icon: Banknote, text: 'Realize your dreams with our flexible loan and mortgage options. From personal loans to home mortgages, our experienced loan officers are here to guide you through the application process and help you secure the funds you need.' },
]

export interface UseCase {
  heading: string
  text: string
  items: { label: string; icon: LucideIcon }[]
  stats: { value: string; label: string }[]
}

export const useCases: { individuals: UseCase; business: UseCase } = {
  individuals: {
    heading: 'For Individuals',
    text: 'For individuals, our mortgage services pave the way to homeownership, and our flexible personal loans provide vital support during various life milestones. We also prioritize retirement planning, ensuring a financially secure future for our customers',
    items: [
      { label: 'Managing Personal Finances', icon: Wallet },
      { label: 'Saving for the Future', icon: PiggyBank },
      { label: 'Homeownership', icon: Landmark },
      { label: 'Education Funding', icon: BookOpen },
    ],
    stats: [
      { value: '78%', label: 'Secure Retirement Planning' },
      { value: '63%', label: 'Manageable Debt Consolidation' },
      { value: '91%', label: 'Reducing financial burdens' },
    ],
  },
  business: {
    heading: 'For Business',
    text: 'For businesses, we empower growth with working capital solutions that optimize cash flow, and our tailored financing options fuel business expansion. Whatever your financial aspirations, YourBank is committed to providing the right tools and support to achieve them',
    items: [
      { label: 'Startups and Entrepreneurs', icon: Building2 },
      { label: 'Cash Flow Management', icon: Banknote },
      { label: 'Business Expansion', icon: LineChart },
      { label: 'Payment Solutions', icon: CircleDollarSign },
    ],
    stats: [
      { value: '65%', label: 'Cash Flow Management' },
      { value: '70%', label: 'Drive Business Expansion' },
      { value: '45%', label: 'Streamline payroll processing' },
    ],
  },
}

export const featureTabs = ['Online Banking', 'Financial Tools', 'Customer Support']

export const features: Item[] = [
  { title: '24/7 Account Access', text: 'Enjoy the convenience of accessing your accounts anytime, anywhere through our secure online banking platform. Check balances, transfer funds, and pay bills with ease.' },
  { title: 'Mobile Banking App', text: 'Stay connected to your finances on the go with our user-friendly mobile banking app. Easily manage your accounts, deposit checks, and make payments from your smartphone or tablet.' },
  { title: 'Secure Transactions', text: 'Rest assured knowing that your transactions are protected by industry-leading security measures. We employ encryption and multi-factor authentication to safeguard your financial information.' },
  { title: 'Bill Pay and Transfers', text: 'Save time and avoid late fees with our convenient bill pay service. Set up recurring payments or make one-time transfers between your accounts with just a few clicks.' },
]

export const faqs = [
  { q: 'How do I open an account with YourBank?', a: 'Opening an account with YourBank is easy. Simply visit our website and click on the "Open an Account" button. Follow the prompts, provide the required information, and complete the application process. If you have any questions or need assistance, our customer support team is available to help.' },
  { q: 'What documents do I need to provide to apply for a loan?', a: "The documents required for a loan application may vary depending on the type of loan you are applying for. Generally, you will need to provide identification documents (such as a passport or driver's license), proof of income (such as pay stubs or tax returns), and information about the collateral (if applicable). Our loan officers will guide you through the specific requirements during the application process." },
  { q: 'How can I access my accounts online?', a: `Accessing your accounts online is simple and secure. Visit our website and click on the "Login" button. Enter your username and password to access your accounts. If you haven't registered for online banking, click on the "Enroll Now" button and follow the registration process. If you need assistance, our customer support team is available to guide you.` },
  { q: 'Are my transactions and personal information secure?', a: 'At YourBank, we prioritize the security of your transactions and personal information. We employ industry-leading encryption and multi-factor authentication to ensure that your data is protected. Additionally, we regularly update our security measures to stay ahead of emerging threats. You can bank with confidence knowing that we have robust security systems in place.' },
  { q: 'Can I manage my accounts from my phone?', a: 'Yes. Our mobile banking app lets you check balances, transfer funds, deposit checks, and pay bills from your smartphone or tablet, with the same level of security as our online platform.' },
  { q: 'How do I contact customer support?', a: 'You can reach our support team any time at support@yourbank.com or call us on +91 91813 23 2309. We are happy to help with any questions.' },
]

export const testimonials = {
  individuals: [
    { name: 'Sara T', text: 'YourBank has been my trusted financial partner for years. Their personalized service and innovative digital banking solutions have made managing my finances a breeze.' },
    { name: 'John D', text: 'I recently started my own business, and YourBank has been instrumental in helping me set up my business accounts and secure the financing I needed. Their expert guidance and tailored solutions have been invaluable.' },
    { name: 'Emily G', text: "I love the convenience of YourBank's mobile banking app. It allows me to stay on top of my finances and make transactions on the go. The app is user-friendly and secure, giving me peace of mind." },
  ],
  businesses: [
    { name: 'Arjun M', text: 'Working capital solutions from YourBank helped us smooth out cash flow during our busiest season. The team truly understands small business needs.' },
    { name: 'Priya K', text: 'Payroll processing used to take us days. With YourBank it is streamlined and secure, and support is always one message away.' },
    { name: 'Daniel R', text: 'Their tailored financing options fuelled our expansion into two new cities. Transparent, fast, and genuinely supportive.' },
  ],
}

export const security: Item[] = [
  { title: 'Secure Online Banking Platform', icon: LayoutGrid, text: 'Our online banking platform is built with multiple layers of security to safeguard your information. We utilize industry-standard encryption protocols to ensure that your data remains confidential and protected during transmission.' },
  { title: 'Multi-Factor Authentication', icon: Layers, text: 'To enhance the security of your online banking experience, we employ multi-factor authentication. This additional layer of security requires you to provide multiple pieces of identification, such as a password and a one-time verification code, to access your account.' },
  { title: 'Fraud Monitoring', icon: Sparkles, text: 'We have sophisticated fraud detection systems in place to monitor your accounts for any suspicious activities. Our dedicated team works around the clock to detect and prevent unauthorized transactions, providing you with peace of mind.' },
  { title: 'Secure Mobile Banking', icon: IndianRupee, text: 'Our mobile banking app is designed with the same level of security as our online banking platform. You can confidently access your accounts, make transactions, and manage your finances on the go, knowing that your information is protected.' },
]

export const values: Item[] = [
  { title: 'Integrity', text: 'We conduct ourselves with utmost honesty, transparency, and ethical behavior. We believe in doing what is right for our customers, colleagues, and stakeholders, even when faced with difficult choices.' },
  { title: 'Customer Centricity', text: 'Our customers are at the heart of everything we do. We are dedicated to understanding their needs, providing personalized solutions, and delivering exceptional service that exceeds expectations.' },
  { title: 'Collaboration', text: 'We foster a collaborative and inclusive work environment, where teamwork and diversity are celebrated. By leveraging the unique strengths and perspectives of our employees, we drive innovation and achieve greater success together.' },
  { title: 'Innovation', text: 'We embrace change and constantly seek innovative solutions to meet the evolving needs of our customers. We encourage our employees to think creatively, challenge conventions, and explore new ideas to drive the future of banking.' },
]

export const benefits: Item[] = [
  { title: 'Competitive Compensation', text: 'We provide a competitive salary package that recognizes the skills and expertise of our employees. YourBank believes in rewarding exceptional performance and offering opportunities for financial growth.' },
  { title: 'Health and Wellness', text: 'We prioritize the health and well-being of our employees by providing comprehensive medical, dental, and vision insurance plans. We also offer wellness programs, gym memberships, and resources to support a healthy lifestyle.' },
  { title: 'Retirement Planning', text: 'YourBank is committed to helping employees plan for their future. We offer a retirement savings plan with a generous employer match to help them build a secure financial foundation for the long term.' },
  { title: 'Work-Life Balance', text: 'We understand the importance of maintaining a healthy work-life balance. YourBank offers flexible work arrangements, paid time off, parental leave, and other programs that support employees in managing their personal and professional commitments.' },
]

export interface Job { title: string; location: string; dept: string; about: string; reqs: string[] }
export const jobs: Job[] = [
  { title: 'Relationship Manager', location: 'India', dept: 'Retail Banking', about: 'As a Relationship Manager at YourBank, you will be responsible for developing and maintaining relationships with our valued customers. You will proactively identify their financial needs and offer tailored solutions to help them achieve their goals. We are seeking individuals with excellent communication skills, a strong sales acumen, and a passion for delivering exceptional customer service.', reqs: ["Bachelor's degree in Business, Finance, or a related field", 'Minimum of 3 years of experience in sales or relationship management in the banking industry', 'Proven track record of meeting and exceeding sales targets', 'Excellent interpersonal and negotiation skills', 'Strong knowledge of banking products and services'] },
  { title: 'Risk Analyst', location: 'India', dept: 'Risk Management', about: 'As a Risk Analyst at YourBank, you will play a vital role in identifying and assessing potential risks to our organization. You will analyze data, conduct risk assessments, and develop strategies to mitigate risks. We are looking for detail-oriented individuals with strong analytical skills and a solid understanding of risk management principles.', reqs: ["Bachelor's degree in Finance, Economics, or a related field", 'Minimum of 2 years of experience in risk management or a similar role', 'Proficiency in risk analysis tools and techniques', 'Strong analytical and problem-solving skills', 'Knowledge of regulatory requirements and industry best practices'] },
  { title: 'IT Security Specialist', location: 'India', dept: 'Information Technology', about: 'As an IT Security Specialist at YourBank, you will be responsible for ensuring the security and integrity of our information systems. You will develop and implement security measures, monitor for threats, and respond to incidents to keep customer data safe.', reqs: ["Bachelor's degree in Computer Science or a related field", 'Minimum of 3 years of experience in information security', 'Knowledge of network security, encryption, and access control', 'Relevant certifications (CISSP, CEH) are a plus'] },
]

export const press = [
  { title: 'YourBank Launches New Rewards Program to Enhance Customer Loyalty and Satisfaction', date: '06/11/2024', text: 'YourBank is pleased to announce the introduction of our new Rewards Program, aimed at rewarding our loyal customers and enhancing their banking experience. The program offers exclusive benefits, discounts, and personalized offers tailored to individual customer preferences. With this initiative, YourBank reaffirms its commitment to delivering exceptional value and building lasting relationships with our valued customers.' },
  { title: 'YourBank Expands Branch Network with Opening of New Location in Chennai', date: '12/11/2024', text: 'YourBank is excited to announce the grand opening of our newest branch in [City]. This expansion is a testament to our continued commitment to serving our customers and providing them with convenient access to our comprehensive range of banking services. The new branch will feature state-of-the-art facilities, a team of dedicated professionals, and a personalized approach to banking, further strengthening our presence in the local community.' },
  { title: 'YourBank Partners with Local Nonprofit to Support Financial Education Initiatives', date: '24/12/2024', text: 'YourBank is excited to unveil our new Sustainable Banking Initiative, demonstrating our commitment to environmental responsibility. This initiative includes a range of sustainable banking products and services, such as green loans, eco-friendly investment options, and paperless banking solutions. By incorporating sustainable practices into our operations, we aim to contribute to a greener future while providing innovative banking solutions to our customers.' },
  { title: 'YourBank Launches Sustainable Banking Initiative to Promote Environmental Responsibility', date: '28/12/2024', text: 'YourBank is excited to unveil our new Sustainable Banking Initiative, demonstrating our commitment to environmental responsibility. This initiative includes a range of sustainable banking products and services, such as green loans, eco-friendly investment options, and paperless banking solutions. By incorporating sustainable practices into our operations, we aim to contribute to a greener future while providing innovative banking solutions to our customers.' },
]
