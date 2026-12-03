import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles/app.css'
import DemoProvider from './context/DemoContext.jsx'
import App from './App.jsx'
createRoot(document.getElementById('root')).render(<React.StrictMode><BrowserRouter><MotionConfig reducedMotion="user"><DemoProvider><App/></DemoProvider></MotionConfig></BrowserRouter></React.StrictMode>)
