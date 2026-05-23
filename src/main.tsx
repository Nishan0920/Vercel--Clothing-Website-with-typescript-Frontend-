
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { CardProvider } from './ContextProvider.tsx'

createRoot(document.getElementById('root')!).render(
   <CardProvider>

       <App />
   </CardProvider>
 
)
