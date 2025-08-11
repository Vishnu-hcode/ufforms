import { useFormContext, useFieldArray } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'

function Education() {
  const {
    register,
    control,
    formState: { errors }
  } = useFormContext()

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation
  } = useFieldArray({
    control,
    name: 'education'
  })

  const addEducation = () => {
    appendEducation({
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      gpa: ''
    })
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const educationCardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95,
      transition: {
        duration: 0.3
      }
    }
  }

  const fieldVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="bg-green-50 p-6 rounded-lg"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div 
        className="flex justify-between items-center mb-4"
        variants={headerVariants}
      >
        <h2 className="text-xl font-semibold text-green-900">
          Education
        </h2>
        <motion.button
          type="button"
          onClick={addEducation}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          Add Education
        </motion.button>
      </motion.div>
      <motion.p 
        className="text-green-700 mb-6"
        variants={headerVariants}
      >
        Add your educational background and qualifications.
      </motion.p>
      
      <AnimatePresence mode="popLayout">
        {educationFields.map((field, index) => (
          <motion.div
            key={field.id}
            className="border border-green-200 rounded-lg p-4 mb-4 bg-white"
            variants={educationCardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            layout
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-green-800">
                Education #{index + 1}
              </h3>
              {educationFields.length > 1 && (
                <motion.button
                  type="button"
                  onClick={() => removeEducation(index)}
                  className="text-red-600 hover:text-red-800 font-medium"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                >
                  Remove
                </motion.button>
              )}
            </div>
            
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
              variants={containerVariants}
            >
              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Institution *
                </label>
                <motion.input
                  {...register(`education.${index}.institution`)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter institution name"
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
                {errors.education?.[index]?.institution && (
                  <motion.p 
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {errors.education[index].institution.message}
                  </motion.p>
                )}
              </motion.div>
              
              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Degree *
                </label>
                <motion.input
                  {...register(`education.${index}.degree`)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter degree"
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
                {errors.education?.[index]?.degree && (
                  <motion.p 
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {errors.education[index].degree.message}
                  </motion.p>
                )}
              </motion.div>
              
              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field of Study
                </label>
                <motion.input
                  {...register(`education.${index}.fieldOfStudy`)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter field of study"
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
                {errors.education?.[index]?.fieldOfStudy && (
                  <motion.p 
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {errors.education[index].fieldOfStudy.message}
                  </motion.p>
                )}
              </motion.div>

              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GPA
                </label>
                <motion.input
                  {...register(`education.${index}.gpa`)}
                  type="number"
                  step="0.01"
                  min="0"
                  max="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter GPA (optional)"
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
                {errors.education?.[index]?.gpa && (
                  <motion.p 
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {errors.education[index].gpa.message}
                  </motion.p>
                )}
              </motion.div>
              
              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date *
                </label>
                <motion.input
                  {...register(`education.${index}.startDate`)}
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
                {errors.education?.[index]?.startDate && (
                  <motion.p 
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {errors.education[index].startDate.message}
                  </motion.p>
                )}
              </motion.div>
              
              <motion.div variants={fieldVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <motion.input
                  {...register(`education.${index}.endDate`)}
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                  whileFocus={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                />
                {errors.education?.[index]?.endDate && (
                  <motion.p 
                    className="text-red-500 text-sm mt-1"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {errors.education[index].endDate.message}
                  </motion.p>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}

export default Education 