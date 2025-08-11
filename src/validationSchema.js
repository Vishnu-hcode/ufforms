import * as yup from 'yup'

// Personal Info validation schema
export const personalInfoSchema = yup.object({
  personalInfo: yup.object({
    firstName: yup
      .string()
      .required('First name is required')
      .min(4, 'First name must be at least 4 characters')
      .max(50, 'First name must be less than 50 characters')
      .matches(/^[a-zA-Z\s]+$/, 'First name can only contain letters and spaces'),
    lastName: yup
      .string()
      .required('Last name is required')
      .min(4, 'Last name must be at least 4 characters')
      .max(50, 'Last name must be less than 50 characters')
      .matches(/^[a-zA-Z\s]+$/, 'Last name can only contain letters and spaces'),
    email: yup
      .string()
      .required('Email is required')
      .email('Please enter a valid email address')
      .max(100, 'Email must be less than 100 characters'),
    phone: yup
      .string()
      .required('Phone number is required')
      .min(10,'Phone no must be 10 digits')
      .matches(/^[6-9]\d{9}$/, 'Please enter a valid Indian phone number')
      .max(20, 'Phone number must be less than 20 characters'),
    address: yup
      .string()
      .max(200, 'Address must be less than 200 characters')
  })
})

// Education validation schema
export const educationSchema = yup.object({
  education: yup.array().of(
    yup.object({
      institution: yup
        .string()
        .required('Institution is required')
        .min(4, 'Institution name must be at least 4 characters')
        .max(100, 'Institution name must be less than 100 characters'),
      degree: yup
        .string()
        .required('Degree is required')
        .min(4, 'Degree must be at least 4 characters')
        .max(100, 'Degree must be less than 100 characters'),
      fieldOfStudy: yup
        .string()
        .max(100, 'Field of study must be less than 100 characters'),
      startDate: yup
        .date()
        .max(new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), 'Start date cannot be more than 1 year in the future'),
      endDate: yup
        .date()
        .min(yup.ref('startDate'), 'End date must be after start date')
        .max(new Date(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000), 'End date cannot be more than 10 years in the future'),
      gpa: yup
        .number()
        .min(0, 'GPA must be at least 0')
        .max(10, 'GPA must be at most 10')
        .transform((value) => (isNaN(value) ? undefined : value))
    })
  ).min(1, 'At least one education entry is required')
})

// Skills validation schema
export const skillsSchema = yup.object({
  skills: yup.array().of(
    yup.object({
      name: yup
        .string()
        .required('Skill name is required')
        .min(4, 'Skill name must be at least 4 characters')
        .max(50, 'Skill name must be less than 50 characters'),
      level: yup
        .string()
        .required('Proficiency level is required')
        .oneOf(['beginner', 'intermediate', 'advanced', 'expert'], 'Please select a valid proficiency level'),
      category: yup
        .string()
        .max(50, 'Category must be less than 50 characters')
    })
  ).min(1, 'At least one skill is required')
})



// Review validation schema (validates complete form)
export const reviewSchema = yup.object({
  personalInfo: personalInfoSchema.fields.personalInfo,
  education: educationSchema.fields.education,
  skills: skillsSchema.fields.skills
})

// Step-specific validation schemas
export const stepValidationSchemas = {
  1: personalInfoSchema,
  2: educationSchema,
  3: skillsSchema,
  4: reviewSchema // For the review step, validate the entire form
} 