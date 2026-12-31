
import { IoMdClose } from 'react-icons/io'
import CartContent from '../Cart/CartContent'
import { useNavigate } from 'react-router-dom'

const CardDrower = ({draweropen,togglecardrower}) => {
    const navigate  = useNavigate();
    const handlechechout = ()=>{
        togglecardrower()
navigate("/checkout")

    }
    
  return (
    <div className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-[30rem] h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${draweropen? "traslate-x-0":"translate-x-full"}`}>
        {/* close btn  */}
        <div className="flex justify-end p-4">
            <button onClick={togglecardrower}>
                <IoMdClose className='h-6 w-6 text-gray-600'/>
            </button>
        </div>
        {/* Card content with  scrollabe aread  */}
        <div className="flex-grow p-4 overflow-y-auto">
            <h2 className='tedt-xl font-semibold mb-4'>Your Cart</h2>
            {/* component for cart contents */}
            <CartContent/>
        </div>
        {/* checkout btn  fixed at bottom  */}
        <div className="p-4 bg-white sticky bottom-0">
            <button onClick={handlechechout} className='w-full bg-black text-white py-3 rounded font-semibold hover:bg-gray-800 transition'>
                checkout
            </button>
                            <p className='text-sm tracking-tighter text-gray-500 mt-2 text-center'>Shipping ,taxs and discount codes calculated at checkout.</p>

        </div>
     
    </div>
  )
}

export default CardDrower
