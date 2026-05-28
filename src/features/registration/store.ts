import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_VALUES, TOTAL_STEPS, type RegistrationFormDraft } from './schema'

type RegistrationState = {
  currentStep: number
  formSnapshot: RegistrationFormDraft
  setStep: (n: number) => void
  next: () => void
  prev: () => void
  setSnapshot: (v: RegistrationFormDraft) => void
  reset: () => void
}

export const useRegistrationStore = create<RegistrationState>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      formSnapshot: DEFAULT_VALUES,
      setStep: (n) => {
        const clamped = Math.max(0, Math.min(TOTAL_STEPS - 1, n))
        set({ currentStep: clamped })
      },
      next: () => {
        const { currentStep } = get()
        if (currentStep < TOTAL_STEPS - 1) {
          set({ currentStep: currentStep + 1 })
        }
      },
      prev: () => {
        const { currentStep } = get()
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 })
        }
      },
      setSnapshot: (v) => set({ formSnapshot: v }),
      reset: () => set({ currentStep: 0, formSnapshot: DEFAULT_VALUES }),
    }),
    {
      name: 'registration-draft',
      version: 1,
    },
  ),
)
