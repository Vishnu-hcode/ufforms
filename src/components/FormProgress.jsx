import { useFormContext } from 'react-hook-form'
import { motion } from 'framer-motion'

function FormProgress({ currentStep, totalSteps, onStepChange }) {
  const { formState: { errors } } = useFormContext()

  const steps = [
    { id: 1, title: 'Personal Info', key: 'personalInfo' },
    { id: 2, title: 'Education', key: 'education' },
    { id: 3, title: 'Skills', key: 'skills' },
    { id: 4, title: 'Review', key: 'review' }
  ]

  const isStepValid = (stepKey) => {
    if (!errors[stepKey]) return true
    return Object.keys(errors[stepKey] || {}).length === 0
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  }

  const stepVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  const progressBarVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: 0.8,
        ease: "easeInOut"
      }
    }
  }

  const checkmarkVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="mb-8"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <motion.div 
            key={step.id} 
            className="flex items-center"
            variants={stepVariants}
          >
            <motion.button
              onClick={() => onStepChange(step.id)}
              disabled={step.id > currentStep}
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                step.id === currentStep
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : step.id < currentStep
                  ? 'bg-green-600 border-green-600 text-white'
                  : 'bg-gray-200 border-gray-300 text-gray-500'
              } ${step.id <= currentStep ? 'cursor-pointer hover:bg-blue-500' : 'cursor-not-allowed'}`}
              whileHover={step.id <= currentStep ? { scale: 1.1 } : {}}
              whileTap={step.id <= currentStep ? { scale: 0.95 } : {}}
              transition={{ duration: 0.2 }}
            >
              {step.id < currentStep ? (
                <motion.svg 
                  className="w-5 h-5" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                  variants={checkmarkVariants}
                >
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </motion.svg>
              ) : (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  {step.id}
                </motion.span>
              )}
            </motion.button>
            <motion.span 
              className={`ml-2 text-sm font-medium ${
                step.id === currentStep ? 'text-blue-600' : 
                step.id < currentStep ? 'text-green-600' : 'text-gray-500'
              }`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {step.title}
            </motion.span>
            {index < steps.length - 1 && (
              <motion.div 
                className={`w-16 h-0.5 mx-4 origin-left ${
                  step.id < currentStep ? 'bg-green-600' : 'bg-gray-300'
                }`}
                variants={progressBarVariants}
              />
            )}
          </motion.div>
        ))}
      </div>
      
      {/* Step validation indicators */}
      <motion.div 
        className="mt-4 flex justify-center space-x-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {steps.slice(0, -1).map((step) => (
          <motion.div 
            key={step.id} 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div 
              className={`w-2 h-2 rounded-full ${
                isStepValid(step.key) ? 'bg-green-500' : 'bg-red-500'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            />
            <span className="ml-1 text-xs text-gray-600">
              {step.title} {isStepValid(step.key) ? '✓' : '✗'}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default FormProgress 