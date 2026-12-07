import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './Layout'
import { privacyPolicy, termsOfUse } from './data/legalContent'
import { AboutUs } from './pages/AboutUs'
import { ContactUs } from './pages/ContactUs'
import { CreateQuote } from './pages/CreateQuote'
import { TripPlanner } from './pages/TripPlanner'
import { Home } from './pages/Home'
import { LegalDocument } from './pages/LegalDocument'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tours/aboutus" element={<AboutUs />} />
        <Route path="tours/contactus" element={<ContactUs />} />
        <Route path="package/create-custom-trip" element={<CreateQuote />} />
        <Route path="package/plan-your-trip" element={<TripPlanner />} />
        <Route
          path="legal/terms"
          element={<LegalDocument doc={termsOfUse} path="/legal/terms" />}
        />
        <Route
          path="legal/privacy"
          element={<LegalDocument doc={privacyPolicy} path="/legal/privacy" />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}