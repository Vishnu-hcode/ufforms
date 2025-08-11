import { useFormContext, useFieldArray } from 'react-hook-form'

function Skills() {
  const {
    register,
    control,
    formState: { errors }
  } = useFormContext()

  const {
    fields: skillsFields,
    append: appendSkill,
    remove: removeSkill
  } = useFieldArray({
    control,
    name: 'skills'
  })

  const addSkill = () => {
    appendSkill({
      name: '',
      level: 'beginner',
      category: ''
    })
  }

  return (
    <div className="bg-orange-50 p-6 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-orange-900">
          Skills
        </h2>
        <button
          type="button"
          onClick={addSkill}
          className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition-colors"
        >
          Add Skill
        </button>
      </div>
      <p className="text-orange-700 mb-6">List your skills and proficiency levels.</p>
      
      {skillsFields.map((field, index) => (
        <div key={field.id} className="border border-orange-200 rounded-lg p-4 mb-4 bg-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-orange-800">
              Skill #{index + 1}
            </h3>
            {skillsFields.length > 1 && (
              <button
                type="button"
                onClick={() => removeSkill(index)}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                Remove
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skill Name *
              </label>
              <input
                {...register(`skills.${index}.name`)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Enter skill name"
              />
              {errors.skills?.[index]?.name && (
                <p className="text-red-500 text-sm mt-1">{errors.skills[index].name.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <input
                {...register(`skills.${index}.category`)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="e.g., Programming, Design, etc."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Proficiency Level
              </label>
              <select
                {...register(`skills.${index}.level`)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="expert">Expert</option>
              </select>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Skills 