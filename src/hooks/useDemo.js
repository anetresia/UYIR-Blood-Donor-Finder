import {useContext} from 'react'
import {DemoContext} from '../context/DemoContext.jsx'
export const useDemo = () => useContext(DemoContext)
