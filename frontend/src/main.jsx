import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from '../src/pages/Login.jsx';
import Home from "./pages/Home.jsx";
import App from "../src/App.jsx";
import BirthChart from "./pages/BirthChart.jsx"; 
import Astrologer from './pages/Astrologer.jsx';
import "./index.css";  // to import tailwind css format in project



const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Login /> }, // this stays as is
      { path: "list", element: <Home /> },
      { path: "chart", element: <BirthChart /> },
      { path: "astro", element: <Astrologer /> },
    ],
  },
]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
