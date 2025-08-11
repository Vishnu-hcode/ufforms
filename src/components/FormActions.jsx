import { useFormContext } from 'react-hook-form'

function FormActions() {
  const { handleSubmit, reset } = useFormContext()

  const onSubmit = (data) => {
    console.log('Form data:', data)
    alert('Form submitted successfully! Check console for data.')
  }

  return (
    <div className="flex justify-center space-x-4">
      <button
        type="submit"
        className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
      >
        Submit Form
      </button>
      <button
        type="button"
        onClick={() => reset()}
        className="bg-gray-600 text-white px-8 py-3 rounded-md hover:bg-gray-700 transition-colors font-medium"
      >
        Reset Form
      </button>
    </div>
  )
}

export default FormActions 