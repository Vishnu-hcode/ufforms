import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link } from '@tanstack/react-router'
import { motion, AnimatePresence } from 'framer-motion'
import PersonalInfo from './components/PersonalInfo'
import Education from './components/Education'
import Skills from './components/Skills'
import ReviewStep from './components/ReviewStep'
import FormProgress from './components/FormProgress'
import FormNavigation from './components/FormNavigation'
import { stepValidationSchemas } from './validationSchema'
import './App.css'

function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  const methods = useForm({
    defaultValues: {
      personalInfo: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: ''
      },
      education: [
        {
          institution: '',
          degree: '',
          fieldOfStudy: '',
          startDate: '',
          endDate: '',
          gpa: ''
        }
      ],
      skills: [
        {
          name: '',
          level: 'beginner',
          category: ''
        }
      ]
    },
    resolver: yupResolver(stepValidationSchemas[currentStep]),
    mode: 'onChange'
  })

  const handleNext = async () => {
    if (currentStep < totalSteps) {
      // Validate current step before proceeding
      const isValid = await methods.trigger()
      if (isValid) {
        setCurrentStep(currentStep + 1)
        // Update resolver for new step
        methods.clearErrors()
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      // Update resolver for new step
      methods.clearErrors()
    }
  }

  const handleStepChange = (step) => {
    setCurrentStep(step)
    // Update resolver for new step
    methods.clearErrors()
  }

  const handleSubmit = (data) => {
    console.log('Form submitted:', data)
    alert('Form submitted successfully! Check console for data.')
    // You can add additional logic here like sending data to a server
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfo />
      case 2:
        return <Education />
      case 3:
        return <Skills />
      case 4:
        return <ReviewStep />
      default:
        return <PersonalInfo />
    }
  }

  // Animation variants for page transitions
  const pageVariants = {
    initial: {
      opacity: 0,
      x: 20
    },
    in: {
      opacity: 1,
      x: 0
    },
    out: {
      opacity: 0,
      x: -20
    }
  }

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  }

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-4xl mx-auto px-4">
        <motion.div 
          className="bg-white rounded-lg shadow-lg p-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <motion.h1 
              className="text-3xl font-bold text-gray-900"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Multi-Page Resume Form
            </motion.h1>
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to="/"
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Back to Home
              </Link>
            </motion.div>
          </div>
          
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(handleSubmit)}>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <FormProgress 
                  currentStep={currentStep} 
                  totalSteps={totalSteps}
                  onStepChange={handleStepChange}
                />
              </motion.div>
              
              <div className="min-h-[400px] relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    {renderCurrentStep()}
                  </motion.div>
                </AnimatePresence>
              </div>
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <FormNavigation
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                  onNext={handleNext}
                  onPrevious={handlePrevious}
                  onSubmit={methods.handleSubmit(handleSubmit)}
                />
              </motion.div>
            </form>
          </FormProvider>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default App
