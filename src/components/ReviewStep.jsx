import { useFormContext } from 'react-hook-form'

function ReviewStep() {
  const { watch } = useFormContext()
  const formData = watch()

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified'
    return new Date(dateString).toLocaleDateString()
  }

  const getProficiencyLevel = (level) => {
    const levels = {
      beginner: 'Beginner',
      intermediate: 'Intermediate', 
      advanced: 'Advanced',
      expert: 'Expert'
    }
    return levels[level] || level
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold text-blue-900 mb-4">
          Personal Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">First Name</label>
            <p className="text-gray-900">{formData.personalInfo?.firstName || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Last Name</label>
            <p className="text-gray-900">{formData.personalInfo?.lastName || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="text-gray-900">{formData.personalInfo?.email || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <p className="text-gray-900">{formData.personalInfo?.phone || 'Not provided'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <p className="text-gray-900">{formData.personalInfo?.address || 'Not provided'}</p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold text-green-900 mb-4">
          Education ({formData.education?.length || 0} entries)
        </h2>
        {formData.education?.length > 0 ? (
          <div className="space-y-4">
            {formData.education.map((edu, index) => (
              <div key={index} className="border border-green-200 rounded-lg p-4 bg-white">
                <h3 className="text-lg font-medium text-green-800 mb-3">
                  Education #{index + 1}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Institution</label>
                    <p className="text-gray-900">{edu.institution || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Degree</label>
                    <p className="text-gray-900">{edu.degree || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Field of Study</label>
                    <p className="text-gray-900">{edu.fieldOfStudy || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">GPA</label>
                    <p className="text-gray-900">{edu.gpa || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Start Date</label>
                    <p className="text-gray-900">{formatDate(edu.startDate)}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">End Date</label>
                    <p className="text-gray-900">{formatDate(edu.endDate)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No education entries added</p>
        )}
      </div>

      <div className="bg-orange-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold text-orange-900 mb-4">
          Skills ({formData.skills?.length || 0} entries)
        </h2>
        {formData.skills?.length > 0 ? (
          <div className="space-y-4">
            {formData.skills.map((skill, index) => (
              <div key={index} className="border border-orange-200 rounded-lg p-4 bg-white">
                <h3 className="text-lg font-medium text-orange-800 mb-3">
                  Skill #{index + 1}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Skill Name</label>
                    <p className="text-gray-900">{skill.name || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <p className="text-gray-900">{skill.category || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Proficiency Level</label>
                    <p className="text-gray-900">{getProficiencyLevel(skill.level)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No skills added</p>
        )}
      </div>
    </div>
  )
}

export default ReviewStep 