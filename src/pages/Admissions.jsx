
import { useEffect, useState } from 'react'
import {
  FiUser,
  FiUsers,
  FiBookOpen,
  FiUpload,
  FiSave,
  FiRotateCcw,
  FiArrowLeft,
} from 'react-icons/fi'

import { useLanguage } from '../context/LanguageContext'

const STORAGE_KEY = 'babUlIlmStudents'

const initialForm = {
  studentName: '',
  fatherName: '',
  dob: '',
  gender: '',
  bForm: '',
  fatherCnic: '',
  phone: '',
  whatsapp: '',
  email: '',
  address: '',
  previousSchool: '',
  previousClass: '',
  admissionClass: '',
  admissionDate: '',
}

const classes = [
  'Playgroup',
  'Nursery',
  'KG',
  ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`),
]

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-100'

const labelClass = 'mb-2 block text-sm font-semibold text-gray-700'

function Field({ label, children }) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  )
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
        <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
          <Icon size={21} />
        </div>
        <h2 className="font-bold text-gray-800">{title}</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {children}
      </div>
    </section>
  )
}

function Admissions({ editingStudent, onSaveComplete, onCancelEdit }) {
  const { isUrdu } = useLanguage()

  const [form, setForm] = useState(initialForm)
  const [photo, setPhoto] = useState(null)
  const [existingPhoto, setExistingPhoto] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const isEditing = Boolean(editingStudent)

  useEffect(() => {
    if (editingStudent) {
      setForm({
        ...initialForm,
        ...Object.fromEntries(
          Object.keys(initialForm).map((key) => [
            key,
            editingStudent[key] || '',
          ])
        ),
      })
      setExistingPhoto(editingStudent.photo || '')
      setPhoto(null)
    } else {
      setForm(initialForm)
      setExistingPhoto('')
      setPhoto(null)
    }

    setSuccessMessage('')
    setErrorMessage('')

    const fileInput = document.getElementById('studentPhoto')
    if (fileInput) fileInput.value = ''
  }, [editingStudent])

  const text = {
    title: isEditing
      ? isUrdu ? 'طالب علم کی معلومات میں ترمیم' : 'Edit Student Information'
      : isUrdu ? 'نیا داخلہ' : 'New Student Admission',

    subtitle: isEditing
      ? isUrdu
        ? 'طالب علم کی موجودہ معلومات تبدیل کریں'
        : 'Update the existing student record'
      : isUrdu
        ? 'نئے طالب علم کی معلومات درج کریں'
        : 'Enter new student admission details',

    studentInfo: isUrdu ? 'طالب علم کی معلومات' : 'Student Information',
    parentInfo: isUrdu ? 'والدین کی معلومات' : 'Parent / Guardian Information',
    academicInfo: isUrdu ? 'تعلیمی معلومات' : 'Academic Information',

    studentName: isUrdu ? 'طالب علم کا پورا نام' : 'Student Full Name',
    fatherName: isUrdu ? 'والد کا نام' : 'Father Name',
    dob: isUrdu ? 'تاریخ پیدائش' : 'Date of Birth',
    gender: isUrdu ? 'جنس' : 'Gender',
    selectGender: isUrdu ? 'جنس منتخب کریں' : 'Select Gender',
    male: isUrdu ? 'لڑکا' : 'Male',
    female: isUrdu ? 'لڑکی' : 'Female',
    bForm: isUrdu ? 'ب فارم / CRC نمبر' : 'B-Form / CRC Number',
    fatherCnic: isUrdu ? 'والد کا شناختی کارڈ نمبر' : 'Father CNIC',
    phone: isUrdu ? 'موبائل نمبر' : 'Mobile Number',
    whatsapp: isUrdu ? 'واٹس ایپ نمبر' : 'WhatsApp Number',
    email: isUrdu ? 'ای میل' : 'Email Address',
    address: isUrdu ? 'مکمل پتہ' : 'Complete Address',
    previousSchool: isUrdu ? 'پچھلے اسکول کا نام' : 'Previous School',
    previousClass: isUrdu ? 'پچھلی جماعت' : 'Previous Class',
    admissionClass: isUrdu ? 'داخلہ مطلوبہ جماعت' : 'Applying for Class',
    admissionDate: isUrdu ? 'داخلے کی تاریخ' : 'Admission Date',
    photo: isUrdu ? 'طالب علم کی تصویر' : 'Student Photograph',
    upload: isUrdu ? 'تصویر اپ لوڈ کریں' : 'Upload Student Photo',
    save: isEditing
      ? isUrdu ? 'معلومات اپ ڈیٹ کریں' : 'Update Student'
      : isUrdu ? 'داخلہ محفوظ کریں' : 'Save Admission',
    reset: isUrdu ? 'فارم صاف کریں' : 'Reset Form',
    cancel: isUrdu ? 'واپس جائیں' : 'Back to Students',
    admissionNumber: isUrdu ? 'داخلہ نمبر' : 'Admission Number',
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    setSuccessMessage('')
    setErrorMessage('')
  }

  const handlePhotoChange = (e) => {
    const selectedPhoto = e.target.files?.[0]
    if (!selectedPhoto) return

    if (!selectedPhoto.type.startsWith('image/')) {
      setErrorMessage('Please select a valid image file.')
      e.target.value = ''
      return
    }

    if (selectedPhoto.size > 2 * 1024 * 1024) {
      setErrorMessage('Photo size must be less than 2MB.')
      e.target.value = ''
      return
    }

    setPhoto(selectedPhoto)
    setErrorMessage('')
    setSuccessMessage('')
  }

  const handleReset = () => {
    if (editingStudent) {
      setForm({
        ...initialForm,
        ...Object.fromEntries(
          Object.keys(initialForm).map((key) => [
            key,
            editingStudent[key] || '',
          ])
        ),
      })
      setExistingPhoto(editingStudent.photo || '')
    } else {
      setForm(initialForm)
      setExistingPhoto('')
    }

    setPhoto(null)
    setSuccessMessage('')
    setErrorMessage('')

    const fileInput = document.getElementById('studentPhoto')
    if (fileInput) fileInput.value = ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSuccessMessage('')
    setErrorMessage('')

    const cnicPattern = /^\d{5}-\d{7}-\d{1}$/
    const phonePattern = /^(03\d{9}|\+923\d{9})$/

    const cleanPhone = form.phone.replace(/\s/g, '')
    const cleanWhatsapp = form.whatsapp.replace(/\s/g, '')
    const cleanBForm = form.bForm.trim()
    const cleanCnic = form.fatherCnic.trim()

    if (cleanBForm && !cnicPattern.test(cleanBForm)) {
      setErrorMessage('B-Form format must be XXXXX-XXXXXXX-X')
      return
    }

    if (cleanCnic && !cnicPattern.test(cleanCnic)) {
      setErrorMessage('Father CNIC format must be XXXXX-XXXXXXX-X')
      return
    }

    if (!phonePattern.test(cleanPhone)) {
      setErrorMessage(
        'Enter a valid Pakistani mobile number (03XXXXXXXXX or +923XXXXXXXXX).'
      )
      return
    }

    if (cleanWhatsapp && !phonePattern.test(cleanWhatsapp)) {
      setErrorMessage('Enter a valid WhatsApp number.')
      return
    }

    if (new Date(form.dob) > new Date()) {
      setErrorMessage('Date of birth cannot be in the future.')
      return
    }

    if (new Date(form.admissionDate) < new Date(form.dob)) {
      setErrorMessage('Admission date cannot be before date of birth.')
      return
    }

    try {
      const existingStudents = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || '[]'
      )

      if (!Array.isArray(existingStudents)) {
        throw new Error('Invalid student storage data.')
      }

      if (cleanBForm) {
        const duplicate = existingStudents.some((student) => {
          const sameStudent = editingStudent
            ? editingStudent.admissionNumber
              ? student.admissionNumber === editingStudent.admissionNumber
              : student.createdAt === editingStudent.createdAt
            : false

          return !sameStudent && student.bForm === cleanBForm
        })

        if (duplicate) {
          setErrorMessage('This B-Form number is already registered.')
          return
        }
      }

      let photoData = existingPhoto

      if (photo) {
        photoData = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result)
          reader.onerror = () => reject(new Error('Photo could not be read.'))
          reader.readAsDataURL(photo)
        })
      }

      let updatedStudents
      let admissionNumber

      if (isEditing) {
        admissionNumber =
          editingStudent.admissionNumber ||
          `BUI-${new Date().getFullYear()}-${String(
            existingStudents.length + 1
          ).padStart(4, '0')}`

        const updatedStudent = {
          ...editingStudent,
          ...form,
          bForm: cleanBForm,
          fatherCnic: cleanCnic,
          phone: cleanPhone,
          whatsapp: cleanWhatsapp,
          admissionNumber,
          photo: photoData || '',
          createdAt: editingStudent.createdAt || new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }

        updatedStudents = existingStudents.map((student) => {
          const isSameStudent = editingStudent.admissionNumber
            ? student.admissionNumber === editingStudent.admissionNumber
            : student.createdAt === editingStudent.createdAt

          return isSameStudent ? updatedStudent : student
        })
      } else {
        const nextNumber =
          existingStudents.reduce((max, student) => {
            const number = Number(
              student.admissionNumber?.split('-').pop()
            )
            return Number.isFinite(number) ? Math.max(max, number) : max
          }, 0) + 1

        admissionNumber = `BUI-${new Date().getFullYear()}-${String(
          nextNumber
        ).padStart(4, '0')}`

        const newStudent = {
          ...form,
          bForm: cleanBForm,
          fatherCnic: cleanCnic,
          phone: cleanPhone,
          whatsapp: cleanWhatsapp,
          admissionNumber,
          photo: photoData || '',
          createdAt: new Date().toISOString(),
        }

        updatedStudents = [...existingStudents, newStudent]
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudents))

      setSuccessMessage(
        isEditing
          ? `Student updated successfully! Admission No: ${admissionNumber}`
          : `Admission saved successfully! Admission No: ${admissionNumber}`
      )

      if (isEditing) {
        if (onSaveComplete) onSaveComplete()
      } else {
        setForm(initialForm)
        setPhoto(null)
        setExistingPhoto('')

        const fileInput = document.getElementById('studentPhoto')
        if (fileInput) fileInput.value = ''
      }
    } catch (error) {
      console.error('Admission Error:', error)
      setErrorMessage('Unable to save admission. Please try again.')
    }
  }

  return (
    <div dir={isUrdu ? 'rtl' : 'ltr'} className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            {text.title}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {text.subtitle}
          </p>
        </div>

        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            <FiArrowLeft size={17} />
            {text.cancel}
          </button>
        )}
      </div>

      {isEditing && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs font-semibold text-amber-700">
            {text.admissionNumber}
          </p>
          <p className="mt-1 text-lg font-bold text-amber-900">
            {editingStudent.admissionNumber || 'Not assigned'}
          </p>
        </div>
      )}

      {successMessage && (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Section icon={FiUser} title={text.studentInfo}>
          <Field label={text.studentName}>
            <input
              required
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              placeholder={text.studentName}
              className={inputClass}
            />
          </Field>

          <Field label={text.fatherName}>
            <input
              required
              name="fatherName"
              value={form.fatherName}
              onChange={handleChange}
              placeholder={text.fatherName}
              className={inputClass}
            />
          </Field>

          <Field label={text.dob}>
            <input
              required
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>

          <Field label={text.gender}>
            <select
              required
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">{text.selectGender}</option>
              <option value="Male">{text.male}</option>
              <option value="Female">{text.female}</option>
            </select>
          </Field>

          <Field label={text.bForm}>
            <input
              name="bForm"
              value={form.bForm}
              onChange={handleChange}
              placeholder="XXXXX-XXXXXXX-X"
              className={inputClass}
            />
          </Field>

          <Field label={text.photo}>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-amber-300 bg-amber-50 p-3 text-sm text-amber-700 hover:bg-amber-100">
              <FiUpload size={20} />
              <span className="truncate">
                {photo ? photo.name : text.upload}
              </span>
              <input
                id="studentPhoto"
                type="file"
                accept="image/*"
                hidden
                onChange={handlePhotoChange}
              />
            </label>

            <p className="mt-1 text-xs text-gray-400">
              Maximum image size: 2MB
            </p>

            {(photo || existingPhoto) && (
              <div className="mt-3 flex items-center gap-3">
                <img
                  src={photo ? URL.createObjectURL(photo) : existingPhoto}
                  alt="Student preview"
                  className="h-16 w-16 rounded-xl border border-gray-200 object-cover"
                />
                <span className="text-xs text-gray-500">
                  {photo ? photo.name : 'Current student photo'}
                </span>
              </div>
            )}
          </Field>
        </Section>

        <Section icon={FiUsers} title={text.parentInfo}>
          <Field label={text.fatherCnic}>
            <input
              name="fatherCnic"
              value={form.fatherCnic}
              onChange={handleChange}
              placeholder="XXXXX-XXXXXXX-X"
              className={inputClass}
            />
          </Field>

          <Field label={text.phone}>
            <input
              required
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+92 3XX XXXXXXX"
              className={inputClass}
            />
          </Field>

          <Field label={text.whatsapp}>
            <input
              type="tel"
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
              placeholder="+92 3XX XXXXXXX"
              className={inputClass}
            />
          </Field>

          <Field label={text.email}>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className={inputClass}
            />
          </Field>

          <div className="md:col-span-2">
            <Field label={text.address}>
              <textarea
                required
                name="address"
                value={form.address}
                onChange={handleChange}
                rows="3"
                placeholder={text.address}
                className={inputClass}
              />
            </Field>
          </div>
        </Section>

        <Section icon={FiBookOpen} title={text.academicInfo}>
          <Field label={text.previousSchool}>
            <input
              name="previousSchool"
              value={form.previousSchool}
              onChange={handleChange}
              placeholder={text.previousSchool}
              className={inputClass}
            />
          </Field>

          <Field label={text.previousClass}>
            <select
              name="previousClass"
              value={form.previousClass}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Previous Class</option>
              {classes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field label={text.admissionClass}>
            <select
              required
              name="admissionClass"
              value={form.admissionClass}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="">Select Class</option>
              {classes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field label={text.admissionDate}>
            <input
              required
              type="date"
              name="admissionDate"
              value={form.admissionDate}
              onChange={handleChange}
              className={inputClass}
            />
          </Field>
        </Section>

        <div className="flex flex-wrap justify-end gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            <FiRotateCcw size={17} />
            {text.reset}
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-gray-950 transition hover:bg-amber-400"
          >
            <FiSave size={18} />
            {text.save}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Admissions
