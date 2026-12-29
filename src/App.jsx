import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Healthcare from './pages/Healthcare.jsx'
import Aerospace from './pages/Aerospace.jsx'
import IndustryDetailPage from './pages/IndustryDetailPage.jsx'
import StaffingServices from './pages/StaffingServices.jsx'
import SapServices from './pages/SapServices.jsx'
import OracleEbs from './pages/OracleEbs.jsx'
import SalesforceStaffAugmentation from './pages/SalesforceStaffAugmentation.jsx'
import EngineeringServices from './pages/EngineeringServices.jsx'
import WebsiteDevelopment from './pages/WebsiteDevelopment.jsx'
import MobileApplication from './pages/MobileApplication.jsx'
import Bookkeeping from './pages/Bookkeeping.jsx'
import EngineeringDetailPage from './pages/EngineeringDetailPage.jsx'
import Careers from './pages/Careers.jsx'
import Privacy from './pages/Privacy.jsx'
import Blogs from './pages/Blogs.jsx'
import PythonBlogArticle from './pages/PythonBlogArticle.jsx'
import AiHiringBlogArticle from './pages/AiHiringBlogArticle.jsx'
import BlogArticle from './components/BlogArticle.jsx'
import salesforceArticle from './pages/salesforce-staff-augmentation-blog-article.html?raw'
import oracleArticle from './pages/oracle-ebs-staffing-blog-article.html?raw'
import oracleSupportArticle from './pages/oracle-ebs-support-services-blog-article.html?raw'
import sapArticle from './pages/sap-staffing-blog-article.html?raw'
import { aiHiringBlogPath, pythonBlogPath, sapBlogPath, oracleSupportBlogPath } from './data/blogPosts.js'
import Contact from './pages/Contact.jsx'
import HireAiDevelopersRedirect from './pages/HireAiDevelopersRedirect.jsx'
import HireDevelopersLanding from './pages/HireDevelopersLanding.jsx'
import VisitorDashboard from './pages/VisitorDashboard.jsx'
import NotFound from './pages/NotFound.jsx'
import VisitTracker from './components/VisitTracker.jsx'
import { siteContent } from './data/siteContent.js'
import { technologyLandingPages } from './data/technologyLandingPages.js'

const staffingArticles = [
  { path: sapBlogPath, markup: { __html: sapArticle } },
  { path: "/blogs/salesforce-staff-augmentation", markup: { __html: salesforceArticle } },
  { path: "/blogs/oracle-ebs-staffing", markup: { __html: oracleArticle } },
  { path: oracleSupportBlogPath, markup: { __html: oracleSupportArticle } },
]

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace('#', ''))
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 0)
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

function AppRoutes() {
  const { pathname } = useLocation()
  // These shorter content pages already sit inside Layout's full-height shell.
  const compactPage = ['/blogs', pythonBlogPath, aiHiringBlogPath, ...staffingArticles.map(({ path }) => path), '/engineering-services', '/contact'].includes(pathname.replace(/\/$/, ''))
  return (
    <div className={compactPage ? 'min-w-0' : 'min-h-screen'}>
      <Routes>
        <Route path="/" element={<Home content={siteContent} />} />
        <Route path="/about_us" element={<About content={siteContent} />} />
        <Route path="/healthcare_industry" element={<Healthcare />} />
        <Route path="/aerospace_industry" element={<Aerospace />} />
        {siteContent.pages.industryPages.filter((page) => !['/healthcare_industry', '/aerospace_industry'].includes(page.path)).map((page) => (
          <Route
            key={page.path}
            path={page.path.replace(/^\//, '')}
            element={<IndustryDetailPage content={siteContent} />}
          />
        ))}
        <Route path="/staffing_services" element={<StaffingServices content={siteContent} />} />
        <Route path="/sap-services" element={<SapServices />} />
        <Route path="/oracle-ebs" element={<OracleEbs />} />
        <Route path="/salesforce-staff-augmentation" element={<SalesforceStaffAugmentation />} />
        <Route path="/hire-ai-developers" element={<HireAiDevelopersRedirect />} />
        <Route path="/ai_staff_augmentation" element={<Navigate to="/hire-ai-developers" replace />} />
        {/* Both retired AI staffing URL spellings point to the consolidated hiring page. */}
        <Route
          path="/ai-staff-augmentation"
          element={<Navigate to="/hire-ai-developers" replace />}
        />
        <Route
          path="/engineering-services"
          element={<EngineeringServices content={siteContent} />}
        />
        <Route path="/website-development" element={<WebsiteDevelopment />} />
        <Route path="/mobile_application" element={<MobileApplication />} />
        <Route path="/bookkeeping" element={<Bookkeeping />} />
        {siteContent.pages.engineeringPages.filter((page) => page.path !== '/mobile_application').map((page) => (
          <Route
            key={page.path}
            path={page.path.replace(/^\//, '')}
            element={<EngineeringDetailPage content={siteContent} />}
          />
        ))}
        <Route path="/blogs" element={<Blogs content={siteContent} />} />
        <Route path={pythonBlogPath} element={<PythonBlogArticle />} />
        <Route path={aiHiringBlogPath} element={<AiHiringBlogArticle />} />
        {staffingArticles.map(({ path, markup }) => (
          <Route key={path} path={path} element={<BlogArticle markup={markup} />} />
        ))}
        <Route path="/careers" element={<Careers content={siteContent} />} />
        <Route path="/privacy-policy" element={<Privacy content={siteContent} />} />
        <Route path="/contact" element={<Contact content={siteContent} />} />
        <Route path="/hire-developers-india" element={<HireDevelopersLanding />} />
        {Object.values(technologyLandingPages).filter(({ meta }) => meta.path !== '/hire-ai-developers').map(({ meta, content }) => (
          <Route
            key={meta.path}
            path={meta.path}
            element={<HireDevelopersLanding meta={meta} content={content} />}
          />
        ))}
        <Route path="/visitor-dashboard" element={<VisitorDashboard />} />

        <Route path="/about" element={<Navigate to="/about_us" replace />} />
        <Route path="/staffing-services" element={<Navigate to="/staffing_services" replace />} />

        <Route path="*" element={<NotFound content={siteContent} />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <Layout content={siteContent}>
      <VisitTracker />
      <ScrollToTopOnRoute />
      <AppRoutes />
    </Layout>
  )
}
