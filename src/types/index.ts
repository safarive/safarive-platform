export interface User { id: string; email: string }
export interface Place { id: string; name: string; country: string; image: string; blurb: string; guide: string }
export interface Activity { id: string; time: string; title: string }
export interface Expense { id: string; category: string; label: string; amount: number }
export interface Plan { id: string; title: string; start_date: string | null; budget: number; days: Activity[][]; expenses: Expense[] }
export interface GroupTrip { id: string; title: string; destination: string; start_date: string; days: number; price: number; details: string; operator_name: string }
