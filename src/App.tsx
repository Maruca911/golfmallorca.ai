import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import PopupForm from './components/PopupForm';

const Home = lazy(() => import('./pages/Home'));
const Courses = lazy(() => import('./pages/Courses'));
const Lessons = lazy(() => import('./pages/Lessons'));
const Holidays = lazy(() => import('./pages/Holidays'));
const Tournaments = lazy(() => import('./pages/Tournaments'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Signup = lazy(() => import('./pages/Signup'));
const Privacy = lazy(() => import('./pages/Privacy'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-fairway-200 border-t-fairway-500 rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/holidays" element={<Holidays />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </Suspense>
      <Footer />
      <PopupForm />
    </BrowserRouter>
  );
}

export default App;
