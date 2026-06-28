import {RouterProvider} from 'react-router-dom'
import {router} from "./providers/router/router.tsx";
import {ToastContainer} from "react-toastify";
import {TooltipProvider} from "@/shared/ui/tooltip.tsx";


function App() {



    return (
      <TooltipProvider>
        <div className='bg-[rgba(247,245,248,1)]'>
            <RouterProvider router={router}/>
            <ToastContainer theme="dark" autoClose={3000} />
        </div>
      </TooltipProvider>
    )
}

export default App
