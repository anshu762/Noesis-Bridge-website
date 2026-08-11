import { useState, ChangeEvent, FormEvent } from 'react'
import { X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

// ⚠️ REPLACE THIS with your deployed Google Apps Script Web App URL
// (See Code.gs deployment instructions provided separately)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwQxm188IjA6z8rG7icfaKZ8Ot0KSQrRt2ksdbHSlSC3VFDWMAD9BkBsJRO7Kd_ktotcA/exec'

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  institution: '',
  role: '',
  students: '',
  message: '',
}

type FormData = typeof initialFormData

type Status = 'idle' | 'loading' | 'success' | 'error'

type DemoModalProps = {
  isOpen: boolean
  onClose: () => void
}

function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [status, setStatus] = useState<Status>('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState<string>('')

  if (!isOpen) return null

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const validate = (): string | null => {
    if (!formData.name.trim()) return 'Please enter your name.'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return 'Please enter a valid email address.'
    }
    if (!formData.institution.trim()) return 'Please enter your institution name.'
    return null
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationError = validate()
    if (validationError) {
      setStatus('error')
      setErrorMsg(validationError)
      return
    }

    setStatus('loading')
    setErrorMsg('')

    try {
      // Using text/plain avoids a CORS preflight request against Apps Script.
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(formData),
      })
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMsg('Something went wrong while sending your request. Please try again.')
    }
  }

  const handleClose = () => {
    setStatus('idle')
    setErrorMsg('')
    setFormData(initialFormData)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[520px] rounded-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E7EC]">
          <div>
            <div className="tx-sans text-lg font-semibold text-[#111318]">Book a Demo</div>
            <div className="tx-sans text-sm text-[#68707C] mt-0.5">Tell us about your institution</div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#FAF9FC] text-[#68707C]"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {status === 'success' ? (
          <div className="px-6 py-10 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F3F0FF] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={28} className="text-[#6D4AFF]" />
            </div>
            <div className="tx-sans text-lg font-semibold text-[#111318]">Request received</div>
            <p className="tx-sans text-sm text-[#68707C] mt-2">
              We'll reach out within business day to schedule your demo.
            </p>
            <button
              onClick={handleClose}
              className="tx-sans mt-6 inline-flex items-center justify-center rounded-xl bg-[#111318] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6D4AFF] transition-all"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
            {status === 'error' && errorMsg && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
                <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                <div className="tx-sans text-sm text-red-600">{errorMsg}</div>
              </div>
            )}

            <div>
              <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
              />
            </div>

            <div>
              <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                Work Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@institution.edu"
                className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
                />
              </div>
              <div>
                <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                  Your Role
                </label>
                <input
                  type="text"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  placeholder="Director, Teacher..."
                  className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                Institution / Organization Name *
              </label>
              <input
                type="text"
                name="institution"
                value={formData.institution}
                onChange={handleChange}
                placeholder="ABC SAT Academy"
                className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
              />
            </div>

            <div>
              <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                Number of Students
              </label>
              <input
                type="text"
                name="students"
                value={formData.students}
                onChange={handleChange}
                placeholder="e.g. 50-100"
                className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
              />
            </div>

            <div>
              <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
                Message (optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                placeholder="Tell us about your goals..."
                className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full tx-sans inline-flex items-center justify-center gap-2 rounded-xl bg-[#6D4AFF] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#5636D9] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Submitting...
                </>
              ) : (
                'Submit Request'
              )}
            </button>

            <p className="tx-sans text-[11px] text-[#9299A3] text-center">
              By submitting, you agree to be contacted by Noesis Bridge regarding your demo request.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

export default DemoModal





























// import { useState } from 'react'
// import { X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

// // ⚠️ REPLACE THIS with your deployed Google Apps Script Web App URL
// // (See Code.gs deployment instructions provided separately)
// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwQxm188IjA6z8rG7icfaKZ8Ot0KSQrRt2ksdbHSlSC3VFDWMAD9BkBsJRO7Kd_ktotcA/exec'

// const initialFormData = {
//   name: '',
//   email: '',
//   phone: '',
//   institution: '',
//   role: '',
//   students: '',
//   message: '',
// }

// function DemoModal({ isOpen, onClose }) {
//   const [formData, setFormData] = useState(initialFormData)
//   const [status, setStatus] = useState('idle') // idle | loading | success | error
//   const [errorMsg, setErrorMsg] = useState('')

//   if (!isOpen) return null

//   const handleChange = (e) => {
//     setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
//   }

