import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/oswald/700.css'
import './index.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Contact from './pages/Contact'
import * as P from './pages/Pages'
const Tools = lazy(() => import('./pages/Tools'))
import About from './pages/About'
import Programs from './pages/Programs'
import Trainers from './pages/Trainers'
import Membership from './pages/Membership'
import Schedule from './pages/Schedule'
import Gallery from './pages/Gallery'
import Blog, { Article } from './pages/Blog'
const routes = { tools:Tools, about:About, programs:Programs, trainers:Trainers, membership:Membership, schedule:Schedule, gallery:Gallery, blog:Blog, 'blog/:slug':Article, contact:Contact, '*':P.NotFound }
ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    {Object.entries(routes).map(([path, C]) => <Route key={path} path={path} element={<Suspense fallback={<p className="p-20 text-center font-display text-3xl text-lime">FITNEST</p>}><C /></Suspense>} />)}
  </Route></Routes></BrowserRouter>)
