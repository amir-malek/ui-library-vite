import { useState, useEffect } from 'react'
import { Button, Input, Modal, DatePicker } from 'fancy-ui-lib'

interface FormData {
  fullName: string
  email: string
  phone: string
  date: Date | undefined
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  date?: string
}

function App() {
  const [isDark, setIsDark] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    date: undefined
  })
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    }

    if (!formData.date) {
      newErrors.date = 'Appointment date is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setShowModal(true)
    }
  }

  const handleClear = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      date: undefined
    })
    setErrors({})
  }

  const minDate = new Date()
  const maxDate = new Date()
  maxDate.setMonth(maxDate.getMonth() + 3)

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <div className="container mx-auto p-8 max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex justify-between items-center mb-4">
            <div className="text-left">
              <h1 className="text-3xl font-bold text-foreground">Fancy UI Demo</h1>
              <p className="text-muted-foreground">Component library showcase</p>
            </div>
            <Button
              variant="outline"
              onClick={() => setIsDark(!isDark)}
              className="shrink-0"
            >
              {isDark ? '☀️' : '🌙'} {isDark ? 'Light' : 'Dark'}
            </Button>
          </div>
        </div>

        {/* Form */}
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-card-foreground mb-6">
            Book an Appointment
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Full Name *
              </label>
              <Input
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                error={!!errors.fullName}
              />
              {errors.fullName && (
                <p className="text-sm text-destructive">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Email Address *
              </label>
              <Input
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                error={!!errors.email}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Phone Number *
              </label>
              <Input
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                error={!!errors.phone}
              />
              {errors.phone && (
                <p className="text-sm text-destructive">{errors.phone}</p>
              )}
            </div>

            {/* Date Picker */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Preferred Date *
              </label>
              <DatePicker
                value={formData.date}
                onChange={(date) => setFormData({ ...formData, date })}
                placeholder="Select appointment date"
                minDate={minDate}
                maxDate={maxDate}
              />
              {errors.date && (
                <p className="text-sm text-destructive">{errors.date}</p>
              )}
            </div>

            {/* Form Actions */}
            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1">
                Book Appointment
              </Button>
              <Button type="button" variant="outline" onClick={handleClear}>
                Clear
              </Button>
              <Button type="button" variant="ghost" onClick={() => window.location.reload()}>
                Cancel
              </Button>
            </div>
          </form>
        </div>

        {/* Confirmation Modal */}
        <Modal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Appointment Confirmed"
          description="Your appointment has been successfully booked."
        >
          <div className="space-y-4">
            <div className="bg-secondary/50 p-4 rounded-lg space-y-2">
              <h3 className="font-medium text-secondary-foreground">Appointment Details:</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong>Name:</strong> {formData.fullName}</p>
                <p><strong>Email:</strong> {formData.email}</p>
                <p><strong>Phone:</strong> {formData.phone}</p>
                <p><strong>Date:</strong> {formData.date?.toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Close
              </Button>
              <Button onClick={() => {
                setShowModal(false)
                handleClear()
              }}>
                Book Another
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  )
}

export default App