//   const validate = () => {
//     if (!formData.name.trim()) return 'Please enter your name.'
//     if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//       return 'Please enter a valid email address.'
//     }
//     if (!formData.institution.trim()) return 'Please enter your institution name.'
//     return null
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     const validationError = validate()
//     if (validationError) {
//       setStatus('error')
//       setErrorMsg(validationError)
//       return
//     }

//     setStatus('loading')
//     setErrorMsg('')

//     try {
//       // Using text/plain avoids a CORS preflight request against Apps Script.
//       await fetch(APPS_SCRIPT_URL, {
//         method: 'POST',
//         headers: { 'Content-Type': 'text/plain;charset=utf-8' },
//         body: JSON.stringify(formData),
//       })
//       setStatus('success')
//     } catch (err) {
//       setStatus('error')
//       setErrorMsg('Something went wrong while sending your request. Please try again.')
//     }
//   }

//   const handleClose = () => {
//     setStatus('idle')
//     setErrorMsg('')
//     setFormData(initialFormData)
//     onClose()
//   }

//   return (
//     <div
//       className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
//       onClick={handleClose}
//     >
//       <div
//         className="w-full max-w-[520px] rounded-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E7EC]">
//           <div>
//             <div className="tx-sans text-lg font-semibold text-[#111318]">Book a Demo</div>
//             <div className="tx-sans text-sm text-[#68707C] mt-0.5">Tell us about your institution</div>
//           </div>
//           <button
//             onClick={handleClose}
//             className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-[#FAF9FC] text-[#68707C]"
//             aria-label="Close"
//           >
//             <X size={18} />
//           </button>
//         </div>

//         {status === 'success' ? (
//           <div className="px-6 py-10 text-center">
//             <div className="w-14 h-14 rounded-full bg-[#F3F0FF] flex items-center justify-center mx-auto mb-4">
//               <CheckCircle2 size={28} className="text-[#6D4AFF]" />
//             </div>
//             <div className="tx-sans text-lg font-semibold text-[#111318]">Request received</div>
//             <p className="tx-sans text-sm text-[#68707C] mt-2">
//               We'll reach out within 1 business day to schedule your demo.
//             </p>
//             <button
//               onClick={handleClose}
//               className="tx-sans mt-6 inline-flex items-center justify-center rounded-xl bg-[#111318] px-6 py-3 text-sm font-semibold text-white hover:bg-[#6D4AFF] transition-all"
//             >
//               Close
//             </button>
//           </div>
//         ) : (
//           <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
//             {status === 'error' && errorMsg && (
//               <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3">
//                 <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
//                 <div className="tx-sans text-sm text-red-600">{errorMsg}</div>
//               </div>
//             )}

//             <div>
//               <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                 Full Name *
//               </label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 placeholder="Jane Doe"
//                 className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
//               />
//             </div>

//             <div>
//               <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                 Work Email *
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="jane@institution.edu"
//                 className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                   Phone Number
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="+91 98765 43210"
//                   className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
//                 />
//               </div>
//               <div>
//                 <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                   Your Role
//                 </label>
//                 <input
//                   type="text"
//                   name="role"
//                   value={formData.role}
//                   onChange={handleChange}
//                   placeholder="Director, Teacher..."
//                   className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                 Institution / Organization Name *
//               </label>
//               <input
//                 type="text"
//                 name="institution"
//                 value={formData.institution}
//                 onChange={handleChange}
//                 placeholder="ABC SAT Academy"
//                 className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
//               />
//             </div>

//             <div>
//               <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                 Number of Students
//               </label>
//               <input
//                 type="text"
//                 name="students"
//                 value={formData.students}
//                 onChange={handleChange}
//                 placeholder="e.g. 50-100"
//                 className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors"
//               />
//             </div>

//             <div>
//               <label className="tx-sans text-xs font-semibold text-[#111318] mb-1.5 block">
//                 Message (optional)
//               </label>
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows={3}
//                 placeholder="Tell us about your goals..."
//                 className="w-full rounded-xl border border-[#E8E7EC] px-4 py-2.5 text-sm tx-sans text-[#111318] focus:outline-none focus:border-[#6D4AFF] transition-colors resize-none"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={status === 'loading'}
//               className="w-full tx-sans inline-flex items-center justify-center gap-2 rounded-xl bg-[#6D4AFF] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#5636D9] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
//             >
//               {status === 'loading' ? (
//                 <>
//                   <Loader2 size={16} className="animate-spin" /> Submitting...
//                 </>
//               ) : (
//                 'Submit Request'
//               )}
//             </button>

//             <p className="tx-sans text-[11px] text-[#9299A3] text-center">
//               By submitting, you agree to be contacted by TestXperts regarding your demo request.
//             </p>
//           </form>
//         )}
//       </div>
//     </div>
//   )
// }

// export default DemoModal