import { useFormContext } from 'react-hook-form'
import { motion } from 'framer-motion'

function FormNavigation({ currentStep, totalSteps, onNext, onPrevious, onSubmit }) {
  const { formState: { errors, isValid } } = useFormContext()

  const isLastStep = currentStep === totalSteps
  const isFirstStep = currentStep === 1

  const canProceed = () => {
    // For all steps, check if current step is valid
    const stepKeys = ['personalInfo', 'education', 'skills']
    const currentStepKey = stepKeys[currentStep - 1]
    
    // Check if the current step has any validation errors
    const currentStepErrors = errors[currentStepKey]
    if (!currentStepErrors) return true
    
    // Check if any field in the current step has errors
    const hasErrors = Object.keys(currentStepErrors).some(key => {
      const fieldErrors = currentStepErrors[key]
      return fieldErrors && (typeof fieldErrors === 'string' || fieldErrors.message)
    })
    
    return !hasErrors
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
    disabled: { scale: 1 }
  }

  const stepIndicatorVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="flex justify-between items-center pt-6 border-t border-gray-200"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.button
        type="button"
        onClick={onPrevious}
        disabled={isFirstStep}
        className={`px-6 py-2 rounded-md font-medium transition-colors ${
          isFirstStep
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-gray-600 text-white hover:bg-gray-700'
        }`}
        variants={buttonVariants}
        whileHover={!isFirstStep ? "hover" : "disabled"}
        whileTap={!isFirstStep ? "tap" : "disabled"}
        transition={{ duration: 0.2 }}
      >
        Previous
      </motion.button>

      <motion.div 
        className="text-sm text-gray-600"
        variants={stepIndicatorVariants}
      >
        Step {currentStep} of {totalSteps}
      </motion.div>

      {isLastStep ? (
        <motion.button
          type="button"
          onClick={onSubmit}
          disabled={!canProceed()}
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            canProceed()
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          variants={buttonVariants}
          whileHover={canProceed() ? "hover" : "disabled"}
          whileTap={canProceed() ? "tap" : "disabled"}
          transition={{ duration: 0.2 }}
        >
          Submit Form
        </motion.button>
      ) : (
        <motion.button
          type="button"
          onClick={onNext}
          disabled={!canProceed()}
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            canProceed()
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          variants={buttonVariants}
          whileHover={canProceed() ? "hover" : "disabled"}
          whileTap={canProceed() ? "tap" : "disabled"}
          transition={{ duration: 0.2 }}
        >
          Next
        </motion.button>
      )}
    </motion.div>
  )
}

export default FormNavigation 