import { useFormContext } from 'react-hook-form'
import { motion } from 'framer-motion'

function PersonalInfo() {
  const {
    register,
    formState: { errors }
  } = useFormContext()

  // Animation variants for staggered form fields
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

  const fieldVariants = {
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

  const titleVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <motion.div 
      className="bg-blue-50 p-6 rounded-lg"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div variants={titleVariants}>
        <h2 className="text-xl font-semibold text-blue-900 mb-4">
          Personal Information
        </h2>
        <p className="text-blue-700 mb-6">Please provide your basic personal information.</p>
      </motion.div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={containerVariants}
      >
        <motion.div variants={fieldVariants}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name *
          </label>
          <motion.input
            {...register('personalInfo.firstName')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter first name"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          {errors.personalInfo?.firstName && (
            <motion.p 
              className="text-red-500 text-sm mt-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {errors.personalInfo.firstName.message}
            </motion.p>
          )}
        </motion.div>
        
        <motion.div variants={fieldVariants}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name *
          </label>
          <motion.input
            {...register('personalInfo.lastName')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter last name"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          {errors.personalInfo?.lastName && (
            <motion.p 
              className="text-red-500 text-sm mt-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {errors.personalInfo.lastName.message}
            </motion.p>
          )}
        </motion.div>
        
        <motion.div variants={fieldVariants}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <motion.input
            {...register('personalInfo.email')}
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter email"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          {errors.personalInfo?.email && (
            <motion.p 
              className="text-red-500 text-sm mt-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {errors.personalInfo.email.message}
            </motion.p>
          )}
        </motion.div>
        
        <motion.div variants={fieldVariants}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone *
          </label>
          <motion.input
            {...register('personalInfo.phone')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter phone number"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          {errors.personalInfo?.phone && (
            <motion.p 
              className="text-red-500 text-sm mt-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {errors.personalInfo.phone.message}
            </motion.p>
          )}
        </motion.div>
        
        <motion.div className="md:col-span-2" variants={fieldVariants}>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address
          </label>
          <motion.textarea
            {...register('personalInfo.address')}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter address"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          />
          {errors.personalInfo?.address && (
            <motion.p 
              className="text-red-500 text-sm mt-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {errors.personalInfo.address.message}
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default PersonalInfo 