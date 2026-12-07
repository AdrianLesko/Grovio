import { Trash } from 'lucide-react'
import {useItemContext} from '../../context/ItemContext.jsx'

export default function BottomBar ( {items, setIsOpen, setModalType} ) {
  const { isLoading} = useItemContext()
  const boughtItems = items?.filter(item => item.isBought)

  

  const handleClick = () => {

    if (!boughtItems || boughtItems.length < 1 ) {
      window.alert('Nemáte položky na vymazanie')
      return 
    }

    setIsOpen(true)
    setModalType('deleteAll')
  }

  return (
    <div className='
      fixed bottom-4 left-1/2 -translate-x-1/2 z-40
      border border-base-300 rounded-full shadow-md
      bg-base-100
      px-2 
      py-2
      flex flex-row items-center justify-center gap-2
      ' >

        <button className='btn btn-ghost btn-circle hover:text-red-500/30' onClick={() => handleClick()} disabled={boughtItems.length < 1 || isLoading}>
          {
            isLoading ?
              <span className="loading loading-ring loading-md"></span> :
              <Trash />
          }
        </button>
      
    </div>
  )
}